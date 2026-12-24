var Xm=0,Wf=1,jm=2;var Tr=1,Ym=2,La=3,oi=0,on=1,Zt=2,ys=0,js=1,Pn=2,qf=3,Xf=4,Km=5;var wr=100,Jm=101,Zm=102,$m=103,Qm=104,eg=200,tg=201,ng=202,ig=203,jf=204,Yf=205,sg=206,rg=207,ag=208,og=209,cg=210,lg=211,hg=212,ug=213,fg=214,Bl=0,Hl=1,kl=2,fa=3,zl=4,Gl=5,Vl=6,Wl=7,ph=0,dg=1,pg=2,Wi=0,dc=1,pc=2,mc=3,gc=4,bc=5,xc=6,Ar=7,Pf="attached",mg="detached",Kf=300,Rr=301,Da=302,mh=303,gh=304,Ci=1e3,mi=1001,da=1002,nn=1003,bh=1004;var Cr=1005;var fn=1006,Na=1007;var xi=1008;var $n=1009,Jf=1010,Zf=1011,Fa=1012,xh=1013,Li=1014,ci=1015,gn=1016,vh=1017,_h=1018,Pr=1020,$f=35902,Qf=35899,ed=1021,td=1022,vi=1023,cs=1026,Ms=1027,yh=1028,Mh=1029,Ys=1030,Sh=1031;var Eh=1033,vc=33776,_c=33777,yc=33778,Mc=33779,Th=35840,wh=35841,Ah=35842,Rh=35843,Ch=36196,Ph=37492,Ih=37496,Lh=37488,Dh=37489,Sc=37490,Nh=37491,Fh=37808,Uh=37809,Oh=37810,Bh=37811,Hh=37812,kh=37813,zh=37814,Gh=37815,Vh=37816,Wh=37817,qh=37818,Xh=37819,jh=37820,Yh=37821,Kh=36492,Jh=36494,Zh=36495,$h=36283,Qh=36284,Ec=36285,eu=36286,gg=2200,bg=2201,xg=2202,pr=2300,mr=2301,Ul=2302,If=2303,ur=2400,fr=2401,Lo=2402,tu=2500,vg=2501,nd=0,Tc=1,Ua=2,_g=3200;var wc=0,yg=1,Ss="",Xt="srgb",Wn="srgb-linear",Do="linear",Nt="srgb";var Ol=7680;var Mg=519,Sg=512,Eg=513,Tg=514,id=515,wg=516,Ag=517,sd=518,rd=519,ad=35044,nu=35048;var od="300 es",gi=2e3,pa=2001;function Fb(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ub(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rg(){let i=ma("canvas");return i.style.display="block",i}var Kp={},ga=null;function No(...i){let e="THREE."+i.shift();ga?ga("log",e,...i):console.log(e,...i)}function Cg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function rt(...i){i=Cg(i);let e="THREE."+i.shift();if(ga)ga("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ct(...i){i=Cg(i);let e="THREE."+i.shift();if(ga)ga("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function dr(...i){let e=i.join(" ");e in Kp||(Kp[e]=!0,rt(...i))}function Pg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ig={[Bl]:Bl,[kl]:Vl,[zl]:zl,[fa]:Gl,[Hl]:Hl,[Vl]:kl,[Wl]:Wl,[Gl]:fa},Pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jp=1234567,Ro=Math.PI/180,gr=180/Math.PI;function Di(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function cd(i,e){return(i%e+e)%e}function Ob(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Bb(i,e,t){return i!==e?(t-i)/(e-i):0}function Co(i,e,t){return(1-t)*i+t*e}function Hb(i,e,t,n){return Co(i,e,1-Math.exp(-t*n))}function kb(i,e=1){return e-Math.abs(cd(i,e*2)-e)}function zb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Gb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Vb(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Wb(i,e){return i+Math.random()*(e-i)}function qb(i){return i*(.5-Math.random())}function Xb(i){i!==void 0&&(Jp=i);let e=Jp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jb(i){return i*Ro}function Yb(i){return i*gr}function Kb(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Jb(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ld(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zb(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),f=r((e-n)/2),h=a((e-n)/2),d=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*f,c*h,o*l);break;case"YZY":i.set(c*h,o*u,c*f,o*l);break;case"ZXZ":i.set(c*f,c*h,o*u,o*l);break;case"XZX":i.set(o*u,c*p,c*d,o*l);break;case"YXY":i.set(c*d,o*u,c*p,o*l);break;case"ZYZ":i.set(c*p,c*d,o*u,o*l);break;default:rt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function iu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hd(i,e){if(e.constructor===Float32Array)return i;let t=iu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ud(i,e){if(e.constructor===Float32Array)return i;let t=iu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var qi={DEG2RAD:Ro,RAD2DEG:gr,generateUUID:Di,clamp:dt,euclideanModulo:cd,mapLinear:Ob,inverseLerp:Bb,lerp:Co,damp:Hb,pingpong:kb,smoothstep:zb,smootherstep:Gb,randInt:Vb,randFloat:Wb,randFloatSpread:qb,seededRandom:Xb,degToRad:jb,radToDeg:Yb,isPowerOfTwo:Kb,ceilPowerOfTwo:Jb,floorPowerOfTwo:ld,setQuaternionFromProperEuler:Zb,normalize:ud,denormalize:hd},Ee=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ot=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],d=r[a+1],p=r[a+2],x=r[a+3];if(f!==x||c!==h||l!==d||u!==p){let m=c*h+l*d+u*p+f*x;m<0&&(h=-h,d=-d,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let b=Math.acos(m),_=Math.sin(b);g=Math.sin(g*b)/_,o=Math.sin(o*b)/_,c=c*g+h*o,l=l*g+d*o,u=u*g+p*o,f=f*g+x*o}else{c=c*g+h*o,l=l*g+d*o,u=u*g+p*o,f=f*g+x*o;let b=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=b,l*=b,u*=b,f*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return e[t]=o*p+u*f+c*d-l*h,e[t+1]=c*p+u*h+l*f-o*d,e[t+2]=l*p+u*d+o*h-c*f,e[t+3]=u*p-o*f-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),f=o(r/2),h=c(n/2),d=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f+h*d*p;break;case"YZX":this._x=h*u*f+l*d*p,this._y=l*d*f+h*u*p,this._z=l*u*p-h*d*f,this._w=l*u*f-h*d*p;break;case"XZY":this._x=h*u*f-l*d*p,this._y=l*d*f-h*u*p,this._z=l*u*p+h*d*f,this._w=l*u*f+h*d*p;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*u,this.y=n+c*u+o*l-r*f,this.z=s+c*f+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ef.copy(this).projectOnVector(e),this.sub(ef)}reflect(e){return this.sub(ef.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ef=new C,Zp=new Ot,pt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],b=s[1],_=s[4],y=s[7],S=s[2],M=s[5],v=s[8];return r[0]=a*x+o*b+c*S,r[3]=a*m+o*_+c*M,r[6]=a*g+o*y+c*v,r[1]=l*x+u*b+f*S,r[4]=l*m+u*_+f*M,r[7]=l*g+u*y+f*v,r[2]=h*x+d*b+p*S,r[5]=h*m+d*_+p*M,r[8]=h*g+d*y+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=u*a-o*l,h=o*c-u*r,d=l*r-a*c,p=t*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(s*l-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=h*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return dr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tf.makeScale(e,t)),this}rotate(e){return dr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tf.makeRotation(-e)),this}translate(e,t){return dr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},tf=new pt,$p=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qp=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $b(){let i={enabled:!0,workingColorSpace:Wn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Nt&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Nt&&(s.r=ua(s.r),s.g=ua(s.g),s.b=ua(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ss?Do:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wn]:{primaries:e,whitePoint:n,transfer:Do,toXYZ:$p,fromXYZ:Qp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:n,transfer:Nt,toXYZ:$p,fromXYZ:Qp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),i}var xt=$b();function os(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ua(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qr,ql=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qr===void 0&&(qr=ma("canvas")),qr.width=e.width,qr.height=e.height;let s=qr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=qr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ma("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=os(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(os(t[n]/255)*255):t[n]=os(t[n]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qb=0,ba=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qb++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nf(s[a].image)):r.push(nf(s[a]))}else r=nf(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function nf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ql.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var ex=0,sf=new C,dn=class i extends Pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=mi,s=mi,r=fn,a=xi,o=vi,c=$n,l=i.DEFAULT_ANISOTROPY,u=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=Di(),this.name="",this.source=new ba(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sf).x}get height(){return this.source.getSize(sf).y}get depth(){return this.source.getSize(sf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ci:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ci:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Kf;dn.DEFAULT_ANISOTROPY=1;var kt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],d=c[5],p=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(d+1)/2,S=(g+1)/2,M=(u+h)/4,v=(f+x)/4,E=(p+m)/4;return _>y&&_>S?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=M/n,r=v/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=E/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=v/r,s=E/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(f-x)/b,this.z=(h-u)/b,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xl=class extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new dn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ba(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends Xl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fo=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var jl=class extends dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ot=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,u,f,h,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,f,h,d,p,x,m)}set(e,t,n,s,r,a,o,c,l,u,f,h,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=f,g[14]=h,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Xr.setFromMatrixColumn(e,0).length(),r=1/Xr.setFromMatrixColumn(e,1).length(),a=1/Xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,d=a*f,p=o*u,x=o*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=d+p*l,t[5]=h-x*l,t[9]=-o*c,t[2]=x-h*l,t[6]=p+d*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,d=c*f,p=l*u,x=l*f;t[0]=h+x*o,t[4]=p*o-d,t[8]=a*l,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=d*o-p,t[6]=x+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,d=c*f,p=l*u,x=l*f;t[0]=h-x*o,t[4]=-a*f,t[8]=p+d*o,t[1]=d+p*o,t[5]=a*u,t[9]=x-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,d=a*f,p=o*u,x=o*f;t[0]=c*u,t[4]=p*l-d,t[8]=h*l+x,t[1]=c*f,t[5]=x*l+h,t[9]=d*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,d=a*l,p=o*c,x=o*l;t[0]=c*u,t[4]=x-h*f,t[8]=p*f+d,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=d*f+p,t[10]=h-x*f}else if(e.order==="XZY"){let h=a*c,d=a*l,p=o*c,x=o*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+x,t[5]=a*u,t[9]=d*f-p,t[2]=p*f-d,t[6]=o*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tx,e,nx)}lookAt(e,t,n){let s=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Ds.crossVectors(n,ni),Ds.lengthSq()===0&&(Math.abs(n.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Ds.crossVectors(n,ni)),Ds.normalize(),rl.crossVectors(ni,Ds),s[0]=Ds.x,s[4]=rl.x,s[8]=ni.x,s[1]=Ds.y,s[5]=rl.y,s[9]=ni.y,s[2]=Ds.z,s[6]=rl.z,s[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],b=n[3],_=n[7],y=n[11],S=n[15],M=s[0],v=s[4],E=s[8],L=s[12],P=s[1],U=s[5],V=s[9],te=s[13],A=s[2],j=s[6],k=s[10],J=s[14],be=s[3],Y=s[7],oe=s[11],X=s[15];return r[0]=a*M+o*P+c*A+l*be,r[4]=a*v+o*U+c*j+l*Y,r[8]=a*E+o*V+c*k+l*oe,r[12]=a*L+o*te+c*J+l*X,r[1]=u*M+f*P+h*A+d*be,r[5]=u*v+f*U+h*j+d*Y,r[9]=u*E+f*V+h*k+d*oe,r[13]=u*L+f*te+h*J+d*X,r[2]=p*M+x*P+m*A+g*be,r[6]=p*v+x*U+m*j+g*Y,r[10]=p*E+x*V+m*k+g*oe,r[14]=p*L+x*te+m*J+g*X,r[3]=b*M+_*P+y*A+S*be,r[7]=b*v+_*U+y*j+S*Y,r[11]=b*E+_*V+y*k+S*oe,r[15]=b*L+_*te+y*J+S*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],b=c*d-l*h,_=o*d-l*f,y=o*h-c*f,S=a*d-l*u,M=a*h-c*u,v=a*f-o*u;return t*(x*b-m*_+g*y)-n*(p*b-m*S+g*M)+s*(p*_-x*S+g*v)-r*(p*y-x*M+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],b=t*o-n*a,_=t*c-s*a,y=t*l-r*a,S=n*c-s*o,M=n*l-r*o,v=s*l-r*c,E=u*x-f*p,L=u*m-h*p,P=u*g-d*p,U=f*m-h*x,V=f*g-d*x,te=h*g-d*m,A=b*te-_*V+y*U+S*P-M*L+v*E;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/A;return e[0]=(o*te-c*V+l*U)*j,e[1]=(s*V-n*te-r*U)*j,e[2]=(x*v-m*M+g*S)*j,e[3]=(h*M-f*v-d*S)*j,e[4]=(c*P-a*te-l*L)*j,e[5]=(t*te-s*P+r*L)*j,e[6]=(m*y-p*v-g*_)*j,e[7]=(u*v-h*y+d*_)*j,e[8]=(a*V-o*P+l*E)*j,e[9]=(n*P-t*V-r*E)*j,e[10]=(p*M-x*y+g*b)*j,e[11]=(f*y-u*M-d*b)*j,e[12]=(o*L-a*U-c*E)*j,e[13]=(t*U-n*L+s*E)*j,e[14]=(x*_-p*S-m*b)*j,e[15]=(u*S-f*_+h*b)*j,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,f=o+o,h=r*l,d=r*u,p=r*f,x=a*u,m=a*f,g=o*f,b=c*l,_=c*u,y=c*f,S=n.x,M=n.y,v=n.z;return s[0]=(1-(x+g))*S,s[1]=(d+y)*S,s[2]=(p-_)*S,s[3]=0,s[4]=(d-y)*M,s[5]=(1-(h+g))*M,s[6]=(m+b)*M,s[7]=0,s[8]=(p+_)*v,s[9]=(m-b)*v,s[10]=(1-(h+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Xr.set(s[0],s[1],s[2]).length(),o=Xr.set(s[4],s[5],s[6]).length(),c=Xr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wi.copy(this);let l=1/a,u=1/o,f=1/c;return wi.elements[0]*=l,wi.elements[1]*=l,wi.elements[2]*=l,wi.elements[4]*=u,wi.elements[5]*=u,wi.elements[6]*=u,wi.elements[8]*=f,wi.elements[9]*=f,wi.elements[10]*=f,t.setFromRotationMatrix(wi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=gi,c=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===gi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===pa)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=gi,c=!1){let l=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===gi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===pa)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Xr=new C,wi=new ot,tx=new C(0,0,0),nx=new C(1,1,1),Ds=new C,rl=new C,ni=new C,em=new ot,tm=new Ot,Cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-dt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return em.makeRotationFromQuaternion(e),this.setFromRotationMatrix(em,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tm.setFromEuler(this),this.setFromQuaternion(tm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ix=0,nm=new C,jr=new Ot,es=new ot,al=new C,mo=new C,sx=new C,rx=new Ot,im=new C(1,0,0),sm=new C(0,1,0),rm=new C(0,0,1),am={type:"added"},ax={type:"removed"},Yr={type:"childadded",child:null},rf={type:"childremoved",child:null},Vt=class i extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new Cn,n=new Ot,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new pt}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.multiply(jr),this}rotateOnWorldAxis(e,t){return jr.setFromAxisAngle(e,t),this.quaternion.premultiply(jr),this}rotateX(e){return this.rotateOnAxis(im,e)}rotateY(e){return this.rotateOnAxis(sm,e)}rotateZ(e){return this.rotateOnAxis(rm,e)}translateOnAxis(e,t){return nm.copy(e).applyQuaternion(this.quaternion),this.position.add(nm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(im,e)}translateY(e){return this.translateOnAxis(sm,e)}translateZ(e){return this.translateOnAxis(rm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?al.copy(e):al.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(mo,al,this.up):es.lookAt(al,mo,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),jr.setFromRotationMatrix(es),this.quaternion.premultiply(jr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(am),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ax),rf.child=e,this.dispatchEvent(rf),rf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),es.multiply(e.parent.matrixWorld)),e.applyMatrix4(es),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(am),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,e,sx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,rx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),d=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Vt.DEFAULT_UP=new C(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vt=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ox={type:"move"},va=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ox)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Lg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},ol={h:0,s:0,l:0};function af(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=cd(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=af(a,r,e+1/3),this.g=af(a,r,e),this.b=af(a,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function n(r){r!==void 0&&parseFloat(r)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let n=Lg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}copyLinearToSRGB(e){return this.r=ua(e.r),this.g=ua(e.g),this.b=ua(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return xt.workingToColorSpace(Fn.copy(this),e),Math.round(dt(Fn.r*255,0,255))*65536+Math.round(dt(Fn.g*255,0,255))*256+Math.round(dt(Fn.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(Fn.copy(this),t);let n=Fn.r,s=Fn.g,r=Fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=u<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=Xt){xt.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,s=Fn.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ns),this.setHSL(Ns.h+e,Ns.s+t,Ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ns),e.getHSL(ol);let n=Co(Ns.h,ol.h,t),s=Co(Ns.s,ol.s,t),r=Co(Ns.l,ol.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new Ye;Ye.NAMES=Lg;var Uo=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},br=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ai=new C,ts=new C,of=new C,ns=new C,Kr=new C,Jr=new C,om=new C,cf=new C,lf=new C,hf=new C,uf=new kt,ff=new kt,df=new kt,as=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ai.subVectors(e,t),s.cross(Ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ai.subVectors(s,t),ts.subVectors(n,t),of.subVectors(e,t);let a=Ai.dot(Ai),o=Ai.dot(ts),c=Ai.dot(of),l=ts.dot(ts),u=ts.dot(of),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(l*c-o*u)*h,p=(a*u-o*c)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ns)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ns.x),c.addScaledVector(a,ns.y),c.addScaledVector(o,ns.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return uf.setScalar(0),ff.setScalar(0),df.setScalar(0),uf.fromBufferAttribute(e,t),ff.fromBufferAttribute(e,n),df.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(uf,r.x),a.addScaledVector(ff,r.y),a.addScaledVector(df,r.z),a}static isFrontFacing(e,t,n,s){return Ai.subVectors(n,t),ts.subVectors(e,t),Ai.cross(ts).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),Ai.cross(ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Kr.subVectors(s,n),Jr.subVectors(r,n),cf.subVectors(e,n);let c=Kr.dot(cf),l=Jr.dot(cf);if(c<=0&&l<=0)return t.copy(n);lf.subVectors(e,s);let u=Kr.dot(lf),f=Jr.dot(lf);if(u>=0&&f<=u)return t.copy(s);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(Kr,a);hf.subVectors(e,r);let d=Kr.dot(hf),p=Jr.dot(hf);if(p>=0&&d<=p)return t.copy(r);let x=d*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(Jr,o);let m=u*p-d*f;if(m<=0&&f-u>=0&&d-p>=0)return om.subVectors(r,s),o=(f-u)/(f-u+(d-p)),t.copy(s).addScaledVector(om,o);let g=1/(m+x+h);return a=x*g,o=h*g,t.copy(n).addScaledVector(Kr,a).addScaledVector(Jr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ri):Ri.fromBufferAttribute(r,a),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cl.copy(n.boundingBox)),cl.applyMatrix4(e.matrixWorld),this.union(cl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(go),ll.subVectors(this.max,go),Zr.subVectors(e.a,go),$r.subVectors(e.b,go),Qr.subVectors(e.c,go),Fs.subVectors($r,Zr),Us.subVectors(Qr,$r),or.subVectors(Zr,Qr);let t=[0,-Fs.z,Fs.y,0,-Us.z,Us.y,0,-or.z,or.y,Fs.z,0,-Fs.x,Us.z,0,-Us.x,or.z,0,-or.x,-Fs.y,Fs.x,0,-Us.y,Us.x,0,-or.y,or.x,0];return!pf(t,Zr,$r,Qr,ll)||(t=[1,0,0,0,1,0,0,0,1],!pf(t,Zr,$r,Qr,ll))?!1:(hl.crossVectors(Fs,Us),t=[hl.x,hl.y,hl.z],pf(t,Zr,$r,Qr,ll))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(is),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},is=[new C,new C,new C,new C,new C,new C,new C,new C],Ri=new C,cl=new qn,Zr=new C,$r=new C,Qr=new C,Fs=new C,Us=new C,or=new C,go=new C,ll=new C,hl=new C,cr=new C;function pf(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){cr.fromArray(i,r);let o=s.x*Math.abs(cr.x)+s.y*Math.abs(cr.y)+s.z*Math.abs(cr.z),c=e.dot(cr),l=t.dot(cr),u=n.dot(cr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var an=new C,ul=new Ee,cx=0,Pt=class extends Pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ad,this.updateRanges=[],this.gpuType=ci,this.version=0,this._normalizationScale=e!==void 0?iu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ul.fromBufferAttribute(this,t),ul.applyMatrix3(e),this.setXY(t,ul.x,ul.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ud(e,this.array)}};var Oo=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Bo=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},lx=new qn,bo=new C,mf=new C,Jn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):lx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bo.subVectors(e,this.center);let t=bo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(bo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bo.copy(e.center).add(mf)),this.expandByPoint(bo.copy(e.center).sub(mf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hx=0,pi=new ot,gf=new Vt,ea=new C,ii=new qn,xo=new qn,Tn=new C,gt=class i extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fb(e)?Bo:Oo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,n){return pi.makeTranslation(e,t,n),this.applyMatrix4(pi),this}scale(e,t,n){return pi.makeScale(e,t,n),this.applyMatrix4(pi),this}lookAt(e){return gf.lookAt(e),gf.updateMatrix(),this.applyMatrix4(gf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ea).negate(),this.translate(ea.x,ea.y,ea.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];xo.setFromBufferAttribute(o),this.morphTargetsRelative?(Tn.addVectors(ii.min,xo.min),ii.expandByPoint(Tn),Tn.addVectors(ii.max,xo.max),ii.expandByPoint(Tn)):(ii.expandByPoint(xo.min),ii.expandByPoint(xo.max))}ii.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Tn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Tn.fromBufferAttribute(o,l),c&&(ea.fromBufferAttribute(e,l),Tn.add(ea)),s=Math.max(s,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new C,c[L]=new C;let u=new C,f=new C,h=new C,d=new Ee,p=new Ee,x=new Ee,m=new C,g=new C;function b(L,P,U){l[L]=l[P]=l[U]=1,u.fromBufferAttribute(n,L),f.fromBufferAttribute(n,P),h.fromBufferAttribute(n,U),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,P),x.fromBufferAttribute(r,U),f.sub(u),h.sub(u),p.sub(d),x.sub(d);let V=1/(p.x*x.y-x.x*p.y);isFinite(V)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(V),g.copy(h).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(V),o[L].add(m),o[P].add(m),o[U].add(m),c[L].add(g),c[P].add(g),c[U].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let L=0,P=_.length;L<P;++L){let U=_[L],V=U.start,te=U.count;for(let A=V,j=V+te;A<j;A+=3)b(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let y=new C,S=new C,M=new C,v=new C;function E(L){M.fromBufferAttribute(s,L),v.copy(M);let P=o[L];y.copy(P),y.sub(M.multiplyScalar(M.dot(P))).normalize(),S.crossVectors(v,P);let V=S.dot(c[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,V)}for(let L=0,P=n.count;L<P;++L)l[L]&&E(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new C,r=new C,a=new C,o=new C,c=new C,l=new C,u=new C,f=new C;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tn.fromBufferAttribute(e,t),Tn.normalize(),e.setXYZ(t,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,f=o.normalized,h=new l.constructor(c.length*u),d=0,p=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*u;for(let g=0;g<u;g++)h[p++]=l[d++]}return new Pt(h,u,f)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,f=l.length;u<f;u++){let h=l[u],d=e(h,n);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ad,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=cm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=cm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function cm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Di()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Vn=new C,Hs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?iu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix4(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyNormalMatrix(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.transformDirection(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){No("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){No("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ud(e,this.data.array)}},bf=new C,ux=new C,fx=new pt,si=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=bf.subVectors(n,t).cross(ux.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(bf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||fx.getNormalMatrix(e),s=this.coplanarPoint(bf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},dx=0,Un=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=js,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jf,this.blendDst=Yf,this.blendEquation=wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=fa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ol,this.stencilZFail=Ol,this.stencilZPass=Ol,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new si().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ki=class extends Un{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ta,vo=new C,na=new C,ia=new C,sa=new Ee,_o=new Ee,Dg=new ot,fl=new C,yo=new C,dl=new C,lm=new Ee,xf=new Ee,hm=new Ee,ls=class extends Vt{constructor(e=new ki){if(super(),this.isSprite=!0,this.type="Sprite",ta===void 0){ta=new gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xr(t,5);ta.setIndex([0,1,2,0,2,3]),ta.setAttribute("position",new Hs(n,3,0,!1)),ta.setAttribute("uv",new Hs(n,2,3,!1))}this.geometry=ta,this.material=e,this.center=new Ee(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ct('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),na.setFromMatrixScale(this.matrixWorld),Dg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ia.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&na.multiplyScalar(-ia.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;pl(fl.set(-.5,-.5,0),ia,a,na,s,r),pl(yo.set(.5,-.5,0),ia,a,na,s,r),pl(dl.set(.5,.5,0),ia,a,na,s,r),lm.set(0,0),xf.set(1,0),hm.set(1,1);let o=e.ray.intersectTriangle(fl,yo,dl,!1,vo);if(o===null&&(pl(yo.set(-.5,.5,0),ia,a,na,s,r),xf.set(0,1),o=e.ray.intersectTriangle(fl,dl,yo,!1,vo),o===null))return;let c=e.ray.origin.distanceTo(vo);c<e.near||c>e.far||t.push({distance:c,point:vo.clone(),uv:as.getInterpolation(vo,fl,yo,dl,lm,xf,hm,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function pl(i,e,t,n,s,r){sa.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(_o.x=r*sa.x-s*sa.y,_o.y=s*sa.x+r*sa.y):_o.copy(sa),i.copy(e),i.x+=_o.x,i.y+=_o.y,i.applyMatrix4(Dg)}var ss=new C,vf=new C,ml=new C,gl=new C,ks=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,t),ss.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vf.copy(e).add(t).multiplyScalar(.5),ml.copy(t).sub(e).normalize(),gl.copy(this.origin).sub(vf);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ml),o=gl.dot(this.direction),c=-gl.dot(ml),l=gl.lengthSq(),u=Math.abs(1-a*a),f,h,d,p;if(u>0)if(f=a*c-o,h=a*o-c,p=r*u,f>=0)if(h>=-p)if(h<=p){let x=1/u;f*=x,h*=x,d=f*(f+a*h+2*o)+h*(a*f+h+2*c)+l}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;else h<=-p?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l):h<=p?(f=0,h=Math.min(Math.max(-r,-c),r),d=h*(h+2*c)+l):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+h*(h+2*c)+l);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(vf).addScaledVector(ml,h),d}intersectSphere(e,t){if(e.radius<0)return null;ss.subVectors(e.center,this.origin);let n=ss.dot(this.direction),s=ss.dot(ss)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,d=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,b=n.y-a.y,_=n.z-a.z,y=Math.abs(c),S=Math.abs(l),M=Math.abs(u),v,E,L,P,U,V,te,A,j,k,J,be;if(y>=S&&y>=M?(L=c,V=f,j=p,be=g,c>=0?(v=l,E=u,P=h,U=d,te=x,A=m,k=b,J=_):(v=u,E=l,P=d,U=h,te=m,A=x,k=_,J=b)):S>=M?(L=l,V=h,j=x,be=b,l>=0?(v=u,E=c,P=d,U=f,te=m,A=p,k=_,J=g):(v=c,E=u,P=f,U=d,te=p,A=m,k=g,J=_)):(L=u,V=d,j=m,be=_,u>=0?(v=c,E=l,P=f,U=h,te=p,A=x,k=g,J=b):(v=l,E=c,P=h,U=f,te=x,A=p,k=b,J=g)),L===0)return null;let Y=v/L,oe=E/L,X=1/L,Ae=P-Y*V,N=U-oe*V,D=te-Y*j,B=A-oe*j,H=k-Y*be,G=J-oe*be,q=H*B-G*D,O=Ae*G-N*H,z=D*N-B*Ae;if(s){if(q<0||O<0||z<0)return null}else if((q<0||O<0||z<0)&&(q>0||O>0||z>0))return null;let Z=q+O+z;if(Z===0)return null;let Q=X*(q*V+O*j+z*be);return(Z>0?Q<0:Q>0)?null:this.at(Q/Z,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tn=class extends Un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},um=new ot,lr=new ks,bl=new Jn,fm=new C,xl=new C,vl=new C,_l=new C,_f=new C,yl=new C,dm=new C,Ml=new C,Ue=class extends Vt{constructor(e=new gt,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){yl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],f=r[c];u!==0&&(_f.fromBufferAttribute(f,e),a?yl.addScaledVector(_f,u):yl.addScaledVector(_f.sub(t),u))}t.add(yl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bl.copy(n.boundingSphere),bl.applyMatrix4(r),lr.copy(e.ray).recast(e.near),!(bl.containsPoint(lr.origin)===!1&&(lr.intersectSphere(bl,fm)===null||lr.origin.distanceToSquared(fm)>(e.far-e.near)**2))&&(um.copy(r).invert(),lr.copy(e.ray).applyMatrix4(um),!(n.boundingBox!==null&&lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,lr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=a[m.materialIndex],b=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,S=_;y<S;y+=3){let M=o.getX(y),v=o.getX(y+1),E=o.getX(y+2);s=Sl(this,g,e,n,l,u,f,M,v,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let b=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);s=Sl(this,a,e,n,l,u,f,b,_,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let m=h[p],g=a[m.materialIndex],b=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,S=_;y<S;y+=3){let M=y,v=y+1,E=y+2;s=Sl(this,g,e,n,l,u,f,M,v,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let b=m,_=m+1,y=m+2;s=Sl(this,a,e,n,l,u,f,b,_,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function px(i,e,t,n,s,r,a,o){let c;if(e.side===on?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===oi,o),c===null)return null;Ml.copy(o),Ml.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ml);return l<t.near||l>t.far?null:{distance:l,point:Ml.clone(),object:i}}function Sl(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,xl),i.getVertexPosition(c,vl),i.getVertexPosition(l,_l);let u=px(i,e,t,n,xl,vl,_l,dm);if(u){let f=new C;as.getBarycoord(dm,xl,vl,_l,f),s&&(u.uv=as.getInterpolatedAttribute(s,o,c,l,f,new Ee)),r&&(u.uv1=as.getInterpolatedAttribute(r,o,c,l,f,new Ee)),a&&(u.normal=as.getInterpolatedAttribute(a,o,c,l,f,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new C,materialIndex:0};as.getNormal(xl,vl,_l,h.normal),u.face=h,u.barycoord=f}return u}var Mo=new kt,pm=new kt,mm=new kt,mx=new kt,gm=new ot,El=new C,yf=new Jn,bm=new ot,Mf=new ks,Ho=class extends Ue{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Pf,this.bindMatrix=new ot,this.bindMatrixInverse=new ot,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,El),this.boundingBox.expandByPoint(El)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,El),this.boundingSphere.expandByPoint(El)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yf.copy(this.boundingSphere),yf.applyMatrix4(s),e.ray.intersectsSphere(yf)!==!1&&(bm.copy(s).invert(),Mf.copy(e.ray).applyMatrix4(bm),!(this.boundingBox!==null&&Mf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Mf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new kt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Pf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===mg?this.bindMatrixInverse.copy(this.bindMatrix).invert():rt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;pm.fromBufferAttribute(s.attributes.skinIndex,e),mm.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Mo.copy(t),t.set(0,0,0,0)):(Mo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Mo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=mm.getComponent(r);if(a!==0){let o=pm.getComponent(r);gm.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(mx.copy(Mo).applyMatrix4(gm),a)}}return t.isVector4&&(t.w=Mo.w),t.applyMatrix4(this.bindMatrixInverse)}},_a=class extends Vt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ya=class extends dn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=nn,u=nn,f,h){super(null,a,o,c,l,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xm=new ot,gx=new ot,ko=class i{constructor(e=[],t=[]){this.uuid=Di(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){rt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ot)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ot;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:gx;xm.multiplyMatrices(o,t[r]),xm.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ya(t,e,e,vi,ci);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(rt("Skeleton: No bone found with UUID:",r),a=new _a),this.bones.push(a),this.boneInverses.push(new ot().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},hs=class extends Pt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ra=new ot,vm=new ot,Tl=[],_m=new qn,bx=new ot,So=new Ue,Eo=new Jn,pn=class extends Ue{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ra),_m.copy(e.boundingBox).applyMatrix4(ra),this.boundingBox.union(_m)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ra),Eo.copy(e.boundingSphere).applyMatrix4(ra),this.boundingSphere.union(Eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(So.geometry=this.geometry,So.material=this.material,So.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(n),e.ray.intersectsSphere(Eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ra),vm.multiplyMatrices(n,ra),So.matrixWorld=vm,So.raycast(e,Tl);for(let a=0,o=Tl.length;a<o;a++){let c=Tl[a];c.instanceId=r,c.object=this,t.push(c)}Tl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ya(new Float32Array(s*this.count),s,this.count,yh,ci));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hr=new Jn,xx=new Ee(.5,.5),wl=new C,zs=class{constructor(e=new si,t=new si,n=new si,s=new si,r=new si,a=new si){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],b=r[12],_=r[13],y=r[14],S=r[15];if(s[0].setComponents(l-a,d-u,g-p,S-b).normalize(),s[1].setComponents(l+a,d+u,g+p,S+b).normalize(),s[2].setComponents(l+o,d+f,g+x,S+_).normalize(),s[3].setComponents(l-o,d-f,g-x,S-_).normalize(),n)s[4].setComponents(c,h,m,y).normalize(),s[5].setComponents(l-c,d-h,g-m,S-y).normalize();else if(s[4].setComponents(l-c,d-h,g-m,S-y).normalize(),t===gi)s[5].setComponents(l+c,d+h,g+m,S+y).normalize();else if(t===pa)s[5].setComponents(c,h,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(e){hr.center.set(0,0,0);let t=xx.distanceTo(e.center);return hr.radius=.7071067811865476+t,hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(wl.x=s.normal.x>0?e.max.x:e.min.x,wl.y=s.normal.y>0?e.max.y:e.min.y,wl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ym=new ot,Yl=class i{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ym.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new zs),n[s].setFromProjectionMatrix(ym,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new zs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ma=class extends Un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Kl=new C,Jl=new C,Mm=new ot,To=new ks,Al=new Jn,Sf=new C,Sm=new C,vr=class extends Vt{constructor(e=new gt,t=new Ma){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Kl.fromBufferAttribute(t,s-1),Jl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Kl.distanceTo(Jl);e.setAttribute("lineDistance",new Je(n,1))}else rt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Al.copy(n.boundingSphere),Al.applyMatrix4(s),Al.radius+=r,e.ray.intersectsSphere(Al)===!1)return;Mm.copy(s).invert(),To.copy(e.ray).applyMatrix4(Mm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=l){let g=u.getX(x),b=u.getX(x+1),_=Rl(this,e,To,c,g,b,x);_&&t.push(_)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(d),g=Rl(this,e,To,c,x,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,m=p-1;x<m;x+=l){let g=Rl(this,e,To,c,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Rl(this,e,To,c,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Rl(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Kl.fromBufferAttribute(o,s),Jl.fromBufferAttribute(o,r),t.distanceSqToSegment(Kl,Jl,Sf,Sm)>n)return;Sf.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Sf);if(!(l<e.near||l>e.far))return{distance:l,point:Sm.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Em=new C,Tm=new C,zo=class extends vr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Em.fromBufferAttribute(t,s),Tm.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Em.distanceTo(Tm);e.setAttribute("lineDistance",new Je(n,1))}else rt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Go=class extends vr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Sa=class extends Un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wm=new ot,Lf=new ks,Cl=new Jn,Pl=new C,Gs=class extends Vt{constructor(e=new gt,t=new Sa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(s),Cl.radius+=r,e.ray.intersectsSphere(Cl)===!1)return;wm.copy(s).invert(),Lf.copy(e.ray).applyMatrix4(wm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let p=h,x=d;p<x;p++){let m=l.getX(p);Pl.fromBufferAttribute(f,m),Am(Pl,m,c,s,e,t,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=h,x=d;p<x;p++)Pl.fromBufferAttribute(f,p),Am(Pl,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Am(i,e,t,n,s,r,a){let o=Lf.distanceSqToPoint(i);if(o<t){let c=new C;Lf.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Vo=class extends dn{constructor(e=[],t=Rr,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_r=class extends dn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var us=class extends dn{constructor(e,t,n=Li,s,r,a,o=nn,c=nn,l,u=cs,f=1){if(u!==cs&&u!==Ms)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ba(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Wo=class extends us{constructor(e,t=Li,n=Rr,s,r,a=nn,o=nn,c,l=cs){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},qo=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qe=class i extends gt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(f,2));function p(x,m,g,b,_,y,S,M,v,E,L){let P=y/v,U=S/E,V=y/2,te=S/2,A=M/2,j=v+1,k=E+1,J=0,be=0,Y=new C;for(let oe=0;oe<k;oe++){let X=oe*U-te;for(let Ae=0;Ae<j;Ae++){let N=Ae*P-V;Y[x]=N*b,Y[m]=X*_,Y[g]=A,l.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[g]=M>0?1:-1,u.push(Y.x,Y.y,Y.z),f.push(Ae/v),f.push(1-oe/E),J+=1}}for(let oe=0;oe<E;oe++)for(let X=0;X<v;X++){let Ae=h+X+j*oe,N=h+X+j*(oe+1),D=h+(X+1)+j*(oe+1),B=h+(X+1)+j*oe;c.push(Ae,N,B),c.push(N,D,B),be+=6}o.addGroup(d,be,L),d+=be,h+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ea=class i extends gt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new C,u=new Ee;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){let d=n+f/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(o,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},_t=class i extends gt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,x=[],m=n/2,g=0;b(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Je(f,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(d,2));function b(){let y=new C,S=new C,M=0,v=(t-e)/n;for(let E=0;E<=r;E++){let L=[],P=E/r,U=P*(t-e)+e;for(let V=0;V<=s;V++){let te=V/s,A=te*c+o,j=Math.sin(A),k=Math.cos(A);S.x=U*j,S.y=-P*n+m,S.z=U*k,f.push(S.x,S.y,S.z),y.set(j,v,k).normalize(),h.push(y.x,y.y,y.z),d.push(te,1-P),L.push(p++)}x.push(L)}for(let E=0;E<s;E++)for(let L=0;L<r;L++){let P=x[L][E],U=x[L+1][E],V=x[L+1][E+1],te=x[L][E+1];(e>0||L!==0)&&(u.push(P,U,te),M+=3),(t>0||L!==r-1)&&(u.push(U,V,te),M+=3)}l.addGroup(g,M,0),g+=M}function _(y){let S=p,M=new Ee,v=new C,E=0,L=y===!0?e:t,P=y===!0?1:-1;for(let V=1;V<=s;V++)f.push(0,m*P,0),h.push(0,P,0),d.push(.5,.5),p++;let U=p;for(let V=0;V<=s;V++){let A=V/s*c+o,j=Math.cos(A),k=Math.sin(A);v.x=L*k,v.y=m*P,v.z=L*j,f.push(v.x,v.y,v.z),h.push(0,P,0),M.x=j*.5+.5,M.y=k*.5*P+.5,d.push(M.x,M.y),p++}for(let V=0;V<s;V++){let te=S+V,A=U+V;y===!0?u.push(A,A+1,te):u.push(A+1,A,te),E+=3}l.addGroup(g,E,y===!0?1:2),g+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},On=class i extends _t{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xo=class i extends gt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(r.slice(),3)),this.setAttribute("uv",new Je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let _=new C,y=new C,S=new C;for(let M=0;M<t.length;M+=3)d(t[M+0],_),d(t[M+1],y),d(t[M+2],S),c(_,y,S,b)}function c(b,_,y,S){let M=S+1,v=[];for(let E=0;E<=M;E++){v[E]=[];let L=b.clone().lerp(y,E/M),P=_.clone().lerp(y,E/M),U=M-E;for(let V=0;V<=U;V++)V===0&&E===M?v[E][V]=L:v[E][V]=L.clone().lerp(P,V/U)}for(let E=0;E<M;E++)for(let L=0;L<2*(M-E)-1;L++){let P=Math.floor(L/2);L%2===0?(h(v[E][P+1]),h(v[E+1][P]),h(v[E][P])):(h(v[E][P+1]),h(v[E+1][P+1]),h(v[E+1][P]))}}function l(b){let _=new C;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(b),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function u(){let b=new C;for(let _=0;_<r.length;_+=3){b.x=r[_+0],b.y=r[_+1],b.z=r[_+2];let y=m(b)/2/Math.PI+.5,S=g(b)/Math.PI+.5;a.push(y,1-S)}p(),f()}function f(){for(let b=0;b<a.length;b+=6){let _=a[b+0],y=a[b+2],S=a[b+4],M=Math.max(_,y,S),v=Math.min(_,y,S);M>.9&&v<.1&&(_<.2&&(a[b+0]+=1),y<.2&&(a[b+2]+=1),S<.2&&(a[b+4]+=1))}}function h(b){r.push(b.x,b.y,b.z)}function d(b,_){let y=b*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function p(){let b=new C,_=new C,y=new C,S=new C,M=new Ee,v=new Ee,E=new Ee;for(let L=0,P=0;L<r.length;L+=9,P+=6){b.set(r[L+0],r[L+1],r[L+2]),_.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),M.set(a[P+0],a[P+1]),v.set(a[P+2],a[P+3]),E.set(a[P+4],a[P+5]),S.copy(b).add(_).add(y).divideScalar(3);let U=m(S);x(M,P+0,b,U),x(v,P+2,_,U),x(E,P+4,y,U)}}function x(b,_,y,S){S<0&&b.x===1&&(a[_]=b.x-1),y.x===0&&y.z===0&&(a[_]=S/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},ri=class i extends Xo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Ee:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,s=[],r=[],a=[],o=new C,c=new ot;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new C)}r[0]=new C,a[0]=new C;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(dt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(dt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ta=class extends ai{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,d=l-this.aY;c=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zl=class extends Ta{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function fd(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,f){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,d=(o-a)/u-(c-a)/(u+f)+(c-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Rm=new C,Cm=new C,Ef=new fd,Tf=new fd,wf=new fd,$l=class extends ai{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(Cm.subVectors(s[0],s[1]).add(s[0]),l=Cm);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Rm.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Rm),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d),m=Math.pow(h.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Ef.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,p,x,m),Tf.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,p,x,m),wf.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(Ef.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Tf.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),wf.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(Ef.calc(c),Tf.calc(c),wf.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Pm(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function vx(i,e){let t=1-i;return t*t*e}function _x(i,e){return 2*(1-i)*i*e}function yx(i,e){return i*i*e}function Po(i,e,t,n){return vx(i,e)+_x(i,t)+yx(i,n)}function Mx(i,e){let t=1-i;return t*t*t*e}function Sx(i,e){let t=1-i;return 3*t*t*i*e}function Ex(i,e){return 3*(1-i)*i*i*e}function Tx(i,e){return i*i*i*e}function Io(i,e,t,n,s){return Mx(i,e)+Sx(i,t)+Ex(i,n)+Tx(i,s)}var jo=class extends ai{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Io(e,s.x,r.x,a.x,o.x),Io(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ql=class extends ai{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Io(e,s.x,r.x,a.x,o.x),Io(e,s.y,r.y,a.y,o.y),Io(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yo=class extends ai{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eh=class extends ai{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends ai{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Po(e,s.x,r.x,a.x),Po(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},th=class extends ai{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Po(e,s.x,r.x,a.x),Po(e,s.y,r.y,a.y),Po(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends ai{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Pm(o,c.x,l.x,u.x,f.x),Pm(o,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},Df=Object.freeze({__proto__:null,ArcCurve:Zl,CatmullRomCurve3:$l,CubicBezierCurve:jo,CubicBezierCurve3:Ql,EllipseCurve:Ta,LineCurve:Yo,LineCurve3:eh,QuadraticBezierCurve:Ko,QuadraticBezierCurve3:th,SplineCurve:Jo}),nh=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Df[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Df[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Vs=class extends nh{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Yo(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ko(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new jo(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s),new Ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Jo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new Ta(e,t,n,s,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ii=class extends Vs{constructor(e){super(e),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Vs().fromJSON(s))}return this}};function wx(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ng(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Ix(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let u=o,f=c;for(let h=t;h<s;h+=t){let d=i[h],p=i[h+1];d<o&&(o=d),p<c&&(c=p),d>u&&(u=d),p>f&&(f=p)}l=Math.max(u-o,f-c),l=l!==0?32767/l:0}return Zo(r,a,t,o,c,l,0),a}function Ng(i,e,t,n,s){let r;if(s===Gx(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Im(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Im(a/n|0,i[a],i[a+1],r);return r&&wa(r,r.next)&&(Qo(r),r=r.next),r}function yr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(wa(t,t.next)||Jt(t.prev,t,t.next)===0)){if(Qo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Zo(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Ux(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Rx(i,n,s,r):Ax(i)){e.push(c.i,i.i,l.i),Qo(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Cx(yr(i),e),Zo(i,e,t,n,s,r,2)):a===2&&Px(i,e,t,n,s,r):Zo(yr(i),e,t,n,s,r,1);break}}}function Ax(i){let e=i.prev,t=i,n=i.next;if(Jt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(s,r,a),f=Math.min(o,c,l),h=Math.max(s,r,a),d=Math.max(o,c,l),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&wo(s,o,r,c,a,l,p.x,p.y)&&Jt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Rx(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Jt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,f=r.y,h=a.y,d=Math.min(o,c,l),p=Math.min(u,f,h),x=Math.max(o,c,l),m=Math.max(u,f,h),g=Nf(d,p,e,t,n),b=Nf(x,m,e,t,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=g&&y&&y.z<=b;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&wo(o,u,c,f,l,h,_.x,_.y)&&Jt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&wo(o,u,c,f,l,h,y.x,y.y)&&Jt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=g;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&wo(o,u,c,f,l,h,_.x,_.y)&&Jt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=b;){if(y.x>=d&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&wo(o,u,c,f,l,h,y.x,y.y)&&Jt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Cx(i,e){let t=i;do{let n=t.prev,s=t.next.next;!wa(n,s)&&Ug(n,t,t.next,s)&&$o(n,s)&&$o(s,n)&&(e.push(n.i,t.i,s.i),Qo(t),Qo(t.next),t=i=s),t=t.next}while(t!==i);return yr(t)}function Px(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Hx(a,o)){let c=Og(a,o);a=yr(a,a.next),c=yr(c,c.next),Zo(a,e,t,n,s,r,0),Zo(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Ix(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=Ng(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Bx(l))}s.sort(Lx);for(let r=0;r<s.length;r++)t=Dx(s[r],t);return t}function Lx(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Dx(i,e){let t=Nx(i,e);if(!t)return e;let n=Og(t,i);return yr(n,n.next),yr(t,t.next)}function Nx(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(wa(i,t))return t;do{if(wa(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Fg(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);$o(t,i)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&Fx(a,t)))&&(a=t,u=f)}t=t.next}while(t!==o);return a}function Fx(i,e){return Jt(i.prev,i,e.prev)<0&&Jt(e.next,i,i.next)<0}function Ux(i,e,t,n){let s=i;do s.z===0&&(s.z=Nf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ox(s)}function Ox(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Nf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Bx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Fg(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function wo(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Fg(i,e,t,n,s,r,a,o)}function Hx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!kx(i,e)&&($o(i,e)&&$o(e,i)&&zx(i,e)&&(Jt(i.prev,i,e.prev)||Jt(i,e.prev,e))||wa(i,e)&&Jt(i.prev,i,i.next)>0&&Jt(e.prev,e,e.next)>0)}function Jt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function wa(i,e){return i.x===e.x&&i.y===e.y}function Ug(i,e,t,n){let s=Ll(Jt(i,e,t)),r=Ll(Jt(i,e,n)),a=Ll(Jt(t,n,i)),o=Ll(Jt(t,n,e));return!!(s!==r&&a!==o||s===0&&Il(i,t,e)||r===0&&Il(i,n,e)||a===0&&Il(t,i,n)||o===0&&Il(t,e,n))}function Il(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ll(i){return i>0?1:i<0?-1:0}function kx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ug(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function $o(i,e){return Jt(i.prev,i,i.next)<0?Jt(i,e,i.next)>=0&&Jt(i,i.prev,e)>=0:Jt(i,e,i.prev)<0||Jt(i,i.next,e)<0}function zx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Og(i,e){let t=Ff(i.i,i.x,i.y),n=Ff(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Im(i,e,t,n){let s=Ff(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ff(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gx(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Uf=class{static triangulate(e,t,n=2){return wx(e,t,n)}},bi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Lm(e),Dm(n,e);let a=e.length;t.forEach(Lm);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Dm(n,t[c]);let o=Uf.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Lm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Dm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ws=class i extends gt{constructor(e=new Ii([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Je(s,3)),this.setAttribute("uv",new Je(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Vx,_,y=!1,S,M,v,E;if(g){_=g.getSpacedPoints(u),y=!0,h=!1;let ee=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(u,ee),M=new C,v=new C,E=new C}h||(m=0,d=0,p=0,x=0);let L=o.extractPoints(l),P=L.shape,U=L.holes;if(!bi.isClockWise(P)){P=P.reverse();for(let ee=0,xe=U.length;ee<xe;ee++){let Te=U[ee];bi.isClockWise(Te)&&(U[ee]=Te.reverse())}}function te(ee){let Te=10000000000000001e-36,fe=ee[0];for(let he=1;he<=ee.length;he++){let Oe=he%ee.length,ne=ee[Oe],ie=ne.x-fe.x,re=ne.y-fe.y,ve=ie*ie+re*re,I=Math.max(Math.abs(ne.x),Math.abs(ne.y),Math.abs(fe.x),Math.abs(fe.y)),we=Te*I*I;if(ve<=we){ee.splice(Oe,1),he--;continue}fe=ne}}te(P),U.forEach(te);let A=U.length,j=P;for(let ee=0;ee<A;ee++){let xe=U[ee];P=P.concat(xe)}function k(ee,xe,Te){return xe||ct("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(xe,Te)}let J=P.length;function be(ee,xe,Te){let fe,he,Oe,ne=ee.x-xe.x,ie=ee.y-xe.y,re=Te.x-ee.x,ve=Te.y-ee.y,I=ne*ne+ie*ie,we=ne*ve-ie*re;if(Math.abs(we)>Number.EPSILON){let Ne=Math.sqrt(I),Ie=Math.sqrt(re*re+ve*ve),se=xe.x-ie/Ne,Be=xe.y+ne/Ne,Fe=Te.x-ve/Ie,Ce=Te.y+re/Ie,R=((Fe-se)*ve-(Ce-Be)*re)/(ne*ve-ie*re);fe=se+ne*R-ee.x,he=Be+ie*R-ee.y;let T=fe*fe+he*he;if(T<=2)return new Ee(fe,he);Oe=Math.sqrt(T/2)}else{let Ne=!1;ne>Number.EPSILON?re>Number.EPSILON&&(Ne=!0):ne<-Number.EPSILON?re<-Number.EPSILON&&(Ne=!0):Math.sign(ie)===Math.sign(ve)&&(Ne=!0),Ne?(fe=-ie,he=ne,Oe=Math.sqrt(I)):(fe=ne,he=ie,Oe=Math.sqrt(I/2))}return new Ee(fe/Oe,he/Oe)}let Y=[];for(let ee=0,xe=j.length,Te=xe-1,fe=ee+1;ee<xe;ee++,Te++,fe++)Te===xe&&(Te=0),fe===xe&&(fe=0),Y[ee]=be(j[ee],j[Te],j[fe]);let oe=[],X,Ae=Y.concat();for(let ee=0,xe=A;ee<xe;ee++){let Te=U[ee];X=[];for(let fe=0,he=Te.length,Oe=he-1,ne=fe+1;fe<he;fe++,Oe++,ne++)Oe===he&&(Oe=0),ne===he&&(ne=0),X[fe]=be(Te[fe],Te[Oe],Te[ne]);oe.push(X),Ae=Ae.concat(X)}let N;if(m===0)N=bi.triangulateShape(j,U);else{let ee=[],xe=[];for(let Te=0;Te<m;Te++){let fe=Te/m,he=d*Math.cos(fe*Math.PI/2),Oe=p*Math.sin(fe*Math.PI/2)+x;for(let ne=0,ie=j.length;ne<ie;ne++){let re=k(j[ne],Y[ne],Oe);O(re.x,re.y,-he),fe===0&&ee.push(re)}for(let ne=0,ie=A;ne<ie;ne++){let re=U[ne];X=oe[ne];let ve=[];for(let I=0,we=re.length;I<we;I++){let Ne=k(re[I],X[I],Oe);O(Ne.x,Ne.y,-he),fe===0&&ve.push(Ne)}fe===0&&xe.push(ve)}}N=bi.triangulateShape(ee,xe)}let D=N.length,B=p+x;for(let ee=0;ee<J;ee++){let xe=h?k(P[ee],Ae[ee],B):P[ee];y?(v.copy(S.normals[0]).multiplyScalar(xe.x),M.copy(S.binormals[0]).multiplyScalar(xe.y),E.copy(_[0]).add(v).add(M),O(E.x,E.y,E.z)):O(xe.x,xe.y,0)}for(let ee=1;ee<=u;ee++)for(let xe=0;xe<J;xe++){let Te=h?k(P[xe],Ae[xe],B):P[xe];y?(v.copy(S.normals[ee]).multiplyScalar(Te.x),M.copy(S.binormals[ee]).multiplyScalar(Te.y),E.copy(_[ee]).add(v).add(M),O(E.x,E.y,E.z)):O(Te.x,Te.y,f/u*ee)}for(let ee=m-1;ee>=0;ee--){let xe=ee/m,Te=d*Math.cos(xe*Math.PI/2),fe=p*Math.sin(xe*Math.PI/2)+x;for(let he=0,Oe=j.length;he<Oe;he++){let ne=k(j[he],Y[he],fe);O(ne.x,ne.y,f+Te)}for(let he=0,Oe=U.length;he<Oe;he++){let ne=U[he];X=oe[he];for(let ie=0,re=ne.length;ie<re;ie++){let ve=k(ne[ie],X[ie],fe);y?O(ve.x,ve.y+_[u-1].y,_[u-1].x+Te):O(ve.x,ve.y,f+Te)}}}H(),G();function H(){let ee=s.length/3;if(h){let xe=0,Te=J*xe;for(let fe=0;fe<D;fe++){let he=N[fe];z(he[2]+Te,he[1]+Te,he[0]+Te)}xe=u+m*2,Te=J*xe;for(let fe=0;fe<D;fe++){let he=N[fe];z(he[0]+Te,he[1]+Te,he[2]+Te)}}else{for(let xe=0;xe<D;xe++){let Te=N[xe];z(Te[2],Te[1],Te[0])}for(let xe=0;xe<D;xe++){let Te=N[xe];z(Te[0]+J*u,Te[1]+J*u,Te[2]+J*u)}}n.addGroup(ee,s.length/3-ee,0)}function G(){let ee=s.length/3,xe=0;q(j,xe),xe+=j.length;for(let Te=0,fe=U.length;Te<fe;Te++){let he=U[Te];q(he,xe),xe+=he.length}n.addGroup(ee,s.length/3-ee,1)}function q(ee,xe){let Te=ee.length;for(;--Te>=0;){let fe=Te,he=Te-1;he<0&&(he=ee.length-1);for(let Oe=0,ne=u+m*2;Oe<ne;Oe++){let ie=J*Oe,re=J*(Oe+1),ve=xe+fe+ie,I=xe+he+ie,we=xe+he+re,Ne=xe+fe+re;Z(ve,I,we,Ne)}}}function O(ee,xe,Te){c.push(ee),c.push(xe),c.push(Te)}function z(ee,xe,Te){Q(ee),Q(xe),Q(Te);let fe=s.length/3,he=b.generateTopUV(n,s,fe-3,fe-2,fe-1);ce(he[0]),ce(he[1]),ce(he[2])}function Z(ee,xe,Te,fe){Q(ee),Q(xe),Q(fe),Q(xe),Q(Te),Q(fe);let he=s.length/3,Oe=b.generateSideWallUV(n,s,he-6,he-3,he-2,he-1);ce(Oe[0]),ce(Oe[1]),ce(Oe[3]),ce(Oe[1]),ce(Oe[2]),ce(Oe[3])}function Q(ee){s.push(c[ee*3+0]),s.push(c[ee*3+1]),s.push(c[ee*3+2])}function ce(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Wx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Df[s.type]().fromJSON(s)),new i(n,e.options)}},Vx={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new Ee(r,a),new Ee(o,c),new Ee(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new Ee(a,1-c),new Ee(l,1-f),new Ee(h,1-p),new Ee(x,1-g)]:[new Ee(o,1-c),new Ee(u,1-f),new Ee(d,1-p),new Ee(m,1-g)]}};function Wx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Aa=class i extends Xo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ec=class i extends gt{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=dt(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/t,f=new C,h=new Ee,d=new C,p=new C,x=new C,m=0,g=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:m=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(p)}for(let b=0;b<=t;b++){let _=n+b*u*s,y=Math.sin(_),S=Math.cos(_);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*y,f.y=e[M].y,f.z=e[M].x*S,a.push(f.x,f.y,f.z),h.x=b/t,h.y=M/(e.length-1),o.push(h.x,h.y);let v=c[3*M+0]*y,E=c[3*M+1],L=c[3*M+0]*S;l.push(v,E,L)}}for(let b=0;b<t;b++)for(let _=0;_<e.length-1;_++){let y=_+b*e.length,S=y,M=y+e.length,v=y+e.length+1,E=y+1;r.push(S,M,E),r.push(v,E,M)}this.setIndex(r),this.setAttribute("position",new Je(a,3)),this.setAttribute("uv",new Je(o,2)),this.setAttribute("normal",new Je(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var mn=class i extends gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,f=e/o,h=t/c,d=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let b=g*h-a;for(let _=0;_<l;_++){let y=_*f-r;p.push(y,-b,0),x.push(0,0,1),m.push(_/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let b=0;b<o;b++){let _=b+l*g,y=b+l*(g+1),S=b+1+l*(g+1),M=b+1+l*g;d.push(_,y,M),d.push(y,S,M)}this.setIndex(d),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},fs=class i extends gt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],u=[],f=e,h=(t-e)/s,d=new C,p=new Ee;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=f*Math.cos(g),d.y=f*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}f+=h}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let b=g+m,_=b,y=b+n+1,S=b+n+2,M=b+1;o.push(_,y,M),o.push(y,S,M)}}this.setIndex(o),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},tc=class i extends gt{constructor(e=new Ii([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Je(s,3)),this.setAttribute("normal",new Je(r,3)),this.setAttribute("uv",new Je(a,2));function l(u){let f=s.length/3,h=u.extractPoints(t),d=h.shape,p=h.holes;bi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let b=p[m];bi.isClockWise(b)===!0&&(p[m]=b.reverse())}let x=bi.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let b=p[m];d=d.concat(b)}for(let m=0,g=d.length;m<g;m++){let b=d[m];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let m=0,g=x.length;m<g;m++){let b=x[m],_=b[0]+f,y=b[1]+f,S=b[2]+f;n.push(_,y,S),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return qx(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function qx(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Mr=class i extends gt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],f=new C,h=new C,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let b=[],_=g/n,y=a+_*o,S=e*Math.cos(y),M=Math.sqrt(e*e-S*S),v=0;g===0&&a===0?v=.5/t:g===n&&c===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){let L=E/t,P=s+L*r;f.x=-M*Math.cos(P),f.y=S,f.z=M*Math.sin(P),p.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),m.push(L+v,1-_),b.push(l++)}u.push(b)}for(let g=0;g<n;g++)for(let b=0;b<t;b++){let _=u[g][b+1],y=u[g][b],S=u[g+1][b],M=u[g+1][b+1];(g!==0||a>0)&&d.push(_,y,M),(g!==n-1||c<Math.PI)&&d.push(y,S,M)}this.setIndex(d),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var zi=class i extends gt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],f=[],h=new C,d=new C,p=new C;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=s;g++){let b=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(b),d.y=(e+t*Math.cos(m))*Math.sin(b),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(g/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,b=(s+1)*(x-1)+m-1,_=(s+1)*(x-1)+m,y=(s+1)*x+m;c.push(g,b,y),c.push(b,_,y)}this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ir(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Nm(s))s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Nm(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Bn(i){let e={};for(let t=0;t<i.length;t++){let n=Ir(i[t]);for(let s in n)e[s]=n[s]}return e}function Nm(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function dd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var Es={clone:Ir,merge:Bn},jx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qt=class extends Un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jx,this.fragmentShader=Yx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ir(e.uniforms),this.uniformsGroups=Xx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new C().fromArray(s.value);break;case"v4":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ra=class extends qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},tt=class extends Un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bt=class extends tt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return dr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){dr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var nc=class extends Un{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=ph,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ih=class extends Un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_g,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sh=class extends Un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Bs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ao(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Kx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Fm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Jx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Gi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rh=class extends Gi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ur,endingEnd:ur}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fr:r=e,o=2*t-n;break;case Lo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case fr:a=e,c=2*n-t;break;case Lo:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-h*m+2*h*x-h*p,b=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*p+1,_=(-1-d)*m+(1.5+d)*x+.5*p,y=d*m-d*x;for(let S=0;S!==o;++S)r[S]=g*a[u+S]+b*a[l+S]+_*a[c+S]+y*a[f+S];return r}},ic=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*f+a[c+h]*u;return r}},ah=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},oh=class extends Gi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*x+a[c+m]*p;return r}let h=o*2,d=e-1;for(let p=0;p!==o;++p){let x=a[l+p],m=a[c+p],g=d*h+p*2,b=f[g],_=f[g+1],y=e*h+p*2,S=u[y],M=u[y+1],v=$x(n,t,b,S,s);r[p]=Bg(v,x,_,M,m)}return r}};function Bg(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Zx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function $x(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Bg(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Zx(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Bs(t,this.TimeBufferType),this.values=Bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Bs(e.times,Array),values:Bs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ao(e.settings)&&(n.settings={inTangents:Bs(e.settings.inTangents,Array),outTangents:Bs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ah(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new oh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case pr:t=this.InterpolantFactoryMethodDiscrete;break;case mr:t=this.InterpolantFactoryMethodLinear;break;case Ul:t=this.InterpolantFactoryMethodSmooth;break;case If:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return rt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return mr;case this.InterpolantFactoryMethodSmooth:return Ul;case this.InterpolantFactoryMethodBezier:return If}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ao(this.settings)&&(Um(this.settings.inTangents,e),Um(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ao(this.settings)&&(Om(this.settings.inTangents,e),Om(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){ct("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ct("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Ub(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ct("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ul,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let x=t[f+p];if(x!==t[h+p]||x!==t[d+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ao(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Um(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Om(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Zn.prototype.ValueTypeName="";Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=mr;var ds=class extends Zn{constructor(e,t,n){super(e,t,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=pr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};sc.prototype.ValueTypeName="color";var ps=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};ps.prototype.ValueTypeName="number";var ch=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Ot.slerpFlat(r,0,a,l-o,a,l,c);return r}},ms=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ch(this.times,this.values,this.getValueSize(),e)}};ms.prototype.ValueTypeName="quaternion";ms.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends Zn{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=pr;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var qs=class extends Zn{constructor(e,t,n,s){super(e,t,n,s)}};qs.prototype.ValueTypeName="vector";var bs=class{constructor(e="",t=-1,n=[],s=tu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Di(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(ev(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Zn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=Kx(c);c=Fm(c,1,u),l=Fm(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new ps(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let f=u[1],h=s[f];h||(s[f]=h=[]),h.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Qx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ps;case"vector":case"vector2":case"vector3":case"vector4":return qs;case"color":return sc;case"quaternion":return ms;case"bool":case"boolean":return ds;case"string":return gs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function ev(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Qx(i.type);if(i.times===void 0){let n=[],s=[];Jx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ao(i.settings)&&(t.settings={inTangents:Bs(i.settings.inTangents,Float32Array),outTangents:Bs(i.settings.outTangents,Float32Array)}),t}var Hi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Bm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Bm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Bm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var lh=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],p=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hg=new lh,Vi=class{constructor(e){this.manager=e!==void 0?e:Hg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Vi.DEFAULT_MATERIAL_NAME="__DEFAULT";var rs={},Of=class extends Error{constructor(e,t){super(e),this.response=t}},Ca=class extends Vi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Hi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(rs[e]!==void 0){rs[e].push({onLoad:t,onProgress:n,onError:s});return}rs[e]=[],rs[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&rt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=rs[e],f=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0,x=0,m=new ReadableStream({start(g){b();function b(){f.read().then(({done:_,value:y})=>{if(_)g.close();else{x+=y.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let M=0,v=u.length;M<v;M++){let E=u[M];E.onProgress&&E.onProgress(S)}g.enqueue(y),b()}},_=>{g.error(_)})}}});return new Response(m)}else throw new Of(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),h=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Hi.add(`file:${e}`,l);let u=rs[e];delete rs[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=rs[e];if(u===void 0)throw this.manager.itemError(e),l;delete rs[e];for(let f=0,h=u.length;f<h;f++){let d=u[f];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var aa=new WeakMap,hh=class extends Vi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Hi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=aa.get(a);f===void 0&&(f=[],aa.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=ma("img");function c(){u(),t&&t(this);let f=aa.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}aa.delete(this),r.manager.itemEnd(e)}function l(f){u(),s&&s(f),Hi.remove(`image:${e}`);let h=aa.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(f)}aa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Hi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Sr=class extends Vi{constructor(e){super(e)}load(e,t,n,s){let r=new dn,a=new hh(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Er=class extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},rc=class extends Er{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Af=new ot,Hm=new C,km=new C,Pa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=$n,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hm),km.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(km),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Af.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Af,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===pa||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Af)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Dl=new C,Nl=new Ot,Bi=new C,ac=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Dl,Nl,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dl,Nl,Bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Dl,Nl,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dl,Nl,Bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Os=new C,zm=new Ee,Gm=new Ee,un=class extends ac{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Os.x,Os.y).multiplyScalar(-e/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Os.x,Os.y).multiplyScalar(-e/Os.z)}getViewSize(e,t){return this.getViewBounds(e,zm,Gm),t.subVectors(Gm,zm)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ro*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Bf=class extends Pa{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=gr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},oc=class extends Er{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Bf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Hf=class extends Pa{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}},xs=class extends Er{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Hf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},vs=class extends ac{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kf=class extends Pa{constructor(){super(new vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xs=class extends Er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new kf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var _s=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Rf=new WeakMap,cc=class extends Vi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&rt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&rt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Hi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Rf.has(a)===!0?(s&&s(Rf.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Hi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Rf.set(c,l),Hi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Hi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var oa=-90,ca=1,Ia=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(oa,ca,e,t);s.layers=this.layers,this.add(s);let r=new un(oa,ca,e,t);r.layers=this.layers,this.add(r);let a=new un(oa,ca,e,t);a.layers=this.layers,this.add(a);let o=new un(oa,ca,e,t);o.layers=this.layers,this.add(o);let c=new un(oa,ca,e,t);c.layers=this.layers,this.add(c);let l=new un(oa,ca,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},uh=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},lc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=tv.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function tv(){this._document.hidden===!1&&this.reset()}var fh=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Ot.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;Ot.multiplyQuaternionsFlat(e,a,e,t,e,n),Ot.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},pd="\\[\\]\\.:\\/",nv=new RegExp("["+pd+"]","g"),md="[^"+pd+"]",iv="[^"+pd.replace("\\.","")+"]",sv=/((?:WC+[\/:])*)/.source.replace("WC",md),rv=/(WCOD+)?/.source.replace("WCOD",iv),av=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",md),ov=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",md),cv=new RegExp("^"+sv+rv+av+ov+"$"),lv=["material","materials","bones","map"],zf=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nv,"")}static parseTrackName(e){let t=cv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=zf;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dh=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:ur,endingEnd:ur};for(let l=0;l!==a;++l){let u=r[l].createInterpolant(null);o[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=bg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case vg:for(let u=0,f=c.length;u!==f;++u)c[u].evaluate(a),l[u].accumulateAdditive(o);break;case tu:default:for(let u=0,f=c.length;u!==f;++u)c[u].evaluate(a),l[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===xg;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===gg){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=fr,s.endingEnd=fr):(e?s.endingStart=this.zeroSlopeAtStart?fr:ur:s.endingStart=Lo,t?s.endingEnd=this.zeroSlopeAtEnd?fr:ur:s.endingEnd=Lo)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},hv=new Float32Array(1),hc=class extends Pi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l[c];u===void 0&&(u={},l[c]=u);for(let f=0;f!==r;++f){let h=s[f],d=h.name,p=u[d];if(p!==void 0)++p.referenceCount,a[f]=p;else{if(p=a[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,d));continue}let x=t&&t._propertyBindings[f].binding.parsedPath;p=new fh(zt.create(n,d,x),h.ValueTypeName,h.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,d),a[f]=p}o[f].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let f=o.actionByRoot,h=(e._localRoot||this._root).uuid;delete f[h],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ic(new Float32Array(2),new Float32Array(2),1,hv),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?bs.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=tu),c!==void 0){let f=c.actionByRoot[r];if(f!==void 0&&f.blendMode===n)return f;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let u=new dh(this,a,t,n);return this._bindAction(u,l),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?bs.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let u=l._cacheIndex,f=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,f._cacheIndex=u,t[u]=f,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a in n){let o=n[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Vm=new ot,uc=class{constructor(e,t,n=0,s=1/0){this.ray=new ks(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new xa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ct("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vm),this}intersectObject(e,t=!0,n=[]){return Gf(e,this,n,t),n.sort(Wm),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Gf(e[s],this,n,t);return n.sort(Wm),n}};function Wm(i,e){return i.distance-e.distance}function Gf(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Gf(r[a],e,t,!0)}}var Vf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var qm=new C,Fl=new C,la=new C,ha=new C,Cf=new C,uv=new C,fv=new C,fc=class{constructor(e=new C,t=new C){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){qm.subVectors(e,this.start),Fl.subVectors(this.end,this.start);let n=Fl.dot(Fl);if(n===0)return 0;let r=Fl.dot(qm)/n;return t&&(r=dt(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=uv,n=fv){let s=10000000000000001e-32,r,a,o=this.start,c=e.start,l=this.end,u=e.end;la.subVectors(l,o),ha.subVectors(u,c),Cf.subVectors(o,c);let f=la.dot(la),h=ha.dot(ha),d=ha.dot(Cf);if(f<=s&&h<=s)return t.copy(o),n.copy(c),t.distanceToSquared(n);if(f<=s)r=0,a=d/h,a=dt(a,0,1);else{let p=la.dot(Cf);if(h<=s)a=0,r=dt(-p/f,0,1);else{let x=la.dot(ha),m=f*h-x*x;m!==0?r=dt((x*d-p*h)/m,0,1):r=0,a=(x*r+d)/h,a<0?(a=0,r=dt(-p/f,0,1)):a>1&&(a=1,r=dt((x-p)/f,0,1))}}return t.copy(o).addScaledVector(la,r),n.copy(c).addScaledVector(ha,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function gd(i,e,t,n){let s=dv(n);switch(t){case ed:return i*e;case yh:return i*e/s.components*s.byteLength;case Mh:return i*e/s.components*s.byteLength;case Ys:return i*e*2/s.components*s.byteLength;case Sh:return i*e*2/s.components*s.byteLength;case td:return i*e*3/s.components*s.byteLength;case vi:return i*e*4/s.components*s.byteLength;case Eh:return i*e*4/s.components*s.byteLength;case vc:case _c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yc:case Mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wh:case Rh:return Math.max(i,16)*Math.max(e,8)/4;case Th:case Ah:return Math.max(i,8)*Math.max(e,8)/2;case Ch:case Ph:case Lh:case Dh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ih:case Sc:case Nh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Oh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Hh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case kh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Gh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Vh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case jh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Yh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Kh:case Jh:case Zh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $h:case Qh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ec:case eu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dv(i){switch(i){case $n:case Jf:return{byteLength:1,components:1};case Fa:case Zf:case gn:return{byteLength:2,components:1};case vh:case _h:return{byteLength:2,components:4};case Li:case xh:case ci:return{byteLength:4,components:1};case $f:case Qf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function o0(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function mv(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,u);else{f.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<f.length;d++){let p=f[h],x=f[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++h,f[h]=x)}f.length=h+1;for(let d=0,p=f.length;d<p;d++){let x=f[d];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var gv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bv=`#ifdef USE_ALPHAHASH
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
#endif`,xv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_v=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mv=`#ifdef USE_AOMAP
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
#endif`,Sv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ev=`#ifdef USE_BATCHING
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
#endif`,Tv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Av=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cv=`#ifdef USE_IRIDESCENCE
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
#endif`,Pv=`#ifdef USE_BUMPMAP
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
#endif`,Iv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Uv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hv=`#define PI 3.141592653589793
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
} // validated`,kv=`vec3 transformedNormal = objectNormal;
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
#endif`,zv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jv=`#ifdef USE_ENVMAP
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
#endif`,Yv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kv=`#ifdef USE_ENVMAP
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
#endif`,Jv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zv=`#ifdef USE_ENVMAP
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
#endif`,$v=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n_=`#ifdef USE_GRADIENTMAP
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
}`,i_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,o_=`#ifdef USE_ENVMAP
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
#endif`,c_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f_=`PhysicalMaterial material;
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
#endif`,d_=`uniform sampler2D dfgLUT;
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
}`,p_=`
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
#endif`,m_=`#if defined( RE_IndirectDiffuse )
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
#endif`,g_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,x_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,__=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,M_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T_=`#if defined( USE_POINTS_UV )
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
#endif`,w_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C_=`#if defined( USE_MORPHCOLORS )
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
#endif`,P_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I_=`#ifdef USE_MORPHTARGETS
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
#endif`,L_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,B_=`#ifdef USE_NORMALMAP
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
#endif`,H_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e1=`float getShadowMask() {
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
}`,t1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n1=`#ifdef USE_SKINNING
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
#endif`,i1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,s1=`#ifdef USE_SKINNING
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
#endif`,r1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,a1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l1=`#ifdef USE_TRANSMISSION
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
#endif`,h1=`#ifdef USE_TRANSMISSION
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
#endif`,u1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,m1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g1=`uniform sampler2D t2D;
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
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x1=`uniform float backgroundBlurriness;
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
}`,v1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y1=`#include <common>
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
}`,M1=`#if DEPTH_PACKING == 3200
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
}`,S1=`#define DISTANCE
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
}`,E1=`#define DISTANCE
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
}`,T1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A1=`uniform float scale;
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
}`,R1=`uniform vec3 diffuse;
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
}`,C1=`#include <common>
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
}`,P1=`uniform vec3 diffuse;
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
}`,I1=`#define LAMBERT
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
}`,L1=`#define LAMBERT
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
}`,D1=`#define MATCAP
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
}`,N1=`#define MATCAP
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
}`,F1=`#define NORMAL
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
}`,U1=`#define NORMAL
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
}`,O1=`#define PHONG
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
}`,B1=`#define PHONG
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
}`,H1=`#define STANDARD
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
}`,k1=`#define STANDARD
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
}`,z1=`#define TOON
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
}`,G1=`#define TOON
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
}`,V1=`uniform float size;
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
}`,W1=`uniform vec3 diffuse;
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
}`,q1=`#include <common>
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
}`,X1=`uniform vec3 color;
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
}`,j1=`uniform float rotation;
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
}`,Y1=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:gv,alphahash_pars_fragment:bv,alphamap_fragment:xv,alphamap_pars_fragment:vv,alphatest_fragment:_v,alphatest_pars_fragment:yv,aomap_fragment:Mv,aomap_pars_fragment:Sv,batching_pars_vertex:Ev,batching_vertex:Tv,begin_vertex:wv,beginnormal_vertex:Av,bsdfs:Rv,iridescence_fragment:Cv,bumpmap_pars_fragment:Pv,clipping_planes_fragment:Iv,clipping_planes_pars_fragment:Lv,clipping_planes_pars_vertex:Dv,clipping_planes_vertex:Nv,color_fragment:Fv,color_pars_fragment:Uv,color_pars_vertex:Ov,color_vertex:Bv,common:Hv,defaultnormal_vertex:kv,displacementmap_pars_vertex:zv,displacementmap_vertex:Gv,emissivemap_fragment:Vv,emissivemap_pars_fragment:Wv,colorspace_fragment:qv,colorspace_pars_fragment:Xv,envmap_fragment:jv,envmap_common_pars_fragment:Yv,envmap_pars_fragment:Kv,envmap_pars_vertex:Jv,envmap_physical_pars_fragment:o_,envmap_vertex:Zv,fog_vertex:$v,fog_pars_vertex:Qv,fog_fragment:e_,fog_pars_fragment:t_,gradientmap_pars_fragment:n_,lightmap_pars_fragment:i_,lights_lambert_fragment:s_,lights_lambert_pars_fragment:r_,lights_pars_begin:a_,lights_toon_fragment:c_,lights_toon_pars_fragment:l_,lights_phong_fragment:h_,lights_phong_pars_fragment:u_,lights_physical_fragment:f_,lights_physical_pars_fragment:d_,lights_fragment_begin:p_,lights_fragment_maps:m_,lights_fragment_end:g_,lightprobes_pars_fragment:b_,logdepthbuf_fragment:x_,logdepthbuf_pars_fragment:v_,logdepthbuf_pars_vertex:__,logdepthbuf_vertex:y_,map_fragment:M_,map_pars_fragment:S_,map_particle_fragment:E_,map_particle_pars_fragment:T_,metalnessmap_fragment:w_,metalnessmap_pars_fragment:A_,morphinstance_vertex:R_,morphcolor_vertex:C_,morphnormal_vertex:P_,morphtarget_pars_vertex:I_,morphtarget_vertex:L_,normal_fragment_begin:D_,normal_fragment_maps:N_,normal_pars_fragment:F_,normal_pars_vertex:U_,normal_vertex:O_,normalmap_pars_fragment:B_,clearcoat_normal_fragment_begin:H_,clearcoat_normal_fragment_maps:k_,clearcoat_pars_fragment:z_,iridescence_pars_fragment:G_,opaque_fragment:V_,packing:W_,premultiplied_alpha_fragment:q_,project_vertex:X_,dithering_fragment:j_,dithering_pars_fragment:Y_,roughnessmap_fragment:K_,roughnessmap_pars_fragment:J_,shadowmap_pars_fragment:Z_,shadowmap_pars_vertex:$_,shadowmap_vertex:Q_,shadowmask_pars_fragment:e1,skinbase_vertex:t1,skinning_pars_vertex:n1,skinning_vertex:i1,skinnormal_vertex:s1,specularmap_fragment:r1,specularmap_pars_fragment:a1,tonemapping_fragment:o1,tonemapping_pars_fragment:c1,transmission_fragment:l1,transmission_pars_fragment:h1,uv_pars_fragment:u1,uv_pars_vertex:f1,uv_vertex:d1,worldpos_vertex:p1,background_vert:m1,background_frag:g1,backgroundCube_vert:b1,backgroundCube_frag:x1,cube_vert:v1,cube_frag:_1,depth_vert:y1,depth_frag:M1,distance_vert:S1,distance_frag:E1,equirect_vert:T1,equirect_frag:w1,linedashed_vert:A1,linedashed_frag:R1,meshbasic_vert:C1,meshbasic_frag:P1,meshlambert_vert:I1,meshlambert_frag:L1,meshmatcap_vert:D1,meshmatcap_frag:N1,meshnormal_vert:F1,meshnormal_frag:U1,meshphong_vert:O1,meshphong_frag:B1,meshphysical_vert:H1,meshphysical_frag:k1,meshtoon_vert:z1,meshtoon_frag:G1,points_vert:V1,points_frag:W1,shadow_vert:q1,shadow_frag:X1,sprite_vert:j1,sprite_frag:Y1},We={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},ji={basic:{uniforms:Bn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:Bn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:Bn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:Bn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:Bn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new Ye(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:Bn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:Bn([We.points,We.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:Bn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:Bn([We.common,We.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:Bn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:Bn([We.sprite,We.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:Bn([We.common,We.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:Bn([We.lights,We.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};ji.physical={uniforms:Bn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var su={r:0,b:0,g:0},K1=new ot,c0=new pt;c0.set(-1,0,0,0,1,0,0,0,1);function J1(i,e,t,n,s,r){let a=new Ye(0),o=s===!0?0:1,c,l,u=null,f=0,h=null;function d(b){let _=b.isScene===!0?b.background:null;if(_&&_.isTexture){let y=b.backgroundBlurriness>0;_=e.get(_,y)}return _}function p(b){let _=!1,y=d(b);y===null?m(a,o):y&&y.isColor&&(m(y,1),_=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(b,_){let y=d(_);y&&y.isCubeTexture?(l===void 0&&(l=new Ue(new qe(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:Ir(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,M,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(K1.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(c0),l.material.toneMapped=xt.getTransfer(y.colorSpace)!==Nt,(u!==y||f!==y.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,h=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ue(new mn(2,2),new qt({name:"BackgroundMaterial",uniforms:Ir(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=xt.getTransfer(y.colorSpace)!==Nt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,h=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function m(b,_){b.getRGB(su,dd(i)),t.buffers.color.setClear(su.r,su.g,su.b,_,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,_=1){a.set(b),o=_,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(a,o)},render:p,addToRenderList:x,dispose:g}}function Z1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(U,V,te,A,j){let k=!1,J=f(U,A,te,V);r!==J&&(r=J,l(r.object)),k=d(U,A,te,j),k&&p(U,A,te,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,y(U,V,te,A),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function c(){return i.createVertexArray()}function l(U){return i.bindVertexArray(U)}function u(U){return i.deleteVertexArray(U)}function f(U,V,te,A){let j=A.wireframe===!0,k=n[V.id];k===void 0&&(k={},n[V.id]=k);let J=U.isInstancedMesh===!0?U.id:0,be=k[J];be===void 0&&(be={},k[J]=be);let Y=be[te.id];Y===void 0&&(Y={},be[te.id]=Y);let oe=Y[j];return oe===void 0&&(oe=h(c()),Y[j]=oe),oe}function h(U){let V=[],te=[],A=[];for(let j=0;j<t;j++)V[j]=0,te[j]=0,A[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:te,attributeDivisors:A,object:U,attributes:{},index:null}}function d(U,V,te,A){let j=r.attributes,k=V.attributes,J=0,be=te.getAttributes();for(let Y in be)if(be[Y].location>=0){let X=j[Y],Ae=k[Y];if(Ae===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(Ae=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(Ae=U.instanceColor)),X===void 0||X.attribute!==Ae||Ae&&X.data!==Ae.data)return!0;J++}return r.attributesNum!==J||r.index!==A}function p(U,V,te,A){let j={},k=V.attributes,J=0,be=te.getAttributes();for(let Y in be)if(be[Y].location>=0){let X=k[Y];X===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(X=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(X=U.instanceColor));let Ae={};Ae.attribute=X,X&&X.data&&(Ae.data=X.data),j[Y]=Ae,J++}r.attributes=j,r.attributesNum=J,r.index=A}function x(){let U=r.newAttributes;for(let V=0,te=U.length;V<te;V++)U[V]=0}function m(U){g(U,0)}function g(U,V){let te=r.newAttributes,A=r.enabledAttributes,j=r.attributeDivisors;te[U]=1,A[U]===0&&(i.enableVertexAttribArray(U),A[U]=1),j[U]!==V&&(i.vertexAttribDivisor(U,V),j[U]=V)}function b(){let U=r.newAttributes,V=r.enabledAttributes;for(let te=0,A=V.length;te<A;te++)V[te]!==U[te]&&(i.disableVertexAttribArray(te),V[te]=0)}function _(U,V,te,A,j,k,J){J===!0?i.vertexAttribIPointer(U,V,te,j,k):i.vertexAttribPointer(U,V,te,A,j,k)}function y(U,V,te,A){x();let j=A.attributes,k=te.getAttributes(),J=V.defaultAttributeValues;for(let be in k){let Y=k[be];if(Y.location>=0){let oe=j[be];if(oe===void 0&&(be==="instanceMatrix"&&U.instanceMatrix&&(oe=U.instanceMatrix),be==="instanceColor"&&U.instanceColor&&(oe=U.instanceColor)),oe!==void 0){let X=oe.normalized,Ae=oe.itemSize,N=e.get(oe);if(N===void 0)continue;let D=N.buffer,B=N.type,H=N.bytesPerElement,G=B===i.INT||B===i.UNSIGNED_INT||oe.gpuType===xh;if(oe.isInterleavedBufferAttribute){let q=oe.data,O=q.isInterleavedBuffer===!0?q.stride:q.itemSize,z=oe.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let Z=0;Z<Y.locationSize;Z++)g(Y.location+Z,q.meshPerAttribute);U.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Z=0;Z<Y.locationSize;Z++)m(Y.location+Z);i.bindBuffer(i.ARRAY_BUFFER,D);for(let Z=0;Z<Y.locationSize;Z++)_(Y.location+Z,Ae/Y.locationSize,B,X,O*H,(z+Ae/Y.locationSize*Z)*H,G)}else{if(oe.isInstancedBufferAttribute){for(let q=0;q<Y.locationSize;q++)g(Y.location+q,oe.meshPerAttribute);U.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let q=0;q<Y.locationSize;q++)m(Y.location+q);i.bindBuffer(i.ARRAY_BUFFER,D);for(let q=0;q<Y.locationSize;q++)_(Y.location+q,Ae/Y.locationSize,B,X,Ae*H,Ae/Y.locationSize*q*H,G)}}else if(J!==void 0){let X=J[be];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(Y.location,X);break;case 3:i.vertexAttrib3fv(Y.location,X);break;case 4:i.vertexAttrib4fv(Y.location,X);break;default:i.vertexAttrib1fv(Y.location,X)}}}}b()}function S(){L();for(let U in n){let V=n[U];for(let te in V){let A=V[te];for(let j in A){let k=A[j];for(let J in k)u(k[J].object),delete k[J];delete A[j]}}delete n[U]}}function M(U){if(n[U.id]===void 0)return;let V=n[U.id];for(let te in V){let A=V[te];for(let j in A){let k=A[j];for(let J in k)u(k[J].object),delete k[J];delete A[j]}}delete n[U.id]}function v(U){for(let V in n){let te=n[V];for(let A in te){let j=te[A];if(j[U.id]===void 0)continue;let k=j[U.id];for(let J in k)u(k[J].object),delete k[J];delete j[U.id]}}}function E(U){for(let V in n){let te=n[V],A=U.isInstancedMesh===!0?U.id:0,j=te[A];if(j!==void 0){for(let k in j){let J=j[k];for(let be in J)u(J[be].object),delete J[be];delete j[k]}delete te[A],Object.keys(te).length===0&&delete n[V]}}}function L(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:P,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function $1(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let d=0;d<u;d++)h+=l[d];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Q1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==vi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let E=v===gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==$n&&v!==ci&&!E&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(rt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:y,maxSamples:S,samples:M}}function ey(i){let e=this,t=null,n=0,s=!1,r=!1,a=new si,o=new pt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?u(null):l();else{let b=r?0:n,_=b*4,y=g.clippingState||null;c.value=y,y=u(p,h,_,d);for(let S=0;S!==_;++S)y[S]=t[S];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,p!==!0||m===null){let g=d+x*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,y=d;_!==x;++_,y+=4)a.copy(f[_]).applyMatrix4(b,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Cc=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Vo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qe(5,5,5),r=new qt({name:"CubemapFromEquirect",uniforms:Ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:ys});r.uniforms.tEquirect.value=t;let a=new Ue(s,r),o=t.minFilter;return t.minFilter===xi&&(t.minFilter=fn),new Ia(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},kg=256,ty=3,ny=20,l0=256,h0=16,iy=3,sy=new C,ry=new Ye,Ba=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ia(1,10,null),this._boxMesh=new Ue(new qe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=sy}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,h=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(ry));let m=new Ia(n,s,u);return m.position.copy(o),m.update(c,e),c.autoClear=f,c.autoClearColor=h,c.autoClearDepth=d,c.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(kg,ld(e))}_fromTexture(e,t){e.mapping===Rr||e.mapping===Da?this._setSize(e.image.length===0?kg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=zg(e,!1,!1),n=Math.log2(e)-ty;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Rr||e.mapping===Da?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ay(),this._integrationMaterial=oy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/h0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-iy)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(l0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function zg(i,e,t){return new Cc(i,{minFilter:xi,generateMipmaps:e,type:gn,colorSpace:Wn,depthBuffer:t})}function Pc(i,e,t){return new qt({name:i,uniforms:e,vertexShader:yt.cube_vert,fragmentShader:t,side:on,blending:ys,depthTest:!1,depthWrite:!1})}function ay(){return Pc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${l0}u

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
	`)}function oy(){return Pc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:h0}},`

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
	`)}function cy(){return Pc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ny}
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
	`)}function Gg(){return Pc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vg(){return Pc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ly(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===mh||d===gh)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new Cc(p.height);return x.fromEquirectangularTexture(i,h),e.set(h,x),h.addEventListener("dispose",l),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===mh||d===gh,x=d===Rr||d===Da;if(p||x){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Ba(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let b=h.image;return p&&b&&b.height>0||x&&b&&c(b)?(n===null&&(n=new Ba(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,d){return d===mh?h.mapping=Rr:d===gh&&(h.mapping=Da),h}function c(h){let d=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&d++;return d===p}function l(h){let d=h.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function hy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&dr("WebGLRenderer: "+n+" extension not supported."),s}}}function uy(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let b=x!==null?x.array.length:m.array.length/3-1,_=m.count>=65535?Bo:Oo,y=new _(Math.ceil(b/3)*6,1),S=y.array;if(x!==null){let v=x.array;g=x.version;for(let E=0,L=0;E<b;E+=3){let P=v[E+0],U=v[E+1],V=v[E+2];S[L++]=P,S[L++]=U,S[L++]=U,S[L++]=V,S[L++]=V,S[L++]=P}}else{g=m.version;for(let v=0,E=0;v<b;v+=3){let L=v+0,P=v+1,U=v+2;S[E++]=L,S[E++]=P,S[E++]=P,S[E++]=U,S[E++]=U,S[E++]=L}}y.version=g;let M=r.get(p);M&&e.remove(M),r.set(p,y)}function h(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:u,getWireframeAttribute:h,dispose:d}}function fy(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,h){i.drawElements(n,h,r,f*a),t.update(h,n,1)}function l(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*a,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let x=0;for(let m=0;m<d;m++)x+=h[m];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function dy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ct("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function py(i,e,t){let n=new WeakMap,s=new kt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let L=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let y=o.attributes.position.count*_,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*S*4*f),v=new Fo(M,y,S,f);v.type=ci,v.needsUpdate=!0;let E=_*4;for(let P=0;P<f;P++){let U=m[P],V=g[P],te=b[P],A=y*S*4*P;for(let j=0;j<U.count;j++){let k=j*E;d===!0&&(s.fromBufferAttribute(U,j),M[A+k+0]=s.x,M[A+k+1]=s.y,M[A+k+2]=s.z,M[A+k+3]=0),p===!0&&(s.fromBufferAttribute(V,j),M[A+k+4]=s.x,M[A+k+5]=s.y,M[A+k+6]=s.z,M[A+k+7]=0),x===!0&&(s.fromBufferAttribute(te,j),M[A+k+8]=s.x,M[A+k+9]=s.y,M[A+k+10]=s.z,M[A+k+11]=te.itemSize===4?s.w:1)}}h={count:f,texture:v,size:new Ee(y,S)},n.set(o,h),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let p=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function my(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,f=l.geometry,h=e.get(l,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var gy={[dc]:"LINEAR_TONE_MAPPING",[pc]:"REINHARD_TONE_MAPPING",[mc]:"CINEON_TONE_MAPPING",[gc]:"ACES_FILMIC_TONE_MAPPING",[xc]:"AGX_TONE_MAPPING",[Ar]:"NEUTRAL_TONE_MAPPING",[bc]:"CUSTOM_TONE_MAPPING"};function by(i,e,t,n,s,r){let a=new sn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new gt;u.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Je([0,2,0,0,2,0],2));let f=new Ra({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ue(u,f),d=new vs(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,b=null,_=[],y=!1;this.setSize=function(S,M){a.setSize(S,M),o!==null&&o.setSize(S,M),c!==null&&c.setSize(S,M);for(let v=0;v<_.length;v++){let E=_[v];E.setSize&&E.setSize(S,M)}},this.setEffects=function(S){_=S,y=_.length>0&&_[0].isRenderPass===!0;let M=a.width,v=a.height;_.length>0&&o===null&&(o=new sn(M,v,{type:gn,depthBuffer:!1,stencilBuffer:!1}),c=new sn(M,v,{type:gn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&_.some(L=>L.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&l===null&&(l=new us(M,v),r===!0&&(l.format=Ms,l.type=Pr)),a.dispose(),a.depthTexture=E?l:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let L=0;L<_.length;L++){let P=_[L];P.setSize&&P.setSize(M,v),E&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(S,M){if(m||S.toneMapping===Wi&&_.length===0)return!1;if(b=M,M!==null){let v=M.width,E=M.height;(a.width!==v||a.height!==E)&&this.setSize(v,E)}return y===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Wi,!0},this.hasRenderPass=function(){return y},this.end=function(S,M){S.toneMapping=g,m=!0;let v=a,E=o;for(let L=0;L<_.length;L++){let P=_[L];P.enabled!==!1&&(P.render(S,E,v,M),P.needsSwap!==!1&&(v=E,E=E===o?c:o))}if(p!==S.outputColorSpace||x!==S.toneMapping){p=S.outputColorSpace,x=S.toneMapping,f.defines={},xt.getTransfer(p)===Nt&&(f.defines.SRGB_TRANSFER="");let L=gy[x];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,S.setRenderTarget(b),S.render(h,d),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var u0=new dn,f0=new us(1,1),d0=new Wo(1),p0=new Fo,m0=new jl,g0=new Vo,Wg=[],qg=[],Xg=new Float32Array(16),jg=new Float32Array(9),Yg=new Float32Array(4);function Ha(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Wg[s];if(r===void 0&&(r=new Float32Array(s),Wg[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function bn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ou(i,e){let t=qg[e];t===void 0&&(t=new Int32Array(e),qg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function xy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2fv(this.addr,e),xn(t,e)}}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;i.uniform3fv(this.addr,e),xn(t,e)}}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4fv(this.addr,e),xn(t,e)}}function My(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(bn(t,n))return;Yg.set(n),i.uniformMatrix2fv(this.addr,!1,Yg),xn(t,n)}}function Sy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(bn(t,n))return;jg.set(n),i.uniformMatrix3fv(this.addr,!1,jg),xn(t,n)}}function Ey(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(bn(t,n))return;Xg.set(n),i.uniformMatrix4fv(this.addr,!1,Xg),xn(t,n)}}function Ty(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2iv(this.addr,e),xn(t,e)}}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;i.uniform3iv(this.addr,e),xn(t,e)}}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4iv(this.addr,e),xn(t,e)}}function Cy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2uiv(this.addr,e),xn(t,e)}}function Iy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;i.uniform3uiv(this.addr,e),xn(t,e)}}function Ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4uiv(this.addr,e),xn(t,e)}}function cu(i){return i.version===0&&(i.compareFunction=rd,i.needsUpdate=!0),i}function Dy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=cu(f0):r=u0,t.setTexture2D(e||r,s)}function Ny(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||m0,s)}function Fy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=cu(d0):r=g0,t.setTextureCube(e||r,s)}function Uy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||p0,s)}function Oy(i){switch(i){case 5126:return xy;case 35664:return vy;case 35665:return _y;case 35666:return yy;case 35674:return My;case 35675:return Sy;case 35676:return Ey;case 5124:case 35670:return Ty;case 35667:case 35671:return wy;case 35668:case 35672:return Ay;case 35669:case 35673:return Ry;case 5125:return Cy;case 36294:return Py;case 36295:return Iy;case 36296:return Ly;case 35678:case 36198:case 36298:case 36306:case 35682:return Dy;case 35679:case 36299:case 36307:return Ny;case 35680:case 36300:case 36308:case 36293:return Fy;case 36289:case 36303:case 36311:case 36292:return Uy}}function By(i,e){i.uniform1fv(this.addr,e)}function Hy(i,e){let t=Ha(e,this.size,2);i.uniform2fv(this.addr,t)}function ky(i,e){let t=Ha(e,this.size,3);i.uniform3fv(this.addr,t)}function zy(i,e){let t=Ha(e,this.size,4);i.uniform4fv(this.addr,t)}function Gy(i,e){let t=Ha(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Vy(i,e){let t=Ha(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wy(i,e){let t=Ha(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function qy(i,e){i.uniform1iv(this.addr,e)}function Xy(i,e){i.uniform2iv(this.addr,e)}function jy(i,e){i.uniform3iv(this.addr,e)}function Yy(i,e){i.uniform4iv(this.addr,e)}function Ky(i,e){i.uniform1uiv(this.addr,e)}function Jy(i,e){i.uniform2uiv(this.addr,e)}function Zy(i,e){i.uniform3uiv(this.addr,e)}function $y(i,e){i.uniform4uiv(this.addr,e)}function Qy(i,e,t){let n=this.cache,s=e.length,r=ou(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=cu(f0):a=u0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function eM(i,e,t){let n=this.cache,s=e.length,r=ou(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||m0,r[a])}function tM(i,e,t){let n=this.cache,s=e.length,r=ou(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=cu(d0):a=g0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function nM(i,e,t){let n=this.cache,s=e.length,r=ou(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||p0,r[a])}function iM(i){switch(i){case 5126:return By;case 35664:return Hy;case 35665:return ky;case 35666:return zy;case 35674:return Gy;case 35675:return Vy;case 35676:return Wy;case 5124:case 35670:return qy;case 35667:case 35671:return Xy;case 35668:case 35672:return jy;case 35669:case 35673:return Yy;case 5125:return Ky;case 36294:return Jy;case 36295:return Zy;case 36296:return $y;case 35678:case 36198:case 36298:case 36306:case 35682:return Qy;case 35679:case 36299:case 36307:return eM;case 35680:case 36300:case 36308:case 36293:return tM;case 36289:case 36303:case 36311:case 36292:return nM}}var vd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Oy(t.type)}},_d=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iM(t.type)}},yd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},bd=/(\w+)(\])?(\[|\.)?/g;function Kg(i,e){i.seq.push(e),i.map[e.id]=e}function sM(i,e,t){let n=i.name,s=n.length;for(bd.lastIndex=0;;){let r=bd.exec(n),a=bd.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Kg(t,l===void 0?new vd(o,i,e):new _d(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new yd(o),Kg(t,f)),t=f}}}var Oa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);sM(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Jg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var rM=37297,aM=0;function oM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Zg=new pt;function cM(i){xt._getMatrix(Zg,xt.workingColorSpace,i);let e=`mat3( ${Zg.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case Do:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $g(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+oM(i.getShaderSource(e),o)}else return r}function lM(i,e){let t=cM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hM={[dc]:"Linear",[pc]:"Reinhard",[mc]:"Cineon",[gc]:"ACESFilmic",[xc]:"AgX",[Ar]:"Neutral",[bc]:"Custom"};function uM(i,e){let t=hM[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ru=new C;function fM(){xt.getLuminanceCoefficients(ru);let i=ru.x.toFixed(4),e=ru.y.toFixed(4),t=ru.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rc).join(`
`)}function pM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Rc(i){return i!==""}function Qg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function e0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Md(i){return i.replace(gM,bM)}function bM(i,e){let t=yt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Md(t)}var xM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function t0(i){return i.replace(xM,vM)}function vM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function n0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var _M={[Tr]:"SHADOWMAP_TYPE_PCF",[La]:"SHADOWMAP_TYPE_VSM"};function yM(i){return _M[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var MM={[Da]:"ENVMAP_MODE_REFRACTION"};function SM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":MM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var EM={[ph]:"ENVMAP_BLENDING_MULTIPLY",[dg]:"ENVMAP_BLENDING_MIX",[pg]:"ENVMAP_BLENDING_ADD"};function TM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":EM[i.combine]||"ENVMAP_BLENDING_NONE"}function wM(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=yM(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=SM(t),f=TM(t),h=dM(t),d=pM(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Rc).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Rc).join(`
`),m.length>0&&(m+=`
`)):(x=[n0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rc).join(`
`),m=[n0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?yt.tonemapping_pars_fragment:"",t.toneMapping!==Wi?uM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,lM("linearToOutputTexel",t.outputColorSpace),fM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rc).join(`
`)),a=Md(a),a=Qg(a,t),a=e0(a,t),o=Md(o),o=Qg(o,t),o=e0(o,t),a=t0(a),o=t0(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===od?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+x+a,_=g+m+o,y=Jg(s,s.VERTEX_SHADER,b),S=Jg(s,s.FRAGMENT_SHADER,_);s.attachShader(p,y),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(P){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(p)||"",V=s.getShaderInfoLog(y)||"",te=s.getShaderInfoLog(S)||"",A=U.trim(),j=V.trim(),k=te.trim(),J=!0,be=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,S);else{let Y=$g(s,y,"vertex"),oe=$g(s,S,"fragment");ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+A+`
`+Y+`
`+oe)}else A!==""?rt("WebGLProgram: Program Info Log:",A):(j===""||k==="")&&(be=!1);be&&(P.diagnostics={runnable:J,programLog:A,vertexShader:{log:j,prefix:x},fragmentShader:{log:k,prefix:m}})}s.deleteShader(y),s.deleteShader(S),v=new Oa(s,p),E=mM(s,p)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,rM)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=aM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=S,this}var AM=0,Sd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ed(e),t.set(e,n)),n}},Ed=class{constructor(e){this.id=AM++,this.code=e,this.usedTimes=0}};function RM(i){return i===Ys||i===Sc||i===Ec}function CM(i,e,t,n,s,r){let a=new xa,o=new Sd,c=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,E,L,P,U,V){let te=P.fog,A=U.geometry,j=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,J=e.get(v.envMap||j,k),be=h[v.type],Y=n.precision;v.precision!==null&&(Y=n.getMaxPrecision(v.precision),Y!==v.precision&&rt("WebGLProgram.getParameters:",v.precision,"not supported, using",Y,"instead."));let oe=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,X=oe!==void 0?oe.length:0,Ae=0;A.morphAttributes.position!==void 0&&(Ae=1),A.morphAttributes.normal!==void 0&&(Ae=2),A.morphAttributes.color!==void 0&&(Ae=3);let N,D,B,H;if(be){let Le=ji[be];N=Le.vertexShader,D=Le.fragmentShader}else{N=v.vertexShader,D=v.fragmentShader;let Le=o.getVertexShaderStage(v),Ze=o.getFragmentShaderStage(v);o.update(v,Le,Ze),B=Le.id,H=Ze.id}let G=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),O=U.isInstancedMesh===!0,z=U.isBatchedMesh===!0,Z=!!v.map,Q=!!v.matcap,ce=!!J,ee=ce&&J.isPMREMTexture===!0,xe=!!v.aoMap,Te=!!v.lightMap,fe=!!v.bumpMap&&v.wireframe===!1,he=!!v.normalMap,Oe=!!v.displacementMap,ne=!!v.emissiveMap,ie=!!v.metalnessMap,re=!!v.roughnessMap,ve=v.anisotropy>0,I=v.clearcoat>0,we=v.diffuseRoughness>0,Ne=v.dispersion>0,Ie=v.retroreflectivity>0,se=v.iridescence>0,Be=v.sheen>0,Fe=v.transmission>0,Ce=ve&&!!v.anisotropyMap,R=I&&!!v.clearcoatMap,T=I&&!!v.clearcoatNormalMap,K=I&&!!v.clearcoatRoughnessMap,ye=we&&!!v.diffuseRoughnessMap,de=se&&!!v.iridescenceMap,Me=se&&!!v.iridescenceThicknessMap,Pe=Be&&!!v.sheenColorMap,ue=Be&&!!v.sheenRoughnessMap,me=!!v.specularMap,He=!!v.specularColorMap,F=!!v.specularIntensityMap,ge=Fe&&!!v.transmissionMap,$=Fe&&!!v.thicknessMap,Se=!!v.gradientMap,_e=!!v.alphaMap,Re=v.alphaTest>0,Ge=!!v.alphaHash,it=!!v.extensions,De=Wi;v.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(De=i.toneMapping);let st=ee?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,je={shaderID:be,shaderType:v.type,shaderName:v.name,vertexShader:N,fragmentShader:D,defines:v.defines,customVertexShaderID:B,customFragmentShaderID:H,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Y,batching:z,batchingColor:z&&U._colorsTexture!==null,instancing:O,instancingColor:O&&U.instanceColor!==null,instancingMorph:O&&U.morphTexture!==null,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Z,matcap:Q,envMap:ce,envMapMode:ce&&J.mapping,envMapPMREM:ee,envMapMaxLod:ee?st.length-1:null,envMapSize:ee?st[0].width:null,aoMap:xe,lightMap:Te,bumpMap:fe,normalMap:he,displacementMap:Oe,emissiveMap:ne,normalMapObjectSpace:he&&v.normalMapType===yg,normalMapTangentSpace:he&&v.normalMapType===wc,packedNormalMap:he&&v.normalMapType===wc&&RM(v.normalMap.format),metalnessMap:ie,roughnessMap:re,anisotropy:ve,anisotropyMap:Ce,clearcoat:I,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:K,diffuseRoughness:we,diffuseRoughnessMap:ye,dispersion:Ne,retroreflection:Ie,iridescence:se,iridescenceMap:de,iridescenceThicknessMap:Me,sheen:Be,sheenColorMap:Pe,sheenRoughnessMap:ue,specularMap:me,specularColorMap:He,specularIntensityMap:F,transmission:Fe,transmissionMap:ge,thicknessMap:$,gradientMap:Se,opaque:v.transparent===!1&&v.blending===js&&v.alphaToCoverage===!1,alphaMap:_e,alphaTest:Re,alphaHash:Ge,combine:v.combine,mapUv:Z&&d(v.map.channel),aoMapUv:xe&&d(v.aoMap.channel),lightMapUv:Te&&d(v.lightMap.channel),bumpMapUv:fe&&d(v.bumpMap.channel),normalMapUv:he&&d(v.normalMap.channel),displacementMapUv:Oe&&d(v.displacementMap.channel),emissiveMapUv:ne&&d(v.emissiveMap.channel),metalnessMapUv:ie&&d(v.metalnessMap.channel),roughnessMapUv:re&&d(v.roughnessMap.channel),anisotropyMapUv:Ce&&d(v.anisotropyMap.channel),clearcoatMapUv:R&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:de&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:ue&&d(v.sheenRoughnessMap.channel),specularMapUv:me&&d(v.specularMap.channel),specularColorMapUv:He&&d(v.specularColorMap.channel),specularIntensityMapUv:F&&d(v.specularIntensityMap.channel),transmissionMapUv:ge&&d(v.transmissionMap.channel),thicknessMapUv:$&&d(v.thicknessMap.channel),alphaMapUv:_e&&d(v.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(he||ve),vertexNormals:!!A.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!A.attributes.uv&&(Z||_e),fog:!!te,useFog:v.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||A.attributes.normal===void 0&&he===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:q,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:Ae,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:V.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:Z&&v.map.isVideoTexture===!0&&xt.getTransfer(v.map.colorSpace)===Nt,decodeVideoTextureEmissive:ne&&v.emissiveMap.isVideoTexture===!0&&xt.getTransfer(v.emissiveMap.colorSpace)===Nt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Zt,flipSided:v.side===on,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:it&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&v.extensions.multiDraw===!0||z)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function x(v){let E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)E.push(L),E.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(m(E,v),g(E,v),E.push(i.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function m(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function g(v,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function b(v){let E=h[v.type],L;if(E){let P=ji[E];L=Es.clone(P.uniforms)}else L=v.uniforms;return L}function _(v,E){let L=u.get(E);return L!==void 0?++L.usedTimes:(L=new wM(i,E,v,s),l.push(L),u.set(E,L)),L}function y(v){if(--v.usedTimes===0){let E=l.indexOf(v);l[E]=l[l.length-1],l.pop(),u.delete(v.cacheKey),v.destroy()}}function S(v){o.remove(v)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:b,acquireProgram:_,releaseProgram:y,releaseShaderCache:S,programs:l,dispose:M}}function PM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function IM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function i0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function s0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,x,m,g){let b=i[e];return b===void 0?(b={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:m,group:g},i[e]=b):(b.id=h.id,b.object=h,b.geometry=d,b.material=p,b.materialVariant=a(h),b.groupOrder=x,b.renderOrder=h.renderOrder,b.z=m,b.group=g),e++,b}function c(h,d,p,x,m,g,b){b.reversedDepth===!0&&(m=-m);let _=o(h,d,p,x,m,g);p.transmission>0?n.push(_):p.transparent===!0?s.push(_):t.push(_)}function l(h,d,p,x,m,g){let b=o(h,d,p,x,m,g);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):t.unshift(b)}function u(h,d){t.length>1&&t.sort(h||IM),n.length>1&&n.sort(d||i0),s.length>1&&s.sort(d||i0)}function f(){for(let h=e,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:u}}function LM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new s0,i.set(n,[a])):s>=r.length?(a=new s0,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function DM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Ye};break;case"SpotLight":t={position:new C,direction:new C,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function NM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var FM=0;function UM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function OM(i){let e=new DM,t=NM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let s=new C,r=new ot,a=new ot;function o(l){let u=0,f=0,h=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,b=0,_=0,y=0,S=0,M=0,v=0,E=0,L=0,P=0;l.sort(UM);for(let V=0,te=l.length;V<te;V++){let A=l[V],j=A.color,k=A.intensity,J=A.distance,be=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Ys?be=A.shadow.map.texture:be=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=j.r*k,f+=j.g*k,h+=j.b*k;else if(A.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(A.sh.coefficients[Y],k);P++}else if(A.isSunLight){let Y=e.get(A);if(Y.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let oe=A.shadow,X=t.get(A);X.shadowIntensity=oe.intensity,X.shadowBias=oe.bias,X.shadowNormalBias=oe.normalBias,X.shadowRadius=oe.radius,X.shadowMapSize.copy(oe.mapSize).multiply(oe.getFrameExtents()),n.sunShadow[p]=X,n.sunShadowMap[p]=be;let Ae=oe.getViewportCount();for(let N=0;N<Ae;N++)n.sunShadowMatrix[x+N]=oe.getMatrix(N),n.sunShadowCascade[x+N]=oe._cascadeData[N];x+=Ae,p++}n.sun[d]=Y,d++}else if(A.isDirectionalLight){let Y=e.get(A);if(Y.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let oe=A.shadow,X=t.get(A);X.shadowIntensity=oe.intensity,X.shadowBias=oe.bias,X.shadowNormalBias=oe.normalBias,X.shadowRadius=oe.radius,X.shadowMapSize=oe.mapSize,n.directionalShadow[m]=X,n.directionalShadowMap[m]=be,n.directionalShadowMatrix[m]=A.shadow.matrix,S++}n.directional[m]=Y,m++}else if(A.isSpotLight){let Y=e.get(A);Y.position.setFromMatrixPosition(A.matrixWorld),Y.color.copy(j).multiplyScalar(k),Y.distance=J,Y.coneCos=Math.cos(A.angle),Y.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),Y.decay=A.decay,n.spot[b]=Y;let oe=A.shadow;if(A.map&&(n.spotLightMap[E]=A.map,E++,oe.updateMatrices(A),A.castShadow&&L++),n.spotLightMatrix[b]=oe.matrix,A.castShadow){let X=t.get(A);X.shadowIntensity=oe.intensity,X.shadowBias=oe.bias,X.shadowNormalBias=oe.normalBias,X.shadowRadius=oe.radius,X.shadowMapSize=oe.mapSize,n.spotShadow[b]=X,n.spotShadowMap[b]=be,v++}b++}else if(A.isRectAreaLight){let Y=e.get(A);Y.color.copy(j).multiplyScalar(k),Y.halfWidth.set(A.width*.5,0,0),Y.halfHeight.set(0,A.height*.5,0),n.rectArea[_]=Y,_++}else if(A.isPointLight){let Y=e.get(A);if(Y.color.copy(A.color).multiplyScalar(A.intensity),Y.distance=A.distance,Y.decay=A.decay,A.castShadow){let oe=A.shadow,X=t.get(A);X.shadowIntensity=oe.intensity,X.shadowBias=oe.bias,X.shadowNormalBias=oe.normalBias,X.shadowRadius=oe.radius,X.shadowMapSize=oe.mapSize,X.shadowCameraNear=oe.camera.near,X.shadowCameraFar=oe.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=be,n.pointShadowMatrix[g]=A.shadow.matrix,M++}n.point[g]=Y,g++}else if(A.isHemisphereLight){let Y=e.get(A);Y.skyColor.copy(A.color).multiplyScalar(k),Y.groundColor.copy(A.groundColor).multiplyScalar(k),n.hemi[y]=Y,y++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let U=n.hash;(U.sunLength!==d||U.directionalLength!==m||U.pointLength!==g||U.spotLength!==b||U.rectAreaLength!==_||U.hemiLength!==y||U.numSunShadows!==p||U.numDirectionalShadows!==S||U.numPointShadows!==M||U.numSpotShadows!==v||U.numSpotMaps!==E||U.numLightProbes!==P)&&(n.sun.length=d,n.directional.length=m,n.spot.length=b,n.rectArea.length=_,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+E-L,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=P,U.sunLength=d,U.directionalLength=m,U.pointLength=g,U.spotLength=b,U.rectAreaLength=_,U.hemiLength=y,U.numSunShadows=p,U.numDirectionalShadows=S,U.numPointShadows=M,U.numSpotShadows=v,U.numSpotMaps=E,U.numLightProbes=P,n.version=FM++)}function c(l,u){let f=0,h=0,d=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let b=0,_=l.length;b<_;b++){let y=l[b];if(y.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),h++}else if(y.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function r0(i){let e=new OM(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function c(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function BM(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new r0(i),e.set(s,[o])):r>=a.length?(o=new r0(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var HM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kM=`uniform sampler2D shadow_pass;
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
}`,zM=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],GM=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],a0=new ot,Ac=new C,xd=new C;function VM(i,e,t){let n=new zs,s=new Ee,r=new Ee,a=new kt,o=new ih,c=new sh,l={},u=t.maxTextureSize,f={[oi]:on,[on]:oi,[Zt]:Zt},h=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:HM,fragmentShader:kM}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new gt;p.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ue(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tr;let g=this.type;this.render=function(M,v,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Ym&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tr);let L=i.getRenderTarget(),P=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),V=i.state;V.setBlending(ys),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let te=g!==this.type;te&&v.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(j=>j.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,j=M.length;A<j;A++){let k=M[A],J=k.shadow;if(J===void 0){rt("WebGLShadowMap:",k,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let be=J.getFrameExtents();s.multiply(be),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/be.x),s.x=r.x*be.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/be.y),s.y=r.y*be.y,J.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=Y,J.map===null||te===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===La){if(k.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new sn(s.x,s.y,{format:Ys,type:gn,minFilter:fn,magFilter:fn,generateMipmaps:!1}),J.map.texture.name=k.name+".shadowMap",J.map.depthTexture=new us(s.x,s.y,ci),J.map.depthTexture.name=k.name+".shadowMapDepth",J.map.depthTexture.format=cs,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=nn,J.map.depthTexture.magFilter=nn}else k.isPointLight?(J.map=new Cc(s.x),J.map.depthTexture=new Wo(s.x,Li)):(J.map=new sn(s.x,s.y),J.map.depthTexture=new us(s.x,s.y,Li)),J.map.depthTexture.name=k.name+".shadowMap",J.map.depthTexture.format=cs,this.type===Tr?(J.map.depthTexture.compareFunction=Y?sd:id,J.map.depthTexture.minFilter=fn,J.map.depthTexture.magFilter=fn):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=nn,J.map.depthTexture.magFilter=nn);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let oe=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();k.isPointLight!==!0&&J.updateMatrices(k,E);let X=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:E.layers;for(let Ae=0;Ae<oe;Ae++){let N=J.getCamera(Ae);if(k.isPointLight){let D=J.camera,B=J.matrix,H=k.distance||D.far;H!==D.far&&(D.far=H,D.updateProjectionMatrix()),Ac.setFromMatrixPosition(k.matrixWorld),D.position.copy(Ac),xd.copy(D.position),xd.add(zM[Ae]),D.up.copy(GM[Ae]),D.lookAt(xd),D.updateMatrixWorld(),B.makeTranslation(-Ac.x,-Ac.y,-Ac.z),a0.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),J._frustum.setFromProjectionMatrix(a0,D.coordinateSystem,D.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,Ae),i.clear();else{Ae===0&&(i.setRenderTarget(J.map),i.clear());let D=J.getViewport(Ae);a.set(r.x*D.x,r.y*D.y,r.x*D.z,r.y*D.w),V.viewport(a)}n=J.getFrustum(Ae),y(v,E,N,k,X,this.type)}J.isPointLightShadow!==!0&&this.type===La&&b(J,E),J.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(L,P,U)};function b(M,v){let E=e.update(x);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new sn(s.x,s.y,{format:Ys,type:gn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(v,null,E,h,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(v,null,E,d,x,null)}function _(M,v,E,L){let P=null,U=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)P=U;else if(P=E.isPointLight===!0?c:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let V=P.uuid,te=v.uuid,A=l[V];A===void 0&&(A={},l[V]=A);let j=A[te];j===void 0&&(j=P.clone(),A[te]=j,v.addEventListener("dispose",S)),P=j}if(P.visible=v.visible,P.wireframe=v.wireframe,L===La?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:f[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,E.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let V=i.properties.get(P);V.light=E}return P}function y(M,v,E,L,P,U){if(M.visible===!1)return;if(M.layers.test(P)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&U===La)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let A=e.update(M),j=M.material;if(Array.isArray(j)){let k=A.groups;for(let J=0,be=k.length;J<be;J++){let Y=k[J],oe=j[Y.materialIndex];if(oe&&oe.visible){let X=_(M,oe,L,U);M.onBeforeShadow(i,M,v,E,A,X,Y),i.renderBufferDirect(E,null,A,X,M,Y),M.onAfterShadow(i,M,v,E,A,X,Y)}}}else if(j.visible){let k=_(M,j,L,U);M.onBeforeShadow(i,M,v,E,A,k,null),i.renderBufferDirect(E,null,A,k,M,null),M.onAfterShadow(i,M,v,E,A,k,null)}}let te=M.children;for(let A=0,j=te.length;A<j;A++)y(te[A],v,E,L,P,U)}function S(M){M.target.removeEventListener("dispose",S);for(let E in l){let L=l[E],P=M.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}}function WM(i,e){function t(){let F=!1,ge=new kt,$=null,Se=new kt(0,0,0,0);return{setMask:function(_e){$!==_e&&!F&&(i.colorMask(_e,_e,_e,_e),$=_e)},setLocked:function(_e){F=_e},setClear:function(_e,Re,Ge,it,De){De===!0&&(_e*=it,Re*=it,Ge*=it),ge.set(_e,Re,Ge,it),Se.equals(ge)===!1&&(i.clearColor(_e,Re,Ge,it),Se.copy(ge))},reset:function(){F=!1,$=null,Se.set(-1,0,0,0)}}}function n(){let F=!1,ge=!1,$=null,Se=null,_e=null;return{setReversed:function(Re){if(ge!==Re){let Ge=e.get("EXT_clip_control");Re?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),ge=Re;let it=_e;_e=null,this.setClear(it)}},getReversed:function(){return ge},setTest:function(Re){Re?q(i.DEPTH_TEST):O(i.DEPTH_TEST)},setMask:function(Re){$!==Re&&!F&&(i.depthMask(Re),$=Re)},setFunc:function(Re){if(ge&&(Re=Ig[Re]),Se!==Re){switch(Re){case Bl:i.depthFunc(i.NEVER);break;case Hl:i.depthFunc(i.ALWAYS);break;case kl:i.depthFunc(i.LESS);break;case fa:i.depthFunc(i.LEQUAL);break;case zl:i.depthFunc(i.EQUAL);break;case Gl:i.depthFunc(i.GEQUAL);break;case Vl:i.depthFunc(i.GREATER);break;case Wl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=Re}},setLocked:function(Re){F=Re},setClear:function(Re){_e!==Re&&(_e=Re,ge&&(Re=1-Re),i.clearDepth(Re))},reset:function(){F=!1,$=null,Se=null,_e=null,ge=!1}}}function s(){let F=!1,ge=null,$=null,Se=null,_e=null,Re=null,Ge=null,it=null,De=null;return{setTest:function(st){F||(st?q(i.STENCIL_TEST):O(i.STENCIL_TEST))},setMask:function(st){ge!==st&&!F&&(i.stencilMask(st),ge=st)},setFunc:function(st,je,Le){($!==st||Se!==je||_e!==Le)&&(i.stencilFunc(st,je,Le),$=st,Se=je,_e=Le)},setOp:function(st,je,Le){(Re!==st||Ge!==je||it!==Le)&&(i.stencilOp(st,je,Le),Re=st,Ge=je,it=Le)},setLocked:function(st){F=st},setClear:function(st){De!==st&&(i.clearStencil(st),De=st)},reset:function(){F=!1,ge=null,$=null,Se=null,_e=null,Re=null,Ge=null,it=null,De=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],x=null,m=!1,g=null,b=null,_=null,y=null,S=null,M=null,v=null,E=new Ye(0,0,0),L=0,P=!1,U=null,V=null,te=null,A=null,j=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,be=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(be=parseFloat(/^WebGL (\d)/.exec(Y)[1]),J=be>=1):Y.indexOf("OpenGL ES")!==-1&&(be=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),J=be>=2);let oe=null,X={},Ae=i.getParameter(i.SCISSOR_BOX),N=i.getParameter(i.VIEWPORT),D=new kt().fromArray(Ae),B=new kt().fromArray(N);function H(F,ge,$,Se){let _e=new Uint8Array(4),Re=i.createTexture();i.bindTexture(F,Re),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<$;Ge++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(ge+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return Re}let G={};G[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(i.DEPTH_TEST),a.setFunc(fa),fe(!1),he(Wf),q(i.CULL_FACE),xe(ys);function q(F){u[F]!==!0&&(i.enable(F),u[F]=!0)}function O(F){u[F]!==!1&&(i.disable(F),u[F]=!1)}function z(F,ge){return h[F]!==ge?(i.bindFramebuffer(F,ge),h[F]=ge,F===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ge),F===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ge),!0):!1}function Z(F,ge){let $=p,Se=!1;if(F){$=d.get(ge),$===void 0&&($=[],d.set(ge,$));let _e=F.textures;if($.length!==_e.length||$[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,Ge=_e.length;Re<Ge;Re++)$[Re]=i.COLOR_ATTACHMENT0+Re;$.length=_e.length,Se=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,Se=!0);Se&&i.drawBuffers($)}function Q(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let ce={[wr]:i.FUNC_ADD,[Jm]:i.FUNC_SUBTRACT,[Zm]:i.FUNC_REVERSE_SUBTRACT};ce[$m]=i.MIN,ce[Qm]=i.MAX;let ee={[eg]:i.ZERO,[tg]:i.ONE,[ng]:i.SRC_COLOR,[jf]:i.SRC_ALPHA,[cg]:i.SRC_ALPHA_SATURATE,[ag]:i.DST_COLOR,[sg]:i.DST_ALPHA,[ig]:i.ONE_MINUS_SRC_COLOR,[Yf]:i.ONE_MINUS_SRC_ALPHA,[og]:i.ONE_MINUS_DST_COLOR,[rg]:i.ONE_MINUS_DST_ALPHA,[lg]:i.CONSTANT_COLOR,[hg]:i.ONE_MINUS_CONSTANT_COLOR,[ug]:i.CONSTANT_ALPHA,[fg]:i.ONE_MINUS_CONSTANT_ALPHA};function xe(F,ge,$,Se,_e,Re,Ge,it,De,st){if(F===ys){m===!0&&(O(i.BLEND),m=!1);return}if(m===!1&&(q(i.BLEND),m=!0),F!==Km){if(F!==g||st!==P){if((b!==wr||S!==wr)&&(i.blendEquation(i.FUNC_ADD),b=wr,S=wr),st)switch(F){case js:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pn:i.blendFunc(i.ONE,i.ONE);break;case qf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ct("WebGLState: Invalid blending: ",F);break}else switch(F){case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qf:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xf:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",F);break}_=null,y=null,M=null,v=null,E.set(0,0,0),L=0,g=F,P=st}return}_e=_e||ge,Re=Re||$,Ge=Ge||Se,(ge!==b||_e!==S)&&(i.blendEquationSeparate(ce[ge],ce[_e]),b=ge,S=_e),($!==_||Se!==y||Re!==M||Ge!==v)&&(i.blendFuncSeparate(ee[$],ee[Se],ee[Re],ee[Ge]),_=$,y=Se,M=Re,v=Ge),(it.equals(E)===!1||De!==L)&&(i.blendColor(it.r,it.g,it.b,De),E.copy(it),L=De),g=F,P=!1}function Te(F,ge){F.side===Zt?O(i.CULL_FACE):q(i.CULL_FACE);let $=F.side===on;ge&&($=!$),fe($),F.blending===js&&F.transparent===!1?xe(ys):xe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Se=F.stencilWrite;o.setTest(Se),Se&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ne(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):O(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(F){U!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),U=F)}function he(F){F!==Xm?(q(i.CULL_FACE),F!==V&&(F===Wf?i.cullFace(i.BACK):F===jm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):O(i.CULL_FACE),V=F}function Oe(F){F!==te&&(J&&i.lineWidth(F),te=F)}function ne(F,ge,$){F?(q(i.POLYGON_OFFSET_FILL),(A!==ge||j!==$)&&(A=ge,j=$,a.getReversed()&&(ge=-ge,$=-$),i.polygonOffset(ge,$))):O(i.POLYGON_OFFSET_FILL)}function ie(F){F?q(i.SCISSOR_TEST):O(i.SCISSOR_TEST)}function re(F){F===void 0&&(F=i.TEXTURE0+k-1),oe!==F&&(i.activeTexture(F),oe=F)}function ve(F,ge,$){$===void 0&&(oe===null?$=i.TEXTURE0+k-1:$=oe);let Se=X[$];Se===void 0&&(Se={type:void 0,texture:void 0},X[$]=Se),(Se.type!==F||Se.texture!==ge)&&(oe!==$&&(i.activeTexture($),oe=$),i.bindTexture(F,ge||G[F]),Se.type=F,Se.texture=ge)}function I(){let F=X[oe];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function we(){try{i.compressedTexImage2D(...arguments)}catch(F){ct("WebGLState:",F)}}function Ne(){try{i.compressedTexImage3D(...arguments)}catch(F){ct("WebGLState:",F)}}function Ie(){try{i.texSubImage2D(...arguments)}catch(F){ct("WebGLState:",F)}}function se(){try{i.texSubImage3D(...arguments)}catch(F){ct("WebGLState:",F)}}function Be(){try{i.compressedTexSubImage2D(...arguments)}catch(F){ct("WebGLState:",F)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(F){ct("WebGLState:",F)}}function Ce(){try{i.texStorage2D(...arguments)}catch(F){ct("WebGLState:",F)}}function R(){try{i.texStorage3D(...arguments)}catch(F){ct("WebGLState:",F)}}function T(){try{i.texImage2D(...arguments)}catch(F){ct("WebGLState:",F)}}function K(){try{i.texImage3D(...arguments)}catch(F){ct("WebGLState:",F)}}function ye(F){return f[F]!==void 0?f[F]:i.getParameter(F)}function de(F,ge){f[F]!==ge&&(i.pixelStorei(F,ge),f[F]=ge)}function Me(F){D.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),D.copy(F))}function Pe(F){B.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),B.copy(F))}function ue(F,ge){let $=l.get(ge);$===void 0&&($=new WeakMap,l.set(ge,$));let Se=$.get(F);Se===void 0&&(Se=i.getUniformBlockIndex(ge,F.name),i.uniformBlockBinding(ge,Se,Se),$.set(F,Se))}function me(F,ge,$){let _e=l.get(ge).get(F);c[_e]!==$&&(i.bindBufferBase(i.UNIFORM_BUFFER,_e,$),c[_e]=$)}function He(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},oe=null,X={},h={},c={},d=new WeakMap,p=[],x=null,m=!1,g=null,b=null,_=null,y=null,S=null,M=null,v=null,E=new Ye(0,0,0),L=0,P=!1,U=null,V=null,te=null,A=null,j=null,D.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:q,disable:O,bindFramebuffer:z,drawBuffers:Z,useProgram:Q,setBlending:xe,setMaterial:Te,setFlipSided:fe,setCullFace:he,setLineWidth:Oe,setPolygonOffset:ne,setScissorTest:ie,activeTexture:re,bindTexture:ve,unbindTexture:I,compressedTexImage2D:we,compressedTexImage3D:Ne,texImage2D:T,texImage3D:K,pixelStorei:de,getParameter:ye,updateUBOMapping:ue,uniformBlockBinding:me,texStorage2D:Ce,texStorage3D:R,texSubImage2D:Ie,texSubImage3D:se,compressedTexSubImage2D:Be,compressedTexSubImage3D:Fe,scissor:Me,viewport:Pe,reset:He}}function qM(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ee,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,x=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return m?new OffscreenCanvas(R,T):ma("canvas")}function b(R,T,K){let ye=1,de=Ce(R);if((de.width>K||de.height>K)&&(ye=K/Math.max(de.width,de.height)),ye<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Me=Math.floor(ye*de.width),Pe=Math.floor(ye*de.height);h===void 0&&(h=g(Me,Pe));let ue=T?g(Me,Pe):h;return ue.width=Me,ue.height=Pe,ue.getContext("2d").drawImage(R,0,0,Me,Pe),rt("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Me+"x"+Pe+")."),ue}else return"data"in R&&rt("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),R;return R}function _(R){return R.generateMipmaps}function y(R){i.generateMipmap(R)}function S(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,T,K,ye,de,Me=!1){if(R!==null){if(i[R]!==void 0)return i[R];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Pe;ye&&(Pe=e.get("EXT_texture_norm16"),Pe||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=T;if(T===i.RED&&(K===i.FLOAT&&(ue=i.R32F),K===i.HALF_FLOAT&&(ue=i.R16F),K===i.UNSIGNED_BYTE&&(ue=i.R8),K===i.UNSIGNED_SHORT&&Pe&&(ue=Pe.R16_EXT),K===i.SHORT&&Pe&&(ue=Pe.R16_SNORM_EXT)),T===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ue=i.R8UI),K===i.UNSIGNED_SHORT&&(ue=i.R16UI),K===i.UNSIGNED_INT&&(ue=i.R32UI),K===i.BYTE&&(ue=i.R8I),K===i.SHORT&&(ue=i.R16I),K===i.INT&&(ue=i.R32I)),T===i.RG&&(K===i.FLOAT&&(ue=i.RG32F),K===i.HALF_FLOAT&&(ue=i.RG16F),K===i.UNSIGNED_BYTE&&(ue=i.RG8),K===i.UNSIGNED_SHORT&&Pe&&(ue=Pe.RG16_EXT),K===i.SHORT&&Pe&&(ue=Pe.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ue=i.RG8UI),K===i.UNSIGNED_SHORT&&(ue=i.RG16UI),K===i.UNSIGNED_INT&&(ue=i.RG32UI),K===i.BYTE&&(ue=i.RG8I),K===i.SHORT&&(ue=i.RG16I),K===i.INT&&(ue=i.RG32I)),T===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),K===i.UNSIGNED_INT&&(ue=i.RGB32UI),K===i.BYTE&&(ue=i.RGB8I),K===i.SHORT&&(ue=i.RGB16I),K===i.INT&&(ue=i.RGB32I)),T===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),K===i.UNSIGNED_INT&&(ue=i.RGBA32UI),K===i.BYTE&&(ue=i.RGBA8I),K===i.SHORT&&(ue=i.RGBA16I),K===i.INT&&(ue=i.RGBA32I)),T===i.RGB&&(K===i.UNSIGNED_SHORT&&Pe&&(ue=Pe.RGB16_EXT),K===i.SHORT&&Pe&&(ue=Pe.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),T===i.RGBA){let me=Me?Do:xt.getTransfer(de);K===i.FLOAT&&(ue=i.RGBA32F),K===i.HALF_FLOAT&&(ue=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ue=me===Nt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Pe&&(ue=Pe.RGBA16_EXT),K===i.SHORT&&Pe&&(ue=Pe.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function v(R,T){let K;return R?T===null||T===Li||T===Pr?K=i.DEPTH24_STENCIL8:T===ci?K=i.DEPTH32F_STENCIL8:T===Fa&&(K=i.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Li||T===Pr?K=i.DEPTH_COMPONENT24:T===ci?K=i.DEPTH_COMPONENT32F:T===Fa&&(K=i.DEPTH_COMPONENT16),K}function E(R,T){return _(R)===!0||R.isFramebufferTexture&&R.minFilter!==nn&&R.minFilter!==fn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function L(R){let T=new WeakRef(R);n.get(R).__ref=T,p.add(T),x.register(R,T,T)}function P(R){let T=n.get(R).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function U(R){te(R.target)}function V(R){A(R.target)}function te(R){R.removeEventListener("dispose",U),P(R),k(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&f.delete(R)}function A(R){R.removeEventListener("dispose",V),P(R),be(R)}function j(){for(let R of p){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?A(T):te(T))}p.clear(),f.clear()}function k(R){let T=n.get(R);if(T.__webglInit===void 0)return;let K=R.source,ye=d.get(K);if(ye){let de=ye[T.__cacheKey];de.usedTimes--,de.usedTimes===0&&J(R),Object.keys(ye).length===0&&d.delete(K)}n.remove(R)}function J(R){let T=n.get(R);i.deleteTexture(T.__webglTexture);let K=R.source,ye=d.get(K);delete ye[T.__cacheKey],a.memory.textures--}function be(R){let T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let K=R.depthTexture;if(K&&K.renderTarget===R&&te(K),R.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(T.__webglFramebuffer[de]))for(let Me=0;Me<T.__webglFramebuffer[de].length;Me++)i.deleteFramebuffer(T.__webglFramebuffer[de][Me]);else i.deleteFramebuffer(T.__webglFramebuffer[de]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[de])}else{if(Array.isArray(T.__webglFramebuffer))for(let de=0;de<T.__webglFramebuffer.length;de++)i.deleteFramebuffer(T.__webglFramebuffer[de]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let de=0;de<T.__webglColorRenderbuffer.length;de++)T.__webglColorRenderbuffer[de]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[de]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ye=R.textures;for(let de=0,Me=ye.length;de<Me;de++){let Pe=n.get(ye[de]);Pe.__webglTexture&&(i.deleteTexture(Pe.__webglTexture),a.memory.textures--),n.remove(ye[de])}n.remove(R)}let Y=0;function oe(){Y=0}function X(){return Y}function Ae(R){Y=R}function N(){let R=Y;return R>=s.maxTextures&&rt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,R}function D(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function B(R,T){let K=n.get(R);if(R.isVideoTexture&&Be(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&K.__version!==R.version){let ye=R.image;if(ye===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(K,R,T);return}}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+T)}function H(R,T){let K=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){Te(K,R,T);return}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+T)}function G(R,T){let K=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){Te(K,R,T);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+T)}function q(R,T){let K=n.get(R);if(R.version>0&&K.__version!==R.version){fe(K,R,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+T)}let O={[Ci]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[da]:i.MIRRORED_REPEAT},z={[nn]:i.NEAREST,[bh]:i.NEAREST_MIPMAP_NEAREST,[Cr]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Na]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},Z={[Sg]:i.NEVER,[rd]:i.ALWAYS,[Eg]:i.LESS,[id]:i.LEQUAL,[Tg]:i.EQUAL,[sd]:i.GEQUAL,[wg]:i.GREATER,[Ag]:i.NOTEQUAL};function Q(R,T){if(T.type===ci&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===fn||T.magFilter===Na||T.magFilter===Cr||T.magFilter===xi||T.minFilter===fn||T.minFilter===Na||T.minFilter===Cr||T.minFilter===xi)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,O[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,O[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,O[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,z[T.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,z[T.minFilter]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Z[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===nn||T.minFilter!==Cr&&T.minFilter!==xi||T.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ce(R,T){let K=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",U),L(T));let ye=T.source,de=d.get(ye);de===void 0&&(de={},d.set(ye,de));let Me=D(T);if(Me!==R.__cacheKey){de[Me]===void 0&&(de[Me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),de[Me].usedTimes++;let Pe=de[R.__cacheKey];Pe!==void 0&&(de[R.__cacheKey].usedTimes--,Pe.usedTimes===0&&J(T)),R.__cacheKey=Me,R.__webglTexture=de[Me].texture}return K}function ee(R,T,K){return Math.floor(Math.floor(R/K)/T)}function xe(R,T,K,ye){let Me=R.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,K,ye,T.data);else{Me.sort((F,ge)=>F.start-ge.start);let Pe=0;for(let F=1;F<Me.length;F++){let ge=Me[Pe],$=Me[F],Se=ge.start+ge.count,_e=ee($.start,T.width,4),Re=ee(ge.start,T.width,4);$.start<=Se+1&&_e===Re&&ee($.start+$.count-1,T.width,4)===_e?ge.count=Math.max(ge.count,$.start+$.count-ge.start):(++Pe,Me[Pe]=$)}Me.length=Pe+1;let ue=t.getParameter(i.UNPACK_ROW_LENGTH),me=t.getParameter(i.UNPACK_SKIP_PIXELS),He=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let F=0,ge=Me.length;F<ge;F++){let $=Me[F],Se=Math.floor($.start/4),_e=Math.ceil($.count/4),Re=Se%T.width,Ge=Math.floor(Se/T.width),it=_e,De=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ge),t.texSubImage2D(i.TEXTURE_2D,0,Re,Ge,it,De,K,ye,T.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ue),t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,He)}}function Te(R,T,K){let ye=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ye=i.TEXTURE_3D);let de=ce(R,T),Me=T.source;t.bindTexture(ye,R.__webglTexture,i.TEXTURE0+K);let Pe=n.get(Me);if(Me.version!==Pe.__version||de===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let De=xt.getPrimaries(xt.workingColorSpace),st=T.colorSpace===Ss?null:xt.getPrimaries(T.colorSpace),je=T.colorSpace===Ss||De===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let me=b(T.image,!1,s.maxTextureSize);me=Fe(T,me);let He=r.convert(T.format,T.colorSpace),F=r.convert(T.type),ge=M(T.internalFormat,He,F,T.normalized,T.colorSpace,T.isVideoTexture);Q(ye,T);let $,Se=T.mipmaps,_e=T.isVideoTexture!==!0,Re=Pe.__version===void 0||de===!0,Ge=Me.dataReady,it=E(T,me);if(T.isDepthTexture)ge=v(T.format===Ms,T.type),Re&&(_e?t.texStorage2D(i.TEXTURE_2D,1,ge,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,ge,me.width,me.height,0,He,F,null));else if(T.isDataTexture)if(Se.length>0){_e&&Re&&t.texStorage2D(i.TEXTURE_2D,it,ge,Se[0].width,Se[0].height);for(let De=0,st=Se.length;De<st;De++)$=Se[De],_e?Ge&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,$.width,$.height,He,F,$.data):t.texImage2D(i.TEXTURE_2D,De,ge,$.width,$.height,0,He,F,$.data);T.generateMipmaps=!1}else _e?(Re&&t.texStorage2D(i.TEXTURE_2D,it,ge,me.width,me.height),Ge&&xe(T,me,He,F)):t.texImage2D(i.TEXTURE_2D,0,ge,me.width,me.height,0,He,F,me.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){_e&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,ge,Se[0].width,Se[0].height,me.depth);for(let De=0,st=Se.length;De<st;De++)if($=Se[De],T.format!==vi)if(He!==null)if(_e){if(Ge)if(T.layerUpdates.size>0){let je=gd($.width,$.height,T.format,T.type);for(let Le of T.layerUpdates){let Ze=$.data.subarray(Le*je/$.data.BYTES_PER_ELEMENT,(Le+1)*je/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,Le,$.width,$.height,1,He,Ze)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,0,$.width,$.height,me.depth,He,$.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,De,ge,$.width,$.height,me.depth,0,$.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?Ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,0,$.width,$.height,me.depth,He,F,$.data):t.texImage3D(i.TEXTURE_2D_ARRAY,De,ge,$.width,$.height,me.depth,0,He,F,$.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{_e&&Re&&t.texStorage2D(i.TEXTURE_2D,it,ge,Se[0].width,Se[0].height);for(let De=0,st=Se.length;De<st;De++)$=Se[De],T.format!==vi?He!==null?_e?Ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,De,0,0,$.width,$.height,He,$.data):t.compressedTexImage2D(i.TEXTURE_2D,De,ge,$.width,$.height,0,$.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?Ge&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,$.width,$.height,He,F,$.data):t.texImage2D(i.TEXTURE_2D,De,ge,$.width,$.height,0,He,F,$.data)}else if(T.isDataArrayTexture)if(_e){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,it,ge,me.width,me.height,me.depth),Ge)if(T.layerUpdates.size>0){let De=gd(me.width,me.height,T.format,T.type);for(let st of T.layerUpdates){let je=me.data.subarray(st*De/me.data.BYTES_PER_ELEMENT,(st+1)*De/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,me.width,me.height,1,He,F,je)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,He,F,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ge,me.width,me.height,me.depth,0,He,F,me.data);else if(T.isData3DTexture)_e?(Re&&t.texStorage3D(i.TEXTURE_3D,it,ge,me.width,me.height,me.depth),Ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,He,F,me.data)):t.texImage3D(i.TEXTURE_3D,0,ge,me.width,me.height,me.depth,0,He,F,me.data);else if(T.isFramebufferTexture){if(Re)if(_e)t.texStorage2D(i.TEXTURE_2D,it,ge,me.width,me.height);else{let De=me.width,st=me.height;for(let je=0;je<it;je++)t.texImage2D(i.TEXTURE_2D,je,ge,De,st,0,He,F,null),De>>=1,st>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let De=i.canvas;if(De.hasAttribute("layoutsubtree")||De.setAttribute("layoutsubtree","true"),me.parentNode!==De){De.appendChild(me),f.add(T),De.onpaint=st=>{let je=st.changedElements;for(let Le of f)je.includes(Le.image)&&(Le.needsUpdate=!0)},De.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,me);else{let je=i.RGBA,Le=i.RGBA,Ze=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,je,Le,Ze,me)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(_e&&Re){let De=Ce(Se[0]);t.texStorage2D(i.TEXTURE_2D,it,ge,De.width,De.height)}for(let De=0,st=Se.length;De<st;De++)$=Se[De],_e?Ge&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,He,F,$):t.texImage2D(i.TEXTURE_2D,De,ge,He,F,$);T.generateMipmaps=!1}else if(_e){if(Re){let De=Ce(me);t.texStorage2D(i.TEXTURE_2D,it,ge,De.width,De.height)}Ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,He,F,me)}else t.texImage2D(i.TEXTURE_2D,0,ge,He,F,me);_(T)&&T.mipmapsAutoUpdate===!0&&y(ye),Pe.__version=Me.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function fe(R,T,K){if(T.image.length!==6)return;let ye=ce(R,T),de=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+K);let Me=n.get(de);if(de.version!==Me.__version||ye===!0){t.activeTexture(i.TEXTURE0+K);let Pe=xt.getPrimaries(xt.workingColorSpace),ue=T.colorSpace===Ss?null:xt.getPrimaries(T.colorSpace),me=T.colorSpace===Ss||Pe===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let He=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,ge=[];for(let Le=0;Le<6;Le++)!He&&!F?ge[Le]=b(T.image[Le],!0,s.maxCubemapSize):ge[Le]=F?T.image[Le].image:T.image[Le],ge[Le]=Fe(T,ge[Le]);let $=ge[0],Se=r.convert(T.format,T.colorSpace),_e=r.convert(T.type),Re=M(T.internalFormat,Se,_e,T.normalized,T.colorSpace),Ge=T.isVideoTexture!==!0,it=Me.__version===void 0||ye===!0,De=de.dataReady,st=E(T,$);Q(i.TEXTURE_CUBE_MAP,T);let je;if(T.isDepthTexture){if(Re=v(T.format===Ms,T.type),it)if(Ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Re,$.width,$.height);else for(let Le=0;Le<6;Le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Re,$.width,$.height,0,Se,_e,null)}else if(He){Ge&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,st,Re,$.width,$.height);for(let Le=0;Le<6;Le++){je=ge[Le].mipmaps;for(let Ze=0;Ze<je.length;Ze++){let bt=je[Ze];T.format!==vi?Se!==null?Ge?De&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ze,0,0,bt.width,bt.height,Se,bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ze,Re,bt.width,bt.height,0,bt.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ze,0,0,bt.width,bt.height,Se,_e,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ze,Re,bt.width,bt.height,0,Se,_e,bt.data)}}}else{if(je=T.mipmaps,Ge&&it){je.length>0&&st++;let Le=Ce(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,st,Re,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(F){Ge?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,ge[Le].width,ge[Le].height,Se,_e,ge[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Re,ge[Le].width,ge[Le].height,0,Se,_e,ge[Le].data);for(let Ze=0;Ze<je.length;Ze++){let Ht=je[Ze].image[Le].image;Ge?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ze+1,0,0,Ht.width,Ht.height,Se,_e,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ze+1,Re,Ht.width,Ht.height,0,Se,_e,Ht.data)}}else{Ge?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,Se,_e,ge[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Re,Se,_e,ge[Le]);for(let Ze=0;Ze<je.length;Ze++){let bt=je[Ze];Ge?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ze+1,0,0,Se,_e,bt.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ze+1,Re,Se,_e,bt.image[Le])}}}_(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Me.__version=de.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function he(R,T,K,ye,de,Me){let Pe=r.convert(K.format,K.colorSpace),ue=r.convert(K.type),me=M(K.internalFormat,Pe,ue,K.normalized,K.colorSpace),He=n.get(T),F=n.get(K);if(F.__renderTarget=T,!He.__hasExternalTextures){let ge=Math.max(1,T.width>>Me),$=Math.max(1,T.height>>Me);de===i.TEXTURE_3D||de===i.TEXTURE_2D_ARRAY?t.texImage3D(de,Me,me,ge,$,T.depth,0,Pe,ue,null):t.texImage2D(de,Me,me,ge,$,0,Pe,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),se(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,de,F.__webglTexture,0,Ie(T)):(de===i.TEXTURE_2D||de>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,de,F.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(R,T,K){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){let ye=T.depthTexture,de=ye&&ye.isDepthTexture?ye.type:null,Me=v(T.stencilBuffer,de),Pe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;se(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(T),Me,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(T),Me,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Me,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,R)}else{let ye=T.textures;for(let de=0;de<ye.length;de++){let Me=ye[de],Pe=r.convert(Me.format,Me.colorSpace),ue=r.convert(Me.type),me=M(Me.internalFormat,Pe,ue,Me.normalized,Me.colorSpace);se(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie(T),me,T.width,T.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie(T),me,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,me,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ne(R,T,K){let ye=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=n.get(T.depthTexture);de.__renderTarget=T;let Me=ye?T.depthTexture.image[0]:T.depthTexture.image;(!de.__webglTexture||Me.width!==T.width||Me.height!==T.height)&&(Me.width=T.width,Me.height=T.height,T.depthTexture.needsUpdate=!0),ye?q(T.depthTexture,0):B(T.depthTexture,0);let Pe=de.__webglTexture,ue=Ie(T),me=ye?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,He=T.depthTexture.format===Ms?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===cs)se(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,He,me,Pe,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,He,me,Pe,0);else if(T.depthTexture.format===Ms)se(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,He,me,Pe,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,He,me,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(R){let T=n.get(R),K=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let ye=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ye){let de=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ye.removeEventListener("dispose",de)};ye.addEventListener("dispose",de),T.__depthDisposeCallback=de}T.__boundDepthTexture=ye}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(K)for(let ye=0;ye<6;ye++)ne(T.__webglFramebuffer[ye],R,ye);else R.texture.mipmaps.length>0?ne(T.__webglFramebuffer[0],R,0):ne(T.__webglFramebuffer,R,0);else if(K){T.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ye]),T.__webglDepthbuffer[ye]===void 0)T.__webglDepthbuffer[ye]=i.createRenderbuffer(),Oe(T.__webglDepthbuffer[ye],R,!1);else{let de=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Me)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Oe(T.__webglDepthbuffer,R,!1);else{let de=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,de,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(R,T,K){let ye=n.get(R);T!==void 0&&he(ye.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&ie(R)}function ve(R){let T=R.texture,K=n.get(R),ye=n.get(T);R.addEventListener("dispose",V),L(R);let de=R.textures,Me=R.isWebGLCubeRenderTarget===!0,Pe=de.length>1;if(Pe||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=T.version,a.memory.textures++),Me){K.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(T.mipmaps.length>0){K.__webglFramebuffer[ue]=[];for(let me=0;me<T.mipmaps.length;me++)K.__webglFramebuffer[ue][me]=i.createFramebuffer()}else K.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(T.mipmaps.length>0){K.__webglFramebuffer=[];for(let ue=0;ue<T.mipmaps.length;ue++)K.__webglFramebuffer[ue]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let ue=0,me=de.length;ue<me;ue++){let He=n.get(de[ue]);He.__webglTexture===void 0&&(He.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&se(R)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ue=0;ue<de.length;ue++){let me=de[ue];K.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ue]);let He=r.convert(me.format,me.colorSpace),F=r.convert(me.type),ge=M(me.internalFormat,He,F,me.normalized,me.colorSpace,R.isXRRenderTarget===!0),$=Ie(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,$,ge,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,K.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Oe(K.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),Q(i.TEXTURE_CUBE_MAP,T);for(let ue=0;ue<6;ue++)if(T.mipmaps.length>0)for(let me=0;me<T.mipmaps.length;me++)he(K.__webglFramebuffer[ue][me],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,me);else he(K.__webglFramebuffer[ue],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);_(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let ue=0,me=de.length;ue<me;ue++){let He=de[ue],F=n.get(He),ge=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ge=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,F.__webglTexture),Q(ge,He),he(K.__webglFramebuffer,R,He,i.COLOR_ATTACHMENT0+ue,ge,0),_(He)&&y(ge)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ue=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,ye.__webglTexture),Q(ue,T),T.mipmaps.length>0)for(let me=0;me<T.mipmaps.length;me++)he(K.__webglFramebuffer[me],R,T,i.COLOR_ATTACHMENT0,ue,me);else he(K.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,ue,0);_(T)?y(ue):T.mipmaps.length>0&&i.texParameteri(ue,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&ie(R)}function I(R){let T=R.textures;for(let K=0,ye=T.length;K<ye;K++){let de=T[K];if(_(de)&&de.mipmapsAutoUpdate===!0){let Me=S(R),Pe=n.get(de).__webglTexture;t.bindTexture(Me,Pe),y(Me),t.unbindTexture()}}}let we=[];function Ne(R){if(R.samples>0){if(se(R)===!1){let T=R.textures,K=R.width,ye=R.height,de=i.COLOR_BUFFER_BIT,Me=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(R),ue=T.length>1;if(ue)for(let He=0;He<T.length;He++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let He=0;He<T.length;He++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(de|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(de|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[He]);let F=n.get(T[He]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,K,ye,0,0,K,ye,de,i.NEAREST),c===!0&&(we.length=0,we.push(i.COLOR_ATTACHMENT0+He),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&we.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let He=0;He<T.length;He++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[He]);let F=n.get(T[He]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.TEXTURE_2D,F,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ie(R){return Math.min(s.maxSamples,R.samples)}function se(R){let T=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Be(R){let T=a.render.frame;u.get(R)!==T&&(u.set(R,T),R.update())}function Fe(R,T){let K=R.colorSpace,ye=R.format,de=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||K!==Wn&&K!==Ss&&(xt.getTransfer(K)===Nt?(ye!==vi||de!==$n)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",K)),T}function Ce(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=oe,this.getTextureUnits=X,this.setTextureUnits=Ae,this.setTexture2D=B,this.setTexture2DArray=H,this.setTexture3D=G,this.setTextureCube=q,this.rebindTextures=re,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=he,this.useMultisampledRTT=se,this.dispose=j}function XM(i,e){function t(n,s=Ss){let r,a=xt.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===vh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_h)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$f)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jf)return i.BYTE;if(n===Zf)return i.SHORT;if(n===Fa)return i.UNSIGNED_SHORT;if(n===xh)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===ci)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===ed)return i.ALPHA;if(n===td)return i.RGB;if(n===vi)return i.RGBA;if(n===cs)return i.DEPTH_COMPONENT;if(n===Ms)return i.DEPTH_STENCIL;if(n===yh)return i.RED;if(n===Mh)return i.RED_INTEGER;if(n===Ys)return i.RG;if(n===Sh)return i.RG_INTEGER;if(n===Eh)return i.RGBA_INTEGER;if(n===vc||n===_c||n===yc||n===Mc)if(a===Nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_c)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_c)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Th||n===wh||n===Ah||n===Rh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Th)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ah)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ch||n===Ph||n===Ih||n===Lh||n===Dh||n===Sc||n===Nh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ch||n===Ph)return a===Nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ih)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Lh)return r.COMPRESSED_R11_EAC;if(n===Dh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Sc)return r.COMPRESSED_RG11_EAC;if(n===Nh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fh||n===Uh||n===Oh||n===Bh||n===Hh||n===kh||n===zh||n===Gh||n===Vh||n===Wh||n===qh||n===Xh||n===jh||n===Yh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yh)return a===Nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Kh||n===Jh||n===Zh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Kh)return a===Nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$h||n===Qh||n===Ec||n===eu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$h)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ec)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var jM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YM=`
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

}`,Td=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new qt({vertexShader:jM,fragmentShader:YM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ue(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wd=class extends Pi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,f=null,h=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Td,g={},b=t.getContextAttributes(),_=null,y=null,S=[],M=[],v=new Ee,E=null,L=null,P=new un;P.viewport=new kt;let U=new un;U.viewport=new kt;let V=[P,U],te=new uh,A=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let B=S[D];return B===void 0&&(B=new va,S[D]=B),B.getTargetRaySpace()},this.getControllerGrip=function(D){let B=S[D];return B===void 0&&(B=new va,S[D]=B),B.getGripSpace()},this.getHand=function(D){let B=S[D];return B===void 0&&(B=new va,S[D]=B),B.getHandSpace()};function k(D){let B=M.indexOf(D.inputSource);if(B===-1)return;let H=S[B];H!==void 0&&(H.update(D.inputSource,D.frame,l||a),H.dispatchEvent({type:D.type,data:D.inputSource}))}function J(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",be);for(let D=0;D<S.length;D++){let B=M[D];B!==null&&(M[D]=null,S[D].disconnect(B))}A=null,j=null,m.reset();for(let D in g)delete g[D];if(e.setRenderTarget(_),d=null,h=null,f=null,s=null,y=null,N.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),L!==null){let D=L.camera;D.fov=L.fov,D.zoom=L.zoom,D.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,n.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(D){l=D},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",J),s.addEventListener("inputsourceschange",be),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,G=null,q=null;b.depth&&(q=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=b.stencil?Ms:cs,G=b.stencil?Pr:Li);let O={colorFormat:t.RGBA8,depthFormat:q,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(O),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new sn(h.textureWidth,h.textureHeight,{format:vi,type:$n,depthTexture:new us(h.textureWidth,h.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let H={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,H),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new sn(d.framebufferWidth,d.framebufferHeight,{format:vi,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),N.setContext(s),N.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function be(D){for(let B=0;B<D.removed.length;B++){let H=D.removed[B],G=M.indexOf(H);G>=0&&(M[G]=null,S[G].disconnect(H))}for(let B=0;B<D.added.length;B++){let H=D.added[B],G=M.indexOf(H);if(G===-1){for(let O=0;O<S.length;O++)if(O>=M.length){M.push(H),G=O;break}else if(M[O]===null){M[O]=H,G=O;break}if(G===-1)break}let q=S[G];q&&q.connect(H)}}function Y(D,B){B===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(B.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let B=D.near,H=D.far;m.texture!==null&&(m.depthNear>0&&(B=m.depthNear),m.depthFar>0&&(H=m.depthFar)),te.near=U.near=P.near=B,te.far=U.far=P.far=H,(A!==te.near||j!==te.far)&&(s.updateRenderState({depthNear:te.near,depthFar:te.far}),A=te.near,j=te.far),te.layers.mask=D.layers.mask|6,P.layers.mask=te.layers.mask&-5,U.layers.mask=te.layers.mask&-3;let G=D.parent,q=te.cameras;Y(te,G);for(let O=0;O<q.length;O++)Y(q[O],G);te.projectionMatrix.copy(P.projectionMatrix),te.projectionMatrixInverse.copy(P.projectionMatrixInverse),L===null&&D.isPerspectiveCamera&&(L={camera:D,fov:D.fov,zoom:D.zoom}),oe(D,te,G)};function oe(D,B,H){H===null?D.matrix.copy(B.matrixWorld):(D.matrix.copy(H.matrixWorld),D.matrix.invert(),D.matrix.multiply(B.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(B.projectionMatrix),D.projectionMatrixInverse.copy(B.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=gr*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return te},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(D){c=D,h!==null&&(h.fixedFoveation=D),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=D)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(te)},this.getCameraTexture=function(D){return g[D]};let X=null;function Ae(D,B){if(u=B.getViewerPose(l||a),p=B,u!==null){let H=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let G=!1;H.length!==te.cameras.length&&(te.cameras.length=0,G=!0);for(let Z=0;Z<H.length;Z++){let Q=H[Z],ce=null;if(d!==null)ce=d.getViewport(Q);else{let xe=f.getViewSubImage(h,Q);ce=xe.viewport,Z===0&&(e.setRenderTargetTextures(y,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(y))}let ee=V[Z];ee===void 0&&(ee=new un,ee.layers.enable(Z),ee.viewport=new kt,V[Z]=ee),ee.matrix.fromArray(Q.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Q.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(ce.x,ce.y,ce.width,ce.height),Z===0&&(te.matrix.copy(ee.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale)),G===!0&&te.cameras.push(ee)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Z=f.getDepthInformation(H[0]);Z&&Z.isValid&&Z.texture&&m.init(Z,s.renderState)}if(q&&q.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let Z=0;Z<H.length;Z++){let Q=H[Z].camera;if(Q){let ce=g[Q];ce||(ce=new qo,g[Q]=ce);let ee=f.getCameraImage(Q);ce.sourceTexture=ee}}}}for(let H=0;H<S.length;H++){let G=M[H],q=S[H];G!==null&&q!==void 0&&q.update(G,B,l||a)}X&&X(D,B),B.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:B}),p=null}let N=new o0;N.setAnimationLoop(Ae),this.setAnimationLoop=function(D){X=D},this.dispose=function(){}}},KM=new ot,b0=new pt;b0.set(-1,0,0,0,1,0,0,0,1);function JM(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,dd(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,_,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,b,_):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===on&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===on&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=e.get(g),_=b.envMap,y=b.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(KM.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(b0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,b,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=_*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===on&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let b=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ZM(i,e,t,n){let s={},r={};function a(b,_){let y=_.program;n.uniformBlockBinding(b,y,s[b.id])}function o(b,_){let y=s[b.id];y===void 0&&(p(b),y=c(b),s[b.id]=y,b.addEventListener("dispose",m));let S=_.program;n.updateUBOMapping(b,S);let M=e.render.frame;r[b.id]!==M&&(l(b),r[b.id]=M)}function c(b){let _=i.createBuffer(),y=b.__size,S=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,y,S),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function l(b){let _=s[b.id],y=b.uniforms,S=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,v=y.length;M<v;M++){let E=y[M];if(Array.isArray(E))for(let L=0,P=E.length;L<P;L++)u(E[L],M,L,S);else u(E,M,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,_,y,S){if(h(b,_,y,S)===!0){let M=b.__offset,v=b.value;if(Array.isArray(v)){let E=0;for(let L=0;L<v.length;L++){let P=v[L],U=x(P,!0);f(P,b.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,b.__data)}}function f(b,_,y){typeof b=="number"||typeof b=="boolean"?_[y]=b:b.isMatrix3?(_[y]=b.elements[0],_[y+1]=b.elements[1],_[y+2]=b.elements[2],_[y+3]=0,_[y+4]=b.elements[3],_[y+5]=b.elements[4],_[y+6]=b.elements[5],_[y+7]=0,_[y+8]=b.elements[6],_[y+9]=b.elements[7],_[y+10]=b.elements[8],_[y+11]=0):ArrayBuffer.isView(b)?_.set(b.subarray(0,_.length-y),y):b.toArray(_,y)}function h(b,_,y,S){let M=b.value,v=_+"_"+y;if(Array.isArray(M)){S[v]===void 0&&(S[v]=[]);let E=S[v],L=!1;for(let P=0;P<M.length;P++)d(M[P],E,P)===!0&&(L=!0);return L}return d(M,S,v)}function d(b,_,y){if(_[y]===void 0)return typeof b=="number"||typeof b=="boolean"?_[y]=b:ArrayBuffer.isView(b)?_[y]=b.slice():_[y]=b.clone(),!0;{let S=_[y];if(typeof b=="number"||typeof b=="boolean"){if(S!==b)return _[y]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(S.equals(b)===!1)return S.copy(b),!0}}return!1}function p(b){let _=b.uniforms,y=0,S=16;for(let v=0,E=_.length;v<E;v++){let L=Array.isArray(_[v])?_[v]:[_[v]];for(let P=0,U=L.length;P<U;P++){let V=L[P],te=Array.isArray(V.value)?V.value:[V.value],A=Array.isArray(_[v])||Array.isArray(V.value),j=y;for(let J=0,be=te.length;J<be;J++){let Y=te[J],oe=x(Y,A),X=y%S,Ae=X%oe.boundary,N=X+Ae;y+=Ae,N!==0&&S-N<oe.storage&&(y+=S-N),J===0&&(j=y),y+=oe.storage}let k=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new k((y-j)/Float32Array.BYTES_PER_ELEMENT),V.__offset=j}}let M=y%S;return M>0&&(y+=S-M),b.__size=y,b.__cache={},this}function x(b,_){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=16,y.storage=48):b.isMatrix4?(y.boundary=16,y.storage=64):b.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(y.boundary=16,y.storage=b.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",b),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(b){let _=b.target;_.removeEventListener("dispose",m),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:g}}var $M=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function QM(){return Xi===null&&(Xi=new ya($M,16,16,Ys,gn),Xi.name="DFG_LUT",Xi.minFilter=fn,Xi.magFilter=fn,Xi.wrapS=mi,Xi.wrapT=mi,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var au=class{constructor(e={}){let{canvas:t=Rg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=$n}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=d,m=new Set([Eh,Sh,Mh]),g=new Set([$n,Li,Fa,Pr,vh,_h]),b=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},S=null,M=null,v=[],E=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,U=!1,V=null,te=null,A=null,j=null;this._outputColorSpace=Xt;let k=0,J=0,be=null,Y=-1,oe=null,X=new kt,Ae=new kt,N=null,D=new Ye(0),B=0,H=t.width,G=t.height,q=1,O=null,z=null,Z=new kt(0,0,H,G),Q=new kt(0,0,H,G),ce=!1,ee=new zs,xe=new Yl,Te=!1,fe=!1,he=new ot,Oe=new C,ne=new kt,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function ve(){return be===null?q:1}let I=n;function we(w,W){return t.getContext(w,W)}let Ne,Ie,se,Be,Fe,Ce,R,T,K,ye,de,Me,Pe,ue,me,He,F,ge,$,Se,_e,Re,Ge;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",st,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Le,!1),I===null){let W="webgl2";if(I=we(W,w),I===null)throw we(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(w){throw t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),ct("WebGLRenderer: "+w.message),w}function it(){Ne=new hy(I),Ne.init(),_e=new XM(I,Ne),Ie=new Q1(I,Ne,e,_e),se=new WM(I,Ne),Ie.reversedDepthBuffer&&h&&se.buffers.depth.setReversed(!0),te=I.createFramebuffer(),A=I.createFramebuffer(),j=I.createFramebuffer(),Be=new dy(I),Fe=new PM,Ce=new qM(I,Ne,se,Fe,Ie,_e,Be),R=new ly(P),T=new mv(I),Re=new Z1(I,T),K=new uy(I,T,Be,Re),ye=new my(I,K,T,Re,Be),ge=new py(I,Ie,Ce),me=new ey(Fe),de=new CM(P,R,Ne,Ie,Re,me),Me=new JM(P,Fe),Pe=new LM,ue=new BM(Ne),F=new J1(P,R,se,ye,p,c),He=new VM(P,ye,Ie),Ge=new ZM(I,Be,Ie,se),$=new $1(I,Ne,Be),Se=new fy(I,Ne,Be),Be.programs=de.programs,P.capabilities=Ie,P.extensions=Ne,P.properties=Fe,P.renderLists=Pe,P.shadowMap=He,P.state=se,P.info=Be}x!==$n&&(L=new by(x,t.width,t.height,o,s,r));let De=new wd(P,I);this.xr=De,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let w=Ne.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ne.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(w){w!==void 0&&(q=w,this.setSize(H,G,!1))},this.getSize=function(w){return w.set(H,G)},this.setSize=function(w,W,pe=!0){if(De.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}H=w,G=W,t.width=Math.floor(w*q),t.height=Math.floor(W*q),pe===!0&&(t.style.width=w+"px",t.style.height=W+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,w,W)},this.getDrawingBufferSize=function(w){return w.set(H*q,G*q).floor()},this.setDrawingBufferSize=function(w,W,pe){H=w,G=W,q=pe,t.width=Math.floor(w*pe),t.height=Math.floor(W*pe),this.setViewport(0,0,w,W)},this.setEffects=function(w){if(x===$n){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let W=0;W<w.length;W++)if(w[W].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(X)},this.getViewport=function(w){return w.copy(Z)},this.setViewport=function(w,W,pe,ae){w.isVector4?Z.set(w.x,w.y,w.z,w.w):Z.set(w,W,pe,ae),se.viewport(X.copy(Z).multiplyScalar(ve()).round())},this.getScissor=function(w){return w.copy(Q)},this.setScissor=function(w,W,pe,ae){w.isVector4?Q.set(w.x,w.y,w.z,w.w):Q.set(w,W,pe,ae),se.scissor(Ae.copy(Q).multiplyScalar(ve()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(w){se.setScissorTest(ce=w)},this.setOpaqueSort=function(w){O=w},this.setTransparentSort=function(w){z=w},this.getClearColor=function(w){return w.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(w=!0,W=!0,pe=!0){let ae=0;if(w){let le=!1;if(be!==null){let ze=be.texture.format;le=m.has(ze)}if(le){let ze=be.texture.type,$e=g.has(ze),ke=F.getClearColor(),Xe=F.getClearAlpha(),nt=ke.r,mt=ke.g,wt=ke.b;$e?(b[0]=nt,b[1]=mt,b[2]=wt,b[3]=Xe,I.clearBufferuiv(I.COLOR,0,b)):(_[0]=nt,_[1]=mt,_[2]=wt,_[3]=Xe,I.clearBufferiv(I.COLOR,0,_))}else ae|=I.COLOR_BUFFER_BIT}W&&(ae|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pe&&(ae|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&I.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),V=w},this.dispose=function(){t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),F.dispose(),Pe.dispose(),ue.dispose(),Ce.dispose(),Fe.dispose(),R.dispose(),ye.dispose(),K.dispose(),Re.dispose(),Ge.dispose(),de.dispose(),De.dispose(),De.removeEventListener("sessionstart",Wr),De.removeEventListener("sessionend",nl),sr.stop()};function st(w){w.preventDefault(),No("WebGLRenderer: Context Lost."),U=!0}function je(){No("WebGLRenderer: Context Restored."),U=!1;let w=Be.autoReset,W=He.enabled,pe=He.autoUpdate,ae=He.needsUpdate,le=He.type;it(),Be.autoReset=w,He.enabled=W,He.autoUpdate=pe,He.needsUpdate=ae,He.type=le}function Le(w){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ze(w){let W=w.target;W.removeEventListener("dispose",Ze),bt(W)}function bt(w){Ht(w),Fe.remove(w)}function Ht(w){let W=Fe.get(w).programs;W!==void 0&&(W.forEach(function(pe){de.releaseProgram(pe)}),w.isShaderMaterial&&de.releaseShaderCache(w))}this.renderBufferDirect=function(w,W,pe,ae,le,ze){W===null&&(W=ie);let $e=le.isMesh&&le.matrixWorld.determinantAffine()<0,ke=Lb(w,W,pe,ae,le);se.setMaterial(ae,$e);let Xe=pe.index,nt=1;if(ae.wireframe===!0){if(Xe=K.getWireframeAttribute(pe),Xe===void 0)return;nt=2}let mt=pe.drawRange,wt=pe.attributes.position,Qe=mt.start*nt,At=(mt.start+mt.count)*nt;ze!==null&&(Qe=Math.max(Qe,ze.start*nt),At=Math.min(At,(ze.start+ze.count)*nt)),Xe!==null?(Qe=Math.max(Qe,0),At=Math.min(At,Xe.count)):wt!=null&&(Qe=Math.max(Qe,0),At=Math.min(At,wt.count));let rn=At-Qe;if(rn<0||rn===1/0)return;Re.setup(le,ae,ke,pe,Xe);let Wt,Gt=$;if(Xe!==null&&(Wt=T.get(Xe),Gt=Se,Gt.setIndex(Wt)),le.isMesh)ae.wireframe===!0?(se.setLineWidth(ae.wireframeLinewidth*ve()),Gt.setMode(I.LINES)):Gt.setMode(I.TRIANGLES);else if(le.isLine){let Ln=ae.linewidth;Ln===void 0&&(Ln=1),se.setLineWidth(Ln*ve()),le.isLineSegments?Gt.setMode(I.LINES):le.isLineLoop?Gt.setMode(I.LINE_LOOP):Gt.setMode(I.LINE_STRIP)}else le.isPoints?Gt.setMode(I.POINTS):le.isSprite&&Gt.setMode(I.TRIANGLES);if(le.isBatchedMesh)if(Ne.get("WEBGL_multi_draw"))Gt.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let Ln=le._multiDrawStarts,et=le._multiDrawCounts,Gn=le._multiDrawCount,Ft=Xe?T.get(Xe).bytesPerElement:1,rr=Fe.get(ae).currentProgram.getUniforms();for(let Dn=0;Dn<Gn;Dn++)rr.setValue(I,"_gl_DrawID",Dn),Gt.render(Ln[Dn]/Ft,et[Dn])}else if(le.isInstancedMesh)Gt.renderInstances(Qe,rn,le.count);else if(pe.isInstancedBufferGeometry){let Ln=pe._maxInstanceCount!==void 0?pe._maxInstanceCount:1/0,et=Math.min(pe.instanceCount,Ln);Gt.renderInstances(Qe,rn,et)}else Gt.render(Qe,rn)};function di(w,W,pe,ae){V!==null&&w.isNodeMaterial&&V.setObject(ae,w),Te===!0&&me.setState(w,pe,!1),w.transparent===!0&&w.side===Zt&&w.forceSinglePass===!1?(w.side=on,w.needsUpdate=!0,po(w,W,ae),w.side=oi,w.needsUpdate=!0,po(w,W,ae),w.side=Zt):po(w,W,ae)}this.compile=function(w,W,pe=null){pe===null&&(pe=w),V!==null&&V.renderStart(w,W,pe),M=ue.get(pe),M.init(W),E.push(M),pe.traverseVisible(function(le){le.isLight&&le.layers.test(W.layers)&&(M.pushLight(le),le.castShadow&&M.pushShadow(le))}),w!==pe&&w.traverseVisible(function(le){le.isLight&&le.layers.test(W.layers)&&(M.pushLight(le),le.castShadow&&M.pushShadow(le))}),M.setupLights(),V!==null&&V.updateLights(M.state.lightsArray),fe=this.localClippingEnabled,Te=me.init(this.clippingPlanes,fe),Te===!0&&me.setGlobalState(this.clippingPlanes,W),V!==null&&He.render(M.state.shadowsArray,pe,W);let ae=new Set;return w.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let ze=le.material;if(ze)if(Array.isArray(ze))for(let $e=0;$e<ze.length;$e++){let ke=ze[$e];di(ke,pe,W,le),ae.add(ke)}else di(ze,pe,W,le),ae.add(ze)}),M=E.pop(),V!==null&&V.renderEnd(),ae},this.compileAsync=function(w,W,pe=null){let ae=this.compile(w,W,pe);return new Promise(le=>{function ze(){if(ae.forEach(function($e){let Xe=Fe.get($e).currentProgram;(Xe===void 0||Xe.isReady())&&ae.delete($e)}),ae.size===0){le(w);return}setTimeout(ze,10)}Ne.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let $i=null;function fo(w){$i&&$i(w)}function Wr(){sr.stop()}function nl(){sr.start()}let sr=new o0;sr.setAnimationLoop(fo),typeof self<"u"&&sr.setContext(self),this.setAnimationLoop=function(w){$i=w,De.setAnimationLoop(w),w===null?sr.stop():sr.start()},De.addEventListener("sessionstart",Wr),De.addEventListener("sessionend",nl),this.render=function(w,W){if(W!==void 0&&W.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;V!==null&&V.renderStart(w,W);let pe=De.enabled===!0&&De.isPresenting===!0,ae=L!==null&&(be===null||pe)&&L.begin(P,be);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),De.enabled===!0&&De.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(De.cameraAutoUpdate===!0&&De.updateCamera(W),W=De.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,W,be),M=ue.get(w,E.length),M.init(W),M.state.textureUnits=Ce.getTextureUnits(),E.push(M),he.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?xe.setFromArrayCamera(W):ee.setFromProjectionMatrix(he,gi,W.reversedDepth),fe=this.localClippingEnabled,Te=me.init(this.clippingPlanes,fe),S=Pe.get(w,v.length),S.init(),v.push(S),this.info.render.frame++,De.enabled===!0&&De.isPresenting===!0){let $e=P.xr.getDepthSensingMesh();$e!==null&&Qu($e,W,-1/0,P.sortObjects)}Qu(w,W,0,P.sortObjects),S.finish(),V!==null&&V.updateLights(M.state.lightsArray),P.sortObjects===!0&&S.sort(O,z),re=De.enabled===!1||De.isPresenting===!1||De.hasDepthSensing()===!1,re&&F.addToRenderList(S,w),this.info.autoReset===!0&&this.info.reset(),Te===!0&&me.beginShadows();let le=M.state.shadowsArray;if(He.render(le,w,W),Te===!0&&me.endShadows(),(ae&&L.hasRenderPass())===!1){let $e=S.opaque,ke=S.transmissive;if(M.setupLights(),W.isArrayCamera){let Xe=W.cameras;if(ke.length>0)for(let nt=0,mt=Xe.length;nt<mt;nt++){let wt=Xe[nt];Gp($e,ke,w,wt)}re&&F.render(w);for(let nt=0,mt=Xe.length;nt<mt;nt++){let wt=Xe[nt];zp(S,w,wt,wt.viewport)}}else ke.length>0&&Gp($e,ke,w,W),re&&F.render(w),zp(S,w,W)}be!==null&&J===0&&(Ce.updateMultisampleRenderTarget(be),Ce.updateRenderTargetMipmap(be)),ae&&L.end(P),w.isScene===!0&&w.onAfterRender(P,w,W),Re.resetDefaultState(),Y=-1,oe=null,E.pop(),E.length>0?(M=E[E.length-1],Ce.setTextureUnits(M.state.textureUnits),Te===!0&&me.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,V!==null&&V.renderEnd()};function Qu(w,W,pe,ae){if(w.visible===!1)return;if(w.layers.test(W.layers)){if(w.isGroup)pe=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(W);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let $e=W.isArrayCamera?xe:ee;if(!w.frustumCulled||w.intersectsFrustum($e)){ae&&ne.setFromMatrixPosition(w.matrixWorld).applyMatrix4(he);let ke=ye.update(w),Xe=w.material;Xe.visible&&S.push(w,ke,Xe,pe,ne.z,null,W)}}else if(w.isMesh||w.isLine||w.isPoints){let $e=W.isArrayCamera?xe:ee;if(!w.frustumCulled||w.intersectsFrustum($e)){let ke=ye.update(w),Xe=w.material;if(ae&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ne.copy(w.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),ne.copy(ke.boundingSphere.center)),ne.applyMatrix4(w.matrixWorld).applyMatrix4(he)),Array.isArray(Xe)){let nt=ke.groups;for(let mt=0,wt=nt.length;mt<wt;mt++){let Qe=nt[mt],At=Xe[Qe.materialIndex];At&&At.visible&&S.push(w,ke,At,pe,ne.z,Qe,W)}}else Xe.visible&&S.push(w,ke,Xe,pe,ne.z,null,W)}}}let ze=w.children;for(let $e=0,ke=ze.length;$e<ke;$e++)Qu(ze[$e],W,pe,ae)}function zp(w,W,pe,ae){let{opaque:le,transmissive:ze,transparent:$e}=w;M.setupLightsView(pe),Te===!0&&me.setGlobalState(P.clippingPlanes,pe),ae&&se.viewport(X.copy(ae)),le.length>0&&il(le,W,pe),ze.length>0&&il(ze,W,pe),$e.length>0&&il($e,W,pe),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Gp(w,W,pe,ae){if((pe.isScene===!0?pe.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ae.id]===void 0){let Qe=Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ae.id]=new sn(1,1,{generateMipmaps:!0,type:Qe?gn:$n,minFilter:xi,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let ze=M.state.transmissionRenderTarget[ae.id],$e=ae.viewport||X;ze.setSize($e.z*P.transmissionResolutionScale,$e.w*P.transmissionResolutionScale);let ke=P.getRenderTarget(),Xe=P.getActiveCubeFace(),nt=P.getActiveMipmapLevel();P.setRenderTarget(ze),P.getClearColor(D),B=P.getClearAlpha(),B<1&&P.setClearColor(16777215,.5),P.clear(),re&&F.render(pe);let mt=P.toneMapping;P.toneMapping=Wi;let wt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),M.setupLightsView(ae),Te===!0&&me.setGlobalState(P.clippingPlanes,ae),il(w,pe,ae),Ce.updateMultisampleRenderTarget(ze),Ce.updateRenderTargetMipmap(ze),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let At=0,rn=W.length;At<rn;At++){let Wt=W[At],{object:Gt,geometry:Ln,material:et,group:Gn}=Wt;if(et.side===Zt&&Gt.layers.test(ae.layers)){let Ft=et.side;et.side=on,et.needsUpdate=!0,Vp(Gt,pe,ae,Ln,et,Gn),et.side=Ft,et.needsUpdate=!0,Qe=!0}}Qe===!0&&(Ce.updateMultisampleRenderTarget(ze),Ce.updateRenderTargetMipmap(ze))}P.setRenderTarget(ke,Xe,nt),P.setClearColor(D,B),wt!==void 0&&(ae.viewport=wt),P.toneMapping=mt}function il(w,W,pe){let ae=W.isScene===!0?W.overrideMaterial:null;for(let le=0,ze=w.length;le<ze;le++){let $e=w[le],{object:ke,geometry:Xe,group:nt}=$e,mt=$e.material;mt.allowOverride===!0&&ae!==null&&(mt=ae),ke.layers.test(pe.layers)&&Vp(ke,W,pe,Xe,mt,nt)}}function Vp(w,W,pe,ae,le,ze){V!==null&&le.isNodeMaterial&&V.setObject(w,le),w.onBeforeRender(P,W,pe,ae,le,ze),w.modelViewMatrix.multiplyMatrices(pe.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),le.onBeforeRender(P,W,pe,ae,w,ze),le.transparent===!0&&le.side===Zt&&le.forceSinglePass===!1?(le.side=on,le.needsUpdate=!0,P.renderBufferDirect(pe,W,ae,le,w,ze),le.side=oi,le.needsUpdate=!0,P.renderBufferDirect(pe,W,ae,le,w,ze),le.side=Zt):P.renderBufferDirect(pe,W,ae,le,w,ze),w.onAfterRender(P,W,pe,ae,le,ze)}function Wp(w){let W=0;for(let pe of w)pe.texture!==null&&W++;return W}function po(w,W,pe){W.isScene!==!0&&(W=ie);let ae=Fe.get(w),le=M.state.lights,ze=M.state.shadowsArray,$e=le.state.version,ke=de.getParameters(w,le.state,ze,W,pe,M.state.lightProbeGridArray),Xe=de.getProgramCacheKey(ke),nt=ae.programs;ae.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?W.environment:null,ae.fog=W.fog;let mt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;ae.envMap=R.get(w.envMap||ae.environment,mt),ae.envMapRotation=ae.environment!==null&&w.envMap===null?W.environmentRotation:w.envMapRotation,nt===void 0&&(w.addEventListener("dispose",Ze),nt=new Map,ae.programs=nt,ae.programVariants=new Map);let wt=nt.get(Xe);if(wt!==void 0){if(ae.currentProgram===wt&&ae.lightsStateVersion===$e)return Xp(w,ke),wt}else ke.uniforms=de.getUniforms(w),V!==null&&w.isNodeMaterial&&V.build(w,pe,ke),w.onBeforeCompile(ke,P),wt=de.acquireProgram(ke,Xe),nt.set(Xe,wt),ae.uniforms=ke.uniforms;let Qe=ae.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Qe.clippingPlanes=me.uniform),Xp(w,ke),ae.needsLights=Nb(w),ae.lightsStateVersion=$e,ae.needsLights&&(Qe.ambientLightColor.value=le.state.ambient,Qe.lightProbe.value=le.state.probe,Qe.sunLights.value=le.state.sun,Qe.sunLightShadows.value=le.state.sunShadow,Qe.directionalLights.value=le.state.directional,Qe.directionalLightShadows.value=le.state.directionalShadow,Qe.spotLights.value=le.state.spot,Qe.spotLightShadows.value=le.state.spotShadow,Qe.rectAreaLights.value=le.state.rectArea,Qe.ltc_1.value=le.state.rectAreaLTC1,Qe.ltc_2.value=le.state.rectAreaLTC2,Qe.pointLights.value=le.state.point,Qe.pointLightShadows.value=le.state.pointShadow,Qe.hemisphereLights.value=le.state.hemi,Qe.sunShadowMatrix.value=le.state.sunShadowMatrix,Qe.sunShadowCascade.value=le.state.sunShadowCascade,Qe.directionalShadowMatrix.value=le.state.directionalShadowMatrix,Qe.spotLightMatrix.value=le.state.spotLightMatrix,Qe.spotLightMap.value=le.state.spotLightMap,Qe.pointShadowMatrix.value=le.state.pointShadowMatrix),ae.numLightProbeGrids=Wp(M.state.lightProbeGridArray),ae.currentProgram=wt,ae.uniformsList=null,wt}function Ib(w,W,pe,ae,le){let ze=Fe.get(w),$e=ze.currentProgram.id+","+ae+","+le,ke=ze.programVariants.get($e);return ke===void 0?(ke=po(w,W,pe),ze.programVariants.set($e,ke)):(ze.currentProgram=ke,ze.uniformsList=null,ze.outputColorSpace=ae,ze.toneMapping=le),ke}function qp(w){if(w.uniformsList===null){let W=w.currentProgram.getUniforms();w.uniformsList=Oa.seqWithValue(W.seq,w.uniforms)}return w.uniformsList}function Xp(w,W){let pe=Fe.get(w);pe.outputColorSpace=W.outputColorSpace,pe.batching=W.batching,pe.batchingColor=W.batchingColor,pe.instancing=W.instancing,pe.instancingColor=W.instancingColor,pe.instancingMorph=W.instancingMorph,pe.skinning=W.skinning,pe.morphTargets=W.morphTargets,pe.morphNormals=W.morphNormals,pe.morphColors=W.morphColors,pe.morphTargetsCount=W.morphTargetsCount,pe.numClippingPlanes=W.numClippingPlanes,pe.numIntersection=W.numClipIntersection,pe.vertexAlphas=W.vertexAlphas,pe.vertexTangents=W.vertexTangents,pe.toneMapping=W.toneMapping}function Lb(w,W,pe,ae,le){W.isScene!==!0&&(W=ie),Ce.resetTextureUnits();let ze=W.fog,$e=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?W.environment:null,ke=be===null?P.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:xt.workingColorSpace,Xe=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,nt=R.get(ae.envMap||$e,Xe),mt=ae.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,wt=!!pe.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Qe=!!pe.morphAttributes.position,At=!!pe.morphAttributes.normal,rn=!!pe.morphAttributes.color,Wt=Wi;ae.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(Wt=P.toneMapping);let Gt=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,Ln=Gt!==void 0?Gt.length:0,et=Fe.get(ae),Gn=M.state.lights;if(Te===!0&&(fe===!0||w!==oe)){let Kt=w===oe&&ae.id===Y;me.setState(ae,w,Kt)}let Ft=!1,rr=!1;ae.version===et.__version?et.needsLights&&et.lightsStateVersion!==Gn.state.version||le.isBatchedMesh&&et.batching===!1||!le.isBatchedMesh&&et.batching===!0||le.isBatchedMesh&&et.batchingColor===!0&&le._colorsTexture===null||le.isBatchedMesh&&et.batchingColor===!1&&le._colorsTexture!==null||le.isInstancedMesh&&et.instancing===!1||!le.isInstancedMesh&&et.instancing===!0||le.isSkinnedMesh&&et.skinning===!1||!le.isSkinnedMesh&&et.skinning===!0||le.isInstancedMesh&&et.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&et.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&et.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&et.instancingMorph===!1&&le.morphTexture!==null||et.envMap!==nt||ae.fog===!0&&et.fog!==ze||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==me.numPlanes||et.numIntersection!==me.numIntersection)||et.vertexAlphas!==mt||et.vertexTangents!==wt||et.morphTargets!==Qe||et.morphNormals!==At||et.morphColors!==rn||et.morphTargetsCount!==Ln||et.numLightProbeGrids!==Wp(M.state.lightProbeGridArray)?Ft=!0:(et.outputColorSpace!==ke||et.toneMapping!==Wt)&&(rr=!0):(Ft=!0,et.__version=ae.version);let Dn=et.currentProgram;(Ft===!0||rr===!0)&&(Dn=rr===!0?Ib(ae,W,le,ke,Wt):po(ae,W,le),V&&ae.isNodeMaterial&&V.onUpdateProgram(ae,Dn,et));let sl=!1,Ls=!1,ar=!1,Dt=Dn.getUniforms(),Rn=et.uniforms;if(se.useProgram(Dn.program)&&(sl=!0,Ls=!0,ar=!0),ae.id!==Y&&(Y=ae.id,Ls=!0),sl||oe!==w){se.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Dt.setValue(I,"projectionMatrix",w.projectionMatrix),Dt.setValue(I,"viewMatrix",w.matrixWorldInverse);let En=Dt.map.cameraPosition;En!==void 0&&En.setValue(I,Oe.setFromMatrixPosition(w.matrixWorld)),Ie.logarithmicDepthBuffer&&Dt.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Dt.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),oe!==w&&(oe=w,Ls=!0,ar=!0)}if(et.needsLights&&(Gn.state.sunShadowMap.length>0&&Dt.setValue(I,"sunShadowMap",Gn.state.sunShadowMap,Ce),Gn.state.directionalShadowMap.length>0&&Dt.setValue(I,"directionalShadowMap",Gn.state.directionalShadowMap,Ce),Gn.state.spotShadowMap.length>0&&Dt.setValue(I,"spotShadowMap",Gn.state.spotShadowMap,Ce),Gn.state.pointShadowMap.length>0&&Dt.setValue(I,"pointShadowMap",Gn.state.pointShadowMap,Ce)),le.isSkinnedMesh){Dt.setOptional(I,le,"bindMatrix"),Dt.setOptional(I,le,"bindMatrixInverse");let Kt=le.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),Dt.setValue(I,"boneTexture",Kt.boneTexture,Ce))}le.isBatchedMesh&&(Dt.setOptional(I,le,"batchingTexture"),Dt.setValue(I,"batchingTexture",le._matricesTexture,Ce),Dt.setOptional(I,le,"batchingIdTexture"),Dt.setValue(I,"batchingIdTexture",le._indirectTexture,Ce),Dt.setOptional(I,le,"batchingColorTexture"),le._colorsTexture!==null&&Dt.setValue(I,"batchingColorTexture",le._colorsTexture,Ce));let Ti=pe.morphAttributes;if((Ti.position!==void 0||Ti.normal!==void 0||Ti.color!==void 0)&&ge.update(le,pe,Dn),(Ls||et.receiveShadow!==le.receiveShadow)&&(et.receiveShadow=le.receiveShadow,Dt.setValue(I,"receiveShadow",le.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&W.environment!==null&&(Rn.envMapIntensity.value=W.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=QM()),Ls){if(Dt.setValue(I,"toneMappingExposure",P.toneMappingExposure),et.needsLights&&Db(Rn,ar),ze&&ae.fog===!0&&Me.refreshFogUniforms(Rn,ze),Me.refreshMaterialUniforms(Rn,ae,q,G,M.state.transmissionRenderTarget[w.id]),et.needsLights&&et.numLightProbeGrids>0){let Kt=y,En=0;for(let Qi of M.state.lightProbeGridArray)Qi.texture!==null&&(Kt.textures[En]=Qi.texture,Kt.min[En]=Qi.boundingBox.min,Kt.max[En]=Qi.boundingBox.max,Kt.resolution[En]=Qi.resolution,En++);for(let Qi in Kt)Kt[Qi].length=En;Rn.probesSH.value=Kt.textures,Rn.probesMin.value=Kt.min,Rn.probesMax.value=Kt.max,Rn.probesResolution.value=Kt.resolution}Oa.upload(I,qp(et),Rn,Ce)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Oa.upload(I,qp(et),Rn,Ce),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Dt.setValue(I,"center",le.center),Dt.setValue(I,"modelViewMatrix",le.modelViewMatrix),Dt.setValue(I,"normalMatrix",le.normalMatrix),Dt.setValue(I,"modelMatrix",le.matrixWorld),ae.uniformsGroups!==void 0){let Kt=ae.uniformsGroups;for(let En=0,Qi=Kt.length;En<Qi;En++){let Yp=Kt[En];Ge.update(Yp,Dn),Ge.bind(Yp,Dn)}}return Dn}function Db(w,W){w.ambientLightColor.needsUpdate=W,w.lightProbe.needsUpdate=W,w.sunLights.needsUpdate=W,w.sunLightShadows.needsUpdate=W,w.directionalLights.needsUpdate=W,w.directionalLightShadows.needsUpdate=W,w.pointLights.needsUpdate=W,w.pointLightShadows.needsUpdate=W,w.spotLights.needsUpdate=W,w.spotLightShadows.needsUpdate=W,w.rectAreaLights.needsUpdate=W,w.hemisphereLights.needsUpdate=W}function Nb(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return be},this.setRenderTargetTextures=function(w,W,pe){let ae=Fe.get(w);ae.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),Fe.get(w.texture).__webglTexture=W,Fe.get(w.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:pe,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,W){let pe=Fe.get(w);pe.__webglFramebuffer=W,pe.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(w,W=0,pe=0){be=w,k=W,J=pe;let ae=null,le=!1,ze=!1;if(w){let ke=Fe.get(w);if(ke.__useDefaultFramebuffer!==void 0){se.bindFramebuffer(I.FRAMEBUFFER,ke.__webglFramebuffer),X.copy(w.viewport),Ae.copy(w.scissor),N=w.scissorTest,se.viewport(X),se.scissor(Ae),se.setScissorTest(N),Y=-1;return}else if(ke.__webglFramebuffer===void 0)Ce.setupRenderTarget(w);else if(ke.__hasExternalTextures)Ce.rebindTextures(w,Fe.get(w.texture).__webglTexture,Fe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let mt=w.depthTexture;if(ke.__boundDepthTexture!==mt){if(mt!==null&&Fe.has(mt)&&(w.width!==mt.image.width||w.height!==mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(w)}}let Xe=w.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(ze=!0);let nt=Fe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(nt[W])?ae=nt[W][pe]:ae=nt[W],le=!0):w.samples>0&&Ce.useMultisampledRTT(w)===!1?ae=Fe.get(w).__webglMultisampledFramebuffer:Array.isArray(nt)?ae=nt[pe]:ae=nt,X.copy(w.viewport),Ae.copy(w.scissor),N=w.scissorTest}else X.copy(Z).multiplyScalar(q).floor(),Ae.copy(Q).multiplyScalar(q).floor(),N=ce;if(pe!==0&&(ae=te),se.bindFramebuffer(I.FRAMEBUFFER,ae)&&se.drawBuffers(w,ae),se.viewport(X),se.scissor(Ae),se.setScissorTest(N),le){let ke=Fe.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+W,ke.__webglTexture,pe)}else if(ze){let ke=W;for(let Xe=0;Xe<w.textures.length;Xe++){let nt=Fe.get(w.textures[Xe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Xe,nt.__webglTexture,pe,ke)}}else if(w!==null&&pe!==0){let ke=Fe.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ke.__webglTexture,pe)}Y=-1};function jp(w){let W=Fe.get(w);return(W.__readFormat!==w.format||W.__readType!==w.type)&&(W.__readFormat=w.format,W.__readType=w.type,W.__formatReadable=Ie.textureFormatReadable(w.format),W.__typeReadable=Ie.textureTypeReadable(w.type)),W}this.readRenderTargetPixels=function(w,W,pe,ae,le,ze,$e,ke=0){if(!(w&&w.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=Fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&$e!==void 0&&(Xe=Xe[$e],Array.isArray(Xe)&&(Xe=Xe[0])),Xe){se.bindFramebuffer(I.FRAMEBUFFER,Xe);try{let nt=w.textures[ke],mt=nt.format,wt=nt.type;w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ke);let Qe=jp(nt);if(Qe.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qe.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=w.width-ae&&pe>=0&&pe<=w.height-le&&I.readPixels(W,pe,ae,le,_e.convert(mt),_e.convert(wt),ze)}finally{let nt=be!==null?Fe.get(be).__webglFramebuffer:null;se.bindFramebuffer(I.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(w,W,pe,ae,le,ze,$e,ke=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=Fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&$e!==void 0&&(Xe=Xe[$e],Array.isArray(Xe)&&(Xe=Xe[0])),Xe)if(W>=0&&W<=w.width-ae&&pe>=0&&pe<=w.height-le){se.bindFramebuffer(I.FRAMEBUFFER,Xe);let nt=w.textures[ke],mt=nt.format,wt=nt.type;w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ke);let Qe=jp(nt);if(Qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,At),I.bufferData(I.PIXEL_PACK_BUFFER,ze.byteLength,I.STREAM_READ),I.readPixels(W,pe,ae,le,_e.convert(mt),_e.convert(wt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let rn=be!==null?Fe.get(be).__webglFramebuffer:null;se.bindFramebuffer(I.FRAMEBUFFER,rn);let Wt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Pg(I,Wt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,At),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ze),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(At),I.deleteSync(Wt),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,W=null,pe=0){let ae=Math.pow(2,-pe),le=Math.floor(w.image.width*ae),ze=Math.floor(w.image.height*ae),$e=W!==null?W.x:0,ke=W!==null?W.y:0;Ce.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,pe,0,0,$e,ke,le,ze),se.unbindTexture()},this.copyTextureToTexture=function(w,W,pe=null,ae=null,le=0,ze=0){let $e,ke,Xe,nt,mt,wt,Qe,At,rn,Wt=w.isCompressedTexture?w.mipmaps[ze]:w.image;if(pe!==null)$e=pe.max.x-pe.min.x,ke=pe.max.y-pe.min.y,Xe=pe.isBox3?pe.max.z-pe.min.z:1,nt=pe.min.x,mt=pe.min.y,wt=pe.isBox3?pe.min.z:0;else{let Dt=Math.pow(2,-le);$e=Math.floor(Wt.width*Dt),ke=Math.floor(Wt.height*Dt),w.isDataArrayTexture?Xe=Wt.depth:w.isData3DTexture?Xe=Math.floor(Wt.depth*Dt):Xe=1,nt=0,mt=0,wt=0}ae!==null?(Qe=ae.x,At=ae.y,rn=ae.z):(Qe=0,At=0,rn=0);let Gt=_e.convert(W.format),Ln=_e.convert(W.type),et;W.isData3DTexture?(Ce.setTexture3D(W,0),et=I.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Ce.setTexture2DArray(W,0),et=I.TEXTURE_2D_ARRAY):(Ce.setTexture2D(W,0),et=I.TEXTURE_2D),se.activeTexture(I.TEXTURE0),se.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,W.flipY),se.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),se.pixelStorei(I.UNPACK_ALIGNMENT,W.unpackAlignment);let Gn=se.getParameter(I.UNPACK_ROW_LENGTH),Ft=se.getParameter(I.UNPACK_IMAGE_HEIGHT),rr=se.getParameter(I.UNPACK_SKIP_PIXELS),Dn=se.getParameter(I.UNPACK_SKIP_ROWS),sl=se.getParameter(I.UNPACK_SKIP_IMAGES);se.pixelStorei(I.UNPACK_ROW_LENGTH,Wt.width),se.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Wt.height),se.pixelStorei(I.UNPACK_SKIP_PIXELS,nt),se.pixelStorei(I.UNPACK_SKIP_ROWS,mt),se.pixelStorei(I.UNPACK_SKIP_IMAGES,wt);let Ls=w.isDataArrayTexture||w.isData3DTexture,ar=W.isDataArrayTexture||W.isData3DTexture;if(w.isDepthTexture){let Dt=Fe.get(w),Rn=Fe.get(W),Ti=Fe.get(Dt.__renderTarget),Kt=Fe.get(Rn.__renderTarget);se.bindFramebuffer(I.READ_FRAMEBUFFER,Ti.__webglFramebuffer),se.bindFramebuffer(I.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let En=0;En<Xe;En++)Ls&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Fe.get(w).__webglTexture,le,wt+En),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Fe.get(W).__webglTexture,ze,rn+En)),I.blitFramebuffer(nt,mt,nt+$e,mt+ke,Qe,At,Qe+$e,At+ke,I.DEPTH_BUFFER_BIT,I.NEAREST);se.bindFramebuffer(I.READ_FRAMEBUFFER,null),se.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(le!==0||w.isRenderTargetTexture||Fe.has(w)){let Dt=Fe.get(w),Rn=Fe.get(W);se.bindFramebuffer(I.READ_FRAMEBUFFER,A),se.bindFramebuffer(I.DRAW_FRAMEBUFFER,j);for(let Ti=0;Ti<Xe;Ti++)Ls?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Dt.__webglTexture,le,wt+Ti):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Dt.__webglTexture,le),ar?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Rn.__webglTexture,ze,rn+Ti):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Rn.__webglTexture,ze),le!==0?I.blitFramebuffer(nt,mt,nt+$e,mt+ke,Qe,At,Qe+$e,At+ke,I.COLOR_BUFFER_BIT,I.NEAREST):ar?I.copyTexSubImage3D(et,ze,Qe,At,rn+Ti,nt,mt,$e,ke):I.copyTexSubImage2D(et,ze,Qe,At,nt,mt,$e,ke);se.bindFramebuffer(I.READ_FRAMEBUFFER,null),se.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ar?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(et,ze,Qe,At,rn,$e,ke,Xe,Gt,Ln,Wt.data):W.isCompressedArrayTexture?I.compressedTexSubImage3D(et,ze,Qe,At,rn,$e,ke,Xe,Gt,Wt.data):I.texSubImage3D(et,ze,Qe,At,rn,$e,ke,Xe,Gt,Ln,Wt):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ze,Qe,At,$e,ke,Gt,Ln,Wt.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ze,Qe,At,Wt.width,Wt.height,Gt,Wt.data):I.texSubImage2D(I.TEXTURE_2D,ze,Qe,At,$e,ke,Gt,Ln,Wt);se.pixelStorei(I.UNPACK_ROW_LENGTH,Gn),se.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ft),se.pixelStorei(I.UNPACK_SKIP_PIXELS,rr),se.pixelStorei(I.UNPACK_SKIP_ROWS,Dn),se.pixelStorei(I.UNPACK_SKIP_IMAGES,sl),ze===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&I.generateMipmap(et),se.unbindTexture()},this.initRenderTarget=function(w){Fe.get(w).__webglFramebuffer===void 0&&Ce.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ce.setTextureCube(w,0):w.isData3DTexture?Ce.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ce.setTexture2DArray(w,0):Ce.setTexture2D(w,0),se.unbindTexture()},this.resetState=function(){k=0,J=0,be=null,se.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var lu=class extends br{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new qe;e.deleteAttribute("uv");let t=new tt({side:on}),n=new tt,s=new xs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ue(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new pn(e,n,6),o=new Vt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new Ue(e,ka(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Ue(e,ka(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new Ue(e,ka(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new Ue(e,ka(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let h=new Ue(e,ka(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let d=new Ue(e,ka(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ka(i){return new nc({color:0,emissive:16777215,emissiveIntensity:i})}var Ic=new C;function _i(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Ic.copy(e),Ic[n]=0,Ic.normalize();let l=.5*a/(a+o),u=1-Ic.angleTo(i)/c;return Math.sign(Ic[t])===1?u*l:o/(a+o)+l+l*(1-u)}var li=class i extends qe{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new C,l=new C,u=new C(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,h=this.attributes.normal.array,d=this.attributes.uv.array,p=f.length/6,x=new C,m=.5/a;for(let g=0,b=0;g<f.length;g+=3,b+=2)switch(c.fromArray(f,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[g+0]=u.x*Math.sign(c.x)+l.x*r,f[g+1]=u.y*Math.sign(c.y)+l.y*r,f[g+2]=u.z*Math.sign(c.z)+l.z*r,h[g+0]=l.x,h[g+1]=l.y,h[g+2]=l.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[b+0]=_i(x,l,"z","y",r,n),d[b+1]=1-_i(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),d[b+0]=1-_i(x,l,"z","y",r,n),d[b+1]=1-_i(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),d[b+0]=1-_i(x,l,"x","z",r,e),d[b+1]=_i(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[b+0]=1-_i(x,l,"x","z",r,e),d[b+1]=1-_i(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[b+0]=1-_i(x,l,"x","y",r,e),d[b+1]=1-_i(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),d[b+0]=_i(x,l,"x","y",r,e),d[b+1]=1-_i(x,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Ks=(i,e,t)=>Math.max(e,Math.min(t,i)),x0=(i,e,t,n,s)=>{let r=s*s,a=r*s;return .5*(2*e+(-i+t)*s+(2*i-5*e+4*t-n)*r+(-i+3*e-3*t+n)*a)},hu=i=>(i=Ks(i,0,1),i*i*(3-2*i)),Ad=(i,e)=>i+Math.round((e-i)/(Math.PI*2))*Math.PI*2;function Lr(i,e){if(e<.5)return i.slice();let t=Math.ceil(e*3),n=[];for(let a=-t;a<=t;a++)n.push(Math.exp(-(a*a)/(2*e*e)));let s=i.length,r=new Array(s);for(let a=0;a<s;a++){let o=0,c=0;for(let l=-t;l<=t;l++){let u=Ks(a+l,0,s-1);o+=i[u]*n[l+t],c+=n[l+t]}r[a]=o/c}return r}function v0(i,e,t={}){let n=t.step||.04,s=[];for(let d=0;d<i.length-1;d++){let p=i[Math.max(0,d-1)],x=i[d],m=i[d+1],g=i[Math.min(i.length-1,d+2)],b=Math.max(2,Math.ceil(Math.hypot(m[0]-x[0],m[1]-x[1])/(n/3)));for(let _=0;_<b;_++)s.push([x0(p[0],x[0],m[0],g[0],_/b),x0(p[1],x[1],m[1],g[1],_/b)])}s.push(i[i.length-1]);let r=[s[0]],a=0;for(let d=1;d<s.length;d++){let p=s[d-1],x=s[d],m=Math.hypot(x[0]-p[0],x[1]-p[1]),g=n-a;for(;g<=m;)r.push([p[0]+(x[0]-p[0])*g/m,p[1]+(x[1]-p[1])*g/m]),g+=n;a=m-(g-n)}r.push(i[i.length-1]);let o=(t.smooth||.9)/n,c=Lr(r.map(d=>d[0]),o),l=Lr(r.map(d=>d[1]),o);r=c.map((d,p)=>[d,l[p]]);let u=r.length,f=[0];for(let d=1;d<u;d++)f.push(f[d-1]+Math.hypot(r[d][0]-r[d-1][0],r[d][1]-r[d-1][1]));let h=[0];for(let d=1;d<u;d++){let p=0;for(let x of e){let m=Math.hypot(r[d][0]-x[0],r[d][1]-x[1]);p=Math.max(p,Math.exp(-(m*m)/(t.near||.6)))}h.push(h[d-1]+(f[d]-f[d-1])*(1+(t.slow||.9)*p))}return{pts:r,cost:h,N:u,len:f[u-1]}}function _0(i,e,t={}){let s=[],r=[],a=[],o=g=>{let b=0,_=i.N-1;for(;_-b>1;){let S=b+_>>1;i.cost[S]<g?b=S:_=S}let y=i.cost[_]>i.cost[b]?Ks((g-i.cost[b])/(i.cost[_]-i.cost[b]),0,1):0;return[b+y,i.pts[b][0]+(i.pts[_][0]-i.pts[b][0])*y,i.pts[b][1]+(i.pts[_][1]-i.pts[b][1])*y]},c=Math.round((t.look||1.1)/(i.len/(i.N-1)||.04));for(let g=0;g<=600;g++){let b=g/600,_=b+(hu(b)-b)*(t.ease==null?.7:t.ease),[y,S,M]=o(_*i.cost[i.N-1]);s.push(S),r.push(M);let v=i.pts[Ks(Math.round(y)-c,0,i.N-1)],E=i.pts[Ks(Math.round(y)+c,0,i.N-1)];a.push([E[0]-v[0],E[1]-v[1]])}let l=600/e,u=Lr(a.map(g=>g[0]),(t.turn||.9)*l),f=Lr(a.map(g=>g[1]),(t.turn||.9)*l),h=[],d=null;for(let g=0;g<=600;g++){let b=Math.atan2(-u[g],-f[g])+(t.side==null?.35:t.side);d!=null&&(b=Ad(b,d)),h.push(b),d=b}let p=h.slice(),x=(t.maxTurn||70)*Math.PI/180/l;for(let g=0;g<2;g++){for(let b=1;b<=600;b++)h[b]=h[b-1]+Ks(h[b]-h[b-1],-x,x);for(let b=599;b>=0;b--)h[b]=h[b+1]+Ks(h[b]-h[b+1],-x,x)}let m=Lr(h,.35*l);return{tx:Lr(s,.12*l),tz:Lr(r,.12*l),az:m,az0:p,M:600}}function y0(i,e){let t=Ks(e,0,1)*i.M,n=Math.min(i.M-1,Math.floor(t)),s=t-n,r=a=>a[n]+(a[n+1]-a[n])*s;return{tx:r(i.tx),tz:r(i.tz),az:r(i.az)}}var za={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var hi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},tS=new vs(-1,1,1,-1,0,1),Rd=class extends gt{constructor(){super(),this.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Je([0,2,0,0,2,0],2))}},nS=new Rd,Js=class{constructor(e){this._mesh=new Ue(nS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,tS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Zs=class extends hi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof qt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Es.clone(e.uniforms),this.material=new qt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Js(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Lc=class extends hi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},uu=class extends hi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var fu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ee);this._width=n.width,this._height=n.height,t=new sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:gn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Zs(za),this.copyPass.material.blending=ys,this.timer=new lc}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Lc!==void 0&&(a instanceof Lc?n=!0:a instanceof uu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var du=class extends hi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ye}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var M0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ye(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ga=class i extends hi{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ee(e.x,e.y):new Ee(256,256),this.clearColor=new Ye(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new sn(r,a,{type:gn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new sn(r,a,{type:gn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let h=new sn(r,a,{type:gn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}let o=M0;this.highPassUniforms=Es.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new qt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ee(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Es.clone(za.uniforms),this.blendMaterial=new qt({uniforms:this.copyUniforms,vertexShader:za.vertexShader,fragmentShader:za.fragmentShader,premultipliedAlpha:!0,blending:Pn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ye,this._oldClearAlpha=1,this._basic=new tn,this._fsQuad=new Js(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ee(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],c=a+1<e?t[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new qt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ee(.5,.5)},direction:{value:new Ee(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};Ga.BlurDirectionX=new Ee(1,0);Ga.BlurDirectionY=new Ee(0,1);var Dc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var pu=class extends hi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Es.clone(Dc.uniforms),this.material=new Ra({name:Dc.name,uniforms:this.uniforms,vertexShader:Dc.vertexShader,fragmentShader:Dc.fragmentShader}),this._fsQuad=new Js(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},xt.getTransfer(this._outputColorSpace)===Nt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===dc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===pc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===mc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===gc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ar?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===bc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function Cd(i,e){if(e===nd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ua||e===Tc){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ua)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function S0(i){let e=new Map,t=new Map,n=i.clone();return E0(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function E0(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)E0(i.children[n],e.children[n],t)}var mu=class extends Vi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ud(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new gu(t,Mt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new gu(t,Mt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Jd(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=_s.extractUrlBase(e);a=_s.resolveURL(l,this.path)}else a=_s.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ca(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===C0){try{a[Mt.KHR_BINARY_GLTF]=new Zd(e)}catch(f){s&&s(f);return}r=JSON.parse(a[Mt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new sp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let f=this.pluginCallbacks[u](l);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[f.name]=f,a[f.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let f=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(f){case Mt.KHR_MATERIALS_UNLIT:a[f]=new Nd;break;case Mt.KHR_DRACO_MESH_COMPRESSION:a[f]=new $d(r,this.dracoLoader);break;case Mt.KHR_TEXTURE_TRANSFORM:a[f]=new Qd;break;case Mt.KHR_MESH_QUANTIZATION:a[f]=new ep;break;default:h.indexOf(f)>=0&&o[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function iS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function $t(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var Mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Dd=class{constructor(e){this.parser=e,this.name=Mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Ye(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Wn);let f=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Xs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new xs(u),l.distance=f;break;case"spot":l=new oc(u),l.distance=f,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Yi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Nd=class{constructor(){this.name=Mt.KHR_MATERIALS_UNLIT}getMaterialType(){return tn}extendParams(e,t,n){let s=[];e.color=new Ye(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Wn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Xt))}return Promise.all(s)}},Fd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Ud=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Bt:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ee(r,r)}return Promise.all(s)}},Od=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Bt:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Bd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Bt:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Hd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Bt:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},kd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SHEEN}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Bt:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ye(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Wn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Xt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},zd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Bt:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Gd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_VOLUME}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Bt:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ye().setRGB(r[0],r[1],r[2],Wn),Promise.all(s)}},Vd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IOR}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Bt:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Wd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Bt:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ye().setRGB(r[0],r[1],r[2],Wn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Xt)),Promise.all(s)}},qd=class{constructor(e){this.parser=e,this.name=Mt.EXT_MATERIALS_BUMP}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Bt:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Xd=class{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return $t(this.parser,e,this.name)!==null?Bt:null}extendMaterialParams(e,t){let n=$t(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},jd=class{constructor(e){this.parser=e,this.name=Mt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Yd=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Kd=class{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},gu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,f=s.byteStride,h=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,f,h,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(u*f);return a.decodeGltfBuffer(new Uint8Array(d),u,f,h,s.mode,s.filter),d})})}else return null}},Jd=class{constructor(e){this.name=Mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==yi.TRIANGLES&&l.mode!==yi.TRIANGLE_STRIP&&l.mode!==yi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),f=u.isGroup?u.children:[u],h=l[0].count,d=[];for(let p of f){let x=new ot,m=new C,g=new Ot,b=new C(1,1,1),_=new pn(p.geometry,p.material,h);for(let S=0;S<h;S++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,S),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,S),c.SCALE&&b.fromBufferAttribute(c.SCALE,S),_.setMatrixAt(S,x.compose(m,g,b));let y=null;for(let S in c)if(S==="_COLOR_0"){let M=c[S];_.instanceColor=new hs(M.array,M.itemSize,M.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(y===null){let v=_.geometry;y=new gt,y.name=v.name;for(let E in v.attributes)y.setAttribute(E,v.attributes[E]);for(let E in v.morphAttributes)y.morphAttributes[E]=v.morphAttributes[E];v.index!==null&&y.setIndex(v.index),y.morphTargetsRelative=v.morphTargetsRelative;for(let E of v.groups)y.addGroup(E.start,E.count,E.materialIndex);v.boundingBox!==null&&(y.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(y.boundingSphere=v.boundingSphere.clone()),y.drawRange.start=v.drawRange.start,y.drawRange.count=v.drawRange.count,y.userData=Object.assign({},v.userData),_.geometry=y}let M=c[S];y.setAttribute(S,new hs(M.array,M.itemSize,M.normalized))}Vt.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),d.push(_)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},C0="glTF",Nc=12,T0={JSON:1313821514,BIN:5130562},Zd=class{constructor(e){this.name=Mt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Nc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==C0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Nc,r=new DataView(e,Nc),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===T0.JSON){let l=new Uint8Array(e,Nc+a,o);this.content=n.decode(l)}else if(c===T0.BIN){let l=Nc+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},$d=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let f=np[u]||u.toLowerCase();o[f]=a[u]}for(let u in e.attributes){let f=np[u]||u.toLowerCase();if(a[u]!==void 0){let h=n.accessors[e.attributes[u]],d=Va[h.componentType];l[f]=d.name,c[f]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(f,h){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let x=d.attributes[p],m=c[p];m!==void 0&&(x.normalized=m)}f(d)},o,l,Wn,h)})})}},Qd=class{constructor(){this.name=Mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ep=class{constructor(){this.name=Mt.KHR_MESH_QUANTIZATION}},bu=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,f=(n-t)/u,h=f*f,d=h*f,p=e*l,x=p-l,m=-2*d+3*h,g=d-h,b=1-m,_=g-h+f;for(let y=0;y!==o;y++){let S=a[x+y+o],M=a[x+y+c]*u,v=a[p+y+o],E=a[p+y]*u;r[y]=b*S+_*M+m*v+g*E}return r}},sS=new Ot,tp=class extends bu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return sS.fromArray(r).normalize().toArray(r),r}},yi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Va={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},w0={9728:nn,9729:fn,9984:bh,9985:Na,9986:Cr,9987:xi},A0={33071:mi,33648:da,10497:Ci},Pd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},np={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},$s={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},rS={CUBICSPLINE:void 0,LINEAR:mr,STEP:pr},Id={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function aS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new tt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:oi})),i.DefaultMaterial}function Dr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Yi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function oS(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let f=e[l];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let f=e[l];if(n){let h=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;a.push(h)}if(s){let h=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;o.push(h)}if(r){let h=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;c.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],f=l[1],h=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=f),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function cS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function lS(i){let e,t=i.extensions&&i.extensions[Mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ld(t.attributes):e=i.indices+":"+Ld(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ld(i.targets[n]);return e}function Ld(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ip(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var uS=new ot,sp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new iS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Sr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new cc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ca(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Dr(r,o,s),Yi(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Mt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(_s.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Pd[s.type],o=Va[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Pt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Pd[s.type],l=Va[s.componentType],u=l.BYTES_PER_ELEMENT,f=u*c,h=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,m;if(d&&d!==f){let g=Math.floor(h/d),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,_=t.cache.get(b);_||(x=new l(o,g*d,s.count*d/u),_=new xr(x,d/u),t.cache.add(b,_)),m=new Hs(_,c,h%d/u,p)}else o===null?x=new l(s.count*c):x=new l(o,h,s.count*c),m=new Pt(x,c,p);if(s.sparse!==void 0){let g=Pd.SCALAR,b=Va[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,S=new b(a[1],_,s.sparse.count*g),M=new l(a[2],y,s.sparse.count*c);o!==null&&(m=new Pt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,E=S.length;v<E;v++){let L=S[v];if(m.setX(L,M[v*c]),c>=2&&m.setY(L,M[v*c+1]),c>=3&&m.setZ(L,M[v*c+2]),c>=4&&m.setW(L,M[v*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let h=(r.samplers||{})[a.sampler]||{};return u.magFilter=w0[h.magFilter]||fn,u.minFilter=w0[h.minFilter]||xi,u.wrapS=A0[h.wrapS]||Ci,u.wrapT=A0[h.wrapT]||Ci,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==nn&&u.minFilter!==fn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(h){return new Promise(function(d,p){t.parse(h,d,p)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(h){return new Promise(function(d,p){let x=d;t.isImageBitmapLoader===!0&&(x=function(m){let g=new dn(m);g.needsUpdate=!0,d(g)}),t.load(_s.resolveURL(h,r.path),x,void 0,p)})})}let f=u.then(function(h){return l===!0&&o.revokeObjectURL(c),Yi(h,a),h.userData.mimeType=a.mimeType||hS(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=f,f}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Mt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[Mt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[Mt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Sa,Un.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ma,Un.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return tt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[Mt.KHR_MATERIALS_UNLIT]){let f=s[Mt.KHR_MATERIALS_UNLIT];a=f.getMaterialType(),l.push(f.extendParams(o,r,t))}else{let f=r.pbrMetallicRoughness||{};if(o.color=new Ye(1,1,1),o.opacity=1,Array.isArray(f.baseColorFactor)){let h=f.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],Wn),o.opacity=h[3]}f.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",f.baseColorTexture,Xt)),o.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,o.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",f.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",f.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Zt);let u=r.alphaMode||Id.OPAQUE;if(u===Id.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Id.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==tn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ee(1,1),r.normalTexture.scale!==void 0)){let f=r.normalTexture.scale;o.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&a!==tn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==tn){let f=r.emissiveFactor;o.emissive=new Ye().setRGB(f[0],f[1],f[2],Wn)}return r.emissiveTexture!==void 0&&a!==tn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Xt)),Promise.all(l).then(function(){let f=new a(o);return r.name&&(f.name=r.name),Yi(f,r),t.associations.set(f,{materials:e}),r.extensions&&Dr(s,f,r),f})}createUniqueName(e){let t=zt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return R0(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=lS(l),f=s[u];if(f)a.push(f.promise);else{let h;l.extensions&&l.extensions[Mt.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=R0(new gt,l,t),l.mode===yi.TRIANGLE_STRIP?h=h.then(d=>Cd(d,Tc)):l.mode===yi.TRIANGLE_FAN&&(h=h.then(d=>Cd(d,Ua))),s[u]={primitive:l,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?aS(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],f=[];for(let d=0,p=u.length;d<p;d++){let x=u[d],m=a[d],g,b=l[d];if(m.mode===yi.TRIANGLES||m.mode===yi.TRIANGLE_STRIP||m.mode===yi.TRIANGLE_FAN||m.mode===void 0){let _=r.isSkinnedMesh===!0,y=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");_&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=_&&y?new Ho(x,b):new Ue(x,b),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===yi.LINES)g=new zo(x,b);else if(m.mode===yi.LINE_STRIP)g=new vr(x,b);else if(m.mode===yi.LINE_LOOP)g=new Go(x,b);else if(m.mode===yi.POINTS)g=new Gs(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&cS(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Yi(g,r),m.extensions&&Dr(s,g,m),t.assignFinalMaterial(g),f.push(g)}for(let d=0,p=f.length;d<p;d++)t.associations.set(f[d],{meshes:e,primitives:d});if(f.length===1)return r.extensions&&Dr(s,f[0],r),f[0];let h=new vt;r.extensions&&Dr(s,h,r),t.associations.set(h,{meshes:e});for(let d=0,p=f.length;d<p;d++)h.add(f[d]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new un(qi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new vs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Yi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let f=a[l];if(f){o.push(f);let h=new ot;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ko(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let f=0,h=s.channels.length;f<h;f++){let d=s.channels[f],p=s.samplers[d.sampler],x=d.target,m=x.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,b=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",b)),l.push(p),u.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(f){let h=f[0],d=f[1],p=f[2],x=f[3],m=f[4],g=[];for(let _=0,y=h.length;_<y;_++){let S=h[_],M=d[_],v=p[_],E=x[_],L=m[_];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let P=n._createAnimationTracks(S,M,v,E,L);if(P)for(let U=0;U<P.length;U++)g.push(P[U])}let b=new bs(r,void 0,g);return Yi(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],f=l[1],h=l[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,uS)});for(let d=0,p=f.length;d<p;d++)u.add(f[d]);if(u.userData.pivot!==void 0&&f.length>0){let d=u.userData.pivot,p=f[0];u.pivot=new C().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new _a:l.length>1?u=new vt:l.length===1?u=l[0]:u=new Vt,u!==l[0])for(let f=0,h=l.length;f<h;f++)u.add(l[f]);if(r.name&&(u.userData.name=r.name,u.name=a),Yi(u,r),r.extensions&&Dr(n,u,r),r.matrix!==void 0){let f=new ot;f.fromArray(r.matrix),u.applyMatrix4(f)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let f=s.associations.get(u);s.associations.set(u,{...f})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new vt;n.name&&(r.name=s.createUniqueName(n.name)),Yi(r,n),n.extensions&&Dr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,f=c.length;u<f;u++){let h=c[u];h.parent!==null?r.add(S0(h)):r.add(h)}let l=u=>{let f=new Map;for(let[h,d]of s.associations)(h instanceof Un||h instanceof dn)&&f.set(h,d);return u.traverse(h=>{let d=s.associations.get(h);d!=null&&f.set(h,d)}),f};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}$s[r.path]===$s.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch($s[r.path]){case $s.weights:u=ps;break;case $s.rotation:u=ms;break;case $s.translation:case $s.scale:u=qs;break;default:n.itemSize===1?u=ps:u=qs;break}let f=s.interpolation!==void 0?rS[s.interpolation]:mr,h=this._getArrayFromAccessor(n);for(let d=0,p=c.length;d<p;d++){let x=new u(c[d]+"."+$s[r.path],t.array,h,f);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ip(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ms?tp:bu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function fS(i,e,t){let n=e.attributes,s=new qn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),o.normalized){let u=ip(Va[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new C,c=new C;for(let l=0,u=r.length;l<u;l++){let f=r[l];if(f.POSITION!==void 0){let h=t.json.accessors[f.POSITION],d=h.min,p=h.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),h.normalized){let x=ip(Va[h.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Jn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function R0(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=np[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return xt.workingColorSpace!==Wn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${xt.workingColorSpace}" not supported.`),Yi(i,e),fS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?oS(i,e.targets,t):i})}var P0=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var b=new Uint8Array(g.length),_=0;_<g.length;++_){var y=g.charCodeAt(_);b[_]=y>96?y-97:y>64?y-39:y+4}for(var S=0,_=0;_<g.length;++_)b[S++]=b[_]<60?n[b[_]]:(b[_]-60)*64+b[++_];return b.buffer.slice(0,S)}function c(g,b,_,y,S,M,v){var E=g.exports.sbrk,L=y+3&-4,P=E(L*S),U=E(M.length),V=new Uint8Array(g.exports.memory.buffer);V.set(M,U);var te=b(P,y,S,U,M.length);if(te==0&&v&&v(P,L,S),_.set(V.subarray(P,P+y*S)),E(P-E(0)),te!=0)throw new Error("Malformed buffer data: "+te)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],h=0;function d(g){var b={object:new Worker(g),pending:0,requests:{}};return b.object.onmessage=function(_){var y=_.data;b.pending-=y.count,b.requests[y.id][y.action](y.value),delete b.requests[y.id]},b}function p(g){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),_=new Blob([b],{type:"text/javascript"}),y=URL.createObjectURL(_),S=f.length;S<g;++S)f[S]=d(y);for(var S=g;S<f.length;++S)f[S].object.postMessage({});f.length=g,URL.revokeObjectURL(y)}function x(g,b,_,y,S){for(var M=f[0],v=1;v<f.length;++v)f[v].pending<M.pending&&(M=f[v]);return new Promise(function(E,L){var P=new Uint8Array(_),U=++h;M.pending+=g,M.requests[U]={resolve:E,reject:L},M.object.postMessage({id:U,count:g,size:b,source:P,mode:y,filter:S},[P.buffer])})}function m(g){var b=g.data;self.ready.then(function(_){if(!b.id)return self.close();try{var y=new Uint8Array(b.count*b.size);c(_,_.exports[b.mode],y,b.count,b.size,b.source,_.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:y},[y.buffer])}catch(S){self.postMessage({id:b.id,count:b.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(g){p(g)},decodeVertexBuffer:function(g,b,_,y,S){c(r,r.exports.meshopt_decodeVertexBuffer,g,b,_,y,r.exports[l[S]])},decodeIndexBuffer:function(g,b,_,y){c(r,r.exports.meshopt_decodeIndexBuffer,g,b,_,y)},decodeIndexSequence:function(g,b,_,y){c(r,r.exports.meshopt_decodeIndexSequence,g,b,_,y)},decodeGltfBuffer:function(g,b,_,y,S,M){c(r,r.exports[u[S]],g,b,_,y,r.exports[l[M]])},decodeGltfBufferAsync:function(g,b,_,y,S){return f.length>0?x(g,b,_,u[y],l[S]):a.then(function(){var M=new Uint8Array(g*b);return c(r,r.exports[u[y]],M,g,b,_,r.exports[l[S]]),M})}}})();var Ve=window.B3=window.B3||{};Ve.ok=!1;var Ei=1/42.5,zn=10,eo=.1,Lt=eo,nb=.042,vp=.007,ib=nb+2*vp,Ut=zn/1e3,_p=297*Ei,Ur=210*Ei,Vc=.055,I0=63*Ei,yp=88*Ei,Eu=.012,L0=18.5*Ei,Ka=3.3*Ei,Or=8.5*Ei,nr=["Reda","Lucas V.","Quentin","Nathan"],dS=i=>String(i).normalize("NFD").replace(/[^A-Za-z0-9]/g,"").toLowerCase(),Iu={relance:"O1",excuse:"O2",de8:"O3",coupbas:"O4",truque:"O5",platre:"O6",piston:"O7"},D0=["platre","piston"],Lu={M2:"MI28",Bexor:"MI35",Quad:"MI47"},sb={client:"T1",intello:"T2",coursier:"T3",pilier:"T4",crapule:"T5",trouillard:"T6",radin:"T7",cancre:"T8"},pS=[37,60,61,59],mS=["client","intello","coursier","pilier","crapule","trouillard","radin","cancre"],N0={60:9.5,61:50.5,62:40.6,63:40.3},Rt,Ke,lt,kn,Qs,Qt,It,Fp,Ct,ju=1,In=null,to=null,kr=null,Cs=[],Mi={f:.5,band:.2,goalF:.5,goalBand:.2},no,Hn,Tu,Ni,rb=null,rp=new Map,gS=new Sr,Wc=matchMedia("(pointer: coarse)").matches,zc=navigator.deviceMemory&&navigator.deviceMemory<4||navigator.hardwareConcurrency&&navigator.hardwareConcurrency<4,Qc=matchMedia("(prefers-reduced-motion: reduce)").matches,An=zc?0:Wc?1:2,er=location.search,yn={post:An>=1&&!/nopost/.test(er),ambient:An>=1&&!Qc,shadow:[1024,1536,2048][An],idleFps:An===0?30:60,msaa:An===2?4:2,dust:An===2},ir={value:0},fi={value:0},ab={value:1},ln=(i,e,t)=>Math.max(e,Math.min(t,i)),cn=(i,e,t)=>i+(e-i)*t,Gr=i=>1-Math.pow(1-i,3),el=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Vr=i=>1+(1.9+1)*Math.pow(i-1,3)+1.9*Math.pow(i-1,2),Du=(i,e,t)=>{let n=ln((t-i)/(e-i),0,1);return n*n*(3-2*n)},_n=null,Xa=0;function Zi(i,e){if(!_n)return 0;let t=Xa-1,n=Math.min(t,Math.max(0,i/1e3*t)),s=Math.min(t,Math.max(0,e/1e3*t)),r=Math.min(t-1,Math.floor(n)),a=Math.min(t-1,Math.floor(s)),o=n-r,c=s-a,l=_n[a*Xa+r],u=_n[a*Xa+r+1],f=_n[(a+1)*Xa+r],h=_n[(a+1)*Xa+r+1];return(l*(1-o)+u*o)*(1-c)+(f*(1-o)+h*o)*c}var Ui=(i,e)=>Zi(i/Ut+500,e/Ut+500),As=i=>Lt+Ui(i.x,i.z),Yt=(i,e,t=0)=>new C((i-500)*Ut,t+Zi(i,e),(e-500)*Ut),ft=(i,e)=>{let t=Math.sin(i*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)};function Mp(i){if(rp.has(i))return rp.get(i);let e=new Promise(t=>gS.load(i,n=>{n.colorSpace=Xt,n.anisotropy=Math.min(8,ju),t(n)},void 0,()=>t(null)));return rp.set(i,e),e}function oo(i,{Kind:e=tt,wait:t="#e9dcbf",hide:n=!1,...s}={}){let r=new e({color:t,...s});return n&&(r.visible=!1),Mp(i).then(a=>{a&&(r.map=a,r.color.set("#ffffff"),r.visible=!0,r.needsUpdate=!0,ht())}),r}var ob=i=>`img/cards/${i}.webp`,hn=()=>{try{let i=Qt&&Qt.fac?Qt.fac():1;return isFinite(i)?i:1}catch{return 1}},Et=i=>new Ye(i);function Kn(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new _r(n);return s.colorSpace=Xt,s.anisotropy=4,s}var F0=null,lo=()=>F0||(F0=Kn(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.35,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,128,128)})),en=new Set,Sp=!1,ja=0,Fc=[],bS=2,Nu=!1,Wa=0,Ep=0,Tp=0,U0=0,Kc=!0,O0=0,Br=1,ap=0,Fu=[],qc=0,xu=0,wp=0,wu=0;function ht(){!Sp&&Rt&&!Nu&&(Sp=!0,requestAnimationFrame(xS))}function xS(i){if(Sp=!1,Nu){ja=0;return}let e=ja?i-ja:1e3/60,t=Math.min(.05,e/1e3);ja=i,e>3&&e<60&&(Fu.push(e),Fu.length>=90&&_S());let n=!1,s=en.size>0;for(let a of[...en])a(t)?n=!0:en.delete(a);if(Ap(t)&&(n=!0),TE(t),St.update(t)&&(n=!0),io.length&&(n=!0),!n&&qc){let a=qc;qc=0,MS(a)}if(ap=n?0:(ap+1)%Br,!(i<Tp&&(U0=(U0+1)%2)===1)&&(n||!yn.ambient||ap===0)){let a=Wa?Math.min(.08,(i-Wa)/1e3):t;!n&&Wa&&i-Wa<200&&(wp+=i-Wa,wu++),Ep+=yn.ambient?a:t,Ab(Ep),Rt.shadowMap.enabled&&(Rt.shadowMap.needsUpdate=Kc||s||n&&en.size>0||O0%4===0),Kc=!1,O0++,cb(),Wa=i,n&&yS(t)}sE(),Au&&vS(i,e),n||yn.ambient?ht():ja=0}var Au=/fps/.test(er)?Object.assign(document.createElement("div"),{style:"position:fixed;left:6px;bottom:6px;z-index:99;font:700 12px/1.3 monospace;color:#fff;background:#000a;padding:4px 7px;border-radius:6px;pointer-events:none;white-space:pre"}):null,op=0,Uc=0,vu=0;function vS(i,e){Au.isConnected||document.body.appendChild(Au),op++,vu=Math.max(vu,e),Uc||(Uc=i),i-Uc>=1e3&&(Au.textContent=`${Math.round(op*1e3/(i-Uc))} img/s \xB7 pire ${Math.round(vu)} ms
pixels \xD7${Rt.getPixelRatio()} \xB7 repos 1/${Br}`,op=0,Uc=i,vu=0)}function _S(){let i=Fu.slice().sort((s,r)=>s-r),e=i[Math.floor(i.length*.2)];Fu=[];let t=Math.max(1,Math.round(1e3/yn.idleFps/e)),n=wu>30&&wp/wu>e*t*1.35;Br=Math.min(3,n?Math.max(t+1,Br):Math.max(t,Br===t+1?Br:t)),wp=0,wu=0}function cb(){In?In.render():Rt.render(Ke,lt)}function yS(i){if(Fc.push(i),Fc.length<90)return;let e=Fc.reduce((t,n)=>t+n,0)/Fc.length;if(Fc=[],xu=e>1/42?xu+1:0,xu>=2){xu=0;let t=Rt.getPixelRatio();t>1.01?qc=Math.max(1,+(t-.2).toFixed(2)):Cs.length&&Cs[0].enabled&&Cs.forEach(n=>{n.enabled=!1})}}function MS(i){Rt.setPixelRatio(i),In&&In.setPixelRatio(i),Pu()}function ti(i,e,t){return new Promise(n=>{if(i<=0){e(1),t&&t(),n(),ht();return}let s=0;en.add(r=>(s=Math.min(1,s+r/i),e(s),s>=1?(t&&t(),n(),!1):!0)),ht()})}var Yn=(i,e)=>setTimeout(e,i*1e3),ut={tx:0,tz:.4,dist:16,pol:.62,az:0},at={...ut},Oi=null,ei=0,Mn="overview",Ps=5.5,Xc=0;function ho(i){let e=qi.degToRad(lt.fov),t=2*Math.atan(Math.tan(e/2)*lt.aspect);return i/Math.sin(Math.min(e,t)/2)}function tl(){let i=Math.PI*2;return Math.round(ut.az/i)*i}function Yu(){let i=lt.aspect<.9;Object.assign(at,{tx:0,tz:i?1.35:1.45,pol:i?.52:.6,az:tl(),dist:ho(i?6.6:7.05)})}function uo(i){let e=Ju(i),t=lt.aspect<.9;Object.assign(at,{tx:e.x,tz:e.z+(t?.55:.35),pol:t?.62:.74,az:tl(),dist:ho(t?2.05:3.1)})}function tr(i){hn()>0&&!Qc&&(Xc=Math.max(Xc,i),ht())}var Ku=0,Uu=!1;function Ap(i){let e=1-Math.exp(-i*Ps),t=!1;for(let o of["tx","tz","dist","pol","az"]){let c=at[o]-ut[o];Math.abs(c)>(o==="dist"?.002:4e-4)?(ut[o]+=c*e,t=!0):ut[o]=at[o]}let n=Math.sin(ut.pol)*ut.dist,s=(_n?Ui(ut.tx,ut.tz)*.8:0)+Ku;lt.position.set(ut.tx+n*Math.sin(ut.az),s+Math.cos(ut.pol)*ut.dist,ut.tz+n*Math.cos(ut.az));let r=Lt+(_n?Ui(lt.position.x,lt.position.z):0)+.05+.08*ln(1.6-ut.dist,0,1);lt.position.y<r&&(lt.position.y=r),lt.lookAt(ut.tx,s,ut.tz);let a=ut.dist<1.6?.03:.1;if(lt.near!==a&&(lt.near=a,lt.updateProjectionMatrix()),Xc>5e-4){let o=Xc*ut.dist*.012;lt.position.x+=(Math.random()-.5)*o,lt.position.y+=(Math.random()-.5)*o,lt.position.z+=(Math.random()-.5)*o,Xc*=Math.exp(-i*9),t=!0}return t}var SS=1,ES=30,cp=i=>1.12+.16*ln((3.4-i)/2.2,0,1);function TS(){let i=new Map,e=null,t=null,n=!1,s=()=>2*ut.dist*Math.tan(qi.degToRad(lt.fov)/2)/kn.clientHeight,r=()=>{ei=performance.now()+9e3,Mn="free",Ps=7,Is(!0)},a=(x,m)=>{let g=s(),b=Math.cos(at.az),_=Math.sin(at.az),y=-x*g,S=-m*g/Math.max(.45,Math.cos(at.pol));at.tx=ln(at.tx+y*b+S*_,-9,9),at.tz=ln(at.tz-y*_+S*b,-9,10)},o=new uc,c=new Ee,l=new si(new C(0,1,0),0),u=new C,f=(x,m)=>{let g=kn.getBoundingClientRect();return c.set((x-g.left)/g.width*2-1,-((m-g.top)/g.height)*2+1),lt.updateMatrixWorld(),o.setFromCamera(c,lt),l.constant=-(Lt+(_n?Ui(ut.tx,ut.tz):0)),o.ray.intersectPlane(l,u)?u:null},h=(x,m,g)=>{let b=at.dist,_=ln(b*x,SS,ES),y=_/b;at.dist=_;let S=m!=null&&f(m,g);S&&Math.hypot(S.x-at.tx,S.z-at.tz)<12&&(at.tx=ln(at.tx+(S.x-at.tx)*(1-y),-9,9),at.tz=ln(at.tz+(S.z-at.tz)*(1-y),-9,10)),at.pol=Math.min(at.pol,cp(at.dist))},d=()=>{if(n)return;n=!0;try{if(localStorage.getItem("maury-cam-hint"))return;localStorage.setItem("maury-cam-hint","1")}catch{return}let x=document.createElement("div");x.className="camhint",x.innerHTML=Wc?"<b>Pince</b> pour zoomer \xB7 <b>tourne 2 doigts</b> pour pivoter \xB7 <b>glisse 2 doigts</b> vers le haut pour incliner \xB7 <b>double-tape</b> pour zoomer ici":"<b>Molette</b> pour zoomer \xB7 <b>clic droit</b> (ou Maj) + glisser pour tourner et incliner \xB7 <b>double-clic</b> pour zoomer ici",document.body.appendChild(x),setTimeout(()=>x.classList.add("out"),6500),setTimeout(()=>x.remove(),7300)};kn.addEventListener("pointerdown",x=>{kn.setPointerCapture(x.pointerId),i.set(x.pointerId,{x:x.clientX,y:x.clientY,b:x.button}),i.size===1?e={x:x.clientX,y:x.clientY,t:x.timeStamp,multi:!1,moved:0}:e&&(e.multi=!0),r(),d()}),kn.addEventListener("pointermove",x=>{if(!i.has(x.pointerId))return;let m=i.get(x.pointerId),g=x.clientX-m.x,b=x.clientY-m.y;if(e&&i.size===1&&(e.moved=Math.max(e.moved,Math.hypot(x.clientX-e.x,x.clientY-e.y))),i.size===1)m.b===2||x.shiftKey?(at.az-=g*.006,at.pol=ln(at.pol-b*.004,.18,cp(at.dist))):a(g,b);else if(i.size===2){let[_,y]=[...i.values()],S={d:Math.hypot(_.x-y.x,_.y-y.y),ang:Math.atan2(y.y-_.y,y.x-_.x),my:(_.y+y.y)/2};m.x=x.clientX,m.y=x.clientY;let[M,v]=[...i.values()],E={d:Math.hypot(M.x-v.x,M.y-v.y),ang:Math.atan2(v.y-M.y,v.x-M.x),mx:(M.x+v.x)/2,my:(M.y+v.y)/2};S.d>10&&E.d>10&&h(S.d/E.d,E.mx,E.my);let L=E.ang-S.ang;L>Math.PI&&(L-=2*Math.PI),L<-Math.PI&&(L+=2*Math.PI),at.az-=L,at.pol=ln(at.pol-(E.my-S.my)*.003,.18,cp(at.dist)),r(),ht();return}m.x=x.clientX,m.y=x.clientY,r(),ht()});let p=x=>{if(!i.has(x.pointerId)||(i.delete(x.pointerId),i.size||!e))return;let m=x.timeStamp,g=e;if(e=null,x.type!=="pointerup"||g.multi||g.moved>12||m-g.t>320){t=null;return}t&&m-t.t<340&&Math.hypot(x.clientX-t.x,x.clientY-t.y)<45?(t=null,h(.45,x.clientX,x.clientY),r(),ht()):t={x:x.clientX,y:x.clientY,t:m}};kn.addEventListener("pointerup",p),kn.addEventListener("pointercancel",p),kn.addEventListener("wheel",x=>{x.preventDefault(),h(Math.exp(ln(x.deltaY,-120,120)*.0016),x.clientX,x.clientY),r(),ht()},{passive:!1}),kn.addEventListener("contextmenu",x=>x.preventDefault()),Ve._gest={zoomAt:h,groundAt:f}}function Is(i){let e=document.getElementById("recenter");e&&(e.hidden=!i)}var wS=`
uniform float uTime; uniform float uNight; uniform float uCloud; varying vec3 vWP;
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * vn(p); p = p * 2.03 + 17.1; a *= .5; } return s; }`;function lb(i,e){return i.onBeforeCompile=t=>{Object.assign(t.uniforms,{uTime:ir,uNight:fi,uCloud:ab}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <project_vertex>",`#include <project_vertex>
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>","#include <common>"+wS).replace("#include <map_fragment>",`#include <map_fragment>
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
  totalEmissiveRadiance += waterGlow * vec3(.55, .85, 1.) * (.4 + uNight * .5);`)},i.customProgramCacheKey=()=>e?"boardW":"boardT",i}function AS(){return Kn(1024,1024,i=>{i.fillStyle="#5a321b",i.fillRect(0,0,1024,1024);let e=(t=>()=>(t=t*16807%2147483647)/2147483647)(7);for(let t=0;t<4;t++){let n=t*256,s=.9+e()*.2;i.fillStyle=`rgba(${Math.round(110*s)},${Math.round(64*s)},${Math.round(34*s)},1)`,i.fillRect(0,n,1024,256);for(let r=0;r<140;r++){let a=n+e()*256,o=.05+e()*.12,c=1+e()*3,l=e()*6,u=2+e()*5;i.strokeStyle=e()<.5?`rgba(40,20,8,${o})`:`rgba(170,110,60,${o*.7})`,i.lineWidth=c,i.beginPath();for(let f=0;f<=1024;f+=32){let h=a+Math.sin(f/160+l)*u;f?i.lineTo(f,h):i.moveTo(f,h)}i.stroke()}i.fillStyle="rgba(20,10,4,.55)",i.fillRect(0,n,1024,3)}})}var Rp,Ou,Up={};function hb(i){let e=i.attributes.position,t=new Float32Array(e.count*2);for(let n=0;n<e.count;n++)t[2*n]=e.getX(n)/zn+.5,t[2*n+1]=.5-e.getZ(n)/zn;i.setAttribute("uv",new Pt(t,2))}function RS(){Ke=new br,Ke.background=new Ye("#140b07"),Ke.fog=new Uo("#140b07",24,56);let i=new Ba(Rt);Ke.environment=i.fromScene(new lu,.04).texture,i.dispose(),Ke.environmentIntensity=.45,no=new rc("#fff1dc","#5a3a22",1),Ke.add(no),Hn=new Xs("#ffe2bd",2.3),Hn.position.set(-5.5,12,7.5),Hn.target.position.set(0,0,0),Hn.castShadow=!0,Hn.shadow.mapSize.set(yn.shadow,yn.shadow),Object.assign(Hn.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:2,far:32}),Hn.shadow.bias=-5e-4,Hn.shadow.normalBias=.02,Hn.shadow.radius=4,Ke.add(Hn,Hn.target),Tu=new Xs("#9db4ff",.45),Tu.position.set(6,5,-9),Ke.add(Tu),Ni=new xs("#ff3b30",0,7,2),Ni.position.set(0,1,0),Ke.add(Ni);let e=AS();e.wrapS=e.wrapT=Ci,e.repeat.set(5,5);let t=new Ue(new mn(90,90),new tt({map:e,color:"#d8bea4",roughness:.62,metalness:0}));t.rotation.x=-Math.PI/2,t.receiveShadow=!0,Ke.add(t);let n=new Ue(new li(zn+.08,eo,zn+.08,3,.045),new tt({color:"#22170f",roughness:.45,metalness:.1}));n.position.y=eo/2,n.castShadow=!0,n.receiveShadow=!0,Ke.add(n),Rp=lb(new tt({color:"#7f9446",roughness:.82,metalness:0}),!0);let s=_n?An===2?220:An===1?160:100:1,r=new mn(zn,zn,s,s);if(r.rotateX(-Math.PI/2),_n){let h=r.attributes.position;for(let d=0;d<h.count;d++)h.setY(d,Ui(h.getX(d),h.getZ(d)));r.computeVertexNormals()}let a=new Ue(r,Rp);a.position.y=eo+8e-4,a.receiveShadow=!0,a.castShadow=!!_n,Ke.add(a),Ve.boardMesh=a,_n&&CS();let o=230*Ei,c=36*Ei,l=h=>oo(`img/ui/tranche_${h}.webp`,{wait:"#5b8fc4",roughness:.55}),u=new tt({color:"#20160f"}),f=new Ue(new qe(o,c,o),[l("riviere"),l("cafe"),oo("img/ui/boite_logo.webp",{wait:"#5b8fc4",roughness:.5}),u,l("village"),l("collines")]);f.position.set(zn/2+4.4,c/2,-zn/2-3.6),f.rotation.y=-.42,f.castShadow=!0,f.receiveShadow=!0,Ke.add(f),DS()}function CS(){let e=[],t=[],n=[],s=Et("#6d8a3c"),r=Et("#8b5d38"),a=Et("#4b2f1c"),o=Et("#a08262"),c=[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]];for(let[f,h,d,p]of c){let x=e.length/3;for(let m=0;m<=160;m++){let g=m/160,b=(f+(d-f)*g)*zn/2,_=(h+(p-h)*g)*zn/2,y=Ui(b*.999,_*.999),S=Lt+y,M=.5+.5*Math.sin(m*.21+f*3)*Math.sin(m*.07+h);for(let[v,E]of[[S+8e-4,s],[S-.012,s.clone().lerp(r,.7)],[Math.max(eo*.5,S-y*.45-.02),r.clone().lerp(o,M*.35)],[eo*.5,a]])e.push(b,v,_),t.push(E.r,E.g,E.b)}for(let m=0;m<160;m++)for(let g=0;g<3;g++){let b=x+m*4+g,_=b+4;n.push(b,_,b+1,_,_+1,b+1)}}let l=new gt;l.setAttribute("position",new Je(e,3)),l.setAttribute("color",new Je(t,3)),l.setIndex(n),l.computeVertexNormals();let u=new Ue(l,new tt({vertexColors:!0,roughness:.95,side:Zt}));u.castShadow=!0,u.receiveShadow=!0,Ke.add(u)}function PS(){Ou=lb(new tt({color:"#e9dcbf",roughness:.62,metalness:0}),!1);for(let[i,e]of Object.entries(Fp)){if(i[0]==="_")continue;let t=new Ii(e.p.map(([o,c])=>new Ee((o-500)*Ut,-(c-500)*Ut))),n=new Ws(t,{depth:nb,bevelEnabled:!0,bevelThickness:vp,bevelSize:.005,bevelSegments:2,curveSegments:4});n.rotateX(-Math.PI/2),n.translate(0,vp,0),hb(n),n.computeVertexNormals();let s=new Ue(n,Ou),r=0,a=0;for(let[o,c]of e.p)r+=o,a+=c;r/=e.p.length,a/=e.p.length,s.userData.base=Lt+Zi(r,a),s.position.y=s.userData.base,s.castShadow=!0,s.receiveShadow=!0,Ke.add(s),Up[i]=s}}var Oc=zn/425,Ja=(i,e)=>[(i/10-500)*Ut,(e/10-500)*Ut],Ru={};function IS(){if(!Ct)return;let i=[],e=[],t=[],n=["#c8673f","#b95a37","#d27a4c","#a94f33","#c06a49","#b86343"].map(A=>Et(A)),s=Et("#efe2c8"),r=Et("#b9a587"),a=Et("#e6d6b8"),o=(A,j,k,J,be,Y)=>{let oe=j[0]-A[0],X=j[1]-A[1],Ae=j[2]-A[2],N=k[0]-A[0],D=k[1]-A[1],B=k[2]-A[2],H=X*B-Ae*D,G=Ae*N-oe*B,q=oe*D-X*N,O=Math.hypot(H,G,q)||1;H/=O,G/=O,q/=O;for(let[z,Z]of[[A,J],[j,be],[k,Y||be]])i.push(z[0],z[1],z[2]),e.push(H,G,q),t.push(Z.r,Z.g,Z.b)},c=(A,j,k,J,be,Y)=>{o(A,j,k,be,be,Y),o(A,k,J,be,Y,Y)},l=[],u=Ct.spots||{},f=(A,j,k=0)=>!(Dp(A,j,k)||u.tours&&Math.hypot(A-u.tours[0],j-u.tours[1])<34)&&Xu(A,j,k);Ct.h&&Ct.h.length?xE(f):Ct.b.forEach((A,j)=>{let k=[];for(let O=1;O<A.length;O+=2)k.push(Ja(A[O],A[O+1]));let J=9,be=0,Y=0,oe=0;for(let O=1;O<A.length;O+=2){let z=Zi(A[O]/10,A[O+1]/10);J=Math.min(J,z),be=Math.max(be,z),Y+=A[O]/10,oe+=A[O+1]/10}if(!f(Y/k.length,oe/k.length))return;let X=A[0]/10*Oc,Ae=Lt+J-.006,N=Lt+be+X,D=i.length,B=0;for(let O=0;O<k.length;O++){let z=k[O],Z=k[(O+1)%k.length];B+=z[0]*Z[1]-Z[0]*z[1]}B<0&&(k=k.reverse());let H=n[j%n.length].clone().multiplyScalar(.92+ft(j,4)*.16);for(let O=0;O<k.length;O++){let z=k[O],Z=k[(O+1)%k.length];c([Z[0],Ae,Z[1]],[z[0],Ae,z[1]],[z[0],N,z[1]],[Z[0],N,Z[1]],r,s)}let G=Math.abs(B)/2;if(k.length===4&&G<11*Oc*(11*Oc)){let O=Math.hypot(k[1][0]-k[0][0],k[1][1]-k[0][1]),z=Math.hypot(k[2][0]-k[1][0],k[2][1]-k[1][1]),Z=O>=z?0:1,Q=Oe=>k[(Oe+Z)%4],ce=(Oe,ne)=>[(Oe[0]+ne[0])/2,(Oe[1]+ne[1])/2],ee=ce(Q(3),Q(0)),xe=ce(Q(1),Q(2)),Te=Math.min(O,z)*.42,fe=N+Te,he=(Oe,ne)=>[Oe[0],ne,Oe[1]];c(he(Q(0),N),he(Q(1),N),he(xe,fe),he(ee,fe),H.clone().multiplyScalar(.86),H),c(he(Q(2),N),he(Q(3),N),he(ee,fe),he(xe,fe),H.clone().multiplyScalar(1.05),H.clone().multiplyScalar(1.12)),o(he(Q(3),N),he(Q(0),N),he(ee,fe),a,a,a),o(he(Q(1),N),he(Q(2),N),he(xe,fe),a,a,a)}else{let O=k.map(Z=>new Ee(Z[0],Z[1])),z=bi.triangulateShape(O,[]);for(let[Z,Q,ce]of z)o([k[Z][0],N,k[Z][1]],[k[ce][0],N,k[ce][1]],[k[Q][0],N,k[Q][1]],H,H,H)}for(let O=D;O<i.length;O+=3)l.push(Ae+.006)});let h=new gt;h.setAttribute("position",new Je(i,3)),h.setAttribute("normal",new Je(e,3)),h.setAttribute("color",new Je(t,3)),h.setAttribute("bb",new Je(l,1));let d=h.attributes.position,p=h.attributes.normal;for(let A=0;A<d.count;A+=3)if(p.getY(A)<-.5){for(let k=0;k<3;k++)p.setXYZ(A+k,-p.getX(A+k),-p.getY(A+k),-p.getZ(A+k));let j=[d.getX(A+1),d.getY(A+1),d.getZ(A+1)];d.setXYZ(A+1,d.getX(A+2),d.getY(A+2),d.getZ(A+2)),d.setXYZ(A+2,...j)}let x=new tt({vertexColors:!0,roughness:.78,metalness:0});if(x.onBeforeCompile=A=>{Object.assign(A.uniforms,{uNight:fi,uMM:{value:Oc}}),A.vertexShader=`attribute float bb; varying float vBB; varying vec3 vHP; varying vec3 vHN;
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
        totalEmissiveRadiance += win * lit * uNight * vec3(2.6, 1.75, .8);`)},!(Ct.h&&Ct.h.length)){let A=new Ue(h,x);A.castShadow=!0,A.receiveShadow=!0,Ke.add(A),Ru.houses=A}let m=Ct.spots||{},g=Ct.t.filter(([A,j])=>!(m.tours&&Math.hypot(A/10-m.tours[0],j/10-m.tours[1])<30)&&Xu(A/10,j/10,1)&&!Dp(A/10,j/10,1)),b=g.length,_=new Aa(1,An===0?0:1);_.scale(1,.82,1);let y=new _t(.2,.26,1,6,1);y.translate(0,.5,0);let S=new tt({roughness:.72,metalness:0,flatShading:An===0});yn.ambient&&(S.onBeforeCompile=A=>{A.uniforms.uTime=ir,A.vertexShader=`uniform float uTime;
`+A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
        vec2 ip = instanceMatrix[3].xz; float sw = sin(uTime * 1.4 + ip.x * 2.3 + ip.y * 1.7) * .09 + sin(uTime * 2.3 + ip.x * 5.) * .04;
        transformed.x += sw * (position.y + .8); transformed.z += sw * .6 * (position.y + .8);
      #endif`)});let M=new pn(_,S,b),v=new pn(y,new tt({color:"#6b4a2e",roughness:.9}),b),E=new ot,L=new Ot,P=new Cn,U=new Ye;for(let A=0;A<b;A++){let[j,k,J,be]=g[A],[Y,oe]=Ja(j,k),X=J/10*Ut*1.18*(.9+ft(A,11)*.25),Ae=Lt+Zi(j/10,k/10),N=X*(.9+ft(A,12)*.5);P.set(0,ft(A,13)*6.28,0),L.setFromEuler(P),E.compose(new C(Y,Ae+N+X*.62,oe),L,new C(X,X*(.95+ft(A,14)*.3),X)),M.setMatrixAt(A,E),E.compose(new C(Y,Ae-.01,oe),L,new C(X*.55,N+X*.3+.01,X*.55)),v.setMatrixAt(A,E),U.set("#"+be);let D={};U.getHSL(D),U.setHSL(D.h+(ft(A,15)-.5)*.06,Math.min(1,D.s*.92),Math.min(.42,D.l*(.86+ft(A,16)*.3))),M.setColorAt(A,U)}for(let A of[M,v])A.castShadow=!0,A.receiveShadow=!0,A.instanceMatrix.needsUpdate=!0,Ke.add(A);M.instanceColor.needsUpdate=!0,Ru.trees=M;let V=.55*Oc,te=[];for(let A of Ct.r){let j=be=>{let Y=[],oe=be.length/2;for(let X=0;X<oe;X++){let[Ae,N]=Ja(be[2*X],be[2*X+1]),[D,B]=Ja(be[(2*X+2)%be.length],be[(2*X+3)%be.length]),H=_n?Math.max(1,Math.ceil(Math.hypot(D-Ae,B-N)/.06)):1;for(let G=0;G<H;G++)Y.push(new Ee(Ae+(D-Ae)*G/H,-(N+(B-N)*G/H)))}return Y},k=new Ii(j(A[0]));for(let be=1;be<A.length;be++)k.holes.push(new Vs(j(A[be])));let J=new Ws(k,{depth:V*.4,bevelEnabled:!0,bevelThickness:V*.3,bevelSize:V*.5,bevelSegments:1,curveSegments:2});J.rotateX(-Math.PI/2),J.translate(0,V*.3,0),te.push(J)}if(te.length){let A=LS(te);if(hb(A),_n){let k=A.attributes.position;for(let J=0;J<k.count;J++)k.setY(J,k.getY(J)+Ui(k.getX(J),k.getZ(J)))}A.computeVertexNormals();let j=new Ue(A,Ou);j.position.y=Lt-V*.25,j.receiveShadow=!0,j.castShadow=!0,Ke.add(j),Ru.road=j}}function LS(i){let e=0;for(let r of i)e+=r.index?r.index.count:r.attributes.position.count;let t=new Float32Array(e*3),n=0;for(let r of i){let a=r.index?r.toNonIndexed():r,o=a.attributes.position.array;t.set(o,n),n+=o.length}let s=new gt;return s.setAttribute("position",new Pt(t,3)),s}function B0(i){rb=i;for(let e of[Rp,Ou])e.map=i,e.color.set("#ffffff"),e.needsUpdate=!0;ht()}var ub=[];function DS(){let i=["#ffb347","#ff7aa2","#ffd27a","#7fd6ff","#ff9a5a","#ffe8b0","#b892ff"];for(let e=0;e<(An===2?34:22);e++){let t=e/34*Math.PI*2+ft(e,1)*.5,n=26+ft(e,2)*12,s=new ls(new ki({map:lo(),color:i[e%i.length],transparent:!0,opacity:.5,depthWrite:!1,blending:Pn,fog:!1}));s.position.set(Math.cos(t)*n,2+ft(e,3)*9,Math.sin(t)*n);let r=1.6+ft(e,4)*3.2;s.scale.set(r,r,1),s.userData={ph:ft(e,5)*6.28,sp:.4+ft(e,6)*.9,base:.35+ft(e,7)*.4},Ke.add(s),ub.push(s)}}var Bu=[];function NS(i,e,t=512,n=160,s=86){return Kn(t,n,r=>{r.fillStyle="rgba(14,8,6,.72)";let a=26;r.beginPath(),r.roundRect(8,8,t-16,n-16,a),r.fill(),r.lineWidth=5,r.strokeStyle=e,r.shadowColor=e,r.shadowBlur=18,r.stroke(),r.font=`400 ${s}px "Lilita One", sans-serif`,r.textAlign="center",r.textBaseline="middle";for(let[o,c]of[[28,.9],[12,1],[0,1]])r.shadowBlur=o,r.fillStyle=o?e:"#fff8ee",r.globalAlpha=c,r.fillText(i,t/2,n/2+6)})}function FS(){let i=[[37,"DYONISOS","#ff4fb4"],[60,"SARO'S","#ff9a3c"],[61,"O'SAM","#39e6d0"],[59,"CHEZ MAURY","#ffd34a",1.5],["hosp","H\xD4PITAL","#ff4b4b"],["comico","COMICO","#5aa8ff"]];for(let[e,t,n,s]of i){let r=e==="hosp"?It.hosp:e==="comico"?It.comico:It.pos[e];if(!r)continue;let a=new ki({map:NS(t,n,s?640:512,160,s?84:80),transparent:!0,depthWrite:!1,toneMapped:!1,fog:!1}),o=new ls(a),c=(s?.95:.66)*1;o.scale.set(c,c*160/(s?640:512),1);let l=e===59&&Ct&&Ct.spots&&Ct.spots.cafe;o.position.copy(l?Yt(l[0],l[1]-4,Lt+.5):Yt(r[0],r[1]-(s?30:22),Lt+(s?.42:.34))),o.renderOrder=4,o.userData={base:o.position.y,ph:ft(Bu.length,8)*6,col:Et(n),big:!!s},Ke.add(o),Bu.push(o)}}var Za=null;function US(){let i=(Fp._lights||[]).filter(([o,c])=>Xu(o,c)&&!Dp(o,c));if(!i.length)return;let e=new gt,t=new Float32Array(i.length*3),n=new Float32Array(i.length),s=new Float32Array(i.length*3),r=[[1,.7,.32],[1,.58,.22],[1,.8,.48],[.95,.5,.2]];i.forEach(([o,c],l)=>{let u=Yt(o,c,Lt+.07);t.set([u.x,u.y,u.z],l*3),n[l]=ft(l,30)*6.28,s.set(r[l%4],l*3)}),e.setAttribute("position",new Pt(t,3)),e.setAttribute("ph",new Pt(n,1)),e.setAttribute("pcol",new Pt(s,3));let a=new qt({uniforms:{uTime:ir,uNight:fi,uScale:{value:600},map:{value:lo()}},vertexShader:`attribute float ph; attribute vec3 pcol; uniform float uTime, uNight, uScale; varying vec3 vC; varying float vA;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv;
        float on = smoothstep(.25 + fract(ph * 3.1) * .45, .4 + fract(ph * 3.1) * .45, uNight);
        float fl = .85 + .15 * sin(uTime * (1.5 + fract(ph * 7.) * 2.) + ph * 9.);
        vA = on * fl; vC = pcol * 2.3; gl_PointSize = uScale * .06 / -mv.z; }`,fragmentShader:`uniform sampler2D map; varying vec3 vC; varying float vA;
      void main(){ float a = texture2D(map, gl_PointCoord).a * vA; if (a < .01) discard; gl_FragColor = vec4(vC, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,blending:Pn});Za=new Gs(e,a),Za.frustumCulled=!1,Za.renderOrder=3,Ke.add(Za)}var _u=[{key:Et("#ffe6c4"),ki:2.35,kp:[-5.5,12,7.5],sky:Et("#fff1dc"),gnd:Et("#5a3a22"),hi:1,env:.45,rim:.45,bg:Et("#170d08"),exp:1},{key:Et("#ffa860"),ki:2.15,kp:[-9,6.5,4],sky:Et("#ffcf9e"),gnd:Et("#4a2416"),hi:.85,env:.38,rim:.7,bg:Et("#1c0b0a"),exp:1},{key:Et("#86a0ff"),ki:.62,kp:[6.5,13,5],sky:Et("#4f5ca8"),gnd:Et("#120c1c"),hi:.36,env:.1,rim:1.1,bg:Et("#06060d"),exp:.92}],Jc=0,Ww=new Ye;function Zc(i){Kc=!0,fi.value=i,ab.value=1-.8*i;let[e,t,n]=i<.5?[_u[0],_u[1],i*2]:[_u[1],_u[2],(i-.5)*2];Hn.color.lerpColors(e.key,t.key,n),Hn.intensity=cn(e.ki,t.ki,n),Hn.position.set(cn(e.kp[0],t.kp[0],n),cn(e.kp[1],t.kp[1],n),cn(e.kp[2],t.kp[2],n)),no.color.lerpColors(e.sky,t.sky,n),no.groundColor.lerpColors(e.gnd,t.gnd,n),no.intensity=cn(e.hi,t.hi,n),Tu.intensity=cn(e.rim,t.rim,n),Ke.environmentIntensity=cn(e.env,t.env,n),Rt.toneMappingExposure=cn(e.exp,t.exp,n),Ke.background.lerpColors(e.bg,t.bg,n),Ke.fog.color.copy(Ke.background);for(let s of Bu)s.userData.glow=cn(1.05,2.8,Du(.35,1,i));for(let[s,r,a]of Cu)s.emissiveIntensity=(a||0)+r*Du(.3,.9,i);kr&&(kr.uniforms.uNight.value=i)}function fb(i,e){if(vn&&!e||(i=ln(i,0,.92),Math.abs(i-Jc)<.01))return;let t=fi.value;if(Jc=i,hn()===0||Qc){Zc(i);return}ti(3.5,n=>Zc(cn(t,i,el(n))))}var Hu=class{constructor(e,t){this.n=e,this.add=t,this.pos=new Float32Array(e*3),this.col=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.vel=new Float32Array(e*3),this.life=new Float32Array(e),this.max=new Float32Array(e),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e),this.a0=new Float32Array(e),this.geo=new gt;for(let[n,s,r]of[["position",this.pos,3],["pcol",this.col,3],["psize",this.size,1],["palpha",this.alpha,1]]){let a=new Pt(s,r);a.setUsage(nu),this.geo.setAttribute(n,a)}this.mat=new qt({uniforms:{uScale:{value:600},map:{value:lo()}},vertexShader:`attribute vec3 pcol; attribute float psize; attribute float palpha; uniform float uScale; varying vec3 vC; varying float vA;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = psize * uScale / -mv.z; vC = pcol; vA = palpha; }`,fragmentShader:`uniform sampler2D map; varying vec3 vC; varying float vA;
        void main(){ float a = texture2D(map, gl_PointCoord).a * vA; if (a < .01) discard; gl_FragColor = vec4(vC, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,transparent:!0,depthWrite:!1,blending:t?Pn:js}),this.points=new Gs(this.geo,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=6,this.alive=0,this.cursor=0}emit(e){let t=e.n||10,n=Et(e.color||"#ffd34a"),s=e.hdr||1;for(let r=0;r<t;r++){let a=-1;for(let h=0;h<this.n;h++){let d=(this.cursor+h)%this.n;if(this.life[d]<=0){a=d;break}}a<0&&(a=this.cursor),this.cursor=(a+1)%this.n;let o=(e.speed||1)*(.4+Math.random()*.8),c=Math.random()*Math.PI*2,u=(e.up==null?.6:e.up)+(Math.random()-.5)*(e.spreadY||.8);this.pos.set([e.at.x+(Math.random()-.5)*(e.r||.05),e.at.y+(Math.random()-.5)*(e.r||.05)*.4,e.at.z+(Math.random()-.5)*(e.r||.05)],a*3),this.vel.set([Math.cos(c)*o*(e.flat||1),u*o*(e.vy||1),Math.sin(c)*o*(e.flat||1)],a*3);let f=e.palette?Et(e.palette[r%e.palette.length]):n;this.col.set([f.r*s,f.g*s,f.b*s],a*3),this.max[a]=this.life[a]=(e.life||.9)*(.7+Math.random()*.6),this.s0[a]=(e.size||.08)*(.7+Math.random()*.6),this.s1[a]=e.size1!=null?e.size1*this.s0[a]/(e.size||.08):this.s0[a]*.2,this.grav[a]=e.grav==null?-2:e.grav,this.drag[a]=e.drag||1.6,this.a0[a]=e.alpha||1}this.alive=1,ht()}update(e){if(!this.alive)return!1;let t=0;for(let n=0;n<this.n;n++){if(this.life[n]<=0){this.alpha[n]&&(this.alpha[n]=0);continue}t=1,this.life[n]-=e;let s=1-Math.max(0,this.life[n])/this.max[n],r=Math.exp(-this.drag[n]*e);this.vel[n*3]*=r,this.vel[n*3+2]*=r,this.vel[n*3+1]=this.vel[n*3+1]*r+this.grav[n]*e;for(let o=0;o<3;o++)this.pos[n*3+o]+=this.vel[n*3+o]*e;let a=_n?Lt+Ui(this.pos[n*3],this.pos[n*3+2]):Lt;this.pos[n*3+1]<a&&(this.pos[n*3+1]=a,this.vel[n*3+1]*=-.3),this.size[n]=cn(this.s0[n],this.s1[n],s),this.alpha[n]=this.a0[n]*(s<.1?s/.1:1-Du(.55,1,s))}for(let n of["position","psize","palpha","pcol"])this.geo.attributes[n].needsUpdate=!0;return this.alive=t,!!t}},Cp=class{constructor(e){this.n=e,this.mesh=new pn(new mn(.075,.042),new tt({side:Zt,roughness:.45,metalness:.25}),e),this.mesh.instanceMatrix.setUsage(nu),this.mesh.frustumCulled=!1,this.mesh.count=e,this.p=[];for(let t=0;t<e;t++)this.p.push({life:0,pos:new C,vel:new C,ax:new C(1,0,0),ang:0,spin:0}),this.mesh.setColorAt(t,Et("#fff"));this.m4=new ot,this.q=new Ot,this.zero=new C(0,0,0),this.one=new C(1,1,1);for(let t=0;t<e;t++)this.m4.compose(this.zero,this.q,new C(0,0,0)),this.mesh.setMatrixAt(t,this.m4);this.alive=0,this.cur=0,this.mesh.visible=!1}burst(e,t,n,s=1){for(let r=0;r<t;r++){let a=this.cur;this.cur=(this.cur+1)%this.n;let o=this.p[a];o.life=2.2+Math.random()*1.2,o.pos.copy(e);let c=Math.random()*Math.PI*2,l=(1+Math.random()*1.8)*s;o.vel.set(Math.cos(c)*l*.55,(2.6+Math.random()*2.2)*s,Math.sin(c)*l*.55),o.ax.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),o.ang=Math.random()*6,o.spin=6+Math.random()*10,this.mesh.setColorAt(a,Et(n[r%n.length]))}this.mesh.instanceColor.needsUpdate=!0,this.alive=1,this.mesh.visible=!0,ht()}update(e){if(!this.alive)return!1;let t=0;for(let n=0;n<this.n;n++){let s=this.p[n];if(s.life<=0)continue;t=1,s.life-=e,s.vel.y-=4.2*e,s.vel.multiplyScalar(Math.exp(-1.9*e)),s.vel.y=Math.max(s.vel.y,-.55),s.pos.addScaledVector(s.vel,e),s.pos.x+=Math.sin(s.ang*.7)*e*.25;let r=(_n?As(s.pos):Lt)+.005;s.pos.y<r&&(s.pos.y=r,s.vel.set(0,0,0),s.spin*=.9),s.ang+=s.spin*e,this.q.setFromAxisAngle(s.ax,s.ang);let a=s.life<.5?Math.max(0,s.life/.5):1;this.m4.compose(s.pos,this.q,this.one.clone().multiplyScalar(a)),this.mesh.setMatrixAt(n,this.m4),s.life<=0&&(this.m4.compose(this.zero,this.q,new C(0,0,0)),this.mesh.setMatrixAt(n,this.m4))}return this.mesh.instanceMatrix.needsUpdate=!0,this.alive=t,t||(this.mesh.visible=!1),!!t}},St={glow:null,puff:null,conf:null,update(i){let e=!1;for(let t of[this.glow,this.puff,this.conf])t&&t.update(i)&&(e=!0);return e}},db=["#ffcf3a","#ff5a7a","#4fd1ff","#7cf08a","#ffffff","#c58bff","#ff8a3a"],Tt={},Pp=0,H0=0;function OS(){let i=[[0,0],[.27,0],[.29,.03],[.27,.075],[.2,.1],[.15,.2],[.12,.32],[.105,.4],[.16,.43],[.165,.46],[.11,.48],[.13,.52],[.165,.58],[.17,.64],[.15,.7],[.1,.75],[0,.77]];return new ec(i.map(([e,t])=>new Ee(e*.86,t)),40)}var pb=()=>new tt({color:"#f4c34a",metalness:.85,roughness:.28});var mb=/fig3d/.test(er)?{Reda:"models/fig_reda.glb?v=2"}:{},k0=1.12,yu=null;function BS(i){let e=Tt[i],t=mb[i];!e||!t||e.fig3d||(e.fig3d="loading",yu||(yu=new mu,yu.setMeshoptDecoder(P0)),yu.load(t,n=>{let s=n.scene,r=new qn().setFromObject(s),a=r.getSize(new C),o=r.getCenter(new C),c=k0/a.y;s.scale.setScalar(c),s.position.set(-o.x*c,-r.min.y*c+.058,-o.z*c),s.traverse(u=>{if(!u.isMesh)return;u.castShadow=!0;let f=u.material;f&&f.isMeshStandardMaterial&&(f.envMapIntensity=1,f.map&&(f.map.anisotropy=Math.min(8,Rt.capabilities.getMaxAnisotropy())))});let l=new vt;l.add(s);for(let u of e.body.children)u.userData.keep||(u.visible=!1);for(let u of e.sp.children)u.visible=!1;if(e.body.add(l),e.fig=l,e.ticks=[],e.fig3d=!0,e.mauY=k0+.22,e.mau.position.y=e.mauY,e.coin=!1,n.animations&&n.animations.length){e.mixer=new hc(s),e.acts={},e.runW=0;for(let u of n.animations){let f=u.tracks.filter(p=>p.name.endsWith(".quaternion")||/^Hips\.position$/.test(p.name)),h=new bs(/run/i.test(u.name)?"run":u.name,u.duration,f),d=e.mixer.clipAction(h);d.setEffectiveWeight(0),d.play(),e.acts[h.name]=d}}ht()},void 0,()=>{e.fig3d="err"}))}var Bc=.28,Mu=.075,lp=.38,Hc=null;function HS(i,e){let n=document.createElement("canvas");n.width=n.height=512;let s=n.getContext("2d"),r=new _r(n);r.colorSpace=Xt,r.anisotropy=4;let a=o=>{s.clearRect(0,0,512,512),s.fillStyle=e,s.beginPath(),s.arc(512/2,512/2,512/2,0,Math.PI*2),s.fill();let c=512*.41;s.save(),s.beginPath(),s.arc(512/2,512/2,c,0,Math.PI*2),s.clip(),o?s.drawImage(o,512/2-c,512/2-c,c*2,c*2):(s.fillStyle="#fff",s.font='400 220px "Lilita One",sans-serif',s.textAlign="center",s.textBaseline="middle",s.fillText(i[0],512/2,512/2+14));let l=s.createRadialGradient(512/2,512/2,c*.72,512/2,512/2,c);l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(0,0,0,.35)"),s.fillStyle=l,s.fillRect(0,0,512,512),s.restore(),s.lineWidth=512*.022,s.strokeStyle="#fff6dc",s.beginPath(),s.arc(512/2,512/2,c+512*.011,0,Math.PI*2),s.stroke(),s.lineWidth=512*.012,s.strokeStyle="rgba(0,0,0,.35)",s.beginPath(),s.arc(512/2,512/2,512/2-512*.02,0,Math.PI*2),s.stroke(),r.needsUpdate=!0,ht()};if(a(null),Qt.photos&&Qt.photos[i]){let o=new Image;o.onload=()=>a(o),o.src=Qt.photos[i]}return r}function kS(i){let e=Qt.pawnColors[i]||Qt.colors[i]||"#888";Hc||(Hc={body:new _t(Bc,Bc*.97,Mu,64),face:new Ea(Bc*.985,64),bevel:new zi(Bc*.985,.012,10,72)});let t=new vt,n=new vt,s=new vt;n.position.y=Bc*Math.sin(lp)+Mu/2*Math.cos(lp)+.004,s.rotation.x=lp,n.add(s),t.add(n);let r=new Bt({color:e,roughness:.28,clearcoat:1,clearcoatRoughness:.12,sheen:.4,sheenColor:Et("#ffffff")}),a=new tt({color:"#22160f",roughness:.6}),o=new Ue(Hc.body,[r,r,a]);o.castShadow=!0,s.add(o);let c=new Ue(Hc.face,new Bt({map:HS(i,e),roughness:.38,clearcoat:.7,clearcoatRoughness:.2}));c.rotation.x=-Math.PI/2,c.position.y=Mu/2+.0015,s.add(c);let l=new Ue(Hc.bevel,pb());l.rotation.x=Math.PI/2,l.position.y=Mu/2,s.add(l);let u=new vt;return u.position.y=.3,{body:t,head:u,ticks:[],pivot:n}}var jn,co,ku,ui,Xn,wn;function zS(){let i=OS();nr.forEach((u,f)=>{let h=new vt,d=kS(u),p=d.body,x=d.head;h.add(p),h.add(x),h.scale.setScalar(.84);let m=new Ue(Op,Bp);m.scale.setScalar(.62),m.position.set(.24,.55,0),m.rotation.set(.9,0,.3),m.visible=!1,m.castShadow=!0,h.add(m),h.position.copy(Yt(728,768,Lt+ib)),Ke.add(h);let g=gE();h.add(g);let b=bE();h.add(b),Tt[u]={g:h,body:p,sp:x,mau:m,quad:g,crates:b,at:h.position.clone(),key:null,i:f,sq:0,sqv:0,lift:0,tsc:.84,ticks:d.ticks,hy:d.head.position.y,fig:d.pivot,coin:!0,mauY:.55}}),co=new qt({uniforms:{uCol:{value:Et("#ffffff")},uTime:ir,uA:{value:0}},vertexShader:"varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",fragmentShader:`uniform vec3 uCol; uniform float uTime; uniform float uA; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ float edge = pow(clamp(1. - abs(dot(normalize(vN), normalize(vV))), 0., 1.), 1.6); float fall = pow(clamp(1. - vUv.y, 0., 1.), 1.7);
        float stripes = .75 + .25 * sin(vUv.x * 40. + uTime * 2.5 - vUv.y * 8.);
        float a = (.18 + .55 * edge) * fall * stripes * uA; gl_FragColor = vec4(uCol * 1.6, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,blending:Pn,side:Zt}),jn=new Ue(new _t(.27,.34,2.4,32,1,!0),co),jn.position.y=Lt+1.2,jn.renderOrder=7,jn.visible=!1,Ke.add(jn),ku=new tn({color:"#ffffff",transparent:!0,opacity:.9,depthWrite:!1,blending:Pn,toneMapped:!1}),ui=new Ue(new fs(.3,.38,48),ku),ui.rotation.x=-Math.PI/2,ui.visible=!1,ui.renderOrder=6,Ke.add(ui),Xn=new vt,Xn.visible=!1,Ke.add(Xn);let e=new tn({color:"#ffffff",transparent:!0,opacity:.95,depthWrite:!1,blending:Pn,toneMapped:!1}),t=new Ue(new On(.09,.16,4),e);t.rotation.x=Math.PI,t.position.y=.38,Xn.add(t);let n=new Ue(new fs(.2,.24,40),e);n.rotation.x=-Math.PI/2,n.position.y=.003,Xn.add(n),Xn.userData={mat:e,chev:t,bring:n,name:null,until:0},wn=new vt,wn.visible=!1,wn.scale.setScalar(1.6),Ke.add(wn);let s=new tt({color:"#ffc83a",metalness:.85,roughness:.22,emissive:"#8a5200",emissiveIntensity:.8}),r=new vt;r.position.y=.42,wn.add(r);let a=new Ue(new _t(.14,.115,.32,28),s);a.castShadow=!0,r.add(a);let o=new Ue(new Mr(.145,22,10,0,Math.PI*2,0,Math.PI/2),new tt({color:"#fff6df",roughness:.85,emissive:"#5a4a2a",emissiveIntensity:.35}));o.position.y=.15,o.scale.y=.7,r.add(o);let c=new Ue(new zi(.085,.026,10,20,Math.PI),s);c.rotation.z=-Math.PI/2,c.position.set(.14,0,0),r.add(c);let l=new Ue(new fs(.24,.32,48),new tn({color:"#ffd34a",transparent:!0,opacity:.85,depthWrite:!1,blending:Pn,toneMapped:!1}));l.rotation.x=-Math.PI/2,l.position.y=.004,wn.add(l),wn.userData={mug:r,gring:l}}var Sn=null;function zu(i){return i.hosp?"h":i.jail?"j":i.rank?"end":i.pos}function Fi(){return Lt+ib}var GS=i=>i<=1?1.1:i<=2?.96:i<=4?.84:.7;function Ju(i){let e=Sn,t=zu(i),n=t==="h"?It.hosp:t==="j"?It.comico:t==="end"?It.pos[59]:It.pos[t],s=e?e.players.filter(u=>zu(u)===t):[i],r=s.indexOf(i),a=s.length,o=0,c=8;if(a>1){let u=r/a*Math.PI*2-Math.PI/4,f=25*(a>4?1.4:1);o=Math.cos(u)*f,c=Math.sin(u)*f}let l=Yt(n[0]+o,n[1]+c,Fi());return l.crowd=a,l}function VS(i){let e=zu(i);return e==="h"?"hosp":e==="j"?"comico":e==="end"?"59":String(e)}function WS(i,e){let t=Up[i];if(!t||hn()===0)return;let n=0,s={};t.userData.press=s,en.add(a=>t.userData.press!==s?!1:(n+=a,t.position.y=t.userData.base-.014*Math.exp(-n*7)*Math.cos(n*26),n>.7?(t.position.y=t.userData.base,!1):!0));let r=It.pos[i]?Yt(It.pos[i][0],It.pos[i][1],Fi()+.01):null;r&&(Zu(r,e,.55),St.puff.emit({at:r,n:7,color:"#e9dcbf",size:.07,size1:.16,speed:.7,up:.15,flat:1.4,grav:.2,life:.5,alpha:.5}))}var Gu=null;function Zu(i,e,t=.6,n=.55){let s=new Ue(Gu||(Gu=new fs(.7,1,48)),new tn({color:Et(e).multiplyScalar(2),transparent:!0,opacity:1,depthWrite:!1,blending:Pn,toneMapped:!1}));s.rotation.x=-Math.PI/2,s.position.copy(i),s.renderOrder=6,Ke.add(s),ti(n,r=>{let a=cn(.15,t,Gr(r));s.scale.set(a,a,a),s.material.opacity=1-r},()=>{Ke.remove(s),s.material.dispose()})}function qS(i,e){if(Ve._freeze)return Promise.resolve();let t=Tt[i.n],n=Ju(i),s=zu(i);if(t.tsc=GS(n.crowd),t.at.distanceTo(n)<.001)return;let r=t.g.position.clone();t.at=n.clone();let a=r.distanceTo(n),o=hn(),c=o===0?0:e?.3*Math.max(.35,o):a>2.2?.9*Math.max(.4,o):.4*Math.max(.4,o),l=!!(t.acts&&t.acts.run)&&a<=2.2,u=l?.06:e?.5:a>2.2?1.8:.15;l&&(t.runYaw=Math.atan2(n.x-r.x,n.z-r.z)-t.g.rotation.y),t.key=s,t.anim&&en.delete(t.anim);let f=Qt.colors[i.n],h=VS(i),d=m=>{let g=e?el(m):Gr(m);t.g.position.lerpVectors(r,n,g),t.g.position.y=n.y+(r.y-n.y)*(1-g)+Math.sin(Math.PI*m)*u;let b=Math.sin(Math.PI*m),_=l?1:e||a>2.2?1+b*.14-(m<.12?(1-m/.12)*.12:0):1;l&&(t.runUntil=performance.now()+260),t.body.scale.set(1/Math.sqrt(_),_,1/Math.sqrt(_)),a>2.2&&(t.g.rotation.y=m*Math.PI*2)},p=()=>{t.g.rotation.y=0,t.sqv=-4.5,o>0&&(WS(h,f),a>2.2&&tr(.6));let m=window.SND;if(m&&o>0)if(e){let g=performance.now();g-H0>900&&(Pp=0),H0=g,m.hop(Pp++)}else a>2.2&&m.land()};if(c<=0){d(1),t.anim=null,t.body.scale.set(1,1,1),ht();return}let x=0;yn.ambient&&(e||a>2.2)&&(t.trail=!0),t.anim=m=>(x=Math.min(1,x+m/c),d(x),t.trail&&Math.random()<.7&&St.glow.emit({at:t.g.position.clone().setY(t.g.position.y+.25),n:1,color:f,hdr:1.6,size:.09,size1:.01,speed:.05,grav:0,life:.45,alpha:.8}),x>=1?(t.anim=null,t.trail=!1,p(),!1):!0),en.add(t.anim),ht()}var Op,Bp;function XS(){Op=new _t(L0,L0,Ka,48);let i=Kn(256,16,e=>{for(let t=0;t<16;t++)e.fillStyle=t%2?"#f5ead2":"#c8372b",e.fillRect(t*16,0,16,16)});Bp=[new Bt({map:i,roughness:.35,clearcoat:.8}),oo("img/ui/marker_pleine.webp",{Kind:Bt,wait:"#d94a3a",roughness:.4,clearcoat:.8,clearcoatRoughness:.2}),oo("img/ui/marker_vide.webp",{Kind:Bt,wait:"#d94a3a",roughness:.4,clearcoat:.8,clearcoatRoughness:.2})]}function Rs(i="pleine"){let e=new Ue(Op,Bp);return e.castShadow=!0,i==="vide"&&(e.rotation.x=Math.PI),e}var z0=null,G0=null,gb=()=>z0||(z0=new li(Or,Or,Or,2,Or*.16)),Vu={y:new Ye("#ffc21a"),o:new Ye("#ff7a12")},bb=()=>G0||(G0=new Bt({color:"#ffffff",roughness:.12,metalness:0,clearcoat:1,clearcoatRoughness:.08,emissive:"#3a1a00",emissiveIntensity:.35,sheen:.6,sheenColor:Et("#fff0b0")})),hp=new Map,V0=i=>(hp.has(i)||hp.set(i,oo(ob(i),{alphaTest:.4,hide:!0,roughness:.55})),hp.get(i)),Su,W0,q0;function zr(i,e){Su||(Su=new mn(I0,yp),W0=new li(I0*.985,Eu,yp*.985,2,.02),q0=new tt({color:"#f4ecdc",roughness:.7}));let t=new vt,n=new Ue(W0,q0);n.position.y=Eu/2,n.castShadow=!0,n.receiveShadow=!0,t.add(n);let s=new Ue(Su,V0(i));if(s.rotation.x=-Math.PI/2,s.position.y=Eu+8e-4,s.receiveShadow=!0,t.add(s),e){let r=new Ue(Su,V0(e));r.rotation.x=Math.PI/2,r.rotation.z=Math.PI,r.position.y=-8e-4,t.add(r)}return t.userData.ref=i,t}function Nr(i,e=0){if(hn()===0)return;let t=i.position.y;i.scale.setScalar(.001),Yn(e,()=>ti(.45,n=>{i.scale.setScalar(Math.max(.001,Vr(n))),i.position.y=t+(1-Gr(n))*.35}))}var Qn={};function jS(i,e){let t=e&&e.length?e:nr.slice(0,4),n=Math.max(0,t.indexOf(i));return Array.from({length:Math.min(4,t.length)},(s,r)=>t[(n+r)%t.length])}var YS=[{x:0,z:zn/2+.6+Ur/2,r:0},{x:-(zn/2+2.45+Ur/2),z:0,r:-Math.PI/2},{x:0,z:-(zn/2+.6+Ur/2),r:Math.PI},{x:zn/2+.65+Ur/2,z:0,r:Math.PI/2}],ws=(i,e,t=0)=>new C((i-.5)*_p,Vc+t,(e-.5)*Ur);function xb(i,e){for(let t in Qn)Ke.remove(Qn[t].g),delete Qn[t];jS(i,e).forEach((t,n)=>{let s=YS[n],r=new vt;r.position.set(s.x,0,s.z),r.rotation.y=s.r,Ke.add(r);let a=Et(Qt.colors[t]).multiplyScalar(.55),o=new Ue(new li(_p*.985,Vc,Ur*.975,3,.06),new Bt({color:a,roughness:.4,clearcoat:.6}));o.position.y=Vc/2,o.castShadow=!0,o.receiveShadow=!0,r.add(o);let c=new Ue(new mn(_p,Ur),oo(`img/ui/pb_${dS(t)}.webp`,{alphaTest:.3,wait:"#efe2c6",roughness:.7}));c.rotation.x=-Math.PI/2,c.position.y=Vc+.001,c.receiveShadow=!0,r.add(c);let l=new pn(gb(),bb(),70);l.castShadow=!0,l.receiveShadow=!0,l.count=0,r.add(l),Qn[t]={g:r,cubes:l,shown:{y:0,o:0},chips:new vt,cards:new vt,sig:"",items:[]},r.add(Qn[t].chips,Qn[t].cards)})}function KS(i,e,t,n){let s=Qn[i],r=Math.min(70,e+t),a=ws(.421,.389),o=7,c=3,l=Or*1.32,u=new ot,f=new Ot,h=new Cn,d=s.cubes.count;for(let p=0;p<r;p++){let x=Math.floor(p/(o*c)),m=p%(o*c),g=m%o,b=Math.floor(m/o),_=a.x+(g-(o-1)/2)*l+(ft(p,1)-.5)*.05,y=a.z+(b-(c-1)/2)*l+(ft(p,2)-.5)*.05;h.set(0,(ft(p,3)-.5)*.7,0),f.setFromEuler(h),u.compose(new C(_,Vc+.004+Or/2+x*Or,y),f,new C(1,1,1)),s.cubes.setMatrixAt(p,u),s.cubes.setColorAt(p,p<e?Vu.o:Vu.y)}if(s.cubes.count=r,s.cubes.instanceMatrix.needsUpdate=!0,s.cubes.instanceColor&&(s.cubes.instanceColor.needsUpdate=!0),n&&r>d&&hn()>0){let p=[];for(let x=d;x<r;x++)s.cubes.getMatrixAt(x,u),p.push(u.clone());ti(.75,x=>{for(let m=d;m<r;m++){let g=p[m-d].clone(),b=ln(x*1.5-(m-d)*.07,0,1),_=(1-Vr(b))*1.4*(b<1?1:0);g.elements[13]+=Math.max(-.02,_),s.cubes.setMatrixAt(m,g)}s.cubes.instanceMatrix.needsUpdate=!0})}}function JS(i){let e=Qn[i.n];if(!e)return;let t=Math.floor(Math.max(0,i.pintes)/5),n=Math.max(0,i.pintes)%5;(e.shown.o!==t||e.shown.y!==n)&&(KS(i.n,t,n,t+n>e.shown.o+e.shown.y),e.shown={o:t,y:n});let s=i.items.filter(l=>!D0.includes(l)),r=i.items.filter(l=>D0.includes(l)),a=JSON.stringify([i.bars,i.deliv,i.stays,s,r,i.mission,i.maurice]);if(a===e.sig)return;let o=e.sigObj||{bars:[],items:[],sec:[],mission:null,deliv:0,stays:0};e.sig=a,e.sigObj={bars:[...i.bars],items:[...s],sec:[...r],mission:i.mission,deliv:i.deliv||0,stays:i.stays||0},e.chips.clear(),e.cards.clear();let c=(l,u)=>(l.position.copy(u),l);pS.forEach((l,u)=>{if(i.bars.includes(l)){let f=c(Rs("pleine"),ws([.468,.609,.751,.892][u],.133,.004+Ka/2));e.chips.add(f),o.bars.includes(l)||Nr(f,.15)}});for(let l=0;l<(i.deliv||0);l++){let u=c(Rs("pleine"),ws(.69+(ft(l,4)-.5)*.01,.389,.004+Ka*(l+.5)));e.chips.add(u),l>=o.deliv&&Nr(u,.1)}for(let l=0;l<(i.stays||0);l++){let u=c(Rs("vide"),ws(.89+(ft(l,5)-.5)*.01,.389,.004+Ka*(l+.5)));e.chips.add(u),l>=o.stays&&Nr(u,.1)}if(i.maurice){let l=Rs("vide");l.position.copy(ws(.16,.2,.004+Ka/2)),e.chips.add(l)}if(s.slice(0,2).forEach((l,u)=>{let f=zr(Iu[l]);f.position.copy(ws(u?.374:.147,.745,.002)),e.cards.add(f),o.items.includes(l)||Nr(f,.2)}),r.forEach((l,u)=>{let f=zr(Iu[l]);f.position.copy(ws(.613+u*.012,.745-u*.02,.002+u*(Eu+.002))),e.cards.add(f),o.sec.includes(l)||Nr(f,.2)}),i.mission&&Lu[i.mission]){let l=zr(Lu[i.mission]);l.position.copy(ws(.852,.745,.002)),e.cards.add(l),o.mission!==i.mission&&Nr(l,.2)}}function vb(i,e=.421,t=.389){let n=Qn[i];return n?(n.g.updateMatrixWorld(),n.g.localToWorld(ws(e,t,.05))):null}var jt={missions:new vt,maurice:null,troph:new vt,trophSig:"",missionSig:""};function ZS(i){let e=JSON.stringify(i.mcard||{});if(e!==jt.missionSig){jt.missionSig=e,jt.missions.clear();for(let[s,r]of Object.entries(i.mcard||{})){if(r==null||!It.pos[r])continue;let a=zr(Lu[s]);a.scale.setScalar(.5);let[o,c]=It.pos[r];a.position.copy(Yt(o+2,c-3,Fi()+.32)),a.rotation.order="YXZ",a.rotation.x=.7,a.userData.float={y:a.position.y,ph:ft(r,3)*6};let l=new ls(new ki({map:lo(),color:"#ffd34a",transparent:!0,opacity:.55,depthWrite:!1,blending:Pn}));l.scale.set(1.25,1.25,1),l.position.y=.05,a.add(l),jt.missions.add(a)}}if(i.maurice&&It.pos[i.maurice]){let[s,r]=It.pos[i.maurice];jt.maurice.visible=!vn,jt.maurice.userData.base=Yt(s+16,r-16,Fi()+.3)}else jt.maurice.visible=!1;let t=mS.filter(s=>(i.troph||[]).includes(s)),n=JSON.stringify([t,!!i.over]);if(n!==jt.trophSig){let s=jt.trophSig;jt.trophSig=n,jt.troph.clear(),[279,433,590,744].forEach((r,a)=>{let o=t[a];if(!o)return;let c=a>=2&&!i.over,l=zr(c?"DOS_trophee":sb[o]);l.rotation.y=-Math.PI/2,l.position.copy(Yt(46.5-yp/Ut/2+4,r,Lt+.003+a*5e-4)),jt.troph.add(l),s&&!c&&a>=2&&Nr(l,a*.25)})}}function $S(i){return Kn(128,128,e=>{let t={1:[[64,64]],2:[[36,36],[92,92]],3:[[32,32],[64,64],[96,96]],4:[[36,36],[92,36],[36,92],[92,92]],5:[[34,34],[94,34],[64,64],[34,94],[94,94]],6:[[36,32],[92,32],[36,64],[92,64],[36,96],[92,96]]}[i];for(let[n,s]of t)e.fillStyle="rgba(255,240,210,.55)",e.beginPath(),e.arc(n+1.5,s+2,12,0,7),e.fill(),e.fillStyle="#24140b",e.beginPath(),e.arc(n,s,11.5,0,7),e.fill()})}var _b,yb,Mb,$a,Hp,Ip,Sb=[2,5,1,6,3,4],Eb=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)];function QS(){let i=16*Ei;_b=new li(i,i,i,4,i*.17);let e=Kn(256,256,l=>{l.fillStyle="#e2bd86",l.fillRect(0,0,256,256);for(let u=0;u<70;u++){l.strokeStyle=`rgba(120,70,30,${.05+Math.random()*.1})`,l.lineWidth=1+Math.random()*3,l.beginPath();let f=Math.random()*256;l.moveTo(0,f),l.bezierCurveTo(80,f+10,170,f-10,256,f+4),l.stroke()}});yb=new Bt({map:e,roughness:.45,clearcoat:.7,clearcoatRoughness:.25}),Mb=Sb.map(l=>new tt({map:$S(l),transparent:!0,depthWrite:!1,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}));let t=Kn(512,256,l=>{l.fillStyle="#1c1a1a",l.fillRect(0,0,512,256),l.fillStyle="#f4f1ea",l.font="bold 54px sans-serif",l.textAlign="center",l.textBaseline="middle";for(let u=0;u<8;u++){let f=u%4*128+64,h=Math.floor(u/4)*128+78;l.fillText(u+1,f,h),u===5&&l.fillRect(f-16,h+26,32,5)}}),n=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(l=>new C(...l)),s=[];for(let l of[1,-1])for(let u of[1,-1])for(let f of[1,-1])s.push([l,u,f]);let r=[[1,1,1],[-1,-1,-1],[1,1,-1],[-1,-1,1],[1,-1,1],[-1,1,-1],[-1,1,1],[1,-1,-1]],a={};r.forEach((l,u)=>{a[l.join()]=u%2===0?u/2+1:8-(u-1)/2});let o=[],c=[];Ip={};for(let[l,u,f]of s){let h=n[l>0?0:1],d=n[u>0?2:3],p=n[f>0?4:5],x=new C(l,u,f).normalize();new C().subVectors(d,h).cross(new C().subVectors(p,h)).dot(x)<0&&([d,p]=[p,d]);let m=a[[l,u,f].join()],g=m-1,b=g%4*.25,_=1-Math.floor(g/4)*.5;o.push(...h.toArray(),...d.toArray(),...p.toArray()),c.push(b+.125,_-.06,b+.02,_-.47,b+.23,_-.47),Ip[m]=x}$a=new gt,$a.setAttribute("position",new Je(o,3)),$a.setAttribute("uv",new Je(c,2)),$a.computeVertexNormals(),Hp=new Bt({map:t,roughness:.25,metalness:.05,flatShading:!0,clearcoat:1,clearcoatRoughness:.1})}function Tb(){let i=16*Ei,e=new vt,t=new Ue(_b,yb);t.castShadow=!0,e.add(t);let n=new mn(i*.86,i*.86),s=[[0,Math.PI/2,0],[0,-Math.PI/2,0],[-Math.PI/2,0,0],[Math.PI/2,0,0],[0,0,0],[0,Math.PI,0]];return Eb.forEach((r,a)=>{let o=new Ue(n,Mb[a]);o.rotation.set(...s[a]),o.position.copy(r).multiplyScalar(i/2+.0012),e.add(o)}),e}var jc=[];function Wu(i=!0){let e=jc;if(jc=[],!!e.length){if(!i||hn()===0){e.forEach(t=>Ke.remove(t)),ht();return}ti(.3,t=>e.forEach(n=>n.scale.setScalar(Math.max(.001,1-el(t)))),()=>e.forEach(t=>Ke.remove(t)))}}function eE(i,e){let t=new Ot().setFromUnitVectors(i.clone().normalize(),new C(0,1,0));return new Ot().setFromAxisAngle(new C(0,1,0),e).multiply(t)}var up=new Map;function wb(i,e,t=512,n=192){let s=i+e;if(up.has(s))return up.get(s);let r=Kn(t,n,a=>{let o=Math.round(n*.62);a.font=`400 ${o}px "Lilita One", sans-serif`;let c=a.measureText(i).width,l=t-n*.3;c>l&&(o=Math.floor(o*l/c),a.font=`400 ${o}px "Lilita One", sans-serif`),a.textAlign="center",a.textBaseline="middle",a.lineJoin="round",a.shadowColor=e,a.shadowBlur=26,a.lineWidth=n*.11,a.strokeStyle="#2a1a12",a.strokeText(i,t/2,n/2+8),a.shadowBlur=0,a.fillStyle=e,a.fillText(i,t/2,n/2+8),a.globalCompositeOperation="source-atop";let u=a.createLinearGradient(0,0,0,n);u.addColorStop(0,"rgba(255,255,255,.55)"),u.addColorStop(.5,"rgba(255,255,255,0)"),a.fillStyle=u,a.fillRect(0,0,t,n)});return up.set(s,r),r}function $u(i,e,t,n=.5,s=1.3){if(hn()===0)return;let r=new ls(new ki({map:wb(e,t),transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1}));r.material.color.setScalar(1.25),r.renderOrder=20,r.position.copy(i),Ke.add(r);let a=512/192;ti(s,o=>{let c=o<.25?Vr(o/.25):1;r.scale.set(n*a*c,n*c,1),r.position.y=i.y+o*.45,r.material.opacity=o>.7?1-(o-.7)/.3:1},()=>{Ke.remove(r),r.material.dispose()})}Ve.roll=async(i,e,t)=>{if(!Ve.ok)return;Wu(!1);let n=hn(),s=Sn&&Sn.players.find(p=>p.n===t),r=s?Ju(s):new C(ut.tx,Lt,ut.tz),a=new C(Math.sin(ut.az),0,Math.cos(ut.az)),o=new C(Math.cos(ut.az),0,-Math.sin(ut.az)),c=r.clone().addScaledVector(a,.75).addScaledVector(o,.55);c.y=As(c);let l=i.map((p,x)=>{let m=e>6,g=m?.26:16*Ei,b=m?new Ue($a,Hp):Tb();m&&(b.scale.setScalar(g),b.castShadow=!0),Ke.add(b);let _=c.clone().addScaledVector(o,(x-(i.length-1)/2)*.5).addScaledVector(a,x%2*.12);_.y=As(_)+(m?g*.58:g/2);let y=m?Ip[p]:Eb[Sb.indexOf(p)],S=eE(y,(ft(p+x,9)-.5)*2.4),M=_.clone().addScaledVector(a,1.3+x*.2).addScaledVector(o,-1.7);M.y=1.9;let v=new C(ft(x,11)-.5,.2,ft(x,12)-.5).normalize(),E=new C(1,0,0),L=13+ft(p,13)*5,P=6+ft(p,14)*3;return{m:b,start:M,end:_,qEnd:S,ax1:v,ax2:E,A1:L,A2:P,bounced:0}});jc=l.map(p=>p.m);let u=n===0?0:1.15*ln(n,.45,1.4),f=ln(Ve.power||1,.6,1.7);Ve.power=1,l.forEach(p=>{p.start.y=1.3+.45*f,p.A1*=f,p.A2*=f}),n>0&&s&&(Oi=s.n,performance.now()>ei&&(Mn="follow",Is(!1),uo(s),at.dist*=1.08));let h=[[.42,.7,.55],[.7,.87,.18],[.87,1,.05]];if(await ti(u,p=>{for(let x of l){let m;if(p<.42){let _=p/.42;m=cn(x.start.y,x.end.y,_*_)}else{m=x.end.y;for(let[_,y,S]of h)if(p>=_&&p<=y){let M=(p-_)/(y-_);m+=S*4*M*(1-M)}}let g=p>=.42?p>=.87?3:p>=.7?2:1:0;g>x.bounced&&(x.bounced=g,n>0&&window.SND&&SND.diceHit([1,.5,.25][g-1]*(x===l[0]?1:.7)),g===1&&(tr(.35),St.puff.emit({at:x.end.clone().setY(Lt+.02),n:10,color:"#d8c3a0",size:.09,size1:.22,speed:1.1,up:.25,flat:1.5,grav:.3,life:.6,alpha:.55}))),x.m.position.lerpVectors(x.start,x.end,Gr(Math.min(1,p*1.1))),x.m.position.y=m;let b=1-Gr(p);x.m.quaternion.copy(x.qEnd).multiply(new Ot().setFromAxisAngle(x.ax1,x.A1*b)).multiply(new Ot().setFromAxisAngle(x.ax2,x.A2*b*b))}}),n>0){let p=l.reduce((x,m)=>x.add(m.end),new C).multiplyScalar(1/l.length);p.y=As(p)+.55,$u(p,i.length>1?i.join(" + "):String(i[0]),"#ffd34a",.42,1.25),St.glow.emit({at:p.clone().setY(As(p)+.15),n:18,color:"#ffd34a",hdr:2.2,size:.07,speed:1.6,up:.9,life:.7,grav:-1})}let d=jc;Yn(2.2*Math.max(.5,n),()=>{jc===d&&Wu(!0)})};Ve.coin=async(i,e)=>{if(!Ve.ok)return;let t=hn(),n=Sn&&Sn.players.find(p=>p.n===e),s=n?Ju(n):new C(ut.tx,Lt,ut.tz),r=new C(Math.sin(ut.az),0,Math.cos(ut.az)),a=new C(Math.cos(ut.az),0,-Math.sin(ut.az)),o=Rs("pleine");Ke.add(o);let c=s.clone().addScaledVector(r,.7).addScaledVector(a,-.5);c.y=As(c)+Ka/2;let l=c.clone().addScaledVector(r,.4);l.y=c.y+.3;let u=new Ot().setFromEuler(new Cn(i?0:Math.PI,ft(+i,21)*3,0)),f=8+Math.round(ft(+i,22)*3)*2,h=t===0?0:1.2*ln(t,.45,1.4);t>0&&n&&performance.now()>ei&&(Mn="follow",Is(!1),uo(n));let d=!1;t>0&&window.SND&&SND.coinSpin(),await ti(h,p=>{o.position.lerpVectors(l,c,Gr(p));let x=Math.min(1,p/.84);o.position.y=cn(l.y,c.y,x)+2.5*4*x*(1-x)+(p>.84?.07*Math.sin((p-.84)/.16*Math.PI):0);let m=(1-Gr(p))*f*Math.PI;o.quaternion.copy(u).multiply(new Ot().setFromAxisAngle(new C(1,0,.2).normalize(),m)),yn.ambient&&p<.84&&Math.random()<.6&&St.glow.emit({at:o.position.clone(),n:1,color:"#ffe7a0",hdr:1.5,size:.05,speed:.1,grav:0,life:.35}),!d&&p>=.84&&(d=!0,t>0&&window.SND&&SND.coinLand(i),t>0&&(tr(.25),Zu(c.clone().setY(As(c)+.01),i?"#5fe08a":"#ff6a55",.7)))}),t>0&&$u(c.clone().setY(As(c)+.5),i?"PLEINE !":"VIDE\u2026",i?"#5fe08a":"#ff6a55",.34,1.4),Yn(1.8*Math.max(.5,t),()=>{ti(.3,p=>o.scale.setScalar(Math.max(.001,1-p)),()=>Ke.remove(o))})};var Si=null,Ya=[];function tE(i,e){if(!Si||hn()===0)return;let t=Tt[i],n=vb(i);if(!t||!n)return;let s=t.g.position.clone().setY(t.g.position.y+.45),r=Math.min(8,Math.abs(e));for(let a=0;a<r;a++){let o=e>0,c=o?s:n.clone().add(new C((ft(a,40)-.5)*.3,0,(ft(a,41)-.5)*.2)),l=o?n.clone().add(new C((ft(a,42)-.5)*.3,0,(ft(a,43)-.5)*.2)):s.clone().add(new C(0,.4,0));Ya.push({from:c,to:l,t:-a*.06,dur:.75+ft(a,44)*.2,h:1.1+ft(a,45)*.5,col:Math.abs(e)>=5&&a===0?Vu.o:Vu.y,spin:new C(ft(a,46),ft(a,47),ft(a,48)).normalize(),gain:o})}en.has(K0)||en.add(K0),ht()}var X0=new ot,j0=new Ot,fp=new C,Y0=new C;function K0(i){let e=0;for(let t=Ya.length-1;t>=0;t--){let n=Ya[t];if(n.t+=i,n.t>=n.dur){n.gain&&St.glow.emit({at:n.to,n:4,color:"#ffd34a",hdr:2,size:.05,speed:.8,life:.4}),Ya.splice(t,1);continue}}for(let t of Ya){let n=ln(t.t/t.dur,0,1);if(t.t<0)continue;fp.lerpVectors(t.from,t.to,el(n)),fp.y+=Math.sin(Math.PI*n)*t.h,j0.setFromAxisAngle(t.spin,n*9);let s=t.gain?1:1-n*.6;if(Y0.set(s,s,s),X0.compose(fp,j0,Y0),Si.setMatrixAt(e,X0),Si.setColorAt(e,t.col),e++,e>=48)break}return Si.count=e,Si.instanceMatrix.needsUpdate=!0,Si.instanceColor&&(Si.instanceColor.needsUpdate=!0),Ya.length>0}var Gc=null;function nE(){let i=new vt;i.visible=!1,Ke.add(i);let e=a=>new qt({uniforms:{uCol:{value:Et(a).multiplyScalar(2)},uA:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform vec3 uCol; uniform float uA; varying vec2 vUv; void main(){ float a = pow(clamp(vUv.y, 0., 1.), 1.5) * uA * .55; gl_FragColor = vec4(uCol, a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,transparent:!0,depthWrite:!1,blending:Pn,side:Zt}),t=new On(.75,2.6,24,1,!0);t.translate(0,-1.3,0),t.rotateZ(Math.PI/2);let n=new Ue(t,e("#ff2a2a")),s=new Ue(t,e("#3a7bff"));s.rotation.y=Math.PI;let r=new Ue(new Mr(.07,16,12),new tn({color:"#ffffff",toneMapped:!1}));i.add(n,s,r),Gc={g:i,a:n,b:s,bulb:r}}function J0(i,e,t,n=3){if(!Gc||hn()===0)return;let{g:s,a:r,b:a,bulb:o}=Gc;s.position.copy(i),s.visible=!0,r.material.uniforms.uCol.value.set(e).multiplyScalar(2),a.material.uniforms.uCol.value.set(t).multiplyScalar(2),Ni.position.copy(i).add(new C(0,.4,0));let c=0,l={};Gc.id=l,en.add(u=>{if(Gc.id!==l)return!1;c+=u;let f=c<.25?c/.25:c>n-.5?Math.max(0,(n-c)/.5):1;s.rotation.y+=u*7.5,r.material.uniforms.uA.value=f,a.material.uniforms.uA.value=f;let h=Math.floor(c*5)%2;return Ni.color.set(h?e:t),Ni.intensity=5*f,o.material.color.set(h?e:t).multiplyScalar(3),c>=n?(s.visible=!1,Ni.intensity=0,!1):!0})}function qu(i,e,t=10,n=1){hn()!==0&&(Ni.position.copy(i).add(new C(0,.8,0)),Ni.color.set(e),ti(n,s=>{Ni.intensity=t*(1-s)*(1-s)},()=>{Ni.intensity=0}))}var dp=i=>Tt[i]?Tt[i].g.position.clone():new C;function pp(i,e,t,n,s,r){return Ke.add(i),i.position.copy(e),ti(s,a=>{i.position.lerpVectors(e,t,el(a)),i.position.y+=Math.sin(Math.PI*a)*n,i.rotation.y=a*8,r&&Math.random()<.8&&St.glow.emit({at:i.position.clone(),n:1,color:r,hdr:2,size:.08,speed:.15,grav:.4,life:.45})},()=>Ke.remove(i))}Ve.event=(i,e,t)=>{if(!Ve.ok||hn()===0)return;let n=dp(e),s=Qt.colors[e]||"#ffd34a",r=n.clone().setY(n.y+.9);switch(i){case"hosp":{let a=It.hosp,o=Yt(a[0],a[1],Fi()+.55);Yn(.35,()=>{J0(o,"#ff2a2a","#ffe0e0",3.2),tr(.9)});break}case"jail":{let a=It.comico,o=Yt(a[0],a[1],Fi()+.55);Yn(.35,()=>{J0(o,"#ff2a2a","#3a7bff",3.2),tr(.9)});break}case"arrive":{let a=It.pos[59],o=Yt(a[0],a[1],Fi()+.1);Yn(.5,()=>{St.conf.burst(o,t===1?150:70,db,t===1?1.15:.85),St.glow.emit({at:o.clone().setY(o.y+.4),n:t===1?45:25,palette:["#ffd34a","#ff7aa2","#7fd6ff"],hdr:2,size:.09,speed:3,up:1.2,spreadY:1,life:1.1,grav:-2.5}),qu(o,"#ffd34a",5,1.4),tr(.4),$u(o.clone().setY(o.y+1.1),t===1?"1ER !":t+"E","#ffd34a",.5,1.8)}),Cb(t===1?7:t===2?4:3);break}case"deliver":St.glow.emit({at:r,n:40,color:"#ffd34a",hdr:2.4,size:.08,speed:2.2,up:.9,life:.9,grav:-2}),St.conf.burst(n.clone().setY(n.y+.3),45,["#ffd34a","#ffffff",s],.7),qu(n,"#ffd34a",4,.9);break;case"quizok":St.glow.emit({at:r,n:30,palette:["#7cf08a","#ffd34a","#ffffff"],hdr:2.3,size:.07,speed:1.8,up:1,life:.8}),Zu(n.clone().setY(Fi()+.01),"#7cf08a",.8);break;case"quizko":St.puff.emit({at:r,n:12,color:"#8d8478",size:.12,size1:.3,speed:.5,up:.8,life:.9,grav:.4,alpha:.6});break;case"buy":case"bar":{St.glow.emit({at:r,n:22,color:i==="bar"?"#ff9a3c":"#c58bff",hdr:2.2,size:.07,speed:1.4,up:1,life:.7});let a=vb(e,i==="bar"?.68:.3,i==="bar"?.13:.745);if(a){let o=i==="bar"?Rs("pleine"):zr(Iu[t]||"O1");i!=="bar"&&o.scale.setScalar(.6),pp(o,r,a,1.4,.8,i==="bar"?"#ff9a3c":"#c58bff")}break}case"steal":{let a=dp(t).setY(n.y+.7),o=zr("MI28");o.scale.setScalar(.55),pp(o,a,r.clone(),1.2,.7,"#ffd34a").then(()=>St.glow.emit({at:r,n:25,color:"#ffd34a",hdr:2.2,size:.07,speed:1.6,life:.7}));break}case"maurice":case"mauriceup":{let a=i==="maurice"?dp(t).setY(n.y+1.4):(jt.maurice.userData.base||n).clone(),o=Rs("vide");o.scale.setScalar(.8),pp(o,a,n.clone().setY(n.y+1.5),1,.7,"#ff7a1a");break}case"defi":St.glow.emit({at:r,n:26,palette:["#ff5a3a","#ffd34a"],hdr:2.3,size:.08,speed:1.8,up:1,life:.8}),tr(.25);break}};var Ts={};Ve.houses=i=>{if(!Ve.ok)return;let e=new Map((i||[]).map(([t,n])=>[String(t),n]));for(let t of Object.keys(Ts))e.get(t)!==Ts[t].n&&(Ke.remove(Ts[t].m),Ts[t].m.geometry.dispose(),Ts[t].m.material.map.dispose(),Ts[t].m.material.dispose(),delete Ts[t]);for(let[t,n]of e){if(Ts[t]||!It.pos[t])continue;let s=document.createElement("canvas");s.width=256,s.height=300;let r=s.getContext("2d"),a=Qt.colors[n]||"#888",o=new _r(s);o.colorSpace=Xt,o.anisotropy=ju||1;let c=h=>{r.clearRect(0,0,256,300),r.fillStyle="#2a1a12",r.beginPath(),r.arc(128,112,108,0,Math.PI*2),r.fill(),r.fillStyle=a,r.beginPath(),r.arc(128,112,100,0,Math.PI*2),r.fill(),r.save(),r.beginPath(),r.arc(128,112,88,0,Math.PI*2),r.clip(),h?r.drawImage(h,40,24,176,176):(r.fillStyle="#fff",r.font='400 110px "Lilita One"',r.textAlign="center",r.fillText(n[0],128,150)),r.restore(),r.fillStyle="#2a1a12",r.beginPath(),r.roundRect(6,206,244,82,18),r.fill(),r.fillStyle=a,r.beginPath(),r.roundRect(12,212,232,70,14),r.fill(),r.fillStyle="#fff",r.textAlign="center",r.textBaseline="middle";let d=40,p=("Chez "+n).toUpperCase();for(r.font=`400 ${d}px "Lilita One"`;r.measureText(p).width>216&&d>18;)d-=2,r.font=`400 ${d}px "Lilita One"`;r.lineWidth=6,r.strokeStyle="#2a1a12",r.strokeText(p,128,249),r.fillText(p,128,249),o.needsUpdate=!0,ht()};if(c(null),Qt.photos&&Qt.photos[n]){let h=new Image;h.onload=()=>c(h),h.src=Qt.photos[n]}let l=new Ue(new mn(48*Ut,56*Ut),new tt({map:o,transparent:!0,roughness:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),[u,f]=It.pos[t];l.rotation.x=-Math.PI/2,l.position.copy(Yt(u,f,Fi()+.003)),l.renderOrder=3,l.receiveShadow=!0,Ke.add(l),Ts[t]={n,m:l}}ht()};Ve.gold=i=>{if(!Ve.ok||!wn)return;if(i==null||!It.pos[i]){wn.visible=!1,ht();return}let e=It.pos[i];wn.position.copy(Yt(e[0],e[1],Fi()+.004)),wn.visible=!0,ht(),hn()>0&&St.glow.emit({at:wn.position.clone().setY(wn.position.y+.4),n:30,palette:["#ffd34a","#fff2b0","#ff9a1a"],hdr:2.6,size:.07,speed:1.4,up:1,life:.9})};Ve.target=(i,e)=>{if(!Ve.ok||hn()===0||!It.pos[e])return;let t=It.pos[e];Xn.position.copy(Yt(t[0],t[1],Fi()+.004)),Xn.userData.mat.color.set(Qt.colors[i]||"#ffffff").multiplyScalar(1.8),Xn.visible=!0,Xn.userData.name=i,Xn.userData.c=e,Xn.userData.until=performance.now()+9e3,Pp=0,ht()};var iE=new C,Z0=0,mp=0;function Ab(i){mp=Math.min(.1,Math.max(0,i-(Z0||i))),Z0=i,ir.value=i,Np&&Np(i),kr&&(kr.uniforms.uTime.value=i);for(let t of ub){let n=t.userData;t.material.opacity=(n.base+.25*Math.sin(i*n.sp+n.ph))*(.55+.6*fi.value)}for(let t of Bu){let n=t.userData;t.position.y=n.base+Math.sin(i*1.3+n.ph)*.025;let s=n.big&&Math.sin(i*13+n.ph)>.97?.55:1;t.material.color.setScalar((n.glow||1.05)*s)}for(let t of nr){let n=Tt[t];if(!(!n||!n.g.visible)){!n.hold&&Math.abs(n.g.scale.x-n.tsc)>.002&&n.g.scale.setScalar(yn.ambient?n.g.scale.x+(n.tsc-n.g.scale.x)*.12:n.tsc),n.sp.position.y=n.hy+n.lift+Math.sin(i*2.1+n.i*1.7)*.03;for(let s of n.ticks)s(i);if(mb[t]&&!n.fig3d&&BS(t),n.fig){let s=n.acts&&n.acts.run&&performance.now()<(n.runUntil||0);n.mixer&&(n.runW+=((s?1:0)-n.runW)*Math.min(1,mp*9),n.acts.run.setEffectiveWeight(n.runW),n.acts.run.timeScale=1.25,n.mixer.update(mp),n.runW>.01&&(ht(),Kc=!0));let a=(s?n.runYaw:Math.atan2(lt.position.x-n.g.position.x,lt.position.z-n.g.position.z)-n.g.rotation.y)-n.fig.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a)),n.fig.rotation.y+=a*(s?.3:.08),n.coin||(n.fig.scale.set(1,1+Math.sin(i*2.1+n.i*1.7)*.012,1),n.fig.rotation.z=Math.sin(i*1.3+n.i)*.018)}if(n.sp.rotation.y=Math.atan2(lt.position.x-n.g.position.x,lt.position.z-n.g.position.z)-n.g.rotation.y,n.sp.rotation.z=Math.sin(i*1.7+n.i)*.04+n.sq*.8,n.sqv||Math.abs(n.sq)>.001){let s=.016666666666666666;if(n.sqv+=(-n.sq*260-n.sqv*14)*s,n.sq+=n.sqv*s,Math.abs(n.sq)<.001&&Math.abs(n.sqv)<.01&&(n.sq=0,n.sqv=0),!n.anim){let r=1+n.sq;n.body.scale.set(1/Math.sqrt(r),r,1/Math.sqrt(r))}}}}if(jn.visible){co.uniforms.uA.value=Math.min(1,co.uniforms.uA.value+.05);let t=1+Math.sin(i*3)*.06;ui.scale.set(t,t,t),ku.opacity=.65+.3*Math.sin(i*3),jn.rotation.y=i*.6}if(Xn.visible){let t=Xn.userData;t.chev.position.y=.38+Math.sin(i*5)*.06,t.chev.rotation.y=i*2,t.bring.scale.setScalar(1+.15*Math.sin(i*6));let n=Sn&&Sn.players.find(s=>s.n===t.name);(performance.now()>t.until||n&&!Tt[t.name].anim&&String(n.pos)===String(t.c))&&(Xn.visible=!1)}if(wn&&wn.visible){let t=wn.userData;t.mug.position.y=.42+Math.sin(i*2.6)*.06,t.mug.rotation.y=i*1.6,t.gring.scale.setScalar(1+.12*Math.sin(i*4)),t.gring.material.opacity=.55+.3*Math.sin(i*4),yn.ambient&&Math.random()<.3&&St.glow.emit({at:wn.position.clone().setY(wn.position.y+.5),n:1,palette:["#ffd34a","#fff2b0"],hdr:2.4,size:.05,size1:.004,speed:.35,up:1,grav:-.2,life:.8})}jt.missions.children.forEach(t=>{let n=t.userData.float;if(!n)return;t.position.y=n.y+Math.sin(i*1.8+n.ph)*.05;let s=lt.position.x-t.position.x,r=lt.position.z-t.position.z,a=lt.position.y-t.position.y;t.rotation.y=Math.atan2(s,r)+Math.sin(i*.8+n.ph)*.18,t.rotation.x=Math.min(1.25,Math.max(.35,Math.atan2(Math.hypot(s,r),Math.max(.01,a))))});let e=jt.maurice;e&&e.visible&&e.userData.base&&(e.position.copy(e.userData.base),e.position.y+=Math.sin(i*2.4)*.05,e.rotation.set(.35,i*2.2,0),yn.ambient&&Math.random()<.35&&St.glow.emit({at:e.position.clone().setY(e.position.y-.02),n:1,palette:["#ff7a1a","#ffcf3a"],hdr:2.2,size:.06,size1:.005,speed:.15,up:1,grav:1.2,life:.55}));for(let t of nr){let n=Tt[t];n&&n.mau.visible&&(n.mau.rotation.y=i*2.5,yn.ambient&&Math.random()<.25&&St.glow.emit({at:n.mau.getWorldPosition(iE).clone(),n:1,palette:["#ff7a1a","#ffcf3a"],hdr:2.2,size:.05,size1:.005,speed:.12,up:1,grav:1.2,life:.5}))}}var io=[],Yc;Ve.fx=(i,e,t)=>{if(!Ve.ok||!Yc)return;let n=performance.now(),s=/^[+-]\d+$/.test(e)?+e:null;s!==null&&tE(i,s);let r=s!==null&&io.find(o=>o.name===i&&o.num!==null&&Math.sign(o.num)===Math.sign(s)&&n-o.t0<400);if(r){r.num+=s,r.el.textContent=(r.num>0?"+":"")+r.num,r.t0=n,ht();return}let a=document.createElement("div");a.className="fx3 "+(t||""),t==="emo"&&e[0]==="<"?a.innerHTML=e:a.textContent=e,Yc.appendChild(a),io.push({el:a,name:i,num:s,t0:n}),ht()};var kc=new C;function sE(){let i=performance.now();for(let e=io.length-1;e>=0;e--){let t=io[e],n=(i-t.t0)/1700;if(n>=1){t.el.remove(),io.splice(e,1);continue}let s=Tt[t.name];if(!s)continue;kc.copy(s.g.position),kc.y+=1.6+n*.55,kc.project(lt);let r=(kc.x*.5+.5)*kn.clientWidth,a=(-kc.y*.5+.5)*kn.clientHeight,o=n<.18?Vr(n/.18):1,c=n<.18?(1-n/.18)*-8:0;t.el.style.transform=`translate(${r}px,${a}px) translate(-50%,-50%) scale(${o}) rotate(${c}deg)`,t.el.style.opacity=n>.72?(1-n)/.28:1}}function rE(i="#bf9c6a"){return Kn(256,256,(e,t,n)=>{e.fillStyle=i,e.fillRect(0,0,t,n);let s=(r=>()=>(r=r*16807%2147483647)/2147483647)(11);for(let r=0;r<n;r+=16){let a=r/16%2?0:14;for(let o=-a;o<t;o+=28+s()*8){let c=52+s()*22;e.fillStyle=`hsl(${32+s()*8},${28+s()*14}%,${c}%)`,e.fillRect(o+1.5,r+1.5,26,13)}e.fillStyle="rgba(70,55,40,.35)",e.fillRect(0,r,t,1.5)}for(let r=0;r<90;r++)e.fillStyle=`rgba(${s()<.5?"60,70,40":"40,30,20"},${.05+s()*.12})`,e.beginPath(),e.arc(s()*t,s()*n,2+s()*9,0,7),e.fill()})}function so(i,e,t,n={}){let s=i.clone();return s.wrapS=s.wrapT=Ci,s.repeat.set(e,t),s.needsUpdate=!0,new tt({map:s,roughness:.92,...n})}function $0(i,e,t){let n=new vt,s=new Ue(new qe(i,e,i),so(t,1,e/i*1.1));s.position.y=e/2,n.add(s);let r=i*.26,a=new Ue(new qe(i*1.12,r,i*1.12),so(t,1.1,.3));a.position.y=e+r/2-.004,n.add(a);let o=new qe(i*.2,i*.16,i*.2),c=so(t,.3,.25);for(let u=0;u<4;u++)for(let f of[-1,1]){let h=-i*.45+u*i*.3;for(let[d,p]of[[h,f*i*.46],[f*i*.46,h]]){let x=new Ue(o,c);x.position.set(d,e+r+i*.07,p),n.add(x)}}let l=new tt({color:"#2a2018",roughness:1});for(let u=0;u<3;u++)for(let[f,h,d]of[[0,i/2+.001,0],[i/2+.001,0,Math.PI/2]]){let p=new Ue(new mn(i*.1,i*.32),l);p.position.set(f,e*(.35+u*.2),h),p.rotation.y=d,n.add(p)}return n.traverse(u=>{u.isMesh&&(u.castShadow=!0,u.receiveShadow=!0)}),n}function Q0(i,e,t,n){let s=new On(Math.SQRT1_2,1,4,1);s.rotateY(Math.PI/4),s.scale(i,t,e),s.translate(0,t/2,0);let r=new Ue(s,new tt({color:n,roughness:.8,flatShading:!0}));return r.castShadow=!0,r}function aE(i,e){let t=new vt,n=Zi(i,e);t.position.copy(Yt(i,e,Lt-.01)),Ke.add(t);let s=rE(),r=[],a=.27;for(let b=0;b<14;b++){let _=b/14*Math.PI*2,y=a*(1+.18*Math.sin(b*1.7)+.1*Math.cos(b*3.1));r.push(new Ee(Math.cos(_)*y*1.25,Math.sin(_)*y*.8))}let o=new Ii(r),c=new Vs(r.map(b=>b.clone().multiplyScalar(.9)).reverse());o.holes.push(c);let l=new Ws(o,{depth:.055,bevelEnabled:!1});l.rotateX(-Math.PI/2);let u=new Ue(l,so(s,6,.7));u.castShadow=!0,u.receiveShadow=!0,t.add(u);let f=new Ue(new tc(new Ii(r.map(b=>b.clone().multiplyScalar(.9)))),new tt({color:"#7c8c4a",roughness:1}));f.rotation.x=-Math.PI/2,f.position.y=.03,f.receiveShadow=!0,t.add(f);let h=$0(.13,.44,s);h.position.set(.13,.03,-.02),t.add(h);let d=$0(.1,.36,s);d.position.set(-.16,.03,.01),d.rotation.y=.12,t.add(d);let p=new Ue(new qe(.16,.07,.09),so(s,1.4,.6));p.position.set(-.02,.065,.05),p.castShadow=!0,p.receiveShadow=!0,t.add(p);let x=Q0(.18,.11,.06,"#9a4a32");x.position.set(-.02,.1,.05),t.add(x);let m=new Ue(new qe(.08,.05,.07),so(s,.8,.5));m.position.set(.02,.055,-.1),m.castShadow=!0,t.add(m);let g=Q0(.1,.09,.045,"#a65535");return g.position.set(.02,.08,-.1),t.add(g),t.userData={base:n},t}function oE(){return Kn(1024,512,(i,e,t)=>{i.fillStyle="#d9d0bd",i.fillRect(0,0,e,t);let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"rgba(255,255,255,.08)"),n.addColorStop(1,"rgba(60,50,40,.15)"),i.fillStyle=n,i.fillRect(0,0,e,t),i.fillStyle="#c9b48f",i.fillRect(0,0,26,t),i.fillRect(e-26,0,26,t);for(let s=0;s<t;s+=26)i.fillStyle="rgba(120,100,70,.25)",i.fillRect(0,s,26,2),i.fillRect(e-26,s,26,2);i.fillStyle="#c6b38e",i.fillRect(0,176,e,10),i.fillRect(0,326,e,8);for(let[s,r]of[[40,120],[196,116]])for(let a=0;a<6;a++){let o=74+a*150;i.fillStyle="#b9a47e",i.fillRect(o-7,s-7,82,r+14),i.fillStyle="#f4f1ea",i.fillRect(o,s,68,r*.52);for(let c=0;c<7;c++)i.fillStyle="rgba(0,0,0,.07)",i.fillRect(o,s+c*r*.075,68,2);i.fillStyle="#3c4652",i.fillRect(o+4,s+r*.52,60,r*.46),i.fillStyle="#e8e4da",i.fillRect(o+32,s+r*.52,4,r*.46),i.fillStyle="#2d2a28",i.fillRect(o-4,s+r-12,76,10);for(let c=0;c<9;c++)i.fillStyle=["#e6334a","#ff6f8a","#cf2140","#3f8f3a"][(c+a)%4],i.beginPath(),i.arc(o+2+c*8,s+r-14+c%2*3,6,0,7),i.fill()}i.fillStyle="#e9e1cf",i.fillRect(300,160,424,34),i.strokeStyle="#8a7350",i.lineWidth=3,i.strokeRect(300,160,424,34),i.fillStyle="#5a4630",i.font='700 26px Georgia, "Times New Roman", serif',i.textAlign="center",i.textBaseline="middle",i.fillText("GRAND HOTEL MAURY",512,178),i.fillStyle="#2f3338",i.fillRect(0,336,e,34);for(let[s,r,a]of[[150,220,"Grand Caf\xE9"],[512,260,"GRAND HOTEL MAURY"],[874,220,"Grand Caf\xE9"]])i.fillStyle="#6d5878",i.fillRect(s-r/2,339,r,28),i.fillStyle="#ffffff",i.font=s===512?"700 18px Georgia, serif":"italic 700 22px Georgia, serif",i.fillText(a,s,354);i.fillStyle="#2b2a2a",i.fillRect(0,370,e,t-370);for(let s=0;s<7;s++){let r=30+s*140,a=i.createLinearGradient(0,380,0,t);a.addColorStop(0,"#f6c66b"),a.addColorStop(1,"#a8652a"),i.fillStyle=a,i.fillRect(r,384,110,t-394),i.fillStyle="rgba(40,30,20,.6)",i.fillRect(r+53,384,4,t-394),i.fillRect(r,430,110,3)}})}function cE(){return Kn(256,512,(i,e,t)=>{i.fillStyle="#d3c9b4",i.fillRect(0,0,e,t);for(let n of[50,200])i.fillStyle="#b9a47e",i.fillRect(90,n-6,76,120),i.fillStyle="#f4f1ea",i.fillRect(96,n,64,60),i.fillStyle="#3c4652",i.fillRect(100,n+60,56,50);i.fillStyle="#2f3338",i.fillRect(0,336,e,34),i.fillStyle="#2b2a2a",i.fillRect(0,370,e,t-370)})}function lE(i,e,t,n){let s=i/2,r=e/2,a=s-n,o=r-n,c=[[-s,0,-r],[s,0,-r],[s,0,r],[-s,0,r],[-a,t,-o],[a,t,-o],[a,t,o],[-a,t,o]],l=[[3,2,6,7],[2,1,5,6],[1,0,4,5],[0,3,7,4],[7,6,5,4]],u=[];for(let[h,d,p,x]of l)for(let m of[h,d,p,h,p,x])u.push(...c[m]);let f=new gt;return f.setAttribute("position",new Je(u,3)),f.computeVertexNormals(),f}function hE(i,e,t){let n=new vt;n.position.copy(Yt(i,e,Lt-.004)),n.rotation.y=qi.degToRad(t),Ke.add(n);let s=.48,r=.2,a=.22,o=new tt({map:oE(),roughness:.85}),c=new tt({map:cE(),roughness:.85}),l=new tt({color:"#cfc4ad",roughness:.9}),u=new Ue(new qe(s,a,r),[c,c,l,l,o,l]);u.position.y=a/2,n.add(u);let f=new tt({color:"#4b5059",roughness:.55,metalness:.15,flatShading:!0}),h=new Ue(lE(s+.01,r+.01,.085,.045),f);h.position.y=a,n.add(h);let d=new tt({color:"#e9e3d6",roughness:.7}),p=new tt({color:"#39424d",roughness:.25,metalness:.3,emissive:"#ffb04a",emissiveIntensity:0});for(let M=0;M<5;M++){let v=-s/2+.06+M*(s-.12)/4,E=new Ue(new qe(.04,.045,.035),d);E.position.set(v,a+.04,r/2-.02),n.add(E);let L=new Ue(new mn(.026,.03),p);L.position.set(v,a+.038,r/2-.002),n.add(L);let P=new Ue(new _t(0,.03,.022,4,1),f);P.rotation.y=Math.PI/4,P.scale.set(1,1,.7),P.position.set(v,a+.073,r/2-.02),n.add(P)}for(let M of[-s/2+.03,s/2-.03]){let v=new Ue(new qe(.028,.07,.05),new tt({color:"#a39274",roughness:.9}));v.position.set(M,a+.07,0),n.add(v)}let x=new Ue(new qe(s+.02,.012,.05),new tt({color:"#4a5058",roughness:.4,metalness:.3}));x.position.set(0,a*.3,r/2+.022),n.add(x);let m=new Ue(new qe(.012,.09,.03),new tt({color:"#24302a",emissive:"#ffd34a",emissiveIntensity:0}));m.position.set(s/2-.005,a*.62,r/2+.02),n.add(m);let g=new tt({color:"#a2968a",roughness:.8}),b=new tt({color:"#3b3833"});for(let M=0;M<4;M++){let v=new vt;v.position.set(-s/2+.07+M*(s-.14)/3,0,r/2+.085);let E=new Ue(new On(.058,.022,4),g);E.rotation.y=Math.PI/4,E.position.y=.086,v.add(E);let L=new Ue(new _t(.003,.003,.085,5),b);L.position.y=.042,v.add(L);let P=new Ue(new _t(.016,.016,.02,8),new tt({color:"#25252a",roughness:.5}));P.position.set(.03,.01,.015),v.add(P),n.add(v)}let _=Kn(256,320,(M,v,E)=>{M.fillStyle="#8a5a32",M.fillRect(0,0,v,E),M.fillStyle="#25302b",M.fillRect(14,14,v-28,E-28),M.textBaseline="middle",M.textAlign="center",M.fillStyle="#ffe27a",M.font='400 42px "Lilita One", sans-serif',M.fillText("ARRIV\xC9E",v/2,58),M.fillStyle="rgba(255,255,255,.5)",M.fillRect(40,88,v-80,3),M.font='400 40px "Lilita One", sans-serif',[["1er","+20"],["2e","+12"],["3e","+6"],["4e","+3"]].forEach(([L,P],U)=>{let V=124+U*50;M.textAlign="left",M.fillStyle="#f2efe6",M.fillText(L,40,V),M.textAlign="right",M.fillStyle="#9be07a",M.fillText(P,v-40,V)})}),y=new tt({map:_,roughness:.8}),S=new vt;for(let M of[-1,1]){let v=new Ue(new mn(.064,.08),y);v.position.set(0,.038,M*.012),v.rotation.x=M*.26,M<0&&(v.rotation.y=Math.PI),S.add(v)}return S.position.set(-s/2+.03,0,r/2+.045),S.rotation.y=.5,n.add(S),n.traverse(M=>{M.isMesh&&(M.castShadow=!0,M.receiveShadow=!0)}),Ji.cafeGlass=[p,m.material],n}var Cu=[],eb={mercadial:.6},uE={quad:"#8d6d49"},Lp={},Rb={mairie:"MAIRIE",piscine:"PISCINE",vgym:"VIEUX GYMNASE",ngym:"NOUVEAU GYMNASE",lycee:"LYC\xC9E JEAN LUR\xC7AT",college:"COLL\xC8GE JEAN LUR\xC7AT",shopi:"SHOPI",spar:"SPAR",stade:"STADE MUNICIPAL",tennis:"TENNIS CLUB",halle:"MARCH\xC9 DU DIMANCHE",jardin:"JARDIN PUBLIC",mercadial:"PLACE DU MERCADIAL",quad:"LE QUAD DE GARO"},fE={mairie:["#f4ecd8","#3b2a1c"],piscine:["#1f8fd6","#ffffff"],vgym:["#2f6fb3","#ffffff"],ngym:["#f08a3c","#ffffff"],lycee:["#2d3a4a","#ffd166"],college:["#7a2e3a","#ffe8c2"],shopi:["#7d3fb8","#ffffff"],spar:["#2f8f4e","#ffffff"],stade:["#c8343a","#ffffff"],tennis:["#2f7a4a","#ffffff"],halle:["#b8502f","#fff3d6"],jardin:["#2f5a3a","#ffffff"],mercadial:["#2a4c8c","#ffffff"],quad:["#c8322a","#ffffff"]},Qa={spar:["img/spar_logo.webp?v=1",1280/204]};function dE(i){let t={},n=Kn(1024,1024,(s,r)=>{s.font='400 40px "Lilita One", sans-serif',s.textBaseline="middle",s.textAlign="center",i.filter(o=>!Qa[o]).forEach((o,c)=>{let l=Rb[o],[u,f]=fE[o]||["#333","#fff"],h=Math.min(r-8,s.measureText(l).width+44),d=c*64;s.fillStyle=u,s.fillRect(0,d+2,h,60),s.strokeStyle="rgba(0,0,0,.35)",s.lineWidth=4,s.strokeRect(2,d+4,h-4,56),s.fillStyle=f,s.fillText(l,h/2,d+32+2,h-30),t[o]={u0:0,u1:h/r,v0:1-(d+64)/1024,v1:1-d/1024,ar:h/64}});let a=i.filter(o=>!Qa[o]).length*64;i.filter(o=>Qa[o]).forEach(o=>{let[c,l]=Qa[o],u=128,f=Math.min(r,Math.round(u*l)),h=a;a+=u,s.fillStyle="#ffffff",s.fillRect(0,h,f,u),t[o]={u0:0,u1:f/r,v0:1-(h+u)/1024,v1:1-h/1024,ar:f/u};let d=new Image;d.onload=()=>{s.drawImage(d,0,h,f,u),n&&(n.needsUpdate=!0)},d.src=c})});return n.anisotropy=ju||4,{tex:n,rows:t}}function pE(){let i=Ct&&Ct.places;if(!i||!i.length)return;let e={solid:[],glass:[],water:[],sign:[],fall:[],pool:[],metal:[]},t=null,n=dE(i.map(N=>N[0]).filter(N=>Rb[N])),s=new ot,r=new ot,a=new Ot,o=new C,c=new Cn,l=new C(1,1,1),u=(N,D)=>{let B=Et(D),H=N.attributes.position.count,G=new Float32Array(H*3);for(let q=0;q<H;q++)G[q*3]=B.r,G[q*3+1]=B.g,G[q*3+2]=B.b;return N.setAttribute("color",new Pt(G,3)),N},f=(N,D,B,H,G,q,O=0,z=0,Z=0)=>{let Q=D.index?D.toNonIndexed():D;return Q!==D&&D.dispose(),N!=="sign"&&N!=="fall"&&N!=="pool"&&Q.deleteAttribute("uv"),r.compose(o.set(H,G,q),a.setFromEuler(c.set(z,O,Z,"YXZ")),l),r.premultiply(s),Q.applyMatrix4(r),B&&u(Q,B),e[N].push(Q),Q},h=(N,D,B,H,G,q,O,z=0,Z="solid")=>f(Z,new qe(N,D,B),H,G,q+D/2,O,z),d=(N,D,B,H,G,q,O,z,Z="solid",Q=0,ce=Math.PI*2,ee=0)=>f(Z,new _t(N,D,B,H,1,!1,Q,ce),G,q,O+B/2,z,ee),p=(N,D,B,H,G)=>f("solid",new ri(N,0),D,B,H,G,B*1.7+G),x=(N,D)=>{let B=new gt;return B.setAttribute("position",new Je(N,3)),B.computeVertexNormals(),f("solid",B,D,0,0,0)},m=(N,D,B,H,G,q,O,z="gable",Z=0)=>{let Q=N/2,ce=D/2,ee=z==="hip"?Math.max(0,Q-ce*.9):Q,xe=[],Te=(he,Oe,ne,ie)=>xe.push(...he,...Oe,...ne,...he,...ne,...ie);z==="shed"?(Te([-Q,0,ce],[Q,0,ce],[Q,B,-ce],[-Q,B,-ce]),xe.push(-Q,0,ce,-Q,B,-ce,-Q,0,-ce,Q,0,ce,Q,0,-ce,Q,B,-ce),Te([-Q,0,-ce],[Q,0,-ce],[Q,B,-ce],[-Q,B,-ce].slice())):(Te([-Q,0,ce],[Q,0,ce],[ee,B,0],[-ee,B,0]),Te([Q,0,-ce],[-Q,0,-ce],[-ee,B,0],[ee,B,0]),xe.push(Q,0,ce,Q,0,-ce,ee,B,0,-Q,0,-ce,-Q,0,ce,-ee,B,0));let fe=new gt;return fe.setAttribute("position",new Je(xe,3)),fe.computeVertexNormals(),f("solid",fe,H,G,q,O,Z)},g=(N,D,B,H,G,q=0)=>{let O=n.rows[N];if(!O)return;let z=new mn(D*O.ar,D),Z=z.attributes.uv;for(let Q=0;Q<Z.count;Q++)Z.setXY(Q,Z.getX(Q)?O.u1:O.u0,Z.getY(Q)?O.v1:O.v0);f("sign",z,null,B,H,G,q)},b=(N,D,B=1,H="#4a8a3c")=>{h(.5*B,2*B,.5*B,"#6b4a2f",N,0,D),p(1.9*B,H,N,2.9*B,D),p(1.2*B,H,N+.9*B,2.3*B,D+.4*B)},_=(N,D,B,H,G,q=0)=>h(H,G,.35,null,N,D,B,q,"glass"),y=(N,D,B,H,G,q,O,z)=>{let Z=new Aa(1,1),Q=Z.attributes.position;for(let ce=0;ce<Q.count;ce++){let ee=Q.getX(ce),xe=Q.getY(ce),Te=Q.getZ(ce),fe=1+.22*Math.sin(ee*3.1+z)*Math.cos(xe*2.7+z*1.3)+.12*Math.sin(Te*4.3+z*2.1);Q.setXYZ(ce,ee*N*fe,xe*D*fe,Te*B*fe)}return Z.computeVertexNormals(),f("solid",Z,H,G,q,O,z*.7)},S=(N,D,B,H,G,q,O,z,Z)=>{let Q=N/2,ce=D/2,ee=Q-H,xe=ce-H,Te=[],fe=(Oe,ne,ie,re)=>Te.push(...Oe,...ne,...ie,...Oe,...ie,...re);fe([-Q,0,ce],[Q,0,ce],[ee,B,xe],[-ee,B,xe]),fe([Q,0,-ce],[-Q,0,-ce],[-ee,B,-xe],[ee,B,-xe]),fe([Q,0,ce],[Q,0,-ce],[ee,B,-xe],[ee,B,xe]),fe([-Q,0,-ce],[-Q,0,ce],[-ee,B,xe],[-ee,B,-xe]);let he=new gt;he.setAttribute("position",new Je(Te,3)),he.computeVertexNormals(),f("solid",he,q,O,z,Z),m(N-2*H,D-2*H,G,q,O,z+B,Z,"hip")},M=(N,D,B,H,G,q,O=0,z="solid")=>f(z,new _t(N,N,D,8,1,!1,Math.PI/2,Math.PI),B,H,G,q,O,Math.PI/2),v={eglise(){let N="#dcbc85",D="#cdaa73",B="#8a4b35",H="#5f6964";h(30,.5,20,"#d9cdb3",0,-.4,0),h(20,8.5,9.5,N,-2,0,-2),m(20.8,10.4,3.4,B,-2,8.5,-2),h(17,4.6,4,D,-3.5,0,4.75),m(17.6,4.6,1.9,"#9a5638",-3.5,4.6,4.85,"shed"),d(4.4,4.4,7,10,D,-12,0,-2,"solid",Math.PI,Math.PI),f("solid",new On(4.9,2.8,10,1,!1,Math.PI,Math.PI),B,-12,8.4,-2);let G=11.8,q=-2;h(7.6,19,7.6,N,G,0,q),h(8.2,.6,8.2,D,G,12.6,q),h(8.6,.9,8.6,"#e6cfa0",G,19,q);for(let[O,z,Z]of[[3.85,0,Math.PI/2],[-3.85,0,Math.PI/2],[0,3.85,0],[0,-3.85,0]])h(2.4,3.2,.3,"#2b2420",G+O,14.4,q+z,Z),M(1.2,.3,"#2b2420",G+O,17.6,q+z,Z);h(.3,5.2,3.2,"#2b2420",G+3.85,0,q),M(1.6,.32,"#2b2420",G+3.86,5.2,q,Math.PI/2),f("solid",new On(4.3,10.5,8),H,G,19.9+5.25,q,Math.PI/8);for(let O of[-1,1])for(let z of[-1,1])f("solid",new On(.75,2.6,6),H,G+O*3.5,19.9+1.3,q+z*3.5);h(.35,2.4,.35,"#3a3330",G,30.4,q),h(1.4,.32,.32,"#3a3330",G,31.8,q);for(let O of[-10.5,-6,-1.5,3])_(O,1.3,6.8,1.1,2.3),M(.55,.35,null,O,3.6,6.8,0,"glass");for(let O of[-9.5,-4,1.5,6])_(O,6.8,2.8,1,1.2),_(O,3.4,-6.8,1.2,3.2),M(.6,.35,null,O,6.6,-6.8,0,"glass");b(-10,8.6,.9,"#6b3a4a"),b(-3,8.8,.9),b(4,8.6,.9,"#6b3a4a")},quad(){let N="#d0322a",D="#a82720",B="#1d1e21",H="#3a3e44",G="#a7adb4",q="#6d4c2e";h(21,.6,12.4,"#a07e57",0,-.45,0),h(21.6,.3,13,"#8a6b48",0,-.5,0);for(let z of[-2.5,2.5])for(let Z=0;Z<7;Z++)h(2.2,.03,.9,"#86664a",-9+Z*3,.15,z+Math.sin(Z)*.3,.1*Math.sin(Z*2));for(let z=0;z<9;z++)y(.35+z%3*.12,.2,.3,["#b9ad98","#9d927f","#c7bca6"][z%3],-9.5+z*2.3,.15,(z%2?5.4:-5.5)+z%3*.2,z);let O=(z,Z,Q,ce,ee,xe=0,Te=0,fe=0)=>f("solid",z,Z,Q,ce+.15,ee,xe,Te,fe);for(let[z,Z]of[[3.3,2.45],[3.3,-2.45],[-3.1,2.45],[-3.1,-2.45]]){O(new _t(1.3,1.3,1.15,16),B,z,1.3,Z,0,Math.PI/2),O(new _t(.68,.68,1.2,10),G,z,1.3,Z,0,Math.PI/2),O(new _t(.25,.25,1.24,6),H,z,1.3,Z,0,Math.PI/2);for(let Q=0;Q<14;Q++){let ce=Q/14*Math.PI*2;O(new qe(.34,.24,1.2),"#151517",z+Math.cos(ce)*1.32,1.3+Math.sin(ce)*1.32,Z,0,0,ce+Math.PI/2)}O(new ri(.28,0),q,z+.6,.55,Z+(Z>0?.5:-.5))}O(new qe(7.4,.45,2.2),H,0,1.45,0),O(new qe(2,1.15,1.7),"#555a61",.1,1.55,0),O(new _t(.35,.35,1.9,8),G,.1,2.1,0,0,Math.PI/2);for(let[z,Z]of[[2.2,3.3],[-2,-3.1]])for(let Q of[-1,1])O(new qe(.18,.18,2.2),B,(z+Z)/2,1.3,Q*1.3,0,0,0),O(new _t(.13,.13,1.4,6),"#e0b72e",Z+(z>0?-.45:.45),2.1,Q*1.55,0,0,z>0?.35:-.35);for(let z of[-1,1])O(new qe(2,.14,.95),"#2a2c30",-.1,1.75,z*1.65);O(new _t(.22,.26,2.4,8),G,-3.4,2.15,-1.3,0,0,Math.PI/2-.1),O(new _t(.15,.15,.3,8),B,-4.65,2.25,-1.3,0,0,Math.PI/2),O(new qe(3,.42,5.9),N,3.25,2.75,0,0,0,.08);for(let z of[-1,1])O(new qe(2.6,.9,.35),D,3.3,2.45,z*2.85,0,0,.1);O(new qe(1.5,1.05,2.7),N,4.6,2.2,0,0,0,-.35);for(let z of[-1,1])O(new qe(.2,.42,.62),"#fff4c8",5.28,2.35,z*.75,0,0,-.35),h(.15,.38,.55,null,5.33,2.18,z*.75,0,"glass");O(new qe(3.1,.42,5.9),N,-3.15,2.75,0,0,0,-.06);for(let z of[-1,1])O(new qe(2.7,.9,.35),D,-3.15,2.45,z*2.85,0,0,-.08);O(new qe(2.5,1.15,2.1),N,1,2.75,0,0,0,-.1),O(new qe(.9,.2,1.4),B,1.1,3.4,0,0,0,-.1),O(new qe(3.2,.55,1.7),B,-1.25,3.05,0),O(new qe(3.1,.2,1.8),"#2b2b2e",-1.25,2.85,0);for(let[z,Z]of[[-3.6,1.2],[3.6,-1.3],[-2.6,-2.6],[2.8,2.7]])O(new qe(.5,.12,.4),q,z,2.98,Z);for(let z of[3.4,-3.3]){for(let Z of[-1,1])O(new qe(2.2,.12,.12),B,z,3.15,Z*1.9);for(let Z of[-1.05,0,1.05])O(new qe(.12,.12,3.9),B,z+Z,3.15,0);for(let[Z,Q]of[[-.9,-1],[-.9,1],[.9,-1],[.9,1]])O(new qe(.12,.45,.12),B,z+Z,2.85,Q*1.9)}for(let z of[-1,1])O(new qe(.14,1.2,.14),B,5.55,1.75,z*.95,0,0,-.25);O(new qe(.14,.14,2.1),B,5.7,2.35,0),O(new qe(.14,.14,2.1),B,5.45,1.3,0);for(let z of[-1,1])O(new qe(.12,.25,.45),"#ff3b30",-4.72,2.62,z*2.2);for(let[z,Z]of[[3.25,.08],[-3.15,-.06]])for(let Q of[-1,1])O(new qe(2.4,.1,.05),"#f4f1ea",z,2.55,Q*3.04,0,0,Z);O(new _t(.13,.13,1.6,6),H,2.05,3.55,0,0,0,.32),O(new qe(.16,.16,3.4),G,1.8,4.3,0),O(new qe(.5,.2,.2),G,1.95,4.22,0);for(let z of[-1,1])O(new _t(.14,.14,.7,6),B,1.8,4.3,z*1.75,0,Math.PI/2),O(new _t(.03,.03,.7,4),B,1.75,4.65,z*1.35,0,0,.2),O(new qe(.06,.22,.38),H,1.68,5,z*1.4);O(new qe(.7,.55,1.1),N,2.2,4,0,0,0,-.2),h(.1,.3,.7,null,2.58,4,0,0,"glass"),h(2.2,1.9,2.2,"#b07a45",-7.2,0,3.4,.3);for(let z of[.1,.9,1.7])h(2.28,.18,2.28,"#8d5c31",-7.2,z,3.4,.3);f("solid",new qe(2.9,.18,.3),"#8d5c31",-7.2,1.05,3.4+.05,.3,0,.72),p(.62,"#f2c230",-7.2,2.4,3.4),h(.62,.2,.5,"#2a2c30",-6.95,2.3,3.75,.3),h(1.1,1.4,.7,"#c62a22",-7.4,0,-3.6,-.2),h(.25,.3,.25,"#d9b23a",-7.6,1.4,-3.6,-.2),h(.6,.15,.14,"#c62a22",-7.25,1.55,-3.6,-.2),d(.08,.08,2.4,5,"#6b4a2f",8.4,0,4.6),g("quad",.55,8.4,2.55,4.68,0)},mercadial(){let N="#dccfb2",D="#cbb998",B="#a8917a",H="#cdb48a",G="#4a3324",q="#c98a63",O="#efe6d4",z="#f3f0ea",Z="#9a5d45",Q="#5d646f",ce="#23262b";h(50.4,.7,38.4,"#b5a283",0,-.7,0);let ee=(re,ve,I,we,Ne,Ie,se,Be,Fe=!0)=>{let Ce=se.map(()=>[]),R=.07,T=Be,K=()=>(T=T*16807%2147483647)/2147483647;for(let ye=0,de=ve;de<we-.01;ye++,de+=Ie){let Me=Fe&&ye%2?Ne/2:0;for(let Pe=re-Me;Pe<I-.01;Pe+=Ne){let ue=Math.max(re,Pe)+R/2,me=Math.min(I,Pe+Ne)-R/2,He=de+R/2,F=Math.min(we,de+Ie)-R/2;if(me-ue<.08||F-He<.08)continue;let ge=.02+K()*.03;Ce[Math.floor(K()*se.length)].push(ue,ge,He,ue,ge,F,me,ge,F,ue,ge,He,me,ge,F,me,ge,He)}}Ce.forEach((ye,de)=>{ye.length&&x(ye,se[de])})},xe=["#e4d9c2","#dbcfb4","#e9e0cc","#d3c6a9","#ded2b9"],Te=["#a8917a","#9a846e","#b49e85","#8e7965","#a38a70"];ee(-24.2,-12.5,13.7,15.6,1.3,.65,xe,7),ee(17.1,-12.5,24.2,15.6,1.3,.65,xe,11),ee(13.7,-12.5,17.1,15.6,.6,.6,Te,13),ee(-24.2,15.6,24.2,19.2,.6,.6,Te,17),ee(-24.2,-19.2,24.2,-12.5,.6,.6,Te,19);let fe=(re,ve,I)=>{let we=Math.cos(I),Ne=Math.sin(I);return(Ie,se)=>[re+we*Ie+Ne*se,ve-Ne*Ie+we*se]},he=re=>{let{x:ve,z:I,w:we,d:Ne,ry:Ie=0,H:se,wall:Be,gH:Fe=0,gC:Ce=H,rh:R=3.2,rc:T=Z,rk:K="gable",cols:ye=2,rows:de=2,shut:Me=z,tim:Pe=null,jet:ue=0,dorm:me=0,chim:He=0,awn:F=0,bal:ge=!1,shop:$=!0,arches:Se=0}=re,_e=fe(ve,I,Ie),Re=Ne/2;if(Fe){let[je,Le]=_e(0,0);h(we,Fe,Ne,Ce,je,0,Le,Ie)}{let[je,Le]=_e(0,ue/2);h(we,se-Fe,Ne+ue,Be,je,Fe,Le,Ie),m(we+.7,Ne+ue+.8,R,T,je,se,Le,K,Ie)}let Ge=Fe,it=(se-Ge)/de,De=Math.min(1.15,we/ye*.42),st=[];for(let je=0;je<de;je++)for(let Le=0;Le<ye;Le++){let Ze=-we/2+(Le+.5)*we/ye,bt=Ge+je*it+it*.24,Ht=it*.52;st.push(Ze);let[di,$i]=_e(Ze,Re+ue);if(_(di,bt,$i,De,Ht,Ie),Me)for(let fo of[-1,1]){let[Wr,nl]=_e(Ze+fo*(De/2+.27),Re+ue+.13);h(.48,Ht,.1,Me,Wr,bt,nl,Ie)}}if(Pe){let je=Re+ue+.07,Le=Math.max(2,Math.round(we/1.15));for(let Ze=0;Ze<=Le;Ze++){let[bt,Ht]=_e(-we/2+Ze*we/Le,je);h(.17,se-Ge,.1,Pe,bt,Ge,Ht,Ie)}for(let Ze=0;Ze<=de;Ze++){let[bt,Ht]=_e(0,je);h(we+.1,.2,.12,Pe,bt,Ge+Ze*it-.1,Ht,Ie)}for(let Ze=0;Ze<de;Ze++)for(let bt=0;bt<Le;bt++){let Ht=-we/2+(bt+.5)*we/Le,di=we/Le;if(st.some(Wr=>Math.abs(Wr-Ht)<di*.55+De/2))continue;let[$i,fo]=_e(Ht,je);f("solid",new qe(Math.hypot(di,it)*.97,.15,.09),Pe,$i,Ge+(Ze+.5)*it,fo,Ie,0,Math.atan2(it,di)*((bt+Ze)%2?1:-1))}if(ue)for(let Ze=0;Ze<=Le;Ze++){let[bt,Ht]=_e(-we/2+Ze*we/Le,Re+ue/2);f("solid",new qe(.18,.5,ue+.1),Pe,bt,Ge-.2,Ht,Ie,.6)}}if(Fe&&$){let je=Math.max(1,Math.round(we/3.2));for(let Le=0;Le<je;Le++){let Ze=-we/2+(Le+.5)*we/je,[bt,Ht]=_e(Ze,Re);if(Le<Se){_(bt,.3,Ht,1.4,1.6,Ie),M(.7,.36,null,bt,1.9,Ht,Ie,"glass");continue}if(_(bt,.2,Ht,Math.min(2.2,we/je*.7),Fe*.72,Ie),Le<F){let[di,$i]=_e(Ze,Re+.55);f("solid",new qe(Math.min(2.4,we/je*.8),.08,1.1),"#f6f3ec",di,Fe*.82,$i,Ie,.45)}}}for(let je=0;je<me;je++){let Le=-we/2+(je+.5)*we/me,[Ze,bt]=_e(Le,Re+ue-1.1);h(1.2,1.1,1.3,Be,Ze,se+.1,bt,Ie),m(1.5,1.6,.7,T,Ze,se+1.2,bt,"gable",Ie+Math.PI/2);let[Ht,di]=_e(Le,Re+ue-.45);_(Ht,se+.3,di,.6,.65,Ie)}for(let je=0;je<He;je++){let[Le,Ze]=_e(-we*.3+je*we*.6,-Ne*.15);h(.75,R+1.3,.9,"#b9a07c",Le,se,Ze,Ie)}if(ge){let[je,Le]=_e(0,Re+.45),Ze=Ge+it*.02;h(we*.82,.14,.9,"#cdb795",je,Ze,Le,Ie);let[bt,Ht]=_e(0,Re+.88);h(we*.82,.55,.05,"#eeeeea",bt,Ze+.14,Ht,Ie),h(we*.84,.07,.1,"#eeeeea",bt,Ze+.68,Ht,Ie)}return _e};he({x:-11.5,z:-15.5,w:5,d:7,H:9.5,wall:"#dac7a4",cols:2,rows:3,gH:2.8,gC:"#cbb58f",rc:Q,rh:3});let Oe=he({x:-5.2,z:-15.5,w:7.6,d:7,H:11,wall:"#d6bb88",gH:3,gC:"#c9a874",cols:3,rows:3,rc:Q,rk:"hip",rh:3.8,dorm:2,chim:2,awn:2,bal:!0});he({x:1.6,z:-15.5,w:6.4,d:7,H:8.2,wall:q,gH:3,gC:"#b9a283",tim:G,jet:.55,cols:2,rows:2,shut:"#6d4a36",rk:"hip",rh:3.3,dorm:1}),he({x:8.4,z:-15.5,w:7.2,d:7,H:9.2,wall:O,gH:2.7,tim:G,cols:3,rows:2,rh:3.2}),he({x:14.4,z:-15.5,w:4.8,d:7,H:8.6,wall:"#e8dcc6",gH:2.7,tim:G,cols:2,rows:2,rh:3});{let[re,ve]=Oe(3.9,3.6);g("mercadial",.55,re+.25,4.1,ve,0)}he({x:-21,z:-3.6,w:13,d:8,ry:Math.PI/2,H:7.2,wall:q,gH:3.4,gC:"#cdb488",tim:G,jet:.5,cols:4,rows:1,shut:null,rk:"hip",rh:6.4,dorm:2,arches:2}),h(.95,5.2,1.1,"#b29a78",-21,9.6,-3.6),he({x:-21,z:6.4,w:7,d:8,ry:Math.PI/2,H:8.4,wall:"#d4c3a3",cols:2,rows:3,gH:2.6,rh:3}),he({x:21,z:1.5,w:15,d:7,ry:-Math.PI/2,H:7.4,wall:"#d7cab4",gH:2.7,gC:"#c9b896",cols:4,rows:2,shut:"#b9c3b2",rk:"hip",rh:4,dorm:3,awn:3}),he({x:20.8,z:-14.5,w:8.4,d:9,H:8.8,wall:"#d2c0a0",cols:2,rows:3,gH:2.7,rk:"hip",rh:3.4}),d(1.5,1.6,10,12,"#c9b593",17.4,0,-8.6),f("solid",new On(2,3.4,12),"#7d5140",17.4,11.7,-8.6);for(let re of[3,6.5])_(17.4,re,-7,.55,1,0);{d(2.8*1.3,2.8*1.3,.22,18,"#cdbb98",4.5,0,.5),d(2.25*1.3,2.35*1.3,.8,18,"#d8c6a2",4.5,.22,.5),d(2*1.3,2*1.3,.08,18,"#5fa3bf",4.5,.9,.5,"water"),d(.5*1.3,.55*1.3,.5*1.3,8,"#bba985",4.5,.9,.5),d(.26*1.3,.34*1.3,2.6*1.3,8,"#a99676",4.5,.9+.5*1.3,.5),d(.55*1.3,.3*1.3,.3*1.3,8,"#a99676",4.5,.9+1.4*1.3,.5);for(let we=0;we<4;we++){let Ne=we*Math.PI/2;f("solid",new qe(.55*1.3,.1*1.3,.1*1.3),"#8f8066",4.5+Math.cos(Ne)*.4*1.3,.9+1.15*1.3,.5+Math.sin(Ne)*.4*1.3,-Ne)}d(.62*1.3,.3*1.3,.45*1.3,8,"#a99676",4.5,.9+3.1*1.3,.5),p(.3*1.3,"#9c8a6e",4.5,.9+3.8*1.3,.5),d(.05*1.3,.05*1.3,.7*1.3,5,"#6d6152",4.5,.9+4*1.3,.5)}{let we="#664c32",Ne="#9a7a49",Ie="#5c7a68",se=($,Se,_e,Re,Ge,it,De)=>h($*.62,Se*.62,_e*.62,Re,-7.5+Ge*.62,it*.62,.5+De*.62);se(4.6,.28,4.6,"#b6aea1",0,0,0),se(3.9,.28,3.9,"#c3bbad",0,.28,0),se(3,.42,3,"#dad0bc",0,.56,0),se(2.45,2.2,2.45,"#e7decb",0,.98,0);for(let[$,Se,_e,Re]of[[0,1.23,1.85,.05],[0,-1.23,1.85,.05],[1.23,0,.05,1.85],[-1.23,0,.05,1.85]])se(_e,1.6,Re,"#d6ccb6",$,1.28,Se);se(1.35,.74,.07,"#6b4f2e",0,1.68,1.27);for(let[$,Se]of[[2.16,1],[1.98,.8],[1.82,.8]])se(Se,.07,.08,"#c19e5f",0,$,1.3);se(3,.3,3,"#dad0bc",0,3.18,0),se(2.55,.22,2.55,"#cec3ad",0,3.48,0);let Be=3.7,Fe=($,Se,_e)=>[-7.5+$*.62,Se*.62,.5+_e*.62],Ce=($,Se,_e,Re,Ge,it=0,De=0,st=0)=>{let[je,Le,Ze]=Fe(_e,Re,Ge);return f("metal",$,Se,je,Le,Ze,it,De,st)},R=new C(0,1,0),T=new Ot,K=new Cn,ye=new C,de=($,Se,_e,Re,Ge=we,it=!0)=>{ye.set(Se[0]-$[0],Se[1]-$[1],Se[2]-$[2]);let De=ye.length();ye.normalize(),T.setFromUnitVectors(R,ye),K.setFromQuaternion(T,"YXZ"),Ce(new _t(Re*.62,_e*.62,De*.62,8),Ge,($[0]+Se[0])/2,($[1]+Se[1])/2,($[2]+Se[2])/2,K.y,K.x,K.z),it&&Ce(new ri(Re*.62*1.08,0),Ge,Se[0],Se[1],Se[2])};Ce(new _t(1.02*.62,1.12*.62,.3*.62,10),Ie,0,Be+.15,0);let Me=Be+.3;for(let $ of[-1,1])Ce(new qe(.46*.62,.28*.62,.78*.62),we,$*.33,Me+.14,.1),de([$*.33,Me+.25,0],[$*.34,Me+1.15,.02],.25,.24,we,!0),de([$*.34,Me+1.15,.02],[$*.3,Me+2.15,0],.24,.3,we,!1);Ce(new _t(.6*.62,.52*.62,1.9*.62,9),we,0,Me+3,0),Ce(new ri(.62*.62,1),we,0,Me+2.75,.18),Ce(new _t(.64*.62,.64*.62,.16*.62,9),Ne,0,Me+2.35,0),Ce(new qe(1.15*.62,1.95*.62,.1*.62),Ne,0,Me+1.75,.62,0,-.08),Ce(new qe(.7*.62,.55*.62,.1*.62),Ne,0,Me+3.05,.55,0,.12);for(let $ of[-1,1])Ce(new ri(.3*.62,0),we,$*.62,Me+3.85,0);Ce(new _t(.2*.62,.24*.62,.3*.62,8),we,0,Me+4.08,0),Ce(new ri(.44*.62,1),we,0,Me+4.55,.02),Ce(new qe(.5*.62,.11*.62,.14*.62),Ne,0,Me+4.4,.42,0,0,0),Ce(new qe(.13*.62,.2*.62,.16*.62),we,0,Me+4.55,.45),Ce(new _t(.47*.62,.45*.62,.2*.62,10),Ne,0,Me+4.9,0),Ce(new qe(.6*.62,.06*.62,.38*.62),Ne,0,Me+4.83,.42),de([-.62,Me+3.85,0],[-1.05,Me+3.05,.05],.2,.18),de([-1.05,Me+3.05,.05],[-.62,Me+2.5,.2],.18,.17);let Pe=[.98,Me+5.55,.28];de([.62,Me+3.85,0],[1.08,Me+4.65,.12],.2,.18),de([1.08,Me+4.65,.12],Pe,.18,.17),Ce(new qe(.46*.62,.42*.62,.44*.62),we,Pe[0],Pe[1]+.15,Pe[2],0,0,-.3);let ue=-.38,me=($,Se,_e)=>[Se*Math.cos($)-_e*Math.sin($),Se*Math.sin($)+_e*Math.cos($)],He=[Pe[0]+me(ue,1.3,.3)[0],Pe[1]+me(ue,1.3,.3)[1]],F=Pe[2],ge=($,Se)=>{let[_e,Re]=me(ue,$,Se);return[He[0]+_e,He[1]+Re]};Ce(new _t(.8*.62,.74*.62,2*.62,14),we,He[0],He[1],F,0,0,ue);for(let $ of[-.9,.9]){let[Se,_e]=ge(0,$);Ce(new _t(.85*.62,.85*.62,.16*.62,14),Ne,Se,_e,F,0,0,ue)}for(let $=0;$<12;$++){let Se=$/12*Math.PI*2,[_e,Re]=ge(Math.sin(Se)*.8,0);Ce(new qe(.1*.62,1.6*.62,.1*.62),Ne,_e,Re,F+Math.cos(Se)*.8,0,0,ue)}{let[$,Se]=ge(-.8,0);Ce(new zi(.5*.62,.15*.62,7,12,Math.PI),we,$,Se,F,0,0,Math.PI/2+ue)}for(let[$,Se,_e,Re]of[[-.42,.12,.2,.42],[.05,.3,-.15,.48],[.48,.16,.2,.4],[.16,.56,.15,.36],[-.24,.5,-.24,.34],[.62,-.02,-.3,.3],[-.66,0,-.24,.3],[0,.2,.52,.36],[-.1,.72,0,.28]]){let[Ge,it]=ge($,1.02+Se);Ce(new ri(Re*.62,1),Ne,Ge,it,F+_e)}for(let[$,Se,_e]of[[.8,.1,.9],[.55,.6,.55],[-.28,.76,.7],[.78,-.38,.42]]){let[Re,Ge]=ge($,.95-_e/2);Ce(new _t(.12*.62,.16*.62,_e*.62,6),Ne,Re,Ge,F+Se,0,0,ue);let[it,De]=ge($,.95-_e);Ce(new ri(.17*.62,0),Ne,it,De,F+Se)}for(let[$,Se]of[[-2.6,-2.6],[2.6,-2.6],[2.6,2.6],[-2.6,2.6]])se(.26,1.05,.26,"#34373a",$,0,Se);for(let[$,Se,_e,Re]of[[0,-2.6,5.2,.07],[0,2.6,5.2,.07],[-2.6,0,.07,5.2],[2.6,0,.07,5.2]])se(_e,.07,Re,"#2b2e31",$,.78,Se)}for(let[re,ve,I]of[[11.5,-5,1.35],[9.2,6,1]])h(.25*I,2.4*I,.25*I,"#6b4a2f",re,0,ve),p(1.7*I,"#78a548",re,3.2*I,ve),p(1.2*I,"#6c9a40",re+.8*I,2.8*I,ve+.3*I),p(1.1*I,"#86b252",re-.6*I,3.7*I,ve-.4*I);for(let[re,ve]of[[-.45,-.45],[.45,-.45],[.45,.45],[-.45,.45]])h(.05,1.2,.05,ce,9.2+re,0,6+ve);for(let[re,ve,I]of[[-11,6,0],[-2.5,9.5,0],[.5,-5.5,0],[12.5,10,Math.PI/2],[-14,-3,Math.PI/2]])h(2.3,.45,.75,"#ebe2d1",re,0,ve,I),h(2.35,.1,.8,"#a9774b",re,.45,ve,I);for(let[re,ve]of[[-8.5,-11.85],[4.9,-11.7],[11.9,-11.85],[17.2,5.5]])h(.12,.9,.5,ce,re,4.3,ve),h(.38,.5,.38,null,re,4.6,ve+.2,0,"glass");let ne=(re,ve)=>{d(.06,.06,.72,5,ce,re,0,ve),d(.5,.5,.05,10,"#2e3236",re,.72,ve);for(let I=0;I<3;I++){let we=I*2.1+re,Ne=re+Math.cos(we)*.95,Ie=ve+Math.sin(we)*.95;h(.5,.45,.5,"#c9a46a",Ne,0,Ie,-we),h(.5,.55,.1,"#b8925a",Ne+Math.cos(we)*.25,.45,Ie+Math.sin(we)*.25,-we+Math.PI/2)}},ie=(re,ve)=>{d(.05,.05,2.4,5,"#d8d4cc",re,0,ve),f("solid",new On(1.9,.55,8),"#f6f3ec",re,2.6,ve)};for(let[re,ve]of[[14,-4.5],[14.5,-1],[14,2.5],[14.6,6],[13.5,9.5]])ne(re,ve);ie(13.3,-2.6),ie(13.6,4.3);for(let[re,ve]of[[-12.3,-9.6],[-9.2,-9.8]])ne(re,ve);ie(-10.8,-9.7)},jardin(){let N="#c9ab74",D="#b0925e",B="#7cae4c",H="#d9c79d",G="#8c8983",q="#2f5a3a",z="#ece8df",Z="#d2c8ae",Q=(ne,ie,re,ve,I)=>{let we=[];for(let Ie=1;Ie<ne.length-1;Ie++)we.push(ne[0][0],re,ne[0][1],ne[Ie+1][0],re,ne[Ie+1][1],ne[Ie][0],re,ne[Ie][1]);x(we,ve);let Ne=[];ne.forEach((Ie,se)=>{let Be=ne[(se+1)%ne.length];Ne.push(Ie[0],ie,Ie[1],Be[0],ie,Be[1],Be[0],re,Be[1],Ie[0],ie,Ie[1],Be[0],re,Be[1],Ie[0],re,Ie[1])}),x(Ne,I),ne.forEach((Ie,se)=>{let Be=ne[(se+1)%ne.length],Fe=Math.hypot(Be[0]-Ie[0],Be[1]-Ie[1]);h(Fe+.2,.14,.32,D,(Ie[0]+Be[0])/2,re-.07,(Ie[1]+Be[1])/2,-Math.atan2(Be[1]-Ie[1],Be[0]-Ie[0]))})},ce=(ne,ie,re,ve,I,we,Ne,Ie)=>h(Math.hypot(re-ne,ve-ie),we,I,Ne,(ne+re)/2,Ie,(ie+ve)/2,-Math.atan2(ve-ie,re-ne)),ee=(ne,ie,re,ve,I,we=.72)=>{ce(ne,ie,re,ve,.06,.06,q,I+we),ce(ne,ie,re,ve,.05,.05,q,I+.1);let Ne=Math.max(1,Math.round(Math.hypot(re-ne,ve-ie)/.28));for(let Ie=0;Ie<=Ne;Ie++){let se=Ie/Ne;h(.045,we+.1,.045,q,cn(ne,re,se),I,cn(ie,ve,se))}},xe=(ne,ie,re,ve,I=1.9)=>{h(.42*re,2.2*re,.42*re,"#6b4a2f",ne,I,ie),p(1.7*re,ve,ne,I+3*re,ie),p(1.25*re,ve,ne+.95*re,I+2.5*re,ie+.4*re),p(1.15*re,ve,ne-.85*re,I+2.6*re,ie-.3*re),p(1.05*re,ve,ne+.2*re,I+3.9*re,ie-.5*re)},Te=(ne,ie,re,ve="#2f5a34",I=1.9)=>{h(.3,re*.25,.3,"#5a3a24",ne,I,ie);for(let we=0;we<3;we++)f("solid",new On(re*(.26-we*.06),re*(.5-we*.08),7),we%2?"#2a5230":ve,ne,I+re*(.32+we*.2),ie,we)},fe=[[-14.5,25.4],[9.6,25.4],[9.6,-19],[5,-25.5],[-1.5,-28.5],[-8.5,-26],[-14.5,-19]];Q(fe,0,1.9,B,N),fe.forEach((ne,ie)=>{if(ie===0)return;let re=fe[(ie+1)%fe.length];for(let ve of[.3,.62])ce(ne[0],ne[1],re[0],re[1],.09,.07,"#a98c58",1.9*ve)});for(let ne=1;ne<fe.length-1;ne++){let ie=fe[ne],re=fe[ne+1];if(ie[0]>9||re[0]>-14){let ve=Math.max(1,Math.round(Math.hypot(re[0]-ie[0],re[1]-ie[1])/1.6));ce(ie[0],ie[1],re[0],re[1],.04,.04,"#9aa39a",1.9+.62);for(let I=0;I<=ve;I++)h(.06,.64,.06,"#8a918a",cn(ie[0],re[0],I/ve),1.9,cn(ie[1],re[1],I/ve))}}h(1.9,1.3,1.5,"#cdbfa2",2.2,1.9,-24.2,.35),m(2.1,1.7,.45,"#7d6a58",2.2,1.9+1.3,-24.2,"shed",.35),h(1.2,.6,.03,"#5aa0c8",2.45,1.9+.35,-23.42,.35),h(24.1,1.9,7.4,G,-2.45,0,29.1),h(24.1,.1,.3,"#b7b2a8",-2.45,1.9,25.75);for(let ne=0;ne<6;ne++){let ie=-12.5+ne*3.6;ce(ie,32.6,ie+1.2,27.2,.1,.02,"#f2f2f2",1.9)}for(let ne=0;ne<6;ne++){let ie=-12+ne*2.6;h(.07,.55,.07,"#1e1e1e",ie-.3,1.9,26.6),h(.07,.55,.07,"#1e1e1e",ie+.3,1.9,26.6),h(.67,.07,.07,"#1e1e1e",ie,1.9+.55,26.6)}let he=1.2,Oe=4.6;for(let[ne,ie]of[[-14.5,he],[Oe,9.6]])h(ie-ne,.42,.55,"#bda47a",(ne+ie)/2,1.9,25.1),h(ie-ne+.1,.08,.65,D,(ne+ie)/2,1.9+.42,25.1),ee(ne+.15,25.1,ie-.15,25.1,1.9+.5);for(let ne of[he,Oe])h(.5,1.5,.5,"#c9b48a",ne,1.9,25.1),h(.62,.14,.62,D,ne,1.9+1.5,25.1);for(let[ne,ie]of[[he+.3,.9],[Oe-.3,-.9]]){let re=(Oe-he)/2-.3;h(re,.9,.06,q,ne+Math.cos(ie)*re/2*(ne<3?1:-1),1.9+.1,25.1-Math.sin(Math.abs(ie))*re/2,ie)}h(.08,1.3,.08,"#444",Oe+.9,1.9,26.1),g("jardin",.55,Oe+.9,1.9+1.5,26.15),h(13,.04,7,H,-1,1.9,20.5);for(let[ne,ie,re,ve,I]of[[2.9,24,2,12,2.2],[2,12,-1,0,2],[-1,0,-1.5,-12,2],[-1.5,-12,-1.5,-24,1.8],[2,12,7,2,1.4],[7,2,6,-14,1.4],[6,-14,-1.5,-22,1.4],[-1,0,-10,-6,1.4],[-10,-6,-11,-18,1.3]])ce(ne,ie,re,ve,I,.05,H,1.9);{let I=(Ie,se,Be,Fe,Ce,R,T,K=0)=>h(Ie*1.55,se*1.55,Be*1.55,Fe,-3.4+Ce*1.55,1.9+R*1.55,20.6+T*1.55,K),we=(Ie,se,Be,Fe,Ce,R,T,K)=>f("solid",Ie,se,-3.4+Be*1.55,1.9+Fe*1.55,20.6+Ce*1.55,R,T,K);I(3.4,.22,3.4,z,0,0,0),I(2.8,.22,2.8,z,0,.22,0),I(2.2,.26,2.2,"#e3dfd4",0,.44,0),I(1.3,1.7,1.3,z,0,.7,0),I(.9,.9,.05,"#cfc9bb",0,1,.66),I(.05,.9,.9,"#cfc9bb",.66,1,0),I(.05,.9,.9,"#cfc9bb",-.66,1,0),I(1.6,.22,1.6,"#e3dfd4",0,2.4,0),I(1.15,.42,1.15,z,0,2.62,0),I(1.3,.12,1.3,"#e3dfd4",0,3.04,0),y(.55*1.55,.28*1.55,.5*1.55,Z,-3.4,1.9+3.3*1.55,20.6,3),we(new qe(1.1*1.55,.1*1.55,.35*1.55),"#c9bfa3",.3,3.38,.15,.4,0,.15);let Ne=3.45;I(.17,.85,.2,Z,-.13,Ne,0),I(.17,.85,.2,Z,.13,Ne,0),d(.2*1.55,.36*1.55,.85*1.55,8,Z,-3.4,1.9+(Ne+.45)*1.55,20.6),I(.5,.6,.32,Z,0,Ne+1.2,0),p(.19*1.55,Z,-3.4+.04*1.55,1.9+(Ne+2.02)*1.55,20.6),I(.36,.1,.36,Z,.04,Ne+2.16,0),we(new qe(.13*1.55,.78*1.55,.13*1.55),Z,.38,Ne+2.05,0,0,0,-.55),d(.03*1.55,.03*1.55,1.9*1.55,5,"#bdb39b",-3.4+.6*1.55,1.9+(Ne+2.1)*1.55,20.6),we(new qe(.5*1.55,.32*1.55,.03*1.55),"#c9bfa3",.86,Ne+3.65,0,0,0,-.1),we(new qe(.12*1.55,.7*1.55,.12*1.55),Z,-.34,Ne+1.25,0,0,0,.25),p(.16*1.55,Z,-3.4-.46*1.55,1.9+(Ne+.95)*1.55,20.6+.05*1.55);for(let Ie=0;Ie<7;Ie++)p(.4,["#d989b0","#c06a95","#e3a3c4"][Ie%3],-3.4+Math.cos(Ie*.9)*3.1,1.9+.25,20.6+Math.sin(Ie*.9)*3.1)}xe(-10.5,19.5,1.45,"#7fae4a"),xe(7,20.5,1.05,"#6a9c42"),Te(-6.5,10,9,"#2b5532"),Te(-1.5,7,10.5,"#30603a"),Te(-10.5,3,8,"#2b5532"),Te(6.5,-2,7.5,"#356640"),xe(3,-6,1.5,"#8aa94a"),xe(-7,-11,1.4,"#7c9e45"),xe(4,-17,1.35,"#94ad4e"),xe(-4,-21,1.2,"#86a648"),xe(-11.5,-15,1.1,"#6f9a42"),xe(8,9,1,"#76a345");for(let[ne,ie,re]of[[-.5,15,0],[5,4,1.4],[-4.5,-3,-.4],[2,-11,.3],[-8.5,-20,.8]]){h(1.3,.1,.45,"#7a5230",ne,1.9+.38,ie,re),h(1.3,.4,.08,"#7a5230",ne,1.9+.48,ie-.22,re);for(let ve of[-.5,.5])h(.08,.38,.4,"#333",ne+ve*Math.cos(re),1.9,ie-ve*Math.sin(re),re)}for(let[ne,ie]of[[0,18],[4.2,9],[-3,1],[3.5,-9],[-1,-19]])d(.06,.08,2.1,6,"#1f2328",ne,1.9,ie),h(.28,.32,.28,null,ne,1.9+2.1,ie,0,"glass"),h(.36,.06,.36,"#1f2328",ne,1.9+2.42,ie);for(let ne=0;ne<10;ne++)p(.42,["#d989b0","#e0a44a","#c84a5a","#f0d070"][ne%4],-13.6+ne*1.3,1.9+.25,24.2)},halle(){h(17,.5,13,"#cdbf9f",0,-.4,0);for(let D of[-7,-3.5,0,3.5,7])for(let B of[-5.2,5.2])h(1.2,4.8,1.2,"#d8c7a2",D,0,B);for(let D of[-7,7])h(1.2,4.8,1.2,"#d8c7a2",D,0,0);h(15.4,.7,.8,"#6b4a2f",0,4.8,-5.2),h(15.4,.7,.8,"#6b4a2f",0,4.8,5.2),h(.8,.7,11.2,"#6b4a2f",-7,4.8,0),h(.8,.7,11.2,"#6b4a2f",7,4.8,0),h(16.4,.3,12.4,"#5d4129",0,5.4,0),m(19,15,5.6,"#a35a3a",0,5.5,0,"hip");let N=[["#d9463b",-4,-1.6],["#3f9a56",.6,1.8],["#e8b931",4.6,-1.4]];for(let[D,B,H]of N){h(3,1.1,1.6,"#8a6a46",B,0,H);for(let G of[-1,1])h(.15,2.6,.15,"#5c4330",B+G*1.4,0,H-.7);h(3.4,.2,2.2,D,B,2.6,H),h(3.4,.2,.5,"#f6f0e6",B,2.4,H+1.1);for(let G=0;G<4;G++)p(.32,["#e0662b","#9cc23c","#d93a3a","#f0c43a"][G+Math.round(B)&3],B-1+G*.66,1.35,H)}g("halle",1.1,0,4.85,5.65)},mairie(){h(27,.5,12,"#6aa84f",0,-.4,0),h(3,.52,4.5,"#d8ccb0",-3,-.4,3.8),h(20,6.8,7.5,"#e9e0cc",-3,0,-2),m(20.8,8.3,4.2,"#8c4a33",-3,6.8,-2,"hip");for(let N of[-10.5,-6,-.5,4])h(1.6,1.7,1.6,"#eee6d4",N,7,.9),m(1.9,1.9,.9,"#7e4330",N,8.7,.9,"gable",Math.PI/2),_(N,7.4,1.65,.8,.9);h(6.5,8.6,8.5,"#e4cfa8",10,0,-1.8),m(7.1,9.1,3.6,"#7f4530",10,8.6,-1.8,"hip");for(let N of[-11.5,-8,-4.8,1.2,4.4])for(let D of[1.2,4.2])_(N,D,1.8,1.1,1.9),h(.45,2,.25,"#a9b0b3",N-.85,D-.05,1.85),h(.45,2,.25,"#a9b0b3",N+.85,D-.05,1.85);_(-1.8,4.2,1.8,1.1,1.9);for(let N of[-11.5,-8,-4.8,-1.6,1.6,4.4])for(let D of[1.2,4.2])_(N,D,-5.8,1.1,1.9);for(let N of[-4,-.2])for(let D of[1.2,4.2])_(-13.05,D,N,1.1,1.9,Math.PI/2);for(let N of[8.5,11.5])for(let D of[1.2,4.2,6.6])_(N,D,-6.1,1,1.6);h(1.8,3.1,.35,"#6b4528",-3,0,1.8);for(let N of[8.5,11.5])for(let D of[1.2,4.2,6.6])_(N,D,2.5,1,1.6);for(let[N,D]of[[-4.6,"fr"],[-1.4,"eu"]])if(d(.13,.13,6.6,6,"#e8e8e8",N,0,2.6),D==="fr")h(.05,1.3,.95,"#1d4fa3",N,5.1,3.1),h(.05,1.3,.95,"#f4f4f4",N,5.1,4.05),h(.05,1.3,.95,"#d8343a",N,5.1,5);else{h(.05,1.3,2.85,"#2a4ea3",N,5.1,4.05);for(let B=0;B<12;B++){let H=B/12*Math.PI*2;h(.08,.14,.14,"#ffd23f",N+.05,5.68+Math.sin(H)*.42,4.05+Math.cos(H)*.42)}}g("mairie",.9,-3,3.45,1.98),h(27,1,.6,"#cbb894",0,0,5.7),d(.25,.32,5.2,6,"#7a5a3a",12,0,4);for(let N=0;N<7;N++)f("solid",new qe(3.2,.12,.7),"#3f8a3a",12+Math.cos(N/7*6.28)*1.4,5.3,4+Math.sin(N/7*6.28)*1.4,-N/7*6.28,0,-.35);b(-12,3.8,1)},piscine(){h(32,.5,20,"#e9dfc8",0,-.4,0),h(34,.44,2.8,"#cfc6b5",0,-.36,11.5),h(6,4,15,"#f6f6f2",-13,0,-1),h(6.6,.45,15.6,"#e4e4de",-13,4,-1),h(6.05,.7,15.05,"#c9c4b8",-13,0,-1),_(-9.95,1.3,-1,12.5,2,Math.PI/2);for(let O=0;O<6;O++)h(.2,2.1,.4,"#f6f6f2",-9.9,1.25,-7+O*2.4,Math.PI/2);g("piscine",.9,-13,2.3,6.55),h(15,3.6,3.6,"#f6f6f2",3.8,0,7.9),h(15.6,.42,4.2,"#e4e4de",3.8,3.6,7.9),h(15.05,.7,3.65,"#c9c4b8",3.8,0,7.9),_(3.8,1.2,6.05,13.4,1.8);for(let O=0;O<6;O++)h(.2,1.9,.4,"#f6f6f2",-2.9+O*2.68,1.15,6.05);let N=-6.2,D=4,B=(N+D)/2,H=D-N,G=(O,z,Z)=>{let Q=z-O,ce=(O+z)/2;f("water",new qe(Q,.3,H),Z,ce,.05,B);for(let[ee,xe,Te,fe]of[[Q+1.2,.6,ce,N-.3],[Q+1.2,.6,ce,D+.3],[.6,H,O-.3,B],[.6,H,z+.3,B]])h(ee,.55,xe,"#f4efe2",Te,0,fe)};G(-8.4,-2.2,"#8fe3f2"),h(2.4,.56,H+1.2,"#eee6d3",-.9,0,B),G(.4,15,"#3cc0ee");for(let O=0;O<5;O++)h(1.1,.9,1.1,"#f1e9d6",-.3,.5,N+1+O*(H-2)/4);for(let O=1;O<5;O++)h(14.2,.1,.16,O%2?"#e04848":"#fafafa",7.7,.38,N+O*H/5);let q=(O,z,Z)=>{for(let Q of[-.45,.45])h(.12,1.6,.12,"#e8e8e8",O+Q,.5,z,Z);h(1,.12,.12,"#e8e8e8",O,2,z,Z)};q(-6.8,N-.7,0),q(-3.8,N-.7,0),q(13.6,D+.7,0),q(13.6,N-.7,0);for(let O=0;O<=10;O++)h(.18,2.1,.18,"#f4f4f4",-9.6+O*2.52,0,-9.7);h(25.2,.16,.16,"#f4f4f4",3,2,-9.7),h(25.2,.12,.12,"#f4f4f4",3,1.1,-9.7);for(let O=0;O<=6;O++)h(.18,2.1,.18,"#f4f4f4",15.7,0,-9.7+O*3.1);h(.16,.16,18.6,"#f4f4f4",15.7,2,-.4),f("solid",new zi(.55,.16,6,12),"#ff6a2b",-6.5,1.4,-9.85),d(.12,.12,9,6,"#e8e8e8",14.2,0,-8.6),h(.06,1.2,1.2,"#e2342f",14.2,7.7,-7.9),h(.06,1.2,1.2,"#ffd23a",14.2,7.7,-6.7),h(.14,2.6,.14,"#eeeeee",4,0,-8.3),f("solid",new On(1.7,.75,8),"#ffcf3a",4,2.8,-8.3),f("solid",new On(1.05,.5,8),"#e2342f",4,3.05,-8.3);for(let O of[-6,1.5,7,11])h(1.7,.3,.7,"#ffffff",O,.2,-8.2,.1);b(-8.5,8,.75),b(13.4,8.2,.7,"#3f7a35")},tennis(N=3,D=!0){let H=7.333333333333333,G=H*N,q=11.6,O=5.4;h(14.6,.4,G,"#3f8a57",0,-.3,0);for(let z=0;z<N;z++){let Z=-G/2+H*(z+.5);h(q,.42,O,"#c4583f",0,-.3,Z);let Q=(ce,ee,xe,Te)=>h(ce,.06,ee,"#ffffff",xe,.12,Z+Te);for(let ce of[-O/2,O/2])Q(q,.14,0,ce);for(let ce of[-O*.37,O*.37])Q(q,.1,0,ce);for(let ce of[-q/2,q/2])Q(.14,O,ce,0);for(let ce of[-q*.27,q*.27])Q(.12,O*.74,ce,0);Q(q*.54,.1,0,0),h(.12,.9,O+.8,"#1f1f1f",0,0,Z);for(let ce of[-1,1])h(.22,1.05,.22,"#e8e8e8",0,0,Z+ce*(O/2+.4))}for(let z=0;z<=4;z++)for(let Z of[-G/2,G/2])h(.2,3,.2,"#2d5a3a",-14.6/2+z*14.6/4,0,Z);for(let z=0;z<=N+1;z++)for(let Z of[-14.6/2,14.6/2])h(.2,3,.2,"#2d5a3a",Z,0,-G/2+z*G/(N+1));for(let z of[-G/2,G/2])h(14.6,.15,.15,"#2d5a3a",0,2.9,z);for(let z of[-14.6/2,14.6/2])h(.15,.15,G,"#2d5a3a",z,2.9,0);D&&(h(.2,1.2,4.6,"#2d5a3a",-14.6/2,1.4,0),g("tennis",.8,-14.6/2-.15,2,0,-Math.PI/2))},tennis2(){v.tennis(2,!1)},parking(){h(10,.42,18,"#a8865e",0,-.3,0);for(let[N,D,B,H,G]of[[-2.5,-5,4,5,"#9a7a53"],[2.2,3.5,4.5,6,"#b39370"],[-1.5,6.5,3,3,"#957450"],[2.8,-6.5,3,3.5,"#ae8d66"]])h(B,.43,H,G,N,-.3,D)},stade(){h(46,.4,30,"#4f9a45",0,-.3,0);let N=3.2;for(let H=0;H<8;H++)h(5.25,.42,22,H%2?"#5fae4f":"#53a045",-18.375+H*5.25,-.3,N);for(let H of[-1,1])h(2.3,.43,22,"#4c9842",H*20.15,-.3,N);let D=(H,G,q,O)=>h(H,.06,G,"#ffffff",q,.14,O);D(42.2,.25,0,N-11),D(42.2,.25,0,N+11),D(.3,22,0,N);for(let H of[-1,1]){D(.3,22,H*19,N),D(.25,22,H*21.1,N),D(.25,22,H*10.6,N);for(let G=0;G<7;G++)D(.25,1.6,H*3.8,N-9.6+G*3.2);for(let G=0;G<8;G++)D(1.6,.2,-16.5+G*4.7,N+H*9.1);for(let G of[-1.1,1.1])h(.22,8.2,.22,"#ffffff",H*19,0,N+G),h(.55,1.2,.55,H<0?"#2f6fb3":"#d84a3a",H*19,0,N+G);h(.2,.2,2.4,"#ffffff",H*19,1.75,N)}let B=28;for(let H=0;H<6;H++){h(B,1,1.05,"#b9b9b9",0,H*.9,-9-H*1.05);for(let G=0;G<14;G++)h(1.8,.35,.55,(G+H)%5===0?"#ffd23a":H%2?"#d84a3a":"#2f6fb3",-13+G*2,H*.9+1,-8.85-H*1.05)}h(B+.6,7.8,.6,"#a9a9a9",0,0,-15.6),h(.6,7.8,7,"#a9a9a9",-B/2-.3,0,-12.3),h(.6,7.8,7,"#a9a9a9",B/2+.3,0,-12.3);for(let H of[-14,-7,0,7,14])h(.4,9,.4,"#8f8f8f",H,0,-15.2);f("solid",new qe(B+2,.35,9),"#e6e6e6",0,9.2,-11.6,0,-.12),h(B+2,.9,.3,"#c8343a",0,8.2,-7.2),g("stade",.85,0,8.65,-7);for(let H of[-1,1])for(let G of[-1,1])d(.22,.3,13,6,"#9a9a9a",H*22.6,0,G*14),h(2.4,1.3,.6,null,H*22.6-H*.5,13,G*14-G*.5,H*G>0?-Math.PI/4:Math.PI/4,"glass")},vgym(){h(24,.4,17,"#cfc8bb",0,-.3,0),h(20,6.4,12.5,"#ece7dc",0,0,-1.5),h(20.1,1.1,12.6,"#2f6fb3",0,4.4,-1.5),m(21,13.4,2.2,"#9aa2aa",0,6.4,-1.5),h(3.2,3,.35,"#3d4a57",-5,0,4.8),_(3,1.2,4.8,9,1.6),_(0,2.6,-7.8,17,1.4);for(let N of[-10.05,10.05])_(N,2.6,-1.5,10,1.4,Math.PI/2);g("vgym",1,0,3.2,4.98),h(.3,3.6,.3,"#cfcfcf",9.5,0,6.6),h(1.6,1.1,.12,"#ffffff",9.5,3,6.4),d(.45,.45,.1,10,"#ff7a1a",9.5,3,5.9)},ngym(){h(26,.4,18,"#d8ccb0",0,-.3,0);let N=-4,D=10,B=N+D/2;h(26,3.2,D,"#d9cfba",0,0,N);for(let H=0;H<9;H++){let G=11.4-H*2.85;_(G,.7,B+.02,1.5,1.9),h(.5,3.2,.3,"#eee8dc",G-1.42,0,B+.05)}h(26,4.2,D-.6,"#8f3b2a",0,3.2,N-.3),_(0,6.1,B-.5,25.4,1.2),f("solid",new qe(27.6,.5,D+3.4),"#c3c6c6",0,7.65,N+1.2,0,-.05),h(27.4,.15,3,"#b07a4a",0,7.25,B+1.2);for(let H=0;H<9;H++)d(.12,.12,7.3,6,"#f2f2f2",-12+H*3,0,B+2.5);h(1.2,3.2,.1,"#f3efe6",6.5,3.6,B+2.6),h(1,1,.12,"#e0392f",6.5,5.6,B+2.62),g("ngym",1,-4,4.8,B+.25),h(7,4.6,8.5,"#cfc6b3",9.5,0,4.75),h(7.4,.4,8.9,"#5d6268",9.5,4.6,4.75);for(let H=0;H<3;H++)_(5.95,1.2,2+H*2.6,1.6,1.8,-Math.PI/2);h(3,2.6,.3,"#2e3a44",9.5,0,9.05),b(-11,7.2,.8),b(-5,8,.7,"#3f7a35")},lycee(){let N="#e6dcc5",D="#ddd1b6",B="#5d6670";h(38,.5,28,"#cdc4b0",0,-.4,0),h(30,.52,12,"#6aa84f",0,-.4,6),h(2.6,.54,12,"#d6cdb9",0,-.4,6),h(30,.54,2.4,"#d6cdb9",0,-.4,1),h(36,10.8,9,N,0,0,-8.5),h(36+.3,.5,9+.3,D,0,3.4,-8.5),h(36+.4,.6,9+.4,D,0,10.8-.3,-8.5),h(10,10.8+1.2,9+1.6,N,0,0,-8.5),h(10.4,.6,11,D,0,10.8+.9,-8.5);for(let z of[-8.5+9/2+.8,-8.5-9/2-.8]){let Z=[-5.2,0,0,5.2,0,0,0,3.2,0],Q=new gt;Q.setAttribute("position",new Je(Z,3)),Q.computeVertexNormals(),f("solid",Q,D,0,10.8+1.5,z)}f("solid",new _t(.85,.85,.3,16),"#f7f3ea",0,10.8+2.5,-8.5-9/2-1,0,Math.PI/2),h(.12,.7,.1,"#2a2a2a",0,10.8+2.45,-8.5-9/2-1.2),h(.5,.12,.1,"#2a2a2a",.2,10.8+2.5,-8.5-9/2-1.2),S(36+.6,9+.6,3.4,1.6,1.4,B,0,10.8,-8.5);for(let z=0;z<10;z++)for(let Z of[-1,1]){let Q=-16+z*3.55;if(Math.abs(Q)<5.4)continue;let ce=-8.5+Z*(9/2-.3);h(1.5,2,1.3,"#efe8d8",Q,10.8+.5,ce),M(.75,1.3,"#efe8d8",Q,10.8+2.5,ce),_(Q,10.8+.9,ce+Z*.66,.85,1.3)}for(let[z,Z]of[[-13,-1],[-6.5,1],[6.5,-1],[13,1]])h(1.2,5.4,1.2,D,z,10.8+1,-8.5+Z*2),h(1.3,.9,1.3,"#a4462f",z,10.8+6.4,-8.5+Z*2);for(let z=0;z<4;z++)for(let Z=0;Z<12;Z++)for(let Q of[-1,1]){let ce=-16.3+Z*2.96;if(z===0&&Math.abs(ce)<1.5)continue;let ee=-8.5+Q*(Math.abs(ce)<5?9/2+.8:9/2),xe=.9+z*2.6;h(1.45,2.05,.25,"#f2ece0",ce,xe-.1,ee+Q*.02),_(ce,xe,ee+Q*.1,1.1,1.75)}for(let z of[-1,1])for(let Z=0;Z<4;Z++)for(let Q of[-8.5-2,-8.5+2])_(z*(36/2+.05),.9+Z*2.6,Q,1.1,1.75,Math.PI/2);h(1.8,2.6,.3,"#5b3b26",0,0,-8.5+9/2+.85),M(.9,.3,"#5b3b26",0,2.6,-8.5+9/2+.85),h(1.8,2.6,.3,"#5b3b26",0,0,-8.5-9/2-.85),M(.9,.3,"#5b3b26",0,2.6,-8.5-9/2-.85),h(30,.18,2.6,"#7f939e",0,3,-8.5+9/2+1.3);for(let z=0;z<=10;z++)h(.14,3,.14,"#5c6a72",-15+z*3,0,-8.5+9/2+2.5);d(.12,.12,6.5,6,"#e8e8e8",-12,0,-8.5+9/2+3.6),h(.05,1.1,.85,"#1d4fa3",-12,5.2,-8.5+9/2+4.05),h(.05,1.1,.85,"#f4f4f4",-12,5.2,-8.5+9/2+4.9),h(.05,1.1,.85,"#d8343a",-12,5.2,-8.5+9/2+5.75);for(let[z,Z]of[[-11,3.5],[-6,8],[6,8],[11,3.5],[-13,10.5],[13,10.5]])b(z,Z,1.05);for(let z of[-7.5,7.5])h(2.4,.15,1.2,"#b58a5a",z,1,5),h(2.4,.12,.4,"#a07548",z,.55,4.1),h(2.4,.12,.4,"#a07548",z,.55,5.9);h(.25,1.6,.25,"#5c6a72",-2.6,0,13.4),h(.25,1.6,.25,"#5c6a72",2.6,0,13.4),g("lycee",1,0,1.9,13.55)},college(){h(36,.4,30,"#d6c9a8",0,-.3,0);let N="#e8e2d6",D="#d5d0c6",B="#9fa4a8",H=(G,q,O,z,Z=0,Q=2.3)=>{for(let ce=G;ce<=q+.01;ce+=Q)_(ce,z,O,1.5,1.3,Z)};h(26,6.5,11,N,-1,0,-9.5),h(26.4,.4,11.4,B,-1,6.5,-9.5),h(4,.2,4,"#7d8a6a",-8,6.75,-10),h(5,.2,4,"#7d8a6a",4,6.75,-9);for(let G of[1,4])H(-12.5,10.5,-3.95,G),H(-12.5,10.5,-15.05,G),H(-13,-6,-6.5+0*G,G,Math.PI/2,9);for(let G of[1,4])for(let q of[-13,-10.5,-8,-5.5])_(-14.05,G,q,1.5,1.3,Math.PI/2),_(12.05,G,q,1.5,1.3,Math.PI/2);h(14,.3,2.6,"#f4f4f0",1,3,-2.7);for(let G of[-5.6,-1,3,7.6])h(.15,3,.15,"#d9d9d9",G,0,-1.6);for(let G=0;G<9;G++){let q=-12+G*2.6;h(.4,1.8,.4,"#6b4a2f",q,0,1.4),p(1.7,G%3?"#3f7d36":"#4a8a3c",q,3,1.4),p(1.2,"#4a8a3c",q+.8,2.4,1.9)}for(let G of[-1.5,2.5]){h(3.6,.25,3,"#f2f2ee",-14.5,2.6,G);for(let q of[-1.6,1.6])h(.12,2.6,.12,"#cfcfcf",-14.5+q,0,G-1.3)}h(34,6,7,D,0,0,11.5),h(34.4,.4,7.4,B,0,6,11.5),h(8,7,12,D,13,0,2),h(8.4,.4,12.4,B,13,7,2);for(let G of[1,3.8])H(-15.5,15.5,15.05,G,0,2.2),H(-15.5,8,7.95,G,0,2.2);for(let G of[1,3.8,5.6])for(let q of[-2.5,0,2.5,5])_(8.95,G,q,1.4,1.2,Math.PI/2),_(17.05,G,q,1.4,1.2,Math.PI/2);for(let G of[-3,9])d(1.1,1.1,7.4,10,"#8a5a44",G,0,15.3);g("college",1,-9,4.4,15.25),d(.13,.13,7,6,"#e8e8e8",-16.5,0,14),h(.05,1.1,.85,"#1d4fa3",-16.5,5.7,14.45),h(.05,1.1,.85,"#f4f4f4",-16.5,5.7,15.3),h(.05,1.1,.85,"#d8343a",-16.5,5.7,16.15)},shopi(N="shopi"){h(16,.4,11,"#9b9b98",0,-.3,0);for(let D=0;D<5;D++)h(.15,.05,2.4,"#ffffff",-6+D*3,.11,3.8);h(12,4.2,6.5,"#f3f1ec",0,0,-2),h(12.4,.4,6.9,"#6f7378",0,4.2,-2),_(0,.1,1.3,7.6,2.7),Qa[N]?h(12.2,1.35,.3,"#ffffff",0,2.85,1.3):h(12.2,1.1,.3,"#dcdcdc",0,2.95,1.3),Qa[N]?g(N,1.2,0,3.52,1.47):g(N,1,0,3.5,1.5);for(let D of[-6.05,6.05])_(D,1.4,-2,3,1.2,Math.PI/2);h(3,3,.3,"#9aa0a6",2,0,-5.3)},spar(){v.shopi("spar")},cascade(){let N=["#bdb6a8","#aaa397","#c7c0b2","#9f988c","#b3ac9f"],G=7,q=()=>(G=(G*9301+49297)%233280,G/233280),O=(fe,he,Oe,ne)=>{let ie=new Ii,re=[];for(let ve=0;ve<fe.length;ve++){let[I,we]=fe[ve],[Ne,Ie]=fe[(ve+1)%fe.length];re.push([I+(q()-.5)*1.2,we+(q()-.5)*1.2],[(I+Ne)/2+(q()-.5)*2,(we+Ie)/2+(q()-.5)*2])}re.forEach(([ve,I],we)=>we?ie.lineTo(ve,-I):ie.moveTo(ve,-I)),f("solid",new Ws(ie,{depth:Oe,bevelEnabled:!1}),ne,0,he,0,0,-Math.PI/2)};for(let fe=0;fe<11;fe++){let he=-2+fe*4,Oe=5+fe*.3+(q()-.5),ne=-7+fe*1.15,ie=N[fe%5],re=15-Math.max(0,fe-7)*.8,ve=23-Math.max(0,fe-4)*1.7-q()*1.5,I=[[Oe,-9.5],[ne,-9.5-q()*2],[ne+1,-15],[Oe,-16]],we=[[Oe,16],[ne+1,15],[ne,9.5+q()*2],[Oe,9.5]];if(he+4<=38)O([[re,-ve],[re,ve],[Oe,ve],...ve>16.5?we:[],[Oe+.5,4.5],[Oe+.5,-4.5],...ve>16.5?I:[],[Oe,-ve]],he,4,ie);else{let Ne=fe===10,Ie=Ne?"#6e9a4a":ie,se=Ne?4*.6:4;O([[re,4.5+(fe-9)*.8],[re,ve],[Oe,ve],[Oe+1,4.5+(fe-9)*.8]],he,se,Ie),O([[re,-ve],[re,-4.5-(fe-9)*.8],[Oe+1,-4.5-(fe-9)*.8],[Oe,-ve]],he,se,Ie)}}for(let fe=0;fe<10;fe++){let he=(fe%2?1:-1)*(6.5+(fe>>1)*1.6+q()),Oe=9+q()*4;f("solid",new ri(1.6+q()*.8,0),fe%3?"#4a8a3c":"#3f7a35",Oe,38+4*1.6+1.2+q(),he,q()*6)}for(let fe=0;fe<14;fe++){let he=-22+fe*3.4;b(16+q()*4,he,.8+q()*.5,fe%3?"#4a8a3c":"#56953f")}for(let[fe,he,Oe,ne]of[[-7,.5,8,1.3],[-10,.3,-6.5,.9],[2,.2,-8.5,.8],[1,.2,8.5,.7],[-2,38*.5,9.5,.6]])y(3*ne,1.8*ne,2.6*ne,N[q()*5|0],fe,he,Oe,q()*9);let z=6,Z=14,Q=(fe,he,Oe,ne,ie,re,ve,I,we)=>{let Ne=[],Ie=[],se=[];for(let Fe=0;Fe<=Z;Fe++){let Ce=Fe/Z,R=we?fe-(fe-he)*Math.sqrt(Ce):fe+(he-fe)*Ce,T=Oe+(ne-Oe)*Ce,K=ie+(re-ie)*Ce;for(let ye=0;ye<=z;ye++){let de=ye/z;Ne.push(R,T,(de-.5)*K),Ie.push(de,ve+(I-ve)*Ce)}}for(let Fe=0;Fe<Z;Fe++)for(let Ce=0;Ce<z;Ce++){let R=Fe*(z+1)+Ce,T=R+z+1;se.push(R,T,R+1,T,T+1,R+1)}let Be=new gt;Be.setAttribute("position",new Je(Ne,3)),Be.setAttribute("uv",new Je(Ie,2)),Be.setIndex(se),Be.computeVertexNormals(),f("fall",Be,null,0,0,0)};Q(16,6,38+.2,38+.2,6.5,7.5,2.6,1,!1),Q(6,-1.5,38+.2,.8,7.5,10,1,0,!0),Q(5.6,-1.9,38-.6,.8,5.5,8.5,1.3,.2,!0);let ce=new Ea(10,28),ee=ce.attributes.position,xe=Math.cos(t.ar),Te=Math.sin(t.ar);for(let fe=0;fe<ee.count;fe++){let he=ee.getX(fe)-3,Oe=-ee.getY(fe),ne=Zi(t.x+he*xe-Oe*Te,t.y+he*Te+Oe*xe);ee.setXYZ(fe,he,(ne-t.h0)/Ut+.35,Oe)}ce.computeVertexNormals(),f("pool",ce,null,0,0,0)}};for(let[N,D,B,H,G,q,O=1]of i){if(!v[N])continue;let z=H*Math.PI/180,Z=Math.cos(z),Q=Math.sin(z),ce=9,ee=-9;for(let[xe,Te]of[[-G/2,-q/2],[G/2,-q/2],[G/2,q/2],[-G/2,q/2],[0,0]]){let fe=Zi(D+xe*Z-Te*Q,B+xe*Q+Te*Z);ce=Math.min(ce,fe),ee=Math.max(ee,fe)}s.compose(o.set((D-500)*Ut,Lt+ee+(eb[N]||0)*Ut*O,(B-500)*Ut),a.setFromEuler(c.set(0,-z,0)),new C(Ut*O,Ut*O,Ut*O)),t={x:D,y:B,ar:z,h0:ee},Lp[N]=Lt+ee+(eb[N]||0)*Ut*O,ee-ce>.002&&N!=="cascade"&&h(G/O,((ee-ce)/Ut+.5)/O,q/O,uE[N]||"#cbbf9f",0,-((ee-ce)/Ut+.4)/O,0),v[N]()}let E=(N,D)=>{let B=0;for(let Q of N)B+=Q.attributes.position.count;let H=new Float32Array(B*3),G=new Float32Array(B*3),q=new Float32Array(B*3),O=D?new Float32Array(B*2):null,z=0;for(let Q of N){let ce=Q.attributes.position.count;H.set(Q.attributes.position.array,z*3),G.set(Q.attributes.normal.array,z*3),Q.attributes.color?q.set(Q.attributes.color.array,z*3):q.fill(1,z*3,(z+ce)*3),O&&O.set(Q.attributes.uv.array,z*2),z+=ce,Q.dispose()}let Z=new gt;return Z.setAttribute("position",new Pt(H,3)),Z.setAttribute("normal",new Pt(G,3)),Z.setAttribute("color",new Pt(q,3)),O&&Z.setAttribute("uv",new Pt(O,2)),Z.computeBoundingSphere(),Z},L=new vt;L.name="lieux";let P=(N,D,B)=>{if(!N.length)return;let H=new Ue(E(N,B),D);return H.castShadow=!0,H.receiveShadow=!0,L.add(H),H};P(e.solid,new tt({vertexColors:!0,roughness:.86,flatShading:!0,side:Zt})),P(e.metal,new tt({vertexColors:!0,roughness:.42,metalness:.6,flatShading:!0}));let U=new tt({color:"#2b3846",roughness:.3,metalness:.25,emissive:"#ffc06a",emissiveIntensity:0});P(e.glass,U),Cu.push([U,1.5]);let V=new tt({color:"#ffffff",vertexColors:!0,roughness:.12,metalness:.05,emissive:"#22d0ff",emissiveIntensity:.05}),te=P(e.water,V);te&&(te.castShadow=!1),Cu.push([V,.85,.05]);let A=new tt({map:n.tex,emissiveMap:n.tex,emissive:"#ffffff",emissiveIntensity:.05,roughness:.7}),j=P(e.sign,A,!0);j&&(j.castShadow=!1),Cu.push([A,.75,.08]);let k=`float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y); }`,J="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",be=`#include <tonemapping_fragment>
#include <colorspace_fragment>`,Y=new qt({uniforms:{uTime:ir,uNight:fi},vertexShader:J,transparent:!0,depthWrite:!1,side:Zt,fragmentShader:`uniform float uTime, uNight; varying vec2 vUv; ${k}
      void main(){ vec2 q = vec2(vUv.x * 9., vUv.y * 2.2 + uTime * 1.9); float s = vn(q) * .55 + vn(q * 2.7 + 5.) * .3 + vn(q * 6.1 - 3.) * .15;
        float st = smoothstep(.32, .8, s), edge = smoothstep(0., .14, vUv.x) * smoothstep(1., .86, vUv.x);
        vec3 c = mix(vec3(.30, .62, .82), vec3(.95, .99, 1.), .3 + .7 * st) * mix(1., .5, uNight);
        gl_FragColor = vec4(c, (.62 + .36 * st) * edge);
        ${be} }`}),oe=new qt({uniforms:{uTime:ir,uNight:fi},vertexShader:J,transparent:!0,depthWrite:!1,side:Zt,fragmentShader:`uniform float uTime, uNight; varying vec2 vUv; ${k}
      void main(){ vec2 d = vUv - vec2(.5, .5); float r = length(d) * 2., a = atan(d.y, d.x);
        float ripple = .5 + .5 * sin(r * 26. - uTime * 3.2 + vn(vec2(a * 3., r * 4.)) * 3.);
        float foam = smoothstep(.55, .0, r) * (.55 + .45 * vn(vec2(a * 5. + uTime * .7, r * 9. - uTime * 2.2)));
        vec3 c = mix(vec3(.18, .55, .78), vec3(.40, .78, .93), ripple * .35 + .2);
        c = mix(c, vec3(.96, .99, 1.), clamp(foam * 1.25, 0., 1.)) * mix(1., .5, uNight);
        gl_FragColor = vec4(c, smoothstep(1., .72, r) * .97);
        ${be} }`}),X=P(e.fall,Y,!0);X&&(X.castShadow=!1,X.receiveShadow=!1,X.renderOrder=4);let Ae=P(e.pool,oe,!0);Ae&&(Ae.castShadow=!1,Ae.receiveShadow=!1,Ae.renderOrder=3),Ke.add(L),Ji.places=L}var Dp=(i,e,t=0)=>{let n=Ct&&Ct.spots&&Ct.spots.cafe;if(!n)return!1;let s=(n[2]||0)*Math.PI/180,r=i-n[0],a=e-n[1],o=r*Math.cos(s)-a*Math.sin(s),c=r*Math.sin(s)+a*Math.cos(s);return Math.abs(o)<30+t&&c>-14-t&&c<26+t},Xu=(i,e,t=0)=>{let n=Ct&&Ct.places;if(!n)return!0;for(let[s,r,a,o,c,l]of n){let u=o*Math.PI/180,f=i-r,h=e-a,d=f*Math.cos(u)+h*Math.sin(u),p=-f*Math.sin(u)+h*Math.cos(u);if(Math.abs(d)<c/2+2+t&&Math.abs(p)<l/2+2+t)return!1}return!0},Ji={};function mE(){let i=Ct&&Ct.spots;if(i){i.tours&&(Ji.tours=aE(i.tours[0],i.tours[1])),i.cafe&&(Ji.cafe=hE(i.cafe[0],i.cafe[1],i.cafe[2]||0),Ji.cafePos=Yt(i.cafe[0],i.cafe[1],Lt+.32));try{pE()}catch(e){console.warn("lieux",e)}}}function Cb(i){if(hn()<=0)return;let e=Ji.cafePos?Ji.cafePos.clone():Yt(It.pos[59][0],It.pos[59][1],Lt+.3),t=[["#ffd34a","#ffffff","#ff9a3c"],["#ff5a7a","#ffd1e0","#ffffff"],["#4fd1ff","#ffffff","#b892ff"],["#7cf08a","#ffffff","#ffd34a"],["#ff4b4b","#ffd34a","#ffffff"]];for(let n=0;n<i;n++)Yn(.9+n*.45+Math.random()*.2,()=>{let s=e.clone().add(new C((Math.random()-.5)*.8,0,(Math.random()-.5)*.5)),r=s.clone().add(new C((Math.random()-.5)*.6,1.5+Math.random()*.9,(Math.random()-.5)*.3));window.SND&&SND.rocket&&SND.rocket();let a=0;en.add(o=>{a+=o/.75;let c=s.clone().lerp(r,1-Math.pow(1-Math.min(1,a),2));if(St.glow.emit({at:c,n:2,color:"#ffe7a0",hdr:2.4,size:.05,size1:.01,speed:.12,up:-.5,life:.45,grav:-.5}),a<1)return!0;let l=t[(n+Math.floor(Math.random()*5))%t.length];return St.glow.emit({at:r,n:An===2?90:60,palette:l,hdr:3.2,size:.075,size1:.01,speed:2.6,up:0,spreadY:2,flat:1,life:1.5,grav:-.7,drag:1.4}),qu(r,l[0],3,.6),window.SND&&SND.boomFw&&SND.boomFw(),!1})})}function gE(){let i=new vt;i.visible=!1;let e=new Bt({color:"#c0392b",roughness:.35,clearcoat:.8}),t=new tt({color:"#1d1b1a",roughness:.8}),n=new tt({color:"#d8dde3",roughness:.25,metalness:.9}),s=new Ue(new li(.5,.08,.24,2,.03),e);s.position.y=.15,i.add(s);let r=new Ue(new li(.26,.05,.2,2,.02),t);r.position.set(-.06,.23,0),i.add(r);let a=new Ue(new li(.18,.05,.36,2,.02),e);a.position.set(.2,.2,0),i.add(a);let o=a.clone();o.position.x=-.24,i.add(o);let c=new Ue(new _t(.01,.01,.24,6),n);c.rotation.x=Math.PI/2,c.position.set(.18,.33,0),i.add(c);let l=new Ue(new _t(.014,.014,.13,6),n);l.position.set(.16,.27,0),l.rotation.z=-.35,i.add(l);let u=new Ue(new Mr(.03,10,8),new tt({color:"#fff6d0",emissive:"#ffe08a",emissiveIntensity:1.4}));u.position.set(.29,.2,0),i.add(u);let f=new _t(.075,.075,.07,14);f.rotateX(Math.PI/2);for(let[h,d]of[[.18,.16],[.18,-.16],[-.2,.16],[-.2,-.16]]){let p=new Ue(f,t);p.position.set(h,.075,d),i.add(p)}return i.rotation.y=-.55,i.traverse(h=>{h.isMesh&&(h.castShadow=!0)}),i}var gp=null;function bE(){let i=new vt;i.visible=!1,gp||(gp=Kn(128,128,(s,r,a)=>{s.fillStyle="#b07a43",s.fillRect(0,0,r,a);for(let o=0;o<a;o+=32)s.fillStyle=o%64?"#a06c3a":"#bb8550",s.fillRect(0,o+2,r,28);s.strokeStyle="#6b4424",s.lineWidth=10,s.strokeRect(5,5,r-10,a-10),s.beginPath(),s.moveTo(10,10),s.lineTo(r-10,a-10),s.stroke()}));let e=new tt({map:gp,roughness:.85}),t=new Ue(new qe(.19,.19,.19),e);t.position.set(0,.4,.26),t.rotation.y=.2;let n=new Ue(new qe(.17,.17,.17),e);n.position.set(.02,.58,.25),n.rotation.y=-.25;for(let s of[t,n])s.castShadow=!0,i.add(s);return i}function xE(i){let e=[],t=[],n=[],s=[],r=[],a=[],o=S=>S.map(M=>Et(M)),c={1:o(["#f1e6d0","#eee0c6","#f3ead8"]),2:o(["#d8bd8f","#cfae7c","#e0c79c","#c9a678","#d6b88a"]),3:o(["#eadfca","#e8d5b5","#f1e6d0","#dccab0","#e9d0ad","#ecd9bf"]),4:o(["#f4efe6","#efe6d6","#f2e2c6","#f6f0e4"]),5:o(["#b9b3a8","#a89f92","#c9c2b5"]),6:o(["#d2b98c"])},l=[o(["#84452f","#78402e","#8f5034","#7c4a36","#965236","#8a4b35"]),o(["#4b5563","#525c6b","#444c58"]),o(["#c4643c","#b85a36","#cf7046"]),o(["#7e848c","#8b8f94","#6f757d"])],u=Et("#cdb48a"),f=o(["#b5694a","#c9b08a","#a65f45"]),h=0,d=1,p=0,x=(S,M,v,E,L,P,U=p)=>{let V=M[0]-S[0],te=M[1]-S[1],A=M[2]-S[2],j=v[0]-S[0],k=v[1]-S[1],J=v[2]-S[2],be=te*J-A*k,Y=A*j-V*J,oe=V*k-te*j,X=Math.hypot(be,Y,oe)||1;be/=X,Y/=X,oe/=X;for(let[Ae,N]of[[S,E],[M,L],[v,P||L]])e.push(Ae[0],Ae[1],Ae[2]),t.push(be,Y,oe),n.push(N.r,N.g,N.b),s.push(h),r.push(U),a.push(d)},m=(S,M,v,E,L,P,U)=>{x(S,M,v,L,L,P,U),x(S,v,E,L,P,P,U)},g=(S,M)=>S[M%S.length];for(let S of Ct.h){let[M,v,E,L,P,U,V,te,A,j,k,J]=S,be=M/10,Y=v/10;if(!i(be,Y,Math.max(E,L)/20))continue;let oe=Ja(M,v),X=E/10*Ut,Ae=L/10*Ut,N=P/10*Math.PI/180,D=Math.cos(N),B=Math.sin(N),H=-B,G=D,q=(se,Be)=>[oe[0]+D*se+H*Be,oe[1]+B*se+G*Be],O=U/100*Ut,z=V/100*Ut;d=k/100*Ut;let Z=g(c[A]||c[3],J*7+3).clone().multiplyScalar(.95+ft(J,2)*.1),Q=Z.clone().multiplyScalar(.72),ce=g(l[j]||l[0],J*5+1).clone().multiplyScalar(.9+ft(J,6)*.18);if(te===3){let se=X,Be=10,Fe=Zi(be,Y),Ce=Lt+Fe-.006,R=Ce+.006+O,T=R+z;h=Ce,p=6;for(let K=0;K<Be;K++){let ye=K/Be*Math.PI*2,de=(K+1)/Be*Math.PI*2,Me=[oe[0]+Math.cos(ye)*se,oe[1]+Math.sin(ye)*se],Pe=[oe[0]+Math.cos(de)*se,oe[1]+Math.sin(de)*se];m([Pe[0],Ce,Pe[1]],[Me[0],Ce,Me[1]],[Me[0],R,Me[1]],[Pe[0],R,Pe[1]],u.clone().multiplyScalar(.72),u,6);let ue=[oe[0]+Math.cos(ye)*se*1.18,oe[1]+Math.sin(ye)*se*1.18],me=[oe[0]+Math.cos(de)*se*1.18,oe[1]+Math.sin(de)*se*1.18];x([me[0],R-z*.06,me[1]],[ue[0],R-z*.06,ue[1]],[oe[0],T,oe[1]],l[1][0],l[1][0],l[1][1],11)}continue}let ee=[q(-X/2,-Ae/2),q(X/2,-Ae/2),q(X/2,Ae/2),q(-X/2,Ae/2)],xe=9,Te=-9;for(let[se,Be]of ee){let Fe=Zi(se/Ut+500,Be/Ut+500);xe=Math.min(xe,Fe),Te=Math.max(Te,Fe)}let fe=Lt+xe-.006,he=Lt+Te+O;h=Lt+Te,p=A;for(let se=0;se<4;se++){let Be=ee[se],Fe=ee[(se+1)%4];m([Fe[0],fe,Fe[1]],[Be[0],fe,Be[1]],[Be[0],he,Be[1]],[Fe[0],he,Fe[1]],Q,Z,A)}let Oe=10+j,ne=Math.min(Ae*.09,.012),ie=(se,Be,Fe)=>{let Ce=q(se,Be);return[Ce[0],Fe,Ce[1]]},re=he-z*.1*(ne>0);if(te===2||z<.002){let se=ce.clone().multiplyScalar(.95);if(m(ie(-X/2,-Ae/2,he),ie(X/2,-Ae/2,he),ie(X/2,Ae/2,he),ie(-X/2,Ae/2,he),se,se,13),X>.04&&J%3===0){let Be=Math.min(X,Ae)*.22,Fe=Be*.7,Ce=X*.18;p=6;for(let R=0;R<4;R++){let T=[[-1,-1],[1,-1],[1,1],[-1,1]][R],K=[[-1,-1],[1,-1],[1,1],[-1,1]][(R+1)%4];m(ie(Ce+K[0]*Be/2,K[1]*Be/2,he),ie(Ce+T[0]*Be/2,T[1]*Be/2,he),ie(Ce+T[0]*Be/2,T[1]*Be/2,he+Fe),ie(Ce+K[0]*Be/2,K[1]*Be/2,he+Fe),c[5][0],c[5][1],6)}m(ie(Ce-Be/2,-Be/2,he+Fe),ie(Ce+Be/2,-Be/2,he+Fe),ie(Ce+Be/2,Be/2,he+Fe),ie(Ce-Be/2,Be/2,he+Fe),c[5][2],c[5][2],13)}continue}let ve=he+z,I=X/2+ne,we=Ae/2+ne,Ne=ce.clone().multiplyScalar(.82),Ie=ce.clone().multiplyScalar(1.08);if(te===0){let se=X/2+ne*.6;m(ie(-I,-we,re),ie(I,-we,re),ie(se,0,ve),ie(-se,0,ve),Ne,ce,Oe),m(ie(I,we,re),ie(-I,we,re),ie(-se,0,ve),ie(se,0,ve),Ie,ce,Oe);let Be=Z.clone().multiplyScalar(.97);x(ie(-X/2,-Ae/2,he),ie(-X/2,Ae/2,he),ie(-X/2,0,ve-z*.02),Be,Be,Be,6),x(ie(X/2,Ae/2,he),ie(X/2,-Ae/2,he),ie(X/2,0,ve-z*.02),Be,Be,Be,6)}else{let se=Math.max(0,X/2-Ae/2);m(ie(-I,-we,re),ie(I,-we,re),ie(se,0,ve),ie(-se,0,ve),Ne,ce,Oe),m(ie(I,we,re),ie(-I,we,re),ie(-se,0,ve),ie(se,0,ve),Ie,ce,Oe),x(ie(I,-we,re),ie(I,we,re),ie(se,0,ve),ce,ce,ce,Oe),x(ie(-I,we,re),ie(-I,-we,re),ie(-se,0,ve),ce.clone().multiplyScalar(.92),ce,ce,Oe)}if(ft(J,9)<.55&&Ae>.012){let se=Math.max(.0035,Ae*.09),Be=(ft(J,10)-.5)*X*.6,Fe=Ae*.14,Ce=he+z*.55,R=ve+z*.22+se,T=g(f,J),K=T.clone().multiplyScalar(.8);p=20;let ye=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([de,Me])=>[Be+de*se/2,Fe+Me*se/2]);for(let de=0;de<4;de++){let Me=ye[de],Pe=ye[(de+1)%4];m(ie(Pe[0],Pe[1],Ce),ie(Me[0],Me[1],Ce),ie(Me[0],Me[1],R),ie(Pe[0],Pe[1],R),K,T,20)}m(ie(ye[0][0],ye[0][1],R),ie(ye[1][0],ye[1][1],R),ie(ye[2][0],ye[2][1],R),ie(ye[3][0],ye[3][1],R),K,K,20)}}for(let S=0;S<e.length;S+=9)if(t[S+1]<-.2){for(let E=0;E<9;E++)t[S+E]=-t[S+E];for(let E=0;E<3;E++){let L=S+3+E,P=S+6+E;[e[L],e[P]]=[e[P],e[L]]}let M=S,v=(E,L)=>{for(let P=0;P<L;P++){let U=M/3*L+L+P,V=M/3*L+2*L+P;[E[U],E[V]]=[E[V],E[U]]}};v(n,3),v(s,1),v(r,1),v(a,1)}let b=new gt;b.setAttribute("position",new Je(e,3)),b.setAttribute("normal",new Je(t,3)),b.setAttribute("color",new Pt(new Uint8Array(n.map(S=>Math.round(Math.min(1,S)*255))),3,!0)),b.setAttribute("bb",new Je(s,1)),b.setAttribute("sh",new Je(a,1)),b.setAttribute("st",new Pt(new Uint8Array(r),1));let _=new tt({vertexColors:!0,roughness:.8,metalness:0});_.onBeforeCompile=S=>{S.uniforms.uNight=fi,S.vertexShader=`attribute float bb; attribute float sh; attribute float st; varying float vBB; varying float vSH; varying float vST; varying vec3 vHP; varying vec3 vHN;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vHP = position; vHN = normal; vBB = bb; vSH = sh; vST = st;`),S.fragmentShader=`uniform float uNight; varying float vBB; varying float vSH; varying float vST; varying vec3 vHP; varying vec3 vHN;
float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
`+S.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
        totalEmissiveRadiance += win * lit * uNight * vec3(2.6, 1.75, .8);`)};let y=new Ue(b,_);y.castShadow=!0,y.receiveShadow=!0,Ke.add(y),Ru.houses=y}var Np=null;function qa(i,e,t,n,s,r,a,o){let c=new li(i,e,t,2,n),l=c.index?c.toNonIndexed():c;if(l.translate(s,r,a),o){let u=new Ye(o),f=l.attributes.position.count,h=new Float32Array(f*3);for(let d=0;d<f;d++)u.toArray(h,d*3);l.setAttribute("color",new Pt(h,3))}return l}function bp(i){let e=i.map(s=>s.index?s.toNonIndexed():s),t=["position","normal","color"].filter(s=>e.every(r=>r.attributes[s])),n=new gt;for(let s of t){let r=e.reduce((c,l)=>c+l.attributes[s].array.length,0),a=new Float32Array(r),o=0;for(let c of e)a.set(c.attributes[s].array,o),o+=c.attributes[s].array.length;n.setAttribute(s,new Pt(a,3))}return n}function vE(){let i=[],e=[],t=[],n="#fbf8f1",s="#8f9cb0",r="#b9c3d1",a="#1f232b",o="#ffa630",c=(d,p,x,m,g=0,b=0,_=0)=>{i.push(...d,...p,...x);let y=new Ye(m);for(let S=0;S<3;S++)e.push(y.r,y.g,y.b);t.push(g,b,_)},l=[.052,.004,0],u=[-.042,.004,0],f=[[.012,.017,0],[.012,.002,.016],[.012,-.012,0],[.012,.002,-.016]];for(let d=0;d<4;d++){let p=f[d],x=f[(d+1)%4];c(l,p,x,n),c(u,x,p,d===2||d===1?n:"#eef0f2")}c([.052,.006,0],[.07,.002,0],[.052,0,.004],o),c([.052,.006,0],[.052,0,-.004],[.07,.002,0],o);for(let d of[1,-1]){c([-.036,.004,0],[-.07,.002,d*.024],[-.058,.003,0],s);let p=[.024,.006,d*.012],x=[-.02,.006,d*.012],m=[.02,.005,d*.062],g=[-.03,.004,d*.058],b=[.008,.003,d*.098],_=[-.026,.003,d*.094],y=[-.022,.002,d*.132];c(p,x,m,r,0,0,.5),c(x,g,m,s,0,.5,.5),c(m,g,b,s,.5,.5,.78),c(g,_,b,s,.5,.78,.78),c(b,_,y,a,.78,.78,1)}let h=new gt;return h.setAttribute("position",new Je(i,3)),h.setAttribute("color",new Je(e,3)),h.setAttribute("wing",new Je(t,1)),h.computeVertexNormals(),h}function _E(){let i=[],e=An===2?21:14,t=vE(),n=new tt({vertexColors:!0,roughness:.75,side:Zt,flatShading:!0});n.onBeforeCompile=p=>{p.uniforms.uTime=ir,p.vertexShader=`uniform float uTime; attribute float wing;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      #ifdef USE_INSTANCING
        float ph = instanceMatrix[3].x * 7. + instanceMatrix[3].z * 3.;
        float glide = smoothstep(-.35, .35, sin(uTime * .8 + ph * 1.7));           // tant\xF4t elles battent des ailes, tant\xF4t elles planent
        float flap = mix(.32, sin(uTime * 9.5 + ph), glide);
        float w = wing * wing;
        transformed.y += w * flap * .07 + wing * .006;
        transformed.z *= 1. - w * abs(flap) * .12;
      #endif`)};let s=new pn(t,n,e);s.castShadow=!1,s.frustumCulled=!1,Ke.add(s);let r=[[-2.2,-1.6,2.2,1.9,.21],[2.6,1.4,1.7,2.3,-.17],[.4,-3.4,2.8,2.7,.13]].slice(0,e/7),a=new ot,o=new Ot,c=new Cn,l=new C,u=new C(1,1,1);i.push(p=>{let x=fi.value<.55;if(s.visible=x,!x)return;let m=0;r.forEach(([g,b,_,y,S],M)=>f(v=>{let E=p*S+v*.16+M*2,L=_+Math.sin(p*.5+v)*.25+v%3*.12;l.set(g+Math.cos(E)*L,y+Math.sin(p*1.3+v*1.7)*.12+v%2*.08,b+Math.sin(E)*L*.7),c.set((S>0?-.3:.3)+Math.sin(p*1.1+v)*.12,-E-(S>0?Math.PI/2:-Math.PI/2),Math.sin(p*1.3+v*1.7)*.1,"YXZ"),o.setFromEuler(c),a.compose(l,o,u.set(1,1,1).multiplyScalar((.85+v%3*.12)*.7)),m<e&&s.setMatrixAt(m++,a)})),s.instanceMatrix.needsUpdate=!0});function f(p){for(let x=0;x<7;x++)p(x)}let h=[],d=(p,x)=>!Xu(p/10,x/10,1.5);for(let p of Ct&&Ct.c||[]){let x=[];for(let m=0;m<p.length;m+=2){let g=d(p[m],p[m+1]);if(!g&&x.length)for(let b=1;b<8&&!g;b++)g=d(cn(x[x.length-2],p[m],b/8),cn(x[x.length-1],p[m+1],b/8));g?(x.length>=4&&h.push(x),x=[],d(p[m],p[m+1])||x.push(p[m],p[m+1])):x.push(p[m],p[m+1])}x.length>=4&&h.push(x)}if(h.length){let p=h.map(Y=>{let oe=[];for(let N=0;N<Y.length;N+=2){let[D,B]=Ja(Y[N],Y[N+1]);oe.push(new Ee(D,B))}let X=0,Ae=[0];for(let N=1;N<oe.length;N++)X+=oe[N].distanceTo(oe[N-1]),Ae.push(X);return{p:oe,d:Ae,L:X}}).filter(Y=>Y.L>.3),x=Math.min(p.length,An===2?16:10),m=bp([qa(.1,.024,.05,.01,0,.02,0),qa(.06,.008,.047,.004,-.007,.056,0),qa(.012,.012,.052,.005,.046,.016,0)]),g=qa(.056,.02,.044,.006,-.007,.042,0),b=bp([-1,1].flatMap(Y=>[-1,1].map(oe=>{let X=new _t(.0115,.0115,.009,10);return X.rotateX(Math.PI/2),X.translate(Y*.031,.0115,oe*.023),X}))),_=bp([-1,1].flatMap(Y=>[qa(.004,.007,.011,.002,.0505,.024,Y*.016,"#fff6c8"),qa(.004,.006,.01,.002,-.0505,.024,Y*.017,"#ff3b30")])),y=new Bt({roughness:.32,clearcoat:.9,clearcoatRoughness:.2}),S=new tt({color:"#203a5c",roughness:.08,metalness:.55,envMapIntensity:1.6}),M=new tt({color:"#1d1d22",roughness:.8}),v=new tn({vertexColors:!0,toneMapped:!1}),E=new pn(m,y,x),L=new pn(g,S,x),P=new pn(b,M,x),U=new pn(_,v,x),V=["#e74c3c","#ffcf3a","#3d8bfd","#f4f1ea","#2ecc71","#ff8a3a","#9b6bff","#1abc9c","#ff7aa2","#5a6b7d"];for(let Y=0;Y<x;Y++)E.setColorAt(Y,Et(V[Y%V.length]));let te=new mn(.14,.085);te.rotateX(-Math.PI/2),te.translate(0,.0015,0);let A=new pn(te,new tn({map:lo(),color:"#000",transparent:!0,opacity:.42,depthWrite:!1}),x);for(let Y of[E,L,P,U,A])Y.castShadow=!1,Y.receiveShadow=Y!==U&&Y!==A,Y.frustumCulled=!1,Ke.add(Y);let j=Y=>Y.map((oe,X)=>X%4===3),k=Array.from({length:x},(Y,oe)=>({r:p[oe%p.length],s:ft(oe,40)*p[oe%p.length].L,dir:ft(oe,41)<.5?1:-1,sp:.16+ft(oe,42)*.1,wait:0})),J=j(k),be=0;i.push(Y=>{let oe=Math.min(.1,Math.max(0,Y-be));be=Y,k.forEach((X,Ae)=>{X.wait>0?X.wait-=oe:X.s+=X.dir*X.sp*oe,X.s>X.r.L&&(X.s=X.r.L,X.dir=-1,X.wait=.8+ft(Ae,43)*2),X.s<0&&(X.s=0,X.dir=1,X.wait=.8+ft(Ae,44)*2);let N=X.r.d,D=1;for(;D<N.length-1&&N[D]<X.s;)D++;let B=X.r.p[D-1],H=X.r.p[D],G=(X.s-N[D-1])/Math.max(1e-6,N[D]-N[D-1]),q=B.x+(H.x-B.x)*G,O=B.y+(H.y-B.y)*G,z=Math.atan2(-(H.y-B.y)*X.dir,(H.x-B.x)*X.dir),Z=X.wait>0?0:Math.abs(Math.sin(Y*22+Ae))*.0012;l.set(q,Lt+Ui(q,O)+.001+Z,O),c.set(0,z,0),o.setFromEuler(c),a.compose(l,o,(J[Ae]?u.set(1.18,1.16,1.02):u.set(1,1,1)).multiplyScalar(.55)),E.setMatrixAt(Ae,a),L.setMatrixAt(Ae,a),P.setMatrixAt(Ae,a),U.setMatrixAt(Ae,a),A.setMatrixAt(Ae,a)}),E.instanceMatrix.needsUpdate=!0,L.instanceMatrix.needsUpdate=!0,P.instanceMatrix.needsUpdate=!0,U.instanceMatrix.needsUpdate=!0,A.instanceMatrix.needsUpdate=!0,v.color.setScalar(.55+fi.value*1.6)})}i.push(()=>{if(Ji.cafeGlass){let p=fi.value;Ji.cafeGlass[0].emissiveIntensity=p*1.6,Ji.cafeGlass[1].emissiveIntensity=p*1.2}}),Np=p=>{for(let x of i)x(p)}}var ro=null;Ve.sync=(i,e)=>{if(!Ve.ok||!i)return;Sn=i;for(let s of i.players){qS(s,e===s.n);let r=Tt[s.n];r.g.visible=!$c.has(s.n),r.mau.visible=!!s.maurice;let a=r.forceQ!=null?r.forceQ:s.mission==="Quad"&&!s.hosp&&!s.jail,o=a?.2:0;r.quad.visible=a,r.crates.visible=r.forceC!=null?r.forceC:s.mission==="M2",r.body.position.y=o,r.lift=o,r.sp.position.y=r.hy+o,r.mau.position.y=r.mauY+o,r.crates.position.y=o,JS(s)}for(let s of nr)i.players.some(r=>r.n===s)||(Tt[s].g.visible=!1);ZS(i);let t=i.players[i.cur];if(t&&!i.over&&!t.rank){let s=Tt[t.n],r=Et(Qt.colors[t.n]);ro!==t.n&&(co.uniforms.uA.value=0,ro=t.n,hn()>0&&Zu(s.at.clone().setY(s.at.y+.005),Qt.colors[t.n],.9,.7)),jn.visible=!0,ui.visible=!0,co.uniforms.uCol.value.copy(r),ku.color.copy(r).multiplyScalar(2),en.has(tb)||en.add(tb)}else jn.visible=!1,ui.visible=!1,ro=null;let n=Math.max(0,...i.players.map(s=>s.rank?1:(N0[s.pos]!=null?N0[s.pos]:s.pos)/59));if(fb(i.over?.92:Du(.12,.95,n)*.92),Oi&&Mn!=="free"){let s=i.players.find(r=>r.n===Oi);s&&uo(s)}ht()};function tb(){if(!ro||!jn.visible)return!1;let i=Tt[ro];return jn.position.set(i.g.position.x,i.g.position.y+1.2,i.g.position.z),ui.position.set(i.g.position.x,i.at.y+.006,i.g.position.z),!!i.anim}Ve.follow=i=>{if(!Ve.ok||(Oi=i,performance.now()<ei))return;Mn="follow",Is(!1);let e=Sn&&Sn.players.find(t=>t.n===i);e&&uo(e),ht()};Ve.overview=()=>{Ve.ok&&(Mn="overview",ei=0,Oi=null,Yu(),Is(!1),ht())};Ve.recenter=()=>{if(ei=0,Mn="follow",Is(!1),Oi&&Sn){let i=Sn.players.find(e=>e.n===Oi);if(i){uo(i),ht();return}}Ve.overview()};Ve.setMe=(i,e)=>{Ve.ok&&(xb(i,e),Sn&&Ve.sync(Sn))};var Hr=null,$c=new Set;function yE(i){if(!i)return null;let e=Ct&&Ct.places||[],t=Ct&&Ct.spots||{};if(i.place){let n=e.find(s=>s[0]===i.place);if(n)return{x:n[1],y:n[2],r:Math.max(n[4],n[5])}}return i.spot&&t[i.spot]?{x:t[i.spot][0],y:t[i.spot][1],r:i.spot==="tours"?34:24}:i.tile!=null&&It&&It.pos[i.tile]?{x:It.pos[i.tile][0],y:It.pos[i.tile][1],r:18}:null}Ve.flyTo=i=>{if(!Ve.ok)return!1;let e=yE(i);if(!e)return!1;let t=Yt(e.x,e.y),n=lt.aspect<.9;Hr&&en.delete(Hr),Mn="free",ei=performance.now()+1e9,Is(!1),Ps=2.3,Uu=i.up!=null&&i.place&&Lp[i.place]!=null,Uu&&(Ku=Lp[i.place]-(_n?Ui(t.x,t.z)*.8:0)+i.up*Ut),Object.assign(at,{tx:t.x,tz:t.z,pol:i.pol||.96,az:tl()+(i.az!=null?i.az:-.32),dist:ln(ho(e.r*Ut*(n?1.25:1.05))*(i.zoom||1),i.near||1.25,4)}),Hr=c=>(at.az+=c*.06,!0),en.add(Hr),$c.clear();let s=Math.sin(at.pol)*at.dist,r=new C(t.x+s*Math.sin(at.az),t.y+Math.cos(at.pol)*at.dist,t.z+s*Math.cos(at.az)),a=new fc(t,r),o=new C;for(let c in Tt){let l=Tt[c];if(!l.g.visible)continue;(l.g.position.distanceTo(t)<Math.max(.55,at.dist*.55)||a.closestPointToPoint(l.g.position,!0,o).distanceTo(l.g.position)<Math.max(.4,at.dist*.3))&&($c.add(c),l.g.visible=!1)}return ht(),!0};Ve.flyEnd=()=>{if(Uu&&(Ku=0,Uu=!1),!!Hr){en.delete(Hr),Hr=null;for(let i of $c)Tt[i]&&(!Sn||Sn.players.some(e=>e.n===i))&&(Tt[i].g.visible=!0);if($c.clear(),!!Ve.ok){if(ei=0,Ps=2.8,Yn(1.6,()=>{Ps=5.5}),Oi&&Sn){let i=Sn.players.find(e=>e.n===Oi);if(i){Mn="follow",uo(i),ht();return}}Ve.overview()}}};var vn=null,ao=null;function kp(){vn&&(Ke.remove(vn),vn.traverse(i=>{i.geometry&&i.geometry.dispose()}),vn=null,ao&&(en.delete(ao),ao=null),Ve._freeze=!1,jn&&(jn.visible=!0),ui&&(ui.visible=!0))}function ME(i,e,t,n){let s=["#f4c34a","#c9d2dc","#d58a4a"][i],r=["#8a5a10","#5d6670","#7a4120"][i],a=Kn(256,256,u=>{let f=u.createLinearGradient(0,0,0,256);f.addColorStop(0,s),f.addColorStop(1,r),u.fillStyle=f,u.fillRect(0,0,256,256),u.font='400 170px "Lilita One",sans-serif',u.textAlign="center",u.textBaseline="middle",u.lineWidth=22,u.strokeStyle="#1b0f08",u.strokeText(String(i+1),128,140),u.fillStyle="#fff",u.fillText(String(i+1),128,140)}),o=new Bt({color:s,metalness:i===0?.7:.55,roughness:.3,clearcoat:.6}),c=new Bt({map:a,metalness:.2,roughness:.35,clearcoat:.8}),l=new Ue(new li(e,t,n,3,.03),[o,o,o,o,c,o]);return l.castShadow=l.receiveShadow=!0,l}Ve.podium=i=>{if(!Ve.ok||!i||!i.length)return;kp(),Wu(!1);let e=It.pos[59],t=Yt(e[0],e[1],0),n=new C(-t.x,0,-t.z).normalize(),s=t.x+n.x*1.05,r=t.z+n.z*1.05,a=Lt+Ui(s,r);vn=new vt,vn.position.set(s,a-1.2,r),Ke.add(vn);let o=new Bt({color:"#7a1420",roughness:.75,sheen:1,sheenColor:Et("#ff6a7a")}),c=new Ue(new _t(1.08,1.16,.26,72),[o,new tt({color:"#2a1810",roughness:.4}),o]);c.position.y=.13,c.receiveShadow=!0,vn.add(c);let l=new Ue(new zi(1.1,.028,10,96),pb());l.rotation.x=Math.PI/2,l.position.y=.26,vn.add(l);let u=new Ue(new zi(1.14,.012,6,96),new tt({color:"#fff2c0",emissive:"#ffd77a",emissiveIntensity:2.6}));u.rotation.x=Math.PI/2,u.position.y=.2,vn.add(u);let f=tl(),h=f,d=[{x:0,h:.62},{x:-.6,h:.44},{x:.6,h:.31}],p=[];d.forEach((b,_)=>{if(!i[_])return;let y=ME(_,.54,b.h,.5);y.position.set(b.x,.26+b.h/2,0),vn.add(y),p.push(new C(b.x,.26+b.h,0))});for(let b=3;b<i.length;b++){let _=b-3,y=_%2?-1:1,S=(96+Math.floor(_/2)*30)*Math.PI/180;p.push(new C(Math.sin(S)*y*.88,.26,Math.cos(S)*.88))}vn.rotation.y=h,ti(1.1,b=>{vn.position.y=a-1.2+1.2*Vr(b)}),Ve._freeze=!0,jn&&(jn.visible=!1),ui&&(ui.visible=!1),jt.maurice&&(jt.maurice.visible=!1);for(let b of nr)Tt[b]&&!i.includes(b)&&(Tt[b].g.visible=!1);let x=[2.9,1.6,.9,.35,.35,.35,.35,.35];i.forEach((b,_)=>{let y=Tt[b];y&&(y.g.visible=!1,Yn(x[_]||.35,()=>{if(!vn)return;let S=p[_].clone().applyAxisAngle(new C(0,1,0),h).add(new C(s,a,r));y.g.position.copy(S),y.at=S.clone(),y.g.rotation.y=h,y.tsc=_===0?1.16:_<3?1.04:.82,y.g.visible=!0,y.body.position.y=0,y.lift=0,y.sp.position.y=y.hy,y.quad.visible=!1,y.crates.visible=!1,y.mau.visible=!1,ti(.55,M=>y.g.scale.setScalar(y.tsc*Vr(M))),St.glow.emit({at:S.clone().setY(S.y+.5),n:_===0?60:26,palette:_===0?["#ffd34a","#fff3c0","#ffffff"]:["#ffffff",Qt.colors[b]||"#ffd34a"],hdr:2.4,size:.07,speed:2,up:1,life:1,grav:-1.5}),_===0&&(St.conf.burst(S.clone().setY(S.y+1.2),180,db,1.3),qu(S.clone().setY(S.y+1),"#ffd34a",7,1.6),tr(.5),$u(S.clone().setY(S.y+1.55),"CHAMPION !","#ffd34a",.55,2.6)),ht()}))}),fb(.88,!0);for(let b=0;b<6;b++)Yn(3+b*2.4,()=>{vn&&Cb(3)});Mn="free",ei=performance.now()+1e9,Is(!1);let m=lt.aspect<.9,g=m?-.1:-.8;Object.assign(at,{tx:s+Math.sin(f)*g,tz:r+Math.cos(f)*g,pol:m?.98:1,az:f,dist:ho(m?2:2.45)}),Yn(3.6,()=>{if(!vn||ao)return;let b=0;ao=_=>vn?(b+=_,at.az=f+Math.sin(b*.22)*.55,!0):!1,en.add(ao),ht()}),ht()};Ve.endPodium=()=>{kp(),ht()};Ve.reset=()=>{if(Ve.ok){kp(),Wu(!1),Sn=null,ro=null;for(let i in Qn)Qn[i].shown={y:0,o:0},Qn[i].cubes.count=0,Qn[i].sig="",Qn[i].sigObj=null;jt.missionSig="",jt.trophSig="",Jc=-1,Zc(0),Jc=0,Ve.overview(),hn()>0&&!Qc&&(Object.assign(ut,{tx:0,tz:0,dist:at.dist*2.1,pol:.2,az:at.az-1.3}),Ps=1.7,Yn(2.6,()=>{Ps=5.5}))}};var Ki=null,xp=null,Pb={smooth:1.2,slow:.5,turn:2,maxTurn:50,look:1.7,side:.35};function SE(){let i=Math.min(59,It.pos.length-1),e=(r,a)=>{let o=Yt(r,a,0);return[o.x,o.z]},t=[];for(let r=i;r>=0;r--)t.push(e(It.pos[r][0],It.pos[r][1]));let n=(Ct&&Ct.places||[]).filter(r=>!/^(tennis2|parking)$/.test(r[0])).map(r=>e(r[1],r[2])),s=Ct&&Ct.spots||{};for(let r of["tours","cafe"])s[r]&&n.push(e(s[r][0],s[r][1]));return v0(t,n,Pb)}Ve.intro=(i,e=13)=>new Promise(t=>{if(!Ve.ok||hn()===0||Qc){t();return}Ve.skipIntro(),Ve.idleSpin(!1),xp||(xp=SE());let n=lt.aspect<.9,s=[.04,.8],r=[.66,.86],a=[.86,.97],o=_0(xp,e*(s[1]-s[0]),Pb),c=Ct&&Ct.spots||{},l=c.cafe?Yt(c.cafe[0],c.cafe[1],0):null,u=l?[l.x,l.z]:[o.tx[0],o.tz[0]],f=It.pos[0],h=Yt(f[0],f[1],0),d=[h.x,h.z],p=n?3.6:3.2,x=.98,m=o.az[0],g={tx:u[0],tz:u[1],dist:n?2.6:2.2,pol:1.1,az:m+Math.PI-1.2},b=o.az[o.M],_={tx:d[0],tz:d[1]+.25,dist:n?4.4:4,pol:.92,az:Ad(0,b)},y=i.filter(L=>Tt[L]);for(let L of y)Tt[L].hold=!0,Tt[L].g.scale.setScalar(.001);let S=0;Mn="free",ei=performance.now()+1e9,Is(!1);let M=(L,P,U)=>L+(P-L)*U,v=L=>{if(Ki!==v)return!1;v.manual||(v.t=(performance.now()-v.t0)/1e3/e);let P=Math.min(1,v.t),U=y0(o,(P-s[0])/(s[1]-s[0])),V={tx:U.tx,tz:U.tz,dist:p,pol:x,az:U.az},te=hu((P-.02)/.3);te<1&&(V={tx:M(g.tx,V.tx,te),tz:M(g.tz,V.tz,te),dist:M(g.dist,V.dist,te),pol:M(g.pol,V.pol,te),az:M(g.az,V.az,te)});let A=hu((P-r[0])/(r[1]-r[0]));A>0&&(V={tx:M(V.tx,_.tx,A),tz:M(V.tz,_.tz,A),dist:M(V.dist,_.dist,A),pol:M(V.pol,_.pol,A),az:M(V.az,_.az,A)}),Object.assign(ut,V),Object.assign(at,ut);let j=Math.floor(ln((P-a[0])/(a[1]-a[0]),0,1)*y.length+(P>a[0]?1:0));for(;S<Math.min(j,y.length);){let k=Tt[y[S]],J=S++;if(k.hold=!1,ti(.5,be=>k.g.scale.setScalar(Math.max(.001,k.tsc*Vr(be)))),St.glow.emit({at:k.g.position.clone().setY(k.g.position.y+.5),n:18,palette:["#ffffff",Qt.colors[y[J]]||"#ffd34a"],hdr:2.2,size:.06,speed:1.6,up:1,life:.7,grav:-1.5}),window.SND&&SND.select&&J===y.length-1)try{SND.stamp()}catch{}}return P>=1?(E(),!1):!0},E=()=>{if(Ki===v){Ki=null;for(let L of y){let P=Tt[L];P.hold=!1,P.g.scale.x<P.tsc*.9&&P.g.scale.setScalar(P.tsc)}ei=0,Mn="overview",Ps=3,Yn(1.2,()=>{Ps=5.5}),t(),ht()}};v.t=0,v.t0=performance.now(),Ki=v,v.finish=E,en.add(v),ht()});Ve.skipIntro=()=>{Ki&&Ki.finish&&Ki.finish()};Ve.idleSpin=i=>{Ve.ok&&(Ve._spin&&(en.delete(Ve._spin),Ve._spin=null),i&&(Yu(),at.pol=.78,at.dist=ho(lt.aspect<.9?7.4:9.5),Ve._spin=e=>(at.az+=e*.09,ut.az=at.az,!0),en.add(Ve._spin),ht()))};function EE(i,e){if(!yn.post)return;let t=Rt.extensions;if(!Rt.capabilities.isWebGL2||!(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"))){yn.post=!1,Rt.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));return}try{let n=new sn(i,e,{type:gn,samples:/nomsaa/.test(er)?0:Rt.capabilities.isWebGL2?yn.msaa:0});if(In=new fu(Rt,n),In.addPass(new du(Ke,lt)),In.addPass(new Zs({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
        void main(){ vec4 c = texture2D(tDiffuse, vUv); bool bad = !(c.r == c.r) || !(c.g == c.g) || !(c.b == c.b) || c.r > 6e4 || c.g > 6e4 || c.b > 6e4;
          gl_FragColor = bad ? vec4(0., 0., 0., 1.) : vec4(clamp(c.rgb, 0., 24.), c.a); }`})),to=new Ga(new Ee(i/2,e/2),.38,.4,1.65),/nobloom/.test(er)||In.addPass(to),kr=new Zs({uniforms:{tDiffuse:{value:null},uTime:{value:0},uNight:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime; uniform float uNight; varying vec2 vUv;
        void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 d = vUv - .5;
          float v = smoothstep(.9, .28, length(d * vec2(1., .92))); c.rgb *= mix(.62 - uNight * .1, 1., v);
          float l = dot(c.rgb, vec3(.2126, .7152, .0722)); c.rgb = mix(vec3(l), c.rgb, 1.1);
          c.rgb *= mix(vec3(1.03, 1., .96), vec3(.96, .98, 1.06), uNight);
          c.rgb += (fract(sin(dot(vUv * vec2(812., 931.) + fract(uTime) * 61.7, vec2(12.9898, 78.233))) * 43758.5453) - .5) * .018 * max(l, .05);
          gl_FragColor = c; }`}),/nograde/.test(er)||In.addPass(kr),!/notilt/.test(er))for(let s of[[1,0],[0,1]]){let r=new Zs({uniforms:{tDiffuse:{value:null},uDir:{value:new Ee(s[0],s[1])},uPx:{value:new Ee(1/i,1/e)},uFocus:{value:.5},uBand:{value:.2},uAmt:{value:An===2?2.3:1.7}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 uDir; uniform vec2 uPx; uniform float uFocus; uniform float uBand; uniform float uAmt; varying vec2 vUv;
          void main(){ float dy = vUv.y - uFocus; float k = smoothstep(uBand, uBand + .34, abs(dy) * (dy > 0. ? 1.15 : .55)); float r = k * k * uAmt;
            if (r < .05) { gl_FragColor = texture2D(tDiffuse, vUv); return; }
            vec2 st = uDir * uPx * r; vec4 c = texture2D(tDiffuse, vUv) * .2270;
            c += (texture2D(tDiffuse, vUv + st * 1.3846) + texture2D(tDiffuse, vUv - st * 1.3846)) * .3162;
            c += (texture2D(tDiffuse, vUv + st * 3.2308) + texture2D(tDiffuse, vUv - st * 3.2308)) * .0703;
            gl_FragColor = c; }`});Cs.push(r),In.addPass(r)}In.addPass(new pu)}catch{In=null,to=null,kr=null,Cs=[]}}function TE(i){if(!Cs.length)return;let e=Mn==="follow"&&Oi&&Tt[Oi];if(e){let n=e.g.position.clone();n.y+=.45,n.project(lt),Mi.goalF=qi.clamp((n.y+1)/2,.2,.8),Mi.goalBand=lt.aspect<.9?.1:.12}else Mi.goalF=lt.aspect<.9?.5:.47,Mi.goalBand=(lt.aspect<.9?.2:.24)+(Mn==="free"?.14*ln((3-ut.dist)/2,0,1):0);let t=1-Math.exp(-i*4);Mi.f+=(Mi.goalF-Mi.f)*t,Mi.band+=(Mi.goalBand-Mi.band)*t;for(let n of Cs)n.uniforms.uFocus.value=Mi.f,n.uniforms.uBand.value=Mi.band}var Fr=null;function wE(i){let e=o=>{for(let c=o;c;c=c.parent)if(!c.visible)return!1;return!0},t={[oi]:on,[on]:oi,[Zt]:Zt},n=new Map,s=0;for(let o of i)o.isLight||(o.updateMatrixWorld(!0),o.traverse(c=>{if(!c.isMesh||c.isInstancedMesh||c.isSkinnedMesh||c.isBatchedMesh||!c.castShadow||!e(c))return;let l=c.material,u=c.geometry;if(!l||Array.isArray(l)||!l.visible||l.alphaTest>0||l.transparent||l.alphaHash||l.displacementMap&&l.displacementScale||c.customDepthMaterial||c.morphTargetInfluences||!u||!u.attributes.position||u.morphAttributes&&Object.keys(u.morphAttributes).length||u.drawRange.start!==0||u.drawRange.count!==1/0)return;let f=l.shadowSide!=null?l.shadowSide:t[l.side];n.has(f)||n.set(f,[]),n.get(f).push(c),s++}));if(s<8)return;let r=new C;Fr=new vt,Fr.name="ombres-fixes";for(let[o,c]of n){let l=0,u=0;for(let b of c){let _=b.geometry;l+=_.attributes.position.count,u+=_.index?_.index.count:_.attributes.position.count}let f=new Float32Array(l*3),h=new Uint32Array(u),d=0,p=0;for(let b of c){let _=b.geometry,y=_.attributes.position,S=y.count;for(let M=0;M<S;M++)r.fromBufferAttribute(y,M).applyMatrix4(b.matrixWorld),f[(d+M)*3]=r.x,f[(d+M)*3+1]=r.y,f[(d+M)*3+2]=r.z;if(_.index){let M=_.index.array;for(let v=0;v<M.length;v++)h[p+v]=M[v]+d;p+=M.length}else{for(let M=0;M<S;M++)h[p+M]=d+M;p+=S}d+=S,b.castShadow=!1}let x=new gt;x.setAttribute("position",new Pt(f,3)),x.setIndex(new Pt(h,1)),x.computeBoundingSphere();let m=new tn({colorWrite:!1,depthWrite:!1});m.shadowSide=o;let g=new Ue(x,m);g.castShadow=!0,g.frustumCulled=!1,g.layers.set(1),g.matrixAutoUpdate=!1,Fr.add(g)}Fr.layers.set(1),Ke.add(Fr);let a=new Set(Object.values(Up));for(let o of i)!o.isLight&&!a.has(o)&&o.traverse(c=>{a.has(c)||(c.updateMatrix(),c.matrixAutoUpdate=!1)});Hn.shadow.camera.layers.enable(1),Fr.userData.merged=s}async function AE(){if(!Rt||!Ke||!lt)return;let i=new vt;i.position.set(0,-30,0);try{i.add(Tb(),new Ue($a,Hp),Rs("pleine")),i.add(new ls(new ki({map:wb("+1","#ffd34a"),transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1}))),i.add(new Ue(Gu||(Gu=new fs(.7,1,48)),new tn({color:"#ffffff",transparent:!0,depthWrite:!1,blending:Pn,toneMapped:!1}))),i.add(new Ue(new mn(.1,.1),new tt({map:lo(),alphaTest:.4,roughness:.55}))),St.conf&&(St.conf.mesh.visible=!0),Ke.add(i),Rt.compileAsync?await Rt.compileAsync(Ke,lt):Rt.compile(Ke,lt)}catch{}Ke.remove(i),St.conf&&!St.conf.alive&&(St.conf.mesh.visible=!1)}function Pu(){let i=Qs.clientWidth,e=Qs.clientHeight;if(!i||!e)return;if(Rt.setSize(i,e,!1),lt.aspect=i/e,lt.fov=lt.aspect<.9?46:38,lt.updateProjectionMatrix(),In){In.setSize(i,e),to&&to.resolution.set(i/2,e/2);let n=Rt.getPixelRatio();for(let s of Cs)s.uniforms.uPx.value.set(n/(i*n),n/(e*n))}let t=e*Rt.getPixelRatio()/(2*Math.tan(qi.degToRad(lt.fov)/2));for(let n of[St.glow,St.puff])n&&(n.mat.uniforms.uScale.value=t);Za&&(Za.material.uniforms.uScale.value=t),Mn==="overview"&&Yu(),ht()}Ve.init=async i=>{Qt=i,Qs=i.container,i.names&&i.names.length&&(nr=i.names.slice());try{kn=document.createElement("canvas"),kn.className="stage3d",Qs.appendChild(kn),Rt=new au({canvas:kn,antialias:!yn.post&&!zc,powerPreference:"high-performance",alpha:!1})}catch{return Ve.failed=!0,!1}kn.addEventListener("webglcontextlost",n=>{n.preventDefault(),Ve.ok=!1,Ve.failed=!0,Qt.onFail&&Qt.onFail()}),bS=zc?1.5:2,Rt.setPixelRatio(Math.min(window.devicePixelRatio||1,zc?1.25:Wc?1.6:1.75)),Rt.shadowMap.enabled=!0,Rt.shadowMap.type=Tr,Rt.shadowMap.autoUpdate=!1,Rt.debug.checkShaderErrors=/debug/.test(er),Rt.toneMapping=Ar,Rt.toneMappingExposure=1,ju=Rt.capabilities.getMaxAnisotropy(),lt=new un(40,1,.1,140),Yc=document.createElement("div"),Yc.className="fx3layer",Qs.appendChild(Yc);try{await Promise.race([document.fonts.load('80px "Lilita One"'),new Promise(n=>setTimeout(n,1200))])}catch{}[It,Fp,Ct]=await Promise.all([fetch("data/board.json?v=6").then(n=>n.json()),fetch("data/tiles.json?v=6").then(n=>n.json()).catch(()=>({})),fetch("data/relief.json?v=18").then(n=>n.json()).catch(()=>null),fetch("data/terrain.bin?v=3").then(n=>n.ok?n.arrayBuffer():null).then(n=>{if(!n)return;let s=new Uint16Array(n);Xa=Math.round(Math.sqrt(s.length)),_n=new Float32Array(s.length);for(let r=0;r<s.length;r++)_n[r]=s[r]/1e4}).catch(()=>null)]);let t=Rt.capabilities.maxTextureSize>=8192&&!zc&&!Wc&&Math.max(screen.width,screen.height)*(window.devicePixelRatio||1)>=1800;RS(),PS();try{IS()}catch(n){console.warn("relief",n)}try{mE()}catch(n){console.warn("monuments",n)}try{wE(Ke.children.slice())}catch(n){console.warn("ombres fixes",n)}try{yn.ambient&&_E()}catch(n){console.warn("vie",n)}return Mp("img/board_512.webp?v=6").then(n=>{n&&!rb&&B0(n)}),XS(),QS(),zS(),FS(),US(),nE(),St.glow=new Hu(An===2?700:400,!0),St.puff=new Hu(160,!1),St.conf=new Cp(An===0?120:220),Ke.add(St.glow.points,St.puff.points,St.conf.mesh),Si=new pn(gb(),bb(),48),Si.count=0,Si.castShadow=!0,Si.frustumCulled=!1,Ke.add(Si),jt.maurice=Rs("vide"),jt.maurice.visible=!1,Ke.add(jt.maurice,jt.missions,jt.troph),xb(i.me||"Reda",i.order),Zc(0),EE(Math.max(1,Qs.clientWidth),Math.max(1,Qs.clientHeight)),In&&In.setPixelRatio(Rt.getPixelRatio()),Pu(),window.addEventListener("resize",Pu),new ResizeObserver(Pu).observe(Qs),TS(),Yu(),Object.assign(ut,at),Ve.ok=!0,ht(),Yn(.3,AE),Yn(.6,()=>Mp(`img/board_${t?4096:2048}.webp?v=6`).then(n=>{n&&B0(n)})),!0};Ve.pause=i=>{Nu=!!i,Nu||(ja=0,ht())};Ve.cardUrl=ob;Ve.TROPH_REF=sb;Ve.OBJ=Iu;Ve.MISS=Lu;Ve.quality=An;Ve.calm=i=>{Tp=Math.max(Tp,performance.now()+i)};Ve.dbg=()=>({renderer:Rt,scene:Ke,camera:lt,composer:In,Q:yn,tilt:Cs,bloom:to,anims:en,pawns:Tt,shadowProxy:Fr,idleDiv:Br,pendingPR:qc});Ve.snapshot=()=>{if(!Ve.ok)return null;let i={...ut};Object.assign(ut,{tx:.3,tz:1.5,dist:ho(lt.aspect<.9?6:4.7),pol:.92,az:tl()+.32}),Ap(0),Ab(Ep),cb();let e=Rt.domElement,t=document.createElement("canvas");t.width=e.width,t.height=e.height;try{t.getContext("2d").drawImage(e,0,0)}catch{return null}return Object.assign(ut,i),Ap(0),ht(),t};Ve._acc=(i,e,t)=>{let n=Tt[i];if(!n)return;n.forceQ=e,n.forceC=t;let s=e?.2:0;n.quad.visible=e,n.crates.visible=t,n.body.position.y=s,n.lift=s,n.sp.position.y=n.hy+s,n.crates.position.y=s,ht()};Ve._dbg={state:()=>({key:Hn.intensity,hemi:no.intensity,env:Ke.environmentIntensity,n:fi.value,exp:Rt.toneMappingExposure,goal:Jc}),night:i=>{Zc(i),ht()},cam:i=>{Object.assign(at,i),Object.assign(ut,i),Mn="free",ei=performance.now()+1e9,ht()},camGet:()=>({cam:{...ut},goal:{...at},mode:Mn,near:lt.near,y:lt.position.y}),frame:(i,e,t,n,s)=>{let r=Tt[i];if(!r)return;Ku=s||0;let a={tx:r.g.position.x,tz:r.g.position.z,dist:e,pol:t,az:n};Object.assign(at,a),Object.assign(ut,a),Mn="free",ei=performance.now()+1e9,ht()},figState:i=>{let e=Tt[i];return e&&{vis:e.g.visible,pos:e.g.position.toArray().map(t=>+t.toFixed(2)),sc:+e.g.scale.x.toFixed(2),tsc:e.tsc,fig3d:e.fig3d,runW:e.runW,acts:e.acts?Object.keys(e.acts):null,runUntil:(e.runUntil||0)-performance.now()}},introAt:i=>{Ki&&(Ki.manual=!0,Ki.t=i,ht())},pos:i=>Tt[i]&&Tt[i].g.position.toArray(),lineup:(i,e,t,n)=>{Ve._freeze=!0,nr.filter(s=>Tt[s]&&Tt[s].g.visible).forEach((s,r)=>{let a=Tt[s];a.g.position.set(i+r*t,0,e),a.g.position.y=As(a.g.position),a.g.rotation.y=0,a.tsc=n||1.1,a.g.scale.setScalar(a.tsc),a.at=a.g.position.clone()}),ht()},look:(i,e,t,n)=>{let s=Tt[i];if(!s)return;let r={tx:s.g.position.x,tz:s.g.position.z,dist:e||1.6,pol:t||1.15,az:n||0};Object.assign(at,r),Object.assign(ut,r),Mn="free",ei=performance.now()+1e9,ht()}};for(let i of["sync","event","houses","gold","target","roll","coin","podium","endPodium","reset","setMe","intro","follow","overview"]){let e=Ve[i];typeof e=="function"&&(Ve[i]=function(){return Kc=!0,e.apply(this,arguments)})}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
