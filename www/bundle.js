(()=>{var zm=0,ed=1,km=2;var Vf=1,Nh=2,Ei=3,Qi=0,an=1,Xe=2;var $i=0,ur=1,En=2,nd=3,id=4,Hm=5,vs=100,Vm=101,Gm=102,sd=103,rd=104,Wm=200,Xm=201,qm=202,Ym=203,Wc=204,Xc=205,Zm=206,Jm=207,$m=208,Km=209,jm=210,Qm=211,t0=212,e0=213,n0=214,i0=0,s0=1,r0=2,So=3,a0=4,o0=5,l0=6,c0=7,Gf=0,h0=1,u0=2,Ki=0,d0=1,f0=2,p0=3,Oh=4,m0=5,g0=6;var Wf=300,pr=301,mr=302,qc=303,Yc=304,hl=306,gr=1e3,Wn=1001,Zc=1002,pn=1003,ad=1004;var lc=1005;var Un=1006,_0=1007;var na=1008;var ji=1009,x0=1010,v0=1011,Fh=1012,Xf=1013,Zi=1014,Ji=1015,ia=1016,qf=1017,Yf=1018,bs=1020,y0=1021,Xn=1023,M0=1024,b0=1025,Ss=1026,_r=1027,S0=1028,Zf=1029,E0=1030,Jf=1031,$f=1033,cc=33776,hc=33777,uc=33778,dc=33779,od=35840,ld=35841,cd=35842,hd=35843,Kf=36196,ud=37492,dd=37496,fd=37808,pd=37809,md=37810,gd=37811,_d=37812,xd=37813,vd=37814,yd=37815,Md=37816,bd=37817,Sd=37818,Ed=37819,Td=37820,wd=37821,fc=36492,Ad=36494,Rd=36495,T0=36283,Cd=36284,Pd=36285,Ld=36286;var Eo=2300,To=2301,pc=2302,Id=2400,Ud=2401,Dd=2402;var jf=3e3,Es=3001,w0=3200,A0=3201,Qf=0,R0=1,Dn="",De="srgb",wi="srgb-linear",Bh="display-p3",ul="display-p3-linear",wo="linear",Re="srgb",Ao="rec709",Ro="p3";var Hs=7680;var Nd=519,C0=512,P0=513,L0=514,tp=515,I0=516,U0=517,D0=518,N0=519,Jc=35044;var Od="300 es",$c=1035,Ti=2e3,Co=2001,ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Fd=1234567,Jr=Math.PI/180,sa=180/Math.PI;function si(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]).toLowerCase()}function $e(n,t,e){return Math.max(t,Math.min(e,n))}function zh(n,t){return(n%t+t)%t}function O0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function F0(n,t,e){return n!==t?(e-n)/(t-n):0}function $r(n,t,e){return(1-e)*n+e*t}function B0(n,t,e,i){return $r(n,t,1-Math.exp(-e*i))}function z0(n,t=1){return t-Math.abs(zh(n,t*2)-t)}function k0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function H0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function V0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function G0(n,t){return n+Math.random()*(t-n)}function W0(n){return n*(.5-Math.random())}function X0(n){n!==void 0&&(Fd=n);let t=Fd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function q0(n){return n*Jr}function Y0(n){return n*sa}function Kc(n){return(n&n-1)===0&&n!==0}function Z0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Po(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function J0(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ii(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _e(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var xa={DEG2RAD:Jr,RAD2DEG:sa,generateUUID:si,clamp:$e,euclideanModulo:zh,mapLinear:O0,inverseLerp:F0,lerp:$r,damp:B0,pingpong:z0,smoothstep:k0,smootherstep:H0,randInt:V0,randFloat:G0,randFloatSpread:W0,seededRandom:X0,degToRad:q0,radToDeg:Y0,isPowerOfTwo:Kc,ceilPowerOfTwo:Z0,floorPowerOfTwo:Po,setQuaternionFromProperEuler:J0,normalize:_e,denormalize:ii},lt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},se=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],v=s[1],_=s[4],S=s[7],A=s[2],T=s[5],R=s[8];return r[0]=a*x+o*v+l*A,r[3]=a*m+o*_+l*T,r[6]=a*p+o*S+l*R,r[1]=c*x+h*v+u*A,r[4]=c*m+h*_+u*T,r[7]=c*p+h*S+u*R,r[2]=d*x+f*v+g*A,r[5]=d*m+f*_+g*T,r[8]=d*p+f*S+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(mc.makeScale(t,e)),this}rotate(t){return this.premultiply(mc.makeRotation(-t)),this}translate(t,e){return this.premultiply(mc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},mc=new se;function ep(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Lo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $0(){let n=Lo("canvas");return n.style.display="block",n}var Bd={};function Kr(n){n in Bd||(Bd[n]=!0,console.warn(n))}var zd=new se().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),kd=new se().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ga={[wi]:{transfer:wo,primaries:Ao,toReference:n=>n,fromReference:n=>n},[De]:{transfer:Re,primaries:Ao,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[ul]:{transfer:wo,primaries:Ro,toReference:n=>n.applyMatrix3(kd),fromReference:n=>n.applyMatrix3(zd)},[Bh]:{transfer:Re,primaries:Ro,toReference:n=>n.convertSRGBToLinear().applyMatrix3(kd),fromReference:n=>n.applyMatrix3(zd).convertLinearToSRGB()}},K0=new Set([wi,ul]),xe={enabled:!0,_workingColorSpace:wi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!K0.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Ga[t].toReference,s=Ga[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Ga[n].primaries},getTransfer:function(n){return n===Dn?wo:Ga[n].transfer}};function dr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function gc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Vs,Io=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vs===void 0&&(Vs=Lo("canvas")),Vs.width=t.width,Vs.height=t.height;let i=Vs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Vs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Lo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=dr(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(dr(e[i]/255)*255):e[i]=dr(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},j0=0,Uo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=si(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_c(s[a].image)):r.push(_c(s[a]))}else r=_c(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function _c(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Io.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Q0=0,Nn=class n extends ri{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Wn,s=Wn,r=Un,a=na,o=Xn,l=ji,c=n.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=si(),this.name="",this.source=new Uo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Kr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Es?De:Dn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gr:t.x=t.x-Math.floor(t.x);break;case Wn:t.x=t.x<0?0:1;break;case Zc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gr:t.y=t.y-Math.floor(t.y);break;case Wn:t.y=t.y<0?0:1;break;case Zc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Kr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===De?Es:jf}set encoding(t){Kr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Es?De:Dn}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Wf;Nn.DEFAULT_ANISOTROPY=1;var Ie=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,S=(f+1)/2,A=(p+1)/2,T=(h+d)/4,R=(u+x)/4,O=(g+m)/4;return _>S&&_>A?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=T/i,r=R/i):S>A?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=T/s,r=O/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=R/r,s=O/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jc=class extends ri{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);let s={width:t,height:e,depth:1};i.encoding!==void 0&&(Kr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Es?De:Dn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Nn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(t,e,i=1){(this.width!==t||this.height!==e||this.depth!==i)&&(this.width=t,this.height=e,this.depth=i,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Uo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ai=class extends jc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Do=class extends Nn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qc=class extends Nn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ts=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-o,p=l*d+c*f+h*g+u*x,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let A=Math.sqrt(_),T=Math.atan2(A,p*v);m=Math.sin(m*T)/A,o=Math.sin(o*T)/A}let S=o*v;if(l=l*m+d*S,c=c*m+f*S,h=h*m+g*S,u=u*m+x*S,m===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($e(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=Math.random(),e=Math.sqrt(1-t),i=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),i*Math.sin(r),i*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return xc.copy(this).projectOnVector(t),this.sub(xc)}reflect(t){return this.sub(xc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos($e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,i=Math.sqrt(1-t**2);return this.x=i*Math.cos(e),this.y=i*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xc=new P,Hd=new ts,Ri=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wa.copy(i.boundingBox)),Wa.applyMatrix4(t.matrixWorld),this.union(Wa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zr),Xa.subVectors(this.max,zr),Gs.subVectors(t.a,zr),Ws.subVectors(t.b,zr),Xs.subVectors(t.c,zr),Gi.subVectors(Ws,Gs),Wi.subVectors(Xs,Ws),ps.subVectors(Gs,Xs);let e=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-ps.z,ps.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,ps.z,0,-ps.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-ps.y,ps.x,0];return!vc(e,Gs,Ws,Xs,Xa)||(e=[1,0,0,0,1,0,0,0,1],!vc(e,Gs,Ws,Xs,Xa))?!1:(qa.crossVectors(Gi,Wi),e=[qa.x,qa.y,qa.z],vc(e,Gs,Ws,Xs,Xa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},vi=[new P,new P,new P,new P,new P,new P,new P,new P],kn=new P,Wa=new Ri,Gs=new P,Ws=new P,Xs=new P,Gi=new P,Wi=new P,ps=new P,zr=new P,Xa=new P,qa=new P,ms=new P;function vc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ms.fromArray(n,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=t.dot(ms),c=e.dot(ms),h=i.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var tg=new Ri,kr=new P,yc=new P,Ci=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):tg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);let e=kr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(kr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(yc)),this.expandByPoint(kr.copy(t.center).sub(yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},yi=new P,Mc=new P,Ya=new P,Xi=new P,bc=new P,Za=new P,Sc=new P,xr=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Mc.copy(t).add(e).multiplyScalar(.5),Ya.copy(e).sub(t).normalize(),Xi.copy(this.origin).sub(Mc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ya),o=Xi.dot(this.direction),l=-Xi.dot(Ya),c=Xi.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Mc).addScaledVector(Ya,d),f}intersectSphere(t,e){yi.subVectors(t.center,this.origin);let i=yi.dot(this.direction),s=yi.dot(yi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,i,s,r){bc.subVectors(e,t),Za.subVectors(i,t),Sc.crossVectors(bc,Za);let a=this.direction.dot(Sc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xi.subVectors(this.origin,t);let l=o*this.direction.dot(Za.crossVectors(Xi,Za));if(l<0)return null;let c=o*this.direction.dot(bc.cross(Xi));if(c<0||l+c>a)return null;let h=-o*Xi.dot(Sc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ae=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,m)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/qs.setFromMatrixColumn(t,0).length(),r=1/qs.setFromMatrixColumn(t,1).length(),a=1/qs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(eg,t,ng)}lookAt(t,e,i){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),qi.crossVectors(i,bn),qi.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),qi.crossVectors(i,bn)),qi.normalize(),Ja.crossVectors(bn,qi),s[0]=qi.x,s[4]=Ja.x,s[8]=bn.x,s[1]=qi.y,s[5]=Ja.y,s[9]=bn.y,s[2]=qi.z,s[6]=Ja.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],v=i[3],_=i[7],S=i[11],A=i[15],T=s[0],R=s[4],O=s[8],b=s[12],E=s[1],B=s[5],Y=s[9],it=s[13],U=s[2],H=s[6],X=s[10],q=s[14],K=s[3],$=s[7],nt=s[11],at=s[15];return r[0]=a*T+o*E+l*U+c*K,r[4]=a*R+o*B+l*H+c*$,r[8]=a*O+o*Y+l*X+c*nt,r[12]=a*b+o*it+l*q+c*at,r[1]=h*T+u*E+d*U+f*K,r[5]=h*R+u*B+d*H+f*$,r[9]=h*O+u*Y+d*X+f*nt,r[13]=h*b+u*it+d*q+f*at,r[2]=g*T+x*E+m*U+p*K,r[6]=g*R+x*B+m*H+p*$,r[10]=g*O+x*Y+m*X+p*nt,r[14]=g*b+x*it+m*q+p*at,r[3]=v*T+_*E+S*U+A*K,r[7]=v*R+_*B+S*H+A*$,r[11]=v*O+_*Y+S*X+A*nt,r[15]=v*b+_*it+S*q+A*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+x*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=u*m*c-x*d*c+x*l*f-o*m*f-u*l*p+o*d*p,_=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,S=h*x*c-g*u*c+g*o*f-a*x*f-h*o*p+a*u*p,A=g*u*l-h*x*l-g*o*d+a*x*d+h*o*m-a*u*m,T=e*v+i*_+s*S+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return t[0]=v*R,t[1]=(x*d*r-u*m*r-x*s*f+i*m*f+u*s*p-i*d*p)*R,t[2]=(o*m*r-x*l*r+x*s*c-i*m*c-o*s*p+i*l*p)*R,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*R,t[4]=_*R,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*R,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*R,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*R,t[8]=S*R,t[9]=(g*u*r-h*x*r-g*i*f+e*x*f+h*i*p-e*u*p)*R,t[10]=(a*x*r-g*o*r+g*i*c-e*x*c-a*i*p+e*o*p)*R,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*f-e*o*f)*R,t[12]=A*R,t[13]=(h*x*s-g*u*s+g*i*d-e*x*d-h*i*m+e*u*m)*R,t[14]=(g*o*s-a*x*s-g*i*l+e*x*l+a*i*m-e*o*m)*R,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,x=a*h,m=a*u,p=o*u,v=l*c,_=l*h,S=l*u,A=i.x,T=i.y,R=i.z;return s[0]=(1-(x+p))*A,s[1]=(f+S)*A,s[2]=(g-_)*A,s[3]=0,s[4]=(f-S)*T,s[5]=(1-(d+p))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(g+_)*R,s[9]=(m-v)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=qs.set(s[0],s[1],s[2]).length(),a=qs.set(s[4],s[5],s[6]).length(),o=qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Hn.copy(this);let c=1/r,h=1/a,u=1/o;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,e.setFromRotationMatrix(Hn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Ti){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,g;if(o===Ti)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Co)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ti){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*c,f=(i+s)*h,g,x;if(o===Ti)g=(a+r)*u,x=-2*u;else if(o===Co)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},qs=new P,Hn=new Ae,eg=new P(0,0,0),ng=new P(1,1,1),qi=new P,Ja=new P,bn=new P,Vd=new Ae,Gd=new ts,es=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Vd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gd.setFromEuler(this),this.setFromQuaternion(Gd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};es.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ig=0,Wd=new P,Ys=new ts,Mi=new Ae,$a=new P,Hr=new P,sg=new P,rg=new ts,Xd=new P(1,0,0),qd=new P(0,1,0),Yd=new P(0,0,1),ag={type:"added"},og={type:"removed"},Ce=class n extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new es,i=new ts,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ae},normalMatrix:{value:new se}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.multiply(Ys),this}rotateOnWorldAxis(t,e){return Ys.setFromAxisAngle(t,e),this.quaternion.premultiply(Ys),this}rotateX(t){return this.rotateOnAxis(Xd,t)}rotateY(t){return this.rotateOnAxis(qd,t)}rotateZ(t){return this.rotateOnAxis(Yd,t)}translateOnAxis(t,e){return Wd.copy(t).applyQuaternion(this.quaternion),this.position.add(Wd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xd,t)}translateY(t){return this.translateOnAxis(qd,t)}translateZ(t){return this.translateOnAxis(Yd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?$a.copy(t):$a.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Hr,$a,this.up):Mi.lookAt($a,Hr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Ys.setFromRotationMatrix(Mi),this.quaternion.premultiply(Ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(ag)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(og)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,t,sg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,rg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ce.DEFAULT_UP=new P(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new P,bi=new P,Ec=new P,Si=new P,Zs=new P,Js=new P,Zd=new P,Tc=new P,wc=new P,Ac=new P,Ka=!1,Ms=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Vn.subVectors(s,e),bi.subVectors(i,e),Ec.subVectors(t,e);let a=Vn.dot(Vn),o=Vn.dot(bi),l=Vn.dot(Ec),c=bi.dot(bi),h=bi.dot(Ec),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getUV(t,e,i,s,r,a,o,l){return Ka===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ka=!0),this.getInterpolation(t,e,i,s,r,a,o,l)}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(a,Si.y),l.addScaledVector(o,Si.z),l)}static isFrontFacing(t,e,i,s){return Vn.subVectors(i,e),bi.subVectors(t,e),Vn.cross(bi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Vn.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,i,s,r){return Ka===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ka=!0),n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Zs.subVectors(s,i),Js.subVectors(r,i),Tc.subVectors(t,i);let l=Zs.dot(Tc),c=Js.dot(Tc);if(l<=0&&c<=0)return e.copy(i);wc.subVectors(t,s);let h=Zs.dot(wc),u=Js.dot(wc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Zs,a);Ac.subVectors(t,r);let f=Zs.dot(Ac),g=Js.dot(Ac);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Js,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Zd.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Zd,o);let p=1/(m+x+d);return a=x*p,o=d*p,e.copy(i).addScaledVector(Zs,a).addScaledVector(Js,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},ja={h:0,s:0,l:0};function Rc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=xe.workingColorSpace){if(t=zh(t,1),e=$e(e,0,1),i=$e(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Rc(a,r,t+1/3),this.g=Rc(a,r,t),this.b=Rc(a,r,t-1/3)}return xe.toWorkingColorSpace(this,s),this}setStyle(t,e=De){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){let i=np[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}copyLinearToSRGB(t){return this.r=gc(t.r),this.g=gc(t.g),this.b=gc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return xe.fromWorkingColorSpace(sn.copy(this),t),Math.round($e(sn.r*255,0,255))*65536+Math.round($e(sn.g*255,0,255))*256+Math.round($e(sn.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.fromWorkingColorSpace(sn.copy(this),e);let i=sn.r,s=sn.g,r=sn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.fromWorkingColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=De){xe.fromWorkingColorSpace(sn.copy(this),t);let e=sn.r,i=sn.g,s=sn.b;return t!==De?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(ja);let i=$r(Yi.h,ja.h,e),s=$r(Yi.s,ja.s,e),r=$r(Yi.l,ja.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Ft;Ft.NAMES=np;var lg=0,ai=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=si(),this.name="",this.type="Material",this.blending=ur,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=Xc,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=So,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hs,this.stencilZFail=Hs,this.stencilZPass=Hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ur&&(i.blending=this.blending),this.side!==Qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Wc&&(i.blendSrc=this.blendSrc),this.blendDst!==Xc&&(i.blendDst=this.blendDst),this.blendEquation!==vs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==So&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},On=class extends ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Gf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ve=new P,Qa=new lt,Ke=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Jc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ji,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Qa.fromBufferAttribute(this,e),Qa.applyMatrix3(t),this.setXY(e,Qa.x,Qa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ii(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=_e(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ii(e,this.array)),e}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ii(e,this.array)),e}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ii(e,this.array)),e}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ii(e,this.array)),e}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),s=_e(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),s=_e(s,this.array),r=_e(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jc&&(t.usage=this.usage),t}};var No=class extends Ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Oo=class extends Ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ee=class extends Ke{constructor(t,e,i){super(new Float32Array(t),e,i)}};var cg=0,In=new Ae,Cc=new Ce,$s=new P,Sn=new Ri,Vr=new Ri,Je=new P,Pe=class n extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ep(t)?Oo:No)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,i){return In.makeTranslation(t,e,i),this.applyMatrix4(In),this}scale(t,e,i){return In.makeScale(t,e,i),this.applyMatrix4(In),this}lookAt(t){return Cc.lookAt(t),Cc.updateMatrix(),this.applyMatrix4(Cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ee(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Vr.setFromBufferAttribute(o),this.morphTargetsRelative?(Je.addVectors(Sn.min,Vr.min),Sn.expandByPoint(Je),Je.addVectors(Sn.max,Vr.max),Sn.expandByPoint(Je)):(Sn.expandByPoint(Vr.min),Sn.expandByPoint(Vr.max))}Sn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Je));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Je.fromBufferAttribute(o,c),l&&($s.fromBufferAttribute(t,c),Je.add($s)),s=Math.max(s,i.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.array,s=e.position.array,r=e.normal.array,a=e.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ke(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<o;E++)c[E]=new P,h[E]=new P;let u=new P,d=new P,f=new P,g=new lt,x=new lt,m=new lt,p=new P,v=new P;function _(E,B,Y){u.fromArray(s,E*3),d.fromArray(s,B*3),f.fromArray(s,Y*3),g.fromArray(a,E*2),x.fromArray(a,B*2),m.fromArray(a,Y*2),d.sub(u),f.sub(u),x.sub(g),m.sub(g);let it=1/(x.x*m.y-m.x*x.y);isFinite(it)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-x.y).multiplyScalar(it),v.copy(f).multiplyScalar(x.x).addScaledVector(d,-m.x).multiplyScalar(it),c[E].add(p),c[B].add(p),c[Y].add(p),h[E].add(v),h[B].add(v),h[Y].add(v))}let S=this.groups;S.length===0&&(S=[{start:0,count:i.length}]);for(let E=0,B=S.length;E<B;++E){let Y=S[E],it=Y.start,U=Y.count;for(let H=it,X=it+U;H<X;H+=3)_(i[H+0],i[H+1],i[H+2])}let A=new P,T=new P,R=new P,O=new P;function b(E){R.fromArray(r,E*3),O.copy(R);let B=c[E];A.copy(B),A.sub(R.multiplyScalar(R.dot(B))).normalize(),T.crossVectors(O,B);let it=T.dot(h[E])<0?-1:1;l[E*4]=A.x,l[E*4+1]=A.y,l[E*4+2]=A.z,l[E*4+3]=it}for(let E=0,B=S.length;E<B;++E){let Y=S[E],it=Y.start,U=Y.count;for(let H=it,X=it+U;H<X;H+=3)b(i[H+0]),b(i[H+1]),b(i[H+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ke(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jd=new Ae,gs=new xr,to=new Ci,$d=new P,Ks=new P,js=new P,Qs=new P,Pc=new P,eo=new P,no=new lt,io=new lt,so=new lt,Kd=new P,jd=new P,Qd=new P,ro=new P,ao=new P,Gt=class extends Ce{constructor(t=new Pe,e=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){eo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Pc.fromBufferAttribute(u,t),a?eo.addScaledVector(Pc,h):eo.addScaledVector(Pc.sub(e),h))}e.add(eo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),to.copy(i.boundingSphere),to.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(to.containsPoint(gs.origin)===!1&&(gs.intersectSphere(to,$d)===null||gs.origin.distanceToSquared($d)>(t.far-t.near)**2))&&(Jd.copy(r).invert(),gs.copy(t.ray).applyMatrix4(Jd),!(i.boundingBox!==null&&gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=v,A=_;S<A;S+=3){let T=o.getX(S),R=o.getX(S+1),O=o.getX(S+2);s=oo(this,p,t,i,c,h,u,T,R,O),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=o.getX(m),_=o.getX(m+1),S=o.getX(m+2);s=oo(this,a,t,i,c,h,u,v,_,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=v,A=_;S<A;S+=3){let T=S,R=S+1,O=S+2;s=oo(this,p,t,i,c,h,u,T,R,O),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,_=m+1,S=m+2;s=oo(this,a,t,i,c,h,u,v,_,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function hg(n,t,e,i,s,r,a,o){let l;if(t.side===an?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Qi,o),l===null)return null;ao.copy(o),ao.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ao);return c<e.near||c>e.far?null:{distance:c,point:ao.clone(),object:n}}function oo(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Ks),n.getVertexPosition(l,js),n.getVertexPosition(c,Qs);let h=hg(n,t,e,i,Ks,js,Qs,ro);if(h){s&&(no.fromBufferAttribute(s,o),io.fromBufferAttribute(s,l),so.fromBufferAttribute(s,c),h.uv=Ms.getInterpolation(ro,Ks,js,Qs,no,io,so,new lt)),r&&(no.fromBufferAttribute(r,o),io.fromBufferAttribute(r,l),so.fromBufferAttribute(r,c),h.uv1=Ms.getInterpolation(ro,Ks,js,Qs,no,io,so,new lt),h.uv2=h.uv1),a&&(Kd.fromBufferAttribute(a,o),jd.fromBufferAttribute(a,l),Qd.fromBufferAttribute(a,c),h.normal=Ms.getInterpolation(ro,Ks,js,Qs,Kd,jd,Qd,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new P,materialIndex:0};Ms.getNormal(Ks,js,Qs,u.normal),h.face=u}return h}var Pi=class n extends Pe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function g(x,m,p,v,_,S,A,T,R,O,b){let E=S/R,B=A/O,Y=S/2,it=A/2,U=T/2,H=R+1,X=O+1,q=0,K=0,$=new P;for(let nt=0;nt<X;nt++){let at=nt*B-it;for(let xt=0;xt<H;xt++){let Z=xt*E-Y;$[x]=Z*v,$[m]=at*_,$[p]=U,c.push($.x,$.y,$.z),$[x]=0,$[m]=0,$[p]=T>0?1:-1,h.push($.x,$.y,$.z),u.push(xt/R),u.push(1-nt/O),q+=1}}for(let nt=0;nt<O;nt++)for(let at=0;at<R;at++){let xt=d+at+H*nt,Z=d+at+H*(nt+1),ot=d+(at+1)+H*(nt+1),ft=d+(at+1)+H*nt;l.push(xt,Z,ft),l.push(Z,ot,ft),K+=6}o.addGroup(f,K,b),f+=K,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function vr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function fn(n){let t={};for(let e=0;e<n.length;e++){let i=vr(n[e]);for(let s in i)t[s]=i[s]}return t}function ug(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ip(n){return n.getRenderTarget()===null?n.outputColorSpace:xe.workingColorSpace}var dg={clone:vr,merge:fn},fg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fg,this.fragmentShader=pg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vr(t.uniforms),this.uniformsGroups=ug(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Fo=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=Ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rn=class extends Fo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sa*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},tr=-90,er=1,th=class extends Ce{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(tr,er,t,e);s.layers=this.layers,this.add(s);let r=new rn(tr,er,t,e);r.layers=this.layers,this.add(r);let a=new rn(tr,er,t,e);a.layers=this.layers,this.add(a);let o=new rn(tr,er,t,e);o.layers=this.layers,this.add(o);let l=new rn(tr,er,t,e);l.layers=this.layers,this.add(l);let c=new rn(tr,er,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Co)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Bo=class extends Nn{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:pr,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},eh=class extends Ai{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];e.encoding!==void 0&&(Kr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Es?De:Dn),this.texture=new Bo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pi(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:$i});r.uniforms.tEquirect.value=e;let a=new Gt(s,r),o=e.minFilter;return e.minFilter===na&&(e.minFilter=Un),new th(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Lc=new P,mg=new P,gg=new se,Gn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Lc.subVectors(i,e).cross(mg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Lc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||gg.getNormalMatrix(t),s=this.coplanarPoint(Lc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},_s=new Ci,lo=new P,aa=class{constructor(t=new Gn,e=new Gn,i=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ti){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],v=s[13],_=s[14],S=s[15];if(i[0].setComponents(l-r,d-c,m-f,S-p).normalize(),i[1].setComponents(l+r,d+c,m+f,S+p).normalize(),i[2].setComponents(l+a,d+h,m+g,S+v).normalize(),i[3].setComponents(l-a,d-h,m-g,S-v).normalize(),i[4].setComponents(l-o,d-u,m-x,S-_).normalize(),e===Ti)i[5].setComponents(l+o,d+u,m+x,S+_).normalize();else if(e===Co)i[5].setComponents(o,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){return _s.center.set(0,0,0),_s.radius=.7071067811865476,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(lo.x=s.normal.x>0?t.max.x:t.min.x,lo.y=s.normal.y>0?t.max.y:t.min.y,lo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function sp(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function _g(n,t){let e=t.isWebGL2,i=new WeakMap;function s(c,h){let u=c.array,d=c.usage,f=u.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,u,d),c.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let d=h.array,f=h._updateRange,g=h.updateRanges;if(n.bindBuffer(u,c),f.count===-1&&g.length===0&&n.bufferSubData(u,0,d),g.length!==0){for(let x=0,m=g.length;x<m;x++){let p=g[x];e?n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(e?n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);if(u===void 0)i.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var Yn=class n extends Pe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*d-a;for(let _=0;_<c;_++){let S=_*u-r;g.push(S,-v,0),x.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let _=v+c*p,S=v+c*(p+1),A=v+1+c*(p+1),T=v+1+c*p;f.push(_,S,T),f.push(S,A,T)}this.setIndex(f),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vg=`#ifdef USE_ALPHAHASH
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
#endif`,yg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bg=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Sg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Eg=`#ifdef USE_AOMAP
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
#endif`,Tg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wg=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ig=`#ifdef USE_BUMPMAP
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
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,kg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Hg=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Vg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gg=`vec3 transformedNormal = objectNormal;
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
#endif`,Wg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jg=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,$g=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t_=`#ifdef USE_ENVMAP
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
#endif`,e_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r_=`#ifdef USE_GRADIENTMAP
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
}`,a_=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,o_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h_=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,u_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,d_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g_=`PhysicalMaterial material;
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
#endif`,__=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,x_=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,v_=`#if defined( RE_IndirectDiffuse )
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
#endif`,y_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b_=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,E_=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,T_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,w_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R_=`#if defined( USE_POINTS_UV )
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
#endif`,C_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L_=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,U_=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,D_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,N_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,k_=`#ifdef USE_NORMALMAP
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
#endif`,V_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Y_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$_=`#ifdef DITHERING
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
#endif`,j_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,tx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ex=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ix=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sx=`#ifdef USE_SKINNING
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
#endif`,rx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,ox=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hx=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ux=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,dx=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xx=`uniform sampler2D t2D;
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
}`,vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yx=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`#include <common>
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
}`,Ex=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Tx=`#define DISTANCE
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
}`,wx=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cx=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Px=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lx=`#include <common>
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
}`,Ix=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ux=`#define LAMBERT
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
}`,Dx=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Nx=`#define MATCAP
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
}`,Ox=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Fx=`#define NORMAL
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
}`,Bx=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,zx=`#define PHONG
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
}`,kx=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Hx=`#define STANDARD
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
}`,Vx=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Gx=`#define TOON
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
}`,Wx=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Xx=`uniform float size;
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
}`,qx=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Yx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Zx=`uniform vec3 color;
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
}`,Jx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,$x=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,te={alphahash_fragment:xg,alphahash_pars_fragment:vg,alphamap_fragment:yg,alphamap_pars_fragment:Mg,alphatest_fragment:bg,alphatest_pars_fragment:Sg,aomap_fragment:Eg,aomap_pars_fragment:Tg,batching_pars_vertex:wg,batching_vertex:Ag,begin_vertex:Rg,beginnormal_vertex:Cg,bsdfs:Pg,iridescence_fragment:Lg,bumpmap_pars_fragment:Ig,clipping_planes_fragment:Ug,clipping_planes_pars_fragment:Dg,clipping_planes_pars_vertex:Ng,clipping_planes_vertex:Og,color_fragment:Fg,color_pars_fragment:Bg,color_pars_vertex:zg,color_vertex:kg,common:Hg,cube_uv_reflection_fragment:Vg,defaultnormal_vertex:Gg,displacementmap_pars_vertex:Wg,displacementmap_vertex:Xg,emissivemap_fragment:qg,emissivemap_pars_fragment:Yg,colorspace_fragment:Zg,colorspace_pars_fragment:Jg,envmap_fragment:$g,envmap_common_pars_fragment:Kg,envmap_pars_fragment:jg,envmap_pars_vertex:Qg,envmap_physical_pars_fragment:u_,envmap_vertex:t_,fog_vertex:e_,fog_pars_vertex:n_,fog_fragment:i_,fog_pars_fragment:s_,gradientmap_pars_fragment:r_,lightmap_fragment:a_,lightmap_pars_fragment:o_,lights_lambert_fragment:l_,lights_lambert_pars_fragment:c_,lights_pars_begin:h_,lights_toon_fragment:d_,lights_toon_pars_fragment:f_,lights_phong_fragment:p_,lights_phong_pars_fragment:m_,lights_physical_fragment:g_,lights_physical_pars_fragment:__,lights_fragment_begin:x_,lights_fragment_maps:v_,lights_fragment_end:y_,logdepthbuf_fragment:M_,logdepthbuf_pars_fragment:b_,logdepthbuf_pars_vertex:S_,logdepthbuf_vertex:E_,map_fragment:T_,map_pars_fragment:w_,map_particle_fragment:A_,map_particle_pars_fragment:R_,metalnessmap_fragment:C_,metalnessmap_pars_fragment:P_,morphcolor_vertex:L_,morphnormal_vertex:I_,morphtarget_pars_vertex:U_,morphtarget_vertex:D_,normal_fragment_begin:N_,normal_fragment_maps:O_,normal_pars_fragment:F_,normal_pars_vertex:B_,normal_vertex:z_,normalmap_pars_fragment:k_,clearcoat_normal_fragment_begin:H_,clearcoat_normal_fragment_maps:V_,clearcoat_pars_fragment:G_,iridescence_pars_fragment:W_,opaque_fragment:X_,packing:q_,premultiplied_alpha_fragment:Y_,project_vertex:Z_,dithering_fragment:J_,dithering_pars_fragment:$_,roughnessmap_fragment:K_,roughnessmap_pars_fragment:j_,shadowmap_pars_fragment:Q_,shadowmap_pars_vertex:tx,shadowmap_vertex:ex,shadowmask_pars_fragment:nx,skinbase_vertex:ix,skinning_pars_vertex:sx,skinning_vertex:rx,skinnormal_vertex:ax,specularmap_fragment:ox,specularmap_pars_fragment:lx,tonemapping_fragment:cx,tonemapping_pars_fragment:hx,transmission_fragment:ux,transmission_pars_fragment:dx,uv_pars_fragment:fx,uv_pars_vertex:px,uv_vertex:mx,worldpos_vertex:gx,background_vert:_x,background_frag:xx,backgroundCube_vert:vx,backgroundCube_frag:yx,cube_vert:Mx,cube_frag:bx,depth_vert:Sx,depth_frag:Ex,distanceRGBA_vert:Tx,distanceRGBA_frag:wx,equirect_vert:Ax,equirect_frag:Rx,linedashed_vert:Cx,linedashed_frag:Px,meshbasic_vert:Lx,meshbasic_frag:Ix,meshlambert_vert:Ux,meshlambert_frag:Dx,meshmatcap_vert:Nx,meshmatcap_frag:Ox,meshnormal_vert:Fx,meshnormal_frag:Bx,meshphong_vert:zx,meshphong_frag:kx,meshphysical_vert:Hx,meshphysical_frag:Vx,meshtoon_vert:Gx,meshtoon_frag:Wx,points_vert:Xx,points_frag:qx,shadow_vert:Yx,shadow_frag:Zx,sprite_vert:Jx,sprite_frag:$x},mt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},ni={basic:{uniforms:fn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:fn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:fn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:fn([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:fn([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:fn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:fn([mt.points,mt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:fn([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:fn([mt.common,mt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:fn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:fn([mt.sprite,mt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:fn([mt.common,mt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:fn([mt.lights,mt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};ni.physical={uniforms:fn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var co={r:0,b:0,g:0};function Kx(n,t,e,i,s,r,a){let o=new Ft(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(m,p){let v=!1,_=p.isScene===!0?p.background:null;_&&_.isTexture&&(_=(p.backgroundBlurriness>0?e:t).get(_)),_===null?x(o,l):_&&_.isColor&&(x(_,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||v)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===hl)?(h===void 0&&(h=new Gt(new Pi(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:vr(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=xe.getTransfer(_.colorSpace)!==Re,(u!==_||d!==_.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Gt(new Yn(2,2),new qn({name:"BackgroundMaterial",uniforms:vr(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=xe.getTransfer(_.colorSpace)!==Re,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function x(m,p){m.getRGB(co,ip(n)),i.buffers.color.setClear(co.r,co.g,co.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),l=p,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(o,l)},render:g}}function jx(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=m(null),c=l,h=!1;function u(U,H,X,q,K){let $=!1;if(a){let nt=x(q,X,H);c!==nt&&(c=nt,f(c.object)),$=p(U,q,X,K),$&&v(U,q,X,K)}else{let nt=H.wireframe===!0;(c.geometry!==q.id||c.program!==X.id||c.wireframe!==nt)&&(c.geometry=q.id,c.program=X.id,c.wireframe=nt,$=!0)}K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),($||h)&&(h=!1,O(U,H,X,q),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function f(U){return i.isWebGL2?n.bindVertexArray(U):r.bindVertexArrayOES(U)}function g(U){return i.isWebGL2?n.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function x(U,H,X){let q=X.wireframe===!0,K=o[U.id];K===void 0&&(K={},o[U.id]=K);let $=K[H.id];$===void 0&&($={},K[H.id]=$);let nt=$[q];return nt===void 0&&(nt=m(d()),$[q]=nt),nt}function m(U){let H=[],X=[],q=[];for(let K=0;K<s;K++)H[K]=0,X[K]=0,q[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:X,attributeDivisors:q,object:U,attributes:{},index:null}}function p(U,H,X,q){let K=c.attributes,$=H.attributes,nt=0,at=X.getAttributes();for(let xt in at)if(at[xt].location>=0){let ot=K[xt],ft=$[xt];if(ft===void 0&&(xt==="instanceMatrix"&&U.instanceMatrix&&(ft=U.instanceMatrix),xt==="instanceColor"&&U.instanceColor&&(ft=U.instanceColor)),ot===void 0||ot.attribute!==ft||ft&&ot.data!==ft.data)return!0;nt++}return c.attributesNum!==nt||c.index!==q}function v(U,H,X,q){let K={},$=H.attributes,nt=0,at=X.getAttributes();for(let xt in at)if(at[xt].location>=0){let ot=$[xt];ot===void 0&&(xt==="instanceMatrix"&&U.instanceMatrix&&(ot=U.instanceMatrix),xt==="instanceColor"&&U.instanceColor&&(ot=U.instanceColor));let ft={};ft.attribute=ot,ot&&ot.data&&(ft.data=ot.data),K[xt]=ft,nt++}c.attributes=K,c.attributesNum=nt,c.index=q}function _(){let U=c.newAttributes;for(let H=0,X=U.length;H<X;H++)U[H]=0}function S(U){A(U,0)}function A(U,H){let X=c.newAttributes,q=c.enabledAttributes,K=c.attributeDivisors;X[U]=1,q[U]===0&&(n.enableVertexAttribArray(U),q[U]=1),K[U]!==H&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,H),K[U]=H)}function T(){let U=c.newAttributes,H=c.enabledAttributes;for(let X=0,q=H.length;X<q;X++)H[X]!==U[X]&&(n.disableVertexAttribArray(X),H[X]=0)}function R(U,H,X,q,K,$,nt){nt===!0?n.vertexAttribIPointer(U,H,X,K,$):n.vertexAttribPointer(U,H,X,q,K,$)}function O(U,H,X,q){if(i.isWebGL2===!1&&(U.isInstancedMesh||q.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let K=q.attributes,$=X.getAttributes(),nt=H.defaultAttributeValues;for(let at in $){let xt=$[at];if(xt.location>=0){let Z=K[at];if(Z===void 0&&(at==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),at==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor)),Z!==void 0){let ot=Z.normalized,ft=Z.itemSize,wt=e.get(Z);if(wt===void 0)continue;let Mt=wt.buffer,zt=wt.type,Xt=wt.bytesPerElement,Tt=i.isWebGL2===!0&&(zt===n.INT||zt===n.UNSIGNED_INT||Z.gpuType===Xf);if(Z.isInterleavedBufferAttribute){let qt=Z.data,I=qt.stride,ut=Z.offset;if(qt.isInstancedInterleavedBuffer){for(let j=0;j<xt.locationSize;j++)A(xt.location+j,qt.meshPerAttribute);U.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=qt.meshPerAttribute*qt.count)}else for(let j=0;j<xt.locationSize;j++)S(xt.location+j);n.bindBuffer(n.ARRAY_BUFFER,Mt);for(let j=0;j<xt.locationSize;j++)R(xt.location+j,ft/xt.locationSize,zt,ot,I*Xt,(ut+ft/xt.locationSize*j)*Xt,Tt)}else{if(Z.isInstancedBufferAttribute){for(let qt=0;qt<xt.locationSize;qt++)A(xt.location+qt,Z.meshPerAttribute);U.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let qt=0;qt<xt.locationSize;qt++)S(xt.location+qt);n.bindBuffer(n.ARRAY_BUFFER,Mt);for(let qt=0;qt<xt.locationSize;qt++)R(xt.location+qt,ft/xt.locationSize,zt,ot,ft*Xt,ft/xt.locationSize*qt*Xt,Tt)}}else if(nt!==void 0){let ot=nt[at];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(xt.location,ot);break;case 3:n.vertexAttrib3fv(xt.location,ot);break;case 4:n.vertexAttrib4fv(xt.location,ot);break;default:n.vertexAttrib1fv(xt.location,ot)}}}}T()}function b(){Y();for(let U in o){let H=o[U];for(let X in H){let q=H[X];for(let K in q)g(q[K].object),delete q[K];delete H[X]}delete o[U]}}function E(U){if(o[U.id]===void 0)return;let H=o[U.id];for(let X in H){let q=H[X];for(let K in q)g(q[K].object),delete q[K];delete H[X]}delete o[U.id]}function B(U){for(let H in o){let X=o[H];if(X[U.id]===void 0)continue;let q=X[U.id];for(let K in q)g(q[K].object),delete q[K];delete X[U.id]}}function Y(){it(),h=!0,c!==l&&(c=l,f(c.object))}function it(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:Y,resetDefaultState:it,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:B,initAttributes:_,enableAttribute:S,disableUnusedAttributes:T}}function Qx(n,t,e,i){let s=i.isWebGL2,r;function a(h){r=h}function o(h,u){n.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let f,g;if(s)f=n,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x];e.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function tv(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=d>0,S=a||t.has("OES_texture_float"),A=_&&S,T=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:_,floatFragmentTextures:S,floatVertexTextures:A,maxSamples:T}}function ev(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Gn,o=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,_=v*4,S=p.clippingState||null;l.value=S,S=h(g,d,_,f);for(let A=0;A!==_;++A)S[A]=e[A];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,S=f;_!==x;++_,S+=4)a.copy(u[_]).applyMatrix4(v,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function nv(n){let t=new WeakMap;function e(a,o){return o===qc?a.mapping=pr:o===Yc&&(a.mapping=mr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===qc||o===Yc)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new eh(l.height/2);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var zo=class extends Fo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lr=4,tf=[.125,.215,.35,.446,.526,.582],ys=20,Ic=new zo,ef=new Ft,Uc=null,Dc=0,Nc=0,xs=(1+Math.sqrt(5))/2,nr=1/xs,nf=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,xs,nr),new P(0,xs,-nr),new P(nr,0,xs),new P(-nr,0,xs),new P(xs,nr,0),new P(-xs,nr,0)],ko=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Uc=this._renderer.getRenderTarget(),Dc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=af(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Uc,Dc,Nc),t.scissorTest=!1,ho(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===pr||t.mapping===mr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Uc=this._renderer.getRenderTarget(),Dc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:ia,format:Xn,colorSpace:wi,depthBuffer:!1},s=sf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=iv(r)),this._blurMaterial=sv(r,t,e)}return s}_compileMaterial(t){let e=new Gt(this._lodPlanes[0],t);this._renderer.compile(e,Ic)}_sceneToCubeUV(t,e,i,s){let o=new rn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(ef),h.toneMapping=Ki,h.autoClear=!1;let f=new On({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),g=new Gt(new Pi,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(ef),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):v===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let _=this._cubeSize;ho(s,v*_,p>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===pr||t.mapping===mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=af()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=rf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Gt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;ho(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Ic)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=nf[(s-1)%nf.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Gt(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ys-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):ys;m>ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ys}`);let p=[],v=0;for(let R=0;R<ys;++R){let O=R/x,b=Math.exp(-O*O/2);p.push(b),R===0?v+=b:R<m&&(v+=2*b)}for(let R=0;R<p.length;R++)p[R]=p[R]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;let S=this._sizeLods[s],A=3*S*(s>_-lr?s-_+lr:0),T=4*(this._cubeSize-S);ho(e,A,T,3*S,2*S),l.setRenderTarget(e),l.render(u,Ic)}};function iv(n){let t=[],e=[],i=[],s=n,r=n-lr+1+tf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-lr?l=tf[a-n+lr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*f),_=new Float32Array(m*g*f),S=new Float32Array(p*g*f);for(let T=0;T<f;T++){let R=T%3*2/3-1,O=T>2?0:-1,b=[R,O,0,R+2/3,O,0,R+2/3,O+1,0,R,O,0,R+2/3,O+1,0,R,O+1,0];v.set(b,x*g*T),_.set(d,m*g*T);let E=[T,T,T,T,T,T];S.set(E,p*g*T)}let A=new Pe;A.setAttribute("position",new Ke(v,x)),A.setAttribute("uv",new Ke(_,m)),A.setAttribute("faceIndex",new Ke(S,p)),t.push(A),s>lr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function sf(n,t,e){let i=new Ai(n,t,e);return i.texture.mapping=hl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ho(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function sv(n,t,e){let i=new Float32Array(ys),s=new P(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kh(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function rf(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kh(),fragmentShader:`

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
		`,blending:$i,depthTest:!1,depthWrite:!1})}function af(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$i,depthTest:!1,depthWrite:!1})}function kh(){return`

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
	`}function rv(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===qc||l===Yc,h=l===pr||l===mr;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new ko(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new ko(n));let d=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function av(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function ov(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],n.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let _=0,S=v.length;_<S;_+=3){let A=v[_+0],T=v[_+1],R=v[_+2];d.push(A,T,T,R,R,A)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,S=v.length/3-1;_<S;_+=3){let A=_+0,T=_+1,R=_+2;d.push(A,T,T,R,R,A)}}else return;let m=new(ep(d)?Oo:No)(d,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function lv(n,t,e,i){let s=i.isWebGL2,r;function a(f){r=f}let o,l;function c(f){o=f.type,l=f.bytesPerElement}function h(f,g){n.drawElements(r,g,o,f*l),e.update(g,r,1)}function u(f,g,x){if(x===0)return;let m,p;if(s)m=n,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,o,f*l,x),e.update(g,r,x)}function d(f,g,x){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<x;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,o,f,0,x);let p=0;for(let v=0;v<x;v++)p+=g[v];e.update(p,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function cv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function hv(n,t){return n[0]-t[0]}function uv(n,t){return Math.abs(t[1])-Math.abs(n[1])}function dv(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,a=new Ie,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,x=r.get(h);if(x===void 0||x.count!==g){let U=function(){Y.dispose(),r.delete(h),h.removeEventListener("dispose",U)};x!==void 0&&x.texture.dispose();let v=h.morphAttributes.position!==void 0,_=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,A=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],R=h.morphAttributes.color||[],O=0;v===!0&&(O=1),_===!0&&(O=2),S===!0&&(O=3);let b=h.attributes.position.count*O,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let B=new Float32Array(b*E*4*g),Y=new Do(B,b,E,g);Y.type=Ji,Y.needsUpdate=!0;let it=O*4;for(let H=0;H<g;H++){let X=A[H],q=T[H],K=R[H],$=b*E*4*H;for(let nt=0;nt<X.count;nt++){let at=nt*it;v===!0&&(a.fromBufferAttribute(X,nt),B[$+at+0]=a.x,B[$+at+1]=a.y,B[$+at+2]=a.z,B[$+at+3]=0),_===!0&&(a.fromBufferAttribute(q,nt),B[$+at+4]=a.x,B[$+at+5]=a.y,B[$+at+6]=a.z,B[$+at+7]=0),S===!0&&(a.fromBufferAttribute(K,nt),B[$+at+8]=a.x,B[$+at+9]=a.y,B[$+at+10]=a.z,B[$+at+11]=K.itemSize===4?a.w:1)}}x={count:g,texture:Y,size:new lt(b,E)},r.set(h,x),h.addEventListener("dispose",U)}let m=0;for(let v=0;v<d.length;v++)m+=d[v];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",p),u.getUniforms().setValue(n,"morphTargetInfluences",d),u.getUniforms().setValue(n,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let f=d===void 0?0:d.length,g=i[h.id];if(g===void 0||g.length!==f){g=[];for(let _=0;_<f;_++)g[_]=[_,0];i[h.id]=g}for(let _=0;_<f;_++){let S=g[_];S[0]=_,S[1]=d[_]}g.sort(uv);for(let _=0;_<8;_++)_<f&&g[_][1]?(o[_][0]=g[_][0],o[_][1]=g[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(hv);let x=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let _=0;_<8;_++){let S=o[_],A=S[0],T=S[1];A!==Number.MAX_SAFE_INTEGER&&T?(x&&h.getAttribute("morphTarget"+_)!==x[A]&&h.setAttribute("morphTarget"+_,x[A]),m&&h.getAttribute("morphNormal"+_)!==m[A]&&h.setAttribute("morphNormal"+_,m[A]),s[_]=T,p+=T):(x&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),m&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let v=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(n,"morphTargetBaseInfluence",v),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function fv(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Ho=class extends Nn{constructor(t,e,i,s,r,a,o,l,c,h){if(h=h!==void 0?h:Ss,h!==Ss&&h!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ss&&(i=Zi),i===void 0&&h===_r&&(i=bs),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},rp=new Nn,ap=new Ho(1,1);ap.compareFunction=tp;var op=new Do,lp=new Qc,cp=new Bo,of=[],lf=[],cf=new Float32Array(16),hf=new Float32Array(9),uf=new Float32Array(4);function Sr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=of[s];if(r===void 0&&(r=new Float32Array(s),of[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ye(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function dl(n,t){let e=lf[t];e===void 0&&(e=new Int32Array(t),lf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function pv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2fv(this.addr,t),Ye(e,t)}}function gv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;n.uniform3fv(this.addr,t),Ye(e,t)}}function _v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4fv(this.addr,t),Ye(e,t)}}function xv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;uf.set(i),n.uniformMatrix2fv(this.addr,!1,uf),Ye(e,i)}}function vv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;hf.set(i),n.uniformMatrix3fv(this.addr,!1,hf),Ye(e,i)}}function yv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;cf.set(i),n.uniformMatrix4fv(this.addr,!1,cf),Ye(e,i)}}function Mv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2iv(this.addr,t),Ye(e,t)}}function Sv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3iv(this.addr,t),Ye(e,t)}}function Ev(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4iv(this.addr,t),Ye(e,t)}}function Tv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2uiv(this.addr,t),Ye(e,t)}}function Av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3uiv(this.addr,t),Ye(e,t)}}function Rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4uiv(this.addr,t),Ye(e,t)}}function Cv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?ap:rp;e.setTexture2D(t||r,s)}function Pv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||lp,s)}function Lv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||cp,s)}function Iv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||op,s)}function Uv(n){switch(n){case 5126:return pv;case 35664:return mv;case 35665:return gv;case 35666:return _v;case 35674:return xv;case 35675:return vv;case 35676:return yv;case 5124:case 35670:return Mv;case 35667:case 35671:return bv;case 35668:case 35672:return Sv;case 35669:case 35673:return Ev;case 5125:return Tv;case 36294:return wv;case 36295:return Av;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Cv;case 35679:case 36299:case 36307:return Pv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Iv}}function Dv(n,t){n.uniform1fv(this.addr,t)}function Nv(n,t){let e=Sr(t,this.size,2);n.uniform2fv(this.addr,e)}function Ov(n,t){let e=Sr(t,this.size,3);n.uniform3fv(this.addr,e)}function Fv(n,t){let e=Sr(t,this.size,4);n.uniform4fv(this.addr,e)}function Bv(n,t){let e=Sr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function zv(n,t){let e=Sr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function kv(n,t){let e=Sr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Hv(n,t){n.uniform1iv(this.addr,t)}function Vv(n,t){n.uniform2iv(this.addr,t)}function Gv(n,t){n.uniform3iv(this.addr,t)}function Wv(n,t){n.uniform4iv(this.addr,t)}function Xv(n,t){n.uniform1uiv(this.addr,t)}function qv(n,t){n.uniform2uiv(this.addr,t)}function Yv(n,t){n.uniform3uiv(this.addr,t)}function Zv(n,t){n.uniform4uiv(this.addr,t)}function Jv(n,t,e){let i=this.cache,s=t.length,r=dl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||rp,r[a])}function $v(n,t,e){let i=this.cache,s=t.length,r=dl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||lp,r[a])}function Kv(n,t,e){let i=this.cache,s=t.length,r=dl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||cp,r[a])}function jv(n,t,e){let i=this.cache,s=t.length,r=dl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||op,r[a])}function Qv(n){switch(n){case 5126:return Dv;case 35664:return Nv;case 35665:return Ov;case 35666:return Fv;case 35674:return Bv;case 35675:return zv;case 35676:return kv;case 5124:case 35670:return Hv;case 35667:case 35671:return Vv;case 35668:case 35672:return Gv;case 35669:case 35673:return Wv;case 5125:return Xv;case 36294:return qv;case 36295:return Yv;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Jv;case 35679:case 36299:case 36307:return $v;case 35680:case 36300:case 36308:case 36293:return Kv;case 36289:case 36303:case 36311:case 36292:return jv}}var nh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Uv(e.type)}},ih=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qv(e.type)}},sh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function df(n,t){n.seq.push(t),n.map[t.id]=t}function ty(n,t,e){let i=n.name,s=i.length;for(Oc.lastIndex=0;;){let r=Oc.exec(i),a=Oc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){df(e,c===void 0?new nh(o,n,t):new ih(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new sh(o),df(e,u)),e=u}}}var fr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);ty(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function ff(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var ey=37297,ny=0;function iy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function sy(n){let t=xe.getPrimaries(xe.workingColorSpace),e=xe.getPrimaries(n),i;switch(t===e?i="":t===Ro&&e===Ao?i="LinearDisplayP3ToLinearSRGB":t===Ao&&e===Ro&&(i="LinearSRGBToLinearDisplayP3"),n){case wi:case ul:return[i,"LinearTransferOETF"];case De:case Bh:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function pf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+iy(n.getShaderSource(t),a)}else return s}function ry(n,t){let e=sy(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function ay(n,t){let e;switch(t){case d0:e="Linear";break;case f0:e="Reinhard";break;case p0:e="OptimizedCineon";break;case Oh:e="ACESFilmic";break;case g0:e="AgX";break;case m0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function oy(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(cr).join(`
`)}function ly(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(cr).join(`
`)}function cy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function hy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function cr(n){return n!==""}function mf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var uy=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(n){return n.replace(uy,fy)}var dy=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function fy(n,t){let e=te[t];if(e===void 0){let i=dy.get(t);if(i!==void 0)e=te[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return rh(e)}var py=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _f(n){return n.replace(py,my)}function my(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xf(n){let t="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function gy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Vf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Nh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ei&&(t="SHADOWMAP_TYPE_VSM"),t}function _y(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case pr:case mr:t="ENVMAP_TYPE_CUBE";break;case hl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xy(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===mr&&(t="ENVMAP_MODE_REFRACTION"),t}function vy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Gf:t="ENVMAP_BLENDING_MULTIPLY";break;case h0:t="ENVMAP_BLENDING_MIX";break;case u0:t="ENVMAP_BLENDING_ADD";break}return t}function yy(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function My(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=gy(e),c=_y(e),h=xy(e),u=vy(e),d=yy(e),f=e.isWebGL2?"":oy(e),g=ly(e),x=cy(r),m=s.createProgram(),p,v,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(cr).join(`
`),p.length>0&&(p+=`
`),v=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(cr).join(`
`),v.length>0&&(v+=`
`)):(p=[xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),v=[f,xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?te.tonemapping_pars_fragment:"",e.toneMapping!==Ki?ay("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,ry("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cr).join(`
`)),a=rh(a),a=mf(a,e),a=gf(a,e),o=rh(o),o=mf(o,e),o=gf(o,e),a=_f(a),o=_f(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Od?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let S=_+p+a,A=_+v+o,T=ff(s,s.VERTEX_SHADER,S),R=ff(s,s.FRAGMENT_SHADER,A);s.attachShader(m,T),s.attachShader(m,R),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function O(Y){if(n.debug.checkShaderErrors){let it=s.getProgramInfoLog(m).trim(),U=s.getShaderInfoLog(T).trim(),H=s.getShaderInfoLog(R).trim(),X=!0,q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,T,R);else{let K=pf(s,T,"vertex"),$=pf(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+it+`
`+K+`
`+$)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):(U===""||H==="")&&(q=!1);q&&(Y.diagnostics={runnable:X,programLog:it,vertexShader:{log:U,prefix:p},fragmentShader:{log:H,prefix:v}})}s.deleteShader(T),s.deleteShader(R),b=new fr(s,m),E=hy(s,m)}let b;this.getUniforms=function(){return b===void 0&&O(this),b};let E;this.getAttributes=function(){return E===void 0&&O(this),E};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(m,ey)),B},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ny++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=R,this}var by=0,ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new oh(t),e.set(t,i)),i}},oh=class{constructor(t){this.id=by++,this.code=t,this.usedTimes=0}};function Sy(n,t,e,i,s,r,a){let o=new ra,l=new ah,c=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return b===0?"uv":`uv${b}`}function m(b,E,B,Y,it){let U=Y.fog,H=it.geometry,X=b.isMeshStandardMaterial?Y.environment:null,q=(b.isMeshStandardMaterial?e:t).get(b.envMap||X),K=q&&q.mapping===hl?q.image.height:null,$=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let nt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,at=nt!==void 0?nt.length:0,xt=0;H.morphAttributes.position!==void 0&&(xt=1),H.morphAttributes.normal!==void 0&&(xt=2),H.morphAttributes.color!==void 0&&(xt=3);let Z,ot,ft,wt;if($){let Fe=ni[$];Z=Fe.vertexShader,ot=Fe.fragmentShader}else Z=b.vertexShader,ot=b.fragmentShader,l.update(b),ft=l.getVertexShaderID(b),wt=l.getFragmentShaderID(b);let Mt=n.getRenderTarget(),zt=it.isInstancedMesh===!0,Xt=it.isBatchedMesh===!0,Tt=!!b.map,qt=!!b.matcap,I=!!q,ut=!!b.aoMap,j=!!b.lightMap,C=!!b.bumpMap,F=!!b.normalMap,st=!!b.displacementMap,Q=!!b.emissiveMap,M=!!b.metalnessMap,y=!!b.roughnessMap,N=b.anisotropy>0,J=b.clearcoat>0,tt=b.iridescence>0,et=b.sheen>0,vt=b.transmission>0,ct=N&&!!b.anisotropyMap,gt=J&&!!b.clearcoatMap,bt=J&&!!b.clearcoatNormalMap,Bt=J&&!!b.clearcoatRoughnessMap,rt=tt&&!!b.iridescenceMap,re=tt&&!!b.iridescenceThicknessMap,ne=et&&!!b.sheenColorMap,Ht=et&&!!b.sheenRoughnessMap,Ct=!!b.specularMap,St=!!b.specularColorMap,kt=!!b.specularIntensityMap,ae=vt&&!!b.transmissionMap,me=vt&&!!b.thicknessMap,Qt=!!b.gradientMap,dt=!!b.alphaMap,D=b.alphaTest>0,_t=!!b.alphaHash,pt=!!b.extensions,Dt=!!H.attributes.uv1,Lt=!!H.attributes.uv2,ge=!!H.attributes.uv3,fe=Ki;return b.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(fe=n.toneMapping),{isWebGL2:h,shaderID:$,shaderType:b.type,shaderName:b.name,vertexShader:Z,fragmentShader:ot,defines:b.defines,customVertexShaderID:ft,customFragmentShaderID:wt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Xt,instancing:zt,instancingColor:zt&&it.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Mt===null?n.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:wi,map:Tt,matcap:qt,envMap:I,envMapMode:I&&q.mapping,envMapCubeUVHeight:K,aoMap:ut,lightMap:j,bumpMap:C,normalMap:F,displacementMap:d&&st,emissiveMap:Q,normalMapObjectSpace:F&&b.normalMapType===R0,normalMapTangentSpace:F&&b.normalMapType===Qf,metalnessMap:M,roughnessMap:y,anisotropy:N,anisotropyMap:ct,clearcoat:J,clearcoatMap:gt,clearcoatNormalMap:bt,clearcoatRoughnessMap:Bt,iridescence:tt,iridescenceMap:rt,iridescenceThicknessMap:re,sheen:et,sheenColorMap:ne,sheenRoughnessMap:Ht,specularMap:Ct,specularColorMap:St,specularIntensityMap:kt,transmission:vt,transmissionMap:ae,thicknessMap:me,gradientMap:Qt,opaque:b.transparent===!1&&b.blending===ur,alphaMap:dt,alphaTest:D,alphaHash:_t,combine:b.combine,mapUv:Tt&&x(b.map.channel),aoMapUv:ut&&x(b.aoMap.channel),lightMapUv:j&&x(b.lightMap.channel),bumpMapUv:C&&x(b.bumpMap.channel),normalMapUv:F&&x(b.normalMap.channel),displacementMapUv:st&&x(b.displacementMap.channel),emissiveMapUv:Q&&x(b.emissiveMap.channel),metalnessMapUv:M&&x(b.metalnessMap.channel),roughnessMapUv:y&&x(b.roughnessMap.channel),anisotropyMapUv:ct&&x(b.anisotropyMap.channel),clearcoatMapUv:gt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:bt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:rt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:re&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&x(b.sheenRoughnessMap.channel),specularMapUv:Ct&&x(b.specularMap.channel),specularColorMapUv:St&&x(b.specularColorMap.channel),specularIntensityMapUv:kt&&x(b.specularIntensityMap.channel),transmissionMapUv:ae&&x(b.transmissionMap.channel),thicknessMapUv:me&&x(b.thicknessMap.channel),alphaMapUv:dt&&x(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(F||N),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,vertexUv1s:Dt,vertexUv2s:Lt,vertexUv3s:ge,pointsUvs:it.isPoints===!0&&!!H.attributes.uv&&(Tt||dt),fog:!!U,useFog:b.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:it.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:xt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Tt&&b.map.isVideoTexture===!0&&xe.getTransfer(b.map.colorSpace)===Re,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Xe,flipSided:b.side===an,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:pt&&b.extensions.derivatives===!0,extensionFragDepth:pt&&b.extensions.fragDepth===!0,extensionDrawBuffers:pt&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:pt&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:pt&&b.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function p(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let B in b.defines)E.push(B),E.push(b.defines[B]);return b.isRawShaderMaterial===!1&&(v(E,b),_(E,b),E.push(n.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function v(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function _(b,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),b.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),b.push(o.mask)}function S(b){let E=g[b.type],B;if(E){let Y=ni[E];B=dg.clone(Y.uniforms)}else B=b.uniforms;return B}function A(b,E){let B;for(let Y=0,it=c.length;Y<it;Y++){let U=c[Y];if(U.cacheKey===E){B=U,++B.usedTimes;break}}return B===void 0&&(B=new My(n,E,b,r),c.push(B)),B}function T(b){if(--b.usedTimes===0){let E=c.indexOf(b);c[E]=c[c.length-1],c.pop(),b.destroy()}}function R(b){l.remove(b)}function O(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:A,releaseProgram:T,releaseShaderCache:R,programs:c,dispose:O}}function Ey(){let n=new WeakMap;function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function e(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function Ty(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function vf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function yf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,f,g,x,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Ty),i.length>1&&i.sort(d||vf),s.length>1&&s.sort(d||vf)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function wy(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new yf,n.set(i,[a])):s>=r.length?(a=new yf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Ay(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Ft};break;case"SpotLight":e={position:new P,direction:new P,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function Ry(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Cy=0;function Py(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ly(n,t){let e=new Ay,i=Ry(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new P);let r=new P,a=new Ae,o=new Ae;function l(h,u){let d=0,f=0,g=0;for(let Y=0;Y<9;Y++)s.probe[Y].set(0,0,0);let x=0,m=0,p=0,v=0,_=0,S=0,A=0,T=0,R=0,O=0,b=0;h.sort(Py);let E=u===!0?Math.PI:1;for(let Y=0,it=h.length;Y<it;Y++){let U=h[Y],H=U.color,X=U.intensity,q=U.distance,K=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)d+=H.r*X*E,f+=H.g*X*E,g+=H.b*X*E;else if(U.isLightProbe){for(let $=0;$<9;$++)s.probe[$].addScaledVector(U.sh.coefficients[$],X);b++}else if(U.isDirectionalLight){let $=e.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity*E),U.castShadow){let nt=U.shadow,at=i.get(U);at.shadowBias=nt.bias,at.shadowNormalBias=nt.normalBias,at.shadowRadius=nt.radius,at.shadowMapSize=nt.mapSize,s.directionalShadow[x]=at,s.directionalShadowMap[x]=K,s.directionalShadowMatrix[x]=U.shadow.matrix,S++}s.directional[x]=$,x++}else if(U.isSpotLight){let $=e.get(U);$.position.setFromMatrixPosition(U.matrixWorld),$.color.copy(H).multiplyScalar(X*E),$.distance=q,$.coneCos=Math.cos(U.angle),$.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),$.decay=U.decay,s.spot[p]=$;let nt=U.shadow;if(U.map&&(s.spotLightMap[R]=U.map,R++,nt.updateMatrices(U),U.castShadow&&O++),s.spotLightMatrix[p]=nt.matrix,U.castShadow){let at=i.get(U);at.shadowBias=nt.bias,at.shadowNormalBias=nt.normalBias,at.shadowRadius=nt.radius,at.shadowMapSize=nt.mapSize,s.spotShadow[p]=at,s.spotShadowMap[p]=K,T++}p++}else if(U.isRectAreaLight){let $=e.get(U);$.color.copy(H).multiplyScalar(X),$.halfWidth.set(U.width*.5,0,0),$.halfHeight.set(0,U.height*.5,0),s.rectArea[v]=$,v++}else if(U.isPointLight){let $=e.get(U);if($.color.copy(U.color).multiplyScalar(U.intensity*E),$.distance=U.distance,$.decay=U.decay,U.castShadow){let nt=U.shadow,at=i.get(U);at.shadowBias=nt.bias,at.shadowNormalBias=nt.normalBias,at.shadowRadius=nt.radius,at.shadowMapSize=nt.mapSize,at.shadowCameraNear=nt.camera.near,at.shadowCameraFar=nt.camera.far,s.pointShadow[m]=at,s.pointShadowMap[m]=K,s.pointShadowMatrix[m]=U.shadow.matrix,A++}s.point[m]=$,m++}else if(U.isHemisphereLight){let $=e.get(U);$.skyColor.copy(U.color).multiplyScalar(X*E),$.groundColor.copy(U.groundColor).multiplyScalar(X*E),s.hemi[_]=$,_++}}v>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_FLOAT_1,s.rectAreaLTC2=mt.LTC_FLOAT_2):(s.rectAreaLTC1=mt.LTC_HALF_1,s.rectAreaLTC2=mt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_FLOAT_1,s.rectAreaLTC2=mt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_HALF_1,s.rectAreaLTC2=mt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=g;let B=s.hash;(B.directionalLength!==x||B.pointLength!==m||B.spotLength!==p||B.rectAreaLength!==v||B.hemiLength!==_||B.numDirectionalShadows!==S||B.numPointShadows!==A||B.numSpotShadows!==T||B.numSpotMaps!==R||B.numLightProbes!==b)&&(s.directional.length=x,s.spot.length=p,s.rectArea.length=v,s.point.length=m,s.hemi.length=_,s.directionalShadow.length=S,s.directionalShadowMap.length=S,s.pointShadow.length=A,s.pointShadowMap.length=A,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=S,s.pointShadowMatrix.length=A,s.spotLightMatrix.length=T+R-O,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=O,s.numLightProbes=b,B.directionalLength=x,B.pointLength=m,B.spotLength=p,B.rectAreaLength=v,B.hemiLength=_,B.numDirectionalShadows=S,B.numPointShadows=A,B.numSpotShadows=T,B.numSpotMaps=R,B.numLightProbes=b,s.version=Cy++)}function c(h,u){let d=0,f=0,g=0,x=0,m=0,p=u.matrixWorldInverse;for(let v=0,_=h.length;v<_;v++){let S=h[v];if(S.isDirectionalLight){let A=s.directional[d];A.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),d++}else if(S.isSpotLight){let A=s.spot[g];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let A=s.rectArea[x];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(p),o.identity(),a.copy(S.matrixWorld),a.premultiply(p),o.extractRotation(a),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let A=s.point[f];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let A=s.hemi[m];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:s}}function Mf(n,t){let e=new Ly(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function a(u){i.push(u)}function o(u){s.push(u)}function l(u){e.setup(i,u)}function c(u){e.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Iy(n,t){let e=new WeakMap;function i(r,a=0){let o=e.get(r),l;return o===void 0?(l=new Mf(n,t),e.set(r,[l])):a>=o.length?(l=new Mf(n,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:i,dispose:s}}var lh=class extends ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=w0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ch=class extends ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Uy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dy=`uniform sampler2D shadow_pass;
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
}`;function Ny(n,t,e){let i=new aa,s=new lt,r=new lt,a=new Ie,o=new lh({depthPacking:A0}),l=new ch,c={},h=e.maxTextureSize,u={[Qi]:an,[an]:Qi,[Xe]:Xe},d=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:Uy,fragmentShader:Dy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Pe;g.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Gt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vf;let p=this.type;this.render=function(T,R,O){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let b=n.getRenderTarget(),E=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending($i),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let it=p!==Ei&&this.type===Ei,U=p===Ei&&this.type!==Ei;for(let H=0,X=T.length;H<X;H++){let q=T[H],K=q.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let $=K.getFrameExtents();if(s.multiply($),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,K.mapSize.y=r.y)),K.map===null||it===!0||U===!0){let at=this.type!==Ei?{minFilter:pn,magFilter:pn}:{};K.map!==null&&K.map.dispose(),K.map=new Ai(s.x,s.y,at),K.map.texture.name=q.name+".shadowMap",K.camera.updateProjectionMatrix()}n.setRenderTarget(K.map),n.clear();let nt=K.getViewportCount();for(let at=0;at<nt;at++){let xt=K.getViewport(at);a.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),Y.viewport(a),K.updateMatrices(q,at),i=K.getFrustum(),S(R,O,K.camera,q,this.type)}K.isPointLightShadow!==!0&&this.type===Ei&&v(K,O),K.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,E,B)};function v(T,R){let O=t.update(x);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ai(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(R,null,O,d,x,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(R,null,O,f,x,null)}function _(T,R,O,b){let E=null,B=O.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(B!==void 0)E=B;else if(E=O.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let Y=E.uuid,it=R.uuid,U=c[Y];U===void 0&&(U={},c[Y]=U);let H=U[it];H===void 0&&(H=E.clone(),U[it]=H,R.addEventListener("dispose",A)),E=H}if(E.visible=R.visible,E.wireframe=R.wireframe,b===Ei?E.side=R.shadowSide!==null?R.shadowSide:R.side:E.side=R.shadowSide!==null?R.shadowSide:u[R.side],E.alphaMap=R.alphaMap,E.alphaTest=R.alphaTest,E.map=R.map,E.clipShadows=R.clipShadows,E.clippingPlanes=R.clippingPlanes,E.clipIntersection=R.clipIntersection,E.displacementMap=R.displacementMap,E.displacementScale=R.displacementScale,E.displacementBias=R.displacementBias,E.wireframeLinewidth=R.wireframeLinewidth,E.linewidth=R.linewidth,O.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let Y=n.properties.get(E);Y.light=O}return E}function S(T,R,O,b,E){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===Ei)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,T.matrixWorld);let it=t.update(T),U=T.material;if(Array.isArray(U)){let H=it.groups;for(let X=0,q=H.length;X<q;X++){let K=H[X],$=U[K.materialIndex];if($&&$.visible){let nt=_(T,$,b,E);T.onBeforeShadow(n,T,R,O,it,nt,K),n.renderBufferDirect(O,null,it,nt,T,K),T.onAfterShadow(n,T,R,O,it,nt,K)}}}else if(U.visible){let H=_(T,U,b,E);T.onBeforeShadow(n,T,R,O,it,H,null),n.renderBufferDirect(O,null,it,H,T,null),T.onAfterShadow(n,T,R,O,it,H,null)}}let Y=T.children;for(let it=0,U=Y.length;it<U;it++)S(Y[it],R,O,b,E)}function A(T){T.target.removeEventListener("dispose",A);for(let O in c){let b=c[O],E=T.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}function Oy(n,t,e){let i=e.isWebGL2;function s(){let D=!1,_t=new Ie,pt=null,Dt=new Ie(0,0,0,0);return{setMask:function(Lt){pt!==Lt&&!D&&(n.colorMask(Lt,Lt,Lt,Lt),pt=Lt)},setLocked:function(Lt){D=Lt},setClear:function(Lt,ge,fe,ke,Fe){Fe===!0&&(Lt*=ke,ge*=ke,fe*=ke),_t.set(Lt,ge,fe,ke),Dt.equals(_t)===!1&&(n.clearColor(Lt,ge,fe,ke),Dt.copy(_t))},reset:function(){D=!1,pt=null,Dt.set(-1,0,0,0)}}}function r(){let D=!1,_t=null,pt=null,Dt=null;return{setTest:function(Lt){Lt?Xt(n.DEPTH_TEST):Tt(n.DEPTH_TEST)},setMask:function(Lt){_t!==Lt&&!D&&(n.depthMask(Lt),_t=Lt)},setFunc:function(Lt){if(pt!==Lt){switch(Lt){case i0:n.depthFunc(n.NEVER);break;case s0:n.depthFunc(n.ALWAYS);break;case r0:n.depthFunc(n.LESS);break;case So:n.depthFunc(n.LEQUAL);break;case a0:n.depthFunc(n.EQUAL);break;case o0:n.depthFunc(n.GEQUAL);break;case l0:n.depthFunc(n.GREATER);break;case c0:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pt=Lt}},setLocked:function(Lt){D=Lt},setClear:function(Lt){Dt!==Lt&&(n.clearDepth(Lt),Dt=Lt)},reset:function(){D=!1,_t=null,pt=null,Dt=null}}}function a(){let D=!1,_t=null,pt=null,Dt=null,Lt=null,ge=null,fe=null,ke=null,Fe=null;return{setTest:function(he){D||(he?Xt(n.STENCIL_TEST):Tt(n.STENCIL_TEST))},setMask:function(he){_t!==he&&!D&&(n.stencilMask(he),_t=he)},setFunc:function(he,We,Ze){(pt!==he||Dt!==We||Lt!==Ze)&&(n.stencilFunc(he,We,Ze),pt=he,Dt=We,Lt=Ze)},setOp:function(he,We,Ze){(ge!==he||fe!==We||ke!==Ze)&&(n.stencilOp(he,We,Ze),ge=he,fe=We,ke=Ze)},setLocked:function(he){D=he},setClear:function(he){Fe!==he&&(n.clearStencil(he),Fe=he)},reset:function(){D=!1,_t=null,pt=null,Dt=null,Lt=null,ge=null,fe=null,ke=null,Fe=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,d={},f={},g=new WeakMap,x=[],m=null,p=!1,v=null,_=null,S=null,A=null,T=null,R=null,O=null,b=new Ft(0,0,0),E=0,B=!1,Y=null,it=null,U=null,H=null,X=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,$=0,nt=n.getParameter(n.VERSION);nt.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(nt)[1]),K=$>=1):nt.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),K=$>=2);let at=null,xt={},Z=n.getParameter(n.SCISSOR_BOX),ot=n.getParameter(n.VIEWPORT),ft=new Ie().fromArray(Z),wt=new Ie().fromArray(ot);function Mt(D,_t,pt,Dt){let Lt=new Uint8Array(4),ge=n.createTexture();n.bindTexture(D,ge),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let fe=0;fe<pt;fe++)i&&(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)?n.texImage3D(_t,0,n.RGBA,1,1,Dt,0,n.RGBA,n.UNSIGNED_BYTE,Lt):n.texImage2D(_t+fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Lt);return ge}let zt={};zt[n.TEXTURE_2D]=Mt(n.TEXTURE_2D,n.TEXTURE_2D,1),zt[n.TEXTURE_CUBE_MAP]=Mt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(zt[n.TEXTURE_2D_ARRAY]=Mt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),zt[n.TEXTURE_3D]=Mt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Xt(n.DEPTH_TEST),l.setFunc(So),Q(!1),M(ed),Xt(n.CULL_FACE),F($i);function Xt(D){d[D]!==!0&&(n.enable(D),d[D]=!0)}function Tt(D){d[D]!==!1&&(n.disable(D),d[D]=!1)}function qt(D,_t){return f[D]!==_t?(n.bindFramebuffer(D,_t),f[D]=_t,i&&(D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=_t),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=_t)),!0):!1}function I(D,_t){let pt=x,Dt=!1;if(D)if(pt=g.get(_t),pt===void 0&&(pt=[],g.set(_t,pt)),D.isWebGLMultipleRenderTargets){let Lt=D.texture;if(pt.length!==Lt.length||pt[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,fe=Lt.length;ge<fe;ge++)pt[ge]=n.COLOR_ATTACHMENT0+ge;pt.length=Lt.length,Dt=!0}}else pt[0]!==n.COLOR_ATTACHMENT0&&(pt[0]=n.COLOR_ATTACHMENT0,Dt=!0);else pt[0]!==n.BACK&&(pt[0]=n.BACK,Dt=!0);Dt&&(e.isWebGL2?n.drawBuffers(pt):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(pt))}function ut(D){return m!==D?(n.useProgram(D),m=D,!0):!1}let j={[vs]:n.FUNC_ADD,[Vm]:n.FUNC_SUBTRACT,[Gm]:n.FUNC_REVERSE_SUBTRACT};if(i)j[sd]=n.MIN,j[rd]=n.MAX;else{let D=t.get("EXT_blend_minmax");D!==null&&(j[sd]=D.MIN_EXT,j[rd]=D.MAX_EXT)}let C={[Wm]:n.ZERO,[Xm]:n.ONE,[qm]:n.SRC_COLOR,[Wc]:n.SRC_ALPHA,[jm]:n.SRC_ALPHA_SATURATE,[$m]:n.DST_COLOR,[Zm]:n.DST_ALPHA,[Ym]:n.ONE_MINUS_SRC_COLOR,[Xc]:n.ONE_MINUS_SRC_ALPHA,[Km]:n.ONE_MINUS_DST_COLOR,[Jm]:n.ONE_MINUS_DST_ALPHA,[Qm]:n.CONSTANT_COLOR,[t0]:n.ONE_MINUS_CONSTANT_COLOR,[e0]:n.CONSTANT_ALPHA,[n0]:n.ONE_MINUS_CONSTANT_ALPHA};function F(D,_t,pt,Dt,Lt,ge,fe,ke,Fe,he){if(D===$i){p===!0&&(Tt(n.BLEND),p=!1);return}if(p===!1&&(Xt(n.BLEND),p=!0),D!==Hm){if(D!==v||he!==B){if((_!==vs||T!==vs)&&(n.blendEquation(n.FUNC_ADD),_=vs,T=vs),he)switch(D){case ur:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case En:n.blendFunc(n.ONE,n.ONE);break;case nd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case id:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case En:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case nd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case id:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,A=null,R=null,O=null,b.set(0,0,0),E=0,v=D,B=he}return}Lt=Lt||_t,ge=ge||pt,fe=fe||Dt,(_t!==_||Lt!==T)&&(n.blendEquationSeparate(j[_t],j[Lt]),_=_t,T=Lt),(pt!==S||Dt!==A||ge!==R||fe!==O)&&(n.blendFuncSeparate(C[pt],C[Dt],C[ge],C[fe]),S=pt,A=Dt,R=ge,O=fe),(ke.equals(b)===!1||Fe!==E)&&(n.blendColor(ke.r,ke.g,ke.b,Fe),b.copy(ke),E=Fe),v=D,B=!1}function st(D,_t){D.side===Xe?Tt(n.CULL_FACE):Xt(n.CULL_FACE);let pt=D.side===an;_t&&(pt=!pt),Q(pt),D.blending===ur&&D.transparent===!1?F($i):F(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),l.setFunc(D.depthFunc),l.setTest(D.depthTest),l.setMask(D.depthWrite),o.setMask(D.colorWrite);let Dt=D.stencilWrite;c.setTest(Dt),Dt&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),N(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Xt(n.SAMPLE_ALPHA_TO_COVERAGE):Tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(D){Y!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),Y=D)}function M(D){D!==zm?(Xt(n.CULL_FACE),D!==it&&(D===ed?n.cullFace(n.BACK):D===km?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Tt(n.CULL_FACE),it=D}function y(D){D!==U&&(K&&n.lineWidth(D),U=D)}function N(D,_t,pt){D?(Xt(n.POLYGON_OFFSET_FILL),(H!==_t||X!==pt)&&(n.polygonOffset(_t,pt),H=_t,X=pt)):Tt(n.POLYGON_OFFSET_FILL)}function J(D){D?Xt(n.SCISSOR_TEST):Tt(n.SCISSOR_TEST)}function tt(D){D===void 0&&(D=n.TEXTURE0+q-1),at!==D&&(n.activeTexture(D),at=D)}function et(D,_t,pt){pt===void 0&&(at===null?pt=n.TEXTURE0+q-1:pt=at);let Dt=xt[pt];Dt===void 0&&(Dt={type:void 0,texture:void 0},xt[pt]=Dt),(Dt.type!==D||Dt.texture!==_t)&&(at!==pt&&(n.activeTexture(pt),at=pt),n.bindTexture(D,_t||zt[D]),Dt.type=D,Dt.texture=_t)}function vt(){let D=xt[at];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ct(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function gt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function bt(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Bt(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function rt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ne(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ht(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ct(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function St(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function kt(D){ft.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),ft.copy(D))}function ae(D){wt.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),wt.copy(D))}function me(D,_t){let pt=u.get(_t);pt===void 0&&(pt=new WeakMap,u.set(_t,pt));let Dt=pt.get(D);Dt===void 0&&(Dt=n.getUniformBlockIndex(_t,D.name),pt.set(D,Dt))}function Qt(D,_t){let Dt=u.get(_t).get(D);h.get(_t)!==Dt&&(n.uniformBlockBinding(_t,Dt,D.__bindingPointIndex),h.set(_t,Dt))}function dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},at=null,xt={},f={},g=new WeakMap,x=[],m=null,p=!1,v=null,_=null,S=null,A=null,T=null,R=null,O=null,b=new Ft(0,0,0),E=0,B=!1,Y=null,it=null,U=null,H=null,X=null,ft.set(0,0,n.canvas.width,n.canvas.height),wt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Xt,disable:Tt,bindFramebuffer:qt,drawBuffers:I,useProgram:ut,setBlending:F,setMaterial:st,setFlipSided:Q,setCullFace:M,setLineWidth:y,setPolygonOffset:N,setScissorTest:J,activeTexture:tt,bindTexture:et,unbindTexture:vt,compressedTexImage2D:ct,compressedTexImage3D:gt,texImage2D:Ct,texImage3D:St,updateUBOMapping:me,uniformBlockBinding:Qt,texStorage2D:ne,texStorage3D:Ht,texSubImage2D:bt,texSubImage3D:Bt,compressedTexSubImage2D:rt,compressedTexSubImage3D:re,scissor:kt,viewport:ae,reset:dt}}function Fy(n,t,e,i,s,r,a){let o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(M,y){return f?new OffscreenCanvas(M,y):Lo("canvas")}function x(M,y,N,J){let tt=1;if((M.width>J||M.height>J)&&(tt=J/Math.max(M.width,M.height)),tt<1||y===!0)if(typeof HTMLImageElement!="undefined"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&M instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&M instanceof ImageBitmap){let et=y?Po:Math.floor,vt=et(tt*M.width),ct=et(tt*M.height);u===void 0&&(u=g(vt,ct));let gt=N?g(vt,ct):u;return gt.width=vt,gt.height=ct,gt.getContext("2d").drawImage(M,0,0,vt,ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+vt+"x"+ct+")."),gt}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),M;return M}function m(M){return Kc(M.width)&&Kc(M.height)}function p(M){return o?!1:M.wrapS!==Wn||M.wrapT!==Wn||M.minFilter!==pn&&M.minFilter!==Un}function v(M,y){return M.generateMipmaps&&y&&M.minFilter!==pn&&M.minFilter!==Un}function _(M){n.generateMipmap(M)}function S(M,y,N,J,tt=!1){if(o===!1)return y;if(M!==null){if(n[M]!==void 0)return n[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let et=y;if(y===n.RED&&(N===n.FLOAT&&(et=n.R32F),N===n.HALF_FLOAT&&(et=n.R16F),N===n.UNSIGNED_BYTE&&(et=n.R8)),y===n.RED_INTEGER&&(N===n.UNSIGNED_BYTE&&(et=n.R8UI),N===n.UNSIGNED_SHORT&&(et=n.R16UI),N===n.UNSIGNED_INT&&(et=n.R32UI),N===n.BYTE&&(et=n.R8I),N===n.SHORT&&(et=n.R16I),N===n.INT&&(et=n.R32I)),y===n.RG&&(N===n.FLOAT&&(et=n.RG32F),N===n.HALF_FLOAT&&(et=n.RG16F),N===n.UNSIGNED_BYTE&&(et=n.RG8)),y===n.RGBA){let vt=tt?wo:xe.getTransfer(J);N===n.FLOAT&&(et=n.RGBA32F),N===n.HALF_FLOAT&&(et=n.RGBA16F),N===n.UNSIGNED_BYTE&&(et=vt===Re?n.SRGB8_ALPHA8:n.RGBA8),N===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),N===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function A(M,y,N){return v(M,N)===!0||M.isFramebufferTexture&&M.minFilter!==pn&&M.minFilter!==Un?Math.log2(Math.max(y.width,y.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?y.mipmaps.length:1}function T(M){return M===pn||M===ad||M===lc?n.NEAREST:n.LINEAR}function R(M){let y=M.target;y.removeEventListener("dispose",R),b(y),y.isVideoTexture&&h.delete(y)}function O(M){let y=M.target;y.removeEventListener("dispose",O),B(y)}function b(M){let y=i.get(M);if(y.__webglInit===void 0)return;let N=M.source,J=d.get(N);if(J){let tt=J[y.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&E(M),Object.keys(J).length===0&&d.delete(N)}i.remove(M)}function E(M){let y=i.get(M);n.deleteTexture(y.__webglTexture);let N=M.source,J=d.get(N);delete J[y.__cacheKey],a.memory.textures--}function B(M){let y=M.texture,N=i.get(M),J=i.get(y);if(J.__webglTexture!==void 0&&(n.deleteTexture(J.__webglTexture),a.memory.textures--),M.depthTexture&&M.depthTexture.dispose(),M.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(N.__webglFramebuffer[tt]))for(let et=0;et<N.__webglFramebuffer[tt].length;et++)n.deleteFramebuffer(N.__webglFramebuffer[tt][et]);else n.deleteFramebuffer(N.__webglFramebuffer[tt]);N.__webglDepthbuffer&&n.deleteRenderbuffer(N.__webglDepthbuffer[tt])}else{if(Array.isArray(N.__webglFramebuffer))for(let tt=0;tt<N.__webglFramebuffer.length;tt++)n.deleteFramebuffer(N.__webglFramebuffer[tt]);else n.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&n.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&n.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let tt=0;tt<N.__webglColorRenderbuffer.length;tt++)N.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(N.__webglColorRenderbuffer[tt]);N.__webglDepthRenderbuffer&&n.deleteRenderbuffer(N.__webglDepthRenderbuffer)}if(M.isWebGLMultipleRenderTargets)for(let tt=0,et=y.length;tt<et;tt++){let vt=i.get(y[tt]);vt.__webglTexture&&(n.deleteTexture(vt.__webglTexture),a.memory.textures--),i.remove(y[tt])}i.remove(y),i.remove(M)}let Y=0;function it(){Y=0}function U(){let M=Y;return M>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures),Y+=1,M}function H(M){let y=[];return y.push(M.wrapS),y.push(M.wrapT),y.push(M.wrapR||0),y.push(M.magFilter),y.push(M.minFilter),y.push(M.anisotropy),y.push(M.internalFormat),y.push(M.format),y.push(M.type),y.push(M.generateMipmaps),y.push(M.premultiplyAlpha),y.push(M.flipY),y.push(M.unpackAlignment),y.push(M.colorSpace),y.join()}function X(M,y){let N=i.get(M);if(M.isVideoTexture&&st(M),M.isRenderTargetTexture===!1&&M.version>0&&N.__version!==M.version){let J=M.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ft(N,M,y);return}}e.bindTexture(n.TEXTURE_2D,N.__webglTexture,n.TEXTURE0+y)}function q(M,y){let N=i.get(M);if(M.version>0&&N.__version!==M.version){ft(N,M,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,N.__webglTexture,n.TEXTURE0+y)}function K(M,y){let N=i.get(M);if(M.version>0&&N.__version!==M.version){ft(N,M,y);return}e.bindTexture(n.TEXTURE_3D,N.__webglTexture,n.TEXTURE0+y)}function $(M,y){let N=i.get(M);if(M.version>0&&N.__version!==M.version){wt(N,M,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+y)}let nt={[gr]:n.REPEAT,[Wn]:n.CLAMP_TO_EDGE,[Zc]:n.MIRRORED_REPEAT},at={[pn]:n.NEAREST,[ad]:n.NEAREST_MIPMAP_NEAREST,[lc]:n.NEAREST_MIPMAP_LINEAR,[Un]:n.LINEAR,[_0]:n.LINEAR_MIPMAP_NEAREST,[na]:n.LINEAR_MIPMAP_LINEAR},xt={[C0]:n.NEVER,[N0]:n.ALWAYS,[P0]:n.LESS,[tp]:n.LEQUAL,[L0]:n.EQUAL,[D0]:n.GEQUAL,[I0]:n.GREATER,[U0]:n.NOTEQUAL};function Z(M,y,N){if(N?(n.texParameteri(M,n.TEXTURE_WRAP_S,nt[y.wrapS]),n.texParameteri(M,n.TEXTURE_WRAP_T,nt[y.wrapT]),(M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY)&&n.texParameteri(M,n.TEXTURE_WRAP_R,nt[y.wrapR]),n.texParameteri(M,n.TEXTURE_MAG_FILTER,at[y.magFilter]),n.texParameteri(M,n.TEXTURE_MIN_FILTER,at[y.minFilter])):(n.texParameteri(M,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(M,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY)&&n.texParameteri(M,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(y.wrapS!==Wn||y.wrapT!==Wn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(M,n.TEXTURE_MAG_FILTER,T(y.magFilter)),n.texParameteri(M,n.TEXTURE_MIN_FILTER,T(y.minFilter)),y.minFilter!==pn&&y.minFilter!==Un&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(n.texParameteri(M,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(M,n.TEXTURE_COMPARE_FUNC,xt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let J=t.get("EXT_texture_filter_anisotropic");if(y.magFilter===pn||y.minFilter!==lc&&y.minFilter!==na||y.type===Ji&&t.has("OES_texture_float_linear")===!1||o===!1&&y.type===ia&&t.has("OES_texture_half_float_linear")===!1)return;(y.anisotropy>1||i.get(y).__currentAnisotropy)&&(n.texParameterf(M,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy)}}function ot(M,y){let N=!1;M.__webglInit===void 0&&(M.__webglInit=!0,y.addEventListener("dispose",R));let J=y.source,tt=d.get(J);tt===void 0&&(tt={},d.set(J,tt));let et=H(y);if(et!==M.__cacheKey){tt[et]===void 0&&(tt[et]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,N=!0),tt[et].usedTimes++;let vt=tt[M.__cacheKey];vt!==void 0&&(tt[M.__cacheKey].usedTimes--,vt.usedTimes===0&&E(y)),M.__cacheKey=et,M.__webglTexture=tt[et].texture}return N}function ft(M,y,N){let J=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(J=n.TEXTURE_3D);let tt=ot(M,y),et=y.source;e.bindTexture(J,M.__webglTexture,n.TEXTURE0+N);let vt=i.get(et);if(et.version!==vt.__version||tt===!0){e.activeTexture(n.TEXTURE0+N);let ct=xe.getPrimaries(xe.workingColorSpace),gt=y.colorSpace===Dn?null:xe.getPrimaries(y.colorSpace),bt=y.colorSpace===Dn||ct===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Bt=p(y)&&m(y.image)===!1,rt=x(y.image,Bt,!1,s.maxTextureSize);rt=Q(y,rt);let re=m(rt)||o,ne=r.convert(y.format,y.colorSpace),Ht=r.convert(y.type),Ct=S(y.internalFormat,ne,Ht,y.colorSpace,y.isVideoTexture);Z(J,y,re);let St,kt=y.mipmaps,ae=o&&y.isVideoTexture!==!0&&Ct!==Kf,me=vt.__version===void 0||tt===!0,Qt=A(y,rt,re);if(y.isDepthTexture)Ct=n.DEPTH_COMPONENT,o?y.type===Ji?Ct=n.DEPTH_COMPONENT32F:y.type===Zi?Ct=n.DEPTH_COMPONENT24:y.type===bs?Ct=n.DEPTH24_STENCIL8:Ct=n.DEPTH_COMPONENT16:y.type===Ji&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===Ss&&Ct===n.DEPTH_COMPONENT&&y.type!==Fh&&y.type!==Zi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=Zi,Ht=r.convert(y.type)),y.format===_r&&Ct===n.DEPTH_COMPONENT&&(Ct=n.DEPTH_STENCIL,y.type!==bs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=bs,Ht=r.convert(y.type))),me&&(ae?e.texStorage2D(n.TEXTURE_2D,1,Ct,rt.width,rt.height):e.texImage2D(n.TEXTURE_2D,0,Ct,rt.width,rt.height,0,ne,Ht,null));else if(y.isDataTexture)if(kt.length>0&&re){ae&&me&&e.texStorage2D(n.TEXTURE_2D,Qt,Ct,kt[0].width,kt[0].height);for(let dt=0,D=kt.length;dt<D;dt++)St=kt[dt],ae?e.texSubImage2D(n.TEXTURE_2D,dt,0,0,St.width,St.height,ne,Ht,St.data):e.texImage2D(n.TEXTURE_2D,dt,Ct,St.width,St.height,0,ne,Ht,St.data);y.generateMipmaps=!1}else ae?(me&&e.texStorage2D(n.TEXTURE_2D,Qt,Ct,rt.width,rt.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,rt.width,rt.height,ne,Ht,rt.data)):e.texImage2D(n.TEXTURE_2D,0,Ct,rt.width,rt.height,0,ne,Ht,rt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ae&&me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,Ct,kt[0].width,kt[0].height,rt.depth);for(let dt=0,D=kt.length;dt<D;dt++)St=kt[dt],y.format!==Xn?ne!==null?ae?e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,St.width,St.height,rt.depth,ne,St.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,dt,Ct,St.width,St.height,rt.depth,0,St.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?e.texSubImage3D(n.TEXTURE_2D_ARRAY,dt,0,0,0,St.width,St.height,rt.depth,ne,Ht,St.data):e.texImage3D(n.TEXTURE_2D_ARRAY,dt,Ct,St.width,St.height,rt.depth,0,ne,Ht,St.data)}else{ae&&me&&e.texStorage2D(n.TEXTURE_2D,Qt,Ct,kt[0].width,kt[0].height);for(let dt=0,D=kt.length;dt<D;dt++)St=kt[dt],y.format!==Xn?ne!==null?ae?e.compressedTexSubImage2D(n.TEXTURE_2D,dt,0,0,St.width,St.height,ne,St.data):e.compressedTexImage2D(n.TEXTURE_2D,dt,Ct,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?e.texSubImage2D(n.TEXTURE_2D,dt,0,0,St.width,St.height,ne,Ht,St.data):e.texImage2D(n.TEXTURE_2D,dt,Ct,St.width,St.height,0,ne,Ht,St.data)}else if(y.isDataArrayTexture)ae?(me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,Ct,rt.width,rt.height,rt.depth),e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,ne,Ht,rt.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ct,rt.width,rt.height,rt.depth,0,ne,Ht,rt.data);else if(y.isData3DTexture)ae?(me&&e.texStorage3D(n.TEXTURE_3D,Qt,Ct,rt.width,rt.height,rt.depth),e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,ne,Ht,rt.data)):e.texImage3D(n.TEXTURE_3D,0,Ct,rt.width,rt.height,rt.depth,0,ne,Ht,rt.data);else if(y.isFramebufferTexture){if(me)if(ae)e.texStorage2D(n.TEXTURE_2D,Qt,Ct,rt.width,rt.height);else{let dt=rt.width,D=rt.height;for(let _t=0;_t<Qt;_t++)e.texImage2D(n.TEXTURE_2D,_t,Ct,dt,D,0,ne,Ht,null),dt>>=1,D>>=1}}else if(kt.length>0&&re){ae&&me&&e.texStorage2D(n.TEXTURE_2D,Qt,Ct,kt[0].width,kt[0].height);for(let dt=0,D=kt.length;dt<D;dt++)St=kt[dt],ae?e.texSubImage2D(n.TEXTURE_2D,dt,0,0,ne,Ht,St):e.texImage2D(n.TEXTURE_2D,dt,Ct,ne,Ht,St);y.generateMipmaps=!1}else ae?(me&&e.texStorage2D(n.TEXTURE_2D,Qt,Ct,rt.width,rt.height),e.texSubImage2D(n.TEXTURE_2D,0,0,0,ne,Ht,rt)):e.texImage2D(n.TEXTURE_2D,0,Ct,ne,Ht,rt);v(y,re)&&_(J),vt.__version=et.version,y.onUpdate&&y.onUpdate(y)}M.__version=y.version}function wt(M,y,N){if(y.image.length!==6)return;let J=ot(M,y),tt=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,M.__webglTexture,n.TEXTURE0+N);let et=i.get(tt);if(tt.version!==et.__version||J===!0){e.activeTexture(n.TEXTURE0+N);let vt=xe.getPrimaries(xe.workingColorSpace),ct=y.colorSpace===Dn?null:xe.getPrimaries(y.colorSpace),gt=y.colorSpace===Dn||vt===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let bt=y.isCompressedTexture||y.image[0].isCompressedTexture,Bt=y.image[0]&&y.image[0].isDataTexture,rt=[];for(let dt=0;dt<6;dt++)!bt&&!Bt?rt[dt]=x(y.image[dt],!1,!0,s.maxCubemapSize):rt[dt]=Bt?y.image[dt].image:y.image[dt],rt[dt]=Q(y,rt[dt]);let re=rt[0],ne=m(re)||o,Ht=r.convert(y.format,y.colorSpace),Ct=r.convert(y.type),St=S(y.internalFormat,Ht,Ct,y.colorSpace),kt=o&&y.isVideoTexture!==!0,ae=et.__version===void 0||J===!0,me=A(y,re,ne);Z(n.TEXTURE_CUBE_MAP,y,ne);let Qt;if(bt){kt&&ae&&e.texStorage2D(n.TEXTURE_CUBE_MAP,me,St,re.width,re.height);for(let dt=0;dt<6;dt++){Qt=rt[dt].mipmaps;for(let D=0;D<Qt.length;D++){let _t=Qt[D];y.format!==Xn?Ht!==null?kt?e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,D,0,0,_t.width,_t.height,Ht,_t.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,D,St,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,D,0,0,_t.width,_t.height,Ht,Ct,_t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,D,St,_t.width,_t.height,0,Ht,Ct,_t.data)}}}else{Qt=y.mipmaps,kt&&ae&&(Qt.length>0&&me++,e.texStorage2D(n.TEXTURE_CUBE_MAP,me,St,rt[0].width,rt[0].height));for(let dt=0;dt<6;dt++)if(Bt){kt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,rt[dt].width,rt[dt].height,Ht,Ct,rt[dt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,St,rt[dt].width,rt[dt].height,0,Ht,Ct,rt[dt].data);for(let D=0;D<Qt.length;D++){let pt=Qt[D].image[dt].image;kt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,D+1,0,0,pt.width,pt.height,Ht,Ct,pt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,D+1,St,pt.width,pt.height,0,Ht,Ct,pt.data)}}else{kt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,Ht,Ct,rt[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,St,Ht,Ct,rt[dt]);for(let D=0;D<Qt.length;D++){let _t=Qt[D];kt?e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,D+1,0,0,Ht,Ct,_t.image[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,D+1,St,Ht,Ct,_t.image[dt])}}}v(y,ne)&&_(n.TEXTURE_CUBE_MAP),et.__version=tt.version,y.onUpdate&&y.onUpdate(y)}M.__version=y.version}function Mt(M,y,N,J,tt,et){let vt=r.convert(N.format,N.colorSpace),ct=r.convert(N.type),gt=S(N.internalFormat,vt,ct,N.colorSpace);if(!i.get(y).__hasExternalTextures){let Bt=Math.max(1,y.width>>et),rt=Math.max(1,y.height>>et);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,et,gt,Bt,rt,y.depth,0,vt,ct,null):e.texImage2D(tt,et,gt,Bt,rt,0,vt,ct,null)}e.bindFramebuffer(n.FRAMEBUFFER,M),F(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,tt,i.get(N).__webglTexture,0,C(y)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,tt,i.get(N).__webglTexture,et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(M,y,N){if(n.bindRenderbuffer(n.RENDERBUFFER,M),y.depthBuffer&&!y.stencilBuffer){let J=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(N||F(y)){let tt=y.depthTexture;tt&&tt.isDepthTexture&&(tt.type===Ji?J=n.DEPTH_COMPONENT32F:tt.type===Zi&&(J=n.DEPTH_COMPONENT24));let et=C(y);F(y)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et,J,y.width,y.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,et,J,y.width,y.height)}else n.renderbufferStorage(n.RENDERBUFFER,J,y.width,y.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,M)}else if(y.depthBuffer&&y.stencilBuffer){let J=C(y);N&&F(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,J,n.DEPTH24_STENCIL8,y.width,y.height):F(y)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,J,n.DEPTH24_STENCIL8,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,M)}else{let J=y.isWebGLMultipleRenderTargets===!0?y.texture:[y.texture];for(let tt=0;tt<J.length;tt++){let et=J[tt],vt=r.convert(et.format,et.colorSpace),ct=r.convert(et.type),gt=S(et.internalFormat,vt,ct,et.colorSpace),bt=C(y);N&&F(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,gt,y.width,y.height):F(y)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt,gt,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,gt,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Xt(M,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,M),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),X(y.depthTexture,0);let J=i.get(y.depthTexture).__webglTexture,tt=C(y);if(y.depthTexture.format===Ss)F(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(y.depthTexture.format===_r)F(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Tt(M){let y=i.get(M),N=M.isWebGLCubeRenderTarget===!0;if(M.depthTexture&&!y.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");Xt(y.__webglFramebuffer,M)}else if(N){y.__webglDepthbuffer=[];for(let J=0;J<6;J++)e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[J]),y.__webglDepthbuffer[J]=n.createRenderbuffer(),zt(y.__webglDepthbuffer[J],M,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=n.createRenderbuffer(),zt(y.__webglDepthbuffer,M,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function qt(M,y,N){let J=i.get(M);y!==void 0&&Mt(J.__webglFramebuffer,M,M.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),N!==void 0&&Tt(M)}function I(M){let y=M.texture,N=i.get(M),J=i.get(y);M.addEventListener("dispose",O),M.isWebGLMultipleRenderTargets!==!0&&(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=y.version,a.memory.textures++);let tt=M.isWebGLCubeRenderTarget===!0,et=M.isWebGLMultipleRenderTargets===!0,vt=m(M)||o;if(tt){N.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(o&&y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer[ct]=[];for(let gt=0;gt<y.mipmaps.length;gt++)N.__webglFramebuffer[ct][gt]=n.createFramebuffer()}else N.__webglFramebuffer[ct]=n.createFramebuffer()}else{if(o&&y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer=[];for(let ct=0;ct<y.mipmaps.length;ct++)N.__webglFramebuffer[ct]=n.createFramebuffer()}else N.__webglFramebuffer=n.createFramebuffer();if(et)if(s.drawBuffers){let ct=M.texture;for(let gt=0,bt=ct.length;gt<bt;gt++){let Bt=i.get(ct[gt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&M.samples>0&&F(M)===!1){let ct=et?y:[y];N.__webglMultisampledFramebuffer=n.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let gt=0;gt<ct.length;gt++){let bt=ct[gt];N.__webglColorRenderbuffer[gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,N.__webglColorRenderbuffer[gt]);let Bt=r.convert(bt.format,bt.colorSpace),rt=r.convert(bt.type),re=S(bt.internalFormat,Bt,rt,bt.colorSpace,M.isXRRenderTarget===!0),ne=C(M);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,re,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,N.__webglColorRenderbuffer[gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),M.depthBuffer&&(N.__webglDepthRenderbuffer=n.createRenderbuffer(),zt(N.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(tt){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Z(n.TEXTURE_CUBE_MAP,y,vt);for(let ct=0;ct<6;ct++)if(o&&y.mipmaps&&y.mipmaps.length>0)for(let gt=0;gt<y.mipmaps.length;gt++)Mt(N.__webglFramebuffer[ct][gt],M,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,gt);else Mt(N.__webglFramebuffer[ct],M,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);v(y,vt)&&_(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(et){let ct=M.texture;for(let gt=0,bt=ct.length;gt<bt;gt++){let Bt=ct[gt],rt=i.get(Bt);e.bindTexture(n.TEXTURE_2D,rt.__webglTexture),Z(n.TEXTURE_2D,Bt,vt),Mt(N.__webglFramebuffer,M,Bt,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,0),v(Bt,vt)&&_(n.TEXTURE_2D)}e.unbindTexture()}else{let ct=n.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(o?ct=M.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ct,J.__webglTexture),Z(ct,y,vt),o&&y.mipmaps&&y.mipmaps.length>0)for(let gt=0;gt<y.mipmaps.length;gt++)Mt(N.__webglFramebuffer[gt],M,y,n.COLOR_ATTACHMENT0,ct,gt);else Mt(N.__webglFramebuffer,M,y,n.COLOR_ATTACHMENT0,ct,0);v(y,vt)&&_(ct),e.unbindTexture()}M.depthBuffer&&Tt(M)}function ut(M){let y=m(M)||o,N=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let J=0,tt=N.length;J<tt;J++){let et=N[J];if(v(et,y)){let vt=M.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ct=i.get(et).__webglTexture;e.bindTexture(vt,ct),_(vt),e.unbindTexture()}}}function j(M){if(o&&M.samples>0&&F(M)===!1){let y=M.isWebGLMultipleRenderTargets?M.texture:[M.texture],N=M.width,J=M.height,tt=n.COLOR_BUFFER_BIT,et=[],vt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ct=i.get(M),gt=M.isWebGLMultipleRenderTargets===!0;if(gt)for(let bt=0;bt<y.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let bt=0;bt<y.length;bt++){et.push(n.COLOR_ATTACHMENT0+bt),M.depthBuffer&&et.push(vt);let Bt=ct.__ignoreDepthValues!==void 0?ct.__ignoreDepthValues:!1;if(Bt===!1&&(M.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),M.stencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),gt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ct.__webglColorRenderbuffer[bt]),Bt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[vt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[vt])),gt){let rt=i.get(y[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,rt,0)}n.blitFramebuffer(0,0,N,J,0,0,N,J,tt,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,et)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),gt)for(let bt=0;bt<y.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,ct.__webglColorRenderbuffer[bt]);let Bt=i.get(y[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,Bt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}}function C(M){return Math.min(s.maxSamples,M.samples)}function F(M){let y=i.get(M);return o&&M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function st(M){let y=a.render.frame;h.get(M)!==y&&(h.set(M,y),M.update())}function Q(M,y){let N=M.colorSpace,J=M.format,tt=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||M.format===$c||N!==wi&&N!==Dn&&(xe.getTransfer(N)===Re?o===!1?t.has("EXT_sRGB")===!0&&J===Xn?(M.format=$c,M.minFilter=Un,M.generateMipmaps=!1):y=Io.sRGBToLinear(y):(J!==Xn||tt!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),y}this.allocateTextureUnit=U,this.resetTextureUnits=it,this.setTexture2D=X,this.setTexture2DArray=q,this.setTexture3D=K,this.setTextureCube=$,this.rebindTextures=qt,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=F}function By(n,t,e){let i=e.isWebGL2;function s(r,a=Dn){let o,l=xe.getTransfer(a);if(r===ji)return n.UNSIGNED_BYTE;if(r===qf)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Yf)return n.UNSIGNED_SHORT_5_5_5_1;if(r===x0)return n.BYTE;if(r===v0)return n.SHORT;if(r===Fh)return n.UNSIGNED_SHORT;if(r===Xf)return n.INT;if(r===Zi)return n.UNSIGNED_INT;if(r===Ji)return n.FLOAT;if(r===ia)return i?n.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===y0)return n.ALPHA;if(r===Xn)return n.RGBA;if(r===M0)return n.LUMINANCE;if(r===b0)return n.LUMINANCE_ALPHA;if(r===Ss)return n.DEPTH_COMPONENT;if(r===_r)return n.DEPTH_STENCIL;if(r===$c)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===S0)return n.RED;if(r===Zf)return n.RED_INTEGER;if(r===E0)return n.RG;if(r===Jf)return n.RG_INTEGER;if(r===$f)return n.RGBA_INTEGER;if(r===cc||r===hc||r===uc||r===dc)if(l===Re)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===cc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===hc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===uc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===dc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===cc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===hc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===uc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===dc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===od||r===ld||r===cd||r===hd)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===od)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ld)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===cd)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===hd)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Kf)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===ud||r===dd)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===ud)return l===Re?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===dd)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===fd||r===pd||r===md||r===gd||r===_d||r===xd||r===vd||r===yd||r===Md||r===bd||r===Sd||r===Ed||r===Td||r===wd)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===fd)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===pd)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===md)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===gd)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===_d)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===xd)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===vd)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===yd)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Md)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===bd)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Sd)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ed)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Td)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===wd)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===fc||r===Ad||r===Rd)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===fc)return l===Re?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ad)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Rd)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===T0||r===Cd||r===Pd||r===Ld)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===fc)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Cd)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Pd)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ld)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===bs?i?n.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var hh=class extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ce=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},zy={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(zy)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ce;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},uh=class extends ri{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=e.getContextAttributes(),m=null,p=null,v=[],_=[],S=new lt,A=null,T=new rn;T.layers.enable(1),T.viewport=new Ie;let R=new rn;R.layers.enable(2),R.viewport=new Ie;let O=[T,R],b=new hh;b.layers.enable(1),b.layers.enable(2);let E=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ot=v[Z];return ot===void 0&&(ot=new jr,v[Z]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Z){let ot=v[Z];return ot===void 0&&(ot=new jr,v[Z]=ot),ot.getGripSpace()},this.getHand=function(Z){let ot=v[Z];return ot===void 0&&(ot=new jr,v[Z]=ot),ot.getHandSpace()};function Y(Z){let ot=_.indexOf(Z.inputSource);if(ot===-1)return;let ft=v[ot];ft!==void 0&&(ft.update(Z.inputSource,Z.frame,c||a),ft.dispatchEvent({type:Z.type,data:Z.inputSource}))}function it(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",it),s.removeEventListener("inputsourceschange",U);for(let Z=0;Z<v.length;Z++){let ot=_[Z];ot!==null&&(_[Z]=null,v[Z].disconnect(ot))}E=null,B=null,t.setRenderTarget(m),f=null,d=null,u=null,s=null,p=null,xt.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",it),s.addEventListener("inputsourceschange",U),x.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let ot={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new Ai(f.framebufferWidth,f.framebufferHeight,{format:Xn,type:ji,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let ot=null,ft=null,wt=null;x.depth&&(wt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=x.stencil?_r:Ss,ft=x.stencil?bs:Zi);let Mt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Mt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),p=new Ai(d.textureWidth,d.textureHeight,{format:Xn,type:ji,depthTexture:new Ho(d.textureWidth,d.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let zt=t.properties.get(p);zt.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),xt.setContext(s),xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(Z){for(let ot=0;ot<Z.removed.length;ot++){let ft=Z.removed[ot],wt=_.indexOf(ft);wt>=0&&(_[wt]=null,v[wt].disconnect(ft))}for(let ot=0;ot<Z.added.length;ot++){let ft=Z.added[ot],wt=_.indexOf(ft);if(wt===-1){for(let zt=0;zt<v.length;zt++)if(zt>=_.length){_.push(ft),wt=zt;break}else if(_[zt]===null){_[zt]=ft,wt=zt;break}if(wt===-1)break}let Mt=v[wt];Mt&&Mt.connect(ft)}}let H=new P,X=new P;function q(Z,ot,ft){H.setFromMatrixPosition(ot.matrixWorld),X.setFromMatrixPosition(ft.matrixWorld);let wt=H.distanceTo(X),Mt=ot.projectionMatrix.elements,zt=ft.projectionMatrix.elements,Xt=Mt[14]/(Mt[10]-1),Tt=Mt[14]/(Mt[10]+1),qt=(Mt[9]+1)/Mt[5],I=(Mt[9]-1)/Mt[5],ut=(Mt[8]-1)/Mt[0],j=(zt[8]+1)/zt[0],C=Xt*ut,F=Xt*j,st=wt/(-ut+j),Q=st*-ut;ot.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Q),Z.translateZ(st),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert();let M=Xt+st,y=Tt+st,N=C-Q,J=F+(wt-Q),tt=qt*Tt/y*M,et=I*Tt/y*M;Z.projectionMatrix.makePerspective(N,J,tt,et,M,y),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}function K(Z,ot){ot===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ot.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;b.near=R.near=T.near=Z.near,b.far=R.far=T.far=Z.far,(E!==b.near||B!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),E=b.near,B=b.far);let ot=Z.parent,ft=b.cameras;K(b,ot);for(let wt=0;wt<ft.length;wt++)K(ft[wt],ot);ft.length===2?q(b,T,R):b.projectionMatrix.copy(T.projectionMatrix),$(Z,b,ot)};function $(Z,ot,ft){ft===null?Z.matrix.copy(ot.matrixWorld):(Z.matrix.copy(ft.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ot.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ot.projectionMatrix),Z.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=sa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)};let nt=null;function at(Z,ot){if(h=ot.getViewerPose(c||a),g=ot,h!==null){let ft=h.views;f!==null&&(t.setRenderTargetFramebuffer(p,f.framebuffer),t.setRenderTarget(p));let wt=!1;ft.length!==b.cameras.length&&(b.cameras.length=0,wt=!0);for(let Mt=0;Mt<ft.length;Mt++){let zt=ft[Mt],Xt=null;if(f!==null)Xt=f.getViewport(zt);else{let qt=u.getViewSubImage(d,zt);Xt=qt.viewport,Mt===0&&(t.setRenderTargetTextures(p,qt.colorTexture,d.ignoreDepthValues?void 0:qt.depthStencilTexture),t.setRenderTarget(p))}let Tt=O[Mt];Tt===void 0&&(Tt=new rn,Tt.layers.enable(Mt),Tt.viewport=new Ie,O[Mt]=Tt),Tt.matrix.fromArray(zt.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(zt.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),Mt===0&&(b.matrix.copy(Tt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),wt===!0&&b.cameras.push(Tt)}}for(let ft=0;ft<v.length;ft++){let wt=_[ft],Mt=v[ft];wt!==null&&Mt!==void 0&&Mt.update(wt,ot,c||a)}nt&&nt(Z,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),g=null}let xt=new sp;xt.setAnimationLoop(at),this.setAnimationLoop=function(Z){nt=Z},this.dispose=function(){}}};function ky(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,ip(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,_,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===an&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===an&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p).envMap;if(v&&(m.envMap.value=v,m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let _=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*_,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Hy(n,t,e,i){let s={},r={},a=[],o=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(v,_){let S=_.program;i.uniformBlockBinding(v,S)}function c(v,_){let S=s[v.id];S===void 0&&(g(v),S=h(v),s[v.id]=S,v.addEventListener("dispose",m));let A=_.program;i.updateUBOMapping(v,A);let T=t.render.frame;r[v.id]!==T&&(d(v),r[v.id]=T)}function h(v){let _=u();v.__bindingPointIndex=_;let S=n.createBuffer(),A=v.__size,T=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,A,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,S),S}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=s[v.id],S=v.uniforms,A=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let T=0,R=S.length;T<R;T++){let O=Array.isArray(S[T])?S[T]:[S[T]];for(let b=0,E=O.length;b<E;b++){let B=O[b];if(f(B,T,b,A)===!0){let Y=B.__offset,it=Array.isArray(B.value)?B.value:[B.value],U=0;for(let H=0;H<it.length;H++){let X=it[H],q=x(X);typeof X=="number"||typeof X=="boolean"?(B.__data[0]=X,n.bufferSubData(n.UNIFORM_BUFFER,Y+U,B.__data)):X.isMatrix3?(B.__data[0]=X.elements[0],B.__data[1]=X.elements[1],B.__data[2]=X.elements[2],B.__data[3]=0,B.__data[4]=X.elements[3],B.__data[5]=X.elements[4],B.__data[6]=X.elements[5],B.__data[7]=0,B.__data[8]=X.elements[6],B.__data[9]=X.elements[7],B.__data[10]=X.elements[8],B.__data[11]=0):(X.toArray(B.__data,U),U+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Y,B.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,_,S,A){let T=v.value,R=_+"_"+S;if(A[R]===void 0)return typeof T=="number"||typeof T=="boolean"?A[R]=T:A[R]=T.clone(),!0;{let O=A[R];if(typeof T=="number"||typeof T=="boolean"){if(O!==T)return A[R]=T,!0}else if(O.equals(T)===!1)return O.copy(T),!0}return!1}function g(v){let _=v.uniforms,S=0,A=16;for(let R=0,O=_.length;R<O;R++){let b=Array.isArray(_[R])?_[R]:[_[R]];for(let E=0,B=b.length;E<B;E++){let Y=b[E],it=Array.isArray(Y.value)?Y.value:[Y.value];for(let U=0,H=it.length;U<H;U++){let X=it[U],q=x(X),K=S%A;K!==0&&A-K<q.boundary&&(S+=A-K),Y.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=S,S+=q.storage}}}let T=S%A;return T>0&&(S+=A-T),v.__size=S,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let S=a.indexOf(_.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var oa=class{constructor(t={}){let{canvas:e=$0(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=a;let f=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,p=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=De,this._useLegacyLights=!1,this.toneMapping=Ki,this.toneMappingExposure=1;let _=this,S=!1,A=0,T=0,R=null,O=-1,b=null,E=new Ie,B=new Ie,Y=null,it=new Ft(0),U=0,H=e.width,X=e.height,q=1,K=null,$=null,nt=new Ie(0,0,H,X),at=new Ie(0,0,H,X),xt=!1,Z=new aa,ot=!1,ft=!1,wt=null,Mt=new Ae,zt=new lt,Xt=new P,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function qt(){return R===null?q:1}let I=i;function ut(w,z){for(let V=0;V<w.length;V++){let G=w[V],W=e.getContext(G,z);if(W!==null)return W}return null}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",dt,!1),e.addEventListener("webglcontextrestored",D,!1),e.addEventListener("webglcontextcreationerror",_t,!1),I===null){let z=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&z.shift(),I=ut(z,w),I===null)throw ut(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&I instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),I.getShaderPrecisionFormat===void 0&&(I.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let j,C,F,st,Q,M,y,N,J,tt,et,vt,ct,gt,bt,Bt,rt,re,ne,Ht,Ct,St,kt,ae;function me(){j=new av(I),C=new tv(I,j,t),j.init(C),St=new By(I,j,C),F=new Oy(I,j,C),st=new cv(I),Q=new Ey,M=new Fy(I,j,F,Q,C,St,st),y=new nv(_),N=new rv(_),J=new _g(I,C),kt=new jx(I,j,J,C),tt=new ov(I,J,st,kt),et=new fv(I,tt,J,st),ne=new dv(I,C,M),Bt=new ev(Q),vt=new Sy(_,y,N,j,C,kt,Bt),ct=new ky(_,Q),gt=new wy,bt=new Iy(j,C),re=new Kx(_,y,N,F,et,d,l),rt=new Ny(_,et,C),ae=new Hy(I,st,C,F),Ht=new Qx(I,j,st,C),Ct=new lv(I,j,st,C),st.programs=vt.programs,_.capabilities=C,_.extensions=j,_.properties=Q,_.renderLists=gt,_.shadowMap=rt,_.state=F,_.info=st}me();let Qt=new uh(_,I);this.xr=Qt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let w=j.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=j.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(w){w!==void 0&&(q=w,this.setSize(H,X,!1))},this.getSize=function(w){return w.set(H,X)},this.setSize=function(w,z,V=!0){if(Qt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=w,X=z,e.width=Math.floor(w*q),e.height=Math.floor(z*q),V===!0&&(e.style.width=w+"px",e.style.height=z+"px"),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(H*q,X*q).floor()},this.setDrawingBufferSize=function(w,z,V){H=w,X=z,q=V,e.width=Math.floor(w*V),e.height=Math.floor(z*V),this.setViewport(0,0,w,z)},this.getCurrentViewport=function(w){return w.copy(E)},this.getViewport=function(w){return w.copy(nt)},this.setViewport=function(w,z,V,G){w.isVector4?nt.set(w.x,w.y,w.z,w.w):nt.set(w,z,V,G),F.viewport(E.copy(nt).multiplyScalar(q).floor())},this.getScissor=function(w){return w.copy(at)},this.setScissor=function(w,z,V,G){w.isVector4?at.set(w.x,w.y,w.z,w.w):at.set(w,z,V,G),F.scissor(B.copy(at).multiplyScalar(q).floor())},this.getScissorTest=function(){return xt},this.setScissorTest=function(w){F.setScissorTest(xt=w)},this.setOpaqueSort=function(w){K=w},this.setTransparentSort=function(w){$=w},this.getClearColor=function(w){return w.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor.apply(re,arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha.apply(re,arguments)},this.clear=function(w=!0,z=!0,V=!0){let G=0;if(w){let W=!1;if(R!==null){let yt=R.texture.format;W=yt===$f||yt===Jf||yt===Zf}if(W){let yt=R.texture.type,Rt=yt===ji||yt===Zi||yt===Fh||yt===bs||yt===qf||yt===Yf,Nt=re.getClearColor(),Vt=re.getClearAlpha(),$t=Nt.r,Zt=Nt.g,Jt=Nt.b;Rt?(f[0]=$t,f[1]=Zt,f[2]=Jt,f[3]=Vt,I.clearBufferuiv(I.COLOR,0,f)):(g[0]=$t,g[1]=Zt,g[2]=Jt,g[3]=Vt,I.clearBufferiv(I.COLOR,0,g))}else G|=I.COLOR_BUFFER_BIT}z&&(G|=I.DEPTH_BUFFER_BIT),V&&(G|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",dt,!1),e.removeEventListener("webglcontextrestored",D,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),gt.dispose(),bt.dispose(),Q.dispose(),y.dispose(),N.dispose(),et.dispose(),kt.dispose(),ae.dispose(),vt.dispose(),Qt.dispose(),Qt.removeEventListener("sessionstart",Fe),Qt.removeEventListener("sessionend",he),wt&&(wt.dispose(),wt=null),We.stop()};function dt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let w=st.autoReset,z=rt.enabled,V=rt.autoUpdate,G=rt.needsUpdate,W=rt.type;me(),st.autoReset=w,rt.enabled=z,rt.autoUpdate=V,rt.needsUpdate=G,rt.type=W}function _t(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function pt(w){let z=w.target;z.removeEventListener("dispose",pt),Dt(z)}function Dt(w){Lt(w),Q.remove(w)}function Lt(w){let z=Q.get(w).programs;z!==void 0&&(z.forEach(function(V){vt.releaseProgram(V)}),w.isShaderMaterial&&vt.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,V,G,W,yt){z===null&&(z=Tt);let Rt=W.isMesh&&W.matrixWorld.determinant()<0,Nt=za(w,z,V,G,W);F.setMaterial(G,Rt);let Vt=V.index,$t=1;if(G.wireframe===!0){if(Vt=tt.getWireframeAttribute(V),Vt===void 0)return;$t=2}let Zt=V.drawRange,Jt=V.attributes.position,Ue=Zt.start*$t,en=(Zt.start+Zt.count)*$t;yt!==null&&(Ue=Math.max(Ue,yt.start*$t),en=Math.min(en,(yt.start+yt.count)*$t)),Vt!==null?(Ue=Math.max(Ue,0),en=Math.min(en,Vt.count)):Jt!=null&&(Ue=Math.max(Ue,0),en=Math.min(en,Jt.count));let Be=en-Ue;if(Be<0||Be===1/0)return;kt.setup(W,G,Nt,V,Vt);let Pn,we=Ht;if(Vt!==null&&(Pn=J.get(Vt),we=Ct,we.setIndex(Pn)),W.isMesh)G.wireframe===!0?(F.setLineWidth(G.wireframeLinewidth*qt()),we.setMode(I.LINES)):we.setMode(I.TRIANGLES);else if(W.isLine){let Kt=G.linewidth;Kt===void 0&&(Kt=1),F.setLineWidth(Kt*qt()),W.isLineSegments?we.setMode(I.LINES):W.isLineLoop?we.setMode(I.LINE_LOOP):we.setMode(I.LINE_STRIP)}else W.isPoints?we.setMode(I.POINTS):W.isSprite&&we.setMode(I.TRIANGLES);if(W.isBatchedMesh)we.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)we.renderInstances(Ue,Be,W.count);else if(V.isInstancedBufferGeometry){let Kt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Or=Math.min(V.instanceCount,Kt);we.renderInstances(Ue,Be,Or)}else we.render(Ue,Be)};function ge(w,z,V){w.transparent===!0&&w.side===Xe&&w.forceSinglePass===!1?(w.side=an,w.needsUpdate=!0,ei(w,z,V),w.side=Qi,w.needsUpdate=!0,ei(w,z,V),w.side=Xe):ei(w,z,V)}this.compile=function(w,z,V=null){V===null&&(V=w),m=bt.get(V),m.init(),v.push(m),V.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),w!==V&&w.traverseVisible(function(W){W.isLight&&W.layers.test(z.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights(_._useLegacyLights);let G=new Set;return w.traverse(function(W){let yt=W.material;if(yt)if(Array.isArray(yt))for(let Rt=0;Rt<yt.length;Rt++){let Nt=yt[Rt];ge(Nt,V,W),G.add(Nt)}else ge(yt,V,W),G.add(yt)}),v.pop(),m=null,G},this.compileAsync=function(w,z,V=null){let G=this.compile(w,z,V);return new Promise(W=>{function yt(){if(G.forEach(function(Rt){Q.get(Rt).currentProgram.isReady()&&G.delete(Rt)}),G.size===0){W(w);return}setTimeout(yt,10)}j.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let fe=null;function ke(w){fe&&fe(w)}function Fe(){We.stop()}function he(){We.start()}let We=new sp;We.setAnimationLoop(ke),typeof self!="undefined"&&We.setContext(self),this.setAnimationLoop=function(w){fe=w,Qt.setAnimationLoop(w),w===null?We.stop():We.start()},Qt.addEventListener("sessionstart",Fe),Qt.addEventListener("sessionend",he),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Qt.enabled===!0&&Qt.isPresenting===!0&&(Qt.cameraAutoUpdate===!0&&Qt.updateCamera(z),z=Qt.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,z,R),m=bt.get(w,v.length),m.init(),v.push(m),Mt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Z.setFromProjectionMatrix(Mt),ft=this.localClippingEnabled,ot=Bt.init(this.clippingPlanes,ft),x=gt.get(w,p.length),x.init(),p.push(x),Ze(w,z,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(K,$),this.info.render.frame++,ot===!0&&Bt.beginShadows();let V=m.state.shadowsArray;if(rt.render(V,w,z),ot===!0&&Bt.endShadows(),this.info.autoReset===!0&&this.info.reset(),re.render(x,w),m.setupLights(_._useLegacyLights),z.isArrayCamera){let G=z.cameras;for(let W=0,yt=G.length;W<yt;W++){let Rt=G[W];Hi(x,w,Rt,Rt.viewport)}}else Hi(x,w,z);R!==null&&(M.updateMultisampleRenderTarget(R),M.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(_,w,z),kt.resetDefaultState(),O=-1,b=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function Ze(w,z,V,G){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Z.intersectsSprite(w)){G&&Xt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Mt);let Rt=et.update(w),Nt=w.material;Nt.visible&&x.push(w,Rt,Nt,V,Xt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Z.intersectsObject(w))){let Rt=et.update(w),Nt=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Xt.copy(w.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Xt.copy(Rt.boundingSphere.center)),Xt.applyMatrix4(w.matrixWorld).applyMatrix4(Mt)),Array.isArray(Nt)){let Vt=Rt.groups;for(let $t=0,Zt=Vt.length;$t<Zt;$t++){let Jt=Vt[$t],Ue=Nt[Jt.materialIndex];Ue&&Ue.visible&&x.push(w,Rt,Ue,V,Xt.z,Jt)}}else Nt.visible&&x.push(w,Rt,Nt,V,Xt.z,null)}}let yt=w.children;for(let Rt=0,Nt=yt.length;Rt<Nt;Rt++)Ze(yt[Rt],z,V,G)}function Hi(w,z,V,G){let W=w.opaque,yt=w.transmissive,Rt=w.transparent;m.setupLightsView(V),ot===!0&&Bt.setGlobalState(_.clippingPlanes,V),yt.length>0&&rc(W,yt,z,V),G&&F.viewport(E.copy(G)),W.length>0&&_i(W,z,V),yt.length>0&&_i(yt,z,V),Rt.length>0&&_i(Rt,z,V),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function rc(w,z,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;let yt=C.isWebGL2;wt===null&&(wt=new Ai(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")?ia:ji,minFilter:na,samples:yt?4:0})),_.getDrawingBufferSize(zt),yt?wt.setSize(zt.x,zt.y):wt.setSize(Po(zt.x),Po(zt.y));let Rt=_.getRenderTarget();_.setRenderTarget(wt),_.getClearColor(it),U=_.getClearAlpha(),U<1&&_.setClearColor(16777215,.5),_.clear();let Nt=_.toneMapping;_.toneMapping=Ki,_i(w,V,G),M.updateMultisampleRenderTarget(wt),M.updateRenderTargetMipmap(wt);let Vt=!1;for(let $t=0,Zt=z.length;$t<Zt;$t++){let Jt=z[$t],Ue=Jt.object,en=Jt.geometry,Be=Jt.material,Pn=Jt.group;if(Be.side===Xe&&Ue.layers.test(G.layers)){let we=Be.side;Be.side=an,Be.needsUpdate=!0,Vi(Ue,V,G,en,Be,Pn),Be.side=we,Be.needsUpdate=!0,Vt=!0}}Vt===!0&&(M.updateMultisampleRenderTarget(wt),M.updateRenderTargetMipmap(wt)),_.setRenderTarget(Rt),_.setClearColor(it,U),_.toneMapping=Nt}function _i(w,z,V){let G=z.isScene===!0?z.overrideMaterial:null;for(let W=0,yt=w.length;W<yt;W++){let Rt=w[W],Nt=Rt.object,Vt=Rt.geometry,$t=G===null?Rt.material:G,Zt=Rt.group;Nt.layers.test(V.layers)&&Vi(Nt,z,V,Vt,$t,Zt)}}function Vi(w,z,V,G,W,yt){w.onBeforeRender(_,z,V,G,W,yt),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(_,z,V,G,w,yt),W.transparent===!0&&W.side===Xe&&W.forceSinglePass===!1?(W.side=an,W.needsUpdate=!0,_.renderBufferDirect(V,z,G,W,w,yt),W.side=Qi,W.needsUpdate=!0,_.renderBufferDirect(V,z,G,W,w,yt),W.side=Xe):_.renderBufferDirect(V,z,G,W,w,yt),w.onAfterRender(_,z,V,G,W,yt)}function ei(w,z,V){z.isScene!==!0&&(z=Tt);let G=Q.get(w),W=m.state.lights,yt=m.state.shadowsArray,Rt=W.state.version,Nt=vt.getParameters(w,W.state,yt,z,V),Vt=vt.getProgramCacheKey(Nt),$t=G.programs;G.environment=w.isMeshStandardMaterial?z.environment:null,G.fog=z.fog,G.envMap=(w.isMeshStandardMaterial?N:y).get(w.envMap||G.environment),$t===void 0&&(w.addEventListener("dispose",pt),$t=new Map,G.programs=$t);let Zt=$t.get(Vt);if(Zt!==void 0){if(G.currentProgram===Zt&&G.lightsStateVersion===Rt)return zs(w,Nt),Zt}else Nt.uniforms=vt.getUniforms(w),w.onBuild(V,Nt,_),w.onBeforeCompile(Nt,_),Zt=vt.acquireProgram(Nt,Vt),$t.set(Vt,Zt),G.uniforms=Nt.uniforms;let Jt=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Jt.clippingPlanes=Bt.uniform),zs(w,Nt),G.needsLights=ks(w),G.lightsStateVersion=Rt,G.needsLights&&(Jt.ambientLightColor.value=W.state.ambient,Jt.lightProbe.value=W.state.probe,Jt.directionalLights.value=W.state.directional,Jt.directionalLightShadows.value=W.state.directionalShadow,Jt.spotLights.value=W.state.spot,Jt.spotLightShadows.value=W.state.spotShadow,Jt.rectAreaLights.value=W.state.rectArea,Jt.ltc_1.value=W.state.rectAreaLTC1,Jt.ltc_2.value=W.state.rectAreaLTC2,Jt.pointLights.value=W.state.point,Jt.pointLightShadows.value=W.state.pointShadow,Jt.hemisphereLights.value=W.state.hemi,Jt.directionalShadowMap.value=W.state.directionalShadowMap,Jt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Jt.spotShadowMap.value=W.state.spotShadowMap,Jt.spotLightMatrix.value=W.state.spotLightMatrix,Jt.spotLightMap.value=W.state.spotLightMap,Jt.pointShadowMap.value=W.state.pointShadowMap,Jt.pointShadowMatrix.value=W.state.pointShadowMatrix),G.currentProgram=Zt,G.uniformsList=null,Zt}function Ba(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=fr.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function zs(w,z){let V=Q.get(w);V.outputColorSpace=z.outputColorSpace,V.batching=z.batching,V.instancing=z.instancing,V.instancingColor=z.instancingColor,V.skinning=z.skinning,V.morphTargets=z.morphTargets,V.morphNormals=z.morphNormals,V.morphColors=z.morphColors,V.morphTargetsCount=z.morphTargetsCount,V.numClippingPlanes=z.numClippingPlanes,V.numIntersection=z.numClipIntersection,V.vertexAlphas=z.vertexAlphas,V.vertexTangents=z.vertexTangents,V.toneMapping=z.toneMapping}function za(w,z,V,G,W){z.isScene!==!0&&(z=Tt),M.resetTextureUnits();let yt=z.fog,Rt=G.isMeshStandardMaterial?z.environment:null,Nt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:wi,Vt=(G.isMeshStandardMaterial?N:y).get(G.envMap||Rt),$t=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Zt=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Jt=!!V.morphAttributes.position,Ue=!!V.morphAttributes.normal,en=!!V.morphAttributes.color,Be=Ki;G.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Be=_.toneMapping);let Pn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,we=Pn!==void 0?Pn.length:0,Kt=Q.get(G),Or=m.state.lights;if(ot===!0&&(ft===!0||w!==b)){let be=w===b&&G.id===O;Bt.setState(G,w,be)}let k=!1;G.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==Or.state.version||Kt.outputColorSpace!==Nt||W.isBatchedMesh&&Kt.batching===!1||!W.isBatchedMesh&&Kt.batching===!0||W.isInstancedMesh&&Kt.instancing===!1||!W.isInstancedMesh&&Kt.instancing===!0||W.isSkinnedMesh&&Kt.skinning===!1||!W.isSkinnedMesh&&Kt.skinning===!0||W.isInstancedMesh&&Kt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Kt.instancingColor===!1&&W.instanceColor!==null||Kt.envMap!==Vt||G.fog===!0&&Kt.fog!==yt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==Bt.numPlanes||Kt.numIntersection!==Bt.numIntersection)||Kt.vertexAlphas!==$t||Kt.vertexTangents!==Zt||Kt.morphTargets!==Jt||Kt.morphNormals!==Ue||Kt.morphColors!==en||Kt.toneMapping!==Be||C.isWebGL2===!0&&Kt.morphTargetsCount!==we)&&(k=!0):(k=!0,Kt.__version=G.version);let Pt=Kt.currentProgram;k===!0&&(Pt=ei(G,z,W));let de=!1,ie=!1,jt=!1,Ot=Pt.getUniforms(),pe=Kt.uniforms;if(F.useProgram(Pt.program)&&(de=!0,ie=!0,jt=!0),G.id!==O&&(O=G.id,ie=!0),de||b!==w){Ot.setValue(I,"projectionMatrix",w.projectionMatrix),Ot.setValue(I,"viewMatrix",w.matrixWorldInverse);let be=Ot.map.cameraPosition;be!==void 0&&be.setValue(I,Xt.setFromMatrixPosition(w.matrixWorld)),C.logarithmicDepthBuffer&&Ot.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Ot.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,ie=!0,jt=!0)}if(W.isSkinnedMesh){Ot.setOptional(I,W,"bindMatrix"),Ot.setOptional(I,W,"bindMatrixInverse");let be=W.skeleton;be&&(C.floatVertexTextures?(be.boneTexture===null&&be.computeBoneTexture(),Ot.setValue(I,"boneTexture",be.boneTexture,M)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}W.isBatchedMesh&&(Ot.setOptional(I,W,"batchingTexture"),Ot.setValue(I,"batchingTexture",W._matricesTexture,M));let oe=V.morphAttributes;if((oe.position!==void 0||oe.normal!==void 0||oe.color!==void 0&&C.isWebGL2===!0)&&ne.update(W,V,Pt),(ie||Kt.receiveShadow!==W.receiveShadow)&&(Kt.receiveShadow=W.receiveShadow,Ot.setValue(I,"receiveShadow",W.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(pe.envMap.value=Vt,pe.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),ie&&(Ot.setValue(I,"toneMappingExposure",_.toneMappingExposure),Kt.needsLights&&ka(pe,jt),yt&&G.fog===!0&&ct.refreshFogUniforms(pe,yt),ct.refreshMaterialUniforms(pe,G,q,X,wt),fr.upload(I,Ba(Kt),pe,M)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(fr.upload(I,Ba(Kt),pe,M),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Ot.setValue(I,"center",W.center),Ot.setValue(I,"modelViewMatrix",W.modelViewMatrix),Ot.setValue(I,"normalMatrix",W.normalMatrix),Ot.setValue(I,"modelMatrix",W.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let be=G.uniformsGroups;for(let Ln=0,xi=be.length;Ln<xi;Ln++)if(C.isWebGL2){let Mn=be[Ln];ae.update(Mn,Pt),ae.bind(Mn,Pt)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Pt}function ka(w,z){w.ambientLightColor.needsUpdate=z,w.lightProbe.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function ks(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,z,V){Q.get(w.texture).__webglTexture=z,Q.get(w.depthTexture).__webglTexture=V;let G=Q.get(w);G.__hasExternalTextures=!0,G.__hasExternalTextures&&(G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||j.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,z){let V=Q.get(w);V.__webglFramebuffer=z,V.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,V=0){R=w,A=z,T=V;let G=!0,W=null,yt=!1,Rt=!1;if(w){let Vt=Q.get(w);Vt.__useDefaultFramebuffer!==void 0?(F.bindFramebuffer(I.FRAMEBUFFER,null),G=!1):Vt.__webglFramebuffer===void 0?M.setupRenderTarget(w):Vt.__hasExternalTextures&&M.rebindTextures(w,Q.get(w.texture).__webglTexture,Q.get(w.depthTexture).__webglTexture);let $t=w.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Rt=!0);let Zt=Q.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Zt[z])?W=Zt[z][V]:W=Zt[z],yt=!0):C.isWebGL2&&w.samples>0&&M.useMultisampledRTT(w)===!1?W=Q.get(w).__webglMultisampledFramebuffer:Array.isArray(Zt)?W=Zt[V]:W=Zt,E.copy(w.viewport),B.copy(w.scissor),Y=w.scissorTest}else E.copy(nt).multiplyScalar(q).floor(),B.copy(at).multiplyScalar(q).floor(),Y=xt;if(F.bindFramebuffer(I.FRAMEBUFFER,W)&&C.drawBuffers&&G&&F.drawBuffers(w,W),F.viewport(E),F.scissor(B),F.setScissorTest(Y),yt){let Vt=Q.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+z,Vt.__webglTexture,V)}else if(Rt){let Vt=Q.get(w.texture),$t=z||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Vt.__webglTexture,V||0,$t)}O=-1},this.readRenderTargetPixels=function(w,z,V,G,W,yt,Rt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Q.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Rt!==void 0&&(Nt=Nt[Rt]),Nt){F.bindFramebuffer(I.FRAMEBUFFER,Nt);try{let Vt=w.texture,$t=Vt.format,Zt=Vt.type;if($t!==Xn&&St.convert($t)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Jt=Zt===ia&&(j.has("EXT_color_buffer_half_float")||C.isWebGL2&&j.has("EXT_color_buffer_float"));if(Zt!==ji&&St.convert(Zt)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Zt===Ji&&(C.isWebGL2||j.has("OES_texture_float")||j.has("WEBGL_color_buffer_float")))&&!Jt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-G&&V>=0&&V<=w.height-W&&I.readPixels(z,V,G,W,St.convert($t),St.convert(Zt),yt)}finally{let Vt=R!==null?Q.get(R).__webglFramebuffer:null;F.bindFramebuffer(I.FRAMEBUFFER,Vt)}}},this.copyFramebufferToTexture=function(w,z,V=0){let G=Math.pow(2,-V),W=Math.floor(z.image.width*G),yt=Math.floor(z.image.height*G);M.setTexture2D(z,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,w.x,w.y,W,yt),F.unbindTexture()},this.copyTextureToTexture=function(w,z,V,G=0){let W=z.image.width,yt=z.image.height,Rt=St.convert(V.format),Nt=St.convert(V.type);M.setTexture2D(V,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,V.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,V.unpackAlignment),z.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,G,w.x,w.y,W,yt,Rt,Nt,z.image.data):z.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,G,w.x,w.y,z.mipmaps[0].width,z.mipmaps[0].height,Rt,z.mipmaps[0].data):I.texSubImage2D(I.TEXTURE_2D,G,w.x,w.y,Rt,Nt,z.image),G===0&&V.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),F.unbindTexture()},this.copyTextureToTexture3D=function(w,z,V,G,W=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let yt=w.max.x-w.min.x+1,Rt=w.max.y-w.min.y+1,Nt=w.max.z-w.min.z+1,Vt=St.convert(G.format),$t=St.convert(G.type),Zt;if(G.isData3DTexture)M.setTexture3D(G,0),Zt=I.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)M.setTexture2DArray(G,0),Zt=I.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,G.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,G.unpackAlignment);let Jt=I.getParameter(I.UNPACK_ROW_LENGTH),Ue=I.getParameter(I.UNPACK_IMAGE_HEIGHT),en=I.getParameter(I.UNPACK_SKIP_PIXELS),Be=I.getParameter(I.UNPACK_SKIP_ROWS),Pn=I.getParameter(I.UNPACK_SKIP_IMAGES),we=V.isCompressedTexture?V.mipmaps[W]:V.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,we.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,we.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,w.min.x),I.pixelStorei(I.UNPACK_SKIP_ROWS,w.min.y),I.pixelStorei(I.UNPACK_SKIP_IMAGES,w.min.z),V.isDataTexture||V.isData3DTexture?I.texSubImage3D(Zt,W,z.x,z.y,z.z,yt,Rt,Nt,Vt,$t,we.data):V.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),I.compressedTexSubImage3D(Zt,W,z.x,z.y,z.z,yt,Rt,Nt,Vt,we.data)):I.texSubImage3D(Zt,W,z.x,z.y,z.z,yt,Rt,Nt,Vt,$t,we),I.pixelStorei(I.UNPACK_ROW_LENGTH,Jt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ue),I.pixelStorei(I.UNPACK_SKIP_PIXELS,en),I.pixelStorei(I.UNPACK_SKIP_ROWS,Be),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Pn),W===0&&G.generateMipmaps&&I.generateMipmap(Zt),F.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?M.setTextureCube(w,0):w.isData3DTexture?M.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?M.setTexture2DArray(w,0):M.setTexture2D(w,0),F.unbindTexture()},this.resetState=function(){A=0,T=0,R=null,F.reset(),kt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Bh?"display-p3":"srgb",e.unpackColorSpace=xe.workingColorSpace===ul?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===De?Es:jf}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Es?De:wi}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},dh=class extends oa{};dh.prototype.isWebGL1Renderer=!0;var Vo=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Go=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}},fh=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new P,Wo=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}setX(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=_e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ii(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ii(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ii(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ii(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),s=_e(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=_e(e,this.array),i=_e(i,this.array),s=_e(s,this.array),r=_e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},on=class extends ai{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ir,Gr=new P,sr=new P,rr=new P,ar=new lt,Wr=new lt,hp=new Ae,uo=new P,Xr=new P,fo=new P,bf=new lt,Fc=new lt,Sf=new lt,mn=class extends Ce{constructor(t=new on){if(super(),this.isSprite=!0,this.type="Sprite",ir===void 0){ir=new Pe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new fh(e,5);ir.setIndex([0,1,2,0,2,3]),ir.setAttribute("position",new Wo(i,3,0,!1)),ir.setAttribute("uv",new Wo(i,2,3,!1))}this.geometry=ir,this.material=t,this.center=new lt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sr.setFromMatrixScale(this.matrixWorld),hp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),rr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sr.multiplyScalar(-rr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;po(uo.set(-.5,-.5,0),rr,a,sr,s,r),po(Xr.set(.5,-.5,0),rr,a,sr,s,r),po(fo.set(.5,.5,0),rr,a,sr,s,r),bf.set(0,0),Fc.set(1,0),Sf.set(1,1);let o=t.ray.intersectTriangle(uo,Xr,fo,!1,Gr);if(o===null&&(po(Xr.set(-.5,.5,0),rr,a,sr,s,r),Fc.set(0,1),o=t.ray.intersectTriangle(uo,fo,Xr,!1,Gr),o===null))return;let l=t.ray.origin.distanceTo(Gr);l<t.near||l>t.far||e.push({distance:l,point:Gr.clone(),uv:Ms.getInterpolation(Gr,uo,Xr,fo,bf,Fc,Sf,new lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function po(n,t,e,i,s,r){ar.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Wr.x=r*ar.x-s*ar.y,Wr.y=s*ar.x+r*ar.y):Wr.copy(ar),n.copy(t),n.x+=Wr.x,n.y+=Wr.y,n.applyMatrix4(hp)}var Xo=class extends Ke{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},or=new Ae,Ef=new Ae,mo=[],Tf=new Ri,Vy=new Ae,qr=new Gt,Yr=new Ci,ln=class extends Gt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xo(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Vy)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,or),Tf.copy(t.boundingBox).applyMatrix4(or),this.boundingBox.union(Tf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,or),Yr.copy(t.boundingSphere).applyMatrix4(or),this.boundingSphere.union(Yr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let i=this.matrixWorld,s=this.count;if(qr.geometry=this.geometry,qr.material=this.material,qr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yr.copy(this.boundingSphere),Yr.applyMatrix4(i),t.ray.intersectsSphere(Yr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),Ef.multiplyMatrices(i,or),qr.matrixWorld=Ef,qr.raycast(t,mo);for(let a=0,o=mo.length;a<o;a++){let l=mo[a];l.instanceId=r,l.object=this,e.push(l)}mo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Xo(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var la=class extends ai{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},wf=new P,Af=new P,Rf=new Ae,Bc=new xr,go=new Ci,ph=class extends Ce{constructor(t=new Pe,e=new la){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)wf.fromBufferAttribute(e,s-1),Af.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=wf.distanceTo(Af);t.setAttribute("lineDistance",new ee(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),go.copy(i.boundingSphere),go.applyMatrix4(s),go.radius+=r,t.ray.intersectsSphere(go)===!1)return;Rf.copy(s).invert(),Bc.copy(t.ray).applyMatrix4(Rf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new P,h=new P,u=new P,d=new P,f=this.isLineSegments?2:1,g=i.index,m=i.attributes.position;if(g!==null){let p=Math.max(0,a.start),v=Math.min(g.count,a.start+a.count);for(let _=p,S=v-1;_<S;_+=f){let A=g.getX(_),T=g.getX(_+1);if(c.fromBufferAttribute(m,A),h.fromBufferAttribute(m,T),Bc.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let O=t.ray.origin.distanceTo(d);O<t.near||O>t.far||e.push({distance:O,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,a.start),v=Math.min(m.count,a.start+a.count);for(let _=p,S=v-1;_<S;_+=f){if(c.fromBufferAttribute(m,_),h.fromBufferAttribute(m,_+1),Bc.distanceSqToSegment(c,h,d,u)>l)continue;d.applyMatrix4(this.matrixWorld);let T=t.ray.origin.distanceTo(d);T<t.near||T>t.far||e.push({distance:T,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Cf=new P,Pf=new P,qo=class extends ph{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Cf.fromBufferAttribute(e,s),Pf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Cf.distanceTo(Pf);t.setAttribute("lineDistance",new ee(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ns=class extends ai{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lf=new Ae,mh=new xr,_o=new Ci,xo=new P,Ts=class extends Ce{constructor(t=new Pe,e=new ns){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_o.copy(i.boundingSphere),_o.applyMatrix4(s),_o.radius+=r,t.ray.intersectsSphere(_o)===!1)return;Lf.copy(s).invert(),mh.copy(t.ray).applyMatrix4(Lf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);xo.fromBufferAttribute(u,m),If(xo,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,x=f;g<x;g++)xo.fromBufferAttribute(u,g),If(xo,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function If(n,t,e,i,s,r,a){let o=mh.distanceSqToPoint(n);if(o<e){let l=new P;mh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}var is=class extends Nn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new lt:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new P,s=[],r=[],a=[],o=new P,l=new Ae;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos($e(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos($e(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ca=class extends Fn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e){let i=e||new lt,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},gh=class extends ca{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hh(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var vo=new P,zc=new Hh,kc=new Hh,Hc=new Hh,ha=class extends Fn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new P){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(vo.subVectors(s[0],s[1]).add(s[0]),c=vo);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(vo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),zc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),kc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),Hc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(zc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),kc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Hc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(zc.calc(l),kc.calc(l),Hc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Uf(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Gy(n,t){let e=1-n;return e*e*t}function Wy(n,t){return 2*(1-n)*n*t}function Xy(n,t){return n*n*t}function Qr(n,t,e,i){return Gy(n,t)+Wy(n,e)+Xy(n,i)}function qy(n,t){let e=1-n;return e*e*e*t}function Yy(n,t){let e=1-n;return 3*e*e*n*t}function Zy(n,t){return 3*(1-n)*n*n*t}function Jy(n,t){return n*n*n*t}function ta(n,t,e,i,s){return qy(n,t)+Yy(n,e)+Zy(n,i)+Jy(n,s)}var Yo=class extends Fn{constructor(t=new lt,e=new lt,i=new lt,s=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new lt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ta(t,s.x,r.x,a.x,o.x),ta(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_h=class extends Fn{constructor(t=new P,e=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ta(t,s.x,r.x,a.x,o.x),ta(t,s.y,r.y,a.y,o.y),ta(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zo=class extends Fn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xh=class extends Fn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jo=class extends Fn{constructor(t=new lt,e=new lt,i=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new lt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Qr(t,s.x,r.x,a.x),Qr(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$o=class extends Fn{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Qr(t,s.x,r.x,a.x),Qr(t,s.y,r.y,a.y),Qr(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Uf(o,l.x,c.x,h.x,u.x),Uf(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new lt().fromArray(s))}return this}},jo=Object.freeze({__proto__:null,ArcCurve:gh,CatmullRomCurve3:ha,CubicBezierCurve:Yo,CubicBezierCurve3:_h,EllipseCurve:ca,LineCurve:Zo,LineCurve3:xh,QuadraticBezierCurve:Jo,QuadraticBezierCurve3:$o,SplineCurve:Ko}),vh=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jo[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new jo[s.type]().fromJSON(s))}return this}},Qo=class extends vh{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Zo(this.currentPoint.clone(),new lt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Jo(this.currentPoint.clone(),new lt(t,e),new lt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Yo(this.currentPoint.clone(),new lt(t,e),new lt(i,s),new lt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ko(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new ca(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},tl=class n extends Pe{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=$e(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new P,d=new lt,f=new P,g=new P,x=new P,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let v=0;v<=e;v++){let _=i+v*h*s,S=Math.sin(_),A=Math.cos(_);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*S,u.y=t[T].y,u.z=t[T].x*A,a.push(u.x,u.y,u.z),d.x=v/e,d.y=T/(t.length-1),o.push(d.x,d.y);let R=l[3*T+0]*S,O=l[3*T+1],b=l[3*T+0]*A;c.push(R,O,b)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){let S=_+v*t.length,A=S,T=S+t.length,R=S+t.length+1,O=S+1;r.push(A,T,O),r.push(R,O,T)}this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("uv",new ee(o,2)),this.setAttribute("normal",new ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var ws=class n extends Pe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new P,h=new lt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Tn=class n extends Pe{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,x=[],m=i/2,p=0;v(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(f,2));function v(){let S=new P,A=new P,T=0,R=(e-t)/i;for(let O=0;O<=r;O++){let b=[],E=O/r,B=E*(e-t)+t;for(let Y=0;Y<=s;Y++){let it=Y/s,U=it*l+o,H=Math.sin(U),X=Math.cos(U);A.x=B*H,A.y=-E*i+m,A.z=B*X,u.push(A.x,A.y,A.z),S.set(H,R,X).normalize(),d.push(S.x,S.y,S.z),f.push(it,1-E),b.push(g++)}x.push(b)}for(let O=0;O<s;O++)for(let b=0;b<r;b++){let E=x[b][O],B=x[b+1][O],Y=x[b+1][O+1],it=x[b][O+1];h.push(E,B,it),h.push(B,Y,it),T+=6}c.addGroup(p,T,0),p+=T}function _(S){let A=g,T=new lt,R=new P,O=0,b=S===!0?t:e,E=S===!0?1:-1;for(let Y=1;Y<=s;Y++)u.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),g++;let B=g;for(let Y=0;Y<=s;Y++){let U=Y/s*l+o,H=Math.cos(U),X=Math.sin(U);R.x=b*X,R.y=m*E,R.z=b*H,u.push(R.x,R.y,R.z),d.push(0,E,0),T.x=H*.5+.5,T.y=X*.5*E+.5,f.push(T.x,T.y),g++}for(let Y=0;Y<s;Y++){let it=A+Y,U=B+Y;S===!0?h.push(U,U+1,it):h.push(U+1,U,it),O+=3}c.addGroup(p,O,S===!0?1:2),p+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},oi=class n extends Tn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},el=class n extends Pe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new P,S=new P,A=new P;for(let T=0;T<e.length;T+=3)f(e[T+0],_),f(e[T+1],S),f(e[T+2],A),l(_,S,A,v)}function l(v,_,S,A){let T=A+1,R=[];for(let O=0;O<=T;O++){R[O]=[];let b=v.clone().lerp(S,O/T),E=_.clone().lerp(S,O/T),B=T-O;for(let Y=0;Y<=B;Y++)Y===0&&O===T?R[O][Y]=b:R[O][Y]=b.clone().lerp(E,Y/B)}for(let O=0;O<T;O++)for(let b=0;b<2*(T-O)-1;b++){let E=Math.floor(b/2);b%2===0?(d(R[O][E+1]),d(R[O+1][E]),d(R[O][E])):(d(R[O][E+1]),d(R[O+1][E+1]),d(R[O+1][E]))}}function c(v){let _=new P;for(let S=0;S<r.length;S+=3)_.x=r[S+0],_.y=r[S+1],_.z=r[S+2],_.normalize().multiplyScalar(v),r[S+0]=_.x,r[S+1]=_.y,r[S+2]=_.z}function h(){let v=new P;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let S=m(v)/2/Math.PI+.5,A=p(v)/Math.PI+.5;a.push(S,1-A)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){let _=a[v+0],S=a[v+2],A=a[v+4],T=Math.max(_,S,A),R=Math.min(_,S,A);T>.9&&R<.1&&(_<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),A<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,_){let S=v*3;_.x=t[S+0],_.y=t[S+1],_.z=t[S+2]}function g(){let v=new P,_=new P,S=new P,A=new P,T=new lt,R=new lt,O=new lt;for(let b=0,E=0;b<r.length;b+=9,E+=6){v.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),S.set(r[b+6],r[b+7],r[b+8]),T.set(a[E+0],a[E+1]),R.set(a[E+2],a[E+3]),O.set(a[E+4],a[E+5]),A.copy(v).add(_).add(S).divideScalar(3);let B=m(A);x(T,E+0,v,B),x(R,E+2,_,B),x(O,E+4,S,B)}}function x(v,_,S,A){A<0&&v.x===1&&(a[_]=v.x-1),S.x===0&&S.z===0&&(a[_]=A/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}},nl=class n extends el{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ua=class extends Qo{constructor(t){super(t),this.uuid=si(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Qo().fromJSON(s))}return this}},$y={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=up(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(i&&(r=e1(n,t,r,e)),n.length>80*e){o=c=n[0],l=h=n[1];for(let g=e;g<s;g+=e)u=n[g],d=n[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return da(r,a,e,o,l,f,0),a}};function up(n,t,e,i,s){let r,a;if(s===d1(n,t,e,i)>0)for(r=t;r<e;r+=i)a=Df(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=Df(r,n[r],n[r+1],a);return a&&fl(a,a.next)&&(pa(a),a=a.next),a}function As(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(fl(e,e.next)||Ne(e.prev,e,e.next)===0)){if(pa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function da(n,t,e,i,s,r,a){if(!n)return;!a&&r&&a1(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?jy(n,i,s,r):Ky(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),pa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Qy(As(n),t,e),da(n,t,e,i,s,r,2)):a===2&&t1(n,t,e,i,s,r):da(As(n),t,e,i,s,r,1);break}}}function Ky(n){let t=n.prev,e=n,i=n.next;if(Ne(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&hr(s,o,r,l,a,c,g.x,g.y)&&Ne(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function jy(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ne(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=yh(f,g,t,e,i),v=yh(x,m,t,e,i),_=n.prevZ,S=n.nextZ;for(;_&&_.z>=p&&S&&S.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&hr(o,h,l,u,c,d,_.x,_.y)&&Ne(_.prev,_,_.next)>=0||(_=_.prevZ,S.x>=f&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&hr(o,h,l,u,c,d,S.x,S.y)&&Ne(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;_&&_.z>=p;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&hr(o,h,l,u,c,d,_.x,_.y)&&Ne(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;S&&S.z<=v;){if(S.x>=f&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&hr(o,h,l,u,c,d,S.x,S.y)&&Ne(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Qy(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!fl(s,r)&&dp(s,i,i.next,r)&&fa(s,r)&&fa(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),pa(i),pa(i.next),i=n=r),i=i.next}while(i!==n);return As(i)}function t1(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&c1(a,o)){let l=fp(a,o);a=As(a,a.next),l=As(l,l.next),da(a,t,e,i,s,r,0),da(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function e1(n,t,e,i){let s=[],r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=up(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(l1(c));for(s.sort(n1),r=0;r<s.length;r++)e=i1(s[r],e);return e}function n1(n,t){return n.x-t.x}function i1(n,t){let e=s1(n,t);if(!e)return t;let i=fp(e,n);return As(i,i.next),As(e,e.next)}function s1(n,t){let e=t,i=-1/0,s,r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&hr(a<c?r:i,a,l,c,a<c?i:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),fa(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&r1(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function r1(n,t){return Ne(n.prev,n,t.prev)<0&&Ne(t.next,n,n.next)<0}function a1(n,t,e,i){let s=n;do s.z===0&&(s.z=yh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,o1(s)}function o1(n){let t,e,i,s,r,a,o,l,c=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<c&&(o++,i=i.nextZ,!!i);t++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(a>1);return n}function yh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function l1(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function hr(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function c1(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!h1(n,t)&&(fa(n,t)&&fa(t,n)&&u1(n,t)&&(Ne(n.prev,n,t.prev)||Ne(n,t.prev,t))||fl(n,t)&&Ne(n.prev,n,n.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function fl(n,t){return n.x===t.x&&n.y===t.y}function dp(n,t,e,i){let s=Mo(Ne(n,t,e)),r=Mo(Ne(n,t,i)),a=Mo(Ne(e,i,n)),o=Mo(Ne(e,i,t));return!!(s!==r&&a!==o||s===0&&yo(n,e,t)||r===0&&yo(n,i,t)||a===0&&yo(e,n,i)||o===0&&yo(e,t,i))}function yo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Mo(n){return n>0?1:n<0?-1:0}function h1(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&dp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function fa(n,t){return Ne(n.prev,n,n.next)<0?Ne(n,t,n.next)>=0&&Ne(n,n.prev,t)>=0:Ne(n,t,n.prev)<0||Ne(n,n.next,t)<0}function u1(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function fp(n,t){let e=new Mh(n.i,n.x,n.y),i=new Mh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Df(n,t,e,i){let s=new Mh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function pa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Mh(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function d1(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var ea=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Nf(t),Of(i,t);let a=t.length;e.forEach(Nf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Of(i,e[l]);let o=$y.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Nf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Of(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var il=class n extends Pe{constructor(t=new ua([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:f1,_,S=!1,A,T,R,O;p&&(_=p.getSpacedPoints(h),S=!0,d=!1,A=p.computeFrenetFrames(h,!1),T=new P,R=new P,O=new P),d||(m=0,f=0,g=0,x=0);let b=o.extractPoints(c),E=b.shape,B=b.holes;if(!ea.isClockWise(E)){E=E.reverse();for(let I=0,ut=B.length;I<ut;I++){let j=B[I];ea.isClockWise(j)&&(B[I]=j.reverse())}}let it=ea.triangulateShape(E,B),U=E;for(let I=0,ut=B.length;I<ut;I++){let j=B[I];E=E.concat(j)}function H(I,ut,j){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(ut,j)}let X=E.length,q=it.length;function K(I,ut,j){let C,F,st,Q=I.x-ut.x,M=I.y-ut.y,y=j.x-I.x,N=j.y-I.y,J=Q*Q+M*M,tt=Q*N-M*y;if(Math.abs(tt)>Number.EPSILON){let et=Math.sqrt(J),vt=Math.sqrt(y*y+N*N),ct=ut.x-M/et,gt=ut.y+Q/et,bt=j.x-N/vt,Bt=j.y+y/vt,rt=((bt-ct)*N-(Bt-gt)*y)/(Q*N-M*y);C=ct+Q*rt-I.x,F=gt+M*rt-I.y;let re=C*C+F*F;if(re<=2)return new lt(C,F);st=Math.sqrt(re/2)}else{let et=!1;Q>Number.EPSILON?y>Number.EPSILON&&(et=!0):Q<-Number.EPSILON?y<-Number.EPSILON&&(et=!0):Math.sign(M)===Math.sign(N)&&(et=!0),et?(C=-M,F=Q,st=Math.sqrt(J)):(C=Q,F=M,st=Math.sqrt(J/2))}return new lt(C/st,F/st)}let $=[];for(let I=0,ut=U.length,j=ut-1,C=I+1;I<ut;I++,j++,C++)j===ut&&(j=0),C===ut&&(C=0),$[I]=K(U[I],U[j],U[C]);let nt=[],at,xt=$.concat();for(let I=0,ut=B.length;I<ut;I++){let j=B[I];at=[];for(let C=0,F=j.length,st=F-1,Q=C+1;C<F;C++,st++,Q++)st===F&&(st=0),Q===F&&(Q=0),at[C]=K(j[C],j[st],j[Q]);nt.push(at),xt=xt.concat(at)}for(let I=0;I<m;I++){let ut=I/m,j=f*Math.cos(ut*Math.PI/2),C=g*Math.sin(ut*Math.PI/2)+x;for(let F=0,st=U.length;F<st;F++){let Q=H(U[F],$[F],C);Mt(Q.x,Q.y,-j)}for(let F=0,st=B.length;F<st;F++){let Q=B[F];at=nt[F];for(let M=0,y=Q.length;M<y;M++){let N=H(Q[M],at[M],C);Mt(N.x,N.y,-j)}}}let Z=g+x;for(let I=0;I<X;I++){let ut=d?H(E[I],xt[I],Z):E[I];S?(R.copy(A.normals[0]).multiplyScalar(ut.x),T.copy(A.binormals[0]).multiplyScalar(ut.y),O.copy(_[0]).add(R).add(T),Mt(O.x,O.y,O.z)):Mt(ut.x,ut.y,0)}for(let I=1;I<=h;I++)for(let ut=0;ut<X;ut++){let j=d?H(E[ut],xt[ut],Z):E[ut];S?(R.copy(A.normals[I]).multiplyScalar(j.x),T.copy(A.binormals[I]).multiplyScalar(j.y),O.copy(_[I]).add(R).add(T),Mt(O.x,O.y,O.z)):Mt(j.x,j.y,u/h*I)}for(let I=m-1;I>=0;I--){let ut=I/m,j=f*Math.cos(ut*Math.PI/2),C=g*Math.sin(ut*Math.PI/2)+x;for(let F=0,st=U.length;F<st;F++){let Q=H(U[F],$[F],C);Mt(Q.x,Q.y,u+j)}for(let F=0,st=B.length;F<st;F++){let Q=B[F];at=nt[F];for(let M=0,y=Q.length;M<y;M++){let N=H(Q[M],at[M],C);S?Mt(N.x,N.y+_[h-1].y,_[h-1].x+j):Mt(N.x,N.y,u+j)}}}ot(),ft();function ot(){let I=s.length/3;if(d){let ut=0,j=X*ut;for(let C=0;C<q;C++){let F=it[C];zt(F[2]+j,F[1]+j,F[0]+j)}ut=h+m*2,j=X*ut;for(let C=0;C<q;C++){let F=it[C];zt(F[0]+j,F[1]+j,F[2]+j)}}else{for(let ut=0;ut<q;ut++){let j=it[ut];zt(j[2],j[1],j[0])}for(let ut=0;ut<q;ut++){let j=it[ut];zt(j[0]+X*h,j[1]+X*h,j[2]+X*h)}}i.addGroup(I,s.length/3-I,0)}function ft(){let I=s.length/3,ut=0;wt(U,ut),ut+=U.length;for(let j=0,C=B.length;j<C;j++){let F=B[j];wt(F,ut),ut+=F.length}i.addGroup(I,s.length/3-I,1)}function wt(I,ut){let j=I.length;for(;--j>=0;){let C=j,F=j-1;F<0&&(F=I.length-1);for(let st=0,Q=h+m*2;st<Q;st++){let M=X*st,y=X*(st+1),N=ut+C+M,J=ut+F+M,tt=ut+F+y,et=ut+C+y;Xt(N,J,tt,et)}}}function Mt(I,ut,j){l.push(I),l.push(ut),l.push(j)}function zt(I,ut,j){Tt(I),Tt(ut),Tt(j);let C=s.length/3,F=v.generateTopUV(i,s,C-3,C-2,C-1);qt(F[0]),qt(F[1]),qt(F[2])}function Xt(I,ut,j,C){Tt(I),Tt(ut),Tt(C),Tt(ut),Tt(j),Tt(C);let F=s.length/3,st=v.generateSideWallUV(i,s,F-6,F-3,F-2,F-1);qt(st[0]),qt(st[1]),qt(st[3]),qt(st[1]),qt(st[2]),qt(st[3])}function Tt(I){s.push(l[I*3+0]),s.push(l[I*3+1]),s.push(l[I*3+2])}function qt(I){r.push(I.x),r.push(I.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return p1(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new jo[s.type]().fromJSON(s)),new n(i,t.options)}},f1={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new lt(r,a),new lt(o,l),new lt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new lt(a,1-l),new lt(c,1-u),new lt(d,1-g),new lt(x,1-p)]:[new lt(o,1-l),new lt(h,1-u),new lt(f,1-g),new lt(m,1-p)]}};function p1(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Li=class n extends el{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ma=class n extends Pe{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new P,g=new lt;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){let p=r+m/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){let m=x*(i+1);for(let p=0;p<i;p++){let v=p+m,_=v,S=v+i+1,A=v+i+2,T=v+1;o.push(_,S,T),o.push(S,A,T)}}this.setIndex(o),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var wn=class n extends Pe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,d=new P,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let v=[],_=p/i,S=0;p===0&&a===0?S=.5/e:p===i&&l===Math.PI&&(S=-.5/e);for(let A=0;A<=e;A++){let T=A/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(T+S,1-_),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let _=h[p][v+1],S=h[p][v],A=h[p+1][v],T=h[p+1][v+1];(p!==0||a>0)&&f.push(_,S,T),(p!==i-1||l<Math.PI)&&f.push(S,A,T)}this.setIndex(f),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var yr=class n extends Pe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new P,u=new P,d=new P;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,v=(s+1)*f+g;a.push(x,m,v),a.push(m,p,v)}this.setIndex(a),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var sl=class n extends Pe{constructor(t=new $o(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new lt,h=new P,u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(f,2));function x(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),v(),p()}function m(_){h=t.getPointAt(_/e,h);let S=a.normals[_],A=a.binormals[_];for(let T=0;T<=s;T++){let R=T/s*Math.PI*2,O=Math.sin(R),b=-Math.cos(R);l.x=b*S.x+O*A.x,l.y=b*S.y+O*A.y,l.z=b*S.z+O*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let _=1;_<=e;_++)for(let S=1;S<=s;S++){let A=(s+1)*(_-1)+(S-1),T=(s+1)*_+(S-1),R=(s+1)*_+S,O=(s+1)*(_-1)+S;g.push(A,T,O),g.push(T,R,O)}}function v(){for(let _=0;_<=e;_++)for(let S=0;S<=s;S++)c.x=_/e,c.y=S/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new jo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var cn=class extends ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qf,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function bo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function m1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Mr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bh=class extends Mr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Id,endingEnd:Id}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ud:r=t,o=2*e-i;break;case Dd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ud:a=t,l=2*i-e;break;case Dd:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,S=f*m-f*x;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+v*a[c+A]+_*a[l+A]+S*a[u+A];return r}},Sh=class extends Mr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Eh=class extends Mr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bo(e,this.TimeBufferType),this.values=bo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:bo(t.times,Array),values:bo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Eh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Eo:e=this.InterpolantFactoryMethodDiscrete;break;case To:e=this.InterpolantFactoryMethodLinear;break;case pc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Eo;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&m1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===pc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=To;var Rs=class extends Zn{};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Eo;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Th=class extends Zn{};Th.prototype.ValueTypeName="color";var wh=class extends Zn{};wh.prototype.ValueTypeName="number";var Ah=class extends Mr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ts.slerpFlat(r,0,a,c-o,a,c,l);return r}},ga=class extends Zn{InterpolantFactoryMethodLinear(t){return new Ah(this.times,this.values,this.getValueSize(),t)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.DefaultInterpolation=To;ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends Zn{};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Eo;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Rh=class extends Zn{};Rh.prototype.ValueTypeName="vector";var Ch=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},g1=new Ch,Ph=class{constructor(t){this.manager=t!==void 0?t:g1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ph.DEFAULT_MATERIAL_NAME="__DEFAULT";var _a=class extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},rl=class extends _a{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Vc=new Ae,Ff=new P,Bf=new P,al=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new aa,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Ff.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ff),Bf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bf),e.updateMatrixWorld(),Vc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Vc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var zf=new Ae,Zr=new P,Gc=new P,Lh=class extends al{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new Ie(2,1,1,1),new Ie(0,1,1,1),new Ie(3,1,1,1),new Ie(1,1,1,1),new Ie(3,0,1,1),new Ie(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Zr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Zr),Gc.copy(i.position),Gc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Gc),i.updateMatrixWorld(),s.makeTranslation(-Zr.x,-Zr.y,-Zr.z),zf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zf)}},br=class extends _a{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Lh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ih=class extends al{constructor(){super(new zo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ol=class extends _a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new Ih}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ll=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=kf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=kf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function kf(){return(typeof performance=="undefined"?Date:performance).now()}var Vh="\\[\\]\\.:\\/",_1=new RegExp("["+Vh+"]","g"),Gh="[^"+Vh+"]",x1="[^"+Vh.replace("\\.","")+"]",v1=/((?:WC+[\/:])*)/.source.replace("WC",Gh),y1=/(WCOD+)?/.source.replace("WCOD",x1),M1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),b1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),S1=new RegExp("^"+v1+y1+M1+b1+"$"),E1=["material","materials","bones","map"],Uh=class{constructor(t,e,i){let s=i||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Le=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_1,"")}static parseTrackName(t){let e=S1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);E1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Uh;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tb=new Float32Array(1);var cl=class{constructor(t,e,i=0,s=1/0){this.ray=new xr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ra,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}intersectObject(t,e=!0,i=[]){return Dh(t,this,i,e),i.sort(Hf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Dh(t[s],this,i,e);return i.sort(Hf),i}};function Hf(n,t){return n.distance-t.distance}function Dh(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)Dh(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Er=new es(0,0,0,"YXZ"),Tr=new P,w1={type:"change"},A1={type:"lock"},R1={type:"unlock"},pp=Math.PI/2,pl=class extends ri{constructor(t,e){super(),this.camera=t,this.domElement=e,this.isLocked=!1,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.pointerSpeed=1,this._onMouseMove=C1.bind(this),this._onPointerlockChange=P1.bind(this),this._onPointerlockError=L1.bind(this),this.connect()}connect(){this.domElement.ownerDocument.addEventListener("mousemove",this._onMouseMove),this.domElement.ownerDocument.addEventListener("pointerlockchange",this._onPointerlockChange),this.domElement.ownerDocument.addEventListener("pointerlockerror",this._onPointerlockError)}disconnect(){this.domElement.ownerDocument.removeEventListener("mousemove",this._onMouseMove),this.domElement.ownerDocument.removeEventListener("pointerlockchange",this._onPointerlockChange),this.domElement.ownerDocument.removeEventListener("pointerlockerror",this._onPointerlockError)}dispose(){this.disconnect()}getObject(){return this.camera}getDirection(t){return t.set(0,0,-1).applyQuaternion(this.camera.quaternion)}moveForward(t){let e=this.camera;Tr.setFromMatrixColumn(e.matrix,0),Tr.crossVectors(e.up,Tr),e.position.addScaledVector(Tr,t)}moveRight(t){let e=this.camera;Tr.setFromMatrixColumn(e.matrix,0),e.position.addScaledVector(Tr,t)}lock(){this.domElement.requestPointerLock()}unlock(){this.domElement.ownerDocument.exitPointerLock()}};function C1(n){if(this.isLocked===!1)return;let t=n.movementX||n.mozMovementX||n.webkitMovementX||0,e=n.movementY||n.mozMovementY||n.webkitMovementY||0,i=this.camera;Er.setFromQuaternion(i.quaternion),Er.y-=t*.002*this.pointerSpeed,Er.x-=e*.002*this.pointerSpeed,Er.x=Math.max(pp-this.maxPolarAngle,Math.min(pp-this.minPolarAngle,Er.x)),i.quaternion.setFromEuler(Er),this.dispatchEvent(w1)}function P1(){this.domElement.ownerDocument.pointerLockElement===this.domElement?(this.dispatchEvent(A1),this.isLocked=!0):(this.dispatchEvent(R1),this.isLocked=!1)}function L1(){console.error("THREE.PointerLockControls: Unable to use Pointer Lock API")}var L=(n,t)=>n+Math.random()*(t-n),Yt=Math.PI,Ut=new Go;Ut.fog=new Vo(14200956,.0075);var ze=new rn(70,innerWidth/innerHeight,.1,1400);ze.position.set(0,1.7,45);var Rn=new oa({antialias:!0});Rn.setSize(innerWidth,innerHeight);Rn.setPixelRatio(Math.min(devicePixelRatio,matchMedia("(pointer:coarse)").matches?1.5:2));Rn.shadowMap.enabled=!0;Rn.shadowMap.type=Nh;Rn.toneMapping=Oh;Rn.toneMappingExposure=1.05;document.body.appendChild(Rn.domElement);function xn(n,t,e,i=1,s=1,r=!0){let a=document.createElement("canvas");a.width=n,a.height=t,e(a.getContext("2d"),n,t);let o=new is(a);return o.wrapS=o.wrapT=gr,o.repeat.set(i,s),o.anisotropy=8,r&&(o.colorSpace=De),o}function Ia(n,t,e,i,s,r=3){n.fillStyle=i,n.fillRect(0,0,t,e);for(let a=0;a<s;a++){let o=Math.random()<.5;n.fillStyle=o?`rgba(255,255,220,${L(.03,.12)})`:`rgba(20,15,5,${L(.04,.18)})`,n.fillRect(L(0,t),L(0,e),L(1,r),L(1,r))}}var I1=xn(512,512,(n,t,e)=>{Ia(n,t,e,"#4d7a2c",9e3,4);for(let i=0;i<60;i++)n.fillStyle=`rgba(${L(70,130)},${L(100,140)},30,.12)`,n.beginPath(),n.arc(L(0,t),L(0,e),L(10,40),0,7),n.fill()},90,90),Jp=xn(512,512,(n,t,e)=>{Ia(n,t,e,"#a98a5c",12e3,3);for(let i=0;i<40;i++)n.fillStyle="rgba(90,70,40,.12)",n.beginPath(),n.arc(L(0,t),L(0,e),L(5,25),0,7),n.fill()},4,30),vu=xn(256,256,(n,t,e)=>Ia(n,t,e,"#9b7a55",5e3,3),3,3),mp=xn(256,256,(n,t,e)=>{Ia(n,t,e,"#cdb88f",4e3,3);let i=n.createLinearGradient(0,e*.6,0,e);i.addColorStop(0,"rgba(60,45,20,0)"),i.addColorStop(1,"rgba(60,45,20,.45)"),n.fillStyle=i,n.fillRect(0,0,t,e);for(let s=0;s<30;s++)n.fillStyle="rgba(40,30,15,.08)",n.fillRect(L(0,t),0,L(1,4),L(40,200))},2,1),U1=xn(64,256,(n,t,e)=>{for(let i=0;i<e;i++){let s=150+55*Math.sin(i/e*Yt*16);n.fillStyle=`rgb(${s},${s},${s})`,n.fillRect(0,i,t,1)}for(let i=0;i<30;i++)n.fillStyle=`rgba(110,60,25,${L(.05,.2)})`,n.fillRect(L(0,t),L(0,e),L(2,12),L(10,90))},1,9),D1=xn(128,256,(n,t,e)=>{Ia(n,t,e,"#5a4330",2500,3);for(let i=0;i<60;i++)n.fillStyle="rgba(20,12,5,.3)",n.fillRect(L(0,t),L(0,e),L(1,3),L(20,80))},1,2),yu=xn(256,256,(n,t,e)=>{n.fillStyle="#808080",n.fillRect(0,0,t,e);for(let i=0;i<500;i++){let s=L(60,200)|0;n.fillStyle=`rgba(${s},${s},${s},.35)`,n.beginPath(),n.ellipse(L(0,t),L(0,e),L(3,18),L(2,8),L(0,Yt),0,7),n.fill()}},6,6,!1),N1=xn(64,128,(n,t,e)=>{n.strokeStyle="#2f6a27",n.lineWidth=2,n.beginPath(),n.moveTo(32,0),n.lineTo(32,e),n.stroke();for(let i=0;i<e;i+=5)n.strokeStyle=i%10?"#3f7d2e":"#48893a",n.lineWidth=3,n.beginPath(),n.moveTo(32,i),n.lineTo(3,i+16),n.moveTo(32,i),n.lineTo(61,i+16),n.stroke()}),O1=xn(64,128,(n,t,e)=>{n.fillStyle="#5f9a37",n.fillRect(0,0,t,e),n.strokeStyle="#3f7525",n.lineWidth=2,n.beginPath(),n.moveTo(32,0),n.lineTo(32,e),n.stroke(),n.lineWidth=1;for(let i=0;i<e;i+=4)n.beginPath(),n.moveTo(32,i),n.lineTo(0,i+10),n.moveTo(32,i),n.lineTo(64,i+10),n.stroke()}),mi=xn(128,128,(n,t,e)=>{let i=n.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,"rgba(255,255,255,1)"),i.addColorStop(.35,"rgba(255,255,255,.4)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,t,e)}),F1=xn(128,128,(n,t,e)=>{let i=n.createLinearGradient(0,e,0,0);i.addColorStop(0,"#2c5520"),i.addColorStop(1,"#559038");let s=()=>{n.beginPath(),n.moveTo(64,126),n.bezierCurveTo(6,100,0,40,64,2),n.bezierCurveTo(128,40,122,100,64,126)};n.fillStyle=i,s(),n.fill(),n.strokeStyle="rgba(205,230,150,.8)",n.lineWidth=2.5,n.beginPath(),n.moveTo(64,126),n.lineTo(64,6),n.stroke(),n.lineWidth=1.2,n.strokeStyle="rgba(195,220,140,.45)";for(let r=108;r>24;r-=14)n.beginPath(),n.moveTo(64,r),n.lineTo(14,r-28),n.moveTo(64,r),n.lineTo(114,r-28),n.stroke();n.strokeStyle="rgba(15,40,10,.4)",n.lineWidth=2,s(),n.stroke()},1,1),ht=(n,t=.95,e={})=>new cn({color:n,roughness:t,...e}),B1=ht(16777215,1,{map:I1}),Mu=ht(16777215,1,{map:Jp}),eu=ht(16777215,1,{map:vu}),Oe=ht(6965804),Kn=ht(10521162,.7),Oi=ht(16777215,1,{map:D1}),$p=ht(7035452),Ta=[2313772,3104304,4157237,5077562].map(n=>ht(n,.9)),Al=[10132114,10844770,7308680,11903612].map(n=>ht(n,.55,{map:U1,metalness:.35})),Kp=[ht(16777215,1,{map:mp}),ht(14274749,1,{map:mp})],jp=ht(16777215,.8,{map:N1,side:Xe,alphaTest:.4}),z1=ht(16777215,.8,{map:O1,side:Xe}),bu=ht(1775378,.4,{emissive:16757850,emissiveIntensity:0}),je=[],Ua=[];function Wt(n,t,e,i,s,r,a,o=0,l=Ut){let c=new Gt(new Pi(n,t,e),i);return c.position.set(s,r,a),c.rotation.y=o,c.castShadow=c.receiveShadow=!0,l.add(c),c}function It(n,t,e,i,s,r,a,o=8,l=Ut){let c=new Gt(new Tn(n,t,e,o),i);return c.position.set(s,r,a),c.castShadow=c.receiveShadow=!0,l.add(c),c}function pi(n,t,e,i,s,r,a=0){let o=new Gt(new Yn(n,t),e);return o.rotation.x=-Yt/2,o.rotation.z=a,o.position.set(i,s,r),o.receiveShadow=!0,Ut.add(o),o}function k1(n,t,e,i,s=6){let r=new Yn(t,n,1,s);r.translate(0,n/2,0);let a=r.attributes.position;for(let o=0;o<a.count;o++){let l=a.getY(o)/n;a.setX(o,a.getX(o)*(1-i*l)),a.setZ(o,e*l*l*n)}return r.computeVertexNormals(),r}function Su(n,t,e,i,s,r,a,o,l,c=.3,h=.9){for(let u=0;u<i;u++){let d=new ce;d.position.set(n,t,e),d.rotation.y=u/i*Yt*2+L(-.2,.2);let f=new Gt(k1(s,r,a,o),l);f.rotation.x=Yt/2-L(c,h),Ua.push({o:f,b:f.rotation.x,ph:L(0,6),k:1}),f.castShadow=!0,d.add(f),Ut.add(d)}}function Hl(n,t,e=0){if(Math.abs(n)<6+e&&t>-110&&t<90||Math.abs(t+35)<4.5+e||((n-38)/(18.5+e))**2+((t+25)/(12.8+e))**2<1)return!1;for(let i of je)if(Math.hypot(n-i.x,t-i.z)<i.r+e)return!1;return!0}var Ui={top:{value:new Ft},hor:{value:new Ft},sd:{value:new P(0,1,0)},sc:{value:new Ft},cc:{value:new Ft},cov:{value:.4},tm:{value:0},gl:{value:1}},Eu=new Gt(new wn(500,32,16),new qn({uniforms:Ui,side:an,depthWrite:!1,fog:!1,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 top,hor,sd,sc,cc;uniform float cov,tm,gl;varying vec3 p;
float h2(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
float n2(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 q){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(q);q*=2.03;a*=.5;}return s;}
void main(){vec3 d=normalize(p);float h=clamp(d.y,0.,1.);vec3 c=mix(hor,top,pow(h,.45));
float sg=max(dot(d,normalize(sd)),0.);c+=sc*(pow(sg,6.)*.22+pow(sg,160.)*.7)*gl*step(-.05,d.y);
vec2 uv=d.xz/(d.y+.14)*.8+vec2(tm*.004,tm*.002);float n=fbm(uv*1.7);float cl=smoothstep(1.-cov,1.-cov+.3,n)*smoothstep(0.,.1,d.y);
vec3 col=cc*(.7+.3*fbm(uv*3.5+3.));col+=sc*pow(sg,5.)*.35*gl*cl;
c=mix(c,col,cl*.92);
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));Eu.renderOrder=-10;Ut.add(Eu);var Ni=new Gt(new ws(1,32),new On({fog:!1,toneMapped:!1}));Ut.add(Ni);var Pr=new mn(new on({map:mi,blending:En,depthWrite:!1,fog:!1,transparent:!0}));Pr.scale.set(160,160,1);Ut.add(Pr);var Qp=new Pe,tm=[];for(let n=0;n<1600;n++){let t=L(0,Yt*2),e=Math.acos(L(.02,1));tm.push(Math.sin(e)*Math.cos(t)*470,Math.cos(e)*470,Math.sin(e)*Math.sin(t)*470)}Qp.setAttribute("position",new ee(tm,3));var nu=new Ts(Qp,new ns({size:1.8,sizeAttenuation:!1,color:16777215,transparent:!0,fog:!1,depthWrite:!1}));Ut.add(nu);var Sl=new on({map:mi,transparent:!0,opacity:.55,depthWrite:!1,fog:!1}),em=[];for(let n=0;n<22;n++){let t=new mn(Sl),e=L(0,Yt*2),i=L(150,420);t.position.set(Math.cos(e)*i,L(60,120),Math.sin(e)*i),t.scale.set(L(80,170),L(20,40),1),Ut.add(t),em.push(t)}var El=new rl(16777215,5592371,1.2);Ut.add(El);var fi=new ol(16755023,2.8);fi.castShadow=!0;fi.shadow.mapSize.set(2048,2048);fi.shadow.bias=-4e-4;var wa=fi.shadow.camera;wa.left=wa.bottom=-70;wa.right=wa.top=70;wa.far=400;Ut.add(fi,fi.target);pi(700,700,B1,0,0,0);var Tu=n=>(n=n.clone(),n.polygonOffset=!0,n.polygonOffsetFactor=-2,n);pi(10,210,Tu(Mu),0,.02,-10);pi(210,7,Tu(Mu),0,.025,-35);for(let n of[-1.9,1.9])pi(.6,200,ht(7297592),n,.03,-10);var Aa=ht(3107683,.08,{metalness:.2,bumpMap:yu,bumpScale:1.2,transparent:!0,opacity:.93,emissive:0}),Vl=new Gt(new ws(16,64),Aa);Vl.rotation.x=-Yt/2;Vl.scale.set(1.15,.78,1);Vl.position.set(38,.1,-25);Ut.add(Vl);var Da=new Gt(new ma(15.6,19.5,64),ht(6969914,1,{map:vu}));Da.rotation.x=-Yt/2;Da.scale.set(1.15,.78,1);Da.position.set(38,.05,-25);Da.receiveShadow=!0;Ut.add(Da);for(let n=0;n<70;n++){let t=L(0,Yt*2),e=L(.85,1.02),i=38+Math.cos(t)*16*1.15*e,s=-25+Math.sin(t)*16*.78*e;if(!(i>17&&i<32&&Math.abs(s+25)<2.5))for(let r=0;r<5;r++){let a=It(.02,.04,L(1.2,2.4),ht(5798456),i+L(-.4,.4),.9,s+L(-.4,.4),4);a.rotation.z=L(-.25,.25)}}var nm=new ln(new ws(.5,10),ht(4028984,.7,{side:Xe}),70),_n=new Ce;for(let n=0;n<70;n++){let t=L(0,Yt*2),e=L(.2,.9);_n.position.set(38+Math.cos(t)*16*1.15*e,.14,-25+Math.sin(t)*16*.78*e),_n.rotation.set(-Yt/2,0,L(0,6)),_n.scale.setScalar(L(.5,1.4)),_n.updateMatrix(),nm.setMatrixAt(n,_n.matrix)}Ut.add(nm);for(let n=0;n<16;n++)Wt(1.5,.07,.12,Kn,18+n*.82,.62,-25+(n%2,0),0).scale.z=1;for(let n=0;n<14;n++){let t=18.4+n*.9;Wt(.82,.07,1.7,Kn,t,.62,-25)}for(let n=0;n<7;n++)for(let t of[-.85,.85])It(.07,.08,1.5,Kn,18.5+n*2,.1,-25+t,6);for(let n of[-.85,.85])for(let t=0;t<7;t++)It(.03,.03,.9,Kn,18.5+t*2,1.05,-25+n,5);Wt(13,.05,.06,Kn,25,1.5,-25.85);Wt(13,.05,.06,Kn,25,1.5,-24.15);Wt(.5,.06,.4,Oe,30.4,.95,-25.1);for(let n of[-.18,.18])It(.03,.03,.3,Oe,30.4+n,.78,-25.1,5);var H1=It(.012,.02,4.2,Kn,32,1.9,-25.1,5);H1.rotation.z=-1;var wu=new Gt(new wn(.07,8,6),ht(14169386));wu.position.set(34,.14,-26);Ut.add(wu);var im=It(.004,.004,2.6,ht(15658734),33.2,1,-25.6,3);im.rotation.z=-1.1;im.rotation.x=.12;var sb=It(.2,.17,.3,ht(3170186),29.4,.8,-24.4,10),iu=[],Au=[];function gi(n,t,e=1,i=0,s=0){let r=new ce;r.position.set(n,0,t),r.rotation.y=i,r.scale.setScalar(e),Ut.add(r);let a=Kp[s%2],o=Al[s%4];Wt(8.6,.4,6.6,ht(7104087),0,.2,0,0,r),Wt(8,3.3,6,a,0,2.05,0,0,r);let l=new ua;l.moveTo(-4,3.7),l.lineTo(4,3.7),l.lineTo(0,4.8);let c=new Gt(new il(l,{depth:6,bevelEnabled:!1}),a);c.geometry.translate(0,0,-3),c.castShadow=!0,r.add(c);for(let g of[-1,1]){let x=Wt(4.9,.14,7.3,o,g*2,4.3,0,0,r);x.rotation.z=-g*.36}Wt(.2,.22,7.4,Oe,0,4.82,0,0,r),Wt(3.4,.12,6.6,o,5.2,3.2,0,0,r).rotation.z=-.07;for(let g of[-2.9,0,2.9])It(.09,.11,3,Oe,6.7,1.7,g,8,r);let h=ht(328707,1,{emissive:16752704,emissiveIntensity:0});Wt(.05,2.2,1,h,4.02,1.5,.1,0,r);let u=new ce;u.position.set(4.06,.4,-.4),r.add(u),Wt(.14,2.2,1,Oe,0,1.1,.5,0,u),Wt(.04,.16,.08,ht(12099680,.4,{metalness:.6}),.09,1.1,.88,0,u);{let g=Math.cos(i),x=Math.sin(i),m=(v,_)=>[n+(v*g+_*x)*e,t+(-v*x+_*g)*e],p=[m(7.6,1.45),m(6.1,1.45),m(5,.5),m(4.25,.1),m(2.6,.1)];Au.push({dp:u,dm:h,o:0,route:p,rev:p.slice().reverse(),bike:m(7.5,3.3),ang:i,yaw:Math.atan2(-g,x)})}for(let g of[-2,2])Wt(.1,1.1,1,bu,4.04,2.4,g,0,r),Wt(.12,.1,1.2,Kn,4.1,2.97,g,0,r),Wt(.12,.1,1.2,Kn,4.1,1.83,g,0,r);Wt(2.6,.25,2.2,ht(8944487),5.4,.28,0,0,r);let d=new Gt(new wn(.12,8,6),new On({color:16760944}));d.position.set(5.8,2.55,1),r.add(d);let f=null;return iu.length<4&&(f=new br(16754e3,0,22,2),f.position.set(5.6,2.5,1),r.add(f)),iu.push({pl:f,lm:d}),je.push({x:n,z:t,r:5*e}),r}function Ru(n,t,e=6,i=9){pi(e,i,Tu(eu),n,.025,t),pi(2.4,1.8,ht(13805882,1),n-.5,.04,t-2.5),pi(1.4,1.4,ht(10893866,1),n+1,.04,t+1.2,.4),It(.55,.65,.5,ht(10127984),n+1.5,.25,t-3,8),It(.1,.1,1.2,ht(4160048),n+1.5,.95,t-3,5);for(let[s,r]of[[-1.8,2.8],[-1.4,3.3]])It(.25,.3,.5,ht(9064243,.9),n+s,.25,t+r,10)}gi(-17,8,1.1,0,1);gi(17,-6,1.05,Yt,2);gi(-18,28,.95,.05,0);gi(18,30,1,Yt-.05,3);gi(-30,-8,.9,.25,2);gi(32,-58,1,Yt,0);gi(-36,54,.9,0,3);gi(34,62,1,Yt,1);gi(-62,-30,.95,0,1);gi(66,-8,.95,Yt,0);Ru(-8.5,8);Ru(9.5,-6);Ru(-9,28,5,7);function Bs(n,t,e,i){let s=e-n,r=i-t,a=Math.hypot(s,r),o=Math.atan2(s,r);for(let l of[.4,.85])Wt(.07,.07,a,Kn,(n+e)/2,l,(t+i)/2,o);for(let l=0;l<=a;l+=1.3){let c=n+s*l/a,h=t+r*l/a;It(.045,.06,1.1,Kn,c,.55,h,6)}}Bs(-7.4,-14,-7.4,-1);Bs(-7.4,17,-7.4,36);Bs(7.6,-30,7.6,-12);Bs(7.6,0,7.6,44);Bs(-44,22,-44,48);Bs(-44,22,-26,22);Bs(44,-70,44,-50);function gp(n,t,e){let i=new ce;i.position.set(n,0,t),i.rotation.y=e,Ut.add(i);let s=ht(15327178,.9),r=ht(2761760),a=ht(9067066);Wt(2.1,.95,.85,s,0,1.05,0,0,i),Wt(.7,.55,.6,s,1.25,1.5,0,0,i).rotation.z=-.4,Wt(.4,.35,.45,r,1.6,1.3,0,0,i),Wt(.5,.35,.5,a,.5,1.65,0,0,i);for(let l of[-.7,.7])for(let c of[-.28,.28])It(.08,.1,.75,r,l,.38,c,6,i);for(let l of[-.22,.22])Wt(.05,.2,.05,r,1.15,1.95,l,0,i);let o=It(.025,.03,.9,r,-1.1,.9,0,5,i);o.rotation.z=.2;for(let l of[-.4,.4])Wt(.28,.12,.1,s,1,1.65,l,0,i)}(function(){Wt(10,.2,7,Oe,-34,.1,14);for(let e of[-4.5,4.5])for(let i of[-3,3])It(.14,.17,3.3,Oe,-34+e,1.75,14+i);for(let e=0;e<2;e++){let i=Wt(6,.14,8,Al[e+1],-36.6+e*5.2,3.55,14);i.rotation.z=(e?1:-1)*-.18}Wt(10,.1,.1,Oe,-34,1.1,11),Wt(10,.1,.1,Oe,-34,1.1,17),Wt(1.4,.5,.6,ht(6974010),-32,.45,14-2.2),gp(-34-1.8,15,.3),gp(-34+1.8,14-.8,Yt-.2),je.push({x:-34,z:14,r:6})})();function Gl(n,t,e=1){let i=ht(11569726,1);It(.15,.2,5*e,Oe,n,2.5*e,t,6);let s=new Gt(new Tn(.5*e,2.1*e,3.6*e,12),i);s.position.set(n,2.1*e,t),s.castShadow=!0,Ut.add(s);let r=new Gt(new oi(1.1*e,1.4*e,10),i);r.position.set(n,4.5*e,t),Ut.add(r),It(2.1*e,2.3*e,.3,ht(8018992),n,.15,t,12),je.push({x:n,z:t,r:2.2*e})}Gl(-26,20,1.1);Gl(-27,-2,1);Gl(28,10,.9);Gl(40,-48,1.1);var gn={x:-16,z:-44,ux:135/Math.hypot(135,355),uz:-355/Math.hypot(135,355),D:215,W0:7,T:.36};function $n(n,t,e=0){let i=n-gn.x,s=t-gn.z,r=i*gn.ux+s*gn.uz;return r<-3||r>gn.D?!1:Math.abs(-i*gn.uz+s*gn.ux)<gn.W0+r*gn.T+e}var sm=[];function su(n,t,e,i,s=0){let r=new ce;r.position.set(n,t,e),Ut.add(r);let a=ht(7038296,.4,{metalness:.7}),o=new cn({color:16773840,transparent:!0,opacity:.28,roughness:.05});It(.08,.1,.12,a,0,.06,0,10,r);let l=new Gt(new wn(.085,10,8),o);l.position.y=.2,r.add(l);let c=new Gt(new Tn(.04,.055,.26,10,1,!0),o);c.position.y=.38,r.add(c),It(.03,.06,.06,a,0,.53,0,10,r);let h=new Gt(new oi(.03,.14,6),new On({color:16760928}));h.position.y=.25,r.add(h),s&&It(.007,.007,s,ht(2761240),0,.56+s/2,0,4,r);let u=new mn(new on({map:mi,color:16751164,blending:En,depthWrite:!1,transparent:!0,opacity:0}));u.scale.set(2.2,2.2,1),u.position.y=.28,r.add(u);let d=null;i&&(d=new br(16751168,0,18,2),d.position.y=.3,r.add(d)),sm.push({pl:d,glow:u,flame:h,ph:L(0,6),st:Math.hypot(n+16,e+44)<8})}var Rl=new cn({map:F1,side:Xe,alphaTest:.5,roughness:.9,metalness:0}),Cl=new Yn(.55,.8);Cl.translate(0,.4,0);Ns(Rl,.2);function rm(n,t,e=1,i=!0){let s=[];It(1.4*e,2.1*e,8*e,Oi,n,4*e,t,14);for(let r=0;r<10;r++){let a=r/10*Yt*2,o=It(.2*e,.7*e,3.6*e,Oi,n+Math.cos(a)*1.8*e,1.6*e,t+Math.sin(a)*1.8*e,7);o.rotation.z=Math.cos(a)*.35,o.rotation.x=-Math.sin(a)*.35}for(let r=0;r<13;r++){let a=r/13*Yt*2,o=It(.22*e,.55*e,5.5*e,Oi,n+Math.cos(a)*2.4*e,8*e,t+Math.sin(a)*2.4*e,7);o.rotation.z=-Math.cos(a)*.95,o.rotation.x=Math.sin(a)*.95}for(let r=0;r<40;r++){let a=L(0,Yt*2),o=L(0,9*e),l=new Gt(new Li(L(2.2,4)*e,1),Ta[r%4]);l.position.set(n+Math.cos(a)*o,L(9.5,12.5)*e,t+Math.sin(a)*o),l.scale.set(1.3,.75,1.1),l.castShadow=!0,Ut.add(l),s.push(l),Ua.push({o:l,ph:L(0,6),k:2})}{let r=Math.round(3e4*e*e),a=new ln(Cl,Rl,r),o=new Ce,l=new Ft;for(let c=0;c<r;c++){let h=s[c%s.length],u=h.geometry.parameters.radius*L(.45,1.12),d=new P(L(-1,1),L(-.6,1),L(-1,1)).normalize();o.position.set(h.position.x+d.x*u*1.3,h.position.y+d.y*u*.75,h.position.z+d.z*u*1.1),o.rotation.set(L(0,6.3),L(0,6.3),L(0,6.3)),o.scale.setScalar(e*L(.7,1.3)),o.updateMatrix(),a.setMatrixAt(c,o.matrix),l.setHSL(L(.2,.32),L(.35,.65),L(.5,.8)),a.setColorAt(c,l)}Ut.add(a)}for(let r=0;r<16;r++){let a=L(0,Yt*2),o=L(3,9)*e,l=It(.05*e,.1*e,9.5*e,Oi,n+Math.cos(a)*o,4.7*e,t+Math.sin(a)*o,6);l.rotation.z=Math.cos(a)*.04,l.rotation.x=-Math.sin(a)*.04}for(let r=0;r<46;r++){let a=L(0,Yt*2),o=L(2,9)*e,l=L(3.5,9)*e;It(.03*e,.06*e,l,$p,n+Math.cos(a)*o,9*e-l/2,t+Math.sin(a)*o,5)}It(5.8*e,6*e,.45,ht(9077871),n,.22,t,32),It(4.6*e,4.7*e,.3,ht(10130557),n,.6,t,32);for(let r of[.5,2.4,4.2]){let a=n+Math.cos(r)*5*e,o=t+Math.sin(r)*5*e,l=new ce;l.position.set(a,.75,o),l.rotation.y=-r+Yt/2,Ut.add(l),Wt(2.6,.1,.7,Oe,0,.5,0,0,l),Wt(2.6,.5,.08,Oe,0,.9,-.3,0,l);for(let c of[-1.1,1.1])for(let h of[-.25,.25])It(.05,.05,.5,Oe,c,.25,h,5,l)}for(let r of[1.2,3.3,5.3]){let a=3.9*e;su(n+Math.cos(r)*a,3.3*e,t+Math.sin(r)*a,i,5.6*e)}for(let r of[2,4.9]){let a=3.1*e;su(n+Math.cos(r)*a,.75,t+Math.sin(r)*a,!1,0)}je.push({x:n,z:t,r:2.6*e})}rm(-16,-44,1.15,!0);rm(50,64,.8,!1);var am={x:-31,z:-48,r:5.5};je.push(am);function V1(n,t,e=1){if($n(n,t,3))return;It(.25*e,.4*e,4.5*e,Oi,n,2.25*e,t,8);for(let s=0;s<9;s++){let r=s/9*Yt*2,a=new Gt(new Li(2.1*e,1),Ta[s%4]);a.position.set(n+Math.cos(r)*1.4*e,5.2*e+L(0,1.4)*e,t+Math.sin(r)*1.4*e),a.scale.set(1.15,.85,1),a.castShadow=!0,Ut.add(a),Ua.push({o:a,ph:L(0,6),k:2})}let i=new Gt(new Li(2.4*e,1),Ta[2]);i.position.set(n,6.4*e,t),i.castShadow=!0,Ut.add(i),je.push({x:n,z:t,r:.7*e})}function G1(n,t,e=1){if($n(n,t,3))return;let i=10*e,s=L(-1,1)*.18,r=[],a=n,o=t,l=L(0,Yt*2);for(let c=0;c<8;c++){let h=c/8,u=Math.cos(l)*s*i*h*h,d=Math.sin(l)*s*i*h*h;It(.2*e*(1-h*.4),.22*e*(1-h*.4)+.03,i/8+.05,Oi,n+u,i*h+i/16,t+d,7),a=n+u,o=t+d}Su(a,i,o,11,5.2*e,1.5*e,.45,.85,jp,.2,.8);for(let c=0;c<4;c++){let h=new Gt(new wn(.2*e,7,6),ht(6982202));h.position.set(a+L(-.3,.3),i-.3,o+L(-.3,.3)),Ut.add(h)}je.push({x:n,z:t,r:.5})}function om(n,t,e=1){if($n(n,t,3))return;let i=11*e;It(.09*e,.13*e,i,ht(9077864,.8),n,i/2,t,7);for(let s=1;s<i;s+=.9)It(.14*e,.14*e,.05,ht(7170128),n,s,t,7);Su(n,i,t,7,3*e,.7*e,.4,.8,jp,.3,.9),je.push({x:n,z:t,r:.3})}function ru(n,t,e=1){if(!$n(n,t,3)){It(.2*e,.28*e,3.2*e,ht(8036938),n,1.6*e,t,8),Su(n,3.1*e,t,8,3.6*e,1.35*e,.55,.15,z1,.9,1.35);for(let i=0;i<5;i++)Wt(.1,.35,.1,ht(13286208),n+.35,2.7*e-.1,t+i*.04-.1,0).rotation.x=.3;je.push({x:n,z:t,r:.4})}}function W1(n,t){if(!$n(n,t,3)){for(let e=0;e<16;e++){let i=L(0,Yt*2),s=L(7,13),r=L(.1,1.3),a=It(.05,.07,s,ht(9412925,.6),n+Math.cos(i)*r,s/2,t+Math.sin(i)*r,5);a.rotation.z=Math.cos(i)*.18,a.rotation.x=-Math.sin(i)*.18;for(let o=0;o<3;o++){let l=new Gt(new Li(L(.8,1.3),0),Ta[(e+o)%4]);l.position.set(a.position.x+Math.cos(i)*s*.17,s-o*.9,a.position.z+Math.sin(i)*s*.17),l.scale.set(1,.5,1),Ut.add(l)}}je.push({x:n,z:t,r:1.6})}}for(let n=0;n<10;n++){let t=n/10*Yt*2;W1(38+Math.cos(t)*22+L(-2,2),-25+Math.sin(t)*16)}function Wl(n,t,e,i,s,r,a){for(let o=0,l=0;o<n&&l<n*20;l++){let c=i+L(-r,r),h=s+L(-a,a);Hl(c,h,e)&&(t(c,h),o++)}}Wl(26,(n,t)=>V1(n,t,L(.8,1.4)),4,0,0,110,110);Wl(36,(n,t)=>G1(n,t,L(.8,1.2)),3,0,0,110,100);Wl(30,(n,t)=>om(n,t,L(.8,1.2)),2,0,0,100,100);Wl(36,(n,t)=>ru(n,t,L(.8,1.2)),2,0,0,90,90);for(let[n,t]of[[-12,-5],[-13,25],[12,-1],[12,22],[-24,6],[-12,34]])ru(n-4.5,t,1),ru(n-5.7,t+1.2,.9),om(n-3,t-3);je.push({x:-4,z:-4,r:0});var Pl={t:{value:0},w:{value:.6}};function Ns(n,t){n.onBeforeCompile=e=>{e.uniforms.uT=Pl.t,e.uniforms.uW=Pl.w,e.vertexShader=`uniform float uT;uniform float uW;
`+e.vertexShader.replace("#include <begin_vertex>",`vec3 transformed=position;float hh=fract(sin(dot(instanceMatrix[3].xyz,vec3(12.9898,78.233,37.719)))*43758.5453);float gu=smoothstep(.15,.85,.5+.5*sin(uT*.33+instanceMatrix[3].x*.045+instanceMatrix[3].z*.037+hh*.7)*sin(uT*.21-instanceMatrix[3].x*.03+instanceMatrix[3].z*.05+1.));float wv=(sin(uT*(1.2+hh*1.5)+hh*6.28)+.5*sin(uT*(2.1+hh)+hh*12.))*(.2+gu*1.1);transformed.x+=wv*${t}*(.5+uW)*position.y*position.y;transformed.z+=wv*${t}*.4*(.5+uW)*position.y*position.y;`)}}function Xl(n,t,e,i,s){let r=new ln(t,e,n),a=new Ce,o=new Ft,l=0;for(let c=0;l<n&&c<n*8;c++){let h=i();h&&(a.position.set(h[0],0,h[1]),a.rotation.set(L(-.15,.15),L(0,6),L(-.15,.15)),a.scale.set(L(.8,1.4),L(.7,1.6),L(.8,1.4)),a.updateMatrix(),r.setMatrixAt(l,a.matrix),o.setHSL(...s?s():[L(.19,.27),L(.4,.6),L(.2,.36)]),r.setColorAt(l,o),l++)}return r.count=l,r.receiveShadow=!0,Ut.add(r),r}var Cu=new oi(.022,.6,3,1,!0);Cu.translate(0,.3,0);var lm=new oi(.03,.28,3,1,!0);lm.translate(0,.14,0);var ql=ht(16777215,.9);Ns(ql,.3);Xl(13e4,Cu,ql,()=>{let n=L(-95,95),t=L(-105,95);return Hl(n,t,.3)?[n,t]:null});Xl(9e4,Cu,ql,()=>{let n=L(-50,50),t=L(-60,60);return Hl(n,t,.3)?[n,t]:null});Xl(7e4,lm,ql,()=>{let n=L(-38,38),t=L(-48,48);return Hl(n,t,.3)?[n,t]:null});var cm=new oi(.02,1.1,3);cm.translate(0,.55,0);var hm=ht(16777215,.8);Ns(hm,.12);for(let n of[{x:-80,z:-5,w:50,d:50},{x:90,z:-15,w:46,d:60},{x:-85,z:70,w:50,d:40},{x:80,z:60,w:40,d:36}]){pi(n.w,n.d,ht(4872752,.3,{bumpMap:yu}),n.x,.03,n.z);for(let[t,e,i,s]of[[n.w+1.6,.8,0,-n.d/2],[n.w+1.6,.8,0,n.d/2],[.8,n.d,-n.w/2,0],[.8,n.d,n.w/2,0]])Wt(t,.35,e,Mu,n.x+i,.17,n.z+s);Xl(Math.round(n.w*n.d*6),cm,hm,()=>[n.x+L(-n.w/2+.6,n.w/2-.6),n.z+L(-n.d/2+.6,n.d/2-.6)],()=>Math.random()<.2?[L(.13,.17),L(.5,.7),L(.35,.5)]:[L(.2,.26),L(.5,.7),L(.28,.42)])}var Pu=new ln(new Li(1,1),ht(2968106,1),160),ml=new Ce;for(let n=0;n<160;n++){let t=n/160*Yt*2+L(-.02,.02),e=L(175,215),i=L(9,18);ml.position.set(Math.cos(t)*e,i*.6,Math.sin(t)*e),ml.scale.set(i*1.3,i,i*1.3),ml.updateMatrix(),Pu.setMatrixAt(n,ml.matrix)}Ut.add(Pu);Pu.visible=!1;var um=new ln(new nl(.15,0),ht(9273447),220);for(let n=0;n<220;n++)_n.position.set(L(-7,7),.06,L(-100,80)),_n.rotation.set(L(0,6),L(0,6),0),_n.scale.set(L(.6,1.5),L(.3,.6),L(.6,1.5)),_n.updateMatrix(),um.setMatrixAt(n,_n.matrix);Ut.add(um);var dm=new Pe,fm=[],au=[];for(let n=0;n<160;n++){let t=L(-60,70),e=L(-70,70);au.push([t,L(.5,3),e,L(0,6)]),fm.push(t,1,e)}dm.setAttribute("position",new ee(fm,3));var Lu=new Ts(dm,new ns({map:mi,size:.55,color:14221168,transparent:!0,opacity:0,blending:En,depthWrite:!1}));Ut.add(Lu);var wr=n=>new Ft(n),Ps=(n,t,e)=>new P(n,t,e),Ls=(n,t,e,i,s,r,a,o,l,c,h,u,d,f,g,x,m,p)=>({n,top:wr(t),hor:wr(e),fog:wr(i),fd:s,sun:wr(r),si:a,sp:o,hs:wr(l),hg:wr(c),hi:h,st:u,lamp:d,cl:f,ex:g,rain:x,wind:m,dv:p}),Qe=[Ls("\u09B8\u0995\u09BE\u09B2 \xB7 MORNING",5215444,16178350,14931638,.0062,16769200,2.6,Ps(-70,40,-50),13625087,6056764,1.25,0,0,1,1.05,0,.5,1),Ls("\u09A6\u09C1\u09AA\u09C1\u09B0 \xB7 NOON",3835608,13624302,13490900,.0048,16774368,3.3,Ps(8,95,12),16777215,6056764,1.5,0,0,1,1,0,.6,1),Ls("\u09AC\u09BF\u0995\u09C7\u09B2 \xB7 AFTERNOON",4159672,15770453,14200956,.0075,16755023,2.9,Ps(75,24,45),16767408,5791802,1.05,0,0,1,1.05,0,.5,1),Ls("\u099C\u09CB\u099B\u09A8\u09BE \u09B0\u09BE\u09A4 \xB7 MOONLIT NIGHT",331566,2374243,1385021,.0085,11847935,1.15,Ps(35,70,-40),5073064,1317908,.8,1,1,.3,1.35,0,.35,1),Ls("\u09AC\u09C3\u09B7\u09CD\u099F\u09BF\u09B0 \u09B0\u09BE\u09A4 \xB7 RAINY NIGHT",658966,2041651,1581097,.019,7571643,.3,Ps(35,70,-40),3424862,922638,.42,0,1,.18,1.35,1,1.1,.08),Ls("\u09AC\u09C3\u09B7\u09CD\u099F\u09BF\u09B0 \u09AA\u09B0\u09C7 \xB7 AFTER RAIN",5935040,14542038,12899020,.0095,16769200,2.1,Ps(-60,34,55),14083310,4543802,1.1,0,0,.9,1,0,.4,1),Ls("\u{1F47B} BHOOT FM \u09AE\u09CB\u09A1 \xB7 BHOOT FM MOOD",131850,1773616,657168,.0105,10334463,.7,Ps(35,70,-40),3817336,657936,.55,1,1,.25,1.3,0,.5,1)];Qe.forEach((n,t)=>{n.wet=[0,0,0,0,1,.85,0][t],n.rb=t==5?1:0,n.cov=[.45,.35,.5,.4,1,.65,.3][t]});function pm(n){let t={...n};for(let e of["top","hor","fog","sun","hs","hg","sp"])t[e]=n[e].clone();return t}var At=pm(Qe[2]),zn=Qe[2],un=!1,X1=document.getElementById("status");function Dr(n){zn=Qe[n],X1.textContent=zn.n,document.querySelectorAll("button.t").forEach(t=>t.classList.toggle("on",+t.dataset.t===n)),document.querySelectorAll("#wx span").forEach(t=>t.classList.toggle("on",+t.dataset.t===n)),Yl()}var jn=0,_p=!1;function Yl(){try{let n=document.getElementById("tmood");if(!n)return;let t=(Os||yn.isLocked)&&zn===Qe[6];n.style.display=t?"flex":"none",t&&!_p&&!Os&&Yu("\u{1F47B} \u0986\u09B2\u09CB \u09AC\u09A6\u09B2\u09BE\u09A4\u09C7: [ ] \u099A\u09BE\u09AA\u09C1\u09A8 \u09AC\u09BE \u09AE\u09BE\u0989\u09B8 \u09B9\u09C1\u0987\u09B2 \u0998\u09CB\u09B0\u09BE\u09A8 (ESC \u2192 \u09B8\u09CD\u09B2\u09BE\u0987\u09A1\u09BE\u09B0)"),_p=t}catch{}}function Ra(n,t){jn=Math.max(0,Math.min(1,n));let e=Math.round(jn*100);for(let r of["moodr","tmoodr"]){let a=document.getElementById(r);a&&(a.value=e)}let i=document.getElementById("moodv");i&&(i.textContent=e+"%");let s=document.getElementById("tmv");s&&(s.textContent=e+"%"),zn!==Qe[6]&&Dr(6),t&&Yu("\u{1F317} \u0986\u09B2\u09CB "+e+"%")}document.getElementById("moodr").addEventListener("input",n=>Ra(n.target.value/100));addEventListener("keydown",n=>{n.target&&n.target.tagName==="INPUT"||(n.code==="BracketRight"&&Ra(jn+.05,1),n.code==="BracketLeft"&&Ra(jn-.05,1))});document.querySelectorAll("button.t").forEach(n=>n.addEventListener("click",t=>{t.stopPropagation(),Dr(+n.dataset.t)}));Dr(2);var os=(n,t,e)=>n+(t-n)*e,xp=new Ft(1,1,1),Iu=4500,mm=[],Ll=new Pe;for(let n=0;n<Iu;n++)mm.push([L(-40,40),L(0,32),L(-40,40),L(18,26)]);Ll.setAttribute("position",new Ke(new Float32Array(Iu*6),3));var Rr=new qo(Ll,new la({color:12110048,transparent:!0,opacity:0,depthWrite:!1}));Rr.frustumCulled=!1;Ut.add(Rr);var Uu=110,gm=[],Il=new Pe;for(let n=0;n<Uu;n++)gm.push([L(-35,35),L(.5,6),L(-35,35),L(0,6)]);Il.setAttribute("position",new Ke(new Float32Array(Uu*3),3));var Du=new Ts(Il,new ns({map:mi,color:10135612,size:.14,transparent:!0,opacity:.8,depthWrite:!1}));Du.frustumCulled=!1;Ut.add(Du);var _m=[{bird:1,koel:.8,rooster:1,crow:.1,cicada:0,cricket:0,frog:0,owl:0,drip:0},{bird:.5,koel:.4,rooster:0,crow:.4,cicada:0,cricket:0,frog:0,owl:0,drip:0},{bird:.7,koel:.5,rooster:0,crow:.8,cicada:.3,cricket:0,frog:0,owl:0,drip:0},{bird:0,koel:0,rooster:0,crow:0,cicada:0,cricket:1,frog:.7,owl:.8,drip:0},{bird:0,koel:0,rooster:0,crow:0,cicada:0,cricket:0,frog:1,owl:0,drip:.3},{bird:.9,koel:.6,rooster:.3,crow:.4,cicada:0,cricket:0,frog:.6,owl:0,drip:1},{bird:0,koel:0,rooster:0,crow:.35,cicada:0,cricket:.8,frog:.5,owl:1,drip:0}];Qe.forEach((n,t)=>n.snd=_m[t]);var Tl={..._m[2]},Et,Ee={},Ca=0;function Pa(n){let t=Et.sampleRate*3,e=Et.createBuffer(1,t,Et.sampleRate),i=e.getChannelData(0),s=0;for(let r=0;r<t;r++){let a=Math.random()*2-1;n?i[r]=a:(s=(s+.02*a)/1.02,i[r]=s*3.2)}return e}function Ul(n){let t=Et.createBufferSource();return t.buffer=n,t.loop=!0,t.start(),t}function Bn(){let n=Et.createStereoPanner();return n.pan.value=L(-.8,.8),n.connect(Ee.m),n}function vn(n,t,e,i,s,r,a,o){let l=Et.createOscillator(),c=Et.createGain();l.type=r,l.frequency.setValueAtTime(n,e),l.frequency.exponentialRampToValueAtTime(t,e+i),c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(s,e+Math.min(.02,i/3)),c.gain.exponentialRampToValueAtTime(8e-4,e+i);let h=l;o&&(h=Et.createBiquadFilter(),h.type="bandpass",h.frequency.value=o,h.Q.value=2,l.connect(h)),h.connect(c),c.connect(a),l.start(e),l.stop(e+i+.05)}var Lr={bird(){let n=Bn(),t=Et.currentTime,e=L(2200,3800);for(let i=0;i<2+(L(0,4)|0);i++)vn(e,e*L(.75,1.35),t+i*.16,.13,.04,"sine",n)},koel(){let n=Bn(),t=Et.currentTime,e=L(650,800);for(let i=0;i<3+(L(0,3)|0);i++)vn(e*(1+i*.06),e*(1.5+i*.1),t+i*.38,.3,.05,"sine",n)},rooster(){let n=Bn(),t=Et.currentTime;for(let[e,i,s]of[[430,700,.18],[700,640,.12],[640,950,.2],[950,820,.7]])vn(e,i,t,s,.06,"sawtooth",n,1300),t+=s+.03},crow(){let n=Bn(),t=Et.currentTime;for(let e=0;e<2+(L(0,3)|0);e++)vn(520,380,t+e*.4,.28,.06,"sawtooth",n,1100)},frog(){let n=Bn(),t=Et.currentTime,e=L(110,170);for(let i=0;i<4+(L(0,4)|0);i++)vn(e,e*.8,t+i*.09,.07,.07,"sawtooth",n,500)},owl(){let n=Bn(),t=Et.currentTime;vn(360,330,t,.45,.05,"sine",n),vn(360,320,t+.7,.6,.05,"sine",n)},cricket(){let n=Bn(),t=Et.currentTime,e=L(4e3,4600);for(let i=0;i<5+(L(0,4)|0);i++)vn(e,e*1.02,t+i*.07,.035,.02,"sine",n)},drip(){let n=Bn(),t=L(900,1800);vn(t,t*.45,Et.currentTime,.09,.05,"sine",n)}},vp={rooster:.07,crow:.1,frog:.5};function q1(){if(!(!Et||un))for(let n in vp)Math.random()<Tl[n]*vp[n]&&Lr[n]()}function Y1(){if(Ca=1,setTimeout(()=>Ca=.7,130),!Et||un)return;let n=Et.currentTime+L(.3,1.6),t=Et.createBufferSource();t.buffer=Ee.nz;let e=Et.createBiquadFilter();e.type="lowpass",e.frequency.setValueAtTime(400,n),e.frequency.exponentialRampToValueAtTime(70,n+3);let i=Et.createGain();i.gain.setValueAtTime(0,n),i.gain.linearRampToValueAtTime(2.2,n+.15),i.gain.exponentialRampToValueAtTime(.001,n+3.5),t.connect(e),e.connect(i),i.connect(Ee.m),t.start(n),t.stop(n+3.6)}function cs(){if(Et){Et.state==="suspended"&&Et.resume();return}try{Et=new(window.AudioContext||window.webkitAudioContext)}catch{return}Ee.m=Et.createGain(),Ee.m.gain.value=un?0:.6,Ee.m.connect(Et.destination),Ee.nz=Pa(0);let n=Et.createBiquadFilter();n.type="lowpass",n.frequency.value=420,Ee.w=Et.createGain(),Ee.w.gain.value=0,Ul(Ee.nz).connect(n).connect(Ee.w).connect(Ee.m);let t=Et.createBiquadFilter();t.type="highpass",t.frequency.value=900;let e=Et.createBiquadFilter();e.type="lowpass",e.frequency.value=7500,Ee.r=Et.createGain(),Ee.r.gain.value=0,Ul(Pa(1)).connect(t).connect(e).connect(Ee.r).connect(Ee.m),setInterval(q1,800)}function Z1(n,t,e){let i=ze.position;if(Rr.visible=At.rain>.02,Rr.visible){Rr.material.opacity=At.rain*.45,Rr.position.set(i.x,0,i.z);let r=Ll.attributes.position.array;for(let a=0;a<Iu;a++){let o=mm[a];o[1]-=o[3]*n,o[0]+=e*2.2*n,o[1]<0&&(o[1]+=32),o[0]>40&&(o[0]-=80);let l=a*6;r[l]=o[0],r[l+1]=o[1],r[l+2]=o[2],r[l+3]=o[0]-e*.22,r[l+4]=o[1]+.7,r[l+5]=o[2]}Ll.attributes.position.needsUpdate=!0}Du.material.opacity=(1-At.rain)*(1-At.st*.8)*.85;let s=Il.attributes.position.array;for(let r=0;r<Uu;r++){let a=gm[r];a[0]+=n*(1.2+e*5),a[1]+=Math.sin(t*1.3+a[3])*n*.8-n*.25,a[2]+=Math.cos(t*.9+a[3])*n*.9,a[0]>35&&(a[0]-=70),Math.abs(a[2])>35&&(a[2]*=-.9),a[1]<.3&&(a[1]=L(.5,5)),s[r*3]=i.x+a[0],s[r*3+1]=a[1],s[r*3+2]=i.z+a[2]}Il.attributes.position.needsUpdate=!0,Et&&(Ee.w.gain.value=At.rain*(.03+.13*e),Ee.r.gain.value=At.rain*.28)}var Ar=pm(Qe[6]),J1=["top","hor","fog","sun","hs","hg","sp"],$1=["fd","si","hi","st","lamp","cl","ex","rain","wind","dv","rb","cov"];function K1(n){let t=Qe[6],e=Qe[0];for(let i of J1)Ar[i].copy(t[i]).lerp(e[i],n);for(let i of $1)Ar[i]=os(t[i],e[i],n);Ar.snd={};for(let i in t.snd)Ar.snd[i]=os(t.snd[i],e.snd[i],n);return Ar.wet=0,Ar}function j1(n){let t=1-Math.exp(-n*1.6),e=zn===Qe[6]?K1(jn):zn;for(let r of["top","hor","fog","sun","hs","hg","sp"])At[r].lerp(e[r],t);for(let r of["fd","si","hi","st","lamp","cl","ex","rain","wind","dv","rb","cov"])At[r]=os(At[r],e[r],t);for(let r in Tl)Tl[r]=os(Tl[r],e.snd[r],t);Ui.top.value.copy(At.top),Ui.hor.value.copy(At.hor),Ut.fog.color.copy(At.fog),Ut.fog.density=At.fd,El.color.copy(At.hs),El.groundColor.copy(At.hg),El.intensity=At.hi+Ca*2.5,fi.color.copy(At.sun),fi.intensity=At.si,Rn.toneMappingExposure=At.ex;let i=ze.position,s=At.sp.clone().normalize();fi.position.copy(i).addScaledVector(s,120),fi.target.position.copy(i),Ni.visible=At.dv>.3,Ni.position.copy(i).addScaledVector(s,450),Ni.lookAt(i),Ni.scale.setScalar(os(26,16,At.st)),Ni.material.color.copy(At.sun).lerp(xp,.5),Pr.position.copy(Ni.position),Pr.material.color.copy(At.sun),Pr.material.opacity=os(1,.45,At.st)*At.dv,nu.material.opacity=At.st,Eu.position.copy(i),nu.position.copy(i),Lu.material.opacity=At.st*.95*(1-At.rain),Sl.color.copy(At.hor).lerp(xp,.45).multiplyScalar(At.cl),Sl.opacity=0,Ui.sd.value.copy(At.sp).normalize(),Ui.sc.value.copy(At.sun),Ui.cov.value=At.cov,Ui.gl.value=At.dv*os(1,.25,At.st),Ui.tm.value=xu.elapsedTime,Ui.cc.value.copy(Sl.color),bu.emissiveIntensity=At.lamp*1.8*Ur;for(let r of iu)r.pl&&(r.pl.intensity=At.lamp*90*Ur),r.lm.visible=At.lamp*Ur>.2;Q1(n),Aa.bumpScale=1.2+At.rain*2.5,tM(),Aa.emissive.copy(At.hor).multiplyScalar(.12*(1-At.st*.7))}var ou=new Map;Ut.traverse(n=>{for(let t of[].concat(n.material||[]))t.isMeshStandardMaterial&&t!==Aa&&t!==bu&&!ou.has(t)&&ou.set(t,{c:t.color.clone(),r:t.roughness})});var lu=new cn({color:2764588,roughness:.04,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4}),Zl=new ln(new ws(1,20),lu,64);for(let n=0;n<64;n++){let t=n<40;_n.position.set(t?L(-4.2,4.2):L(-95,95),.045,t?L(-95,75):-35+L(-2.8,2.8)),_n.rotation.set(-Yt/2,0,L(0,6)),_n.scale.set(L(.6,2.2),L(.5,1.6),1),_n.updateMatrix(),Zl.setMatrixAt(n,_n.matrix)}Zl.visible=!1;Ut.add(Zl);var li=0,yp=-1;function Q1(n){let t=Math.max(At.rain,zn.wet);if(li=os(li,t,1-Math.exp(-n*(t>li?.5:.15))),lu.emissive.copy(At.hor).multiplyScalar(.3*(1-At.st*.7)),!(Math.abs(li-yp)<.003)){yp=li;for(let[e,i]of ou)e.color.copy(i.c).multiplyScalar(1-li*(e.map===Jp||e.map===vu?.5:.3)),e.roughness=Math.max(.12,i.r*(1-.6*li));lu.opacity=Math.min(.85,li*1.1),Zl.visible=li>.05,Aa.bumpScale=1.2+li*2.5}}var Ds=new ce;[16726832,16749824,16769333,3458905,3191039,4934614,10177494].forEach((n,t)=>Ds.add(new Gt(new yr(330+t*5,2.6,6,64,Yt),new On({color:n,transparent:!0,opacity:0,fog:!1,depthWrite:!1,toneMapped:!1}))));Ut.add(Ds);function tM(){if(Ds.visible=At.rb>.02,!Ds.visible)return;let n=ze.position,t=At.sp.clone().setY(0).normalize();Ds.position.set(n.x-t.x*420,-20,n.z-t.z*420),Ds.lookAt(n.x,-20,n.z);for(let e of Ds.children)e.material.opacity=At.rb*.4}var Jl=document.createElement("canvas");Jl.width=1024;Jl.height=576;var eM=Jl.getContext("2d"),Nu=new is(Jl);Nu.colorSpace=De;var $l=document.createElement("canvas");$l.width=128;$l.height=72;var Mp=$l.getContext("2d"),Ou=64,Kl=36,ti=new ce;ti.position.set(119,246,-399);ti.scale.setScalar(5);Ut.add(ti);ti.lookAt(0,1.7,45);var xm=new cn({color:1381914,roughness:.5,metalness:.4,fog:!1});ti.add(new Gt(new Pi(Ou,Kl,2.4),xm));var Cr=new Gt(new Yn(Ou-3.2,Kl-3.2),new On({map:Nu,fog:!1,toneMapped:!1}));Cr.position.z=1.25;ti.add(Cr);var jl=new mn(new on({map:mi,color:16726570,blending:En,depthWrite:!1,transparent:!0,fog:!1,opacity:.3}));jl.scale.set(115,85,1);jl.position.z=-2;ti.add(jl);for(let n of[-1,1]){let t=It(.15,.15,14,xm,n*5,Kl/2+6,0,6,ti);t.rotation.z=-n*.5}var le={playing:!1,title:"",bars:new Array(48).fill(0),lvl:0},ci=null,wl=null,Te=null,Ge="",cu=null,bp=0,Sp="http://localhost:8765",tn=new Audio,zi=new Audio;tn.crossOrigin="anonymous";zi.preload=tn.preload="auto";for(let n of[tn,zi])n.addEventListener("playing",()=>{le.playing=!0}),n.addEventListener("pause",()=>{le.playing=!1}),n.addEventListener("ended",()=>{le.playing=!1}),n.addEventListener("error",()=>{le.playing=!1,hn("\u0985\u09A1\u09BF\u0993 \u099A\u09BE\u09B2\u09BE\u09A8\u09CB \u09AF\u09BE\u09AF\u09BC\u09A8\u09BF \u2014 \u09B2\u09BF\u0982\u0995\u099F\u09BF \u09B8\u09B0\u09BE\u09B8\u09B0\u09BF mp3 \u09AC\u09BE YouTube \u09B9\u09A4\u09C7 \u09B9\u09AC\u09C7")});var hu="";function nM(n){le.playing=!1;let t=location.protocol==="file:",e;n===101||n===150?e="\u09AD\u09BF\u09A1\u09BF\u0993\u09B0 \u09AE\u09BE\u09B2\u09BF\u0995 \u0985\u09A8\u09CD\u09AF \u09B8\u09BE\u0987\u099F\u09C7 embed \u09AC\u09A8\u09CD\u09A7 \u09B0\u09C7\u0996\u09C7\u099B\u09C7\u09A8\u0964":n===153||t&&n!==100?e=t?"\u09AB\u09BE\u0987\u09B2\u099F\u09BF \u09B8\u09B0\u09BE\u09B8\u09B0\u09BF (file://) \u0996\u09CB\u09B2\u09BE \u09B9\u09AF\u09BC\u09C7\u099B\u09C7, \u09A4\u09BE\u0987 YouTube \u09AC\u09BE\u09A7\u09BE \u09A6\u09BF\u099A\u09CD\u099B\u09C7\u0964":"YouTube \u09AA\u09CD\u09B2\u09C7\u09AF\u09BC\u09BE\u09B0 \u0995\u09A8\u09AB\u09BF\u0997 \u09A4\u09CD\u09B0\u09C1\u099F\u09BF\u0964":n===100?e="\u09AD\u09BF\u09A1\u09BF\u0993\u099F\u09BF \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u09AF\u09BC\u09A8\u09BF \u09AC\u09BE private\u0964":e="YouTube \u09AA\u09CD\u09B2\u09C7 \u0995\u09B0\u09BE \u09AF\u09BE\u09AF\u09BC\u09A8\u09BF (code "+n+")\u0964",hn("\u26A0 \u09B2\u09CB\u0995\u09BE\u09B2 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BE\u09B0 \u099A\u09BE\u09B2\u09C1 \u09A8\u09C7\u0987, \u09A4\u09BE\u0987 YouTube \u0985\u09A1\u09BF\u0993 \u0997\u09C7\u09AE\u09C7 \u0986\u09A8\u09BE \u09AF\u09BE\u099A\u09CD\u099B\u09C7 \u09A8\u09BE ("+e.replace(/।$/,"")+"). \u0995\u09B0\u09A3\u09C0\u09AF\u09BC: \u099F\u09BE\u09B0\u09CD\u09AE\u09BF\u09A8\u09BE\u09B2\u09C7 \u09E7) pip install yt-dlp \u09E8) python3 bhootfm_server.py \u099A\u09BE\u09B2\u09BE\u09A8, \u09A4\u09BE\u09B0\u09AA\u09B0 \u0985\u09CD\u09AF\u09BE\u09A1\u09CD\u09B0\u09C7\u09B8 \u09AC\u09BE\u09B0\u09C7 http://localhost:8765 \u09B2\u09BF\u0996\u09C7 \u0996\u09C1\u09B2\u09C7 \u0986\u09AC\u09BE\u09B0 \u09B2\u09BF\u0982\u0995 \u099A\u09BE\u09B2\u09BE\u09A8\u0964"),document.getElementById("tvext").style.display="inline-block"}document.getElementById("tvext").addEventListener("click",()=>{hu&&(window.open(hu,"_blank","noopener"),Ge="ext",le.title="YouTube (\u09A8\u09A4\u09C1\u09A8 \u099F\u09CD\u09AF\u09BE\u09AC\u09C7 \u099A\u09B2\u099B\u09C7)",le.playing=!0,hn("\u09A8\u09A4\u09C1\u09A8 \u099F\u09CD\u09AF\u09BE\u09AC\u09C7 \u0985\u09A1\u09BF\u0993 \u099A\u09B2\u099B\u09C7 \u2014 TV \u098F\u0996\u09BE\u09A8\u09C7 \u09B6\u09C1\u09A7\u09C1 \u0985\u09CD\u09AF\u09BE\u09A8\u09BF\u09AE\u09C7\u09B6\u09A8 \u09A6\u09C7\u0996\u09BE\u09AC\u09C7\u0964 B \u099A\u09BE\u09AA\u09B2\u09C7 TV \u09B8\u09CD\u0995\u09CD\u09B0\u09BF\u09A8 \u09A5\u09BE\u09AE\u09AC\u09C7/\u099A\u09B2\u09AC\u09C7\u0964"))});function hn(n){document.getElementById("tvmsg").textContent=n}function Na(){if(zi.muted=un,Te&&Te.mute)try{un?Te.mute():Te.unMute()}catch{}Et||(tn.muted=un)}function Ql(){Ge==="ext"&&(le.playing=!1);try{tn.pause(),zi.pause()}catch{}if(Te&&Te.pauseVideo)try{Te.pauseVideo()}catch{}}function Fu(){if(!(ci||!Et||!Ee.m))try{let n=Et.createMediaElementSource(tn);ci=Et.createAnalyser(),ci.fftSize=128,ci.smoothingTimeConstant=.8,n.connect(ci),ci.connect(Ee.m),wl=new Uint8Array(ci.frequencyBinCount)}catch{}}function iM(n){Qn=-1,cs(),Ql(),Ge="file",Fu(),tn.src=URL.createObjectURL(n),le.title=n.name.replace(/\.[^.]+$/,""),Na(),tn.play().catch(()=>hn("Play \u099A\u09BE\u09AA\u09C1\u09A8")),hn("\u099A\u09B2\u099B\u09C7: "+le.title)}var sM=n=>{let t=n.match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/);return t?t[1]:null};function Ep(){if(Te||!cu)return;let n=document.createElement("div");n.id="ytbox",n.style.cssText="position:fixed;left:-300px;bottom:0;width:200px;height:200px;pointer-events:none;opacity:.02",document.body.appendChild(n),Te=new YT.Player("ytbox",{width:200,height:200,videoId:cu,playerVars:Object.assign({autoplay:1,playsinline:1,controls:0,rel:0},/^https?:/.test(location.protocol)?{origin:location.origin}:{}),events:{onReady:t=>{t.target.playVideo(),un&&t.target.mute()},onStateChange:t=>{if(le.playing=t.data===1,t.data===1){let e=t.target.getVideoData();e&&e.title&&(le.title=e.title,hn("\u099A\u09B2\u099B\u09C7: "+e.title))}},onError:t=>nM(t.data)}})}function rM(n){if(Te&&Te.loadVideoById){Te.loadVideoById(n);return}if(cu=n,window.YT&&YT.Player)Ep();else if(!document.getElementById("ytapi")){let t=document.createElement("script");t.id="ytapi",t.src="https://www.youtube.com/iframe_api",document.head.appendChild(t),window.onYouTubeIframeAPIReady=Ep}}async function aM(n){let t;try{hn("\u0985\u09A1\u09BF\u0993 \u0986\u09A8\u09BE \u09B9\u099A\u09CD\u099B\u09C7\u2026 (\u09AA\u09CD\u09B0\u09A5\u09AE\u09AC\u09BE\u09B0 \u09E7\u09E6\u2013\u09E9\u09E6 \u09B8\u09C7\u0995\u09C7\u09A8\u09CD\u09A1 \u09B2\u09BE\u0997\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7)"),t=await(await fetch(Sp+"/prepare?id="+n)).json()}catch{return"down"}if(!t.ok)return hn("\u09B8\u09BE\u09B0\u09CD\u09AD\u09BE\u09B0 \u09A4\u09CD\u09B0\u09C1\u099F\u09BF: "+t.error),"err";Ge="file",Fu(),tn.src=Sp+"/audio?id="+n,le.title=t.title||"Bhoot FM",Na();try{await tn.play(),hn("\u099A\u09B2\u099B\u09C7: "+le.title)}catch{hn("Play/Pause \u099A\u09BE\u09AA\u09C1\u09A8 \u2014 \u09AC\u09CD\u09B0\u09BE\u0989\u099C\u09BE\u09B0 \u0985\u099F\u09CB\u09AA\u09CD\u09B2\u09C7 \u0986\u099F\u0995\u09C7\u099B\u09C7")}return"ok"}function vm(n){if(Qn=-1,n=n.trim(),!n)return;cs(),Ql();let t=sM(n);document.getElementById("tvext").style.display="none",hu=t?"https://www.youtube.com/watch?v="+t:n,t?(Ge="yt",le.title="Bhoot FM",aM(t).then(e=>{e==="down"&&(hn("\u09B2\u09CB\u0995\u09BE\u09B2 \u09B8\u09BE\u09B0\u09CD\u09AD\u09BE\u09B0 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u09AF\u09BC\u09A8\u09BF \u2014 YouTube embed \u099A\u09C7\u09B7\u09CD\u099F\u09BE \u0995\u09B0\u099B\u09BF\u2026"),rM(t))})):(Ge="url",zi.src=n,le.title=decodeURIComponent(n.split("/").pop().split("?")[0])||"Bhoot FM",Na(),zi.play().catch(()=>hn("\u099A\u09BE\u09B2\u09BE\u09A8\u09CB \u09AF\u09BE\u09AF\u09BC\u09A8\u09BF \u2014 \u09B2\u09BF\u0982\u0995 \u09A0\u09BF\u0995 \u0986\u099B\u09C7 \u0995\u09BF\u09A8\u09BE \u09A6\u09C7\u0996\u09C1\u09A8")),hn("\u09B2\u09CB\u09A1 \u09B9\u099A\u09CD\u099B\u09C7\u2026"))}function Dl(){if(cs(),Ge==="ext"){le.playing=!le.playing;return}if(Ge==="yt"&&Te&&Te.getPlayerState)Te.getPlayerState()===1?Te.pauseVideo():Te.playVideo();else{let n=Ge==="file"?tn:zi;if(!n.src)return;n.paused?n.play():n.pause()}}var Fi={on:!1,frac:0};function Tp(n){n=Math.max(0,Math.floor(n||0));let t=Math.floor(n/60),e=n%60;return t+":"+(e<10?"0":"")+e}function Bu(){return Ge==="file"?tn:Ge==="url"?zi:null}function zu(){let n=Bu();if(n)return isFinite(n.duration)&&n.duration>0?n.duration:0;if(Ge==="yt"&&Te&&Te.getDuration)try{return Te.getDuration()||0}catch{}return 0}function oM(){let n=Bu();if(n)return n.currentTime||0;if(Ge==="yt"&&Te&&Te.getCurrentTime)try{return Te.getCurrentTime()||0}catch{}return 0}function ku(n){n=Math.max(0,Math.min(1,n)),Fi.frac=n;let t=zu();if(!t)return;let e=Bu();try{e?e.currentTime=n*t:Te&&Te.seekTo&&Te.seekTo(n*t,!0)}catch{}}document.getElementById("tvplay").addEventListener("click",()=>vm(document.getElementById("tvurl").value));document.getElementById("tvurl").addEventListener("keydown",n=>{n.key==="Enter"&&vm(n.target.value)});document.getElementById("tvtog").addEventListener("click",Dl);document.getElementById("tvfile").addEventListener("change",n=>{n.target.files[0]&&iM(n.target.files[0])});addEventListener("keydown",n=>{n.target&&n.target.tagName==="INPUT"||(n.code==="KeyM"&&Na(),n.code==="KeyB"&&Dl())});var ki=[],Qn=-1,gl="",wp,lM=()=>wp||(wp=new Promise((n,t)=>{let e=indexedDB.open("bhootfm",1);e.onupgradeneeded=()=>e.result.createObjectStore("eps",{keyPath:"id"}),e.onsuccess=()=>n(e.result),e.onerror=()=>t(e.error)})),Hu=async(n,t)=>{let e=await lM();return new Promise((i,s)=>{let r=e.transaction("eps",n),a=r.objectStore("eps"),o=t(a);r.oncomplete=()=>i(o&&o.result),r.onerror=r.onabort=()=>s(r.error)})},cM=()=>Hu("readonly",n=>n.getAll()),ym=n=>Hu("readwrite",t=>t.put(n)),hM=n=>Hu("readwrite",t=>t.delete(n));function tc(){let n=document.getElementById("tvlist");if(n.innerHTML="",!ki.length){let t=document.createElement("div");t.style.cssText="font-size:12px;color:#d8e7dc",t.textContent="\u098F\u0996\u09A8\u09CB \u0995\u09CB\u09A8\u09CB \u098F\u09AA\u09BF\u09B8\u09CB\u09A1 \u09A8\u09C7\u0987 \u2014 Admin Panel \u09A5\u09C7\u0995\u09C7 \u09B2\u0997\u0987\u09A8 \u0995\u09B0\u09C7 \u0986\u09AA\u09B2\u09CB\u09A1 \u0995\u09B0\u09C1\u09A8\u0964",n.appendChild(t);return}ki.forEach((t,e)=>{let i=document.createElement("button");i.textContent=(e===Qn&&le.playing?"\u{1F50A} ":"\u25B6 ")+t.title,i.style.cssText="display:block;width:100%;text-align:left;margin:3px 0;background:"+(e===Qn?"#c4372a":"#3a1a18"),i.onclick=()=>ec(e),n.appendChild(i)})}async function Nl(){try{ki=(await cM()).sort((n,t)=>n.added-t.added)}catch{hn("\u098F\u0987 \u09AC\u09CD\u09B0\u09BE\u0989\u099C\u09BE\u09B0\u09C7 \u09B8\u09CD\u099F\u09CB\u09B0\u09C7\u099C \u09AC\u09A8\u09CD\u09A7 (private mode?) \u2014 \u09B8\u09BE\u09A7\u09BE\u09B0\u09A3 \u099F\u09CD\u09AF\u09BE\u09AC\u09C7 \u0996\u09C1\u09B2\u09C1\u09A8");return}tc(),Wu()}function ec(n){let t=ki[n];t&&(cs(),Ql(),Ge="file",Qn=n,Fu(),gl&&URL.revokeObjectURL(gl),gl=URL.createObjectURL(t.blob),tn.src=gl,le.title=t.title,Na(),tn.play().catch(()=>hn("Play/Pause \u099A\u09BE\u09AA\u09C1\u09A8 \u2014 \u09AC\u09CD\u09B0\u09BE\u0989\u099C\u09BE\u09B0 \u0985\u099F\u09CB\u09AA\u09CD\u09B2\u09C7 \u0986\u099F\u0995\u09C7\u099B\u09C7")),hn("\u099A\u09B2\u099B\u09C7: "+t.title),tc())}var Vu=()=>{ki.length&&ec((Qn+1)%ki.length)};tn.addEventListener("ended",()=>{Qn>=0&&Vu()});tn.addEventListener("playing",tc);tn.addEventListener("pause",tc);document.getElementById("tvnext").addEventListener("click",Vu);addEventListener("keydown",n=>{n.target&&n.target.tagName==="INPUT"||n.code==="KeyN"&&Vu()});var uM="633bdbe53d3ed4a52a8fef9124aeb7cd",dM="3e14f64b87e8943efd02e9e90227cea627c678cab63504dbd40ed4f2e23c02c9",fM=1e5,ve=n=>document.getElementById(n),pM=n=>Uint8Array.from(n.match(/../g).map(t=>parseInt(t,16))),mM=n=>[...new Uint8Array(n)].map(t=>t.toString(16).padStart(2,"0")).join("");async function gM(n,t){if(!(window.crypto&&crypto.subtle))throw new Error("nocrypto");let e=await crypto.subtle.importKey("raw",new TextEncoder().encode(n.trim().toLowerCase()+`
`+t),"PBKDF2",!1,["deriveBits"]);return mM(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:pM(uM),iterations:fM},e,256))===dM}var Gu=n=>{ve("admlogin").style.display=n?"none":"",ve("admpanel").style.display=n?"":"none",n?sessionStorage.setItem("bf_adm","1"):sessionStorage.removeItem("bf_adm")};ve("admbtn").onclick=()=>{ve("adm").style.display="block",Gu(sessionStorage.getItem("bf_adm")==="1"),Wu()};ve("admx").onclick=()=>{ve("adm").style.display="none"};ve("admout").onclick=()=>Gu(!1);async function Mm(){ve("admlm").textContent="";let n=!1;try{n=await gM(ve("admem").value,ve("admpw").value)}catch{ve("admlm").textContent="\u098F\u0987 \u09AC\u09CD\u09B0\u09BE\u0989\u099C\u09BE\u09B0\u09C7 \u09B2\u0997\u0987\u09A8 \u099A\u09B2\u099B\u09C7 \u09A8\u09BE \u2014 Chrome/Edge \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0 \u0995\u09B0\u09C1\u09A8";return}n?(ve("admpw").value="",Gu(!0),Wu()):ve("admlm").textContent="\u0987\u09AE\u09C7\u0987\u09B2 \u09AC\u09BE \u09AA\u09BE\u09B8\u0993\u09AF\u09BC\u09BE\u09B0\u09CD\u09A1 \u09AD\u09C1\u09B2"}ve("admlg").onclick=Mm;ve("admpw").addEventListener("keydown",n=>{n.key==="Enter"&&Mm()});var _M=n=>n>1048576?(n/1048576).toFixed(1)+" MB":Math.ceil(n/1024)+" KB";function Wu(){let n=ve("admlist");if(n){if(n.innerHTML="",!ki.length){n.textContent="\u098F\u0996\u09A8\u09CB \u0995\u09BF\u099B\u09C1 \u0986\u09AA\u09B2\u09CB\u09A1 \u09B9\u09AF\u09BC\u09A8\u09BF\u0964";return}ki.forEach((t,e)=>{let i=document.createElement("div");i.className="admep";let s=document.createElement("div"),r=document.createElement("b");r.textContent=t.title;let a=document.createElement("small");a.textContent=" \xB7 "+_M(t.size),s.append(r,a);let o=document.createElement("div"),l=(c,h,u)=>{let d=document.createElement("button");d.textContent=c,h&&(d.className=h),d.onclick=u,o.appendChild(d)};l("\u25B6 TV \u09A4\u09C7 \u099A\u09BE\u09B2\u09BE\u09A8","",()=>ec(e)),l("\u270E","g",async()=>{let c=prompt("\u09A8\u09A4\u09C1\u09A8 \u09A8\u09BE\u09AE",t.title);c&&c.trim()&&(t.title=c.trim().slice(0,150),await ym(t),Nl())}),l("\u{1F5D1}","d",async()=>{confirm('"'+t.title+'" \u09AE\u09C1\u099B\u09C7 \u09AB\u09C7\u09B2\u09AC\u09C7\u09A8?')&&(await hM(t.id),e===Qn&&(Ql(),Qn=-1),Nl())}),i.append(s,o),n.appendChild(i)})}}ve("admup").onclick=async()=>{let n=[...ve("admfi").files],t=ve("admum");if(!n.length){t.style.color="#ff8a7a",t.textContent="\u0986\u0997\u09C7 \u09AB\u09BE\u0987\u09B2 \u09AC\u09BE\u099B\u09C1\u09A8";return}ve("admup").disabled=!0,ve("admbar").style.display="block";let e=0;try{for(let i of n){t.style.color="#f3e6e2",t.textContent="\u09B8\u09C7\u09AD \u09B9\u099A\u09CD\u099B\u09C7: "+i.name;let s=n.length===1&&ve("admtt").value.trim()||i.name.replace(/\.[^.]+$/,"");await ym({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),title:s.slice(0,150),blob:i,size:i.size,added:Date.now()+e,type:i.type}),e++,ve("admbi").style.width=e/n.length*100+"%"}t.style.color="#8fe0a0",t.textContent="\u2705 "+e+"\u099F\u09BF \u0985\u09A1\u09BF\u0993 \u09B8\u09C7\u09AD \u09B9\u09AF\u09BC\u09C7\u099B\u09C7 \u2014 \u0997\u09C7\u09AE\u09C7\u09B0 \u099F\u09BF\u09AD\u09BF \u09A4\u09BE\u09B2\u09BF\u0995\u09BE\u09AF\u09BC \u09A6\u09C7\u0996\u09BE \u09AF\u09BE\u09AC\u09C7",ve("admfi").value="",ve("admtt").value=""}catch{t.style.color="#ff8a7a",t.textContent="\u09B8\u09C7\u09AD \u0995\u09B0\u09BE \u09AF\u09BE\u09AF\u09BC\u09A8\u09BF (\u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09B6\u09C7\u09B7 \u09AC\u09BE private mode?)"}ve("admup").disabled=!1,setTimeout(()=>{ve("admbar").style.display="none",ve("admbi").style.width="0"},800),Nl()};Nl();function xM(n){let i=eM;if(i.fillStyle="#07080c",i.fillRect(0,0,1024,576),le.playing){let c=i.createLinearGradient(0,0,0,576);c.addColorStop(0,"#1a0606"),c.addColorStop(1,"#050205"),i.fillStyle=c,i.fillRect(0,0,1024,576)}else{let c=Mp.createImageData(128,72),h=c.data;for(let u=0;u<h.length;u+=4){let d=Math.random()*150;h[u]=h[u+1]=h[u+2]=d,h[u+3]=255}Mp.putImageData(c,0,0),i.globalAlpha=.5,i.imageSmoothingEnabled=!1,i.drawImage($l,0,0,1024,576),i.globalAlpha=1}let s=0,r=le.bars.length;if(le.playing){Ge==="file"&&ci&&ci.getByteFrequencyData(wl);for(let c=0;c<r;c++){let h;Ge==="file"&&ci?h=wl[Math.floor(c/r*wl.length*.8)]/255:h=(.25+.5*Math.abs(Math.sin(n*2.1+c*.7)*Math.sin(n*.9+c*.31)))*(.7+.3*Math.sin(n*5+c)),le.bars[c]+=(h-le.bars[c])*.35,s+=le.bars[c]}}else for(let c=0;c<r;c++)le.bars[c]*=.85;le.lvl=s/r;let a=1024/r;for(let c=0;c<r;c++){let h=le.bars[c]*190;i.fillStyle=`rgba(255,${60+c*2},50,.85)`,i.fillRect(c*a+3,576-h-76,a-6,h)}i.textAlign="center",i.shadowColor="#ff2a1a",i.shadowBlur=30,i.fillStyle="#ff4a38",i.font='bold 130px "Arial Black",Impact,sans-serif',i.fillText("BHOOT FM",1024/2,200),i.shadowBlur=0,i.font="60px sans-serif",i.fillText("\u{1F47B}",1024/2,115),i.fillStyle="#ffe3d6",i.font='bold 34px "Noto Sans Bengali","Segoe UI",sans-serif';let o=le.playing?le.title:"";o.length>44&&(o=o.slice(0,43)+"\u2026"),le.playing?(i.fillText(o,1024/2,262),Math.sin(n*4)>0&&(i.fillStyle="#ff5040",i.font="bold 30px sans-serif",i.fillText("\u25CF NOW PLAYING",1024/2,312))):(i.font='30px "Noto Sans Bengali","Segoe UI",sans-serif',i.fillStyle="#ffd7c8",i.fillText("ESC \u099A\u09C7\u09AA\u09C7 \u09AE\u09C7\u09A8\u09C1 \u09A5\u09C7\u0995\u09C7 \u09B2\u09BF\u0982\u0995 / \u0985\u09A1\u09BF\u0993 \u09A6\u09BF\u09A8 \xB7 B = play",1024/2,262));{let c=zu();if(c>0){let f=Fi.on?Fi.frac:Math.min(1,oM()/c),g=60+904*f;i.fillStyle="rgba(255,255,255,.14)",i.fillRect(0,506,1024,66),i.fillStyle="rgba(255,255,255,.28)",i.fillRect(60,530,904,12),i.fillStyle="#ff4a38",i.fillRect(60,530,g-60,12),i.beginPath(),i.arc(g,536,Fi.on?20:15,0,6.283),i.fillStyle=Fi.on?"#ffd27a":"#fff",i.fill(),i.font="bold 24px sans-serif",i.fillStyle="#ffe3d6",i.textAlign="left",i.fillText(Tp(f*c),60,520),i.textAlign="right",i.fillText(Tp(c),964,520),i.textAlign="center",i.fillStyle="#ffffff99",i.font='20px "Noto Sans Bengali",sans-serif',i.fillText("\u0995\u09CD\u09B2\u09BF\u0995 \u0995\u09B0\u09C7 \u09A7\u09B0\u09C7 \u099F\u09BE\u09A8\u09C1\u09A8",1024/2,520)}}i.fillStyle="rgba(0,0,0,.16)";for(let c=0;c<576;c+=4)i.fillRect(0,c,1024,2);let l=i.createRadialGradient(1024/2,576/2,576*.35,1024/2,576/2,576*.85);l.addColorStop(0,"rgba(0,0,0,0)"),l.addColorStop(1,"rgba(0,0,0,.55)"),i.fillStyle=l,i.fillRect(0,0,1024,576),Nu.needsUpdate=!0}function vM(n){bM(),ti.position.y=246+Math.sin(n*.4)*2.5,jl.material.opacity=.22+le.lvl*.5,n-bp>1/24&&(bp=n,xM(n))}var yn=new pl(ze,Rn.domElement),Oa=document.getElementById("start"),Xu=document.getElementById("s1"),qu=document.getElementById("s2");document.getElementById("enter").addEventListener("click",()=>{cs(),Xu.style.display="none",qu.style.display="block"});document.getElementById("godrag").addEventListener("click",()=>{cs(),Pm(),Cm()});document.getElementById("go").addEventListener("click",()=>{if(cs(),nc)Cm();else try{yn.lock()}catch{Oa.style.display="none"}});yn.addEventListener("lock",()=>{Oa.style.display="none",Yl()});yn.addEventListener("unlock",()=>{Oa.style.display="flex",Xu.style.display="none",qu.style.display="block",Yl()});addEventListener("wheel",n=>{yn.isLocked&&zn===Qe[6]&&(Ra(jn-Math.sign(n.deltaY)*.05,1),n.preventDefault())},{passive:!1});var Jn={};addEventListener("keydown",n=>{n.target&&n.target.tagName==="INPUT"||(Jn[n.code]=!0,n.code>="Digit1"&&n.code<="Digit7"&&Dr(+n.code.slice(5)-1),n.code==="KeyT"&&Dr((Qe.indexOf(zn)+1)%Qe.length),n.code==="KeyM"&&(un=!un,Ee.m&&(Ee.m.gain.value=un?0:.6)))});addEventListener("keyup",n=>Jn[n.code]=!1);var nc=matchMedia("(pointer:coarse)").matches||/[?&]touch=1/.test(location.search),Os=!1,va=0,ya=0,Ol=!1,Ea=!1,uu=!1,Ap="",ls={x:0,y:0},bm=document.createElement("style");bm.textContent=`
#ttoast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:6;background:#000000cc;color:#fff;padding:10px 16px;border-radius:20px;font-size:14px;display:none;max-width:88vw;text-align:center}
body.touch #start{overflow:auto;align-items:flex-start}body.touch #panel{margin:auto;max-width:94vw;box-sizing:border-box}
body.touch #help,body.touch #title{display:none}
#tl{position:fixed;inset:0;z-index:3;touch-action:none;display:none;-webkit-user-select:none;user-select:none}
.tb{position:fixed;z-index:4;display:none;-webkit-user-select:none;user-select:none;touch-action:none;color:#fff;-webkit-tap-highlight-color:transparent}
#tjoy{left:max(22px,env(safe-area-inset-left));bottom:26px;width:130px;height:130px;border-radius:50%;background:#ffffff1f;border:2px solid #ffffff55}
#tknob{position:absolute;left:39px;top:39px;width:52px;height:52px;border-radius:50%;background:#ffffffb0;pointer-events:none}
#tjump,#trun,#tmenu,#twx{align-items:center;justify-content:center;border:2px solid #ffffff66;background:#ffffff26;border-radius:50%}
#tjump{right:max(26px,env(safe-area-inset-right));bottom:44px;width:72px;height:72px;font-size:28px}
#trun{right:112px;bottom:30px;width:56px;height:56px;font-size:24px}#trun.on{background:#ffb74dd0}
#tmenu,#twx{top:12px;width:44px;height:44px;font-size:20px;border-radius:12px;background:#07150ccc}
#tmenu{left:50%;margin-left:-50px}#twx{left:50%;margin-left:6px}
#tmood{left:50%;transform:translateX(-50%);bottom:24px;width:min(38vw,280px);display:none;align-items:center;gap:8px;padding:8px 14px;border-radius:26px;background:#07150ccc;border:1px solid #ffffff55;font-size:20px;touch-action:auto}#tmood input{flex:1;min-width:0;height:34px;touch-action:pan-x;accent-color:#d8a34c}
#ttv{left:50%;top:66px;transform:translateX(-50%);padding:11px 18px;border-radius:26px;background:#c4372add;border:1px solid #ffb0a2;font-size:16px;font-weight:700;white-space:nowrap}`;document.head.appendChild(bm);var Di=(n,t,e)=>{let i=document.createElement("div");return i.id=n,i.className=t,e&&(i.innerHTML=e),document.body.appendChild(i),i},Wh=Di("ttoast",""),Rp=0;Di("tmood","tb",'<span>\u{1F311}</span><input type="range" id="tmoodr" min="0" max="100" value="'+Math.round(jn*100)+'"><span>\u{1F305}</span><b id="tmv" style="font-size:13px;min-width:36px;text-align:right">'+Math.round(jn*100)+"%</b>");document.getElementById("tmoodr").addEventListener("input",n=>Ra(n.target.value/100));function Yu(n){Wh.textContent=n,Wh.style.display="block",clearTimeout(Rp),Rp=setTimeout(()=>{Wh.style.display="none"},2800)}var Fl=new cl,Cp=new P,Pp=new P;function du(){if(cs(),le.playing){Dl();return}if(Ge==="yt"?Te:Ge==="ext"?1:Ge==="file"?tn.src:Ge==="url"?zi.src:""){Dl();return}if(ki.length){ec(Qn>=0?Qn:0);return}Yu("\u0986\u0997\u09C7 \u09AE\u09C7\u09A8\u09C1 \u09A5\u09C7\u0995\u09C7 Admin Panel \u098F \u0985\u09A1\u09BF\u0993 \u0986\u09AA\u09B2\u09CB\u09A1 \u0995\u09B0\u09C1\u09A8")}var Lp=new Gn,Ip=new P,Up=new P,_l=new P;function Zu(n,t){return Fl.setFromCamera(new lt(n,t),ze),Cr.updateWorldMatrix(!0,!1),Up.set(0,0,1).transformDirection(Cr.matrixWorld),Ip.setFromMatrixPosition(Cr.matrixWorld),Lp.setFromNormalAndCoplanarPoint(Up,Ip),Fl.ray.intersectPlane(Lp,_l)?(Cr.worldToLocal(_l),{u:_l.x/(Ou-3.2)+.5,v:_l.y/(Kl-3.2)+.5}):null}var Sm=n=>(n*1024-60)/904;function Ju(n,t){if(!zu())return!1;let e=Zu(n,t);return!!e&&e.u>-.03&&e.u<1.03&&(1-e.v)*576>=478&&e.v>=-.02}function Em(n,t){let e=Zu(n,t);Fi.on=!0,e&&ku(Sm(e.u))}function yM(n,t){let e=Zu(n,t);e&&ku(Sm(e.u))}var Bl=!1,Tm=1;Rn.domElement.addEventListener("mousedown",n=>{n.button!==0||!yn.isLocked||!Ju(0,0)||(Bl=!0,Tm=yn.pointerSpeed,yn.pointerSpeed=0,Em(0,0))});document.addEventListener("mousemove",n=>{Bl&&ku(Fi.frac+n.movementX/700)});document.addEventListener("mouseup",()=>{Bl&&(Bl=!1,Fi.on=!1,yn.pointerSpeed=Tm)});function wm(n,t){return Fl.setFromCamera(new lt(n,t),ze),Fl.intersectObjects(ti.children.filter(e=>e.isMesh),!1).length>0}Rn.domElement.addEventListener("click",()=>{yn.isLocked&&wm(0,0)&&!Ju(0,0)&&du()});addEventListener("keydown",n=>{n.target&&n.target.tagName==="INPUT"||n.code==="Space"&&(yn.isLocked||Os)&&(Ol=!0,n.preventDefault())});var La=null,ss=null,Am=[];function Rm(n){ss.style.display=n?"block":"none",Am.forEach(([t,e])=>{t.style.display=n?e:"none"}),Yl(),n||(La.style.display="none",uu=!1)}function Cm(){Os=!0,Oa.style.display="none",Rm(!0);try{let n=document.documentElement,t=(n.requestFullscreen||n.webkitRequestFullscreen||(()=>0)).call(n);t&&t.catch&&t.catch(()=>{}),screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})}catch{}}function MM(){Os=!1,ls.x=ls.y=0,Ea=!1,Rm(!1),Oa.style.display="flex",Xu.style.display="none",qu.style.display="block"}function bM(){if(!nc||!Os)return;ze.getWorldDirection(Pp),Cp.copy(ti.position).sub(ze.position).normalize();let n=Pp.dot(Cp)>.9;if(n!==uu&&(uu=n,La.style.display=n?"block":"none"),n){let t=(le.playing?"\u23F8 \u09A5\u09BE\u09AE\u09BE\u09A8":"\u25B6 \u099A\u09BE\u09B2\u09BE\u09A8")+" \xB7 BHOOT FM";t!==Ap&&(Ap=t,La.textContent=t)}}var Dp=!1;function Pm(){if(Dp)return;Dp=!0,nc=!0,document.body.classList.add("touch"),document.querySelectorAll("#start p").forEach(v=>{v.style.fontSize==="12px"&&(v.textContent="\u09AC\u09BE\u0981 \u09A6\u09BF\u0995\u09C7 \u099C\u09AF\u09BC\u09B8\u09CD\u099F\u09BF\u0995 \u2014 \u09B9\u09BE\u0981\u099F\u09BE \xB7 \u09B8\u09CD\u0995\u09CD\u09B0\u09BF\u09A8\u09C7 \u0986\u0999\u09C1\u09B2 \u099F\u09C7\u09A8\u09C7 \u2014 \u09A4\u09BE\u0995\u09BE\u09A8\u09CB \xB7 \u2B06 \u09B2\u09BE\u09AB \xB7 \u{1F3C3} \u09A6\u09CC\u09A1\u09BC \xB7 \u0986\u0995\u09BE\u09B6\u09C7\u09B0 TV \u098F\u09B0 \u09A6\u09BF\u0995\u09C7 \u09A4\u09BE\u0995\u09BF\u09AF\u09BC\u09C7 \u099F\u09CD\u09AF\u09BE\u09AA \u2014 \u0985\u09A1\u09BF\u0993 \u099A\u09BE\u09B2\u09C1/\u09AC\u09A8\u09CD\u09A7")}),ss=Di("tl","");let n=Di("tjoy","tb",'<div id="tknob"></div>'),t=Di("tjump","tb","\u2B06"),e=Di("trun","tb","\u{1F3C3}"),i=Di("tmenu","tb","\u2630"),s=Di("twx","tb","\u{1F326}");La=Di("ttv","tb",""),Am=[[n,"block"],[t,"flex"],[e,"flex"],[i,"flex"],[s,"flex"]];let r=document.getElementById("tknob"),a=null,o=v=>{let _=n.getBoundingClientRect(),S=_.left+_.width/2,A=_.top+_.height/2,T=v.clientX-S,R=v.clientY-A,O=48,b=Math.hypot(T,R);b>O&&(T*=O/b,R*=O/b),r.style.transform="translate("+T+"px,"+R+"px)";let E=T/O,B=-R/O;Math.hypot(E,B)<.15&&(E=B=0),ls.x=E,ls.y=B};n.addEventListener("pointerdown",v=>{a=v.pointerId,n.setPointerCapture(a),o(v),v.preventDefault()}),n.addEventListener("pointermove",v=>{v.pointerId===a&&o(v)});let l=v=>{v.pointerId===a&&(a=null,ls.x=ls.y=0,r.style.transform="")};n.addEventListener("pointerup",l),n.addEventListener("pointercancel",l),t.addEventListener("pointerdown",v=>{Ol=!0,v.preventDefault()}),e.addEventListener("pointerdown",v=>{Ea=!Ea,e.classList.toggle("on",Ea),v.preventDefault()}),i.addEventListener("pointerdown",v=>{MM(),v.preventDefault()}),s.addEventListener("pointerdown",v=>{Dr((Qe.indexOf(zn)+1)%Qe.length),v.preventDefault()}),La.addEventListener("pointerdown",v=>{du(),v.preventDefault()});let c=new es(0,0,0,"YXZ"),h=null,u=0,d=0,f=0,g=0,x=!1,m=v=>[v.clientX/innerWidth*2-1,-(v.clientY/innerHeight)*2+1];ss.addEventListener("pointerdown",v=>{if(h!==null)return;h=v.pointerId,ss.setPointerCapture(h),u=v.clientX,d=v.clientY,f=performance.now(),g=0,x=!1;let[_,S]=m(v);Ju(_,S)&&(x=!0,Em(_,S))}),ss.addEventListener("pointermove",v=>{if(v.pointerId!==h)return;if(x){let[A,T]=m(v);yM(A,T);return}let _=v.clientX-u,S=v.clientY-d;u=v.clientX,d=v.clientY,g+=Math.abs(_)+Math.abs(S),c.setFromQuaternion(ze.quaternion),c.y-=_*.0045,c.x=Math.max(-1.45,Math.min(1.45,c.x-S*.0045)),ze.quaternion.setFromEuler(c)});let p=v=>{if(v.pointerId===h){if(h=null,x){x=!1,Fi.on=!1;return}v.type==="pointerup"&&g<14&&performance.now()-f<400&&wm(v.clientX/innerWidth*2-1,-(v.clientY/innerHeight)*2+1)&&du()}};ss.addEventListener("pointerup",p),ss.addEventListener("pointercancel",p),ss.addEventListener("contextmenu",v=>v.preventDefault())}nc&&Pm();var Ir=new ce;Ut.add(Ir);var He=0,Np=0,Xh=0,Op=!1,zl=Math.PI/180,Ma=(n,t,e)=>[Math.sin(n*zl)*t,e,-Math.cos(n*zl)*t];function hs(n,t,e,i,s=Ir){let r=document.createElement("canvas");r.width=e,r.height=i;let a=new is(r);a.colorSpace=De;let o=new mn(new on({map:a,transparent:!0,depthWrite:!1,fog:!1,opacity:0}));return o.scale.set(n,t,1),o.renderOrder=3,s.add(o),{s:o,g:r.getContext("2d"),t:a,w:e,h:i}}var xl=hs(135,180,384,512),vl=hs(130,81,512,320),Is=hs(210,66,1024,320),yl=hs(20,60,128,384),Ml=hs(200,62,512,160);function us(n,t=.55){let e=n.g;e.filter="none",e.save(),e.globalCompositeOperation="destination-in",e.translate(n.w/2,n.h/2),e.scale(n.w/2,n.h/2);let i=e.createRadialGradient(0,0,0,0,0,1);i.addColorStop(0,"#fff"),i.addColorStop(t,"#fff"),i.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=i,e.fillRect(-1,-1,2,2),e.restore(),n.t.needsUpdate=!0}function SM(n,t){let e=n.g,i=192,s=292,r=Math.sin(t*1.1);e.clearRect(0,0,384,512),e.filter="blur(.6px)",e.lineCap="round";let a=e.createRadialGradient(i,330,4,i,330,150);a.addColorStop(0,"rgba(190,205,255,.30)"),a.addColorStop(1,"rgba(190,205,255,0)"),e.fillStyle=a,e.beginPath(),e.arc(i,330,150,0,6.283),e.fill(),e.fillStyle="#05070e",e.beginPath(),e.moveTo(10,512),e.bezierCurveTo(70,470,120,448,160,424),e.lineTo(186,408),e.lineTo(198,408),e.lineTo(226,424),e.bezierCurveTo(270,448,320,470,374,512),e.fill();for(let o=0;o<64;o++){let l=o/63-.5,c=210+o*37%11*14,h=Math.sin(t*1.2+o*.5)*20,u=Math.sin(t*.7+o*.9)*14;e.strokeStyle="rgba(1,2,6,"+(.55+.4*(o*13%5)/4)+")",e.lineWidth=2+o%4,e.beginPath(),e.moveTo(i+l*18,s-8),e.bezierCurveTo(i+l*70+h*.5,s+c*.25,i+l*130+h+40,s+c*.6,i+l*170+h*1.4+u+60,s+c),e.stroke()}a=e.createLinearGradient(0,s+16,0,410),a.addColorStop(0,"#f6f8ff"),a.addColorStop(1,"rgba(150,162,210,.85)"),e.fillStyle=a,e.beginPath(),e.moveTo(i-11,s+16),e.lineTo(i+11,s+16);for(let o=0;o<=1;o+=.1)e.lineTo(i+11+o*30+Math.sin(t*2+o*5)*3*o+r*3*o,s+16+o*100);for(let o=1;o>=0;o-=.1)e.lineTo(i-11-o*30+Math.sin(t*2.3+o*5)*3*o+r*3*o,s+16+o*100);e.fill(),e.strokeStyle="rgba(120,130,180,.35)",e.lineWidth=1;for(let o=-2;o<=2;o++)e.beginPath(),e.moveTo(i+o*3,s+20),e.lineTo(i+o*11+r*2,s+114),e.stroke();e.fillStyle="rgba(235,240,255,.7)",e.beginPath(),e.moveTo(i+8,s+20),e.bezierCurveTo(i+60,s+8+Math.sin(t*2)*10,i+100,s+44+Math.sin(t*2.4)*14,i+140+Math.sin(t*1.7)*12,s+34+Math.sin(t*1.9)*16),e.bezierCurveTo(i+100,s+70,i+50,s+46,i+8,s+48),e.fill(),e.fillStyle="#e6eafb",e.beginPath(),e.ellipse(i,s,9,12,0,0,6.283),e.fill(),e.fillStyle="#020307",e.beginPath(),e.ellipse(i,s-3,11,11,0,Math.PI,6.283),e.fill(),e.lineWidth=3,e.strokeStyle="#020307";for(let o of[-1,1])e.beginPath(),e.moveTo(i+o*9,s-4),e.quadraticCurveTo(i+o*13,s+14,i+o*15+r*2,s+44),e.stroke();Math.sin(t*.45)>.93&&(e.fillStyle="#ff2a1a",e.fillRect(i-5,s+1,3,2),e.fillRect(i+3,s+1,3,2)),us(n)}function EM(n,t){let e=n.g;e.clearRect(0,0,512,320),e.filter="blur(.7px)";let i=e.createRadialGradient(256,230,10,256,230,230);i.addColorStop(0,"rgba(80,66,125,.45)"),i.addColorStop(1,"rgba(80,66,125,0)"),e.fillStyle=i,e.fillRect(0,0,512,320),e.fillStyle="#0a0a18",e.fillRect(90,196,332,64);for(let[r,a,o]of[[110,150,30],[160,120,26],[352,120,26],[402,150,30],[205,106,24],[307,106,24]]){e.fillStyle="#0a0a18",e.fillRect(r-o/2,a,o,260-a),e.beginPath(),e.moveTo(r-o/2-4,a),e.lineTo(r,a-32),e.lineTo(r+o/2+4,a),e.fill(),e.fillStyle="#7a1424",e.beginPath(),e.moveTo(r,a-32),e.lineTo(r+20+Math.sin(t*4+r)*5,a-27+Math.sin(t*5+r)*3),e.lineTo(r,a-22),e.fill();for(let l=0;l<3;l++)Math.sin(t*2.5+r*7+l*3)>-.5&&(e.fillStyle="rgba(255,179,71,.85)",e.fillRect(r-2,a+14+l*24,4,8))}i=e.createRadialGradient(256,222,3,256,222,60),i.addColorStop(0,"rgba(255,200,100,.8)"),i.addColorStop(1,"rgba(255,170,60,0)"),e.fillStyle=i,e.beginPath(),e.moveTo(234,260),e.lineTo(234,196),e.arc(256,196,22,Math.PI,0),e.lineTo(278,260),e.fill(),e.fillStyle="#05050a",e.fillRect(250,214,12,28),e.beginPath(),e.arc(256,209,5,0,6.283),e.fill(),e.fillStyle="#ffd24a";for(let r=-1;r<=1;r++)e.beginPath(),e.moveTo(252+r*4,206),e.lineTo(254+r*4,199),e.lineTo(256+r*4,206),e.fill();let s=Math.sin(t*.8)*.6;e.strokeStyle="#05050a",e.lineWidth=2.5,e.beginPath(),e.moveTo(261,220),e.lineTo(261+Math.cos(s)*13,220-Math.abs(Math.sin(s))*16-3),e.stroke(),e.fillStyle="#05050a";for(let r=0;r<9;r++){if(r==4)continue;let a=216+r*10,o=12+r%3*2,l=262-o+Math.sin(t*1.5+r)*1.5;e.fillRect(a-2,l,4,o),e.beginPath(),e.arc(a,l-2,2.6,0,6.283),e.fill()}for(let r=0;r<6;r++){let a=90+(t*10+r*60)%332;e.fillRect(a,187,3,9),e.fillRect(a+4,178,1,18)}for(let r of[104,408]){let a=.8+.4*Math.sin(t*9+r);e.fillStyle="rgba(255,140,40,.85)",e.beginPath(),e.ellipse(r,190,2.5*a,6*a,0,0,6.283),e.fill()}for(let r=0;r<5;r++){let a=90+r*85+Math.sin(t*.2+r)*14;i=e.createRadialGradient(a,255,2,a,255,55),i.addColorStop(0,"rgba(120,115,170,.4)"),i.addColorStop(1,"rgba(120,115,170,0)"),e.fillStyle=i,e.fillRect(a-55,200,110,110)}us(n)}function qh(n,t,e,i,s){n.save(),n.translate(t,e+Math.sin(s*2)*2*i),n.rotate(-.1),n.scale(i,i);let r=n.createLinearGradient(-24,0,46,0);r.addColorStop(0,"rgba(215,225,255,.55)"),r.addColorStop(1,"rgba(245,248,255,.95)"),n.fillStyle=r,n.strokeStyle=r,n.lineCap="round",n.lineJoin="round";for(let a=0;a<5;a++)n.globalAlpha=.5-a*.07,n.lineWidth=3-a*.4,n.beginPath(),n.moveTo(-21,-8),n.bezierCurveTo(-34,-10+a*3+Math.sin(s+a)*4,-48,-4+a*4+Math.sin(s*1.2+a)*6,-66-a*5,2+a*4+Math.sin(s*.9+a)*7),n.stroke();for(let a=0;a<4;a++)n.globalAlpha=.45-a*.07,n.lineWidth=2.4,n.beginPath(),n.moveTo(26-a*2,-32+a*4),n.bezierCurveTo(16-a*3,-34+a*4+Math.sin(s+a)*3,6,-30+a*3+Math.sin(s+a*1.3)*4,-8-a*4,-26+a*4+Math.sin(s+a)*5),n.stroke();n.globalAlpha=1,n.beginPath(),n.moveTo(-22,-2),n.bezierCurveTo(-23,-13,-8,-15,4,-13),n.lineTo(10,-15),n.bezierCurveTo(16,-21,22,-30,28,-35),n.lineTo(31,-39),n.lineTo(33,-34),n.bezierCurveTo(38,-28,44,-22,47,-17),n.lineTo(44,-13),n.bezierCurveTo(38,-17,34,-20,30,-22),n.bezierCurveTo(26,-16,22,-8,16,0),n.bezierCurveTo(8,8,-8,8,-16,4),n.closePath(),n.fill(),n.lineWidth=4.2;for(let[a,o]of[[13,0],[9,1],[-14,2.4],[-19,3.4]]){let l=Math.sin(s+o),c=a+Math.sin(l)*11,h=5+Math.cos(l)*9,u=l-.9+Math.sin(s+o+1)*.5;n.beginPath(),n.moveTo(a,3),n.lineTo(c,h),n.lineTo(c+Math.sin(u)*10,h+Math.cos(u)*8),n.stroke()}n.restore()}function TM(n,t){let e=n.g;e.clearRect(0,0,1024,320),e.filter="blur(.4px)",e.save(),e.scale(2,2),n.dir<0&&(e.translate(512,0),e.scale(-1,1));let i=t*9,s=e.createRadialGradient(256,88,5,256,88,230);s.addColorStop(0,"rgba(190,205,255,.28)"),s.addColorStop(1,"rgba(190,205,255,0)"),e.fillStyle=s,e.fillRect(0,0,512,160),qh(e,385,122,1.7,i),qh(e,255,102,1.45,i+1.3),qh(e,125,126,1.6,i+2.1),e.restore(),us(n,.82)}function wM(n,t){let e=n.g,i=Math.sin(t*.9)*6;e.clearRect(0,0,128,384),e.filter="blur(.7px)";let s=e.createRadialGradient(64,150,4,64,150,70);s.addColorStop(0,"rgba(120,100,170,.25)"),s.addColorStop(1,"rgba(120,100,170,0)"),e.fillStyle=s,e.fillRect(0,60,128,200),e.fillStyle="#010105",e.strokeStyle="#010105",e.lineCap="round",e.beginPath(),e.ellipse(64+i*.3,50,14,20,0,0,6.283),e.fill(),e.fillRect(61+i*.3,66,6,26),e.beginPath(),e.moveTo(46+i*.2,92),e.lineTo(82+i*.2,92),e.lineTo(72+i,210),e.lineTo(56+i,210),e.fill();for(let r of[-1,1]){e.lineWidth=6,e.beginPath(),e.moveTo(64+r*17,96),e.bezierCurveTo(64+r*44+i*2,150,64+r*50+i*3,250,64+r*(40+Math.sin(t*1.7)*8),320),e.stroke(),e.lineWidth=2;for(let a=-2;a<=2;a++)e.beginPath(),e.moveTo(64+r*40,320),e.lineTo(64+r*(40+a*3),340-Math.abs(a)*3),e.stroke()}e.lineWidth=4;for(let r=0;r<5;r++)e.beginPath(),e.moveTo(58+r*3+i,205),e.quadraticCurveTo(50+r*6+i*2,270,60+r*5+Math.sin(t*1.5+r)*10,350),e.stroke();e.fillStyle="rgba(255,255,230,.95)",e.beginPath(),e.arc(58+i*.3,48,2.2,0,6.283),e.arc(70+i*.3,48,2.2,0,6.283),e.fill(),us(n)}function AM(n,t){let e=n.g;e.clearRect(0,0,512,160),e.filter="blur(.4px)",e.lineCap="round";for(let i=0;i<14;i++){let s=(i*61+t*18)%560-24,r=70+Math.sin(t*.9+i)*26+i*13%56,a=Math.sin(t*13+i)*7;for(let[o,l]of[["rgba(130,150,210,.3)",5],["rgba(6,8,16,.95)",3]])e.strokeStyle=o,e.lineWidth=l,e.beginPath(),e.moveTo(s-10,r-a),e.quadraticCurveTo(s-4,r-a*.2-3,s,r),e.quadraticCurveTo(s+4,r-a*.2-3,s+10,r-a),e.stroke()}us(n)}var Cn=new ce;Ut.add(Cn);Cn.visible=!1;var rs=new ce;Ut.add(rs);var ic=[];(function(){function n(C,F,st){var Q=C.onBeforeCompile;C.onBeforeCompile=function(M,y){Q&&Q.call(C,M,y),M.vertexShader=M.vertexShader.replace("#include <fog_vertex>",`#include <fog_vertex>
#ifdef USE_FOG
vFogDepth*=`+F+`;
#endif`)},C.customProgramCacheKey=function(){return"fogLite"+F+st},C.needsUpdate=!0}var t=(function(){var C=11;return function(){return(C=C*16807%2147483647)/2147483647}})(),e=function(C,F){return C+(F-C)*t()},i=new P(0,1,0),s=new Ce,r=new Ft;function a(C,F,st,Q,M,y){var N=document.createElement("canvas");N.width=C,N.height=F,st(N.getContext("2d"),C,F);var J=new is(N);return J.wrapS=J.wrapT=gr,J.repeat.set(Q||1,M||1),J.anisotropy=8,y!==!1&&(J.colorSpace=De),J}function o(C,F,st,Q,M,y,N,J){for(var tt=0;tt<Q;tt++)C.globalAlpha=J,C.fillStyle=M[t()*M.length|0],C.beginPath(),C.arc(t()*F,t()*st,e(y,N),0,6.283),C.fill();C.globalAlpha=1}var l=a(256,256,function(C,F,st){C.fillStyle="#3d332a",C.fillRect(0,0,F,st),o(C,F,st,350,["#2a221b","#4d4337","#5a5246"],3,14,.35);for(var Q=0;Q<220;Q++){C.strokeStyle=t()<.6?"#1c1612":"#6a6153",C.globalAlpha=.55,C.lineWidth=e(1,5);var M=t()*F;C.beginPath(),C.moveTo(M,0),C.bezierCurveTo(M+e(-10,10),st*.3,M+e(-10,10),st*.65,M+e(-6,6),st),C.stroke()}C.globalAlpha=1,o(C,F,st,60,["#6d7a58","#8a8f78"],4,16,.28),o(C,F,st,60,["#3b4a26","#2f3b20"],5,20,.4)},4,4),c=a(512,512,function(C,F,st){var Q,M,y;C.save(),C.beginPath(),C.moveTo(256,478),C.bezierCurveTo(440,440,452,170,256,12),C.bezierCurveTo(60,170,72,440,256,478),C.closePath(),M=C.createLinearGradient(0,478,0,12),M.addColorStop(0,"#2d5a1f"),M.addColorStop(.5,"#3f7d2a"),M.addColorStop(1,"#5f9a3a"),C.fillStyle=M,C.fill(),C.clip();var N=C.createLinearGradient(60,0,452,0);for(N.addColorStop(0,"rgba(10,40,10,.35)"),N.addColorStop(.5,"rgba(120,180,70,.12)"),N.addColorStop(1,"rgba(10,40,10,.35)"),C.fillStyle=N,C.fillRect(0,0,F,st),o(C,F,st,160,["#2a5a1c","#5d9a38","#4a8a2c","#7aa63e"],6,26,.22),C.lineWidth=1,Q=0;Q<500;Q++){var J=t()*F,tt=t()*st,et=t()*6.28,vt=e(8,26);C.strokeStyle=t()<.5?"rgba(190,225,130,.22)":"rgba(15,50,15,.2)",C.beginPath(),C.moveTo(J,tt),C.lineTo(J+Math.cos(et)*vt,tt+Math.sin(et)*vt),C.stroke()}for(Q=0;Q<10;Q++){var ct=Q/10,gt=440-ct*330,bt=135*Math.sin(Math.PI*(ct*.8+.12))+16;for(y=-1;y<=1;y+=2)C.strokeStyle="rgba(205,230,150,.62)",C.lineWidth=3-ct*1.8,C.beginPath(),C.moveTo(256,gt),C.quadraticCurveTo(256+y*bt*.6,gt-bt*.22,256+y*bt,gt-bt*.62),C.stroke()}M=C.createLinearGradient(0,478,0,12),M.addColorStop(0,"rgba(215,230,150,.95)"),M.addColorStop(1,"rgba(190,215,130,.5)"),C.strokeStyle=M,C.lineWidth=6,C.lineCap="round",C.beginPath(),C.moveTo(256,478),C.lineTo(256,30),C.stroke(),C.restore(),C.strokeStyle="rgba(20,50,15,.55)",C.lineWidth=2,C.beginPath(),C.moveTo(256,478),C.bezierCurveTo(440,440,452,170,256,12),C.bezierCurveTo(60,170,72,440,256,478),C.stroke(),C.strokeStyle="#6f8f3c",C.lineWidth=7,C.lineCap="round",C.beginPath(),C.moveTo(256,476),C.lineTo(256,506),C.stroke()}),h=a(512,512,function(C,F,st){var Q,M,y,N,J;for(C.lineCap="round",C.strokeStyle="#4a3a22",Q=0;Q<3;Q++)C.lineWidth=5-Q,C.beginPath(),C.moveTo(256,508),C.quadraticCurveTo(256+e(-60,60),300,256+e(-150,150),e(40,200)),C.stroke();for(Q=0;Q<34;Q++)M=e(70,440),y=e(70,470),N=e(-1.1,1.1)+(M-256)/256*.9,J=e(.09,.26),C.save(),C.translate(M,y),C.rotate(N),C.drawImage(c.image,-256*J,-480*J,512*J,512*J),C.restore()});function u(C,F,st,Q){for(var M=new Tn(C*.6,C*.9,F+3,st*3,st*2,!0),y=M.attributes.position,N=t()*6,J=0;J<y.count;J++){var tt=y.getX(J),et=y.getZ(J),vt=y.getY(J)+F/2-1.5,ct=Math.atan2(et,tt),gt=Math.pow(Math.max(0,Math.cos(7*ct+N)),3)+.5*Math.pow(Math.max(0,Math.cos(5*ct+N*2)),3),bt=1+Q*Math.exp(-Math.max(vt,0)/(F*.2))*(.25+1.5*gt)+.05*Math.sin(11*ct+vt*.15)+.03*Math.sin(23*ct+vt*.4);y.setX(J,tt*bt),y.setZ(J,et*bt)}return M.computeVertexNormals(),M}var d=[],f=[],g=3;function x(C,F,st,Q,M){d.push([C,F,st,Q]);var y,N,J;if(M>=g){for(y=0;y<4;y++)N=C.clone().addScaledVector(F,y===3?st:st*e(.2,.95)),f.push([N.x,N.y,N.z]);return}for(y=0;y<(M===2?4:M?3:4);y++)N=C.clone().addScaledVector(F,st*e(.3,1)),f.push([N.x,N.y,N.z]);for(y=0;y<(M?3:4);y++)N=C.clone().addScaledVector(F,st*e(.25,1)),J=new P(e(-1,1),e(-.3,.8),e(-1,1)).addScaledVector(F,1.2).normalize(),x(N,J,st*e(.45,.65),Math.max(.04,Q*.6),M+1)}var m=new cn({map:l,bumpMap:l,bumpScale:3,roughness:1}),p=new cn({map:c,alphaTest:.5,side:Xe,roughness:.6}),v=new cn({map:h,alphaTest:.5,side:Xe,roughness:.6});n(m,.5,"b"),n(p,.5,"l"),n(v,.5,"t");function _(C,F){var st=new Yn(C,F,1,2),Q=st.attributes.position,M,y,N;for(M=0;M<Q.count;M++)y=Q.getY(M)/F+.5,N=Q.getX(M)/C*2,Q.setZ(M,-y*y*F*.3+N*N*C*.07);return st.computeVertexNormals(),st}function S(C,F){var st=e(3.6,5.6),Q=e(46,64),M,y=new Gt(u(st,Q,32,1.15),m);for(y.position.set(C,Q/2-1.5,F),rs.add(y),M=0;M<9;M++){var N=M/9*6.283+e(-.2,.2),J=e(8,15),tt=C+Math.cos(N)*J,et=F+Math.sin(N)*J,vt=new ha([new P(C+Math.cos(N)*st*1.1,.9,F+Math.sin(N)*st*1.1),new P(C+Math.cos(N+.1)*st*2.6,-.6,F+Math.sin(N+.1)*st*2.6),new P(tt,-1.65,et)]);rs.add(new Gt(new sl(vt,20,e(.6,1.1),8),m))}for(M=0;M<7;M++){var ct=M/7*6.283+e(-.2,.2),gt=e(15,22)*(st/6+.5),bt=new P(Math.cos(ct),e(.2,.55),Math.sin(ct)).normalize(),Bt=new P(C,Q-10.5,F),rt=new Gt(new Tn(1.2,2.8,gt,10),m);rt.position.copy(Bt).addScaledVector(bt,gt/2),rt.quaternion.setFromUnitVectors(i,bt),rs.add(rt),g=2,x(Bt.clone(),bt.clone(),gt,.8,0)}je.push({x:C,z:F,r:st*1.3}),ic.push({x:C,z:F,h:Q,a:Math.atan2(C,45-F),d:Math.hypot(C,45-F),rad:st*2})}var A=[],T,R;for(T=0;T<500&&A.length<18;T++){var O=t()*6.283,b=85+Math.pow(t(),1.4)*210,E=Math.sin(O)*b,B=45-Math.cos(O)*b,Y=!$n(E,B,18);for(R=0;R<A.length;R++)Math.hypot(A[R][0]-E,A[R][1]-B)<62&&(Y=!1);Y&&A.push([E,B])}[[-135,330],[-75,332],[75,335],[135,326]].forEach(function(C){A.push([gn.x+gn.ux*C[1]-gn.uz*C[0],gn.z+gn.uz*C[1]+gn.ux*C[0]])}),A.forEach(function(C){S(C[0],C[1])});var it=matchMedia("(pointer:coarse)").matches?.55:1,U=[],H=[],X=A.slice(),q,K;for(q=0;q<5;q++)U.push(u(4.2,52,12,1.15));for(K=0;H.length<Math.round(46*it)&&K<6e3;K++){var $=e(-335,335),nt=e(-335,335),at=!0;if(!(Math.abs($)<135&&nt>-135&&nt<120)&&!$n($,nt,18)){for(R=0;R<X.length;R++)if(Math.hypot(X[R][0]-$,X[R][1]-nt)<42){at=!1;break}if(at){X.push([$,nt]);var xt=e(3.6,5.4),Z=e(46,64),ot=f.length,ft;for(H.push([t()*5|0,$,nt,xt/4.2,(Z+2)/55]),ft=0;ft<6;ft++){var wt=ft/6*6.283+e(-.25,.25),Mt=e(15,22)*(xt/6+.5),zt=new P(Math.cos(wt),e(.2,.55),Math.sin(wt)).normalize();g=1,x(new P($,Z-10.5,nt),zt,Mt,2.4,0)}for(ft=0;ft<9;ft++)f.push([$+e(-16,16),Z-e(2,12),nt+e(-16,16)]);for(ft=ot;ft<f.length;ft++)f[ft][3]=1.6;je.push({x:$,z:nt,r:xt*1.5})}}}for(q=0;q<5;q++){var Xt=H.filter(function(C){return C[0]===q}),Tt=new ln(U[q],m,Math.max(1,Xt.length));Tt.count=Xt.length,Tt.frustumCulled=!1,Xt.forEach(function(C,F){s.position.set(C[1],-2+27.5*C[4],C[2]),s.rotation.set(0,e(0,6.28),0),s.scale.set(C[3],C[4],C[3]),s.updateMatrix(),Tt.setMatrixAt(F,s.matrix)}),rs.add(Tt)}var qt=new ln(new Tn(.5,1,1,5,1,!0),m,d.length);d.forEach(function(C,F){s.position.copy(C[0]).addScaledVector(C[1],C[2]/2),s.quaternion.setFromUnitVectors(i,C[1]),s.scale.set(C[3],C[2],C[3]),s.updateMatrix(),qt.setMatrixAt(F,s.matrix)}),rs.add(qt);var I=f.length,ut=new ln(_(3,3),v,I),j=new ln(_(1.5,1.5),p,I);f.forEach(function(C,F){var st=e(1.4,3)*(C[3]||1);s.position.set(C[0]+e(-.8,.8),C[1]+e(-.6,.6),C[2]+e(-.8,.8)),s.rotation.set(e(-1.2,.6),e(0,6.28),e(-.9,.9)),s.scale.set(st,st,st),s.updateMatrix(),ut.setMatrixAt(F,s.matrix),ut.setColorAt(F,r.setHSL(e(.25,.38),e(.25,.4),e(.3,.5))),st=e(.8,2)*(C[3]||1),s.position.set(C[0]+e(-1.5,1.5),C[1]+e(-1,1),C[2]+e(-1.5,1.5)),s.rotation.set(e(-1.3,.5),e(0,6.28),e(-.9,.9)),s.scale.set(st,st,st),s.updateMatrix(),j.setMatrixAt(F,s.matrix),j.setColorAt(F,r.setHSL(e(.25,.38),e(.25,.4),e(.3,.5)))}),rs.add(ut,j),(function(){var C=343;pi(1800,1800,ht(4082728,1),0,-.3,0);var F=v.clone(),st=p.clone(),Q=new cn({map:l,bumpMap:l,bumpScale:2,roughness:1});Ns(F,.035),n(F,.5,"tw"),Ns(st,.05),n(st,.5,"lf"),n(Q,.5,"tr");var M=a(128,512,function(k,Pt,de){var ie=t()*6,jt,Ot,pe,oe;for(k.lineCap="round",k.strokeStyle="#3b2e1c",k.lineWidth=4,k.beginPath(),jt=0;jt<=de;jt+=8)Ot=64+Math.sin(jt*.03+ie)*14,jt===0?k.moveTo(Ot,jt):k.lineTo(Ot,jt);for(k.stroke(),k.strokeStyle="#5a4628",k.lineWidth=2,k.beginPath(),jt=0;jt<=de;jt+=8)Ot=64+Math.sin(jt*.03+ie+.9)*16+3,jt===0?k.moveTo(Ot,jt):k.lineTo(Ot,jt);for(k.stroke(),jt=20;jt<de-14;jt+=e(14,26))Ot=64+Math.sin(jt*.03+ie)*14,pe=t()<.5?-1:1,oe=e(18,32),k.save(),k.translate(Ot,jt),k.scale(pe,1),k.rotate(e(.1,.95)),k.fillStyle=["#2f6a22","#3f8a2c","#58a03a","#2a5a1c","#6aa843"][t()*5|0],k.beginPath(),k.moveTo(0,0),k.bezierCurveTo(oe*.3,-oe*.42,oe*.8,-oe*.38,oe,0),k.bezierCurveTo(oe*.8,oe*.38,oe*.3,oe*.42,0,0),k.fill(),k.strokeStyle="rgba(210,235,150,.6)",k.lineWidth=1,k.beginPath(),k.moveTo(0,0),k.lineTo(oe*.92,0),k.stroke(),k.restore()},1,1),y=new cn({map:M,alphaTest:.45,side:Xe,roughness:.85});Ns(y,.5),n(y,.5,"vn");var N=a(32,64,function(k,Pt,de){var ie=k.createLinearGradient(0,0,Pt,0);ie.addColorStop(0,"#5f7a2c"),ie.addColorStop(.35,"#a9bb4c"),ie.addColorStop(.7,"#809b38"),ie.addColorStop(1,"#4d6522"),k.fillStyle=ie,k.fillRect(0,0,Pt,de),k.fillStyle="rgba(40,52,16,.8)",k.fillRect(0,de-7,Pt,5),k.fillStyle="rgba(225,235,150,.4)",k.fillRect(0,de-2,Pt,2)},1,1),J=a(256,256,function(k,Pt,de){var ie,jt,Ot,pe,oe;for(ie=0;ie<15;ie++)jt=-1.35+ie/14*2.7+e(-.08,.08),Ot=e(90,128),pe=e(10,16),k.save(),k.translate(128,248),k.rotate(jt),oe=k.createLinearGradient(0,0,0,-Ot),oe.addColorStop(0,"#4a7a28"),oe.addColorStop(1,"#8cba3e"),k.fillStyle=oe,k.beginPath(),k.moveTo(0,0),k.quadraticCurveTo(pe,-Ot*.35,e(-6,6),-Ot),k.quadraticCurveTo(-pe,-Ot*.35,0,0),k.fill(),k.strokeStyle="rgba(215,235,150,.7)",k.lineWidth=1.5,k.beginPath(),k.moveTo(0,0),k.lineTo(0,-Ot*.94),k.stroke(),k.restore()},1,1),tt=new cn({map:N,roughness:.65});n(tt,.5,"bm");var et=new cn({map:J,alphaTest:.5,side:Xe,roughness:.7});Ns(et,.06),n(et,.5,"bl");var vt=8,ct={};function gt(k,Pt,de){var ie=Math.floor(k/vt),jt=Math.floor(Pt/vt),Ot,pe,oe,be;for(Ot=-2;Ot<=2;Ot++)for(pe=-2;pe<=2;pe++)if(oe=ct[ie+Ot+","+(jt+pe)],oe){for(be=0;be<oe.length;be++)if(Math.hypot(oe[be][0]-k,oe[be][1]-Pt)<Math.max(de,oe[be][2]))return!1}return!0}function bt(k,Pt,de){var ie=Math.floor(k/vt)+","+Math.floor(Pt/vt);(ct[ie]=ct[ie]||[]).push([k,Pt,de])}function Bt(k,Pt,de){return k>-130-de&&k<130+de&&Pt>-132-de&&Pt<115+de}function rt(k,Pt){return Math.hypot(Math.max(Math.abs(k)-130,0),Math.max(Pt-115,-132-Pt,0))}X.forEach(function(k){bt(k[0],k[1],12)});var re=[],ne=Math.round(46*it),Ht,Ct=[],St=[];for(Ht=0;re.length<ne&&Ht<8e3;Ht++){var kt=e(-C+10,C-10),ae=e(-C+10,C-10),me;Bt(kt,ae,8)||$n(kt,ae,12)||re.length<14&&rt(kt,ae)>75||(me=e(4.5,9),gt(kt,ae,me+5)&&(bt(kt,ae,me+5),re.push([kt,ae,me]),je.push({x:kt,z:ae,r:me*.8})))}re.forEach(function(k){var Pt=Math.min(120,Math.round(Math.PI*k[2]*k[2]*e(.45,.8)*(it<1?.6:1))),de,ie;for(de=0;de<Pt;de++){var jt=e(0,6.283),Ot=k[2]*Math.sqrt(t()),pe=k[0]+Math.cos(jt)*Ot,oe=k[1]+Math.sin(jt)*Ot,be=e(13,24)*(1-.28*Ot/k[2]),Ln=e(.07,.12),xi=jt+e(-.8,.8),Mn=e(.05,.2)*(.4+Ot/k[2]);for(Ct.push([pe,oe,be,Ln,xi,Mn]),ie=0;ie<(it<1?4:5);ie++){var ds=be*e(.55,1);St.push([pe+Math.sin(Mn)*Math.cos(xi)*ds,Math.cos(Mn)*ds,oe+Math.sin(Mn)*Math.sin(xi)*ds,e(1.3,2.2)])}}});var Qt=[[16,26,.55,.62,.3,12],[30,44,.7,.7,.17,11],[11,17,.45,.52,.42,10]],dt=[],D=[],_t=[],pt=[],Dt=[];function Lt(k,Pt,de,ie){var jt=Qt[de],Ot=e(jt[0],jt[1])*(ie||1),pe=Math.sqrt(Ot/22),oe=jt[2]*e(.8,1.3)*pe,be=jt[3],Ln=Ot*jt[4],xi=Ot*(be+1.02)/2,Mn=Ot*(1.02-be)/2,ds=Math.round(jt[5]*(it<1?.65:1)),Fr=[],fs;for(dt.push([k,Pt,oe,Ot*.94]),je.push({x:k,z:Pt,r:oe*1.15+.1}),fs=0;fs<ds;fs++){var td=e(0,6.283),Br=Ln*Math.sqrt(t()),Ha=xi+e(-1,1)*Mn-Br/Ln*(Br/Ln)*Mn*.45,ac=k+Math.cos(td)*Br,oc=Pt+Math.sin(td)*Br;D.push([ac,Ha,oc,e(1.7,2.7)*pe]),_t.push([ac+e(-1.2,1.2),Ha+e(-.8,.8),oc+e(-1.2,1.2),e(1.1,2)*pe]),Br>Ln*.45&&Ha>2&&Fr.push([ac,Ha,oc])}for(D.push([k,Ot,Pt,e(2,2.8)*pe]),fs=0;fs<Math.min(Fr.length,3+(t()*3|0));fs++){var Va=Fr[fs];pt.push([Va[0]+e(-.8,.8),Va[1]-1,Va[2]+e(-.8,.8),Math.min(e(4,13),Va[1]-1.2),e(1.1,1.9)])}}var ge=Math.round(1e3*it),fe,ke=0;for(fe=0;ke<ge&&fe<4e4;fe++){var Fe=e(-C,C),he=e(-C,C),We;Bt(Fe,he,2)||$n(Fe,he,8)||t()>.35+.65*Math.min(1,rt(Fe,he)/90)||gt(Fe,he,5.4)&&(bt(Fe,he,5.4),We=t(),Lt(Fe,he,We<.5?0:We<.8?1:2),ke++)}var Ze,Hi,rc=7/(it<1?.6:1);for(Ze=0;Ze<4;Ze++)for(Hi=-C+4;Hi<C-4;Hi+=rc){var _i=C-e(2,15),Vi=Ze<2?Hi+e(-2,2):Ze===2?_i:-_i,ei=Ze<2?Ze===0?_i:-_i:Hi+e(-2,2);Bt(Vi,ei,2)||$n(Vi,ei,8)||!gt(Vi,ei,4.6)||(bt(Vi,ei,4.6),Lt(Vi,ei,t()<.6?1:0,e(1,1.2)))}var Ba=Math.round(1600*it),zs;for(zs=0;zs<Ba;zs++){var za=e(-C,C),ka=e(-C,C);Bt(za,ka,0)||Dt.push([za,e(.3,.8),ka,e(1,1.9)])}var ks,w;for(ks=0;ks<f.length;ks+=12)w=f[ks],w[1]>12&&pt.push([w[0]+e(-1,1),w[1]-2,w[2]+e(-1,1),Math.min(e(8,22),w[1]-2),e(2,3.4)]);function z(k,Pt,de){var ie=new ln(k,Pt,Math.max(1,de));return ie.count=de,ie.frustumCulled=!1,rs.add(ie),ie}function V(k,Pt,de,ie,jt,Ot,pe,oe,be,Ln,xi,Mn,ds,Fr){s.position.set(de,ie,jt),s.rotation.set(Ot,pe,oe),s.scale.set(be,Ln,xi),s.updateMatrix(),k.setMatrixAt(Pt,s.matrix),Mn!==void 0&&k.setColorAt(Pt,r.setHSL(Mn,ds,Fr))}var G,W=new Tn(.55,1,1,7,3,!0);W.translate(0,.5,0);var yt=W.attributes.uv;for(G=0;G<yt.count;G++)yt.setY(G,yt.getY(G)*3);var Rt=z(W,Q,dt.length);dt.forEach(function(k,Pt){V(Rt,Pt,k[0],-.3,k[1],e(-.03,.03),e(0,6.28),e(-.03,.03),k[2],k[3],k[2])});var Nt=_(3,3),Vt=z(Nt,F,D.length);D.forEach(function(k,Pt){V(Vt,Pt,k[0],k[1],k[2],e(-1.2,.6),e(0,6.283),e(-.9,.9),k[3],k[3],k[3],e(.22,.37),e(.28,.45),e(.25,.46))});var $t=z(_(1.5,1.5),st,_t.length);_t.forEach(function(k,Pt){V($t,Pt,k[0],k[1],k[2],e(-1.3,.5),e(0,6.283),e(-.9,.9),k[3],k[3],k[3],e(.22,.37),e(.28,.45),e(.27,.5))});var Zt=z(Nt,F,Dt.length);Dt.forEach(function(k,Pt){V(Zt,Pt,k[0],k[1],k[2],e(-.5,.3),e(0,6.283),e(-.5,.5),k[3],k[3],k[3],e(.22,.34),e(.35,.5),e(.18,.32))});var Jt=new Yn(1,1,1,4);Jt.translate(0,-.5,0);var Ue=z(Jt,y,pt.length);pt.forEach(function(k,Pt){V(Ue,Pt,k[0],k[1],k[2],e(-.08,.08),e(0,6.283),e(-.08,.08),k[4],k[3],k[4],e(.22,.33),e(.3,.5),e(.6,.95))});var en=new Tn(.55,1,1,6,1,!0);en.translate(0,.5,0);var Be=en.attributes.uv;for(G=0;G<Be.count;G++)Be.setY(G,Be.getY(G)*40);var Pn=z(en,tt,Ct.length),we=new P;Ct.forEach(function(k,Pt){we.set(Math.sin(k[5])*Math.cos(k[4]),Math.cos(k[5]),Math.sin(k[5])*Math.sin(k[4])),s.position.set(k[0],0,k[1]),s.quaternion.setFromUnitVectors(i,we),s.scale.set(k[3],k[2],k[3]),s.updateMatrix(),Pn.setMatrixAt(Pt,s.matrix),Pn.setColorAt(Pt,r.setHSL(e(.17,.24),e(.3,.6),e(.6,.85)))});var Kt=_(2.6,2.6);Kt.translate(0,1.2,0);var Or=z(Kt,et,St.length);St.forEach(function(k,Pt){V(Or,Pt,k[0],k[1],k[2],e(-1.2,.5),e(0,6.283),e(-.7,.7),k[3],k[3],k[3],e(.16,.24),e(.45,.65),e(.5,.8))}),window.__forestStats={trees:dt.length,twig:D.length,leaf:_t.length,vines:pt.length,bush:Dt.length,culms:Ct.length,bamLeaf:St.length,thickets:re.length,farGiants:H.length}})()})();var sc=(()=>{let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.3,"rgba(220,235,255,.6)"),e.addColorStop(1,"rgba(200,220,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64);let i=new is(n);return i.colorSpace=De,i})(),kl=new P(0,1.7,45),RM=(n,t)=>{let e=null,i=9;for(let s of ic){if(s.d>t||s.d<70)continue;let r=Math.abs((s.a/zl-n+540)%360-180);r<i&&(i=r,e=s)}return e},CM=[10,70,130,190,250,310].map((n,t)=>{let e=RM(n,230)||ic[t],i=hs(15,30,128,256,Cn),s=new P(e.x-kl.x,0,e.z-kl.z).normalize(),r=t%2?1:-1;return i.s.position.set(e.x+s.x*e.rad*.9-s.z*e.rad*1.1*r,15,e.z+s.z*e.rad*.9+s.x*e.rad*1.1*r),i});function PM(n,t,e){let i=n.g,s=Math.sin(t*.7+e*3)>.93?0:1,r=Math.sin(t*.8+e)*3;i.clearRect(0,0,128,256),i.filter="blur(.5px)",i.fillStyle="#020308",i.beginPath(),i.ellipse(64+r,70,34,44,0,0,6.283),i.fill(),i.fillRect(30+r,70,68,170),i.fillStyle="#e9edfb",i.beginPath(),i.ellipse(64+r*.6,74,17,23,0,0,6.283),i.fill(),i.fillStyle="#020308",i.beginPath(),i.ellipse(64+r*.6,56,19,12,0,Math.PI,6.283),i.fill(),i.fillStyle="#f7f9ff",i.beginPath(),i.moveTo(34,256),i.bezierCurveTo(36,170,50,128,64,122),i.bezierCurveTo(78,128,92,170,94,256),i.fill(),s&&(i.fillStyle="#fff",i.beginPath(),i.ellipse(57+r*.6,72,4.5,3.5,0,0,6.283),i.ellipse(71+r*.6,72,4.5,3.5,0,0,6.283),i.fill(),i.fillStyle="#000",i.beginPath(),i.arc(57+r*.6,72,1.8,0,6.283),i.arc(71+r*.6,72,1.8,0,6.283),i.fill()),us(n)}var Yh=hs(80,130,256,384,Cn);function LM(n,t){let e=n.g,i=Math.sin(t*.6);e.clearRect(0,0,256,384),e.filter="blur(.8px)",e.fillStyle="#010104",e.strokeStyle="#010104",e.lineCap="round",e.beginPath(),e.ellipse(128+i*10,60,34,44,0,0,6.283),e.fill(),e.beginPath(),e.moveTo(88+i*6,95),e.bezierCurveTo(60,170,70,300,40+i*8,380),e.lineTo(216+i*8,380),e.bezierCurveTo(186,300,196,170,168+i*6,95),e.fill();for(let s of[-1,1]){let r=128+s*(70+Math.sin(t*1.1+s)*30);e.lineWidth=14,e.beginPath(),e.moveTo(128+s*50,120),e.bezierCurveTo(128+s*110,180,128+s*120+i*20*s,260,r,340),e.stroke(),e.lineWidth=3;for(let a=-2;a<=2;a++)e.beginPath(),e.moveTo(r,340),e.lineTo(r+a*8,372),e.stroke()}e.fillStyle="rgba(255,255,240,"+(.6+.4*Math.sin(t*1.7))+")",e.beginPath(),e.ellipse(116+i*10,56,6,9,0,0,6.283),e.ellipse(142+i*10,56,6,9,0,0,6.283),e.fill(),us(n)}var IM=ic.filter(n=>n.d<230).slice(0,14).map((n,t)=>{let e=new on({map:sc,color:16773808,blending:En,transparent:!0,depthWrite:!1,fog:!1,opacity:0}),i=new P(kl.x-n.x,0,kl.z-n.z).normalize(),s=5+t*7%10,r=[];for(let a of[-1,1]){let o=new mn(e);o.scale.set(1.8,1.8,1),o.position.set(n.x+i.x*n.rad*1.05-i.z*a*1.3,s,n.z+i.z*n.rad*1.05+i.x*a*1.3),Cn.add(o)}return e});function UM(n){let t=n.g;t.clearRect(0,0,128,192),t.fillStyle="rgba(245,248,255,.9)",t.beginPath(),t.moveTo(24,190),t.bezierCurveTo(14,100,30,24,64,22),t.bezierCurveTo(98,24,114,100,104,190);for(let e=0;e<6;e++)t.lineTo(104-e*16-8,172+e%2*14);t.closePath(),t.fill(),t.fillStyle="#05060c",t.beginPath(),t.ellipse(50,70,7,11,0,0,6.283),t.ellipse(78,70,7,11,0,0,6.283),t.ellipse(64,98,6,10,0,0,6.283),t.fill(),us(n)}var DM=[0,1,2,3,4,5].map(n=>{let t=hs(9,13,128,192,Cn);return UM(t),t});function Lm(n,t,e,i){let s=new Pe;s.setAttribute("position",new Ke(new Float32Array(n*3),3));let r=new ns({map:sc,size:t,color:e,blending:En,transparent:!0,depthWrite:!1,fog:!1,opacity:0}),a=new Ts(s,r);return a.frustumCulled=!1,i.add(a),a}var Fp=Lm(60,3,12572927,Cn),Bp=Lm(160,.5,16777215,Ir),NM=Array.from({length:60},(n,t)=>({a:t*2.4,r:25+t*37%170,s:(t%2?1:-1)*(.02+t%5*.006),p:t})),fu=1,Ur=1,zp=0,Zh=0,kp=0,Hp=0,Vp=1,Jh=new Ft(16722458),Ii=new P,$h=new P,Im=new on({map:mi,color:9280698,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),Um=[];for(let n=0;n<34;n++){let t=new mn(Im);t.scale.set(L(24,42),L(6,10),1),Cn.add(t),Um.push({s:t,a:L(0,6.283),r:L(9,80),w:(n%2?1:-1)*L(.006,.02),y:L(1,3.5)})}var Fs=new ce;Fs.position.set(-11,0,34);Cn.add(Fs);for(let n of[-1.6,1.6]){let t=It(.09,.12,4.4,Oe,n,2.2,0,6,Fs);t.rotation.z=-n*.07}Wt(3.6,.14,.14,Oe,0,4.35,0,0,Fs);var Fa=new ce;Fa.position.set(0,4.3,0);Fs.add(Fa);for(let n of[-.35,.35])It(.015,.015,2.6,ht(5917232),n,-1.3,0,4,Fa);Wt(.95,.07,.35,Oe,0,-2.62,0,0,Fa);var OM=[[-9.5,24],[9.5,8],[-10.5,-14],[10,-40],[-10,42],[10.5,30],[-11,-60]].map(([n,t],e)=>{let i=new on({map:sc,color:e%2?16769898:16734762,blending:En,transparent:!0,depthWrite:!1,fog:!1,opacity:0});for(let s of[-.17,.17]){let r=new mn(i);r.scale.set(.6,.6,1),r.position.set(n,.75,t+s),Cn.add(r)}return{x:n,z:t,m:i}}),FM=[[-50,-10],[56,-14],[-25,-62],[30,-76]].map(([n,t],e)=>{let i=new on({map:sc,color:e%2?8060872:9095423,blending:En,transparent:!0,depthWrite:!1,fog:!1,opacity:0}),s=new mn(i);return s.scale.set(6,6,1),Cn.add(s),{s,m:i,cx:n,cz:t,ph:e*1.9}}),An=new ce;An.position.set(12.5,0,18);Cn.add(An);var pu=ht(10853752,1),BM=ht(8145458,.9),zM=new On({color:16722458});It(.07,.09,3.4,Oe,0,1.7,0,6,An);Wt(2.3,.09,.09,Oe,0,2.45,0,0,An);Wt(.85,1.25,.14,pu,0,2,.08,0,An);for(let n of[-1,1])Wt(.9,.5,.04,pu,n*1.05,2.28,0,0,An).rotation.z=n*.5,Wt(.16,.55,.03,pu,n*1,1.95,0,0,An);var Nr=new ce;Nr.position.set(0,3,0);An.add(Nr);var $u=new Gt(new wn(.42,12,10),BM);$u.scale.set(1,1.1,1);$u.castShadow=!0;Nr.add($u);for(let n of[-.16,.16]){let t=new Gt(new wn(.07,8,6),zM);t.position.set(n,.08,.38),Nr.add(t)}Wt(.3,.05,.03,ht(15658734),0,-.14,.4,0,Nr);Object.assign(Lr,{creak(){let n=Bn(),t=Et.currentTime;vn(L(120,170),L(90,120),t,.9,.05,"sawtooth",n,420),vn(L(300,380),L(250,300),t+.1,.7,.025,"sawtooth",n,900)},jackal(){let n=Bn(),t=Et.currentTime,e=L(520,640),i=Et.createOscillator(),s=Et.createGain(),r=Et.createOscillator(),a=Et.createGain(),o=Et.createBiquadFilter();i.type="sawtooth",o.type="lowpass",o.frequency.value=1200,i.frequency.setValueAtTime(e*.8,t),i.frequency.linearRampToValueAtTime(e*1.6,t+1.2),i.frequency.linearRampToValueAtTime(e*1.25,t+2.8),r.frequency.value=6,a.gain.value=22,r.connect(a),a.connect(i.frequency),s.gain.setValueAtTime(0,t),s.gain.linearRampToValueAtTime(.03,t+.6),s.gain.linearRampToValueAtTime(.025,t+2.2),s.gain.exponentialRampToValueAtTime(8e-4,t+3.2),i.connect(o),o.connect(s),s.connect(n),i.start(t),r.start(t),i.stop(t+3.3),r.stop(t+3.3)},whisper(){Ee.wn=Ee.wn||Pa(1);let n=Et.currentTime,t=Et.createBufferSource(),e=Et.createBiquadFilter(),i=Et.createGain(),s=Bn();t.buffer=Ee.wn,e.type="bandpass",e.frequency.setValueAtTime(L(1800,3200),n),e.frequency.linearRampToValueAtTime(L(1500,3800),n+1.6),e.Q.value=5,i.gain.setValueAtTime(0,n),i.gain.linearRampToValueAtTime(.12,n+.5),i.gain.linearRampToValueAtTime(.05,n+1),i.gain.exponentialRampToValueAtTime(.001,n+1.8),t.connect(e),e.connect(i),i.connect(s),t.start(n),t.stop(n+1.9)},hoof(){let n=Bn(),t=Et.currentTime;for(let e=0;e<8;e++)vn(95,55,t+e*.17+e%2*.04,.09,.07,"sine",n)}});function kM(n,t,e){let i=ze.position,s=He*(1-jn);Im.opacity=He*(.34-.2*jn);for(let l of Um)l.a+=l.w*e,l.s.position.set(i.x+Math.cos(l.a)*l.r,l.y+Math.sin(n*.3+l.a*3)*.4,i.z+Math.sin(l.a)*l.r);Fa.rotation.x=Math.sin(n*.85)*(.22+.3*(.5+.5*Math.sin(n*.11)));let r=Math.sign(Math.cos(n*.85));r!==Vp&&(Vp=r,Et&&!un&&He>.4&&Math.hypot(i.x-Fs.position.x,i.z-Fs.position.z)<45&&Lr.creak()),OM.forEach((l,c)=>{let[h]=di(t,12+c*11,20,58+c*7),u=Math.hypot(i.x-l.x,i.z-l.z),d=Math.sin(n*2.3+c*5)>.92?0:1;l.m.opacity=He*h*d*(u<70?Math.min(1,u/9):0)*.95}),FM.forEach((l,c)=>{let[h]=di(t,5+c*17,42,88+c*9),u=l.cx+Math.sin(n*.21+l.ph)*11,d=l.cz+Math.cos(n*.17+l.ph*1.3)*9,f=u-i.x,g=d-i.z,x=Math.hypot(f,g);if(x<26&&x>.01){let m=(26-x)/26*16;u+=f/x*m,d+=g/x*m}l.s.position.set(u,1.3+Math.sin(n*1.1+l.ph)*.7,d),l.s.scale.setScalar(6+Math.sin(n*5+l.ph)*.8),l.m.opacity=He*h*(.55+.45*Math.sin(n*6+l.ph)*Math.sin(n*2.3+l.ph))}),ze.getWorldDirection($h),Ii.set(An.position.x-i.x,0,An.position.z-i.z);let a=Ii.length()||1;Ii.divideScalar(a);let o=$h.x*Ii.x+$h.z*Ii.z>.5;if(An.rotation.y=Math.atan2(-Ii.x,-Ii.z)+Math.sin(n*.8)*.05,Nr.rotation.z=Math.sin(n*.6)*.12,!o&&n>Hp&&a>9){Hp=n+L(3,7);let l=L(2,4);An.position.x-=Ii.x*l,An.position.z-=Ii.z*l}if(Ni.material.color.lerp(Jh,s*.85),Pr.material.color.lerp(Jh,s*.85),Ni.scale.multiplyScalar(1+s*.6),Ut.fog.color.lerp(Jh,.05*s),n>zp&&(zp=n+L(14,30),Zh=n+L(.7,1.5),kp=Math.random()<.45?Zh+L(2,4):0),Ur=He<.4?1:n<Zh?Math.sin(n*61)*Math.sin(n*37)>0?1:.05:n<kp?0:1,Et&&!un&&He>.5){let l=Math.random(),c=e*.022;l<c?Lr.jackal():l<c+e*.03&&Lr.whisper()}}var Gp=0;function HM(n,t,e){let i=n-Gp>.07;kM(n,t,e),CM.forEach((l,c)=>{let[h]=di(t,c*9,34,52+c*5);l.s.material.opacity=He*h*.95,h>.01&&i&&PM(l,n,c)});let[s,r]=di(t,20,70,120),a=(-30+r*260)*zl;Yh.s.position.set(Math.sin(a)*175,70,45-Math.cos(a)*175),Yh.s.material.opacity=He*s*.92,s>.01&&i&&LM(Yh,n),IM.forEach((l,c)=>{l.opacity=He*(Math.sin(n*1.3+c*5)>.94?0:.5+.5*Math.sin(n*.4+c*1.7))*.9}),DM.forEach((l,c)=>{let[h]=di(t,10+c*14,40,90),u=c*1.05+n*.02*(c%2?1:-1),d=40+c*14;l.s.position.set(Math.sin(u)*d,8+Math.sin(n*.6+c)*2,45-Math.cos(u)*d),l.s.material.opacity=He*h*.55,l.s.material.rotation=Math.sin(n*.7+c)*.08});let o=Fp.geometry.attributes.position;NM.forEach((l,c)=>{let h=l.a+n*l.s;o.setXYZ(c,Math.sin(h)*l.r,2.5+2.5*Math.sin(n*.8+l.p),45-Math.cos(h)*l.r)}),o.needsUpdate=!0,Fp.material.opacity=He*.8,o=Bp.geometry.attributes.position;for(let l=0;l<160;l++){let c=l*12.9898;o.setXYZ(l,((Math.sin(c)*43758.5%1+1)%1-.5)*100+Math.sin(n*.3+l)*2,((Math.sin(c*1.7)*9341.3%1+1)%1*40-n*.8*(.5+l%4*.2)+400)%40,((Math.sin(c*2.3)*1234.5%1+1)%1-.5)*100)}o.needsUpdate=!0,Bp.material.opacity=He*.6,i&&(Gp=n)}var di=(n,t,e,i)=>{let s=((n-t)%i+i)%i;if(s>e)return[0,0,0];let r=Math.min(s/7,(e-s)/7,1);return[r*r*(3-2*r),s/e,Math.floor((n-t)/i)]};function VM(n,t){let e=zn===Qe[6];if(e&&!Op&&(Xh=n),Op=e,fu+=((e?(n-Xh)%320>=300?.3:0:1)-fu)*(1-Math.exp(-t*2.5)),He+=((e?1-.45*jn:0)-He)*(1-Math.exp(-t*1.1)),Ir.visible=Cn.visible=He>.01,!Ir.visible){Ur=1;return}Ir.position.copy(ze.position);let i=n-Xh,s=.9+.1*Math.sin(n*3.1)*Math.sin(n*1.7),[r]=di(i,0,55,130);xl.s.material.opacity=He*r*.9*s,xl.s.position.set(...Ma(-40,430,102+Math.sin(n*.5)*1.5)),[r]=di(i,14,60,150),vl.s.material.opacity=He*r*.72,vl.s.position.set(...Ma(72+Math.sin(n*.03)*3,440,105));let a,o;[r,a,o]=di(i,30,34,80);let l=o%2?-1:1,c=l>0?-110+220*a:110-220*a;Is.s.position.set(...Ma(c,330,118+Math.sin(a*Math.PI)*22)),Is.dir=l,Is.s.material.opacity=He*r*.95,r>.3&&Is.pn!==o&&(Is.pn=o,Et&&!un&&Lr.hoof()),[r,a]=di(i,48,45,140),yl.s.position.set(...Ma(-120+a*40,430,42)),yl.s.material.opacity=He*r*.85,[r]=di(i,6,40,80),Ml.s.position.set(...Ma(-105+Math.sin(n*.07)*25,400,175+Math.sin(n*.2)*10)),Ml.s.material.opacity=He*r*.9,HM(n,i,t),n-Np>1/14&&(Np=n,xl.s.material.opacity>.01&&SM(xl,n),vl.s.material.opacity>.01&&EM(vl,n),Is.s.material.opacity>.01&&TM(Is,n),yl.s.material.opacity>.01&&wM(yl,n),Ml.s.material.opacity>.01&&AM(Ml,n))}var as=[],Bi={};function GM(n,t){let e=n+"_"+t;if(!Bi[e]){let i="#"+n.toString(16).padStart(6,"0"),s="#"+t.toString(16).padStart(6,"0");Bi[e]=xn(64,64,(r,a,o)=>{r.fillStyle=i,r.fillRect(0,0,a,o),r.fillStyle=s;for(let l=0;l<a;l+=16)r.fillRect(l,0,3,o),r.fillRect(0,l,a,3)},2,1)}return Bi[e]}var ye=[12158304,11039821,9395774,13212274],Ku=(n,t)=>{let e=Math.hypot(n+16,t+44);return e<5.3?.75:e<6.7?.45:0};function Se(n,t,e,i,s=6){n.rotation[t]+=(e-n.rotation[t])*Math.min(1,i*s)}function WM(n){let t="s"+n;if(!Bi[t]){let e="#"+n.toString(16).padStart(6,"0");Bi[t]=xn(128,128,(i,s,r)=>{i.fillStyle=e,i.fillRect(0,0,s,r);for(let a=0;a<2600;a++)i.fillStyle=Math.random()<.5?"rgba(255,225,190,.07)":"rgba(60,25,10,.09)",i.fillRect(L(0,s),L(0,r),L(1,2.5),L(1,2.5));for(let a=0;a<5;a++)i.fillStyle="rgba(190,70,60,.05)",i.beginPath(),i.arc(L(0,s),L(0,r),L(10,25),0,7),i.fill()},1,1)}return Bi[t]}function mu(n){let t="c"+n;if(!Bi[t]){let e="#"+n.toString(16).padStart(6,"0");Bi[t]=xn(64,64,(i,s,r)=>{i.fillStyle=e,i.fillRect(0,0,s,r);for(let a=0;a<s;a+=2)i.fillStyle="rgba(0,0,0,.07)",i.fillRect(a,0,1,r),i.fillStyle="rgba(255,255,255,.05)",i.fillRect(0,a,s,1);for(let a=0;a<14;a++)i.fillStyle="rgba(0,0,0,.08)",i.fillRect(L(0,s),0,L(1,3),r)},3,3)}return Bi[t]}function XM(n){let t=new ce,e=n.sc||1,i=null;t.rotation.order="YXZ",t.scale.setScalar(e),Ut.add(t);let s=ht(16777215,.62,{map:WM(n.skin)}),r=ht(16777215,1,{map:mu(n.top)}),a=ht(n.white?15329769:985864,.5),o=ht(657414,.3),l=ht(16052456,.3),c=n.sari||n.shorts?ht(16777215,1,{map:mu(n.low)}):ht(16777215,1,{map:GM(n.low,n.low2||1842204)}),h=ht(12106944,.3,{metalness:.8}),u=(A,T,R,O,b,E=t,B=1,Y=1,it=1)=>{let U=new Gt(A,T);return U.position.set(R,O,b),U.scale.set(B,Y,it),U.castShadow=!0,E.add(U),U},d=A=>new wn(A,14,10),f=(A,T,R,O=10)=>new Tn(A,T,R,O),g=(A,T,R)=>new Pi(A,T,R);if(u(new tl([[0,0],[.17,0],[.185,.14],[.2,.3],[.22,.44],[.2,.54],[.1,.6],[0,.62]].map(A=>new lt(A[0],A[1])),16),r,0,.95,0,t,1,1,.64),!n.sari){for(let A of[-1,1])u(g(.06,.01,.04),l,A*.04,1.56,.1,t).rotation.z=A*.5;for(let A=0;A<4;A++)u(d(.009),l,0,1.48-A*.1,.142)}let x=new ce;x.position.set(0,1.56,0),t.add(x),u(f(.045,.052,.11,10),s,0,.04,0,x),u(d(.1),s,0,.2,0,x,.9,1.14,1),u(d(.02),s,0,.185,.098,x,.85,1.3,1.1);for(let A of[-1,1])u(d(.024),s,A*.093,.2,0,x,.5,1,.8),u(d(.014),l,A*.036,.215,.086,x),u(d(.008),o,A*.036,.215,.098,x),u(g(.042,.008,.012),a,A*.037,.238,.09,x);u(g(.04,.006,.01),ht(6957604,.5),0,.145,.092,x),n.sari?(u(new wn(.113,14,10,0,6.283,0,1.7),c,0,.2,-.015,x,1,1.08,1.1),u(d(.05),a,0,.17,-.1,x)):u(new wn(.104,16,10,0,6.283,0,1.5),a,0,.215,-.012,x,1,1.02,1.04),n.cap&&(u(f(.1,.108,.075,14),l,0,.3,0,x),u(f(.1,.1,.01,14),l,0,.34,0,x)),n.must&&u(g(.065,.012,.012),a,0,.162,.097,x),n.beard&&u(d(.07),a,0,.09,.06,x,1,1.2,.8),n.sari?(u(f(.21,.3,.8,16),c,0,.55,0),u(f(.302,.302,.05,16),ht(14197580,.6),0,.2,0),u(g(.1,.66,.3),c,-.2,1.2,0).rotation.z=.06):n.shorts?u(f(.2,.215,.2,14),c,0,.9,0):(i=u(f(.2,.27,.62,16),c,0,.66,0),u(f(.21,.21,.07,14),c,0,.97,0)),n.gamchha&&(u(g(.07,.6,.27),ht(12859962,1),-.14,1.3,0).rotation.z=.25);let m=[],p=[],v=[],_=[];for(let A of[-1,1]){let T=new ce;T.position.set(A*.255,1.5,0),t.add(T),u(d(.058),r,0,0,0,T),u(f(.056,.047,.3,9),r,0,-.15,0,T);let R=new ce;R.position.y=-.3,T.add(R);let O=n.long?r:s;u(d(.045),O,0,0,0,R),u(f(.046,.036,.28,9),O,0,-.14,0,R),u(g(.065,.085,.028),s,0,-.33,0,R),u(g(.06,.05,.022),s,0,-.4,.005,R),u(d(.014),s,-A*.04,-.34,.02,R),m.push(T),p.push(R);let b=new ce;b.position.set(A*.095,.93,0),t.add(b),u(f(.068,.052,.44,10),s,0,-.22,0,b),n.shorts&&u(f(.08,.075,.27,10),c,0,-.13,0,b);let E=new ce;E.position.y=-.44,b.add(E),u(d(.05),s,0,0,0,E),u(f(.05,.036,.42,9),s,0,-.21,0,E),u(d(.036),s,0,-.42,0,E),u(g(.085,.022,.2),ht(2761760,.8),0,-.465,.05,E),u(g(.075,.02,.15),s,0,-.445,.07,E),v.push(b),_.push(E)}let S={g:t,skirt:i,legs:v,knees:_,arms:m,els:p,hd:x,sw:n.sari?.2:n.shorts?.5:.42,ph:L(0,6),yaw:0,dir:1,umb:null,lg:null,pl:null,wheels:[],hold0:null,hold1:null,ebend:-.3,yo:0,sc:e,s2:"norm",kind:n.kind||"walk",pose:n.pose,pose0:n.pose,seat:n.seat||.55,cup:!!n.cup,sp:n.sp||1.1};if(n.cup&&(u(f(.034,.028,.08,10),ht(15266546,.1,{transparent:!0,opacity:.5}),0,-.4,.07,p[1]),u(f(.03,.026,.06,10),ht(10768412,.25),0,-.405,.07,p[1])),n.pot){let A=new ce;A.position.set(0,-.42,.1),p[1].add(A),u(f(.065,.085,.13,12),h,0,0,0,A),u(f(.014,.02,.1,6),h,.07,.06,0,A).rotation.z=-1,u(new yr(.045,.008,6,10),o,-.08,.03,0,A),S.pot=A}if(n.prop==="basket"){u(f(.26,.15,.17,12),ht(11569738,1),0,1.86,0);for(let A=0;A<4;A++)u(d(.07),ht([4885034,12859946,9071146,3832378][A],1),L(-.1,.1),1.97,L(-.1,.1));S.hold0=S.hold1=-2,S.ebend=-1}if(n.prop==="umbrella"){let A=new ce;t.add(A),u(f(.012,.012,.95,5),ht(3355443,.5),.12,1.95,0,A),u(new oi(.62,.24,14,1,!0),ht(1710628,.9,{side:Xe}),.12,2.45,0,A),A.visible=!1,S.umb=A,S.hold1=-1.5,S.ebend=-.5}if(n.prop==="stick"&&(u(f(.02,.02,1.25,5),ht(6965804,.8),.3,.62,.2).rotation.x=.05,S.hold1=-.5,S.ebend=-.3),n.prop==="lantern"){let A=ht(7038296,.4,{metalness:.7}),T=new ce;T.position.set(0,-.42,.04),p[1].add(T),u(f(.045,.055,.07,8),A,0,0,0,T),u(f(.04,.045,.17,8,1,!0),new cn({color:16773840,transparent:!0,opacity:.3,roughness:.1}),0,.12,0,T),u(new oi(.025,.1,6),new On({color:16760928}),0,.1,0,T);let R=new mn(new on({map:mi,color:16751164,blending:En,depthWrite:!1,transparent:!0,opacity:0}));if(R.scale.set(2.2,2.2,1),R.position.y=.1,T.add(R),S.lg=R,n.light){let O=new br(16751168,0,16,2);O.position.y=.1,T.add(O),S.pl=O}}if(n.prop==="bike"){let A=new ce;A.position.set(0,0,.5),t.add(A);let T=ht(2763312,.5,{metalness:.5}),R=ht(1118481,.9);for(let O of[-.38,.38]){let b=new ce;b.position.set(0,.33,O),A.add(b);let E=new Gt(new yr(.33,.022,6,18),R);E.rotation.y=Yt/2,b.add(E),u(g(.01,.64,.01),T,0,0,0,b),u(g(.01,.01,.64),T,0,0,0,b),S.wheels.push(b)}u(g(.035,.035,.78),T,0,.62,0,A),u(g(.035,.5,.035),T,0,.62,-.2,A).rotation.x=.1,u(g(.035,.62,.035),T,0,.65,.36,A).rotation.x=-.25,u(g(.1,.04,.2),ht(1710618,.8),0,.92,-.22,A),u(g(.5,.03,.03),T,0,.99,.22,A),S.bk=A,S.hold0=S.hold1=-.95,S.ebend=-.2}if(n.r){let A=Math.hypot(n.r[2]-n.r[0],n.r[3]-n.r[1]);Object.assign(S,{x1:n.r[0],z1:n.r[1],x2:n.r[2],z2:n.r[3],L:A,r:!0,s:n.s0===void 0?L(0,A):n.s0*A})}return as.push(S),S}function ju(n,t,e){let i=t-n.yaw;i=Math.atan2(Math.sin(i),Math.cos(i)),n.yaw+=i*Math.min(1,e*5),n.g.rotation.y=n.yaw}function Dm(n,t,e){if(n.ph+=t*e*3.6,n.skirt){let s=Math.min(1,t*6);n.skirt.scale.y+=(1-n.skirt.scale.y)*s,n.skirt.position.y=.97-.31*n.skirt.scale.y}let i=Math.sin(n.ph);Se(n.g,"x",0,t,10),Se(n.legs[0],"x",i*n.sw,t,16),Se(n.legs[1],"x",-i*n.sw,t,16),Se(n.legs[0],"z",0,t,16),Se(n.legs[1],"z",0,t,16),Se(n.knees[0],"x",Math.max(0,i)*.9,t,16),Se(n.knees[1],"x",Math.max(0,-i)*.9,t,16);for(let s=0;s<2;s++){let r=s?n.hold1:n.hold0,a=s?i:-i;Se(n.arms[s],"z",0,t,16),r==null?(Se(n.arms[s],"x",a*.45,t,16),Se(n.els[s],"x",-.25-Math.max(0,a)*.35,t,16)):(Se(n.arms[s],"x",r,t,16),Se(n.els[s],"x",n.ebend,t,16))}Se(n.hd,"x",0,t),Se(n.hd,"y",0,t),n.g.position.y+=((n.yo||0)+Math.abs(Math.cos(n.ph))*.025-n.g.position.y)*Math.min(1,t*10);for(let s of n.wheels)s.rotation.x+=n.dir*e*t/.33}function Nm(n,t,e,i,s){let r=n.g.position.x,a=n.g.position.z,o=t-r,l=e-a,c=Math.hypot(o,l),h=n.door&&n.door.route[3],u=h?Math.hypot(r-h[0],a-h[1]):9;if(n.yo+=(Math.max(Ku(r,a),Math.max(0,Math.min(.4,(3-u)*1.5)))-n.yo)*Math.min(1,i*10),c<.12)return!0;let d=Math.min(c,s*i);return n.g.position.x+=o/c*d,n.g.position.z+=l/c*d,ju(n,Math.atan2(o,l),i),Dm(n,i,s),!1}function ba(n,t,e,i,s){let r=t[n.wi];return Nm(n,r[0],r[1],i,s)&&n.wi++,n.wi>=e}function qM(n,t){n.s+=n.dir*n.sp*t,n.s>n.L?(n.s=n.L,n.dir=-1):n.s<0&&(n.s=0,n.dir=1);let e=n.s/n.L;n.g.position.x=n.x1+(n.x2-n.x1)*e,n.g.position.z=n.z1+(n.z2-n.z1)*e,n.yo=0,ju(n,Math.atan2((n.x2-n.x1)*n.dir,(n.z2-n.z1)*n.dir),t),Dm(n,t,n.sp)}function Kh(n,t,e,i){i=i||n.pose||"stand";let s=n.arms,r=n.els,a=n.legs,o=n.knees,l=n.hd,c=n.ph,h=Math.sin(t*1.3+c),u=Math.max(0,Math.sin(t*.45+c)),d=u**6,f=i==="sit",g=i==="floor",x=i==="lie",m=i==="lean",p=i==="squat",v=g||x||m||p,_=[0,0],S=[.04,.04],A=[0,0];f?(_[0]=_[1]=-1.5,S[0]=S[1]=1.45):g?(_[0]=_[1]=-1.45,S[0]=S[1]=2.5,A[0]=-.55,A[1]=.55):x?(_[1]=-1,S[1]=1.9,S[0]=.05,A[1]=.1,A[0]=-.05):m?(_[0]=-.82,S[0]=.1,_[1]=-1.2,S[1]=1.3,A[0]=-.15,A[1]=.2):p?(_[0]=_[1]=-2,S[0]=S[1]=2,A[0]=-.2,A[1]=.2):(_[0]=-.03*h,_[1]=.03*h);for(let q=0;q<2;q++)Se(a[q],"x",_[q],e),Se(a[q],"z",A[q],e),Se(o[q],"x",S[q],e);let T=-.12,R=-.25,O=-.12,b=-.25,E=0,B=0,Y=0,it=Math.sin(t*.35+c)*.35,U=0;if(f||i==="stand"){let q=Math.max(0,Math.sin(t*.7+c*2))*(.5+.5*Math.sin(t*3.1));n.cup?(O=-.8-d*.4,b=-1.3-d*.8,Y=-d*.18,f?(T=-.5,R=-.6):(T=-.4-q*.4,R=-.9-q*.4*Math.sin(t*2.4))):(O=-.4-q*.4,b=-.9-q*.4*Math.sin(t*2.4),f&&(T=-.5,R=-.6))}else if(g){let q=n.hs||0,K=[-.62,-.06,-.1],$=[-.55,-.75,.25],nt=q===1||q===3?$:K,at=q===1||q===2?$:K;T=nt[0]+.025*h,R=nt[1],E=nt[2],O=at[0]-.025*h,b=at[1],B=-at[2],Y=-.32+.04*h,it=Math.sin(t*.3+c)*.1}else if(x)U=-Yt/2,T=O=-.4,R=b=-1.5,E=-.1,B=.1,Y=0,it=Math.sin(t*.25+c)*.12;else if(m)U=-.75,T=-.6,R=-.5,O=.75,b=-.1,B=.3,Y=.15,it=Math.sin(t*.25+c)*.1;else if(p)U=.1,T=O=-1.25,R=b=-.9,E=-.12,B=.12,Y=-.35,it=Math.sin(t*.3+c)*.1;else if(i==="pour"){let q=(t*.18+c)%1,K=Math.max(0,Math.min(1,Math.sin(q*Yt*2)*2.5));O=-1,b=-.6,T=-.7,R=-.7,Y=.3,it=0,n.pot&&Se(n.pot,"z",-K*.9,e),n.stream&&(n.stream.visible=K>.5)}if(v&&n.talk&&(it=n.tdir*.7,Y+=Math.sin(t*5+c)*.03*(n.talk===1?1:.3)),Se(s[0],"z",E,e),Se(s[1],"z",B,e),Se(s[0],"x",T,e),Se(r[0],"x",R,e),Se(s[1],"x",O,e),Se(r[1],"x",b,e),Se(l,"x",Y,e),Se(l,"y",it,e),Se(n.g,"x",U,e,5),n.skirt){let q=g?.5:1,K=Math.min(1,e*6);n.skirt.scale.y+=(q-n.skirt.scale.y)*K,n.skirt.position.y=.97-.31*n.skirt.scale.y}let H=n.sc,X=f?n.seat+.05-.93*H:g?n.seat+.12-.93*H:p?n.seat+.02-.64*H:m?n.seat+.14-.93*H*Math.cos(.75):x?n.seat+.14*H+.03:n.yo;n.g.position.y+=(X-n.g.position.y)*Math.min(1,e*6),n.fy!==void 0&&ju(n,n.fy,e)}function gu(n,t,e,i){Ut.add(n.bk),n.bk.position.set(t,Ku(t,e),e),n.bk.rotation.set(0,i,.12),n.parked=!0,n.hold0=n.hold1=null}function Wp(n){n.g.add(n.bk),n.bk.position.set(0,0,.5),n.bk.rotation.set(0,0,0),n.parked=!1,n.hold0=n.hold1=-.95,n.ebend=-.2}var hi={x:-31,z:-48},Om=[],Sa;am.r=2.4;var YM=(()=>{let n=new ce;n.position.set(hi.x,0,hi.z),Ut.add(n);let t=ht(12106944,.3,{metalness:.8}),e=ht(14675694,.1,{transparent:!0,opacity:.4});pi(9,8,eu,hi.x+1,.03,hi.z);for(let[r,a]of[[-2,-2.1],[-2,2.1],[2.3,-2.1],[2.3,2.1]])It(.07,.08,2.8,Oe,r,1.4,a,8,n);Wt(5.6,.09,5,Al[0],.2,2.88,0,0,n).rotation.z=-.07,Wt(.1,2.4,4.3,Kp[1],-2,1.3,0,0,n),Wt(4.3,2.4,.1,Al[1],.15,1.3,-2.1,0,n),Wt(1,.95,3.4,Oe,.9,.475,0,0,n),Wt(1.14,.06,3.5,ht(9068084),.9,.98,0,0,n),Wt(.45,.06,3.2,Oe,-1.7,1.6,0,0,n);for(let r=0;r<6;r++)It(.11,.11,.22,e,-1.7,1.74,-1.3+r*.52,10,n);for(let r of[-1.2,-.7,-.2])It(.1,.1,.2,e,1.1,1.1,r,10,n);for(let r=0;r<7;r++)It(.03,.04,.2,ht(14729264,.7),1.9,2.35,1.2+Math.sin(r)*.12,6,n).rotation.set(Math.sin(r*2)*.4,0,Math.cos(r*2)*.5);It(.36,.44,.55,eu,-1,.28,-1.5,12,n),It(.17,.21,.3,t,-1,.74,-1.7,12,n),It(.2,.2,.26,ht(2762274,.5,{metalness:.6}),-1,.72,-1.25,12,n),Sa=new mn(new on({map:mi,color:16742944,blending:En,depthWrite:!1,transparent:!0,opacity:.6})),Sa.scale.set(.7,.7,1),Sa.position.set(-.62,.42,-1.5),n.add(Sa);for(let r=0;r<8;r++){let a=new mn(new on({map:mi,color:16777215,transparent:!0,depthWrite:!1,opacity:0}));n.add(a),Om.push({m:a,x:-1,y:.95,z:-1.7,o:r/8})}let i=new Gt(new Yn(2.4,.6),ht(16777215,.8,{map:xn(512,128,(r,a,o)=>{r.fillStyle="#1f4a2c",r.fillRect(0,0,a,o),r.strokeStyle="#e8d9a0",r.lineWidth=6,r.strokeRect(5,5,a-10,o-10),r.fillStyle="#fff3c0",r.font="bold 62px Nirmala UI,Vrinda,Noto Sans Bengali,Arial",r.textAlign="center",r.textBaseline="middle",r.fillText("\u099A\u09BE-\u098F\u09B0 \u09A6\u09CB\u0995\u09BE\u09A8",a/2,o/2+4)},1,1)}));i.position.set(2.42,2.5,0),i.rotation.y=Yt/2,n.add(i),su(hi.x+1.6,2.35,hi.z+1.5,!1,.5),Wt(.5,.06,3,Oe,3.3,.47,0,0,n);for(let r of[-1.3,1.3])It(.05,.05,.45,Oe,3.3,.22,r,6,n);It(.03,.025,.08,e,.62,1.05,.1,8,n);let s=It(.008,.008,.26,ht(10768412,.2),.62,1.17,.1,5,n);return s.visible=!1,s})();function ZM(n,t,e){if($n(n,t,8))return;let i=24*e,s=[],r=new Ce,a=new Ft;It(1.2*e,2.5*e,i,Oi,n,i/2,t,14);for(let o=0;o<9;o++){let l=o/9*Yt*2,c=It(.25*e,.9*e,4*e,Oi,n+Math.cos(l)*2*e,1.6*e,t+Math.sin(l)*2*e,7);c.rotation.z=Math.cos(l)*.4,c.rotation.x=-Math.sin(l)*.4}for(let o=0;o<10;o++){let l=o/10*Yt*2,c=It(.25*e,.65*e,9*e,Oi,n+Math.cos(l)*3*e,i*.78,t+Math.sin(l)*3*e,7);c.rotation.z=-Math.cos(l)*.95,c.rotation.x=Math.sin(l)*.95}for(let o=0;o<30;o++){let l=L(0,Yt*2),c=L(0,10*e),h=new Gt(new Li(L(3,5)*e,1),Ta[o%4]);h.position.set(n+Math.cos(l)*c,L(i*.72,i*1.05),t+Math.sin(l)*c),h.scale.set(1.3,.8,1.1),h.castShadow=!0,Ut.add(h),s.push(h),Ua.push({o:h,ph:L(0,6),k:2})}{let o=Math.round(12e3*e),l=new ln(Cl,Rl,o);for(let c=0;c<o;c++){let h=s[c%s.length],u=h.geometry.parameters.radius*L(.45,1.12),d=new P(L(-1,1),L(-.6,1),L(-1,1)).normalize();r.position.set(h.position.x+d.x*u*1.3,h.position.y+d.y*u*.75,h.position.z+d.z*u*1.1),r.rotation.set(L(0,6.3),L(0,6.3),L(0,6.3)),r.scale.setScalar(e*L(.8,1.4)),r.updateMatrix(),l.setMatrixAt(c,r.matrix),a.setHSL(L(.2,.32),L(.35,.65),L(.4,.7)),l.setColorAt(c,a)}Ut.add(l)}{let c=new ln(Cl,Rl,288),h=0;for(let u=0;u<18;u++){let d=L(0,Yt*2),f=L(2,10)*e,g=L(8,i*.8),x=n+Math.cos(d)*f,m=t+Math.sin(d)*f,p=i*L(.75,.95);It(.03*e,.05*e,g,$p,x,p-g/2,m,5);for(let v=0;v<16;v++)r.position.set(x+L(-.2,.2),p-g*(v+L(0,.8))/16,m+L(-.2,.2)),r.rotation.set(L(-.6,.6),L(0,6.3),L(-.6,.6)),r.scale.setScalar(e*L(.5,.9)),r.updateMatrix(),c.setMatrixAt(h,r.matrix),a.setHSL(L(.22,.34),L(.4,.7),L(.35,.6)),c.setColorAt(h++,a)}Ut.add(c)}je.push({x:n,z:t,r:2.6*e})}for(let[n,t,e]of[[-48,-66,1.4],[-26,-80,1.6],[-64,-50,1.3],[14,-72,1.5],[-46,-50,1.15]])ZM(n,t,e);var ui={x:-16,z:-44},_u=Math.atan2(135,-355),Qu=Math.atan2(Math.cos(_u),Math.sin(_u)),Fm=(n,t,e)=>[ui.x+Math.cos(n)*t+L(-.05,.05),ui.z+Math.sin(n)*t+L(-.05,.05),_u+(e||0)],JM=[0,1,2,3,4,5,6,7].map(n=>Fm(Qu+(n-3.5)*.17,5+(n%2?.1:-.04),L(-.12,.12))),$M=[-.66,-.4,.14,.4,.66].map((n,t)=>Fm(Qu+n,3.95+(t%2?.08:0),L(-.1,.1)));{let n=ht(16777215,1,{map:mu(11901534)}),t=.85,e=new Gt(new ma(3.3,5.28,28,1,-Qu-t,2*t),n);e.rotation.x=-Yt/2,e.position.set(ui.x,.758,ui.z),e.receiveShadow=!0,Ut.add(e)}function Xp(n,t,e,i){let r=Math.atan2(t-ui.z,n-ui.x),a=Math.atan2(i-ui.z,e-ui.x),o=Math.atan2(Math.sin(a-r),Math.cos(a-r)),l=Math.max(1,Math.ceil(Math.abs(o)/.4)),c=[];for(let h=0;h<=l;h++){let u=r+o*h/l;c.push([ui.x+Math.cos(u)*7.8,ui.z+Math.sin(u)*7.8])}return c.push([e,i]),c}var jh=0,qp=0;function Me(n){let t=XM(n);return t.door=Au[n.home],n.kind==="kid"?(t.ki=jh,t.kpose="floor",t.hs=[0,1,2,3,1,0,3,2][jh%8],t.seatP=JM[jh++]):n.kind==="elder"&&(t.kpose="floor",t.hs=[0,2,3,0,1][qp%5],t.seatP=$M[qp++]),t.dl=n.kind==="elder"?L(1,5):L(1,14),t.dl2=L(1,9),n.spot&&(t.spot=n.spot,t.g.position.set(n.spot[0],0,n.spot[1]),t.yaw=t.fy=n.spot[2],t.g.rotation.y=t.yaw,n.pose==="sit"&&(t.g.position.y=t.seat+.05-.93*t.sc)),t}{let n=hi.x,t=hi.z;Me({skin:ye[2],top:14275261,low:3824266,low2:14737632,must:!0,gamchha:!0,pot:!0,kind:"stall",pose:"pour",home:4,spot:[n,t+.35,Yt/2]}).stream=YM,Me({skin:ye[1],top:14998731,low:6958895,low2:14540253,cap:!0,white:!0,beard:!0,cup:!0,kind:"stall",pose:"sit",home:5,spot:[n+3.3,t-.9,-Yt/2],sp:1}),Me({skin:ye[0],top:3828378,low:2767402,low2:1118481,must:!0,cup:!0,kind:"stall",pose:"sit",home:0,spot:[n+3.3,t,-Yt/2]}),Me({skin:ye[3],top:9075290,low:8007471,low2:14211280,gamchha:!0,cup:!0,kind:"stall",pose:"sit",home:1,spot:[n+3.3,t+.9,-Yt/2]}),Me({skin:ye[2],top:13138490,low:3099274,low2:14540253,must:!0,cup:!0,kind:"stall",pose:"stand",home:2,spot:[n+4.8,t+2.3,0]}),Me({skin:ye[0],top:8034992,low:3813178,low2:13421772,kind:"stall",pose:"stand",home:9,spot:[n+4.8,t+3.6,Yt]});let e=Me({skin:ye[3],top:13082970,low:9056058,low2:2236962,prop:"bike",cup:!0,must:!0,kind:"stall",pose:"stand",home:8,spot:[n+2.4,t-2.3,-.7]});gu(e,n+3.4,t-2.9,.25),e.bpark=[n+3.4,t-2.9,.25]}Me({skin:ye[0],top:15262936,low:3104650,low2:15263976,cap:!0,must:!0,prop:"lantern",light:!0,home:0,r:[-1.6,78,-1.6,-95],sp:1.35});Me({skin:ye[1],top:14733488,low:12859178,sari:!0,prop:"basket",home:1,r:[1.9,-92,1.9,70],sp:1.1});Me({skin:ye[2],top:10134922,low:3832402,low2:14737616,must:!0,gamchha:!0,home:8,r:[-90,-33.6,90,-33.6],sp:1.5});Me({skin:ye[3],top:14169386,low:3099274,shorts:!0,sc:.6,kind:"kid",r:[.2,10,.2,-60],sp:1,s0:.3});Me({skin:ye[0],top:15777856,low:3815994,shorts:!0,sc:.55,kind:"kid",r:[.75,10,.75,-60],sp:1,s0:.3});Me({skin:ye[1],top:3840602,low:8010282,shorts:!0,sc:.58,kind:"kid",r:[-8.4,-36,-8.4,-52],sp:1,s0:.2});Me({skin:ye[2],top:15261896,low:3107466,shorts:!0,sc:.52,kind:"kid",r:[-9.2,-50,-9.2,-37],sp:1,s0:.6});Me({skin:ye[2],top:14211280,low:8007471,low2:14540253,cap:!0,white:!0,beard:!0,prop:"stick",home:2,r:[-.6,-15,-.6,45],sp:.7});Me({skin:ye[1],top:13680800,low:3108789,sari:!0,prop:"umbrella",home:3,r:[2.3,60,2.3,-80],sp:1});Me({skin:ye[3],top:13082970,low:9056058,low2:2236962,must:!0,prop:"bike",home:7,r:[.5,-85,.5,60],sp:1.7});Me({skin:ye[2],top:6983605,low:9056058,low2:14540253,must:!0,gamchha:!0,prop:"lantern",light:!1,home:9,r:[80,-36.6,-85,-36.6],sp:1.25});Me({skin:ye[0],top:15127216,low:3115610,sari:!0,prop:"basket",home:6,r:[-70,-35,60,-35],sp:1});Me({skin:ye[2],top:4159684,low:2763322,shorts:!0,sc:.57,kind:"kid",r:[-6.8,-34,-6.8,-56],sp:1.1,s0:.5});Me({skin:ye[0],top:14190650,low:5913130,shorts:!0,sc:.5,kind:"kid",r:[-3.2,-10,-3.2,-50],sp:1.1,s0:.4});Me({skin:ye[3],top:12073562,low:3820090,shorts:!0,sc:.54,kind:"kid",r:[3,-5,3,-58],sp:1.1,s0:.7});Me({skin:ye[1],top:6989898,low:3100522,shorts:!0,sc:.6,kind:"kid",r:[1.2,-8,1.2,-58],sp:1.1,s0:.2});Me({skin:ye[1],top:14998731,low:6958895,low2:14540253,cap:!0,white:!0,beard:!0,kind:"elder",r:[-2.2,-18,-2.2,-60],sp:.7});Me({skin:ye[2],top:14209208,low:3099242,low2:14737632,cap:!0,must:!0,white:!0,kind:"elder",r:[3.6,-12,3.6,-54],sp:.65});Me({skin:ye[0],top:10134922,low:3824186,low2:14211280,must:!0,gamchha:!0,kind:"elder",r:[-4,2,-4,-48],sp:.6});Me({skin:ye[3],top:13351306,low:8007482,low2:14540253,cap:!0,white:!0,beard:!0,kind:"elder",r:[-5.4,-28,-5.4,-56],sp:.7});Me({skin:ye[1],top:12109e3,low:4864602,low2:13684944,must:!0,kind:"elder",r:[2.6,-26,2.6,-62],sp:.6});var Yp=!1,bl=0,ue={next:6,dur:0,t:0,a:null,b:null};function KM(n,t){let e=zn===Qe[6];e&&!Yp&&(bl=0),Yp=e,bl+=n;let i=At.lamp,s=.85+.15*Math.sin(t*9)*Math.sin(t*3.7),r=At.rain>.35;for(let l of Au){let c=0,h=0;for(let u of as)if(u.door===l){let d=u.s2;d==="open"||d==="enter"||d==="exitOpen"||d==="exit"?c=1:d==="inside"&&h++}l.o+=(c-l.o)*Math.min(1,n*3),l.dp.rotation.y=l.o*1.75,l.dm.emissiveIntensity=h?.6*l.o:0}let a=as.every(l=>l.kind!=="elder"||l.s2==="sit"),o=!as.some(l=>l.kind==="kid"&&(l.s2==="toSeat"||l.s2==="sit"));for(let l of as){let c=l.door,h=Math.max(.9,Math.min(l.sp,1.5));switch(l.s2){case"norm":e&&bl>l.dl&&(l.kind!=="kid"||a||bl>l.dl+50)?(l.wi=0,l.kind==="kid"||l.kind==="elder"?(l.path=Xp(l.g.position.x,l.g.position.z,l.seatP[0],l.seatP[1]),l.s2="toSeat"):(l.parked&&l.bk&&Wp(l),l.s2="toDoor")):l.r?qM(l,n):Kh(l,t,n);break;case"toDoor":ba(l,c.route,3,n,h)&&(l.fy=c.yaw,l.s2="open",l.bk&&!l.parked&&gu(l,c.bike[0],c.bike[1],c.ang));break;case"open":Kh(l,t,n,"stand"),c.o>.8&&(l.wi=3,l.s2="enter");break;case"enter":ba(l,c.route,5,n,1)&&(l.g.visible=!1,l.s2="inside",l.w=0);break;case"inside":e?l.w=0:(l.w+=n,l.w>l.dl2&&(l.s2="exitOpen",l.yo=.4,l.g.position.set(c.route[4][0],.4,c.route[4][1]),l.yaw=l.fy=c.yaw+Yt,l.g.rotation.y=l.yaw));break;case"exitOpen":c.o>.8&&(l.g.visible=!0,l.wi=0,l.s2="exit");break;case"exit":ba(l,c.rev,5,n,1)&&(l.s2="back",l.bk&&l.parked&&Wp(l));break;case"back":{let u=l.r?l.x1+(l.x2-l.x1)*l.s/l.L:l.spot[0],d=l.r?l.z1+(l.z2-l.z1)*l.s/l.L:l.spot[1];Nm(l,u,d,n,h)&&(l.s2="norm",l.pose=l.pose0,l.bpark&&l.bk&&!l.parked&&gu(l,l.bpark[0],l.bpark[1],l.bpark[2]));break}case"toSeat":ba(l,l.path,l.path.length,n,h)&&(l.s2="sit",l.pose=l.kpose,l.seat=Ku(l.seatP[0],l.seatP[1]),l.fy=l.seatP[2],l.w=0);break;case"sit":if(Kh(l,t,n),e)l.w=0;else if(l.w+=n,l.w>l.dl2&&(l.kind!=="elder"||o||l.w>l.dl2+45)){l.pose=l.pose0,l.wi=0;let u=l.r?l.x1+(l.x2-l.x1)*l.s/l.L:l.spot[0],d=l.r?l.z1+(l.z2-l.z1)*l.s/l.L:l.spot[1];l.path=Xp(l.g.position.x,l.g.position.z,u,d),l.s2="leave"}break;case"leave":ba(l,l.path,l.path.length,n,h)&&(l.s2="back");break}l.umb&&(l.umb.visible=r),l.lg&&(l.lg.material.opacity=Math.min(1,i*.85+At.rain*.3)*s,l.pl&&(l.pl.intensity=i*16*s))}{let l=as.filter(c=>c.kind==="kid"&&c.s2==="sit").sort((c,h)=>c.ki-h.ki);if(ue.dur&&(!l.includes(ue.a)||!l.includes(ue.b))&&(ue.a&&(ue.a.talk=0),ue.b&&(ue.b.talk=0),ue.dur=0),l.length<2)for(let c of as)c.kind==="kid"&&(c.talk=0);else{if(ue.next-=n,!ue.dur&&ue.next<0){let c=Math.floor(L(0,l.length-1));ue.a=l[c],ue.b=l[c+1],ue.dur=L(4,9),ue.t=0}if(ue.dur){ue.t+=n;let c=ue.t<ue.dur*.55?ue.a:ue.b;ue.a.talk=c===ue.a?1:2,ue.b.talk=c===ue.b?1:2,ue.a.tdir=1,ue.b.tdir=-1,ue.t>ue.dur&&(ue.a.talk=ue.b.talk=0,ue.dur=0,ue.next=L(9,22))}}}for(let l of Om){let c=(t*.3+l.o)%1;l.m.position.set(l.x+Math.sin(t*1.7+l.o*9)*.06*c,l.y+c*1.1,l.z),l.m.scale.setScalar(.25+c*.7),l.m.material.opacity=.2*(1-c)*Math.min(1,c*8)}Sa.material.opacity=.55+.2*Math.sin(t*17)*Math.sin(t*5.3)}var Us=null,Qh=0,tu=new P;function jM(n,t){if(!Et||!Ee.m)return;if(!Us){let l=Et.createGain(),c=Et.createGain(),h=Et.createStereoPanner();l.gain.value=0,c.gain.value=0,l.connect(h),c.connect(h),h.connect(Ee.m);let u=Ul(Pa(!0)),d=Ul(Pa(!0));for(let[g,x]of[[380,3.3],[820,4.4],[1600,5.3]]){let m=Et.createBiquadFilter();m.type="bandpass",m.frequency.value=g,m.Q.value=2.2;let p=Et.createGain();p.gain.value=.35;let v=Et.createOscillator(),_=Et.createGain();v.frequency.value=x,_.gain.value=.3,v.connect(_),_.connect(p.gain),v.start(),u.connect(m),m.connect(p),p.connect(l)}let f=Et.createBiquadFilter();f.type="highpass",f.frequency.value=3500,d.connect(f),f.connect(c),Us={vol:l,sg:c,pn:h};return}let e=ze.position,i=hi.x-e.x,s=hi.z-e.z,r=Math.hypot(i,s),a=Math.pow(Math.max(0,1-r/36),2),o=0;for(let l of as)l.kind==="stall"&&l.s2==="norm"&&o++;if(ze.getWorldDirection(tu),Us.pn.pan.value=Math.max(-1,Math.min(1,(-i*tu.z+s*tu.x)/(r+.1)))*.7,Us.vol.gain.setTargetAtTime(un?0:.5*a*o/7,Et.currentTime,.3),Us.sg.gain.setTargetAtTime(un?0:.03*a,Et.currentTime,.3),Qh-=n,Qh<0&&(Qh=L(2.5,7),!un&&a>.02&&o>0)){let l=Et.currentTime,c=L(2600,3600);vn(c,c*.93,l,.1,.03*a,"sine",Us.sg),vn(c*1.5,c*1.4,l+.07,.08,.02*a,"sine",Us.sg)}}var QM=(n,t)=>((n-38)/17.6)**2+((t+25)/12)**2<1&&!(n>17&&n<32.5&&Math.abs(t+25)<1),xu=new ll,Zp=0;function Bm(){requestAnimationFrame(Bm);let n=Math.min(xu.getDelta(),.05),t=xu.elapsedTime;if(yn.isLocked||Os){let r=Jn.ShiftLeft||Ea,a=r?11:5.5,o=xa.clamp((Jn.KeyW||Jn.ArrowUp?1:0)-(Jn.KeyS||Jn.ArrowDown?1:0)+ls.y,-1,1),l=xa.clamp((Jn.KeyD||Jn.ArrowRight?1:0)-(Jn.KeyA||Jn.ArrowLeft?1:0)+ls.x,-1,1),c=ze.position.x,h=ze.position.z;o&&yn.moveForward(o*a*n),l&&yn.moveRight(l*a*n);let u=ze.position;for(let d of je){if(!d.r)continue;let f=u.x-d.x,g=u.z-d.z,x=Math.hypot(f,g),m=d.r+.5;x<m&&x>0&&(u.x=d.x+f/x*m,u.z=d.z+g/x*m)}QM(u.x,u.z)&&(u.x=c,u.z=h),u.x=xa.clamp(u.x,-342,342),u.z=xa.clamp(u.z,-342,342),(o||l)&&(Zp+=n*(r?13:9)),Ol&&va===0&&(ya=6.5),Ol=!1,ya-=20*n,va=Math.max(0,va+ya*n),va===0&&ya<0&&(ya=0),u.y=1.7+va+(o||l?Math.sin(Zp)*.045:0)+(u.x>17.5&&u.x<32.5&&Math.abs(u.z+25)<1?.65:0)}let e=.75+.25*Math.sin(t*.35)+.15*Math.sin(t*1.1+1),i=At.wind*e;Pl.t.value=t,Pl.w.value=i*.7,j1(n),yu.offset.set(t*(.01+.02*At.rain),t*(.015+.03*At.rain)),wu.position.y=.14+Math.sin(t*2)*.03;for(let r of Ua){let a=Math.max(0,Math.sin(t*.32+r.ph*1.7)*Math.sin(t*.21+r.ph*.9+1)),o=Math.sin(t*(.8+i*.5)+r.ph)*(.008+.05*i*(.2+1.6*a));r.k===1?r.o.rotation.x=r.b+o*1.4:(r.o.rotation.z=o,r.o.rotation.x=o*.5)}for(let r of sm){let a=.85+.15*Math.sin(t*9+r.ph)*Math.sin(t*3.7+r.ph*2),o=Ur*(r.st?fu:1);r.pl&&(r.pl.intensity=At.lamp*26*a*o),r.glow.material.opacity=At.lamp*.8*a*o,r.flame.scale.y=.8+.4*a}Z1(n,t,i),Ca=Math.max(0,Ca-n*2.5),At.rain>.6&&Math.random()<n*.07&&Y1(),em.forEach((r,a)=>{r.position.x+=n*(1+a%3)*(.5+At.wind*2),r.position.x>450&&(r.position.x=-450)});let s=Lu.geometry.attributes.position;for(let r=0;r<au.length;r++){let a=au[r];s.setXYZ(r,a[0]+Math.sin(t*.5+a[3])*2,a[1]+Math.sin(t*1.3+a[3]*2)*.6,a[2]+Math.cos(t*.4+a[3])*2)}s.needsUpdate=!0,KM(n,t),jM(n,t),VM(t,n),vM(t),Rn.render(Ut,ze)}Bm();addEventListener("resize",()=>{ze.aspect=innerWidth/innerHeight,ze.updateProjectionMatrix(),Rn.setSize(innerWidth,innerHeight)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
