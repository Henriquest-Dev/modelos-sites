var Co="170";var Pc=0,Vo=1,Dc=2;var J1=1,yo=2,je=3,Cn=0,Me=1,tn=2,xn=0,oi=1,Ho=2,Go=3,Wo=4,Uc=5,Pn=100,Nc=101,Fc=102,Oc=103,Bc=104,zc=200,kc=201,Vc=202,Hc=203,Jr=204,Kr=205,Gc=206,Wc=207,Xc=208,qc=209,Yc=210,Zc=211,Jc=212,Kc=213,Qc=214,Qr=0,jr=1,$r=2,ui=3,ta=4,ea=5,na=6,ia=7,K1=0,jc=1,$c=2,vn=0,tl=1,el=2,nl=3,Mo=4,il=5,sl=6,rl=7;var Q1=300,di=301,fi=302,sa=303,ra=304,rr=306,zi=1e3,Nn=1001,aa=1002,Oe=1003,al=1004;var is=1005;var He=1006,pr=1007;var Fn=1008;var rn=1009,j1=1010,$1=1011,ki=1012,So=1013,On=1014,en=1015,ji=1016,bo=1017,Ao=1018,pi=1020,tc=35902,ec=1021,nc=1022,Fe=1023,ic=1024,sc=1025,ci=1026,mi=1027,rc=1028,Eo=1029,ac=1030,wo=1031;var To=1033,Ts=33776,Rs=33777,Is=33778,Ls=33779,oa=35840,ca=35841,la=35842,ha=35843,ua=36196,da=37492,fa=37496,pa=37808,ma=37809,ga=37810,_a=37811,xa=37812,va=37813,Ca=37814,ya=37815,Ma=37816,Sa=37817,ba=37818,Aa=37819,Ea=37820,wa=37821,Ps=36492,Ta=36494,Ra=36495,oc=36283,Ia=36284,La=36285,Pa=36286;var Ds=2300,Da=2301,mr=2302,Xo=2400,qo=2401,Yo=2402;var ol=3200,cl=3201;var cc=0,ll=1,gn="",ue="srgb",yi="srgb-linear",ar="linear",Qt="srgb";var Xn=7680;var Zo=519,hl=512,ul=513,dl=514,lc=515,fl=516,pl=517,ml=518,gl=519,Jo=35044;var Ko="300 es",nn=2e3,Us=2001,yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},me=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gr=Math.PI/180,Ns=180/Math.PI;function Mi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(me[i&255]+me[i>>8&255]+me[i>>16&255]+me[i>>24&255]+"-"+me[t&255]+me[t>>8&255]+"-"+me[t>>16&15|64]+me[t>>24&255]+"-"+me[e&63|128]+me[e>>8&255]+"-"+me[e>>16&255]+me[e>>24&255]+me[n&255]+me[n>>8&255]+me[n>>16&255]+me[n>>24&255]).toLowerCase()}function _e(i,t,e){return Math.max(t,Math.min(e,i))}function _l(i,t){return(i%t+t)%t}function _r(i,t,e){return(1-e)*i+e*t}function wi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],C=s[0],m=s[3],f=s[6],w=s[1],b=s[4],y=s[7],F=s[2],R=s[5],I=s[8];return r[0]=a*C+o*w+c*F,r[3]=a*m+o*b+c*R,r[6]=a*f+o*y+c*I,r[1]=l*C+h*w+u*F,r[4]=l*m+h*b+u*R,r[7]=l*f+h*y+u*I,r[2]=d*C+p*w+g*F,r[5]=d*m+p*b+g*R,r[8]=d*f+p*y+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/g;return t[0]=u*C,t[1]=(s*l-h*n)*C,t[2]=(o*n-s*a)*C,t[3]=d*C,t[4]=(h*e-s*c)*C,t[5]=(s*r-o*e)*C,t[6]=p*C,t[7]=(n*c-l*e)*C,t[8]=(a*e-n*r)*C,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(xr.makeScale(t,e)),this}rotate(t){return this.premultiply(xr.makeRotation(-t)),this}translate(t,e){return this.premultiply(xr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xr=new Bt;function hc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Vi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xl(){let i=Vi("canvas");return i.style.display="block",i}var Qo={};function Di(i){i in Qo||(Qo[i]=!0,console.warn(i))}function vl(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Cl(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function yl(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var qt={enabled:!0,workingColorSpace:yi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Qt&&(i.r=sn(i.r),i.g=sn(i.g),i.b=sn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Qt&&(i.r=li(i.r),i.g=li(i.g),i.b=li(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===gn?ar:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function sn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function li(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var jo=[.64,.33,.3,.6,.15,.06],$o=[.2126,.7152,.0722],t1=[.3127,.329],e1=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),n1=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qt.define({[yi]:{primaries:jo,whitePoint:t1,transfer:ar,toXYZ:e1,fromXYZ:n1,luminanceCoefficients:$o,workingColorSpaceConfig:{unpackColorSpace:ue},outputColorSpaceConfig:{drawingBufferColorSpace:ue}},[ue]:{primaries:jo,whitePoint:t1,transfer:Qt,toXYZ:e1,fromXYZ:n1,luminanceCoefficients:$o,outputColorSpaceConfig:{drawingBufferColorSpace:ue}}});var qn,Ua=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{qn===void 0&&(qn=Vi("canvas")),qn.width=t.width,qn.height=t.height;let n=qn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=qn}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=sn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(sn(e[n]/255)*255):e[n]=sn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ml=0,Fs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ml++}),this.uuid=Mi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vr(s[a].image)):r.push(vr(s[a]))}else r=vr(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function vr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sl=0,Se=class i extends yn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Nn,s=Nn,r=He,a=Fn,o=Fe,c=rn,l=i.DEFAULT_ANISOTROPY,h=gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sl++}),this.uuid=Mi(),this.name="",this.source=new Fs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Q1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zi:t.x=t.x-Math.floor(t.x);break;case Nn:t.x=t.x<0?0:1;break;case aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zi:t.y=t.y-Math.floor(t.y);break;case Nn:t.y=t.y<0?0:1;break;case aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Se.DEFAULT_IMAGE=null;Se.DEFAULT_MAPPING=Q1;Se.DEFAULT_ANISOTROPY=1;var jt=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],g=c[9],C=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-C)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+C)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,y=(p+1)/2,F=(f+1)/2,R=(h+d)/4,I=(u+C)/4,T=(g+m)/4;return b>y&&b>F?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=R/n,r=I/n):y>F?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=R/s,r=T/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=I/r,s=T/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(u-C)*(u-C)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-C)/w,this.z=(d-h)/w,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Na=class extends yn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new jt(0,0,t,e),this.scissorTest=!1,this.viewport=new jt(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Se(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Fs(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends Na{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Os=class extends Se{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fa=class extends Se{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],C=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=C;return}if(u!==C||c!==d||l!==p||h!==g){let m=1-o,f=c*d+l*p+h*g+u*C,w=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){let F=Math.sqrt(b),R=Math.atan2(F,f*w);m=Math.sin(m*R)/F,o=Math.sin(o*R)/F}let y=o*w;if(c=c*m+d*y,l=l*m+p*y,h=h*m+g*y,u=u*m+C*y,m===1-o){let F=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=F,l*=F,h*=F,u*=F}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*p-l*d,t[e+1]=c*g+h*d+l*u-o*p,t[e+2]=l*g+h*p+o*d-c*u,t[e+3]=h*g-o*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u+d*p*g;break;case"YZX":this._x=d*h*u+l*p*g,this._y=l*p*u+d*h*g,this._z=l*h*g-d*p*u,this._w=l*h*u-d*p*g;break;case"XZY":this._x=d*h*u-l*p*g,this._y=l*p*u-d*h*g,this._z=l*h*g+d*p*u,this._w=l*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(i1.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(i1.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Cr.copy(this).projectOnVector(t),this.sub(Cr)}reflect(t){return this.sub(Cr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cr=new P,i1=new Mn,Bn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(De.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(De.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=De.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,De):De.fromBufferAttribute(r,a),De.applyMatrix4(t.matrixWorld),this.expandByPoint(De);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ss.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ss.copy(n.boundingBox)),ss.applyMatrix4(t.matrixWorld),this.union(ss)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,De),De.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ti),rs.subVectors(this.max,Ti),Yn.subVectors(t.a,Ti),Zn.subVectors(t.b,Ti),Jn.subVectors(t.c,Ti),hn.subVectors(Zn,Yn),un.subVectors(Jn,Zn),An.subVectors(Yn,Jn);let e=[0,-hn.z,hn.y,0,-un.z,un.y,0,-An.z,An.y,hn.z,0,-hn.x,un.z,0,-un.x,An.z,0,-An.x,-hn.y,hn.x,0,-un.y,un.x,0,-An.y,An.x,0];return!yr(e,Yn,Zn,Jn,rs)||(e=[1,0,0,0,1,0,0,0,1],!yr(e,Yn,Zn,Jn,rs))?!1:(as.crossVectors(hn,un),e=[as.x,as.y,as.z],yr(e,Yn,Zn,Jn,rs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,De).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(De).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ye[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ye[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ye[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ye[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ye[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ye[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ye[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ye[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ye),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ye=[new P,new P,new P,new P,new P,new P,new P,new P],De=new P,ss=new Bn,Yn=new P,Zn=new P,Jn=new P,hn=new P,un=new P,An=new P,Ti=new P,rs=new P,as=new P,En=new P;function yr(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){En.fromArray(i,r);let o=s.x*Math.abs(En.x)+s.y*Math.abs(En.y)+s.z*Math.abs(En.z),c=t.dot(En),l=e.dot(En),h=n.dot(En);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var bl=new Bn,Ri=new P,Mr=new P,Hi=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):bl.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ri.subVectors(t,this.center);let e=Ri.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ri,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ri.copy(t.center).add(Mr)),this.expandByPoint(Ri.copy(t.center).sub(Mr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ze=new P,Sr=new P,os=new P,dn=new P,br=new P,cs=new P,Ar=new P,Oa=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ze)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ze.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ze.copy(this.origin).addScaledVector(this.direction,e),Ze.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Sr.copy(t).add(e).multiplyScalar(.5),os.copy(e).sub(t).normalize(),dn.copy(this.origin).sub(Sr);let r=t.distanceTo(e)*.5,a=-this.direction.dot(os),o=dn.dot(this.direction),c=-dn.dot(os),l=dn.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let C=1/h;u*=C,d*=C,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sr).addScaledVector(os,d),p}intersectSphere(t,e){Ze.subVectors(t.center,this.origin);let n=Ze.dot(this.direction),s=Ze.dot(Ze)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ze)!==null}intersectTriangle(t,e,n,s,r){br.subVectors(e,t),cs.subVectors(n,t),Ar.crossVectors(br,cs);let a=this.direction.dot(Ar),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;dn.subVectors(this.origin,t);let c=o*this.direction.dot(cs.crossVectors(dn,cs));if(c<0)return null;let l=o*this.direction.dot(br.cross(dn));if(l<0||c+l>a)return null;let h=-o*dn.dot(Ar);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class i{constructor(t,e,n,s,r,a,o,c,l,h,u,d,p,g,C,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,p,g,C,m)}set(t,e,n,s,r,a,o,c,l,h,u,d,p,g,C,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=C,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Kn.setFromMatrixColumn(t,0).length(),r=1/Kn.setFromMatrixColumn(t,1).length(),a=1/Kn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,g=o*h,C=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+g*l,e[5]=d-C*l,e[9]=-o*c,e[2]=C-d*l,e[6]=g+p*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,g=l*h,C=l*u;e[0]=d+C*o,e[4]=g*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=C+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,g=l*h,C=l*u;e[0]=d-C*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=C-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,p=a*u,g=o*h,C=o*u;e[0]=c*h,e[4]=g*l-p,e[8]=d*l+C,e[1]=c*u,e[5]=C*l+d,e[9]=p*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,p=a*l,g=o*c,C=o*l;e[0]=c*h,e[4]=C-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+g,e[10]=d-C*u}else if(t.order==="XZY"){let d=a*c,p=a*l,g=o*c,C=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+C,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=C*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Al,t,El)}lookAt(t,e,n){let s=this.elements;return Ae.subVectors(t,e),Ae.lengthSq()===0&&(Ae.z=1),Ae.normalize(),fn.crossVectors(n,Ae),fn.lengthSq()===0&&(Math.abs(n.z)===1?Ae.x+=1e-4:Ae.z+=1e-4,Ae.normalize(),fn.crossVectors(n,Ae)),fn.normalize(),ls.crossVectors(Ae,fn),s[0]=fn.x,s[4]=ls.x,s[8]=Ae.x,s[1]=fn.y,s[5]=ls.y,s[9]=Ae.y,s[2]=fn.z,s[6]=ls.z,s[10]=Ae.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],C=n[6],m=n[10],f=n[14],w=n[3],b=n[7],y=n[11],F=n[15],R=s[0],I=s[4],T=s[8],M=s[12],x=s[1],E=s[5],k=s[9],O=s[13],G=s[2],Z=s[6],H=s[10],j=s[14],V=s[3],st=s[7],ot=s[11],lt=s[15];return r[0]=a*R+o*x+c*G+l*V,r[4]=a*I+o*E+c*Z+l*st,r[8]=a*T+o*k+c*H+l*ot,r[12]=a*M+o*O+c*j+l*lt,r[1]=h*R+u*x+d*G+p*V,r[5]=h*I+u*E+d*Z+p*st,r[9]=h*T+u*k+d*H+p*ot,r[13]=h*M+u*O+d*j+p*lt,r[2]=g*R+C*x+m*G+f*V,r[6]=g*I+C*E+m*Z+f*st,r[10]=g*T+C*k+m*H+f*ot,r[14]=g*M+C*O+m*j+f*lt,r[3]=w*R+b*x+y*G+F*V,r[7]=w*I+b*E+y*Z+F*st,r[11]=w*T+b*k+y*H+F*ot,r[15]=w*M+b*O+y*j+F*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],C=t[7],m=t[11],f=t[15];return g*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*p-n*c*p)+C*(+e*c*p-e*l*d+r*a*d-s*a*p+s*l*h-r*c*h)+m*(+e*l*u-e*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+f*(-s*o*h-e*c*u+e*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],C=t[13],m=t[14],f=t[15],w=u*m*l-C*d*l+C*c*p-o*m*p-u*c*f+o*d*f,b=g*d*l-h*m*l-g*c*p+a*m*p+h*c*f-a*d*f,y=h*C*l-g*u*l+g*o*p-a*C*p-h*o*f+a*u*f,F=g*u*c-h*C*c-g*o*d+a*C*d+h*o*m-a*u*m,R=e*w+n*b+s*y+r*F;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/R;return t[0]=w*I,t[1]=(C*d*r-u*m*r-C*s*p+n*m*p+u*s*f-n*d*f)*I,t[2]=(o*m*r-C*c*r+C*s*l-n*m*l-o*s*f+n*c*f)*I,t[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*p-n*c*p)*I,t[4]=b*I,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*I,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*f-e*c*f)*I,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*p+e*c*p)*I,t[8]=y*I,t[9]=(g*u*r-h*C*r-g*n*p+e*C*p+h*n*f-e*u*f)*I,t[10]=(a*C*r-g*o*r+g*n*l-e*C*l-a*n*f+e*o*f)*I,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*p-e*o*p)*I,t[12]=F*I,t[13]=(h*C*s-g*u*s+g*n*d-e*C*d-h*n*m+e*u*m)*I,t[14]=(g*o*s-a*C*s-g*n*c+e*C*c+a*n*m-e*o*m)*I,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*d+e*o*d)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,g=r*u,C=a*h,m=a*u,f=o*u,w=c*l,b=c*h,y=c*u,F=n.x,R=n.y,I=n.z;return s[0]=(1-(C+f))*F,s[1]=(p+y)*F,s[2]=(g-b)*F,s[3]=0,s[4]=(p-y)*R,s[5]=(1-(d+f))*R,s[6]=(m+w)*R,s[7]=0,s[8]=(g+b)*I,s[9]=(m-w)*I,s[10]=(1-(d+C))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Kn.set(s[0],s[1],s[2]).length(),a=Kn.set(s[4],s[5],s[6]).length(),o=Kn.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ue.copy(this);let l=1/r,h=1/a,u=1/o;return Ue.elements[0]*=l,Ue.elements[1]*=l,Ue.elements[2]*=l,Ue.elements[4]*=h,Ue.elements[5]*=h,Ue.elements[6]*=h,Ue.elements[8]*=u,Ue.elements[9]*=u,Ue.elements[10]*=u,e.setFromRotationMatrix(Ue),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=nn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,g;if(o===nn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Us)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=nn){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*l,p=(n+s)*h,g,C;if(o===nn)g=(a+r)*u,C=-2*u;else if(o===Us)g=r*u,C=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=C,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Kn=new P,Ue=new re,Al=new P(0,0,0),El=new P(1,1,1),fn=new P,ls=new P,Ae=new P,s1=new re,r1=new Mn,Ge=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(_e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return s1.makeRotationFromQuaternion(t),this.setFromRotationMatrix(s1,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return r1.setFromEuler(this),this.setFromQuaternion(r1,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ge.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wl=0,a1=new P,Qn=new Mn,Je=new re,hs=new P,Ii=new P,Tl=new P,Rl=new Mn,o1=new P(1,0,0),c1=new P(0,1,0),l1=new P(0,0,1),h1={type:"added"},Il={type:"removed"},jn={type:"childadded",child:null},Er={type:"childremoved",child:null},ve=class i extends yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wl++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new Ge,n=new Mn,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Bt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qn.setFromAxisAngle(t,e),this.quaternion.multiply(Qn),this}rotateOnWorldAxis(t,e){return Qn.setFromAxisAngle(t,e),this.quaternion.premultiply(Qn),this}rotateX(t){return this.rotateOnAxis(o1,t)}rotateY(t){return this.rotateOnAxis(c1,t)}rotateZ(t){return this.rotateOnAxis(l1,t)}translateOnAxis(t,e){return a1.copy(t).applyQuaternion(this.quaternion),this.position.add(a1.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(o1,t)}translateY(t){return this.translateOnAxis(c1,t)}translateZ(t){return this.translateOnAxis(l1,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Je.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hs.copy(t):hs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ii.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Je.lookAt(Ii,hs,this.up):Je.lookAt(hs,Ii,this.up),this.quaternion.setFromRotationMatrix(Je),s&&(Je.extractRotation(s.matrixWorld),Qn.setFromRotationMatrix(Je),this.quaternion.premultiply(Qn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(h1),jn.child=t,this.dispatchEvent(jn),jn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Il),Er.child=t,this.dispatchEvent(Er),Er.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Je.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Je.multiply(t.parent.matrixWorld)),t.applyMatrix4(Je),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(h1),jn.child=t,this.dispatchEvent(jn),jn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ii,t,Tl),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ii,Rl,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ve.DEFAULT_UP=new P(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ne=new P,Ke=new P,wr=new P,Qe=new P,$n=new P,ti=new P,u1=new P,Tr=new P,Rr=new P,Ir=new P,Lr=new jt,Pr=new jt,Dr=new jt,Dn=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ne.subVectors(t,e),s.cross(Ne);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ne.subVectors(s,e),Ke.subVectors(n,e),wr.subVectors(t,e);let a=Ne.dot(Ne),o=Ne.dot(Ke),c=Ne.dot(wr),l=Ke.dot(Ke),h=Ke.dot(wr),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Qe)===null?!1:Qe.x>=0&&Qe.y>=0&&Qe.x+Qe.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,Qe)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qe.x),c.addScaledVector(a,Qe.y),c.addScaledVector(o,Qe.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Lr.setScalar(0),Pr.setScalar(0),Dr.setScalar(0),Lr.fromBufferAttribute(t,e),Pr.fromBufferAttribute(t,n),Dr.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Lr,r.x),a.addScaledVector(Pr,r.y),a.addScaledVector(Dr,r.z),a}static isFrontFacing(t,e,n,s){return Ne.subVectors(n,e),Ke.subVectors(t,e),Ne.cross(Ke).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ne.subVectors(this.c,this.b),Ke.subVectors(this.a,this.b),Ne.cross(Ke).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;$n.subVectors(s,n),ti.subVectors(r,n),Tr.subVectors(t,n);let c=$n.dot(Tr),l=ti.dot(Tr);if(c<=0&&l<=0)return e.copy(n);Rr.subVectors(t,s);let h=$n.dot(Rr),u=ti.dot(Rr);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector($n,a);Ir.subVectors(t,r);let p=$n.dot(Ir),g=ti.dot(Ir);if(g>=0&&p<=g)return e.copy(r);let C=p*l-c*g;if(C<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(ti,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return u1.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(u1,o);let f=1/(m+C+d);return a=C*f,o=d*f,e.copy(n).addScaledVector($n,a).addScaledVector(ti,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},uc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pn={h:0,s:0,l:0},us={h:0,s:0,l:0};function Ur(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=qt.workingColorSpace){if(t=_l(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ur(a,r,t+1/3),this.g=Ur(a,r,t),this.b=Ur(a,r,t-1/3)}return qt.toWorkingColorSpace(this,s),this}setStyle(t,e=ue){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ue){let n=uc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=sn(t.r),this.g=sn(t.g),this.b=sn(t.b),this}copyLinearToSRGB(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ue){return qt.fromWorkingColorSpace(ge.copy(this),t),Math.round(_e(ge.r*255,0,255))*65536+Math.round(_e(ge.g*255,0,255))*256+Math.round(_e(ge.b*255,0,255))}getHexString(t=ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.fromWorkingColorSpace(ge.copy(this),e);let n=ge.r,s=ge.g,r=ge.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=qt.workingColorSpace){return qt.fromWorkingColorSpace(ge.copy(this),e),t.r=ge.r,t.g=ge.g,t.b=ge.b,t}getStyle(t=ue){qt.fromWorkingColorSpace(ge.copy(this),t);let e=ge.r,n=ge.g,s=ge.b;return t!==ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(pn),this.setHSL(pn.h+t,pn.s+e,pn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pn),t.getHSL(us);let n=_r(pn.h,us.h,e),s=_r(pn.s,us.s,e),r=_r(pn.l,us.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ge=new Vt;Vt.NAMES=uc;var Ll=0,zn=class extends yn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ll++}),this.uuid=Mi(),this.name="",this.blending=oi,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jr,this.blendDst=Kr,this.blendEquation=Pn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=ui,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xn,this.stencilZFail=Xn,this.stencilZPass=Xn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==oi&&(n.blending=this.blending),this.side!==Cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jr&&(n.blendSrc=this.blendSrc),this.blendDst!==Kr&&(n.blendDst=this.blendDst),this.blendEquation!==Pn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ui&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},gi=class extends zn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=K1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var oe=new P,ds=new dt,Re=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Jo,this.updateRanges=[],this.gpuType=en,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ds.fromBufferAttribute(this,e),ds.applyMatrix3(t),this.setXY(e,ds.x,ds.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyMatrix3(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyMatrix4(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyNormalMatrix(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.transformDirection(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=wi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array),r=ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jo&&(t.usage=this.usage),t}};var zs=class extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ks=class extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Be=class extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}},Pl=0,Te=new re,Nr=new ve,ei=new P,Ee=new Bn,Li=new Bn,he=new P,Sn=class i extends yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pl++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hc(t)?ks:zs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Te.makeRotationFromQuaternion(t),this.applyMatrix4(Te),this}rotateX(t){return Te.makeRotationX(t),this.applyMatrix4(Te),this}rotateY(t){return Te.makeRotationY(t),this.applyMatrix4(Te),this}rotateZ(t){return Te.makeRotationZ(t),this.applyMatrix4(Te),this}translate(t,e,n){return Te.makeTranslation(t,e,n),this.applyMatrix4(Te),this}scale(t,e,n){return Te.makeScale(t,e,n),this.applyMatrix4(Te),this}lookAt(t){return Nr.lookAt(t),Nr.updateMatrix(),this.applyMatrix4(Nr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ei).negate(),this.translate(ei.x,ei.y,ei.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Be(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ee.setFromBufferAttribute(r),this.morphTargetsRelative?(he.addVectors(this.boundingBox.min,Ee.min),this.boundingBox.expandByPoint(he),he.addVectors(this.boundingBox.max,Ee.max),this.boundingBox.expandByPoint(he)):(this.boundingBox.expandByPoint(Ee.min),this.boundingBox.expandByPoint(Ee.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(Ee.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Li.setFromBufferAttribute(o),this.morphTargetsRelative?(he.addVectors(Ee.min,Li.min),Ee.expandByPoint(he),he.addVectors(Ee.max,Li.max),Ee.expandByPoint(he)):(Ee.expandByPoint(Li.min),Ee.expandByPoint(Li.max))}Ee.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)he.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(he));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)he.fromBufferAttribute(o,l),c&&(ei.fromBufferAttribute(t,l),he.add(ei)),s=Math.max(s,n.distanceToSquared(he))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let T=0;T<n.count;T++)o[T]=new P,c[T]=new P;let l=new P,h=new P,u=new P,d=new dt,p=new dt,g=new dt,C=new P,m=new P;function f(T,M,x){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,x),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,x),h.sub(l),u.sub(l),p.sub(d),g.sub(d);let E=1/(p.x*g.y-g.x*p.y);isFinite(E)&&(C.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(E),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(E),o[T].add(C),o[M].add(C),o[x].add(C),c[T].add(m),c[M].add(m),c[x].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let T=0,M=w.length;T<M;++T){let x=w[T],E=x.start,k=x.count;for(let O=E,G=E+k;O<G;O+=3)f(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let b=new P,y=new P,F=new P,R=new P;function I(T){F.fromBufferAttribute(s,T),R.copy(F);let M=o[T];b.copy(M),b.sub(F.multiplyScalar(F.dot(M))).normalize(),y.crossVectors(R,M);let E=y.dot(c[T])<0?-1:1;a.setXYZW(T,b.x,b.y,b.z,E)}for(let T=0,M=w.length;T<M;++T){let x=w[T],E=x.start,k=x.count;for(let O=E,G=E+k;O<G;O+=3)I(t.getX(O+0)),I(t.getX(O+1)),I(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),C=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,C),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,C),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(C,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)he.fromBufferAttribute(t,e),he.normalize(),t.setXYZ(e,he.x,he.y,he.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let C=0,m=c.length;C<m;C++){o.isInterleavedBufferAttribute?p=c[C]*o.data.stride+o.offset:p=c[C]*h;for(let f=0;f<h;f++)d[g++]=l[p++]}return new Re(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},d1=new re,wn=new Oa,fs=new Hi,f1=new P,ps=new P,ms=new P,gs=new P,Fr=new P,_s=new P,p1=new P,xs=new P,fe=class extends ve{constructor(t=new Sn,e=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){_s.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Fr.fromBufferAttribute(u,t),a?_s.addScaledVector(Fr,h):_s.addScaledVector(Fr.sub(e),h))}e.add(_s)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fs.copy(n.boundingSphere),fs.applyMatrix4(r),wn.copy(t.ray).recast(t.near),!(fs.containsPoint(wn.origin)===!1&&(wn.intersectSphere(fs,f1)===null||wn.origin.distanceToSquared(f1)>(t.far-t.near)**2))&&(d1.copy(r).invert(),wn.copy(t.ray).applyMatrix4(d1),!(n.boundingBox!==null&&wn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,wn)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,C=d.length;g<C;g++){let m=d[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,F=b;y<F;y+=3){let R=o.getX(y),I=o.getX(y+1),T=o.getX(y+2);s=vs(this,f,t,n,l,h,u,R,I,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),C=Math.min(o.count,p.start+p.count);for(let m=g,f=C;m<f;m+=3){let w=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);s=vs(this,a,t,n,l,h,u,w,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,C=d.length;g<C;g++){let m=d[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,F=b;y<F;y+=3){let R=y,I=y+1,T=y+2;s=vs(this,f,t,n,l,h,u,R,I,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),C=Math.min(c.count,p.start+p.count);for(let m=g,f=C;m<f;m+=3){let w=m,b=m+1,y=m+2;s=vs(this,a,t,n,l,h,u,w,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Dl(i,t,e,n,s,r,a,o){let c;if(t.side===Me?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Cn,o),c===null)return null;xs.copy(o),xs.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(xs);return l<e.near||l>e.far?null:{distance:l,point:xs.clone(),object:i}}function vs(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,ps),i.getVertexPosition(c,ms),i.getVertexPosition(l,gs);let h=Dl(i,t,e,n,ps,ms,gs,p1);if(h){let u=new P;Dn.getBarycoord(p1,ps,ms,gs,u),s&&(h.uv=Dn.getInterpolatedAttribute(s,o,c,l,u,new dt)),r&&(h.uv1=Dn.getInterpolatedAttribute(r,o,c,l,u,new dt)),a&&(h.normal=Dn.getInterpolatedAttribute(a,o,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new P,materialIndex:0};Dn.getNormal(ps,ms,gs,d.normal),h.face=d,h.barycoord=u}return h}var Gi=class i extends Sn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(u,2));function g(C,m,f,w,b,y,F,R,I,T,M){let x=y/I,E=F/T,k=y/2,O=F/2,G=R/2,Z=I+1,H=T+1,j=0,V=0,st=new P;for(let ot=0;ot<H;ot++){let lt=ot*E-O;for(let Rt=0;Rt<Z;Rt++){let Ht=Rt*x-k;st[C]=Ht*w,st[m]=lt*b,st[f]=G,l.push(st.x,st.y,st.z),st[C]=0,st[m]=0,st[f]=R>0?1:-1,h.push(st.x,st.y,st.z),u.push(Rt/I),u.push(1-ot/T),j+=1}}for(let ot=0;ot<T;ot++)for(let lt=0;lt<I;lt++){let Rt=d+lt+Z*ot,Ht=d+lt+Z*(ot+1),Y=d+(lt+1)+Z*(ot+1),nt=d+(lt+1)+Z*ot;c.push(Rt,Ht,nt),c.push(Ht,Y,nt),V+=6}o.addGroup(p,V,M),p+=V,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function _i(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function xe(i){let t={};for(let e=0;e<i.length;e++){let n=_i(i[e]);for(let s in n)t[s]=n[s]}return t}function Ul(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}var Nl={clone:_i,merge:xe},Fl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ol=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,We=class extends zn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fl,this.fragmentShader=Ol,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_i(t.uniforms),this.uniformsGroups=Ul(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Vs=class extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=nn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mn=new P,m1=new dt,g1=new dt,de=class extends Vs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ns*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mn.x,mn.y).multiplyScalar(-t/mn.z),mn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mn.x,mn.y).multiplyScalar(-t/mn.z)}getViewSize(t,e){return this.getViewBounds(t,m1,g1),e.subVectors(g1,m1)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ni=-90,ii=1,Ba=class extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new de(ni,ii,t,e);s.layers=this.layers,this.add(s);let r=new de(ni,ii,t,e);r.layers=this.layers,this.add(r);let a=new de(ni,ii,t,e);a.layers=this.layers,this.add(a);let o=new de(ni,ii,t,e);o.layers=this.layers,this.add(o);let c=new de(ni,ii,t,e);c.layers=this.layers,this.add(c);let l=new de(ni,ii,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Us)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let C=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=C,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Hs=class extends Se{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:di,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},za=class extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Hs(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:He}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gi(5,5,5),r=new We({name:"CubemapFromEquirect",uniforms:_i(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Me,blending:xn});r.uniforms.tEquirect.value=e;let a=new fe(s,r),o=e.minFilter;return e.minFilter===Fn&&(e.minFilter=He),new Ba(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Or=new P,Bl=new P,zl=new Bt,$e=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Or.subVectors(n,e).cross(Bl.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Or),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zl.getNormalMatrix(t),s=this.coplanarPoint(Or).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Tn=new Hi,Cs=new P,Wi=class{constructor(t=new $e,e=new $e,n=new $e,s=new $e,r=new $e,a=new $e){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=nn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],C=s[10],m=s[11],f=s[12],w=s[13],b=s[14],y=s[15];if(n[0].setComponents(c-r,d-l,m-p,y-f).normalize(),n[1].setComponents(c+r,d+l,m+p,y+f).normalize(),n[2].setComponents(c+a,d+h,m+g,y+w).normalize(),n[3].setComponents(c-a,d-h,m-g,y-w).normalize(),n[4].setComponents(c-o,d-u,m-C,y-b).normalize(),e===nn)n[5].setComponents(c+o,d+u,m+C,y+b).normalize();else if(e===Us)n[5].setComponents(o,u,C,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Tn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Tn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Tn)}intersectsSprite(t){return Tn.center.set(0,0,0),Tn.radius=.7071067811865476,Tn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Tn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Cs.x=s.normal.x>0?t.max.x:t.min.x,Cs.y=s.normal.y>0?t.max.y:t.min.y,Cs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Cs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function fc(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function kl(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],C=u[p];C.start<=g.start+g.count+1?g.count=Math.max(g.count,C.start+C.count-g.start):(++d,u[d]=C)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let C=u[p];i.bufferSubData(l,C.start*h.BYTES_PER_ELEMENT,h,C.start,C.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var on=class i extends Sn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,p=[],g=[],C=[],m=[];for(let f=0;f<h;f++){let w=f*d-a;for(let b=0;b<l;b++){let y=b*u-r;g.push(y,-w,0),C.push(0,0,1),m.push(b/o),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let w=0;w<o;w++){let b=w+l*f,y=w+l*(f+1),F=w+1+l*(f+1),R=w+1+l*f;p.push(b,y,R),p.push(y,F,R)}this.setIndex(p),this.setAttribute("position",new Be(g,3)),this.setAttribute("normal",new Be(C,3)),this.setAttribute("uv",new Be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Vl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hl=`#ifdef USE_ALPHAHASH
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
#endif`,Gl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ql=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yl=`#ifdef USE_AOMAP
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
#endif`,Zl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jl=`#ifdef USE_BATCHING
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
#endif`,Kl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ql=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jl=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$l=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,th=`#ifdef USE_IRIDESCENCE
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
#endif`,eh=`#ifdef USE_BUMPMAP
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
#endif`,nh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ih=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ah=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,oh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ch=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hh=`#define PI 3.141592653589793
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
} // validated`,uh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,dh=`vec3 transformedNormal = objectNormal;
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
#endif`,fh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ph=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_h="gl_FragColor = linearToOutputTexel( gl_FragColor );",xh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vh=`#ifdef USE_ENVMAP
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
#endif`,Ch=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yh=`#ifdef USE_ENVMAP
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
#endif`,Mh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sh=`#ifdef USE_ENVMAP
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
#endif`,bh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ah=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Th=`#ifdef USE_GRADIENTMAP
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
}`,Rh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ih=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ph=`uniform bool receiveShadow;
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
#endif`,Dh=`#ifdef USE_ENVMAP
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
#endif`,Uh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Oh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bh=`PhysicalMaterial material;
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
#endif`,zh=`struct PhysicalMaterial {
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
}`,kh=`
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
#endif`,Vh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kh=`#if defined( USE_POINTS_UV )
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
#endif`,Qh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$h=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n0=`#ifdef USE_MORPHTARGETS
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
#endif`,i0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,l0=`#ifdef USE_NORMALMAP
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
#endif`,h0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A0=`float getShadowMask() {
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
}`,E0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,T0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R0=`#ifdef USE_SKINNING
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
#endif`,I0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U0=`#ifdef USE_TRANSMISSION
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
#endif`,N0=`#ifdef USE_TRANSMISSION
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V0=`uniform sampler2D t2D;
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`#include <common>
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
}`,Y0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Z0=`#define DISTANCE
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
}`,J0=`#define DISTANCE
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`uniform float scale;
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
}`,$0=`uniform vec3 diffuse;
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
}`,tu=`#include <common>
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
}`,eu=`uniform vec3 diffuse;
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
}`,nu=`#define LAMBERT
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
}`,iu=`#define LAMBERT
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
}`,su=`#define MATCAP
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
}`,ru=`#define MATCAP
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
}`,au=`#define NORMAL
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
}`,ou=`#define NORMAL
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
}`,cu=`#define PHONG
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
}`,lu=`#define PHONG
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
}`,hu=`#define STANDARD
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
}`,uu=`#define STANDARD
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
}`,du=`#define TOON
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
}`,fu=`#define TOON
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
}`,pu=`uniform float size;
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
}`,mu=`uniform vec3 diffuse;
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
}`,gu=`#include <common>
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
}`,_u=`uniform vec3 color;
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
}`,xu=`uniform float rotation;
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
}`,vu=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:Vl,alphahash_pars_fragment:Hl,alphamap_fragment:Gl,alphamap_pars_fragment:Wl,alphatest_fragment:Xl,alphatest_pars_fragment:ql,aomap_fragment:Yl,aomap_pars_fragment:Zl,batching_pars_vertex:Jl,batching_vertex:Kl,begin_vertex:Ql,beginnormal_vertex:jl,bsdfs:$l,iridescence_fragment:th,bumpmap_pars_fragment:eh,clipping_planes_fragment:nh,clipping_planes_pars_fragment:ih,clipping_planes_pars_vertex:sh,clipping_planes_vertex:rh,color_fragment:ah,color_pars_fragment:oh,color_pars_vertex:ch,color_vertex:lh,common:hh,cube_uv_reflection_fragment:uh,defaultnormal_vertex:dh,displacementmap_pars_vertex:fh,displacementmap_vertex:ph,emissivemap_fragment:mh,emissivemap_pars_fragment:gh,colorspace_fragment:_h,colorspace_pars_fragment:xh,envmap_fragment:vh,envmap_common_pars_fragment:Ch,envmap_pars_fragment:yh,envmap_pars_vertex:Mh,envmap_physical_pars_fragment:Dh,envmap_vertex:Sh,fog_vertex:bh,fog_pars_vertex:Ah,fog_fragment:Eh,fog_pars_fragment:wh,gradientmap_pars_fragment:Th,lightmap_pars_fragment:Rh,lights_lambert_fragment:Ih,lights_lambert_pars_fragment:Lh,lights_pars_begin:Ph,lights_toon_fragment:Uh,lights_toon_pars_fragment:Nh,lights_phong_fragment:Fh,lights_phong_pars_fragment:Oh,lights_physical_fragment:Bh,lights_physical_pars_fragment:zh,lights_fragment_begin:kh,lights_fragment_maps:Vh,lights_fragment_end:Hh,logdepthbuf_fragment:Gh,logdepthbuf_pars_fragment:Wh,logdepthbuf_pars_vertex:Xh,logdepthbuf_vertex:qh,map_fragment:Yh,map_pars_fragment:Zh,map_particle_fragment:Jh,map_particle_pars_fragment:Kh,metalnessmap_fragment:Qh,metalnessmap_pars_fragment:jh,morphinstance_vertex:$h,morphcolor_vertex:t0,morphnormal_vertex:e0,morphtarget_pars_vertex:n0,morphtarget_vertex:i0,normal_fragment_begin:s0,normal_fragment_maps:r0,normal_pars_fragment:a0,normal_pars_vertex:o0,normal_vertex:c0,normalmap_pars_fragment:l0,clearcoat_normal_fragment_begin:h0,clearcoat_normal_fragment_maps:u0,clearcoat_pars_fragment:d0,iridescence_pars_fragment:f0,opaque_fragment:p0,packing:m0,premultiplied_alpha_fragment:g0,project_vertex:_0,dithering_fragment:x0,dithering_pars_fragment:v0,roughnessmap_fragment:C0,roughnessmap_pars_fragment:y0,shadowmap_pars_fragment:M0,shadowmap_pars_vertex:S0,shadowmap_vertex:b0,shadowmask_pars_fragment:A0,skinbase_vertex:E0,skinning_pars_vertex:w0,skinning_vertex:T0,skinnormal_vertex:R0,specularmap_fragment:I0,specularmap_pars_fragment:L0,tonemapping_fragment:P0,tonemapping_pars_fragment:D0,transmission_fragment:U0,transmission_pars_fragment:N0,uv_pars_fragment:F0,uv_pars_vertex:O0,uv_vertex:B0,worldpos_vertex:z0,background_vert:k0,background_frag:V0,backgroundCube_vert:H0,backgroundCube_frag:G0,cube_vert:W0,cube_frag:X0,depth_vert:q0,depth_frag:Y0,distanceRGBA_vert:Z0,distanceRGBA_frag:J0,equirect_vert:K0,equirect_frag:Q0,linedashed_vert:j0,linedashed_frag:$0,meshbasic_vert:tu,meshbasic_frag:eu,meshlambert_vert:nu,meshlambert_frag:iu,meshmatcap_vert:su,meshmatcap_frag:ru,meshnormal_vert:au,meshnormal_frag:ou,meshphong_vert:cu,meshphong_frag:lu,meshphysical_vert:hu,meshphysical_frag:uu,meshtoon_vert:du,meshtoon_frag:fu,points_vert:pu,points_frag:mu,shadow_vert:gu,shadow_frag:_u,sprite_vert:xu,sprite_frag:vu},ct={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},Ve={basic:{uniforms:xe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:xe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Vt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:xe([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:xe([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:xe([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Vt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:xe([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:xe([ct.points,ct.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:xe([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:xe([ct.common,ct.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:xe([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:xe([ct.sprite,ct.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:xe([ct.common,ct.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:xe([ct.lights,ct.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};Ve.physical={uniforms:xe([Ve.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var ys={r:0,b:0,g:0},Rn=new Ge,Cu=new re;function yu(i,t,e,n,s,r,a){let o=new Vt(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function g(w){let b=w.isScene===!0?w.background:null;return b&&b.isTexture&&(b=(w.backgroundBlurriness>0?e:t).get(b)),b}function C(w){let b=!1,y=g(w);y===null?f(o,c):y&&y.isColor&&(f(y,1),b=!0);let F=i.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,a):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,b){let y=g(b);y&&(y.isCubeTexture||y.mapping===rr)?(h===void 0&&(h=new fe(new Gi(1,1,1),new We({name:"BackgroundCubeMaterial",uniforms:_i(Ve.backgroundCube.uniforms),vertexShader:Ve.backgroundCube.vertexShader,fragmentShader:Ve.backgroundCube.fragmentShader,side:Me,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(F,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Rn.copy(b.backgroundRotation),Rn.x*=-1,Rn.y*=-1,Rn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Rn.y*=-1,Rn.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cu.makeRotationFromEuler(Rn)),h.material.toneMapped=qt.getTransfer(y.colorSpace)!==Qt,(u!==y||d!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new fe(new on(2,2),new We({name:"BackgroundMaterial",uniforms:_i(Ve.background.uniforms),vertexShader:Ve.background.vertexShader,fragmentShader:Ve.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=qt.getTransfer(y.colorSpace)!==Qt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function f(w,b){w.getRGB(ys,dc(i)),n.buffers.color.setClear(ys.r,ys.g,ys.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),c=b,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,f(o,c)},render:C,addToRenderList:m}}function Mu(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(x,E,k,O,G){let Z=!1,H=u(O,k,E);r!==H&&(r=H,l(r.object)),Z=p(x,O,k,G),Z&&g(x,O,k,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,y(x,E,k,O),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,E,k){let O=k.wireframe===!0,G=n[x.id];G===void 0&&(G={},n[x.id]=G);let Z=G[E.id];Z===void 0&&(Z={},G[E.id]=Z);let H=Z[O];return H===void 0&&(H=d(c()),Z[O]=H),H}function d(x){let E=[],k=[],O=[];for(let G=0;G<e;G++)E[G]=0,k[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:k,attributeDivisors:O,object:x,attributes:{},index:null}}function p(x,E,k,O){let G=r.attributes,Z=E.attributes,H=0,j=k.getAttributes();for(let V in j)if(j[V].location>=0){let ot=G[V],lt=Z[V];if(lt===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(lt=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(lt=x.instanceColor)),ot===void 0||ot.attribute!==lt||lt&&ot.data!==lt.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function g(x,E,k,O){let G={},Z=E.attributes,H=0,j=k.getAttributes();for(let V in j)if(j[V].location>=0){let ot=Z[V];ot===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(ot=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(ot=x.instanceColor));let lt={};lt.attribute=ot,ot&&ot.data&&(lt.data=ot.data),G[V]=lt,H++}r.attributes=G,r.attributesNum=H,r.index=O}function C(){let x=r.newAttributes;for(let E=0,k=x.length;E<k;E++)x[E]=0}function m(x){f(x,0)}function f(x,E){let k=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;k[x]=1,O[x]===0&&(i.enableVertexAttribArray(x),O[x]=1),G[x]!==E&&(i.vertexAttribDivisor(x,E),G[x]=E)}function w(){let x=r.newAttributes,E=r.enabledAttributes;for(let k=0,O=E.length;k<O;k++)E[k]!==x[k]&&(i.disableVertexAttribArray(k),E[k]=0)}function b(x,E,k,O,G,Z,H){H===!0?i.vertexAttribIPointer(x,E,k,G,Z):i.vertexAttribPointer(x,E,k,O,G,Z)}function y(x,E,k,O){C();let G=O.attributes,Z=k.getAttributes(),H=E.defaultAttributeValues;for(let j in Z){let V=Z[j];if(V.location>=0){let st=G[j];if(st===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(st=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(st=x.instanceColor)),st!==void 0){let ot=st.normalized,lt=st.itemSize,Rt=t.get(st);if(Rt===void 0)continue;let Ht=Rt.buffer,Y=Rt.type,nt=Rt.bytesPerElement,yt=Y===i.INT||Y===i.UNSIGNED_INT||st.gpuType===So;if(st.isInterleavedBufferAttribute){let rt=st.data,Tt=rt.stride,Ut=st.offset;if(rt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<V.locationSize;Pt++)f(V.location+Pt,rt.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Pt=0;Pt<V.locationSize;Pt++)m(V.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let Pt=0;Pt<V.locationSize;Pt++)b(V.location+Pt,lt/V.locationSize,Y,ot,Tt*nt,(Ut+lt/V.locationSize*Pt)*nt,yt)}else{if(st.isInstancedBufferAttribute){for(let rt=0;rt<V.locationSize;rt++)f(V.location+rt,st.meshPerAttribute);x.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let rt=0;rt<V.locationSize;rt++)m(V.location+rt);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let rt=0;rt<V.locationSize;rt++)b(V.location+rt,lt/V.locationSize,Y,ot,lt*nt,lt/V.locationSize*rt*nt,yt)}}else if(H!==void 0){let ot=H[j];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(V.location,ot);break;case 3:i.vertexAttrib3fv(V.location,ot);break;case 4:i.vertexAttrib4fv(V.location,ot);break;default:i.vertexAttrib1fv(V.location,ot)}}}}w()}function F(){T();for(let x in n){let E=n[x];for(let k in E){let O=E[k];for(let G in O)h(O[G].object),delete O[G];delete E[k]}delete n[x]}}function R(x){if(n[x.id]===void 0)return;let E=n[x.id];for(let k in E){let O=E[k];for(let G in O)h(O[G].object),delete O[G];delete E[k]}delete n[x.id]}function I(x){for(let E in n){let k=n[E];if(k[x.id]===void 0)continue;let O=k[x.id];for(let G in O)h(O[G].object),delete O[G];delete k[x.id]}}function T(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:M,dispose:F,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:C,enableAttribute:m,disableUnusedAttributes:w}}function Su(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let C=0;C<u;C++)g+=h[C]*d[C];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function bu(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==Fe&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let T=I===ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==rn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==en&&!T)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:C,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:F,maxSamples:R}}function Au(i){let t=this,e=null,n=0,s=!1,r=!1,a=new $e,o=new Bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,C=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let w=r?0:n,b=w*4,y=f.clippingState||null;c.value=y,y=h(g,d,b,p);for(let F=0;F!==b;++F)y[F]=e[F];f.clippingState=y,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){let C=u!==null?u.length:0,m=null;if(C!==0){if(m=c.value,g!==!0||m===null){let f=p+C*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,y=p;b!==C;++b,y+=4)a.copy(u[b]).applyMatrix4(w,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=C,t.numIntersection=0,m}}function Eu(i){let t=new WeakMap;function e(a,o){return o===sa?a.mapping=di:o===ra&&(a.mapping=fi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===sa||o===ra)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new za(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ka=class extends Vs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ri=4,_1=[.125,.215,.35,.446,.526,.582],Un=20,Br=new ka,x1=new Vt,zr=null,kr=0,Vr=0,Hr=!1,Ln=(1+Math.sqrt(5))/2,si=1/Ln,v1=[new P(-Ln,si,0),new P(Ln,si,0),new P(-si,0,Ln),new P(si,0,Ln),new P(0,Ln,-si),new P(0,Ln,si),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Gs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){zr=this._renderer.getRenderTarget(),kr=this._renderer.getActiveCubeFace(),Vr=this._renderer.getActiveMipmapLevel(),Hr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=M1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=y1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(zr,kr,Vr),this._renderer.xr.enabled=Hr,t.scissorTest=!1,Ms(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===di||t.mapping===fi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),zr=this._renderer.getRenderTarget(),kr=this._renderer.getActiveCubeFace(),Vr=this._renderer.getActiveMipmapLevel(),Hr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:He,minFilter:He,generateMipmaps:!1,type:ji,format:Fe,colorSpace:yi,depthBuffer:!1},s=C1(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=C1(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=wu(r)),this._blurMaterial=Tu(r,t,e)}return s}_compileMaterial(t){let e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,Br)}_sceneToCubeUV(t,e,n,s){let o=new de(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(x1),h.toneMapping=vn,h.autoClear=!1;let p=new gi({name:"PMREM.Background",side:Me,depthWrite:!1,depthTest:!1}),g=new fe(new Gi,p),C=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,C=!0):(p.color.copy(x1),C=!0);for(let f=0;f<6;f++){let w=f%3;w===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):w===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let b=this._cubeSize;Ms(s,w*b,f>2?b:0,b,b),h.setRenderTarget(s),C&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===di||t.mapping===fi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=M1()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=y1());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new fe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Ms(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Br)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=v1[(s-r-1)%v1.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new fe(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Un-1),C=r/g,m=isFinite(r)?1+Math.floor(h*C):Un;m>Un&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Un}`);let f=[],w=0;for(let I=0;I<Un;++I){let T=I/C,M=Math.exp(-T*T/2);f.push(M),I===0?w+=M:I<m&&(w+=2*M)}for(let I=0;I<f.length;I++)f[I]=f[I]/w;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let y=this._sizeLods[s],F=3*y*(s>b-ri?s-b+ri:0),R=4*(this._cubeSize-y);Ms(e,F,R,3*y,2*y),c.setRenderTarget(e),c.render(u,Br)}};function wu(i){let t=[],e=[],n=[],s=i,r=i-ri+1+_1.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-ri?c=_1[a-i+ri-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,C=3,m=2,f=1,w=new Float32Array(C*g*p),b=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let R=0;R<p;R++){let I=R%3*2/3-1,T=R>2?0:-1,M=[I,T,0,I+2/3,T,0,I+2/3,T+1,0,I,T,0,I+2/3,T+1,0,I,T+1,0];w.set(M,C*g*R),b.set(d,m*g*R);let x=[R,R,R,R,R,R];y.set(x,f*g*R)}let F=new Sn;F.setAttribute("position",new Re(w,C)),F.setAttribute("uv",new Re(b,m)),F.setAttribute("faceIndex",new Re(y,f)),t.push(F),s>ri&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function C1(i,t,e){let n=new an(i,t,e);return n.texture.mapping=rr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ms(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Tu(i,t,e){let n=new Float32Array(Un),s=new P(0,1,0);return new We({name:"SphericalGaussianBlur",defines:{n:Un,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ro(),fragmentShader:`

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
		`,blending:xn,depthTest:!1,depthWrite:!1})}function y1(){return new We({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ro(),fragmentShader:`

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
		`,blending:xn,depthTest:!1,depthWrite:!1})}function M1(){return new We({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ro(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xn,depthTest:!1,depthWrite:!1})}function Ro(){return`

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
	`}function Ru(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===sa||c===ra,h=c===di||c===fi;if(l||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Gs(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Gs(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Iu(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Di("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Lu(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let C=d.morphAttributes[g];for(let m=0,f=C.length;m<f;m++)t.remove(C[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let C=p[g];for(let m=0,f=C.length;m<f;m++)t.update(C[m],i.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,g=u.attributes.position,C=0;if(p!==null){let w=p.array;C=p.version;for(let b=0,y=w.length;b<y;b+=3){let F=w[b+0],R=w[b+1],I=w[b+2];d.push(F,R,R,I,I,F)}}else if(g!==void 0){let w=g.array;C=g.version;for(let b=0,y=w.length/3-1;b<y;b+=3){let F=b+0,R=b+1,I=b+2;d.push(F,R,R,I,I,F)}}else return;let m=new(hc(d)?ks:zs)(d,1);m.version=C;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Pu(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){i.drawElements(n,p,r,d*a),e.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,C){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/a,p[f],C[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,C,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*C[w];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Du(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Uu(i,t,e){let n=new WeakMap,s=new jt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let M=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,C=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),C===!0&&(b=3);let y=o.attributes.position.count*b,F=1;y>t.maxTextureSize&&(F=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let R=new Float32Array(y*F*4*u),I=new Os(R,y,F,u);I.type=en,I.needsUpdate=!0;let T=b*4;for(let x=0;x<u;x++){let E=m[x],k=f[x],O=w[x],G=y*F*4*x;for(let Z=0;Z<E.count;Z++){let H=Z*T;p===!0&&(s.fromBufferAttribute(E,Z),R[G+H+0]=s.x,R[G+H+1]=s.y,R[G+H+2]=s.z,R[G+H+3]=0),g===!0&&(s.fromBufferAttribute(k,Z),R[G+H+4]=s.x,R[G+H+5]=s.y,R[G+H+6]=s.z,R[G+H+7]=0),C===!0&&(s.fromBufferAttribute(O,Z),R[G+H+8]=s.x,R[G+H+9]=s.y,R[G+H+10]=s.z,R[G+H+11]=O.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new dt(y,F)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let C=0;C<l.length;C++)p+=l[C];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Nu(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Ws=class extends Se{constructor(t,e,n,s,r,a,o,c,l,h=ci){if(h!==ci&&h!==mi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ci&&(n=On),n===void 0&&h===mi&&(n=pi),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Oe,this.minFilter=c!==void 0?c:Oe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},pc=new Se,S1=new Ws(1,1),mc=new Os,gc=new Fa,_c=new Hs,b1=[],A1=[],E1=new Float32Array(16),w1=new Float32Array(9),T1=new Float32Array(4);function Si(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=b1[s];if(r===void 0&&(r=new Float32Array(s),b1[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function or(i,t){let e=A1[t];e===void 0&&(e=new Int32Array(t),A1[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Fu(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ou(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ce(e,t))return;i.uniform2fv(this.addr,t),le(e,t)}}function Bu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ce(e,t))return;i.uniform3fv(this.addr,t),le(e,t)}}function zu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ce(e,t))return;i.uniform4fv(this.addr,t),le(e,t)}}function ku(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),le(e,t)}else{if(ce(e,n))return;T1.set(n),i.uniformMatrix2fv(this.addr,!1,T1),le(e,n)}}function Vu(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),le(e,t)}else{if(ce(e,n))return;w1.set(n),i.uniformMatrix3fv(this.addr,!1,w1),le(e,n)}}function Hu(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),le(e,t)}else{if(ce(e,n))return;E1.set(n),i.uniformMatrix4fv(this.addr,!1,E1),le(e,n)}}function Gu(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Wu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ce(e,t))return;i.uniform2iv(this.addr,t),le(e,t)}}function Xu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ce(e,t))return;i.uniform3iv(this.addr,t),le(e,t)}}function qu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ce(e,t))return;i.uniform4iv(this.addr,t),le(e,t)}}function Yu(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Zu(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ce(e,t))return;i.uniform2uiv(this.addr,t),le(e,t)}}function Ju(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ce(e,t))return;i.uniform3uiv(this.addr,t),le(e,t)}}function Ku(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ce(e,t))return;i.uniform4uiv(this.addr,t),le(e,t)}}function Qu(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(S1.compareFunction=lc,r=S1):r=pc,e.setTexture2D(t||r,s)}function ju(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gc,s)}function $u(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||_c,s)}function td(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mc,s)}function ed(i){switch(i){case 5126:return Fu;case 35664:return Ou;case 35665:return Bu;case 35666:return zu;case 35674:return ku;case 35675:return Vu;case 35676:return Hu;case 5124:case 35670:return Gu;case 35667:case 35671:return Wu;case 35668:case 35672:return Xu;case 35669:case 35673:return qu;case 5125:return Yu;case 36294:return Zu;case 36295:return Ju;case 36296:return Ku;case 35678:case 36198:case 36298:case 36306:case 35682:return Qu;case 35679:case 36299:case 36307:return ju;case 35680:case 36300:case 36308:case 36293:return $u;case 36289:case 36303:case 36311:case 36292:return td}}function nd(i,t){i.uniform1fv(this.addr,t)}function id(i,t){let e=Si(t,this.size,2);i.uniform2fv(this.addr,e)}function sd(i,t){let e=Si(t,this.size,3);i.uniform3fv(this.addr,e)}function rd(i,t){let e=Si(t,this.size,4);i.uniform4fv(this.addr,e)}function ad(i,t){let e=Si(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function od(i,t){let e=Si(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cd(i,t){let e=Si(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ld(i,t){i.uniform1iv(this.addr,t)}function hd(i,t){i.uniform2iv(this.addr,t)}function ud(i,t){i.uniform3iv(this.addr,t)}function dd(i,t){i.uniform4iv(this.addr,t)}function fd(i,t){i.uniform1uiv(this.addr,t)}function pd(i,t){i.uniform2uiv(this.addr,t)}function md(i,t){i.uniform3uiv(this.addr,t)}function gd(i,t){i.uniform4uiv(this.addr,t)}function _d(i,t,e){let n=this.cache,s=t.length,r=or(e,s);ce(n,r)||(i.uniform1iv(this.addr,r),le(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||pc,r[a])}function xd(i,t,e){let n=this.cache,s=t.length,r=or(e,s);ce(n,r)||(i.uniform1iv(this.addr,r),le(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||gc,r[a])}function vd(i,t,e){let n=this.cache,s=t.length,r=or(e,s);ce(n,r)||(i.uniform1iv(this.addr,r),le(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||_c,r[a])}function Cd(i,t,e){let n=this.cache,s=t.length,r=or(e,s);ce(n,r)||(i.uniform1iv(this.addr,r),le(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||mc,r[a])}function yd(i){switch(i){case 5126:return nd;case 35664:return id;case 35665:return sd;case 35666:return rd;case 35674:return ad;case 35675:return od;case 35676:return cd;case 5124:case 35670:return ld;case 35667:case 35671:return hd;case 35668:case 35672:return ud;case 35669:case 35673:return dd;case 5125:return fd;case 36294:return pd;case 36295:return md;case 36296:return gd;case 35678:case 36198:case 36298:case 36306:case 35682:return _d;case 35679:case 36299:case 36307:return xd;case 35680:case 36300:case 36308:case 36293:return vd;case 36289:case 36303:case 36311:case 36292:return Cd}}var Va=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ed(e.type)}},Ha=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yd(e.type)}},Ga=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Gr=/(\w+)(\])?(\[|\.)?/g;function R1(i,t){i.seq.push(t),i.map[t.id]=t}function Md(i,t,e){let n=i.name,s=n.length;for(Gr.lastIndex=0;;){let r=Gr.exec(n),a=Gr.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){R1(e,l===void 0?new Va(o,i,t):new Ha(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Ga(o),R1(e,u)),e=u}}}var hi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Md(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function I1(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Sd=37297,bd=0;function Ad(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var L1=new Bt;function Ed(i){qt._getMatrix(L1,qt.workingColorSpace,i);let t=`mat3( ${L1.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(i)){case ar:return[t,"LinearTransferOETF"];case Qt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function P1(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ad(i.getShaderSource(t),a)}else return s}function wd(i,t){let e=Ed(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Td(i,t){let e;switch(t){case tl:e="Linear";break;case el:e="Reinhard";break;case nl:e="Cineon";break;case Mo:e="ACESFilmic";break;case sl:e="AgX";break;case rl:e="Neutral";break;case il:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ss=new P;function Rd(){qt.getLuminanceCoefficients(Ss);let i=Ss.x.toFixed(4),t=Ss.y.toFixed(4),e=Ss.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Id(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ui).join(`
`)}function Ld(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Pd(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ui(i){return i!==""}function D1(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function U1(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dd=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wa(i){return i.replace(Dd,Nd)}var Ud=new Map;function Nd(i,t){let e=kt[t];if(e===void 0){let n=Ud.get(t);if(n!==void 0)e=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wa(e)}var Fd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function N1(i){return i.replace(Fd,Od)}function Od(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function F1(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Bd(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===J1?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===yo?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===je&&(t="SHADOWMAP_TYPE_VSM"),t}function zd(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case di:case fi:t="ENVMAP_TYPE_CUBE";break;case rr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function kd(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case fi:t="ENVMAP_MODE_REFRACTION";break}return t}function Vd(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case K1:t="ENVMAP_BLENDING_MULTIPLY";break;case jc:t="ENVMAP_BLENDING_MIX";break;case $c:t="ENVMAP_BLENDING_ADD";break}return t}function Hd(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Gd(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Bd(e),l=zd(e),h=kd(e),u=Vd(e),d=Hd(e),p=Id(e),g=Ld(r),C=s.createProgram(),m,f,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ui).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ui).join(`
`),f.length>0&&(f+=`
`)):(m=[F1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ui).join(`
`),f=[F1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vn?"#define TONE_MAPPING":"",e.toneMapping!==vn?kt.tonemapping_pars_fragment:"",e.toneMapping!==vn?Td("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,wd("linearToOutputTexel",e.outputColorSpace),Rd(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ui).join(`
`)),a=Wa(a),a=D1(a,e),a=U1(a,e),o=Wa(o),o=D1(o,e),o=U1(o,e),a=N1(a),o=N1(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Ko?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ko?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let b=w+m+a,y=w+f+o,F=I1(s,s.VERTEX_SHADER,b),R=I1(s,s.FRAGMENT_SHADER,y);s.attachShader(C,F),s.attachShader(C,R),e.index0AttributeName!==void 0?s.bindAttribLocation(C,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(C,0,"position"),s.linkProgram(C);function I(E){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(C).trim(),O=s.getShaderInfoLog(F).trim(),G=s.getShaderInfoLog(R).trim(),Z=!0,H=!0;if(s.getProgramParameter(C,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,C,F,R);else{let j=P1(s,F,"vertex"),V=P1(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(C,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+k+`
`+j+`
`+V)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(O===""||G==="")&&(H=!1);H&&(E.diagnostics={runnable:Z,programLog:k,vertexShader:{log:O,prefix:m},fragmentShader:{log:G,prefix:f}})}s.deleteShader(F),s.deleteShader(R),T=new hi(s,C),M=Pd(s,C)}let T;this.getUniforms=function(){return T===void 0&&I(this),T};let M;this.getAttributes=function(){return M===void 0&&I(this),M};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(C,Sd)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(C),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=bd++,this.cacheKey=t,this.usedTimes=1,this.program=C,this.vertexShader=F,this.fragmentShader=R,this}var Wd=0,Xa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new qa(t),e.set(t,n)),n}},qa=class{constructor(t){this.id=Wd++,this.code=t,this.usedTimes=0}};function Xd(i,t,e,n,s,r,a){let o=new Bs,c=new Xa,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,x,E,k,O){let G=k.fog,Z=O.geometry,H=M.isMeshStandardMaterial?k.environment:null,j=(M.isMeshStandardMaterial?e:t).get(M.envMap||H),V=j&&j.mapping===rr?j.image.height:null,st=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let ot=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,lt=ot!==void 0?ot.length:0,Rt=0;Z.morphAttributes.position!==void 0&&(Rt=1),Z.morphAttributes.normal!==void 0&&(Rt=2),Z.morphAttributes.color!==void 0&&(Rt=3);let Ht,Y,nt,yt;if(st){let Kt=Ve[st];Ht=Kt.vertexShader,Y=Kt.fragmentShader}else Ht=M.vertexShader,Y=M.fragmentShader,c.update(M),nt=c.getVertexShaderID(M),yt=c.getFragmentShaderID(M);let rt=i.getRenderTarget(),Tt=i.state.buffers.depth.getReversed(),Ut=O.isInstancedMesh===!0,Pt=O.isBatchedMesh===!0,Xt=!!M.map,K=!!M.matcap,et=!!j,A=!!M.aoMap,Et=!!M.lightMap,$=!!M.bumpMap,xt=!!M.normalMap,at=!!M.displacementMap,It=!!M.emissiveMap,gt=!!M.metalnessMap,S=!!M.roughnessMap,_=M.anisotropy>0,N=M.clearcoat>0,X=M.dispersion>0,Q=M.iridescence>0,q=M.sheen>0,Mt=M.transmission>0,ht=_&&!!M.anisotropyMap,_t=N&&!!M.clearcoatMap,Gt=N&&!!M.clearcoatNormalMap,tt=N&&!!M.clearcoatRoughnessMap,vt=Q&&!!M.iridescenceMap,Lt=Q&&!!M.iridescenceThicknessMap,Dt=q&&!!M.sheenColorMap,Ct=q&&!!M.sheenRoughnessMap,Wt=!!M.specularMap,zt=!!M.specularColorMap,$t=!!M.specularIntensityMap,L=Mt&&!!M.transmissionMap,ut=Mt&&!!M.thicknessMap,W=!!M.gradientMap,J=!!M.alphaMap,mt=M.alphaTest>0,ft=!!M.alphaHash,Ft=!!M.extensions,ae=vn;M.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ae=i.toneMapping);let pe={shaderID:st,shaderType:M.type,shaderName:M.name,vertexShader:Ht,fragmentShader:Y,defines:M.defines,customVertexShaderID:nt,customFragmentShaderID:yt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Pt,batchingColor:Pt&&O._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&O.instanceColor!==null,instancingMorph:Ut&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:yi,alphaToCoverage:!!M.alphaToCoverage,map:Xt,matcap:K,envMap:et,envMapMode:et&&j.mapping,envMapCubeUVHeight:V,aoMap:A,lightMap:Et,bumpMap:$,normalMap:xt,displacementMap:d&&at,emissiveMap:It,normalMapObjectSpace:xt&&M.normalMapType===ll,normalMapTangentSpace:xt&&M.normalMapType===cc,metalnessMap:gt,roughnessMap:S,anisotropy:_,anisotropyMap:ht,clearcoat:N,clearcoatMap:_t,clearcoatNormalMap:Gt,clearcoatRoughnessMap:tt,dispersion:X,iridescence:Q,iridescenceMap:vt,iridescenceThicknessMap:Lt,sheen:q,sheenColorMap:Dt,sheenRoughnessMap:Ct,specularMap:Wt,specularColorMap:zt,specularIntensityMap:$t,transmission:Mt,transmissionMap:L,thicknessMap:ut,gradientMap:W,opaque:M.transparent===!1&&M.blending===oi&&M.alphaToCoverage===!1,alphaMap:J,alphaTest:mt,alphaHash:ft,combine:M.combine,mapUv:Xt&&C(M.map.channel),aoMapUv:A&&C(M.aoMap.channel),lightMapUv:Et&&C(M.lightMap.channel),bumpMapUv:$&&C(M.bumpMap.channel),normalMapUv:xt&&C(M.normalMap.channel),displacementMapUv:at&&C(M.displacementMap.channel),emissiveMapUv:It&&C(M.emissiveMap.channel),metalnessMapUv:gt&&C(M.metalnessMap.channel),roughnessMapUv:S&&C(M.roughnessMap.channel),anisotropyMapUv:ht&&C(M.anisotropyMap.channel),clearcoatMapUv:_t&&C(M.clearcoatMap.channel),clearcoatNormalMapUv:Gt&&C(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&C(M.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&C(M.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&C(M.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&C(M.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&C(M.sheenRoughnessMap.channel),specularMapUv:Wt&&C(M.specularMap.channel),specularColorMapUv:zt&&C(M.specularColorMap.channel),specularIntensityMapUv:$t&&C(M.specularIntensityMap.channel),transmissionMapUv:L&&C(M.transmissionMap.channel),thicknessMapUv:ut&&C(M.thicknessMap.channel),alphaMapUv:J&&C(M.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(xt||_),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!Z.attributes.uv&&(Xt||J),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Tt,skinning:O.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:Rt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:Xt&&M.map.isVideoTexture===!0&&qt.getTransfer(M.map.colorSpace)===Qt,decodeVideoTextureEmissive:It&&M.emissiveMap.isVideoTexture===!0&&qt.getTransfer(M.emissiveMap.colorSpace)===Qt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===tn,flipSided:M.side===Me,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ft&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&M.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return pe.vertexUv1s=l.has(1),pe.vertexUv2s=l.has(2),pe.vertexUv3s=l.has(3),l.clear(),pe}function f(M){let x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(let E in M.defines)x.push(E),x.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(w(x,M),b(x,M),x.push(i.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function w(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function b(M,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reverseDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){let x=g[M.type],E;if(x){let k=Ve[x];E=Nl.clone(k.uniforms)}else E=M.uniforms;return E}function F(M,x){let E;for(let k=0,O=h.length;k<O;k++){let G=h[k];if(G.cacheKey===x){E=G,++E.usedTimes;break}}return E===void 0&&(E=new Gd(i,x,M,r),h.push(E)),E}function R(M){if(--M.usedTimes===0){let x=h.indexOf(M);h[x]=h[h.length-1],h.pop(),M.destroy()}}function I(M){c.remove(M)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:F,releaseProgram:R,releaseShaderCache:I,programs:h,dispose:T}}function qd(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Yd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function O1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function B1(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,p,g,C,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:C,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=C,f.group=m),t++,f}function o(u,d,p,g,C,m){let f=a(u,d,p,g,C,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function c(u,d,p,g,C,m){let f=a(u,d,p,g,C,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||Yd),n.length>1&&n.sort(d||O1),s.length>1&&s.sort(d||O1)}function h(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Zd(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new B1,i.set(n,[a])):s>=r.length?(a=new B1,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Jd(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Vt};break;case"SpotLight":e={position:new P,direction:new P,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function Kd(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Qd=0;function jd(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function $d(i){let t=new Jd,e=Kd(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new re,a=new re;function o(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,C=0,m=0,f=0,w=0,b=0,y=0,F=0,R=0,I=0;l.sort(jd);for(let M=0,x=l.length;M<x;M++){let E=l[M],k=E.color,O=E.intensity,G=E.distance,Z=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=k.r*O,u+=k.g*O,d+=k.b*O;else if(E.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(E.sh.coefficients[H],O);I++}else if(E.isDirectionalLight){let H=t.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let j=E.shadow,V=e.get(E);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=E.shadow.matrix,w++}n.directional[p]=H,p++}else if(E.isSpotLight){let H=t.get(E);H.position.setFromMatrixPosition(E.matrixWorld),H.color.copy(k).multiplyScalar(O),H.distance=G,H.coneCos=Math.cos(E.angle),H.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),H.decay=E.decay,n.spot[C]=H;let j=E.shadow;if(E.map&&(n.spotLightMap[F]=E.map,F++,j.updateMatrices(E),E.castShadow&&R++),n.spotLightMatrix[C]=j.matrix,E.castShadow){let V=e.get(E);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.spotShadow[C]=V,n.spotShadowMap[C]=Z,y++}C++}else if(E.isRectAreaLight){let H=t.get(E);H.color.copy(k).multiplyScalar(O),H.halfWidth.set(E.width*.5,0,0),H.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=H,m++}else if(E.isPointLight){let H=t.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),H.distance=E.distance,H.decay=E.decay,E.castShadow){let j=E.shadow,V=e.get(E);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,V.shadowCameraNear=j.camera.near,V.shadowCameraFar=j.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=E.shadow.matrix,b++}n.point[g]=H,g++}else if(E.isHemisphereLight){let H=t.get(E);H.skyColor.copy(E.color).multiplyScalar(O),H.groundColor.copy(E.groundColor).multiplyScalar(O),n.hemi[f]=H,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.directionalLength!==p||T.pointLength!==g||T.spotLength!==C||T.rectAreaLength!==m||T.hemiLength!==f||T.numDirectionalShadows!==w||T.numPointShadows!==b||T.numSpotShadows!==y||T.numSpotMaps!==F||T.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=C,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+F-R,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=I,T.directionalLength=p,T.pointLength=g,T.spotLength=C,T.rectAreaLength=m,T.hemiLength=f,T.numDirectionalShadows=w,T.numPointShadows=b,T.numSpotShadows=y,T.numSpotMaps=F,T.numLightProbes=I,n.version=Qd++)}function c(l,h){let u=0,d=0,p=0,g=0,C=0,m=h.matrixWorldInverse;for(let f=0,w=l.length;f<w;f++){let b=l[f];if(b.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(b.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let y=n.hemi[C];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),C++}}}return{setup:o,setupView:c,state:n}}function z1(i){let t=new $d(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function tf(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new z1(i),t.set(s,[o])):r>=a.length?(o=new z1(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ya=class extends zn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ol,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Za=class extends zn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ef=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nf=`uniform sampler2D shadow_pass;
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
}`;function sf(i,t,e){let n=new Wi,s=new dt,r=new dt,a=new jt,o=new Ya({depthPacking:cl}),c=new Za,l={},h=e.maxTextureSize,u={[Cn]:Me,[Me]:Cn,[tn]:tn},d=new We({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:ef,fragmentShader:nf}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Sn;g.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new fe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=J1;let f=this.type;this.render=function(R,I,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let M=i.getRenderTarget(),x=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),k=i.state;k.setBlending(xn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let O=f!==je&&this.type===je,G=f===je&&this.type!==je;for(let Z=0,H=R.length;Z<H;Z++){let j=R[Z],V=j.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let st=V.getFrameExtents();if(s.multiply(st),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,V.mapSize.y=r.y)),V.map===null||O===!0||G===!0){let lt=this.type!==je?{minFilter:Oe,magFilter:Oe}:{};V.map!==null&&V.map.dispose(),V.map=new an(s.x,s.y,lt),V.map.texture.name=j.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let ot=V.getViewportCount();for(let lt=0;lt<ot;lt++){let Rt=V.getViewport(lt);a.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),k.viewport(a),V.updateMatrices(j,lt),n=V.getFrustum(),y(I,T,V.camera,j,this.type)}V.isPointLightShadow!==!0&&this.type===je&&w(V,T),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(M,x,E)};function w(R,I){let T=t.update(C);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new an(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(I,null,T,d,C,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(I,null,T,p,C,null)}function b(R,I,T,M){let x=null,E=T.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(E!==void 0)x=E;else if(x=T.isPointLight===!0?c:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let k=x.uuid,O=I.uuid,G=l[k];G===void 0&&(G={},l[k]=G);let Z=G[O];Z===void 0&&(Z=x.clone(),G[O]=Z,I.addEventListener("dispose",F)),x=Z}if(x.visible=I.visible,x.wireframe=I.wireframe,M===je?x.side=I.shadowSide!==null?I.shadowSide:I.side:x.side=I.shadowSide!==null?I.shadowSide:u[I.side],x.alphaMap=I.alphaMap,x.alphaTest=I.alphaTest,x.map=I.map,x.clipShadows=I.clipShadows,x.clippingPlanes=I.clippingPlanes,x.clipIntersection=I.clipIntersection,x.displacementMap=I.displacementMap,x.displacementScale=I.displacementScale,x.displacementBias=I.displacementBias,x.wireframeLinewidth=I.wireframeLinewidth,x.linewidth=I.linewidth,T.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let k=i.properties.get(x);k.light=T}return x}function y(R,I,T,M,x){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&x===je)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,R.matrixWorld);let O=t.update(R),G=R.material;if(Array.isArray(G)){let Z=O.groups;for(let H=0,j=Z.length;H<j;H++){let V=Z[H],st=G[V.materialIndex];if(st&&st.visible){let ot=b(R,st,M,x);R.onBeforeShadow(i,R,I,T,O,ot,V),i.renderBufferDirect(T,null,O,ot,R,V),R.onAfterShadow(i,R,I,T,O,ot,V)}}}else if(G.visible){let Z=b(R,G,M,x);R.onBeforeShadow(i,R,I,T,O,Z,null),i.renderBufferDirect(T,null,O,Z,R,null),R.onAfterShadow(i,R,I,T,O,Z,null)}}let k=R.children;for(let O=0,G=k.length;O<G;O++)y(k[O],I,T,M,x)}function F(R){R.target.removeEventListener("dispose",F);for(let T in l){let M=l[T],x=R.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}var rf={[Qr]:jr,[$r]:na,[ta]:ia,[ui]:ea,[jr]:Qr,[na]:$r,[ia]:ta,[ea]:ui};function af(i,t){function e(){let L=!1,ut=new jt,W=null,J=new jt(0,0,0,0);return{setMask:function(mt){W!==mt&&!L&&(i.colorMask(mt,mt,mt,mt),W=mt)},setLocked:function(mt){L=mt},setClear:function(mt,ft,Ft,ae,pe){pe===!0&&(mt*=ae,ft*=ae,Ft*=ae),ut.set(mt,ft,Ft,ae),J.equals(ut)===!1&&(i.clearColor(mt,ft,Ft,ae),J.copy(ut))},reset:function(){L=!1,W=null,J.set(-1,0,0,0)}}}function n(){let L=!1,ut=!1,W=null,J=null,mt=null;return{setReversed:function(ft){if(ut!==ft){let Ft=t.get("EXT_clip_control");ut?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);let ae=mt;mt=null,this.setClear(ae)}ut=ft},getReversed:function(){return ut},setTest:function(ft){ft?rt(i.DEPTH_TEST):Tt(i.DEPTH_TEST)},setMask:function(ft){W!==ft&&!L&&(i.depthMask(ft),W=ft)},setFunc:function(ft){if(ut&&(ft=rf[ft]),J!==ft){switch(ft){case Qr:i.depthFunc(i.NEVER);break;case jr:i.depthFunc(i.ALWAYS);break;case $r:i.depthFunc(i.LESS);break;case ui:i.depthFunc(i.LEQUAL);break;case ta:i.depthFunc(i.EQUAL);break;case ea:i.depthFunc(i.GEQUAL);break;case na:i.depthFunc(i.GREATER);break;case ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=ft}},setLocked:function(ft){L=ft},setClear:function(ft){mt!==ft&&(ut&&(ft=1-ft),i.clearDepth(ft),mt=ft)},reset:function(){L=!1,W=null,J=null,mt=null,ut=!1}}}function s(){let L=!1,ut=null,W=null,J=null,mt=null,ft=null,Ft=null,ae=null,pe=null;return{setTest:function(Kt){L||(Kt?rt(i.STENCIL_TEST):Tt(i.STENCIL_TEST))},setMask:function(Kt){ut!==Kt&&!L&&(i.stencilMask(Kt),ut=Kt)},setFunc:function(Kt,Le,Xe){(W!==Kt||J!==Le||mt!==Xe)&&(i.stencilFunc(Kt,Le,Xe),W=Kt,J=Le,mt=Xe)},setOp:function(Kt,Le,Xe){(ft!==Kt||Ft!==Le||ae!==Xe)&&(i.stencilOp(Kt,Le,Xe),ft=Kt,Ft=Le,ae=Xe)},setLocked:function(Kt){L=Kt},setClear:function(Kt){pe!==Kt&&(i.clearStencil(Kt),pe=Kt)},reset:function(){L=!1,ut=null,W=null,J=null,mt=null,ft=null,Ft=null,ae=null,pe=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,C=!1,m=null,f=null,w=null,b=null,y=null,F=null,R=null,I=new Vt(0,0,0),T=0,M=!1,x=null,E=null,k=null,O=null,G=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=j>=2);let st=null,ot={},lt=i.getParameter(i.SCISSOR_BOX),Rt=i.getParameter(i.VIEWPORT),Ht=new jt().fromArray(lt),Y=new jt().fromArray(Rt);function nt(L,ut,W,J){let mt=new Uint8Array(4),ft=i.createTexture();i.bindTexture(L,ft),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<W;Ft++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ut,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(ut+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return ft}let yt={};yt[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),yt[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),yt[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(i.DEPTH_TEST),a.setFunc(ui),$(!1),xt(Vo),rt(i.CULL_FACE),A(xn);function rt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function Tt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Ut(L,ut){return u[L]!==ut?(i.bindFramebuffer(L,ut),u[L]=ut,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ut),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ut),!0):!1}function Pt(L,ut){let W=p,J=!1;if(L){W=d.get(ut),W===void 0&&(W=[],d.set(ut,W));let mt=L.textures;if(W.length!==mt.length||W[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Ft=mt.length;ft<Ft;ft++)W[ft]=i.COLOR_ATTACHMENT0+ft;W.length=mt.length,J=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,J=!0);J&&i.drawBuffers(W)}function Xt(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let K={[Pn]:i.FUNC_ADD,[Nc]:i.FUNC_SUBTRACT,[Fc]:i.FUNC_REVERSE_SUBTRACT};K[Oc]=i.MIN,K[Bc]=i.MAX;let et={[zc]:i.ZERO,[kc]:i.ONE,[Vc]:i.SRC_COLOR,[Jr]:i.SRC_ALPHA,[Yc]:i.SRC_ALPHA_SATURATE,[Xc]:i.DST_COLOR,[Gc]:i.DST_ALPHA,[Hc]:i.ONE_MINUS_SRC_COLOR,[Kr]:i.ONE_MINUS_SRC_ALPHA,[qc]:i.ONE_MINUS_DST_COLOR,[Wc]:i.ONE_MINUS_DST_ALPHA,[Zc]:i.CONSTANT_COLOR,[Jc]:i.ONE_MINUS_CONSTANT_COLOR,[Kc]:i.CONSTANT_ALPHA,[Qc]:i.ONE_MINUS_CONSTANT_ALPHA};function A(L,ut,W,J,mt,ft,Ft,ae,pe,Kt){if(L===xn){C===!0&&(Tt(i.BLEND),C=!1);return}if(C===!1&&(rt(i.BLEND),C=!0),L!==Uc){if(L!==m||Kt!==M){if((f!==Pn||y!==Pn)&&(i.blendEquation(i.FUNC_ADD),f=Pn,y=Pn),Kt)switch(L){case oi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ho:i.blendFunc(i.ONE,i.ONE);break;case Go:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ho:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Go:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}w=null,b=null,F=null,R=null,I.set(0,0,0),T=0,m=L,M=Kt}return}mt=mt||ut,ft=ft||W,Ft=Ft||J,(ut!==f||mt!==y)&&(i.blendEquationSeparate(K[ut],K[mt]),f=ut,y=mt),(W!==w||J!==b||ft!==F||Ft!==R)&&(i.blendFuncSeparate(et[W],et[J],et[ft],et[Ft]),w=W,b=J,F=ft,R=Ft),(ae.equals(I)===!1||pe!==T)&&(i.blendColor(ae.r,ae.g,ae.b,pe),I.copy(ae),T=pe),m=L,M=!1}function Et(L,ut){L.side===tn?Tt(i.CULL_FACE):rt(i.CULL_FACE);let W=L.side===Me;ut&&(W=!W),$(W),L.blending===oi&&L.transparent===!1?A(xn):A(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let J=L.stencilWrite;o.setTest(J),J&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),It(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):Tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(L){x!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),x=L)}function xt(L){L!==Pc?(rt(i.CULL_FACE),L!==E&&(L===Vo?i.cullFace(i.BACK):L===Dc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Tt(i.CULL_FACE),E=L}function at(L){L!==k&&(H&&i.lineWidth(L),k=L)}function It(L,ut,W){L?(rt(i.POLYGON_OFFSET_FILL),(O!==ut||G!==W)&&(i.polygonOffset(ut,W),O=ut,G=W)):Tt(i.POLYGON_OFFSET_FILL)}function gt(L){L?rt(i.SCISSOR_TEST):Tt(i.SCISSOR_TEST)}function S(L){L===void 0&&(L=i.TEXTURE0+Z-1),st!==L&&(i.activeTexture(L),st=L)}function _(L,ut,W){W===void 0&&(st===null?W=i.TEXTURE0+Z-1:W=st);let J=ot[W];J===void 0&&(J={type:void 0,texture:void 0},ot[W]=J),(J.type!==L||J.texture!==ut)&&(st!==W&&(i.activeTexture(W),st=W),i.bindTexture(L,ut||yt[L]),J.type=L,J.texture=ut)}function N(){let L=ot[st];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function X(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Mt(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ht(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Gt(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function vt(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Lt(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Dt(L){Ht.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Ht.copy(L))}function Ct(L){Y.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Y.copy(L))}function Wt(L,ut){let W=l.get(ut);W===void 0&&(W=new WeakMap,l.set(ut,W));let J=W.get(L);J===void 0&&(J=i.getUniformBlockIndex(ut,L.name),W.set(L,J))}function zt(L,ut){let J=l.get(ut).get(L);c.get(ut)!==J&&(i.uniformBlockBinding(ut,J,L.__bindingPointIndex),c.set(ut,J))}function $t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},st=null,ot={},u={},d=new WeakMap,p=[],g=null,C=!1,m=null,f=null,w=null,b=null,y=null,F=null,R=null,I=new Vt(0,0,0),T=0,M=!1,x=null,E=null,k=null,O=null,G=null,Ht.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:Tt,bindFramebuffer:Ut,drawBuffers:Pt,useProgram:Xt,setBlending:A,setMaterial:Et,setFlipSided:$,setCullFace:xt,setLineWidth:at,setPolygonOffset:It,setScissorTest:gt,activeTexture:S,bindTexture:_,unbindTexture:N,compressedTexImage2D:X,compressedTexImage3D:Q,texImage2D:vt,texImage3D:Lt,updateUBOMapping:Wt,uniformBlockBinding:zt,texStorage2D:Gt,texStorage3D:tt,texSubImage2D:q,texSubImage3D:Mt,compressedTexSubImage2D:ht,compressedTexSubImage3D:_t,scissor:Dt,viewport:Ct,reset:$t}}function k1(i,t,e,n){let s=of(n);switch(e){case ec:return i*t;case ic:return i*t;case sc:return i*t*2;case rc:return i*t/s.components*s.byteLength;case Eo:return i*t/s.components*s.byteLength;case ac:return i*t*2/s.components*s.byteLength;case wo:return i*t*2/s.components*s.byteLength;case nc:return i*t*3/s.components*s.byteLength;case Fe:return i*t*4/s.components*s.byteLength;case To:return i*t*4/s.components*s.byteLength;case Ts:case Rs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Is:case Ls:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ca:case ha:return Math.max(i,16)*Math.max(t,8)/4;case oa:case la:return Math.max(i,8)*Math.max(t,8)/2;case ua:case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ma:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _a:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case va:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ya:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ba:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ea:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ps:case Ta:case Ra:return Math.ceil(i/4)*Math.ceil(t/4)*16;case oc:case Ia:return Math.ceil(i/4)*Math.ceil(t/4)*8;case La:case Pa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function of(i){switch(i){case rn:case j1:return{byteLength:1,components:1};case ki:case $1:case ji:return{byteLength:2,components:1};case bo:case Ao:return{byteLength:2,components:4};case On:case So:case en:return{byteLength:4,components:1};case tc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function cf(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new dt,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,_){return p?new OffscreenCanvas(S,_):Vi("canvas")}function C(S,_,N){let X=1,Q=gt(S);if((Q.width>N||Q.height>N)&&(X=N/Math.max(Q.width,Q.height)),X<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let q=Math.floor(X*Q.width),Mt=Math.floor(X*Q.height);u===void 0&&(u=g(q,Mt));let ht=_?g(q,Mt):u;return ht.width=q,ht.height=Mt,ht.getContext("2d").drawImage(S,0,0,q,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+Mt+")."),ht}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),S;return S}function m(S){return S.generateMipmaps}function f(S){i.generateMipmap(S)}function w(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(S,_,N,X,Q=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let q=_;if(_===i.RED&&(N===i.FLOAT&&(q=i.R32F),N===i.HALF_FLOAT&&(q=i.R16F),N===i.UNSIGNED_BYTE&&(q=i.R8)),_===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.R8UI),N===i.UNSIGNED_SHORT&&(q=i.R16UI),N===i.UNSIGNED_INT&&(q=i.R32UI),N===i.BYTE&&(q=i.R8I),N===i.SHORT&&(q=i.R16I),N===i.INT&&(q=i.R32I)),_===i.RG&&(N===i.FLOAT&&(q=i.RG32F),N===i.HALF_FLOAT&&(q=i.RG16F),N===i.UNSIGNED_BYTE&&(q=i.RG8)),_===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.RG8UI),N===i.UNSIGNED_SHORT&&(q=i.RG16UI),N===i.UNSIGNED_INT&&(q=i.RG32UI),N===i.BYTE&&(q=i.RG8I),N===i.SHORT&&(q=i.RG16I),N===i.INT&&(q=i.RG32I)),_===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.RGB8UI),N===i.UNSIGNED_SHORT&&(q=i.RGB16UI),N===i.UNSIGNED_INT&&(q=i.RGB32UI),N===i.BYTE&&(q=i.RGB8I),N===i.SHORT&&(q=i.RGB16I),N===i.INT&&(q=i.RGB32I)),_===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),N===i.UNSIGNED_INT&&(q=i.RGBA32UI),N===i.BYTE&&(q=i.RGBA8I),N===i.SHORT&&(q=i.RGBA16I),N===i.INT&&(q=i.RGBA32I)),_===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),_===i.RGBA){let Mt=Q?ar:qt.getTransfer(X);N===i.FLOAT&&(q=i.RGBA32F),N===i.HALF_FLOAT&&(q=i.RGBA16F),N===i.UNSIGNED_BYTE&&(q=Mt===Qt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function y(S,_){let N;return S?_===null||_===On||_===pi?N=i.DEPTH24_STENCIL8:_===en?N=i.DEPTH32F_STENCIL8:_===ki&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===On||_===pi?N=i.DEPTH_COMPONENT24:_===en?N=i.DEPTH_COMPONENT32F:_===ki&&(N=i.DEPTH_COMPONENT16),N}function F(S,_){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==Oe&&S.minFilter!==He?Math.log2(Math.max(_.width,_.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?_.mipmaps.length:1}function R(S){let _=S.target;_.removeEventListener("dispose",R),T(_),_.isVideoTexture&&h.delete(_)}function I(S){let _=S.target;_.removeEventListener("dispose",I),x(_)}function T(S){let _=n.get(S);if(_.__webglInit===void 0)return;let N=S.source,X=d.get(N);if(X){let Q=X[_.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(S),Object.keys(X).length===0&&d.delete(N)}n.remove(S)}function M(S){let _=n.get(S);i.deleteTexture(_.__webglTexture);let N=S.source,X=d.get(N);delete X[_.__cacheKey],a.memory.textures--}function x(S){let _=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(_.__webglFramebuffer[X]))for(let Q=0;Q<_.__webglFramebuffer[X].length;Q++)i.deleteFramebuffer(_.__webglFramebuffer[X][Q]);else i.deleteFramebuffer(_.__webglFramebuffer[X]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[X])}else{if(Array.isArray(_.__webglFramebuffer))for(let X=0;X<_.__webglFramebuffer.length;X++)i.deleteFramebuffer(_.__webglFramebuffer[X]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let X=0;X<_.__webglColorRenderbuffer.length;X++)_.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[X]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let N=S.textures;for(let X=0,Q=N.length;X<Q;X++){let q=n.get(N[X]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(N[X])}n.remove(S)}let E=0;function k(){E=0}function O(){let S=E;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),E+=1,S}function G(S){let _=[];return _.push(S.wrapS),_.push(S.wrapT),_.push(S.wrapR||0),_.push(S.magFilter),_.push(S.minFilter),_.push(S.anisotropy),_.push(S.internalFormat),_.push(S.format),_.push(S.type),_.push(S.generateMipmaps),_.push(S.premultiplyAlpha),_.push(S.flipY),_.push(S.unpackAlignment),_.push(S.colorSpace),_.join()}function Z(S,_){let N=n.get(S);if(S.isVideoTexture&&at(S),S.isRenderTargetTexture===!1&&S.version>0&&N.__version!==S.version){let X=S.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(N,S,_);return}}e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+_)}function H(S,_){let N=n.get(S);if(S.version>0&&N.__version!==S.version){Y(N,S,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+_)}function j(S,_){let N=n.get(S);if(S.version>0&&N.__version!==S.version){Y(N,S,_);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+_)}function V(S,_){let N=n.get(S);if(S.version>0&&N.__version!==S.version){nt(N,S,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+_)}let st={[zi]:i.REPEAT,[Nn]:i.CLAMP_TO_EDGE,[aa]:i.MIRRORED_REPEAT},ot={[Oe]:i.NEAREST,[al]:i.NEAREST_MIPMAP_NEAREST,[is]:i.NEAREST_MIPMAP_LINEAR,[He]:i.LINEAR,[pr]:i.LINEAR_MIPMAP_NEAREST,[Fn]:i.LINEAR_MIPMAP_LINEAR},lt={[hl]:i.NEVER,[gl]:i.ALWAYS,[ul]:i.LESS,[lc]:i.LEQUAL,[dl]:i.EQUAL,[ml]:i.GEQUAL,[fl]:i.GREATER,[pl]:i.NOTEQUAL};function Rt(S,_){if(_.type===en&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===He||_.magFilter===pr||_.magFilter===is||_.magFilter===Fn||_.minFilter===He||_.minFilter===pr||_.minFilter===is||_.minFilter===Fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,st[_.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,st[_.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,st[_.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,ot[_.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,ot[_.minFilter]),_.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,lt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Oe||_.minFilter!==is&&_.minFilter!==Fn||_.type===en&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Ht(S,_){let N=!1;S.__webglInit===void 0&&(S.__webglInit=!0,_.addEventListener("dispose",R));let X=_.source,Q=d.get(X);Q===void 0&&(Q={},d.set(X,Q));let q=G(_);if(q!==S.__cacheKey){Q[q]===void 0&&(Q[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),Q[q].usedTimes++;let Mt=Q[S.__cacheKey];Mt!==void 0&&(Q[S.__cacheKey].usedTimes--,Mt.usedTimes===0&&M(_)),S.__cacheKey=q,S.__webglTexture=Q[q].texture}return N}function Y(S,_,N){let X=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(X=i.TEXTURE_3D);let Q=Ht(S,_),q=_.source;e.bindTexture(X,S.__webglTexture,i.TEXTURE0+N);let Mt=n.get(q);if(q.version!==Mt.__version||Q===!0){e.activeTexture(i.TEXTURE0+N);let ht=qt.getPrimaries(qt.workingColorSpace),_t=_.colorSpace===gn?null:qt.getPrimaries(_.colorSpace),Gt=_.colorSpace===gn||ht===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let tt=C(_.image,!1,s.maxTextureSize);tt=It(_,tt);let vt=r.convert(_.format,_.colorSpace),Lt=r.convert(_.type),Dt=b(_.internalFormat,vt,Lt,_.colorSpace,_.isVideoTexture);Rt(X,_);let Ct,Wt=_.mipmaps,zt=_.isVideoTexture!==!0,$t=Mt.__version===void 0||Q===!0,L=q.dataReady,ut=F(_,tt);if(_.isDepthTexture)Dt=y(_.format===mi,_.type),$t&&(zt?e.texStorage2D(i.TEXTURE_2D,1,Dt,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,Dt,tt.width,tt.height,0,vt,Lt,null));else if(_.isDataTexture)if(Wt.length>0){zt&&$t&&e.texStorage2D(i.TEXTURE_2D,ut,Dt,Wt[0].width,Wt[0].height);for(let W=0,J=Wt.length;W<J;W++)Ct=Wt[W],zt?L&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,Ct.width,Ct.height,vt,Lt,Ct.data):e.texImage2D(i.TEXTURE_2D,W,Dt,Ct.width,Ct.height,0,vt,Lt,Ct.data);_.generateMipmaps=!1}else zt?($t&&e.texStorage2D(i.TEXTURE_2D,ut,Dt,tt.width,tt.height),L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,tt.width,tt.height,vt,Lt,tt.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,tt.width,tt.height,0,vt,Lt,tt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){zt&&$t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Dt,Wt[0].width,Wt[0].height,tt.depth);for(let W=0,J=Wt.length;W<J;W++)if(Ct=Wt[W],_.format!==Fe)if(vt!==null)if(zt){if(L)if(_.layerUpdates.size>0){let mt=k1(Ct.width,Ct.height,_.format,_.type);for(let ft of _.layerUpdates){let Ft=Ct.data.subarray(ft*mt/Ct.data.BYTES_PER_ELEMENT,(ft+1)*mt/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,ft,Ct.width,Ct.height,1,vt,Ft)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,Ct.width,Ct.height,tt.depth,vt,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,Dt,Ct.width,Ct.height,tt.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?L&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,Ct.width,Ct.height,tt.depth,vt,Lt,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,W,Dt,Ct.width,Ct.height,tt.depth,0,vt,Lt,Ct.data)}else{zt&&$t&&e.texStorage2D(i.TEXTURE_2D,ut,Dt,Wt[0].width,Wt[0].height);for(let W=0,J=Wt.length;W<J;W++)Ct=Wt[W],_.format!==Fe?vt!==null?zt?L&&e.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,Ct.width,Ct.height,vt,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,W,Dt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?L&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,Ct.width,Ct.height,vt,Lt,Ct.data):e.texImage2D(i.TEXTURE_2D,W,Dt,Ct.width,Ct.height,0,vt,Lt,Ct.data)}else if(_.isDataArrayTexture)if(zt){if($t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ut,Dt,tt.width,tt.height,tt.depth),L)if(_.layerUpdates.size>0){let W=k1(tt.width,tt.height,_.format,_.type);for(let J of _.layerUpdates){let mt=tt.data.subarray(J*W/tt.data.BYTES_PER_ELEMENT,(J+1)*W/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,tt.width,tt.height,1,vt,Lt,mt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,vt,Lt,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,tt.width,tt.height,tt.depth,0,vt,Lt,tt.data);else if(_.isData3DTexture)zt?($t&&e.texStorage3D(i.TEXTURE_3D,ut,Dt,tt.width,tt.height,tt.depth),L&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,vt,Lt,tt.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,tt.width,tt.height,tt.depth,0,vt,Lt,tt.data);else if(_.isFramebufferTexture){if($t)if(zt)e.texStorage2D(i.TEXTURE_2D,ut,Dt,tt.width,tt.height);else{let W=tt.width,J=tt.height;for(let mt=0;mt<ut;mt++)e.texImage2D(i.TEXTURE_2D,mt,Dt,W,J,0,vt,Lt,null),W>>=1,J>>=1}}else if(Wt.length>0){if(zt&&$t){let W=gt(Wt[0]);e.texStorage2D(i.TEXTURE_2D,ut,Dt,W.width,W.height)}for(let W=0,J=Wt.length;W<J;W++)Ct=Wt[W],zt?L&&e.texSubImage2D(i.TEXTURE_2D,W,0,0,vt,Lt,Ct):e.texImage2D(i.TEXTURE_2D,W,Dt,vt,Lt,Ct);_.generateMipmaps=!1}else if(zt){if($t){let W=gt(tt);e.texStorage2D(i.TEXTURE_2D,ut,Dt,W.width,W.height)}L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Lt,tt)}else e.texImage2D(i.TEXTURE_2D,0,Dt,vt,Lt,tt);m(_)&&f(X),Mt.__version=q.version,_.onUpdate&&_.onUpdate(_)}S.__version=_.version}function nt(S,_,N){if(_.image.length!==6)return;let X=Ht(S,_),Q=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+N);let q=n.get(Q);if(Q.version!==q.__version||X===!0){e.activeTexture(i.TEXTURE0+N);let Mt=qt.getPrimaries(qt.workingColorSpace),ht=_.colorSpace===gn?null:qt.getPrimaries(_.colorSpace),_t=_.colorSpace===gn||Mt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Gt=_.isCompressedTexture||_.image[0].isCompressedTexture,tt=_.image[0]&&_.image[0].isDataTexture,vt=[];for(let J=0;J<6;J++)!Gt&&!tt?vt[J]=C(_.image[J],!0,s.maxCubemapSize):vt[J]=tt?_.image[J].image:_.image[J],vt[J]=It(_,vt[J]);let Lt=vt[0],Dt=r.convert(_.format,_.colorSpace),Ct=r.convert(_.type),Wt=b(_.internalFormat,Dt,Ct,_.colorSpace),zt=_.isVideoTexture!==!0,$t=q.__version===void 0||X===!0,L=Q.dataReady,ut=F(_,Lt);Rt(i.TEXTURE_CUBE_MAP,_);let W;if(Gt){zt&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Wt,Lt.width,Lt.height);for(let J=0;J<6;J++){W=vt[J].mipmaps;for(let mt=0;mt<W.length;mt++){let ft=W[mt];_.format!==Fe?Dt!==null?zt?L&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,0,0,ft.width,ft.height,Dt,ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,Wt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,0,0,ft.width,ft.height,Dt,Ct,ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt,Wt,ft.width,ft.height,0,Dt,Ct,ft.data)}}}else{if(W=_.mipmaps,zt&&$t){W.length>0&&ut++;let J=gt(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ut,Wt,J.width,J.height)}for(let J=0;J<6;J++)if(tt){zt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,vt[J].width,vt[J].height,Dt,Ct,vt[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Wt,vt[J].width,vt[J].height,0,Dt,Ct,vt[J].data);for(let mt=0;mt<W.length;mt++){let Ft=W[mt].image[J].image;zt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,0,0,Ft.width,Ft.height,Dt,Ct,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,Wt,Ft.width,Ft.height,0,Dt,Ct,Ft.data)}}else{zt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Dt,Ct,vt[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Wt,Dt,Ct,vt[J]);for(let mt=0;mt<W.length;mt++){let ft=W[mt];zt?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,0,0,Dt,Ct,ft.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,mt+1,Wt,Dt,Ct,ft.image[J])}}}m(_)&&f(i.TEXTURE_CUBE_MAP),q.__version=Q.version,_.onUpdate&&_.onUpdate(_)}S.__version=_.version}function yt(S,_,N,X,Q,q){let Mt=r.convert(N.format,N.colorSpace),ht=r.convert(N.type),_t=b(N.internalFormat,Mt,ht,N.colorSpace),Gt=n.get(_),tt=n.get(N);if(tt.__renderTarget=_,!Gt.__hasExternalTextures){let vt=Math.max(1,_.width>>q),Lt=Math.max(1,_.height>>q);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,q,_t,vt,Lt,_.depth,0,Mt,ht,null):e.texImage2D(Q,q,_t,vt,Lt,0,Mt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),xt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,Q,tt.__webglTexture,0,$(_)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,Q,tt.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(S,_,N){if(i.bindRenderbuffer(i.RENDERBUFFER,S),_.depthBuffer){let X=_.depthTexture,Q=X&&X.isDepthTexture?X.type:null,q=y(_.stencilBuffer,Q),Mt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=$(_);xt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,q,_.width,_.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,q,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,q,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,S)}else{let X=_.textures;for(let Q=0;Q<X.length;Q++){let q=X[Q],Mt=r.convert(q.format,q.colorSpace),ht=r.convert(q.type),_t=b(q.internalFormat,Mt,ht,q.colorSpace),Gt=$(_);N&&xt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,_t,_.width,_.height):xt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt,_t,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,_t,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(S,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(_.depthTexture);X.__renderTarget=_,(!X.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Z(_.depthTexture,0);let Q=X.__webglTexture,q=$(_);if(_.depthTexture.format===ci)xt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(_.depthTexture.format===mi)xt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ut(S){let _=n.get(S),N=S.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==S.depthTexture){let X=S.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),X){let Q=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,X.removeEventListener("dispose",Q)};X.addEventListener("dispose",Q),_.__depthDisposeCallback=Q}_.__boundDepthTexture=X}if(S.depthTexture&&!_.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");Tt(_.__webglFramebuffer,S)}else if(N){_.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[X]),_.__webglDepthbuffer[X]===void 0)_.__webglDepthbuffer[X]=i.createRenderbuffer(),rt(_.__webglDepthbuffer[X],S,!1);else{let Q=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=_.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),rt(_.__webglDepthbuffer,S,!1);else{let X=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,Q)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(S,_,N){let X=n.get(S);_!==void 0&&yt(X.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Ut(S)}function Xt(S){let _=S.texture,N=n.get(S),X=n.get(_);S.addEventListener("dispose",I);let Q=S.textures,q=S.isWebGLCubeRenderTarget===!0,Mt=Q.length>1;if(Mt||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=_.version,a.memory.textures++),q){N.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(_.mipmaps&&_.mipmaps.length>0){N.__webglFramebuffer[ht]=[];for(let _t=0;_t<_.mipmaps.length;_t++)N.__webglFramebuffer[ht][_t]=i.createFramebuffer()}else N.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){N.__webglFramebuffer=[];for(let ht=0;ht<_.mipmaps.length;ht++)N.__webglFramebuffer[ht]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let ht=0,_t=Q.length;ht<_t;ht++){let Gt=n.get(Q[ht]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&xt(S)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ht=0;ht<Q.length;ht++){let _t=Q[ht];N.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[ht]);let Gt=r.convert(_t.format,_t.colorSpace),tt=r.convert(_t.type),vt=b(_t.internalFormat,Gt,tt,_t.colorSpace,S.isXRRenderTarget===!0),Lt=$(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,vt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,N.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(N.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,_);for(let ht=0;ht<6;ht++)if(_.mipmaps&&_.mipmaps.length>0)for(let _t=0;_t<_.mipmaps.length;_t++)yt(N.__webglFramebuffer[ht][_t],S,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,_t);else yt(N.__webglFramebuffer[ht],S,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(_)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ht=0,_t=Q.length;ht<_t;ht++){let Gt=Q[ht],tt=n.get(Gt);e.bindTexture(i.TEXTURE_2D,tt.__webglTexture),Rt(i.TEXTURE_2D,Gt),yt(N.__webglFramebuffer,S,Gt,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,0),m(Gt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ht=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,X.__webglTexture),Rt(ht,_),_.mipmaps&&_.mipmaps.length>0)for(let _t=0;_t<_.mipmaps.length;_t++)yt(N.__webglFramebuffer[_t],S,_,i.COLOR_ATTACHMENT0,ht,_t);else yt(N.__webglFramebuffer,S,_,i.COLOR_ATTACHMENT0,ht,0);m(_)&&f(ht),e.unbindTexture()}S.depthBuffer&&Ut(S)}function K(S){let _=S.textures;for(let N=0,X=_.length;N<X;N++){let Q=_[N];if(m(Q)){let q=w(S),Mt=n.get(Q).__webglTexture;e.bindTexture(q,Mt),f(q),e.unbindTexture()}}}let et=[],A=[];function Et(S){if(S.samples>0){if(xt(S)===!1){let _=S.textures,N=S.width,X=S.height,Q=i.COLOR_BUFFER_BIT,q=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(S),ht=_.length>1;if(ht)for(let _t=0;_t<_.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let _t=0;_t<_.length;_t++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[_t]);let Gt=n.get(_[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Gt,0)}i.blitFramebuffer(0,0,N,X,0,0,N,X,Q,i.NEAREST),c===!0&&(et.length=0,A.length=0,et.push(i.COLOR_ATTACHMENT0+_t),S.depthBuffer&&S.resolveDepthBuffer===!1&&(et.push(q),A.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let _t=0;_t<_.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[_t]);let Gt=n.get(_[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){let _=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function $(S){return Math.min(s.maxSamples,S.samples)}function xt(S){let _=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function at(S){let _=a.render.frame;h.get(S)!==_&&(h.set(S,_),S.update())}function It(S,_){let N=S.colorSpace,X=S.format,Q=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||N!==yi&&N!==gn&&(qt.getTransfer(N)===Qt?(X!==Fe||Q!==rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),_}function gt(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=k,this.setTexture2D=Z,this.setTexture2DArray=H,this.setTexture3D=j,this.setTextureCube=V,this.rebindTextures=Pt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=xt}function lf(i,t){function e(n,s=gn){let r,a=qt.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===bo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ao)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===j1)return i.BYTE;if(n===$1)return i.SHORT;if(n===ki)return i.UNSIGNED_SHORT;if(n===So)return i.INT;if(n===On)return i.UNSIGNED_INT;if(n===en)return i.FLOAT;if(n===ji)return i.HALF_FLOAT;if(n===ec)return i.ALPHA;if(n===nc)return i.RGB;if(n===Fe)return i.RGBA;if(n===ic)return i.LUMINANCE;if(n===sc)return i.LUMINANCE_ALPHA;if(n===ci)return i.DEPTH_COMPONENT;if(n===mi)return i.DEPTH_STENCIL;if(n===rc)return i.RED;if(n===Eo)return i.RED_INTEGER;if(n===ac)return i.RG;if(n===wo)return i.RG_INTEGER;if(n===To)return i.RGBA_INTEGER;if(n===Ts||n===Rs||n===Is||n===Ls)if(a===Qt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ts)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Is)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ls)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ts)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Is)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ls)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oa||n===ca||n===la||n===ha)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ca)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===la)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ua||n===da||n===fa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ua||n===da)return a===Qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fa)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===pa||n===ma||n===ga||n===_a||n===xa||n===va||n===Ca||n===ya||n===Ma||n===Sa||n===ba||n===Aa||n===Ea||n===wa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pa)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ma)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ga)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_a)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xa)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===va)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ca)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ya)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ma)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sa)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ba)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Aa)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ea)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wa)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ps||n===Ta||n===Ra)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ps)return a===Qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ta)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ra)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oc||n===Ia||n===La||n===Pa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ps)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===La)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ja=class extends de{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},_n=class extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},hf={type:"move"},Ni=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let C of t.hand.values()){let m=e.getJointPose(C,n),f=this._getHandJoint(l,C);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},uf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,df=`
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

}`,Ka=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Se,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new We({vertexShader:uf,fragmentShader:df,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qa=class extends yn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,g=null,C=new Ka,m=e.getContextAttributes(),f=null,w=null,b=[],y=[],F=new dt,R=null,I=new de;I.viewport=new jt;let T=new de;T.viewport=new jt;let M=[I,T],x=new Ja,E=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let nt=b[Y];return nt===void 0&&(nt=new Ni,b[Y]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Y){let nt=b[Y];return nt===void 0&&(nt=new Ni,b[Y]=nt),nt.getGripSpace()},this.getHand=function(Y){let nt=b[Y];return nt===void 0&&(nt=new Ni,b[Y]=nt),nt.getHandSpace()};function O(Y){let nt=y.indexOf(Y.inputSource);if(nt===-1)return;let yt=b[nt];yt!==void 0&&(yt.update(Y.inputSource,Y.frame,l||a),yt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<b.length;Y++){let nt=y[Y];nt!==null&&(y[Y]=null,b[Y].disconnect(nt))}E=null,k=null,C.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,w=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(F),s.renderState.layers===void 0){let nt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new an(p.framebufferWidth,p.framebufferHeight,{format:Fe,type:rn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let nt=null,yt=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=m.stencil?mi:ci,yt=m.stencil?pi:On);let Tt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Tt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new an(d.textureWidth,d.textureHeight,{format:Fe,type:rn,depthTexture:new Ws(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ht.setContext(s),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return C.getDepthTexture()};function Z(Y){for(let nt=0;nt<Y.removed.length;nt++){let yt=Y.removed[nt],rt=y.indexOf(yt);rt>=0&&(y[rt]=null,b[rt].disconnect(yt))}for(let nt=0;nt<Y.added.length;nt++){let yt=Y.added[nt],rt=y.indexOf(yt);if(rt===-1){for(let Ut=0;Ut<b.length;Ut++)if(Ut>=y.length){y.push(yt),rt=Ut;break}else if(y[Ut]===null){y[Ut]=yt,rt=Ut;break}if(rt===-1)break}let Tt=b[rt];Tt&&Tt.connect(yt)}}let H=new P,j=new P;function V(Y,nt,yt){H.setFromMatrixPosition(nt.matrixWorld),j.setFromMatrixPosition(yt.matrixWorld);let rt=H.distanceTo(j),Tt=nt.projectionMatrix.elements,Ut=yt.projectionMatrix.elements,Pt=Tt[14]/(Tt[10]-1),Xt=Tt[14]/(Tt[10]+1),K=(Tt[9]+1)/Tt[5],et=(Tt[9]-1)/Tt[5],A=(Tt[8]-1)/Tt[0],Et=(Ut[8]+1)/Ut[0],$=Pt*A,xt=Pt*Et,at=rt/(-A+Et),It=at*-A;if(nt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(It),Y.translateZ(at),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Tt[10]===-1)Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let gt=Pt+at,S=Xt+at,_=$-It,N=xt+(rt-It),X=K*Xt/S*gt,Q=et*Xt/S*gt;Y.projectionMatrix.makePerspective(_,N,X,Q,gt,S),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function st(Y,nt){nt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(nt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let nt=Y.near,yt=Y.far;C.texture!==null&&(C.depthNear>0&&(nt=C.depthNear),C.depthFar>0&&(yt=C.depthFar)),x.near=T.near=I.near=nt,x.far=T.far=I.far=yt,(E!==x.near||k!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),E=x.near,k=x.far),I.layers.mask=Y.layers.mask|2,T.layers.mask=Y.layers.mask|4,x.layers.mask=I.layers.mask|T.layers.mask;let rt=Y.parent,Tt=x.cameras;st(x,rt);for(let Ut=0;Ut<Tt.length;Ut++)st(Tt[Ut],rt);Tt.length===2?V(x,I,T):x.projectionMatrix.copy(I.projectionMatrix),ot(Y,x,rt)};function ot(Y,nt,yt){yt===null?Y.matrix.copy(nt.matrixWorld):(Y.matrix.copy(yt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(nt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ns*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return C.texture!==null},this.getDepthSensingMesh=function(){return C.getMesh(x)};let lt=null;function Rt(Y,nt){if(h=nt.getViewerPose(l||a),g=nt,h!==null){let yt=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let rt=!1;yt.length!==x.cameras.length&&(x.cameras.length=0,rt=!0);for(let Ut=0;Ut<yt.length;Ut++){let Pt=yt[Ut],Xt=null;if(p!==null)Xt=p.getViewport(Pt);else{let et=u.getViewSubImage(d,Pt);Xt=et.viewport,Ut===0&&(t.setRenderTargetTextures(w,et.colorTexture,d.ignoreDepthValues?void 0:et.depthStencilTexture),t.setRenderTarget(w))}let K=M[Ut];K===void 0&&(K=new de,K.layers.enable(Ut),K.viewport=new jt,M[Ut]=K),K.matrix.fromArray(Pt.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Pt.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),Ut===0&&(x.matrix.copy(K.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),rt===!0&&x.cameras.push(K)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){let Ut=u.getDepthInformation(yt[0]);Ut&&Ut.isValid&&Ut.texture&&C.init(t,Ut,s.renderState)}}for(let yt=0;yt<b.length;yt++){let rt=y[yt],Tt=b[yt];rt!==null&&Tt!==void 0&&Tt.update(rt,nt,l||a)}lt&&lt(Y,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}let Ht=new fc;Ht.setAnimationLoop(Rt),this.setAnimationLoop=function(Y){lt=Y},this.dispose=function(){}}},In=new Ge,ff=new re;function pf(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,dc(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,b,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),C(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?c(m,f,w,b):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Me&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Me&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=t.get(f),b=w.envMap,y=w.envMapRotation;b&&(m.envMap.value=b,In.copy(y),In.x*=-1,In.y*=-1,In.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(In.y*=-1,In.z*=-1),m.envMapRotation.value.setFromMatrix4(ff.makeRotationFromEuler(In)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,w,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=b*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Me&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function C(m,f){let w=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function mf(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,b){let y=b.program;n.uniformBlockBinding(w,y)}function l(w,b){let y=s[w.id];y===void 0&&(g(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",m));let F=b.program;n.updateUBOMapping(w,F);let R=t.render.frame;r[w.id]!==R&&(d(w),r[w.id]=R)}function h(w){let b=u();w.__bindingPointIndex=b;let y=i.createBuffer(),F=w.__size,R=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,F,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let b=s[w.id],y=w.uniforms,F=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let R=0,I=y.length;R<I;R++){let T=Array.isArray(y[R])?y[R]:[y[R]];for(let M=0,x=T.length;M<x;M++){let E=T[M];if(p(E,R,M,F)===!0){let k=E.__offset,O=Array.isArray(E.value)?E.value:[E.value],G=0;for(let Z=0;Z<O.length;Z++){let H=O[Z],j=C(H);typeof H=="number"||typeof H=="boolean"?(E.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,k+G,E.__data)):H.isMatrix3?(E.__data[0]=H.elements[0],E.__data[1]=H.elements[1],E.__data[2]=H.elements[2],E.__data[3]=0,E.__data[4]=H.elements[3],E.__data[5]=H.elements[4],E.__data[6]=H.elements[5],E.__data[7]=0,E.__data[8]=H.elements[6],E.__data[9]=H.elements[7],E.__data[10]=H.elements[8],E.__data[11]=0):(H.toArray(E.__data,G),G+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,b,y,F){let R=w.value,I=b+"_"+y;if(F[I]===void 0)return typeof R=="number"||typeof R=="boolean"?F[I]=R:F[I]=R.clone(),!0;{let T=F[I];if(typeof R=="number"||typeof R=="boolean"){if(T!==R)return F[I]=R,!0}else if(T.equals(R)===!1)return T.copy(R),!0}return!1}function g(w){let b=w.uniforms,y=0,F=16;for(let I=0,T=b.length;I<T;I++){let M=Array.isArray(b[I])?b[I]:[b[I]];for(let x=0,E=M.length;x<E;x++){let k=M[x],O=Array.isArray(k.value)?k.value:[k.value];for(let G=0,Z=O.length;G<Z;G++){let H=O[G],j=C(H),V=y%F,st=V%j.boundary,ot=V+st;y+=st,ot!==0&&F-ot<j.storage&&(y+=F-ot),k.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=j.storage}}}let R=y%F;return R>0&&(y+=F-R),w.__size=y,w.__cache={},this}function C(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){let b=w.target;b.removeEventListener("dispose",m);let y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:c,update:l,dispose:f}}var Xs=class{constructor(t={}){let{canvas:e=xl(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),C=new Int32Array(4),m=null,f=null,w=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ue,this.toneMapping=vn,this.toneMappingExposure=1;let y=this,F=!1,R=0,I=0,T=null,M=-1,x=null,E=new jt,k=new jt,O=null,G=new Vt(0),Z=0,H=e.width,j=e.height,V=1,st=null,ot=null,lt=new jt(0,0,H,j),Rt=new jt(0,0,H,j),Ht=!1,Y=new Wi,nt=!1,yt=!1,rt=new re,Tt=new re,Ut=new P,Pt=new jt,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function et(){return T===null?V:1}let A=n;function Et(v,D){return e.getContext(v,D)}try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Co}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),A===null){let D="webgl2";if(A=Et(D,v),A===null)throw Et(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let $,xt,at,It,gt,S,_,N,X,Q,q,Mt,ht,_t,Gt,tt,vt,Lt,Dt,Ct,Wt,zt,$t,L;function ut(){$=new Iu(A),$.init(),zt=new lf(A,$),xt=new bu(A,$,t,zt),at=new af(A,$),xt.reverseDepthBuffer&&d&&at.buffers.depth.setReversed(!0),It=new Du(A),gt=new qd,S=new cf(A,$,at,gt,xt,zt,It),_=new Eu(y),N=new Ru(y),X=new kl(A),$t=new Mu(A,X),Q=new Lu(A,X,It,$t),q=new Nu(A,Q,X,It),Dt=new Uu(A,xt,S),tt=new Au(gt),Mt=new Xd(y,_,N,$,xt,$t,tt),ht=new pf(y,gt),_t=new Zd,Gt=new tf($),Lt=new yu(y,_,N,at,q,p,c),vt=new sf(y,q,xt),L=new mf(A,It,xt,at),Ct=new Su(A,$,It),Wt=new Pu(A,$,It),It.programs=Mt.programs,y.capabilities=xt,y.extensions=$,y.properties=gt,y.renderLists=_t,y.shadowMap=vt,y.state=at,y.info=It}ut();let W=new Qa(y,A);this.xr=W,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let v=$.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=$.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(v){v!==void 0&&(V=v,this.setSize(H,j,!1))},this.getSize=function(v){return v.set(H,j)},this.setSize=function(v,D,B=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=v,j=D,e.width=Math.floor(v*V),e.height=Math.floor(D*V),B===!0&&(e.style.width=v+"px",e.style.height=D+"px"),this.setViewport(0,0,v,D)},this.getDrawingBufferSize=function(v){return v.set(H*V,j*V).floor()},this.setDrawingBufferSize=function(v,D,B){H=v,j=D,V=B,e.width=Math.floor(v*B),e.height=Math.floor(D*B),this.setViewport(0,0,v,D)},this.getCurrentViewport=function(v){return v.copy(E)},this.getViewport=function(v){return v.copy(lt)},this.setViewport=function(v,D,B,z){v.isVector4?lt.set(v.x,v.y,v.z,v.w):lt.set(v,D,B,z),at.viewport(E.copy(lt).multiplyScalar(V).round())},this.getScissor=function(v){return v.copy(Rt)},this.setScissor=function(v,D,B,z){v.isVector4?Rt.set(v.x,v.y,v.z,v.w):Rt.set(v,D,B,z),at.scissor(k.copy(Rt).multiplyScalar(V).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(v){at.setScissorTest(Ht=v)},this.setOpaqueSort=function(v){st=v},this.setTransparentSort=function(v){ot=v},this.getClearColor=function(v){return v.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor.apply(Lt,arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha.apply(Lt,arguments)},this.clear=function(v=!0,D=!0,B=!0){let z=0;if(v){let U=!1;if(T!==null){let it=T.texture.format;U=it===To||it===wo||it===Eo}if(U){let it=T.texture.type,pt=it===rn||it===On||it===ki||it===pi||it===bo||it===Ao,St=Lt.getClearColor(),bt=Lt.getClearAlpha(),Nt=St.r,Ot=St.g,At=St.b;pt?(g[0]=Nt,g[1]=Ot,g[2]=At,g[3]=bt,A.clearBufferuiv(A.COLOR,0,g)):(C[0]=Nt,C[1]=Ot,C[2]=At,C[3]=bt,A.clearBufferiv(A.COLOR,0,C))}else z|=A.COLOR_BUFFER_BIT}D&&(z|=A.DEPTH_BUFFER_BIT),B&&(z|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),_t.dispose(),Gt.dispose(),gt.dispose(),_.dispose(),N.dispose(),q.dispose(),$t.dispose(),L.dispose(),Mt.dispose(),W.dispose(),W.removeEventListener("sessionstart",Do),W.removeEventListener("sessionend",Uo),bn.stop()};function J(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;let v=It.autoReset,D=vt.enabled,B=vt.autoUpdate,z=vt.needsUpdate,U=vt.type;ut(),It.autoReset=v,vt.enabled=D,vt.autoUpdate=B,vt.needsUpdate=z,vt.type=U}function ft(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Ft(v){let D=v.target;D.removeEventListener("dispose",Ft),ae(D)}function ae(v){pe(v),gt.remove(v)}function pe(v){let D=gt.get(v).programs;D!==void 0&&(D.forEach(function(B){Mt.releaseProgram(B)}),v.isShaderMaterial&&Mt.releaseShaderCache(v))}this.renderBufferDirect=function(v,D,B,z,U,it){D===null&&(D=Xt);let pt=U.isMesh&&U.matrixWorld.determinant()<0,St=Rc(v,D,B,z,U);at.setMaterial(z,pt);let bt=B.index,Nt=1;if(z.wireframe===!0){if(bt=Q.getWireframeAttribute(B),bt===void 0)return;Nt=2}let Ot=B.drawRange,At=B.attributes.position,Yt=Ot.start*Nt,te=(Ot.start+Ot.count)*Nt;it!==null&&(Yt=Math.max(Yt,it.start*Nt),te=Math.min(te,(it.start+it.count)*Nt)),bt!==null?(Yt=Math.max(Yt,0),te=Math.min(te,bt.count)):At!=null&&(Yt=Math.max(Yt,0),te=Math.min(te,At.count));let ee=te-Yt;if(ee<0||ee===1/0)return;$t.setup(U,z,St,B,bt);let Ce,Zt=Ct;if(bt!==null&&(Ce=X.get(bt),Zt=Wt,Zt.setIndex(Ce)),U.isMesh)z.wireframe===!0?(at.setLineWidth(z.wireframeLinewidth*et()),Zt.setMode(A.LINES)):Zt.setMode(A.TRIANGLES);else if(U.isLine){let wt=z.linewidth;wt===void 0&&(wt=1),at.setLineWidth(wt*et()),U.isLineSegments?Zt.setMode(A.LINES):U.isLineLoop?Zt.setMode(A.LINE_LOOP):Zt.setMode(A.LINE_STRIP)}else U.isPoints?Zt.setMode(A.POINTS):U.isSprite&&Zt.setMode(A.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Zt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if($.get("WEBGL_multi_draw"))Zt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let wt=U._multiDrawStarts,qe=U._multiDrawCounts,Jt=U._multiDrawCount,Pe=bt?X.get(bt).bytesPerElement:1,Wn=gt.get(z).currentProgram.getUniforms();for(let be=0;be<Jt;be++)Wn.setValue(A,"_gl_DrawID",be),Zt.render(wt[be]/Pe,qe[be])}else if(U.isInstancedMesh)Zt.renderInstances(Yt,ee,U.count);else if(B.isInstancedBufferGeometry){let wt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,qe=Math.min(B.instanceCount,wt);Zt.renderInstances(Yt,ee,qe)}else Zt.render(Yt,ee)};function Kt(v,D,B){v.transparent===!0&&v.side===tn&&v.forceSinglePass===!1?(v.side=Me,v.needsUpdate=!0,ns(v,D,B),v.side=Cn,v.needsUpdate=!0,ns(v,D,B),v.side=tn):ns(v,D,B)}this.compile=function(v,D,B=null){B===null&&(B=v),f=Gt.get(B),f.init(D),b.push(f),B.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),v!==B&&v.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(f.pushLight(U),U.castShadow&&f.pushShadow(U))}),f.setupLights();let z=new Set;return v.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let it=U.material;if(it)if(Array.isArray(it))for(let pt=0;pt<it.length;pt++){let St=it[pt];Kt(St,B,U),z.add(St)}else Kt(it,B,U),z.add(it)}),b.pop(),f=null,z},this.compileAsync=function(v,D,B=null){let z=this.compile(v,D,B);return new Promise(U=>{function it(){if(z.forEach(function(pt){gt.get(pt).currentProgram.isReady()&&z.delete(pt)}),z.size===0){U(v);return}setTimeout(it,10)}$.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let Le=null;function Xe(v){Le&&Le(v)}function Do(){bn.stop()}function Uo(){bn.start()}let bn=new fc;bn.setAnimationLoop(Xe),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(v){Le=v,W.setAnimationLoop(v),v===null?bn.stop():bn.start()},W.addEventListener("sessionstart",Do),W.addEventListener("sessionend",Uo),this.render=function(v,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(D),D=W.getCamera()),v.isScene===!0&&v.onBeforeRender(y,v,D,T),f=Gt.get(v,b.length),f.init(D),b.push(f),Tt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Y.setFromProjectionMatrix(Tt),yt=this.localClippingEnabled,nt=tt.init(this.clippingPlanes,yt),m=_t.get(v,w.length),m.init(),w.push(m),W.enabled===!0&&W.isPresenting===!0){let it=y.xr.getDepthSensingMesh();it!==null&&fr(it,D,-1/0,y.sortObjects)}fr(v,D,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(st,ot),K=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,K&&Lt.addToRenderList(m,v),this.info.render.frame++,nt===!0&&tt.beginShadows();let B=f.state.shadowsArray;vt.render(B,v,D),nt===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,U=m.transmissive;if(f.setupLights(),D.isArrayCamera){let it=D.cameras;if(U.length>0)for(let pt=0,St=it.length;pt<St;pt++){let bt=it[pt];Fo(z,U,v,bt)}K&&Lt.render(v);for(let pt=0,St=it.length;pt<St;pt++){let bt=it[pt];No(m,v,bt,bt.viewport)}}else U.length>0&&Fo(z,U,v,D),K&&Lt.render(v),No(m,v,D);T!==null&&(S.updateMultisampleRenderTarget(T),S.updateRenderTargetMipmap(T)),v.isScene===!0&&v.onAfterRender(y,v,D),$t.resetDefaultState(),M=-1,x=null,b.pop(),b.length>0?(f=b[b.length-1],nt===!0&&tt.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function fr(v,D,B,z){if(v.visible===!1)return;if(v.layers.test(D.layers)){if(v.isGroup)B=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(D);else if(v.isLight)f.pushLight(v),v.castShadow&&f.pushShadow(v);else if(v.isSprite){if(!v.frustumCulled||Y.intersectsSprite(v)){z&&Pt.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Tt);let pt=q.update(v),St=v.material;St.visible&&m.push(v,pt,St,B,Pt.z,null)}}else if((v.isMesh||v.isLine||v.isPoints)&&(!v.frustumCulled||Y.intersectsObject(v))){let pt=q.update(v),St=v.material;if(z&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Pt.copy(v.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Pt.copy(pt.boundingSphere.center)),Pt.applyMatrix4(v.matrixWorld).applyMatrix4(Tt)),Array.isArray(St)){let bt=pt.groups;for(let Nt=0,Ot=bt.length;Nt<Ot;Nt++){let At=bt[Nt],Yt=St[At.materialIndex];Yt&&Yt.visible&&m.push(v,pt,Yt,B,Pt.z,At)}}else St.visible&&m.push(v,pt,St,B,Pt.z,null)}}let it=v.children;for(let pt=0,St=it.length;pt<St;pt++)fr(it[pt],D,B,z)}function No(v,D,B,z){let U=v.opaque,it=v.transmissive,pt=v.transparent;f.setupLightsView(B),nt===!0&&tt.setGlobalState(y.clippingPlanes,B),z&&at.viewport(E.copy(z)),U.length>0&&es(U,D,B),it.length>0&&es(it,D,B),pt.length>0&&es(pt,D,B),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Fo(v,D,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[z.id]===void 0&&(f.state.transmissionRenderTarget[z.id]=new an(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?ji:rn,minFilter:Fn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace}));let it=f.state.transmissionRenderTarget[z.id],pt=z.viewport||E;it.setSize(pt.z,pt.w);let St=y.getRenderTarget();y.setRenderTarget(it),y.getClearColor(G),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),K&&Lt.render(B);let bt=y.toneMapping;y.toneMapping=vn;let Nt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),f.setupLightsView(z),nt===!0&&tt.setGlobalState(y.clippingPlanes,z),es(v,B,z),S.updateMultisampleRenderTarget(it),S.updateRenderTargetMipmap(it),$.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let At=0,Yt=D.length;At<Yt;At++){let te=D[At],ee=te.object,Ce=te.geometry,Zt=te.material,wt=te.group;if(Zt.side===tn&&ee.layers.test(z.layers)){let qe=Zt.side;Zt.side=Me,Zt.needsUpdate=!0,Oo(ee,B,z,Ce,Zt,wt),Zt.side=qe,Zt.needsUpdate=!0,Ot=!0}}Ot===!0&&(S.updateMultisampleRenderTarget(it),S.updateRenderTargetMipmap(it))}y.setRenderTarget(St),y.setClearColor(G,Z),Nt!==void 0&&(z.viewport=Nt),y.toneMapping=bt}function es(v,D,B){let z=D.isScene===!0?D.overrideMaterial:null;for(let U=0,it=v.length;U<it;U++){let pt=v[U],St=pt.object,bt=pt.geometry,Nt=z===null?pt.material:z,Ot=pt.group;St.layers.test(B.layers)&&Oo(St,D,B,bt,Nt,Ot)}}function Oo(v,D,B,z,U,it){v.onBeforeRender(y,D,B,z,U,it),v.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),U.onBeforeRender(y,D,B,z,v,it),U.transparent===!0&&U.side===tn&&U.forceSinglePass===!1?(U.side=Me,U.needsUpdate=!0,y.renderBufferDirect(B,D,z,U,v,it),U.side=Cn,U.needsUpdate=!0,y.renderBufferDirect(B,D,z,U,v,it),U.side=tn):y.renderBufferDirect(B,D,z,U,v,it),v.onAfterRender(y,D,B,z,U,it)}function ns(v,D,B){D.isScene!==!0&&(D=Xt);let z=gt.get(v),U=f.state.lights,it=f.state.shadowsArray,pt=U.state.version,St=Mt.getParameters(v,U.state,it,D,B),bt=Mt.getProgramCacheKey(St),Nt=z.programs;z.environment=v.isMeshStandardMaterial?D.environment:null,z.fog=D.fog,z.envMap=(v.isMeshStandardMaterial?N:_).get(v.envMap||z.environment),z.envMapRotation=z.environment!==null&&v.envMap===null?D.environmentRotation:v.envMapRotation,Nt===void 0&&(v.addEventListener("dispose",Ft),Nt=new Map,z.programs=Nt);let Ot=Nt.get(bt);if(Ot!==void 0){if(z.currentProgram===Ot&&z.lightsStateVersion===pt)return zo(v,St),Ot}else St.uniforms=Mt.getUniforms(v),v.onBeforeCompile(St,y),Ot=Mt.acquireProgram(St,bt),Nt.set(bt,Ot),z.uniforms=St.uniforms;let At=z.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(At.clippingPlanes=tt.uniform),zo(v,St),z.needsLights=Lc(v),z.lightsStateVersion=pt,z.needsLights&&(At.ambientLightColor.value=U.state.ambient,At.lightProbe.value=U.state.probe,At.directionalLights.value=U.state.directional,At.directionalLightShadows.value=U.state.directionalShadow,At.spotLights.value=U.state.spot,At.spotLightShadows.value=U.state.spotShadow,At.rectAreaLights.value=U.state.rectArea,At.ltc_1.value=U.state.rectAreaLTC1,At.ltc_2.value=U.state.rectAreaLTC2,At.pointLights.value=U.state.point,At.pointLightShadows.value=U.state.pointShadow,At.hemisphereLights.value=U.state.hemi,At.directionalShadowMap.value=U.state.directionalShadowMap,At.directionalShadowMatrix.value=U.state.directionalShadowMatrix,At.spotShadowMap.value=U.state.spotShadowMap,At.spotLightMatrix.value=U.state.spotLightMatrix,At.spotLightMap.value=U.state.spotLightMap,At.pointShadowMap.value=U.state.pointShadowMap,At.pointShadowMatrix.value=U.state.pointShadowMatrix),z.currentProgram=Ot,z.uniformsList=null,Ot}function Bo(v){if(v.uniformsList===null){let D=v.currentProgram.getUniforms();v.uniformsList=hi.seqWithValue(D.seq,v.uniforms)}return v.uniformsList}function zo(v,D){let B=gt.get(v);B.outputColorSpace=D.outputColorSpace,B.batching=D.batching,B.batchingColor=D.batchingColor,B.instancing=D.instancing,B.instancingColor=D.instancingColor,B.instancingMorph=D.instancingMorph,B.skinning=D.skinning,B.morphTargets=D.morphTargets,B.morphNormals=D.morphNormals,B.morphColors=D.morphColors,B.morphTargetsCount=D.morphTargetsCount,B.numClippingPlanes=D.numClippingPlanes,B.numIntersection=D.numClipIntersection,B.vertexAlphas=D.vertexAlphas,B.vertexTangents=D.vertexTangents,B.toneMapping=D.toneMapping}function Rc(v,D,B,z,U){D.isScene!==!0&&(D=Xt),S.resetTextureUnits();let it=D.fog,pt=z.isMeshStandardMaterial?D.environment:null,St=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:yi,bt=(z.isMeshStandardMaterial?N:_).get(z.envMap||pt),Nt=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ot=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),At=!!B.morphAttributes.position,Yt=!!B.morphAttributes.normal,te=!!B.morphAttributes.color,ee=vn;z.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ee=y.toneMapping);let Ce=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Zt=Ce!==void 0?Ce.length:0,wt=gt.get(z),qe=f.state.lights;if(nt===!0&&(yt===!0||v!==x)){let we=v===x&&z.id===M;tt.setState(z,v,we)}let Jt=!1;z.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==qe.state.version||wt.outputColorSpace!==St||U.isBatchedMesh&&wt.batching===!1||!U.isBatchedMesh&&wt.batching===!0||U.isBatchedMesh&&wt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&wt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&wt.instancing===!1||!U.isInstancedMesh&&wt.instancing===!0||U.isSkinnedMesh&&wt.skinning===!1||!U.isSkinnedMesh&&wt.skinning===!0||U.isInstancedMesh&&wt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&wt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&wt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&wt.instancingMorph===!1&&U.morphTexture!==null||wt.envMap!==bt||z.fog===!0&&wt.fog!==it||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==tt.numPlanes||wt.numIntersection!==tt.numIntersection)||wt.vertexAlphas!==Nt||wt.vertexTangents!==Ot||wt.morphTargets!==At||wt.morphNormals!==Yt||wt.morphColors!==te||wt.toneMapping!==ee||wt.morphTargetsCount!==Zt)&&(Jt=!0):(Jt=!0,wt.__version=z.version);let Pe=wt.currentProgram;Jt===!0&&(Pe=ns(z,D,U));let Wn=!1,be=!1,Ai=!1,ne=Pe.getUniforms(),ke=wt.uniforms;if(at.useProgram(Pe.program)&&(Wn=!0,be=!0,Ai=!0),z.id!==M&&(M=z.id,be=!0),Wn||x!==v){at.buffers.depth.getReversed()?(rt.copy(v.projectionMatrix),Cl(rt),yl(rt),ne.setValue(A,"projectionMatrix",rt)):ne.setValue(A,"projectionMatrix",v.projectionMatrix),ne.setValue(A,"viewMatrix",v.matrixWorldInverse);let cn=ne.map.cameraPosition;cn!==void 0&&cn.setValue(A,Ut.setFromMatrixPosition(v.matrixWorld)),xt.logarithmicDepthBuffer&&ne.setValue(A,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ne.setValue(A,"isOrthographic",v.isOrthographicCamera===!0),x!==v&&(x=v,be=!0,Ai=!0)}if(U.isSkinnedMesh){ne.setOptional(A,U,"bindMatrix"),ne.setOptional(A,U,"bindMatrixInverse");let we=U.skeleton;we&&(we.boneTexture===null&&we.computeBoneTexture(),ne.setValue(A,"boneTexture",we.boneTexture,S))}U.isBatchedMesh&&(ne.setOptional(A,U,"batchingTexture"),ne.setValue(A,"batchingTexture",U._matricesTexture,S),ne.setOptional(A,U,"batchingIdTexture"),ne.setValue(A,"batchingIdTexture",U._indirectTexture,S),ne.setOptional(A,U,"batchingColorTexture"),U._colorsTexture!==null&&ne.setValue(A,"batchingColorTexture",U._colorsTexture,S));let Ei=B.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&Dt.update(U,B,Pe),(be||wt.receiveShadow!==U.receiveShadow)&&(wt.receiveShadow=U.receiveShadow,ne.setValue(A,"receiveShadow",U.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(ke.envMap.value=bt,ke.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&D.environment!==null&&(ke.envMapIntensity.value=D.environmentIntensity),be&&(ne.setValue(A,"toneMappingExposure",y.toneMappingExposure),wt.needsLights&&Ic(ke,Ai),it&&z.fog===!0&&ht.refreshFogUniforms(ke,it),ht.refreshMaterialUniforms(ke,z,V,j,f.state.transmissionRenderTarget[v.id]),hi.upload(A,Bo(wt),ke,S)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(hi.upload(A,Bo(wt),ke,S),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ne.setValue(A,"center",U.center),ne.setValue(A,"modelViewMatrix",U.modelViewMatrix),ne.setValue(A,"normalMatrix",U.normalMatrix),ne.setValue(A,"modelMatrix",U.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let we=z.uniformsGroups;for(let cn=0,ln=we.length;cn<ln;cn++){let ko=we[cn];L.update(ko,Pe),L.bind(ko,Pe)}}return Pe}function Ic(v,D){v.ambientLightColor.needsUpdate=D,v.lightProbe.needsUpdate=D,v.directionalLights.needsUpdate=D,v.directionalLightShadows.needsUpdate=D,v.pointLights.needsUpdate=D,v.pointLightShadows.needsUpdate=D,v.spotLights.needsUpdate=D,v.spotLightShadows.needsUpdate=D,v.rectAreaLights.needsUpdate=D,v.hemisphereLights.needsUpdate=D}function Lc(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(v,D,B){gt.get(v.texture).__webglTexture=D,gt.get(v.depthTexture).__webglTexture=B;let z=gt.get(v);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=B===void 0,z.__autoAllocateDepthBuffer||$.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(v,D){let B=gt.get(v);B.__webglFramebuffer=D,B.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(v,D=0,B=0){T=v,R=D,I=B;let z=!0,U=null,it=!1,pt=!1;if(v){let bt=gt.get(v);if(bt.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(A.FRAMEBUFFER,null),z=!1;else if(bt.__webglFramebuffer===void 0)S.setupRenderTarget(v);else if(bt.__hasExternalTextures)S.rebindTextures(v,gt.get(v.texture).__webglTexture,gt.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let At=v.depthTexture;if(bt.__boundDepthTexture!==At){if(At!==null&&gt.has(At)&&(v.width!==At.image.width||v.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(v)}}let Nt=v.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(pt=!0);let Ot=gt.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Ot[D])?U=Ot[D][B]:U=Ot[D],it=!0):v.samples>0&&S.useMultisampledRTT(v)===!1?U=gt.get(v).__webglMultisampledFramebuffer:Array.isArray(Ot)?U=Ot[B]:U=Ot,E.copy(v.viewport),k.copy(v.scissor),O=v.scissorTest}else E.copy(lt).multiplyScalar(V).floor(),k.copy(Rt).multiplyScalar(V).floor(),O=Ht;if(at.bindFramebuffer(A.FRAMEBUFFER,U)&&z&&at.drawBuffers(v,U),at.viewport(E),at.scissor(k),at.setScissorTest(O),it){let bt=gt.get(v.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+D,bt.__webglTexture,B)}else if(pt){let bt=gt.get(v.texture),Nt=D||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,bt.__webglTexture,B||0,Nt)}M=-1},this.readRenderTargetPixels=function(v,D,B,z,U,it,pt){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=gt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&pt!==void 0&&(St=St[pt]),St){at.bindFramebuffer(A.FRAMEBUFFER,St);try{let bt=v.texture,Nt=bt.format,Ot=bt.type;if(!xt.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=v.width-z&&B>=0&&B<=v.height-U&&A.readPixels(D,B,z,U,zt.convert(Nt),zt.convert(Ot),it)}finally{let bt=T!==null?gt.get(T).__webglFramebuffer:null;at.bindFramebuffer(A.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(v,D,B,z,U,it,pt){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=gt.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&pt!==void 0&&(St=St[pt]),St){let bt=v.texture,Nt=bt.format,Ot=bt.type;if(!xt.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=v.width-z&&B>=0&&B<=v.height-U){at.bindFramebuffer(A.FRAMEBUFFER,St);let At=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,At),A.bufferData(A.PIXEL_PACK_BUFFER,it.byteLength,A.STREAM_READ),A.readPixels(D,B,z,U,zt.convert(Nt),zt.convert(Ot),0);let Yt=T!==null?gt.get(T).__webglFramebuffer:null;at.bindFramebuffer(A.FRAMEBUFFER,Yt);let te=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await vl(A,te,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,At),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,it),A.deleteBuffer(At),A.deleteSync(te),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(v,D=null,B=0){v.isTexture!==!0&&(Di("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,v=arguments[1]);let z=Math.pow(2,-B),U=Math.floor(v.image.width*z),it=Math.floor(v.image.height*z),pt=D!==null?D.x:0,St=D!==null?D.y:0;S.setTexture2D(v,0),A.copyTexSubImage2D(A.TEXTURE_2D,B,0,0,pt,St,U,it),at.unbindTexture()},this.copyTextureToTexture=function(v,D,B=null,z=null,U=0){v.isTexture!==!0&&(Di("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,v=arguments[1],D=arguments[2],U=arguments[3]||0,B=null);let it,pt,St,bt,Nt,Ot,At,Yt,te,ee=v.isCompressedTexture?v.mipmaps[U]:v.image;B!==null?(it=B.max.x-B.min.x,pt=B.max.y-B.min.y,St=B.isBox3?B.max.z-B.min.z:1,bt=B.min.x,Nt=B.min.y,Ot=B.isBox3?B.min.z:0):(it=ee.width,pt=ee.height,St=ee.depth||1,bt=0,Nt=0,Ot=0),z!==null?(At=z.x,Yt=z.y,te=z.z):(At=0,Yt=0,te=0);let Ce=zt.convert(D.format),Zt=zt.convert(D.type),wt;D.isData3DTexture?(S.setTexture3D(D,0),wt=A.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(S.setTexture2DArray(D,0),wt=A.TEXTURE_2D_ARRAY):(S.setTexture2D(D,0),wt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,D.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,D.unpackAlignment);let qe=A.getParameter(A.UNPACK_ROW_LENGTH),Jt=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Pe=A.getParameter(A.UNPACK_SKIP_PIXELS),Wn=A.getParameter(A.UNPACK_SKIP_ROWS),be=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,ee.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ee.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,bt),A.pixelStorei(A.UNPACK_SKIP_ROWS,Nt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ot);let Ai=v.isDataArrayTexture||v.isData3DTexture,ne=D.isDataArrayTexture||D.isData3DTexture;if(v.isRenderTargetTexture||v.isDepthTexture){let ke=gt.get(v),Ei=gt.get(D),we=gt.get(ke.__renderTarget),cn=gt.get(Ei.__renderTarget);at.bindFramebuffer(A.READ_FRAMEBUFFER,we.__webglFramebuffer),at.bindFramebuffer(A.DRAW_FRAMEBUFFER,cn.__webglFramebuffer);for(let ln=0;ln<St;ln++)Ai&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,gt.get(v).__webglTexture,U,Ot+ln),v.isDepthTexture?(ne&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,gt.get(D).__webglTexture,U,te+ln),A.blitFramebuffer(bt,Nt,it,pt,At,Yt,it,pt,A.DEPTH_BUFFER_BIT,A.NEAREST)):ne?A.copyTexSubImage3D(wt,U,At,Yt,te+ln,bt,Nt,it,pt):A.copyTexSubImage2D(wt,U,At,Yt,te+ln,bt,Nt,it,pt);at.bindFramebuffer(A.READ_FRAMEBUFFER,null),at.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else ne?v.isDataTexture||v.isData3DTexture?A.texSubImage3D(wt,U,At,Yt,te,it,pt,St,Ce,Zt,ee.data):D.isCompressedArrayTexture?A.compressedTexSubImage3D(wt,U,At,Yt,te,it,pt,St,Ce,ee.data):A.texSubImage3D(wt,U,At,Yt,te,it,pt,St,Ce,Zt,ee):v.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,U,At,Yt,it,pt,Ce,Zt,ee.data):v.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,U,At,Yt,ee.width,ee.height,Ce,ee.data):A.texSubImage2D(A.TEXTURE_2D,U,At,Yt,it,pt,Ce,Zt,ee);A.pixelStorei(A.UNPACK_ROW_LENGTH,qe),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Jt),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Pe),A.pixelStorei(A.UNPACK_SKIP_ROWS,Wn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,be),U===0&&D.generateMipmaps&&A.generateMipmap(wt),at.unbindTexture()},this.copyTextureToTexture3D=function(v,D,B=null,z=null,U=0){return v.isTexture!==!0&&(Di("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,z=arguments[1]||null,v=arguments[2],D=arguments[3],U=arguments[4]||0),Di('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(v,D,B,z,U)},this.initRenderTarget=function(v){gt.get(v).__webglFramebuffer===void 0&&S.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?S.setTextureCube(v,0):v.isData3DTexture?S.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?S.setTexture2DArray(v,0):S.setTexture2D(v,0),at.unbindTexture()},this.resetState=function(){R=0,I=0,T=null,at.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}};var qs=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ys=class extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ge,this.environmentIntensity=1,this.environmentRotation=new Ge,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var xi=class extends Se{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ie=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new dt:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new P,s=[],r=[],a=[],o=new P,c=new re;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(_e(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(_e(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Xi=class extends Ie{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ja=class extends Xi{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Io(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var bs=new P,Wr=new Io,Xr=new Io,qr=new Io,$a=class extends Ie{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new P){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(bs.subVectors(s[0],s[1]).add(s[0]),l=bs);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(bs.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=bs),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),p),C=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);C<1e-4&&(C=1),g<1e-4&&(g=C),m<1e-4&&(m=C),Wr.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,C,m),Xr.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,C,m),qr.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,C,m)}else this.curveType==="catmullrom"&&(Wr.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Xr.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),qr.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Wr.calc(c),Xr.calc(c),qr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function V1(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function gf(i,t){let e=1-i;return e*e*t}function _f(i,t){return 2*(1-i)*i*t}function xf(i,t){return i*i*t}function Fi(i,t,e,n){return gf(i,t)+_f(i,e)+xf(i,n)}function vf(i,t){let e=1-i;return e*e*e*t}function Cf(i,t){let e=1-i;return 3*e*e*i*t}function yf(i,t){return 3*(1-i)*i*i*t}function Mf(i,t){return i*i*i*t}function Oi(i,t,e,n,s){return vf(i,t)+Cf(i,e)+yf(i,n)+Mf(i,s)}var Zs=class extends Ie{constructor(t=new dt,e=new dt,n=new dt,s=new dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Oi(t,s.x,r.x,a.x,o.x),Oi(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},to=class extends Ie{constructor(t=new P,e=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Oi(t,s.x,r.x,a.x,o.x),Oi(t,s.y,r.y,a.y,o.y),Oi(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Js=class extends Ie{constructor(t=new dt,e=new dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends Ie{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ks=class extends Ie{constructor(t=new dt,e=new dt,n=new dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Fi(t,s.x,r.x,a.x),Fi(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends Ie{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Fi(t,s.x,r.x,a.x),Fi(t,s.y,r.y,a.y),Fi(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qs=class extends Ie{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(V1(o,c.x,l.x,h.x,u.x),V1(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new dt().fromArray(s))}return this}},io=Object.freeze({__proto__:null,ArcCurve:ja,CatmullRomCurve3:$a,CubicBezierCurve:Zs,CubicBezierCurve3:to,EllipseCurve:Xi,LineCurve:Js,LineCurve3:eo,QuadraticBezierCurve:Ks,QuadraticBezierCurve3:no,SplineCurve:Qs}),so=class extends Ie{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new io[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new io[s.type]().fromJSON(s))}return this}},vi=class extends so{constructor(t){super(),this.type="Path",this.currentPoint=new dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Js(this.currentPoint.clone(),new dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ks(this.currentPoint.clone(),new dt(t,e),new dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Zs(this.currentPoint.clone(),new dt(t,e),new dt(n,s),new dt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Qs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Xi(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var qi=class extends vi{constructor(t){super(t),this.uuid=Mi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new vi().fromJSON(s))}return this}},Sf={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=xc(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,d,p;if(n&&(r=Tf(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return Yi(r,a,e,o,c,p,0),a}};function xc(i,t,e,n,s){let r,a;if(s===zf(i,t,e,n)>0)for(r=t;r<e;r+=n)a=H1(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=H1(r,i[r],i[r+1],a);return a&&cr(a,a.next)&&(Ji(a),a=a.next),a}function kn(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(cr(e,e.next)||se(e.prev,e,e.next)===0)){if(Ji(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Yi(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Df(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Af(i,n,s,r):bf(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Ji(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Ef(kn(i),t,e),Yi(i,t,e,n,s,r,2)):a===2&&wf(i,t,e,n,s,r):Yi(kn(i),t,e,n,s,r,1);break}}}function bf(i){let t=i.prev,e=i,n=i.next;if(se(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=s>r?s>a?s:a:r>a?r:a,p=o>c?o>l?o:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&ai(s,o,r,c,a,l,g.x,g.y)&&se(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Af(i,t,e,n){let s=i.prev,r=i,a=i.next;if(se(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,p=o<c?o<l?o:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,C=o>c?o>l?o:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,f=ro(p,g,t,e,n),w=ro(C,m,t,e,n),b=i.prevZ,y=i.nextZ;for(;b&&b.z>=f&&y&&y.z<=w;){if(b.x>=p&&b.x<=C&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&ai(o,h,c,u,l,d,b.x,b.y)&&se(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=p&&y.x<=C&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&ai(o,h,c,u,l,d,y.x,y.y)&&se(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=f;){if(b.x>=p&&b.x<=C&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&ai(o,h,c,u,l,d,b.x,b.y)&&se(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=w;){if(y.x>=p&&y.x<=C&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&ai(o,h,c,u,l,d,y.x,y.y)&&se(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ef(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!cr(s,r)&&vc(s,n,n.next,r)&&Zi(s,r)&&Zi(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Ji(n),Ji(n.next),n=i=r),n=n.next}while(n!==i);return kn(n)}function wf(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ff(a,o)){let c=Cc(a,o);a=kn(a,a.next),c=kn(c,c.next),Yi(a,t,e,n,s,r,0),Yi(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Tf(i,t,e,n){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=xc(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Nf(l));for(s.sort(Rf),r=0;r<s.length;r++)e=If(s[r],e);return e}function Rf(i,t){return i.x-t.x}function If(i,t){let e=Lf(i,t);if(!e)return t;let n=Cc(e,i);return kn(n,n.next),kn(e,e.next)}function Lf(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&ai(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),Zi(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Pf(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function Pf(i,t){return se(i.prev,i,t.prev)<0&&se(t.next,i,i.next)<0}function Df(i,t,e,n){let s=i;do s.z===0&&(s.z=ro(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Uf(s)}function Uf(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function ro(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Nf(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ai(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ff(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Of(i,t)&&(Zi(i,t)&&Zi(t,i)&&Bf(i,t)&&(se(i.prev,i,t.prev)||se(i,t.prev,t))||cr(i,t)&&se(i.prev,i,i.next)>0&&se(t.prev,t,t.next)>0)}function se(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function cr(i,t){return i.x===t.x&&i.y===t.y}function vc(i,t,e,n){let s=Es(se(i,t,e)),r=Es(se(i,t,n)),a=Es(se(e,n,i)),o=Es(se(e,n,t));return!!(s!==r&&a!==o||s===0&&As(i,e,t)||r===0&&As(i,n,t)||a===0&&As(e,i,n)||o===0&&As(e,t,n))}function As(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Es(i){return i>0?1:i<0?-1:0}function Of(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&vc(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Zi(i,t){return se(i.prev,i,i.next)<0?se(i,t,i.next)>=0&&se(i,i.prev,t)>=0:se(i,t,i.prev)<0||se(i,i.next,t)<0}function Bf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Cc(i,t){let e=new ao(i.i,i.x,i.y),n=new ao(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function H1(i,t,e,n){let s=new ao(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ji(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ao(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function zf(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Bi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];G1(t),W1(n,t);let a=t.length;e.forEach(G1);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,W1(n,e[c]);let o=Sf.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function G1(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function W1(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var js=class i extends Sn{constructor(t=new qi([new dt(.5,.5),new dt(-.5,.5),new dt(-.5,-.5),new dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Be(s,3)),this.setAttribute("uv",new Be(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,C=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:kf,b,y=!1,F,R,I,T;f&&(b=f.getSpacedPoints(h),y=!0,d=!1,F=f.computeFrenetFrames(h,!1),R=new P,I=new P,T=new P),d||(m=0,p=0,g=0,C=0);let M=o.extractPoints(l),x=M.shape,E=M.holes;if(!Bi.isClockWise(x)){x=x.reverse();for(let K=0,et=E.length;K<et;K++){let A=E[K];Bi.isClockWise(A)&&(E[K]=A.reverse())}}let O=Bi.triangulateShape(x,E),G=x;for(let K=0,et=E.length;K<et;K++){let A=E[K];x=x.concat(A)}function Z(K,et,A){return et||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(et,A)}let H=x.length,j=O.length;function V(K,et,A){let Et,$,xt,at=K.x-et.x,It=K.y-et.y,gt=A.x-K.x,S=A.y-K.y,_=at*at+It*It,N=at*S-It*gt;if(Math.abs(N)>Number.EPSILON){let X=Math.sqrt(_),Q=Math.sqrt(gt*gt+S*S),q=et.x-It/X,Mt=et.y+at/X,ht=A.x-S/Q,_t=A.y+gt/Q,Gt=((ht-q)*S-(_t-Mt)*gt)/(at*S-It*gt);Et=q+at*Gt-K.x,$=Mt+It*Gt-K.y;let tt=Et*Et+$*$;if(tt<=2)return new dt(Et,$);xt=Math.sqrt(tt/2)}else{let X=!1;at>Number.EPSILON?gt>Number.EPSILON&&(X=!0):at<-Number.EPSILON?gt<-Number.EPSILON&&(X=!0):Math.sign(It)===Math.sign(S)&&(X=!0),X?(Et=-It,$=at,xt=Math.sqrt(_)):(Et=at,$=It,xt=Math.sqrt(_/2))}return new dt(Et/xt,$/xt)}let st=[];for(let K=0,et=G.length,A=et-1,Et=K+1;K<et;K++,A++,Et++)A===et&&(A=0),Et===et&&(Et=0),st[K]=V(G[K],G[A],G[Et]);let ot=[],lt,Rt=st.concat();for(let K=0,et=E.length;K<et;K++){let A=E[K];lt=[];for(let Et=0,$=A.length,xt=$-1,at=Et+1;Et<$;Et++,xt++,at++)xt===$&&(xt=0),at===$&&(at=0),lt[Et]=V(A[Et],A[xt],A[at]);ot.push(lt),Rt=Rt.concat(lt)}for(let K=0;K<m;K++){let et=K/m,A=p*Math.cos(et*Math.PI/2),Et=g*Math.sin(et*Math.PI/2)+C;for(let $=0,xt=G.length;$<xt;$++){let at=Z(G[$],st[$],Et);rt(at.x,at.y,-A)}for(let $=0,xt=E.length;$<xt;$++){let at=E[$];lt=ot[$];for(let It=0,gt=at.length;It<gt;It++){let S=Z(at[It],lt[It],Et);rt(S.x,S.y,-A)}}}let Ht=g+C;for(let K=0;K<H;K++){let et=d?Z(x[K],Rt[K],Ht):x[K];y?(I.copy(F.normals[0]).multiplyScalar(et.x),R.copy(F.binormals[0]).multiplyScalar(et.y),T.copy(b[0]).add(I).add(R),rt(T.x,T.y,T.z)):rt(et.x,et.y,0)}for(let K=1;K<=h;K++)for(let et=0;et<H;et++){let A=d?Z(x[et],Rt[et],Ht):x[et];y?(I.copy(F.normals[K]).multiplyScalar(A.x),R.copy(F.binormals[K]).multiplyScalar(A.y),T.copy(b[K]).add(I).add(R),rt(T.x,T.y,T.z)):rt(A.x,A.y,u/h*K)}for(let K=m-1;K>=0;K--){let et=K/m,A=p*Math.cos(et*Math.PI/2),Et=g*Math.sin(et*Math.PI/2)+C;for(let $=0,xt=G.length;$<xt;$++){let at=Z(G[$],st[$],Et);rt(at.x,at.y,u+A)}for(let $=0,xt=E.length;$<xt;$++){let at=E[$];lt=ot[$];for(let It=0,gt=at.length;It<gt;It++){let S=Z(at[It],lt[It],Et);y?rt(S.x,S.y+b[h-1].y,b[h-1].x+A):rt(S.x,S.y,u+A)}}}Y(),nt();function Y(){let K=s.length/3;if(d){let et=0,A=H*et;for(let Et=0;Et<j;Et++){let $=O[Et];Tt($[2]+A,$[1]+A,$[0]+A)}et=h+m*2,A=H*et;for(let Et=0;Et<j;Et++){let $=O[Et];Tt($[0]+A,$[1]+A,$[2]+A)}}else{for(let et=0;et<j;et++){let A=O[et];Tt(A[2],A[1],A[0])}for(let et=0;et<j;et++){let A=O[et];Tt(A[0]+H*h,A[1]+H*h,A[2]+H*h)}}n.addGroup(K,s.length/3-K,0)}function nt(){let K=s.length/3,et=0;yt(G,et),et+=G.length;for(let A=0,Et=E.length;A<Et;A++){let $=E[A];yt($,et),et+=$.length}n.addGroup(K,s.length/3-K,1)}function yt(K,et){let A=K.length;for(;--A>=0;){let Et=A,$=A-1;$<0&&($=K.length-1);for(let xt=0,at=h+m*2;xt<at;xt++){let It=H*xt,gt=H*(xt+1),S=et+Et+It,_=et+$+It,N=et+$+gt,X=et+Et+gt;Ut(S,_,N,X)}}}function rt(K,et,A){c.push(K),c.push(et),c.push(A)}function Tt(K,et,A){Pt(K),Pt(et),Pt(A);let Et=s.length/3,$=w.generateTopUV(n,s,Et-3,Et-2,Et-1);Xt($[0]),Xt($[1]),Xt($[2])}function Ut(K,et,A,Et){Pt(K),Pt(et),Pt(Et),Pt(et),Pt(A),Pt(Et);let $=s.length/3,xt=w.generateSideWallUV(n,s,$-6,$-3,$-2,$-1);Xt(xt[0]),Xt(xt[1]),Xt(xt[3]),Xt(xt[1]),Xt(xt[2]),Xt(xt[3])}function Pt(K){s.push(c[K*3+0]),s.push(c[K*3+1]),s.push(c[K*3+2])}function Xt(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Vf(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new io[s.type]().fromJSON(s)),new i(n,t.options)}},kf={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new dt(r,a),new dt(o,c),new dt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],C=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new dt(a,1-c),new dt(l,1-u),new dt(d,1-g),new dt(C,1-f)]:[new dt(o,1-c),new dt(h,1-u),new dt(p,1-g),new dt(m,1-f)]}};function Vf(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Vn=class extends zn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cc,this.normalScale=new dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ws(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Hf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ci=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oo=class extends Ci{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xo,endingEnd:Xo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case qo:r=t,o=2*e-n;break;case Yo:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case qo:a=t,c=2*n-e;break;case Yo:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),C=g*g,m=C*g,f=-d*m+2*d*C-d*g,w=(1+d)*m+(-1.5-2*d)*C+(-.5+d)*g+1,b=(-1-p)*m+(1.5+p)*C+.5*g,y=p*m-p*C;for(let F=0;F!==o;++F)r[F]=f*a[h+F]+w*a[l+F]+b*a[c+F]+y*a[u+F];return r}},co=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},lo=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ze=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ws(e,this.TimeBufferType),this.values=ws(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ws(t.times,Array),values:ws(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ds:e=this.InterpolantFactoryMethodDiscrete;break;case Da:e=this.InterpolantFactoryMethodLinear;break;case mr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ds;case this.InterpolantFactoryMethodLinear:return Da;case this.InterpolantFactoryMethodSmooth:return mr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Hf(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===mr,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let C=e[u+g];if(C!==e[d+g]||C!==e[p+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ze.prototype.TimeBufferType=Float32Array;ze.prototype.ValueBufferType=Float32Array;ze.prototype.DefaultInterpolation=Da;var Hn=class extends ze{constructor(t,e,n){super(t,e,n)}};Hn.prototype.ValueTypeName="bool";Hn.prototype.ValueBufferType=Array;Hn.prototype.DefaultInterpolation=Ds;Hn.prototype.InterpolantFactoryMethodLinear=void 0;Hn.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends ze{};ho.prototype.ValueTypeName="color";var uo=class extends ze{};uo.prototype.ValueTypeName="number";var fo=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Mn.slerpFlat(r,0,a,l-o,a,l,c);return r}},$s=class extends ze{InterpolantFactoryMethodLinear(t){return new fo(this.times,this.values,this.getValueSize(),t)}};$s.prototype.ValueTypeName="quaternion";$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends ze{constructor(t,e,n){super(t,e,n)}};Gn.prototype.ValueTypeName="string";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=Ds;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends ze{};po.prototype.ValueTypeName="vector";var X1={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},mo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],g=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Gf=new mo,Ki=class{constructor(t){this.manager=t!==void 0?t:Gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var go=class extends Ki{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=X1.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=Vi("img");function c(){h(),X1.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}};var tr=class extends Ki{constructor(t){super(t)}load(t,e,n,s){let r=new Se,a=new go(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Qi=class extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},er=class extends Qi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Yr=new re,q1=new P,Y1=new P,nr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new dt(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new dt(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;q1.setFromMatrixPosition(t.matrixWorld),e.position.copy(q1),Y1.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Y1),e.updateMatrixWorld(),Yr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Yr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},_o=class extends nr{constructor(){super(new de(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Ns*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},ir=class extends Qi{constructor(t,e,n=0,s=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new _o}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Z1=new re,Pi=new P,Zr=new P,xo=class extends nr{constructor(){super(new de(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new dt(4,2),this._viewportCount=6,this._viewports=[new jt(2,1,1,1),new jt(0,1,1,1),new jt(3,1,1,1),new jt(1,1,1,1),new jt(3,0,1,1),new jt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Pi.setFromMatrixPosition(t.matrixWorld),n.position.copy(Pi),Zr.copy(n.position),Zr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Zr),n.updateMatrixWorld(),s.makeTranslation(-Pi.x,-Pi.y,-Pi.z),Z1.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Z1)}},sr=class extends Qi{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new xo}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}};var Lo="\\[\\]\\.:\\/",Wf=new RegExp("["+Lo+"]","g"),Po="[^"+Lo+"]",Xf="[^"+Lo.replace("\\.","")+"]",qf=/((?:WC+[\/:])*)/.source.replace("WC",Po),Yf=/(WCOD+)?/.source.replace("WCOD",Xf),Zf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Po),Jf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Po),Kf=new RegExp("^"+qf+Yf+Zf+Jf+"$"),Qf=["material","materials","bones","map"],vo=class{constructor(t,e,n){let s=n||ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Wf,"")}static parseTrackName(t){let e=Kf.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ie.Composite=vo;ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ie.prototype.GetterByBindingType=[ie.prototype._getValue_direct,ie.prototype._getValue_array,ie.prototype._getValue_arrayElement,ie.prototype._getValue_toArray];ie.prototype.SetterByBindingTypeAndVersioning=[[ie.prototype._setValue_direct,ie.prototype._setValue_direct_setNeedsUpdate,ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_array,ie.prototype._setValue_array_setNeedsUpdate,ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_arrayElement,ie.prototype._setValue_arrayElement_setNeedsUpdate,ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_fromArray,ie.prototype._setValue_fromArray_setNeedsUpdate,ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Co}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Co);var lr=(i,t=document)=>t.querySelector(i),hr=(i,t=document)=>[...t.querySelectorAll(i)],ur=matchMedia("(prefers-reduced-motion:reduce)").matches,Mc=(i,t=1600)=>`https://lh3.googleusercontent.com/gps-cs-s/${i}=w${t}`,bi=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),dr=(i,t,e)=>(e=bi((e-i)/(t-i)),e*e*(3-2*e)),yc=["Domingo","Segunda","Ter\xE7a","Quarta","Quinta","Sexta","S\xE1bado"],$i=i=>String(Math.floor(i)).padStart(2,"0")+":"+String(Math.round(i%1*60)).padStart(2,"0");function Sc(i,t){let e=Object.fromEntries(new Intl.DateTimeFormat("en-GB",{timeZone:t,weekday:"short",hour:"2-digit",minute:"2-digit",hour12:!1}).formatToParts(new Date).map(l=>[l.type,l.value])),n=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(e.weekday),s=+e.hour%24+e.minute/60,r=lr("#hor");if(r)for(let l=1;l<8;l++){let h=l%7,u=r.insertRow();h==n&&(u.className="hoje"),u.insertCell().textContent=yc[h],u.insertCell().innerHTML=i[h].length?i[h].map(d=>`<span style="white-space:nowrap">${$i(d[0])} \xE0s ${$i(d[1])}</span>`).join("<br>"):"Fechado"}let a="",o=i[n].find(l=>s>=l[0]&&s<l[1]);if(o)a=`Aberto agora, at\xE9 \xE0s ${$i(o[1])}`;else{let l=i[n].find(h=>h[0]>s);if(l)a=`Abre hoje \xE0s ${$i(l[0])}`;else for(let h=1;h<8;h++){let u=(n+h)%7;if(i[u].length){a=`Abre ${h==1?"amanh\xE3":yc[u].toLowerCase()} \xE0s ${$i(i[u][0][0])}`;break}}}let c=new Intl.DateTimeFormat("en-GB",{timeZone:t,day:"2-digit",month:"2-digit"}).format(new Date);return(c=="25/12"||c=="01/01")&&(a="Hoje \xE9 feriado, confirme por WhatsApp se h\xE1 servi\xE7o"),hr(".estado").forEach(l=>l.textContent=a),{hoje:n,ag:s}}function bc(i,t){hr("a.zap").forEach(e=>{e.href=`https://wa.me/${i}?text=${encodeURIComponent(e.dataset.t||t)}`,e.target="_blank",e.rel="noopener"})}function Ac(i,t){let e=0,n=0,s=!0;new IntersectionObserver(o=>s=o[0].isIntersecting,{rootMargin:"20%"}).observe(i);let r=()=>bi((scrollY-i.offsetTop)/Math.max(1,i.offsetHeight-innerHeight));e=r();let a=performance.now();(function o(c){let l=Math.min(.05,(c-a)/1e3||0);if(a=c,s){let h=r(),u=e;e=ur?h:e+(h-e)*(1-Math.exp(-l*6)),n=l?(e-u)/l:0,t(e,n,c/1e3,l)}requestAnimationFrame(o)})(a)}var Ec=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3840 2070" version="1.1">
	<path d="M 1244 67.464 C 1243.175 67.663, 1238.450 68.333, 1233.500 68.954 C 1228.550 69.575, 1221.800 70.517, 1218.500 71.046 C 1215.200 71.575, 1207.550 72.722, 1201.500 73.594 C 1195.450 74.466, 1185.325 76.871, 1179 78.937 C 1172.675 81.004, 1162.210 84.357, 1155.744 86.389 C 1149.278 88.421, 1140.741 91.640, 1136.772 93.542 C 1132.804 95.444, 1128.954 97, 1128.219 97 C 1126.196 97, 1091.711 114.356, 1087.788 117.348 C 1085.904 118.785, 1082.500 120.618, 1080.224 121.421 C 1077.948 122.224, 1072.804 125.078, 1068.793 127.763 C 1064.782 130.448, 1056.452 135.670, 1050.281 139.367 C 1044.111 143.065, 1038.814 146.492, 1038.511 146.983 C 1038.207 147.474, 1033.260 151.035, 1027.517 154.895 C 1016.297 162.439, 994.110 179.018, 987.368 184.897 C 985.095 186.879, 980.512 190.429, 977.182 192.787 C 969.977 197.890, 962.082 204.310, 952.939 212.500 C 949.255 215.800, 942.050 222.100, 936.927 226.500 C 931.804 230.900, 924.564 237.425, 920.837 241 C 905.833 255.393, 903.410 257.599, 899.971 260 C 898.002 261.375, 894.157 264.750, 891.428 267.500 C 884.776 274.203, 868.330 289.838, 852.511 304.500 C 845.390 311.100, 837.452 318.525, 834.873 321 C 795.623 358.656, 746.776 403.558, 737 410.969 C 734.525 412.845, 729.800 416.896, 726.500 419.972 C 721.336 424.784, 701.290 440.521, 694.673 444.957 C 693.478 445.758, 690.648 448.075, 688.384 450.104 C 686.120 452.134, 682.520 454.909, 680.384 456.271 C 678.248 457.634, 669.975 462.994, 662 468.183 C 654.025 473.373, 643.450 479.801, 638.500 482.468 C 633.550 485.135, 627.700 488.522, 625.500 489.995 C 621.740 492.513, 616.225 494.922, 601.142 500.637 C 597.644 501.962, 593.897 503.520, 592.814 504.099 C 590.332 505.428, 583.038 507.437, 571.500 509.970 C 566.550 511.057, 560.250 512.709, 557.500 513.641 C 546.693 517.302, 492.277 516.479, 480.948 512.482 C 478.779 511.716, 472.416 509.880, 466.810 508.401 C 455.525 505.425, 437.769 496.848, 432 491.586 C 430.075 489.831, 425.953 486.280, 422.840 483.697 C 416.178 478.167, 410.584 469.974, 402.225 453.500 C 394.269 437.821, 391.168 420.111, 393 400.818 C 395.327 376.309, 395.996 372.787, 400.466 361.500 C 402.862 355.450, 405.369 348.700, 406.036 346.500 C 415.545 315.143, 455.453 266.906, 484 252.261 C 487.575 250.428, 492.300 247.831, 494.500 246.490 C 503.298 241.131, 540.623 231.951, 553.473 231.986 C 561.137 232.007, 587.845 236.940, 594 239.471 C 597.025 240.715, 600.701 242.017, 602.168 242.365 C 606.607 243.417, 624.142 257.256, 629.085 263.608 C 631.606 266.848, 636.056 273.241, 638.972 277.813 C 644.952 287.189, 646.179 287.278, 646.263 278.343 C 646.332 270.979, 644.983 266.770, 638.941 255.500 C 632.904 244.241, 624.762 234.307, 617.270 229.062 C 614.096 226.840, 610.150 223.926, 608.500 222.587 C 605.770 220.372, 588.988 213.948, 576.500 210.338 C 572.638 209.222, 566.719 208.977, 550.500 209.259 C 530.363 209.610, 529.212 209.739, 522.500 212.386 C 518.650 213.905, 512.233 215.783, 508.239 216.559 C 504.246 217.335, 499.114 218.921, 496.836 220.084 C 494.558 221.246, 490.922 222.822, 488.756 223.586 C 484.192 225.196, 464.449 236.339, 461.500 238.969 C 460.400 239.950, 457.475 242.002, 455 243.530 C 452.525 245.057, 447.988 248.825, 444.918 251.903 C 441.849 254.981, 437.574 259.075, 435.418 261 C 417.783 276.752, 388.395 327.718, 384.099 350 C 383.409 353.575, 381.643 360.550, 380.173 365.500 C 377.644 374.014, 377.501 375.634, 377.510 395.500 L 377.520 416.500 382.384 432.500 C 389.088 454.556, 397.171 469.590, 412.812 489.099 C 419.254 497.133, 441.710 517, 444.350 517 C 444.669 517, 448.659 519.399, 453.216 522.331 C 457.772 525.264, 463.075 528.266, 465 529.004 C 466.925 529.741, 472.442 532.299, 477.261 534.688 C 482.080 537.077, 488.380 539.687, 491.261 540.488 C 500.543 543.068, 509.387 545.780, 514 547.461 C 522.857 550.687, 563.264 553.556, 580.500 552.183 C 609.631 549.862, 615.635 549.083, 623.527 546.597 C 636.651 542.465, 645.378 541.362, 648.545 543.438 C 654.075 547.061, 654.079 547.110, 653.626 607.768 L 653.209 663.500 650.170 677.853 C 648.187 687.215, 646.306 693.474, 644.761 695.853 C 643.458 697.859, 641.572 701.750, 640.571 704.500 C 638.135 711.187, 626.991 733.522, 623.661 738.390 C 618.253 746.294, 620.809 748.949, 634.339 749.483 C 644.644 749.890, 649.510 751.478, 652.009 755.250 C 654.496 759.003, 654.813 1195.943, 652.337 1208 C 650.564 1216.640, 643.731 1231.606, 636.587 1242.500 C 629.587 1253.175, 627.844 1255.697, 623.496 1261.448 C 615.492 1272.037, 617.827 1274.928, 635.353 1276.129 C 648.067 1277, 667.144 1281.561, 676.500 1285.966 C 679.800 1287.519, 686.100 1290.468, 690.500 1292.517 C 694.900 1294.567, 700.300 1297.475, 702.500 1298.979 C 704.700 1300.483, 709.650 1303.535, 713.500 1305.762 C 730.683 1315.701, 753.047 1334.189, 780.521 1361.168 C 795.536 1375.912, 800.276 1376.339, 805.057 1363.381 C 806.501 1359.465, 808.932 1354.065, 810.459 1351.381 C 811.986 1348.696, 815.290 1342.675, 817.801 1338 C 824.263 1325.970, 829.782 1317.845, 846.602 1295.602 C 850.885 1289.937, 871.017 1268.590, 879.500 1260.718 C 892.474 1248.678, 898.764 1243.197, 900.948 1242.028 C 902.143 1241.388, 906.581 1238.285, 910.810 1235.131 C 920.575 1227.849, 931.224 1220.879, 937 1217.990 C 939.475 1216.752, 942.625 1214.962, 944 1214.012 C 945.375 1213.062, 949.425 1211.030, 953 1209.496 C 956.575 1207.963, 963.325 1205.008, 968 1202.930 C 972.675 1200.852, 978.525 1198.639, 981 1198.011 C 983.475 1197.383, 987.818 1196.022, 990.651 1194.986 C 993.484 1193.950, 999.559 1192.435, 1004.151 1191.619 C 1008.743 1190.803, 1016.100 1188.882, 1020.500 1187.350 C 1028.397 1184.599, 1028.816 1184.563, 1053 1184.532 C 1076.612 1184.501, 1077.681 1184.585, 1082.500 1186.835 C 1085.250 1188.119, 1091.379 1189.765, 1096.119 1190.492 C 1103.984 1191.697, 1111.133 1194.297, 1122 1199.903 C 1132.398 1205.267, 1142.855 1211.520, 1145.500 1213.956 C 1147.150 1215.475, 1150.975 1218.524, 1154 1220.731 C 1159.087 1224.442, 1165.800 1231.144, 1175.344 1242.040 C 1182.596 1250.320, 1191.078 1270.366, 1193.047 1283.880 C 1195.858 1303.173, 1189.920 1322.561, 1173.102 1349 C 1164.815 1362.029, 1135.889 1391.246, 1121.500 1401.121 C 1098.590 1416.845, 1092.751 1420.721, 1085.527 1425 C 1081.349 1427.475, 1074.233 1431.767, 1069.715 1434.538 C 1065.197 1437.309, 1059.925 1440.200, 1058 1440.963 C 1056.075 1441.725, 1053.283 1443.187, 1051.795 1444.211 C 1048.860 1446.231, 1031.808 1454, 1030.310 1454 C 1029.805 1454, 1027.246 1455.361, 1024.623 1457.024 C 1022 1458.687, 1015.500 1461.364, 1010.177 1462.972 C 1004.855 1464.580, 996.137 1467.470, 990.805 1469.396 C 985.473 1471.321, 977.598 1473.609, 973.305 1474.480 C 969.012 1475.352, 959.425 1477.844, 952 1480.020 C 941.108 1483.211, 934.250 1484.459, 916.500 1486.484 C 904.400 1487.864, 891.134 1489.445, 887.020 1489.998 C 874.454 1491.686, 836.044 1491.488, 823.500 1489.670 C 817.450 1488.793, 805.075 1487.364, 796 1486.494 C 774.014 1484.385, 768.030 1483.370, 760.191 1480.420 C 756.559 1479.053, 750.418 1477.498, 746.544 1476.965 C 742.670 1476.431, 737.475 1475.537, 735 1474.978 C 720.130 1471.615, 712.765 1469.522, 707 1467.017 C 703.425 1465.463, 697.185 1463.687, 693.134 1463.069 C 689.082 1462.451, 684.879 1461.470, 683.793 1460.889 C 681.749 1459.795, 671.760 1456.265, 654.500 1450.536 C 649 1448.711, 642.250 1446.269, 639.500 1445.110 C 636.750 1443.950, 628.200 1440.744, 620.500 1437.984 C 612.800 1435.225, 604.025 1431.870, 601 1430.530 C 597.975 1429.190, 594.375 1427.828, 593 1427.503 C 591.625 1427.179, 587.575 1425.595, 584 1423.984 C 580.425 1422.373, 570.975 1418.789, 563 1416.019 C 555.025 1413.249, 547.600 1410.457, 546.500 1409.815 C 543.532 1408.082, 526.573 1402.144, 518.090 1399.866 C 514.014 1398.772, 508.839 1396.917, 506.590 1395.743 C 504.340 1394.569, 498 1392.390, 492.500 1390.901 C 487 1389.412, 475.075 1386.121, 466 1383.589 C 456.925 1381.057, 444.100 1378.074, 437.500 1376.961 C 430.900 1375.847, 423.025 1373.949, 420 1372.742 C 414.793 1370.664, 412.717 1370.529, 381 1370.204 C 345.740 1369.843, 339.240 1370.210, 338.318 1372.613 C 337.328 1375.194, 338.820 1375.487, 356.333 1376.148 C 369.018 1376.628, 375.497 1377.342, 381.150 1378.886 C 385.358 1380.035, 393.458 1381.630, 399.150 1382.431 C 404.843 1383.231, 414 1384.987, 419.500 1386.333 C 425 1387.678, 432.921 1389.526, 437.103 1390.440 C 441.285 1391.354, 446.685 1393.141, 449.103 1394.412 C 451.521 1395.683, 455.870 1397.027, 458.766 1397.398 C 461.662 1397.769, 467.362 1399.407, 471.432 1401.037 C 475.503 1402.666, 479.671 1404, 480.695 1404 C 481.719 1404, 485.736 1405.524, 489.623 1407.386 C 493.509 1409.249, 498.221 1411.102, 500.094 1411.505 C 503.342 1412.204, 517.607 1417.856, 536 1425.730 C 551.163 1432.222, 582.343 1445.132, 588.500 1447.467 C 591.800 1448.719, 599.346 1452.033, 605.268 1454.832 C 611.191 1457.630, 619.275 1461.088, 623.233 1462.516 C 627.192 1463.944, 630.989 1465.576, 631.671 1466.142 C 632.802 1467.080, 645.775 1471.927, 657 1475.604 C 659.475 1476.415, 663.750 1478.249, 666.500 1479.679 C 669.250 1481.110, 675.325 1483.525, 680 1485.046 C 684.675 1486.566, 692.100 1489.242, 696.500 1490.992 C 705.307 1494.494, 711.902 1496.732, 722.500 1499.813 C 726.350 1500.933, 732.425 1502.808, 736 1503.980 C 751.214 1508.968, 755.776 1510.153, 763.422 1511.102 C 767.981 1511.668, 773.896 1513.203, 777 1514.624 C 780.768 1516.349, 786.910 1517.750, 796.500 1519.073 C 804.200 1520.136, 816.800 1521.962, 824.500 1523.131 C 840.998 1525.637, 916.339 1526.409, 927 1524.181 C 930.025 1523.549, 938.800 1522.146, 946.500 1521.063 C 958.990 1519.307, 965.238 1517.788, 981 1512.678 C 983.475 1511.876, 989.775 1510.016, 995 1508.545 C 1000.225 1507.073, 1007.425 1504.574, 1011 1502.991 C 1014.575 1501.407, 1022.121 1498.287, 1027.769 1496.057 C 1033.416 1493.826, 1039.716 1490.971, 1041.769 1489.710 C 1043.821 1488.450, 1047.525 1486.567, 1050 1485.527 C 1052.475 1484.486, 1056.995 1481.977, 1060.044 1479.950 C 1063.094 1477.923, 1066.694 1475.925, 1068.044 1475.510 C 1070.888 1474.635, 1081.566 1468.402, 1084.500 1465.904 C 1085.600 1464.968, 1090.325 1461.896, 1095 1459.078 C 1122.418 1442.551, 1160.584 1409.921, 1170.534 1394.500 C 1172.309 1391.750, 1174.771 1388.600, 1176.005 1387.500 C 1178.194 1385.550, 1191 1366.711, 1191 1365.441 C 1191 1365.090, 1192.950 1360.909, 1195.333 1356.151 C 1213.818 1319.246, 1213.521 1272.964, 1194.576 1237.962 C 1182.889 1216.369, 1157.737 1191.965, 1138.319 1183.378 C 1135.277 1182.032, 1129.348 1178.971, 1125.144 1176.576 C 1120.495 1173.927, 1115.555 1171.945, 1112.537 1171.517 C 1109.807 1171.130, 1105.082 1169.558, 1102.037 1168.024 C 1086.984 1160.441, 1039.214 1156.024, 1008.500 1159.375 C 981.483 1162.322, 967.617 1164.819, 960.848 1167.954 C 952.167 1171.975, 943.621 1172.812, 939.250 1170.069 L 936 1168.029 935.968 1159.265 C 935.950 1154.444, 935.964 973.940, 935.999 758.144 C 936.055 409.677, 936.231 365.381, 937.580 362.144 C 940.032 356.256, 945.254 351.794, 962.878 340.527 C 987.103 325.039, 990.526 323.050, 1012 311.989 C 1035.418 299.926, 1037.331 298.612, 1034.559 296.487 C 1031.704 294.300, 1014.776 294.543, 1001.919 296.955 C 996.189 298.031, 987.675 299.632, 983 300.514 C 958.637 305.107, 932.406 312.937, 913.500 321.260 C 908.550 323.440, 900.900 326.771, 896.500 328.664 C 887.095 332.709, 885.912 333.286, 871.500 340.849 C 855.544 349.222, 849.054 352.988, 844.173 356.705 C 841.794 358.517, 839.387 360, 838.825 360 C 838.262 360, 836.384 360.672, 834.651 361.493 C 832.918 362.315, 829.250 363.623, 826.500 364.402 C 823.750 365.180, 820.379 366.164, 819.009 366.588 C 816.640 367.322, 816.591 367.258, 818.009 365.289 C 825.315 355.144, 832.249 347.046, 837.355 342.694 C 840.705 339.837, 847.734 333.412, 852.974 328.416 C 862.832 319.015, 887.857 295.696, 894 290.186 C 895.925 288.459, 903.350 281.735, 910.500 275.243 C 917.650 268.752, 927.100 260.639, 931.500 257.215 C 935.900 253.790, 942.875 248.087, 947 244.540 C 953.737 238.748, 967.945 227.538, 982.540 216.500 C 985.449 214.300, 990.677 210.319, 994.157 207.653 C 997.637 204.986, 1003.413 201.027, 1006.992 198.855 C 1010.572 196.682, 1014.953 193.913, 1016.729 192.702 C 1018.505 191.491, 1022.555 188.888, 1025.729 186.917 C 1028.903 184.947, 1035.100 181.048, 1039.500 178.254 C 1043.900 175.459, 1051.100 171.184, 1055.500 168.752 C 1059.900 166.321, 1065.525 163.124, 1068 161.648 C 1073.992 158.075, 1100.460 145.157, 1105.484 143.354 C 1107.675 142.567, 1110.375 141.358, 1111.484 140.666 C 1114.508 138.779, 1124.671 134.786, 1142.500 128.480 C 1161.248 121.848, 1160.086 122.145, 1208.500 111.634 C 1229.724 107.027, 1230.711 106.954, 1271.563 106.959 C 1310.855 106.965, 1314.870 107.352, 1335.500 113.124 C 1343.200 115.278, 1352.902 117.922, 1357.061 118.999 C 1372.146 122.905, 1402.518 139.061, 1415 149.819 C 1424.928 158.376, 1437.818 171.980, 1440.756 177 C 1442.205 179.475, 1444.379 182.850, 1445.588 184.500 C 1449.179 189.399, 1458.600 209.108, 1459.922 214.487 C 1461.288 220.045, 1462.535 222, 1464.711 222 C 1467.501 222, 1464.341 202.426, 1460.287 194.590 C 1459.408 192.891, 1457.883 188.278, 1456.898 184.341 C 1455.182 177.475, 1451.781 171.231, 1437.378 148.500 C 1432.568 140.908, 1412.140 118.871, 1406.084 114.741 C 1403.563 113.022, 1399.373 109.789, 1396.773 107.558 C 1388.879 100.782, 1365.066 87.156, 1354.500 83.370 C 1351.200 82.187, 1345.125 79.867, 1341 78.214 C 1332.916 74.974, 1327.535 73.747, 1313.500 71.945 C 1308.550 71.310, 1300.675 70.122, 1296 69.307 C 1288.304 67.964, 1247.873 66.532, 1244 67.464 M 2523.500 67.898 C 2519.650 68.310, 2515.600 68.936, 2514.500 69.289 C 2512.776 69.843, 2501.410 71.562, 2486.202 73.570 C 2483.838 73.882, 2477.763 75.711, 2472.702 77.634 C 2467.641 79.557, 2461.250 81.939, 2458.500 82.928 C 2452.045 85.247, 2435.370 93.577, 2431.500 96.415 C 2429.850 97.625, 2425.882 100.072, 2422.683 101.854 C 2403.897 112.314, 2380.254 137.195, 2365.432 162.104 C 2363.194 165.864, 2360.661 169.741, 2359.803 170.720 C 2357.252 173.628, 2355.283 178.208, 2354.523 183 C 2354.131 185.475, 2352.873 189.075, 2351.728 191 C 2350.583 192.925, 2349.339 197.267, 2348.963 200.650 C 2348.543 204.427, 2347.453 207.959, 2346.140 209.804 C 2344.002 212.805, 2343.492 216.504, 2344.630 220.750 C 2346.030 225.974, 2349.446 221.103, 2351.819 210.500 C 2352.312 208.300, 2354.116 204.250, 2355.829 201.500 C 2357.542 198.750, 2360.549 193.440, 2362.510 189.699 C 2369.373 176.611, 2382.564 160.583, 2392.858 152.824 C 2395.961 150.485, 2400.526 146.729, 2403.002 144.478 C 2406.871 140.960, 2435.246 125.959, 2445.721 121.894 C 2450.642 119.984, 2467.321 115.225, 2473.448 113.982 C 2476.719 113.319, 2483.019 111.625, 2487.448 110.218 C 2495.306 107.722, 2496.331 107.650, 2530.052 107.243 C 2579.984 106.641, 2589.288 107.574, 2627 116.967 C 2631.125 117.994, 2636.525 119.135, 2639 119.502 C 2647.224 120.721, 2655.468 123.083, 2658.104 124.975 C 2659.537 126.003, 2662.550 127.340, 2664.800 127.946 C 2683.740 133.046, 2702.870 140.958, 2728.500 154.291 C 2730.150 155.149, 2734.425 157.217, 2738 158.886 C 2744.383 161.866, 2754.386 167.661, 2770.750 177.859 C 2775.287 180.686, 2782.551 185.200, 2786.892 187.889 C 2791.233 190.577, 2797.195 194.558, 2800.142 196.734 C 2803.089 198.911, 2806.900 201.415, 2808.612 202.300 C 2810.323 203.185, 2817.298 208.212, 2824.112 213.473 C 2830.925 218.733, 2841.626 226.966, 2847.891 231.768 C 2854.156 236.571, 2863.156 243.879, 2867.891 248.009 C 2872.626 252.139, 2878.300 256.844, 2880.500 258.463 C 2885.862 262.410, 2895.410 270.855, 2912.111 286.422 C 2919.736 293.529, 2927.089 300.075, 2928.452 300.968 C 2930.942 302.602, 2954.749 324.882, 2966.953 337.001 C 2970.554 340.576, 2975.525 345.361, 2978 347.634 C 2983.454 352.643, 2992 362.750, 2992 364.190 C 2992 366.723, 2974.581 360.135, 2964.233 353.689 C 2952.466 346.358, 2947.346 343.433, 2942 340.989 C 2939.525 339.858, 2935.025 337.578, 2932 335.924 C 2904.020 320.621, 2866.313 306.935, 2837 301.444 C 2829.575 300.053, 2819.675 297.984, 2815 296.846 C 2804.207 294.218, 2776.797 293.775, 2774.383 296.188 C 2772.229 298.342, 2774.129 299.655, 2793 309.051 C 2802.075 313.570, 2810.850 318.264, 2812.500 319.483 C 2814.150 320.703, 2817.693 322.667, 2820.374 323.849 C 2825.676 326.186, 2837.354 333.050, 2851.500 342.143 C 2868.506 353.076, 2870.878 355.052, 2873.550 360.512 L 2876.062 365.647 2876.016 485.993 C 2875.965 621.029, 2875.954 621.268, 2869.369 635.718 C 2865.283 644.684, 2854.646 662.783, 2849.340 669.798 C 2841.883 679.657, 2841.515 680.646, 2844.329 683.254 C 2845.671 684.497, 2848.508 686.130, 2850.634 686.883 C 2858.644 689.720, 2871.117 696.527, 2872.777 698.966 C 2877.101 705.324, 2874.601 764.731, 2868.862 792 C 2867.184 799.975, 2864.728 810.703, 2863.405 815.839 C 2862.082 820.976, 2860.992 826.376, 2860.983 827.839 C 2860.974 829.303, 2859.375 834.325, 2857.430 839 C 2855.485 843.675, 2853.049 849.841, 2852.017 852.702 C 2845.898 869.669, 2831.208 888.597, 2816.817 898.059 C 2806.123 905.091, 2801.596 906.248, 2784.630 906.288 C 2772.062 906.317, 2771.158 906.178, 2763.500 903.048 C 2730.180 889.425, 2716.479 861.416, 2728.567 831.637 C 2733.272 820.047, 2747.621 808.151, 2760.086 805.507 C 2765.627 804.331, 2773 800.858, 2773 799.424 C 2773 798.692, 2771.313 797.625, 2769.250 797.053 C 2755.133 793.132, 2733.536 803.416, 2722.723 819.209 C 2716.048 828.957, 2711.729 851.136, 2713.902 864.500 C 2717.186 884.687, 2717.821 886.969, 2722.459 895.244 C 2729.978 908.655, 2746.744 926.338, 2758 932.727 C 2760.475 934.132, 2764.227 936.375, 2766.337 937.713 C 2768.448 939.050, 2773.308 940.797, 2777.137 941.596 C 2780.966 942.394, 2787.418 944.162, 2791.476 945.524 C 2801.490 948.885, 2810.852 948.889, 2819.107 945.535 C 2822.445 944.178, 2827.623 942.616, 2830.615 942.063 C 2838.429 940.619, 2854.752 929.128, 2860.163 921.262 C 2864.849 914.452, 2872.688 911.681, 2875.008 916.014 C 2876.875 919.504, 2876.366 1164.793, 2874.485 1167.664 C 2871.089 1172.847, 2859.807 1172.557, 2850.500 1167.047 C 2846.706 1164.801, 2828.958 1161.351, 2814 1159.952 C 2807.675 1159.360, 2799.125 1158.482, 2795 1158 C 2784.744 1156.802, 2770.913 1156.853, 2762.500 1158.119 C 2758.650 1158.699, 2751.225 1159.520, 2746 1159.943 C 2733.305 1160.970, 2717.239 1164.340, 2710.216 1167.447 C 2707.072 1168.838, 2701.386 1170.923, 2697.581 1172.081 C 2682.359 1176.710, 2654.890 1193.067, 2642.634 1204.799 C 2635.035 1212.074, 2622.113 1229.124, 2616.167 1239.722 C 2605.490 1258.750, 2602.593 1272.438, 2603.249 1300.759 C 2603.671 1318.997, 2603.936 1321.299, 2606.731 1331 C 2608.394 1336.775, 2610.065 1342.823, 2610.444 1344.439 C 2610.823 1346.055, 2612.029 1348.637, 2613.125 1350.176 C 2614.221 1351.715, 2616.956 1356.917, 2619.203 1361.737 C 2621.449 1366.557, 2624.490 1372.300, 2625.960 1374.500 C 2627.429 1376.700, 2630.214 1380.882, 2632.149 1383.792 C 2636.337 1390.092, 2662.594 1418.617, 2669 1423.826 C 2671.475 1425.838, 2676.264 1429.963, 2679.643 1432.992 C 2686.672 1439.294, 2688.754 1440.814, 2709.117 1454.500 C 2731.401 1469.478, 2734.880 1471.624, 2742.363 1475.014 C 2746.138 1476.724, 2751.476 1479.670, 2754.225 1481.561 C 2756.975 1483.453, 2759.678 1485, 2760.231 1485 C 2760.785 1485, 2763.772 1486.504, 2766.869 1488.343 C 2769.966 1490.181, 2777.900 1493.812, 2784.500 1496.412 C 2791.100 1499.012, 2798.750 1502.203, 2801.500 1503.504 C 2808.283 1506.713, 2820.253 1510.671, 2827.312 1512.040 C 2830.509 1512.660, 2835.459 1514.224, 2838.312 1515.516 C 2843.785 1517.993, 2847.529 1518.796, 2868.514 1521.988 C 2891.372 1525.465, 2899.768 1525.965, 2935.500 1525.978 C 2965.316 1525.989, 2972.499 1525.696, 2984 1523.999 C 2991.425 1522.903, 3003.125 1521.347, 3010 1520.542 C 3017.832 1519.624, 3026.794 1517.757, 3034 1515.542 C 3040.325 1513.597, 3046.710 1512.005, 3048.188 1512.003 C 3051.568 1511.999, 3080.615 1503.706, 3086.743 1500.996 C 3089.257 1499.883, 3093.156 1498.688, 3095.407 1498.340 C 3097.658 1497.991, 3105.800 1495.356, 3113.500 1492.483 C 3121.200 1489.610, 3131.325 1486.034, 3136 1484.536 C 3140.675 1483.038, 3146.300 1480.780, 3148.500 1479.518 C 3150.700 1478.255, 3155.875 1476.228, 3160 1475.011 C 3164.125 1473.795, 3171.775 1470.758, 3177 1468.261 C 3182.225 1465.764, 3189.650 1462.479, 3193.500 1460.960 C 3197.350 1459.442, 3205.450 1456.087, 3211.500 1453.506 C 3217.550 1450.924, 3224.300 1448.163, 3226.500 1447.370 C 3228.700 1446.576, 3236.125 1443.490, 3243 1440.511 C 3249.875 1437.531, 3258.425 1433.894, 3262 1432.427 C 3284.515 1423.191, 3292.189 1419.947, 3295.625 1418.215 C 3297.756 1417.140, 3303.982 1414.813, 3309.461 1413.043 C 3314.939 1411.274, 3321.014 1409.025, 3322.961 1408.047 C 3327.766 1405.633, 3350.434 1398.387, 3356 1397.486 C 3358.475 1397.086, 3362.712 1395.642, 3365.415 1394.279 C 3368.118 1392.915, 3374.868 1390.965, 3380.415 1389.946 C 3385.962 1388.927, 3392.975 1387.399, 3396 1386.549 C 3399.025 1385.700, 3406.594 1384.328, 3412.820 1383.500 C 3419.047 1382.672, 3424.897 1381.611, 3425.820 1381.141 C 3429.577 1379.230, 3440.539 1377.951, 3456.838 1377.520 C 3476.901 1376.990, 3478.277 1376.596, 3474.675 1372.410 L 3472.171 1369.500 3437.335 1369.518 L 3402.500 1369.536 3390.500 1372.815 C 3383.900 1374.618, 3374.675 1376.477, 3370 1376.946 C 3365.325 1377.415, 3357 1379.210, 3351.500 1380.935 C 3331.726 1387.135, 3328.352 1388.104, 3318.239 1390.485 C 3312.595 1391.813, 3306.745 1393.602, 3305.239 1394.460 C 3302.289 1396.140, 3284.929 1402.207, 3276.054 1404.659 C 3273.059 1405.487, 3268.540 1407.213, 3266.012 1408.494 C 3263.483 1409.775, 3258.808 1411.581, 3255.622 1412.508 C 3252.436 1413.434, 3246.380 1415.770, 3242.165 1417.699 C 3234.949 1421.001, 3226.110 1424.352, 3216.144 1427.564 C 3213.748 1428.337, 3210.373 1429.835, 3208.644 1430.893 C 3206.915 1431.952, 3202.125 1433.806, 3198 1435.014 C 3189.462 1437.513, 3181.497 1440.515, 3171.483 1445.008 C 3167.672 1446.718, 3161.616 1448.947, 3158.027 1449.963 C 3154.437 1450.978, 3149.432 1452.742, 3146.904 1453.883 C 3144.376 1455.024, 3139.239 1456.669, 3135.487 1457.539 C 3131.736 1458.409, 3127.364 1459.795, 3125.772 1460.618 C 3124.179 1461.441, 3119.333 1462.738, 3115.001 1463.500 C 3110.669 1464.261, 3104.963 1466.035, 3102.321 1467.442 C 3099.678 1468.849, 3096.909 1470, 3096.166 1470 C 3095.424 1470, 3089.570 1471.309, 3083.158 1472.908 C 3076.746 1474.508, 3068.800 1476.136, 3065.500 1476.526 C 3062.200 1476.916, 3055.870 1478.479, 3051.433 1479.999 C 3046.996 1481.519, 3041.371 1483.055, 3038.933 1483.414 C 3036.495 1483.772, 3031.800 1484.506, 3028.500 1485.045 C 3025.200 1485.584, 3015.975 1486.455, 3008 1486.981 C 3000.025 1487.507, 2989.225 1488.653, 2984 1489.527 C 2971.653 1491.592, 2928.382 1490.995, 2917.500 1488.609 C 2913.650 1487.764, 2907.350 1487.048, 2903.500 1487.017 C 2899.650 1486.985, 2893.575 1486.518, 2890 1485.978 C 2886.425 1485.438, 2880.125 1484.512, 2876 1483.920 C 2871.875 1483.328, 2865.350 1481.592, 2861.500 1480.061 C 2857.650 1478.530, 2851.808 1476.945, 2848.518 1476.538 C 2845.227 1476.131, 2840.277 1474.967, 2837.518 1473.951 C 2834.758 1472.935, 2829.356 1471.387, 2825.512 1470.511 C 2821.669 1469.635, 2817.516 1468.258, 2816.284 1467.451 C 2815.052 1466.643, 2808.300 1464.105, 2801.279 1461.811 C 2778.478 1454.359, 2708.205 1416.545, 2703.711 1409.309 C 2703.277 1408.610, 2700.802 1406.813, 2698.211 1405.315 C 2689.764 1400.432, 2681.984 1394.839, 2680.949 1392.904 C 2680.391 1391.862, 2677.772 1389.544, 2675.128 1387.754 C 2672.485 1385.965, 2667.028 1380.900, 2663.001 1376.500 C 2658.975 1372.100, 2653.612 1366.475, 2651.085 1364 C 2638.945 1352.112, 2625.450 1327.347, 2621.003 1308.797 C 2616.595 1290.409, 2618.450 1277.464, 2628.505 1256.453 C 2634.466 1243.996, 2635.534 1242.440, 2643.728 1234.278 C 2658.510 1219.554, 2668.230 1211.939, 2679.460 1206.282 C 2682.232 1204.886, 2685.768 1202.849, 2687.318 1201.755 C 2692.646 1197.996, 2706.512 1192.799, 2714.591 1191.532 C 2719.042 1190.835, 2725.792 1189.002, 2729.591 1187.459 L 2736.500 1184.655 2759.373 1184.882 C 2780.226 1185.090, 2782.919 1185.319, 2789.873 1187.474 C 2794.068 1188.774, 2801.018 1190.545, 2805.317 1191.410 C 2832.866 1196.954, 2869.008 1212.745, 2892.500 1229.500 C 2895.250 1231.461, 2899.300 1234.273, 2901.500 1235.748 C 2908.661 1240.549, 2929.623 1258.149, 2934.171 1263.178 C 2935.089 1264.194, 2937.789 1266.650, 2940.171 1268.635 C 2942.552 1270.620, 2945.220 1273.335, 2946.101 1274.669 C 2946.982 1276.003, 2951.032 1280.496, 2955.101 1284.653 C 2962.463 1292.174, 2969.100 1300.879, 2981.286 1319 C 2992.541 1335.734, 3004.736 1357.629, 3007.079 1365.308 C 3009.381 1372.851, 3010.443 1374, 3015.111 1374 C 3018.747 1374, 3019.980 1373.036, 3035.739 1357.887 C 3044.958 1349.025, 3056.971 1338.112, 3062.436 1333.637 C 3067.901 1329.162, 3074.426 1323.650, 3076.936 1321.389 C 3079.446 1319.128, 3083.300 1316.095, 3085.500 1314.650 C 3087.700 1313.204, 3090.400 1311.410, 3091.500 1310.663 C 3122.499 1289.606, 3149.005 1279.302, 3180.349 1276.125 C 3194.539 1274.687, 3197.445 1270.056, 3189.750 1261.146 C 3185.153 1255.823, 3180.734 1249.200, 3171.736 1234.144 C 3164.765 1222.481, 3163.445 1219.595, 3162.485 1213.911 C 3162.078 1211.500, 3161.014 1207.720, 3160.122 1205.513 C 3158.647 1201.863, 3158.475 1182.207, 3158.226 988.044 L 3157.951 774.588 3160.573 764.044 C 3163.701 751.460, 3165.178 748.847, 3173.434 741.282 C 3181.654 733.751, 3194.173 727.368, 3203.500 725.953 C 3218.651 723.654, 3218.651 718.300, 3203.500 695.360 C 3200.750 691.196, 3194.635 681.874, 3189.912 674.645 C 3171.713 646.790, 3162.295 633.120, 3147.500 613.085 C 3144.200 608.616, 3140.600 603.568, 3139.500 601.868 C 3138.400 600.168, 3135.873 596.915, 3133.884 594.638 C 3131.895 592.362, 3129.507 589.011, 3128.577 587.190 C 3127.648 585.370, 3125.412 582.220, 3123.609 580.190 C 3119.777 575.876, 3106.052 558.192, 3101 551.060 C 3099.075 548.342, 3095.925 544.281, 3094 542.035 C 3092.075 539.789, 3088.676 535.825, 3086.446 533.226 C 3084.216 530.627, 3080.850 526.475, 3078.965 524 C 3077.080 521.525, 3072.132 515.450, 3067.970 510.500 C 3052.928 492.611, 3050.090 486.985, 3055.704 486.186 C 3056.990 486.004, 3067.617 490.650, 3081.204 497.336 C 3094.017 503.641, 3108.535 510.458, 3113.467 512.485 C 3118.399 514.512, 3124.249 517.210, 3126.467 518.481 C 3128.685 519.752, 3131.625 521.111, 3133 521.500 C 3134.375 521.889, 3139.027 523.779, 3143.337 525.699 C 3147.648 527.620, 3155.168 530.260, 3160.048 531.566 C 3164.929 532.872, 3170.627 534.666, 3172.711 535.553 C 3180.412 538.832, 3189.626 541.841, 3194 542.508 C 3196.475 542.885, 3204.800 544.688, 3212.500 546.515 C 3238.128 552.594, 3280.869 553.368, 3295.265 548.013 C 3298.144 546.942, 3303.466 545.383, 3307.091 544.548 C 3326.032 540.186, 3362.428 521.847, 3378.449 508.594 C 3386.693 501.773, 3401.630 486.524, 3404.620 481.875 C 3406.167 479.469, 3408.573 476.146, 3409.967 474.490 C 3415.561 467.843, 3421.417 456.378, 3426.650 441.824 C 3434.640 419.605, 3434.407 421.003, 3434.356 395.500 C 3434.312 373.658, 3434.172 371.997, 3431.587 362.500 C 3430.090 357, 3428.478 350.475, 3428.006 348 C 3426.562 340.439, 3413.533 311.100, 3406.564 299.717 C 3396.421 283.150, 3379.580 261.449, 3373.136 256.643 C 3371.686 255.561, 3368.250 252.538, 3365.500 249.925 C 3358.210 242.998, 3340.973 231.463, 3331.086 226.895 C 3326.363 224.714, 3320.700 221.967, 3318.500 220.791 C 3316.300 219.614, 3309.775 217.434, 3304 215.945 C 3298.225 214.455, 3291.619 212.522, 3289.320 211.647 C 3276.932 206.937, 3241.811 206.868, 3228.837 211.530 C 3224.801 212.979, 3218.503 215.221, 3214.839 216.511 C 3188.643 225.736, 3166.288 253.013, 3165.265 277 C 3164.643 291.597, 3168.268 291.063, 3175.982 275.421 C 3181.365 264.504, 3194.835 250.602, 3204.888 245.588 C 3216.815 239.640, 3244.615 232.988, 3257.458 233.010 C 3270.526 233.033, 3304.475 240.498, 3313 245.224 C 3316.025 246.901, 3321.425 249.782, 3325 251.626 C 3332.489 255.488, 3350.405 268.635, 3357 275.109 C 3367.121 285.044, 3378.038 297.174, 3379.616 300.238 C 3380.539 302.032, 3382.763 305.300, 3384.557 307.500 C 3388.751 312.642, 3401.085 334.858, 3403.712 342 C 3404.824 345.025, 3406.644 350.200, 3407.755 353.500 C 3408.866 356.800, 3410.978 362.334, 3412.447 365.799 C 3416.642 375.687, 3418.336 391.568, 3417.696 415 C 3417.108 436.539, 3417.974 432.888, 3407.975 456 C 3397.139 481.048, 3369.163 503.261, 3341.301 508.939 C 3335.823 510.055, 3329.568 511.594, 3327.400 512.359 C 3320.722 514.715, 3313.924 515.191, 3287.243 515.168 C 3266.794 515.150, 3260.369 514.820, 3256 513.563 C 3252.975 512.692, 3247.575 511.281, 3244 510.426 C 3230.509 507.203, 3225.203 505.627, 3215 501.818 C 3201.528 496.788, 3187.330 490.323, 3183.500 487.475 C 3181.850 486.248, 3176.900 483.304, 3172.500 480.932 C 3159.523 473.937, 3129.770 455.056, 3128.508 453.014 C 3127.793 451.856, 3114.937 441.958, 3108.680 437.747 C 3106.430 436.233, 3103.220 433.717, 3101.545 432.156 C 3099.870 430.595, 3097.051 428.325, 3095.281 427.112 C 3093.510 425.900, 3090.758 423.691, 3089.165 422.204 C 3087.573 420.717, 3082.738 416.575, 3078.421 413 C 3074.104 409.425, 3067.856 403.992, 3064.536 400.926 C 3061.216 397.861, 3055.125 392.512, 3051 389.041 C 3046.875 385.569, 3039.602 378.852, 3034.838 374.114 C 3030.073 369.376, 3020.908 360.775, 3014.471 355 C 3008.033 349.225, 3000.228 342.025, 2997.127 339 C 2994.025 335.975, 2983.840 326.331, 2974.494 317.570 C 2965.147 308.808, 2951.200 295.698, 2943.500 288.436 C 2935.800 281.175, 2927.530 273.594, 2925.122 271.589 C 2922.714 269.584, 2919.863 266.824, 2918.786 265.455 C 2916.781 262.907, 2879.208 229.177, 2871.678 223.165 C 2869.380 221.331, 2864.742 217.281, 2861.371 214.165 C 2852.635 206.091, 2820.454 179.999, 2809.675 172.250 C 2807.571 170.737, 2804.392 168.289, 2802.611 166.810 C 2800.829 165.330, 2794.676 160.963, 2788.936 157.105 C 2783.196 153.247, 2776.700 148.788, 2774.500 147.197 C 2766.711 141.565, 2755.404 134.219, 2748 129.983 C 2718.648 113.189, 2695.314 101.152, 2684.655 97.307 C 2680.735 95.893, 2676.621 94.143, 2675.514 93.417 C 2672.540 91.469, 2660.957 87.257, 2651.129 84.548 C 2646.383 83.241, 2636.662 80.311, 2629.527 78.039 C 2620.423 75.139, 2613.471 73.615, 2606.221 72.928 C 2600.537 72.389, 2591.300 71.027, 2585.694 69.900 C 2574.507 67.651, 2537.078 66.447, 2523.500 67.898 M 1544.393 224.088 C 1536.787 225.360, 1523.412 229.798, 1521.979 231.525 C 1519.245 234.820, 1526.815 238.457, 1547.991 244.026 C 1550.461 244.675, 1553.611 246.011, 1554.991 246.993 C 1556.371 247.976, 1561.550 250.029, 1566.500 251.557 C 1576.234 254.560, 1608.458 269.618, 1613.751 273.636 C 1620.434 278.709, 1620.003 270.142, 1619.968 397.200 C 1619.943 489.918, 1619.666 514.361, 1618.555 522 C 1616.202 538.179, 1613.862 546.733, 1610.325 552.082 C 1609.022 554.053, 1606.449 559.228, 1604.606 563.582 C 1602.763 567.937, 1599.511 574.344, 1597.378 577.819 C 1587.252 594.320, 1586.062 597.974, 1589.750 601.240 C 1590.713 602.092, 1596.406 603.723, 1602.402 604.863 C 1613.695 607.011, 1617.193 608.862, 1619.053 613.676 C 1619.516 614.873, 1619.948 704.423, 1620.015 812.676 C 1620.132 1005.843, 1620.098 1009.667, 1618.141 1018.500 C 1615.751 1029.292, 1613.856 1034.017, 1609.520 1040 C 1607.726 1042.475, 1605.458 1046.071, 1604.479 1047.992 C 1603.499 1049.913, 1600.764 1053.738, 1598.399 1056.492 C 1586.096 1070.823, 1585.949 1071.036, 1587.027 1073.051 C 1588.621 1076.029, 1591.834 1076.323, 1608.778 1075.042 C 1617.425 1074.388, 1643.850 1073.453, 1667.500 1072.964 C 1691.150 1072.475, 1714.775 1071.633, 1720 1071.092 C 1725.383 1070.536, 1771.322 1070.034, 1826 1069.936 C 1942.028 1069.726, 1934.555 1070.772, 1924.486 1056.155 C 1913.262 1039.861, 1907.251 1023.939, 1905.941 1007.037 C 1904.659 990.490, 1904.779 704.689, 1906.070 699 C 1907.826 691.265, 1917.307 676.575, 1923.494 672.005 C 1926.462 669.812, 1929.253 667.439, 1929.695 666.732 C 1930.138 666.025, 1932.412 663.958, 1934.750 662.139 C 1938.295 659.380, 1939 658.258, 1939 655.368 C 1939 650.860, 1936.667 648.750, 1924.855 642.574 C 1919.710 639.884, 1914.375 636.924, 1913 635.996 C 1908.545 632.989, 1870.392 614.251, 1852.500 606.282 C 1837.194 599.465, 1834.784 595.895, 1841.273 589.650 C 1864.710 567.093, 1893.444 547.803, 1913 541.497 C 1916.025 540.522, 1920.525 538.716, 1923 537.485 C 1925.475 536.254, 1929.075 534.922, 1931 534.525 C 1941.833 532.292, 1941.750 528.223, 1930.620 516.015 C 1919.282 503.579, 1910.525 488.322, 1907.470 475.684 C 1905.421 467.210, 1905.226 463.853, 1905.106 434.974 C 1904.931 392.958, 1903.652 395.020, 1928.744 396.880 C 1953.776 398.736, 1970.558 396.418, 1990 388.420 C 2006.087 381.801, 2007.647 374.070, 1993.304 372.043 C 1989.984 371.574, 1985.970 370.523, 1984.384 369.708 C 1982.798 368.893, 1974.525 366.625, 1966 364.669 C 1957.475 362.713, 1947.350 360.017, 1943.500 358.678 C 1939.650 357.338, 1930.558 354.181, 1923.296 351.662 C 1916.034 349.142, 1907.934 345.989, 1905.296 344.654 C 1902.658 343.320, 1896.236 340.753, 1891.025 338.951 C 1885.813 337.149, 1878.388 333.983, 1874.525 331.917 C 1870.661 329.850, 1865.475 327.634, 1863 326.992 C 1860.525 326.351, 1855.575 324.307, 1852 322.450 C 1843.929 318.258, 1822.477 308.482, 1810.500 303.538 C 1805.550 301.494, 1798.575 298.306, 1795 296.452 C 1791.425 294.598, 1784.900 291.670, 1780.500 289.946 C 1776.100 288.221, 1770.700 285.780, 1768.500 284.521 C 1766.300 283.261, 1758.200 279.677, 1750.500 276.554 C 1742.800 273.432, 1735.452 270.197, 1734.172 269.365 C 1732.892 268.532, 1728.934 266.756, 1725.377 265.417 C 1721.820 264.079, 1716.147 261.589, 1712.771 259.884 C 1709.394 258.180, 1702.130 255.438, 1696.628 253.792 C 1691.125 252.146, 1685.656 250.165, 1684.472 249.390 C 1682.448 248.063, 1667.188 242.873, 1651.500 238.174 C 1647.650 237.021, 1640.675 234.904, 1636 233.469 C 1631.325 232.033, 1621.812 230.033, 1614.860 229.024 C 1607.908 228.014, 1601.383 226.749, 1600.360 226.211 C 1594.967 223.378, 1557.201 221.946, 1544.393 224.088 M 1464.956 279.061 C 1463.691 280.839, 1462.303 284.365, 1461.874 286.897 C 1461.444 289.428, 1460.444 295.352, 1459.653 300.060 C 1458.646 306.046, 1456.975 311.082, 1454.098 316.804 C 1451.835 321.305, 1448.909 328.253, 1447.595 332.244 C 1446.281 336.235, 1443.697 342.005, 1441.853 345.068 C 1440.009 348.130, 1436.925 353.436, 1435 356.858 C 1426.901 371.258, 1394.361 408.554, 1388.250 410.440 C 1384.934 411.464, 1382.171 410.231, 1380.489 406.979 C 1379.297 404.674, 1379 399.513, 1379 381.106 L 1379 358.112 1382.471 349.503 C 1384.379 344.769, 1387.304 339.241, 1388.971 337.220 C 1395.271 329.575, 1393.249 325.782, 1379.500 319.457 C 1374 316.926, 1365.450 312.911, 1360.500 310.535 C 1326.495 294.210, 1318.699 291.221, 1295.196 285.502 C 1284.692 282.946, 1277.117 282.549, 1275.211 284.455 C 1274.112 285.554, 1277.873 291.301, 1284.447 298.571 C 1289.438 304.090, 1292.120 308.368, 1296.671 318.071 L 1302.500 330.500 1302.500 388.169 L 1302.500 445.837 1300.214 448.271 C 1297.262 451.414, 1292.777 452.705, 1279.938 454.108 C 1268.849 455.319, 1249.531 453.455, 1226 448.903 C 1205.919 445.019, 1177.431 427.760, 1158.067 407.746 C 1151.216 400.664, 1148.916 399.988, 1151.059 405.685 C 1155.755 418.165, 1171.704 436.597, 1189.632 450.262 C 1195.583 454.797, 1220.222 468, 1222.736 468 C 1223.421 468, 1227.249 469.093, 1231.241 470.429 C 1252.771 477.633, 1254.580 477.996, 1269.411 478.080 C 1295.174 478.228, 1299.323 481.744, 1288.261 494.059 C 1275.993 507.717, 1259.974 518.102, 1244.274 522.575 C 1241.098 523.480, 1235.540 525.503, 1231.922 527.071 C 1228.304 528.639, 1220.654 530.796, 1214.922 531.864 C 1186.026 537.251, 1175.856 539.297, 1169 541.102 C 1164.875 542.188, 1154.873 543.670, 1146.774 544.396 C 1126.880 546.179, 1125.656 547.394, 1133.751 557.329 C 1136.363 560.535, 1139.486 564.500, 1140.692 566.141 C 1145.435 572.595, 1145.500 574.123, 1145.500 678.500 L 1145.500 776.500 1143.103 781 C 1141.784 783.475, 1137.847 789.808, 1134.353 795.074 C 1130.859 800.339, 1128 805.562, 1128 806.680 C 1128 808.899, 1133.113 816.197, 1139.084 822.500 C 1145.794 829.583, 1145.500 823.257, 1145.500 960.500 C 1145.500 1096.172, 1145.837 1088.585, 1139.379 1098.178 C 1137.408 1101.105, 1135.103 1104.850, 1134.257 1106.500 C 1133.411 1108.150, 1131.657 1110.772, 1130.359 1112.327 C 1129.062 1113.881, 1128 1115.739, 1128 1116.455 C 1128 1120.939, 1144.236 1120.989, 1154.893 1116.538 C 1160.187 1114.327, 1163.711 1113.710, 1175.393 1112.948 C 1183.152 1112.442, 1192.200 1111.575, 1195.500 1111.020 C 1198.800 1110.465, 1204.875 1110.002, 1209 1109.990 C 1213.125 1109.978, 1220.772 1109.067, 1225.994 1107.965 C 1231.243 1106.857, 1241.526 1105.715, 1248.994 1105.410 C 1256.422 1105.107, 1264.300 1104.242, 1266.500 1103.488 C 1274.998 1100.574, 1283.632 1099.848, 1337 1097.557 C 1343.790 1097.265, 1351.028 1096.185, 1357.483 1094.501 C 1365.326 1092.454, 1371.160 1091.731, 1384.705 1091.128 C 1407.794 1090.100, 1409.292 1088.939, 1402.150 1077.608 C 1397.333 1069.964, 1394.620 1063.949, 1390.826 1052.500 C 1384.556 1033.581, 1383.732 989.919, 1389.155 964 C 1399.084 916.548, 1399.427 915.207, 1404.016 906 C 1405.524 902.975, 1407.733 896.932, 1408.925 892.571 C 1410.201 887.902, 1412.439 882.764, 1414.368 880.071 C 1416.170 877.557, 1418.793 872.788, 1420.196 869.474 C 1424.872 858.434, 1442.987 836.165, 1453.302 828.777 C 1466.496 819.327, 1492.388 810, 1505.430 810 C 1511.286 810, 1529.762 815.867, 1537.454 820.169 C 1551.373 827.954, 1555.461 833.479, 1563.202 854.969 L 1565.172 860.438 1561.502 874.469 C 1559.483 882.186, 1557.406 890.173, 1556.885 892.218 C 1555.331 898.325, 1544.730 912.879, 1536.760 919.849 C 1529.879 925.867, 1515.820 935, 1513.438 935 C 1511.959 935, 1495.215 940.440, 1491.750 942.046 C 1485.032 945.161, 1489.995 947.673, 1498.492 945.460 C 1501.746 944.613, 1508.703 942.990, 1513.954 941.853 C 1524.419 939.588, 1526.612 938.654, 1535.500 932.674 C 1545.120 926.202, 1550.941 920.921, 1555.535 914.500 C 1557.896 911.200, 1560.979 907.420, 1562.387 906.101 C 1563.940 904.645, 1565.965 900.555, 1567.535 895.706 C 1568.959 891.308, 1571.783 884.542, 1573.812 880.670 L 1577.500 873.629 1577.500 851.542 L 1577.500 829.456 1574.353 822.478 C 1572.622 818.640, 1569.943 812.575, 1568.399 809 C 1565.742 802.848, 1552.301 787, 1549.740 787 C 1549.238 787, 1546.917 785.628, 1544.582 783.952 C 1532.305 775.135, 1502.489 772.061, 1482.134 777.514 C 1468.816 781.082, 1458.214 784.805, 1453 787.746 C 1450.525 789.142, 1445.488 791.971, 1441.807 794.035 C 1424.295 803.848, 1406.800 822.402, 1392.942 845.857 C 1387.712 854.708, 1384.854 857.264, 1382.094 855.558 C 1379.892 854.197, 1379.011 846.744, 1379.006 829.427 L 1379 811.355 1383.516 802.076 C 1386 796.973, 1389.540 790.931, 1391.384 788.649 C 1398.491 779.851, 1398.492 776.783, 1391.390 767.500 C 1388.865 764.200, 1385.157 758.125, 1383.149 754 L 1379.500 746.500 1379.240 598.936 L 1378.981 451.372 1382.113 446.644 C 1383.835 444.043, 1386.877 440.714, 1388.872 439.245 C 1390.868 437.777, 1394.618 434.646, 1397.207 432.288 C 1399.796 429.930, 1402.314 428, 1402.802 428 C 1403.762 428, 1417.220 413.310, 1425.785 402.915 C 1435.105 391.604, 1439.746 384.644, 1444.764 374.455 C 1447.461 368.980, 1451.317 361.826, 1453.334 358.559 C 1455.350 355.291, 1457.010 351.691, 1457.022 350.559 C 1457.034 349.426, 1458.662 344, 1460.640 338.500 C 1466.538 322.098, 1468.036 316.086, 1469.233 304 C 1471.602 280.070, 1470.173 271.735, 1464.956 279.061 M 2342.895 281.196 C 2340.004 286.599, 2343.496 321.121, 2347.797 329.644 C 2348.867 331.765, 2350.977 337.775, 2352.486 343 C 2353.994 348.225, 2357.956 357.900, 2361.288 364.500 C 2364.621 371.100, 2368.406 378.661, 2369.701 381.302 C 2370.996 383.944, 2373.773 387.994, 2375.872 390.302 C 2377.971 392.611, 2382.342 398.325, 2385.584 403 C 2392.860 413.493, 2405.807 426.491, 2418.620 436.169 C 2448.144 458.468, 2460.861 464.295, 2501.500 474.139 L 2519.500 478.500 2538 478.418 C 2555.776 478.339, 2556.891 478.214, 2566.500 475.225 C 2572 473.515, 2579.425 471.442, 2583 470.619 C 2606.578 465.192, 2641.217 439.771, 2655.445 417.452 C 2662.222 406.821, 2668.722 393.608, 2669.532 388.812 L 2670.260 384.500 2666.630 388.845 C 2664.634 391.234, 2663 393.780, 2663 394.503 C 2663 399.112, 2636.836 423.452, 2622.919 431.789 C 2611.202 438.809, 2598.882 444.602, 2590.500 447.035 C 2580.408 449.963, 2552.012 453.996, 2541.500 453.994 C 2519.296 453.990, 2485.733 447.335, 2470.850 439.986 C 2466.612 437.893, 2462.100 435.861, 2460.822 435.471 C 2456.788 434.238, 2440.325 423.974, 2429 415.631 C 2414.563 404.994, 2394.273 384.415, 2387.463 373.500 C 2386.434 371.850, 2384.058 368.755, 2382.183 366.622 C 2380.308 364.490, 2377.860 360.665, 2376.741 358.122 C 2375.623 355.580, 2372.899 350.827, 2370.688 347.561 C 2368.477 344.294, 2365.368 337.823, 2363.779 333.180 C 2362.189 328.537, 2358.848 320.675, 2356.354 315.708 C 2352.372 307.780, 2351.708 305.513, 2350.914 297.119 C 2349.852 285.888, 2348.544 281.361, 2345.962 279.980 C 2344.457 279.174, 2343.848 279.416, 2342.895 281.196 M 1055.500 328.964 C 1050 330.490, 1043.700 332.518, 1041.500 333.471 C 1039.300 334.425, 1033.855 336.697, 1029.400 338.520 C 1019.317 342.645, 998.997 353.263, 993 357.540 C 990.525 359.305, 986.475 361.770, 984 363.019 C 978.769 365.658, 965.456 376.280, 964.022 378.958 C 961.990 382.755, 965.362 383.599, 972.886 381.176 C 980.957 378.577, 985.026 378.444, 989.633 380.630 C 996.563 383.919, 996 365.420, 996 589.907 C 996 788.769, 995.956 793.460, 994.072 797.434 C 993.011 799.670, 990.975 804.417, 989.547 807.983 C 988.119 811.549, 985.440 816.049, 983.594 817.983 C 975.862 826.082, 976.089 832.220, 984.398 839.774 C 986.378 841.574, 989.686 846.299, 991.749 850.274 L 995.500 857.500 995.500 982 L 995.500 1106.500 992.157 1114.665 C 990.244 1119.337, 986.715 1125.436, 983.907 1128.920 C 978.782 1135.281, 978.209 1136.809, 980.200 1138.800 C 982.060 1140.660, 992.316 1140.241, 997.794 1138.081 C 1001.193 1136.742, 1007.464 1135.821, 1018.581 1135.029 C 1046.128 1133.069, 1052.234 1132.266, 1057.500 1129.915 C 1061.146 1128.288, 1065.479 1127.486, 1073.500 1126.957 C 1079.550 1126.557, 1085.336 1125.887, 1086.357 1125.467 C 1088.991 1124.384, 1087.897 1118.672, 1084.067 1113.516 C 1082.426 1111.307, 1079.153 1106.350, 1076.792 1102.500 L 1072.500 1095.500 1072.500 970.500 C 1072.500 866.084, 1072.730 844.841, 1073.896 841.500 C 1075.794 836.065, 1081.335 827.486, 1086.626 821.793 C 1092.762 815.190, 1092.774 810.846, 1086.676 804.207 C 1079.400 796.286, 1074.153 787.896, 1073.101 782.500 C 1071.614 774.875, 1070.595 389.730, 1072.034 379.562 C 1073.362 370.191, 1076.751 361.243, 1082.118 352.938 C 1089.131 342.088, 1090.307 337.428, 1087.434 331.872 C 1084.060 325.347, 1072.380 324.284, 1055.500 328.964 M 1705 328.752 C 1700.750 330.874, 1698.527 336.418, 1699.485 342.500 C 1699.832 344.700, 1700.076 384.040, 1700.028 429.922 C 1699.928 526.249, 1701.110 515.987, 1688.532 529.728 C 1676.328 543.059, 1677.851 545.705, 1701 551.394 C 1717.281 555.395, 1731.826 559.551, 1739.500 562.396 C 1751.047 566.677, 1753.635 565.830, 1767.464 553.245 C 1770.015 550.923, 1773.767 547.816, 1775.801 546.340 C 1777.836 544.864, 1781.140 542.047, 1783.145 540.078 C 1786.523 536.762, 1788.903 534.614, 1804 521.255 C 1807.025 518.578, 1811.418 514.908, 1813.763 513.099 C 1816.108 511.291, 1819.258 507.716, 1820.763 505.155 L 1823.500 500.500 1823.417 441.433 L 1823.334 382.367 1821.006 378.225 C 1818.287 373.387, 1807.727 367.407, 1792.500 362.082 C 1787.550 360.351, 1779.900 357.156, 1775.500 354.982 C 1771.100 352.808, 1764.125 349.727, 1760 348.136 C 1750.913 344.631, 1729.957 335.150, 1720.880 330.437 C 1713.436 326.572, 1710.077 326.215, 1705 328.752 M 841.500 431.989 C 839.300 433.059, 834.969 435.862, 831.876 438.217 C 818.550 448.364, 809.784 454.580, 799 461.530 C 792.675 465.607, 786.060 469.968, 784.299 471.221 C 782.539 472.474, 778.264 475.207, 774.799 477.294 C 771.335 479.380, 766.025 482.614, 763 484.479 C 759.975 486.344, 753.675 490.193, 749 493.033 C 739.646 498.714, 735.509 502.184, 733.494 506.040 C 732.431 508.072, 732.145 521.977, 732.063 575.540 L 731.959 642.500 729.508 647.542 C 728.160 650.315, 724.583 655.440, 721.560 658.931 C 711.322 670.752, 711.372 675.495, 721.769 678.836 C 727.761 680.761, 729.318 681.714, 730.635 684.260 C 732.084 687.062, 732.263 712.142, 732.564 954.243 C 732.884 1211.899, 732.960 1221.246, 734.748 1224.318 C 735.800 1226.126, 740.475 1230.092, 745.569 1233.500 C 750.502 1236.800, 760.090 1243.678, 766.875 1248.784 C 789.126 1265.529, 794.280 1266.046, 804.847 1252.600 C 812.611 1242.720, 831.991 1223.570, 838.251 1219.592 C 845.646 1214.893, 850.744 1210.395, 852.479 1207.040 C 854.845 1202.465, 855.567 722.622, 853.215 718.007 C 850.134 711.962, 847.297 710.707, 835.271 710.070 C 829.347 709.757, 823.938 709.136, 823.250 708.691 C 821.295 707.426, 821.777 702.715, 824.354 697.899 C 825.648 695.480, 828.643 689.900, 831.009 685.500 C 838.862 670.893, 842.026 664.031, 846.125 652.712 C 848.358 646.546, 850.872 639.700, 851.712 637.500 C 854.421 630.400, 854.952 611.119, 854.893 522.122 L 854.835 434.744 852.463 432.372 C 849.598 429.507, 846.805 429.409, 841.500 431.989 M 1971.585 495.136 C 1965.667 496.718, 1965.584 500.177, 1971.302 506.876 C 1983.284 520.913, 1983.001 517.829, 1982.719 631.500 C 1982.446 741.880, 1983.209 733.501, 1972.378 744.982 C 1963.259 754.649, 1963.015 757.339, 1970.465 766.068 C 1977.924 774.807, 1981.085 781.921, 1982.369 792.863 C 1983.177 799.748, 1983.356 835.485, 1982.997 918 L 1982.494 1033.500 1980.061 1041 C 1977.861 1047.783, 1976.882 1049.244, 1969.814 1056.282 C 1965.517 1060.561, 1962 1064.735, 1962 1065.556 C 1962 1069.159, 1966.110 1069.428, 2031.500 1070.116 C 2079.624 1070.621, 2098.973 1071.181, 2109.500 1072.373 C 2118.997 1073.449, 2132.672 1073.965, 2152.017 1073.979 C 2167.701 1073.991, 2187.726 1074.545, 2196.517 1075.212 C 2217.211 1076.780, 2226.405 1076.739, 2228.418 1075.068 C 2231.249 1072.719, 2230.254 1069.186, 2225.258 1063.844 C 2222.291 1060.672, 2219.638 1056.477, 2218.173 1052.637 C 2211.676 1035.613, 2212.246 1047.988, 2213.295 946.769 C 2214.132 866.015, 2214.131 866, 2209.661 866 C 2207.003 866, 2198.191 871.340, 2197.385 873.438 C 2197.081 874.233, 2191.807 878.685, 2185.666 883.332 C 2179.525 887.979, 2173.375 893.001, 2172 894.491 C 2170.625 895.981, 2166.820 898.559, 2163.544 900.219 C 2160.268 901.878, 2155.993 904.515, 2154.044 906.077 C 2149.404 909.796, 2135.989 916.305, 2127.670 918.875 C 2112.512 923.557, 2111.423 926.090, 2121.602 932.993 C 2136.534 943.119, 2136.902 944.383, 2136.956 985.827 L 2137 1019.154 2134.077 1022.077 C 2130.204 1025.949, 2126.674 1025.865, 2115.993 1021.644 C 2094.337 1013.085, 2082.016 1002.604, 2072.921 985.004 C 2061.749 963.386, 2060.732 958.558, 2060.804 927.500 C 2060.874 897.488, 2061.749 892.890, 2070.742 875.232 C 2077.630 861.708, 2082.856 854.351, 2096.704 838.678 C 2111.029 822.466, 2132.058 806.558, 2154.500 794.956 C 2160.550 791.828, 2166.850 788.549, 2168.500 787.669 C 2178.804 782.176, 2194.569 776.331, 2209.500 772.468 C 2227.035 767.932, 2231.009 765.847, 2230.995 761.194 C 2230.989 759.470, 2230.396 758.460, 2223.715 748.796 C 2218.208 740.831, 2216.023 734.159, 2214.971 722.102 C 2213.201 701.814, 2212.051 654.137, 2211.944 596.500 L 2211.835 538.500 2215.541 530.500 C 2217.580 526.100, 2221.198 520.201, 2223.581 517.390 C 2235.320 503.550, 2233.150 502.388, 2193.960 501.522 C 2179.957 501.213, 2163.100 500.536, 2156.500 500.019 C 2144.157 499.052, 2109.597 497.823, 2044 496.020 C 1986.302 494.434, 1974.738 494.292, 1971.585 495.136 M 2275.250 509.458 C 2271.957 511.881, 2272.465 514.331, 2277.417 519.906 C 2281.962 525.024, 2282.633 526.931, 2285.010 541.500 C 2285.592 545.069, 2285.991 581.231, 2285.994 630.750 C 2286 712.663, 2286.032 714.032, 2288 716 C 2290.475 718.475, 2291.692 718.495, 2295.500 716.126 C 2299.287 713.770, 2309.400 704.867, 2312.576 701.092 C 2319.739 692.579, 2361.160 668.401, 2375.189 664.544 C 2385.301 661.764, 2386.331 658.759, 2379.279 652.614 C 2370.954 645.358, 2366.011 639.592, 2365.014 635.971 C 2364.479 634.030, 2363.998 617.421, 2363.944 599.063 C 2363.830 560.372, 2363.814 560.448, 2372.118 560.558 C 2383.521 560.708, 2407.886 571.064, 2419.184 580.564 C 2425.764 586.096, 2434.247 597.507, 2437.381 605.043 C 2441.816 615.709, 2441.851 652.377, 2437.439 665.687 C 2432.679 680.046, 2420.405 698.819, 2408.372 710.144 C 2403.938 714.317, 2388.920 725.550, 2383.888 728.457 C 2382.024 729.534, 2378.250 731.722, 2375.500 733.320 C 2364.341 739.804, 2349.846 746.968, 2344.933 748.427 C 2342.063 749.280, 2337.765 751.120, 2335.381 752.517 C 2332.998 753.914, 2327.324 755.957, 2322.774 757.056 C 2318.223 758.156, 2312.925 759.713, 2311 760.515 C 2309.075 761.317, 2303.675 762.829, 2299 763.874 C 2288.683 766.180, 2274.435 771.296, 2271.874 773.614 C 2269.020 776.197, 2269.561 778.377, 2274.914 785.879 C 2286.329 801.877, 2285.520 790.815, 2285.381 929 C 2285.245 1063.397, 2285.724 1055.257, 2277.383 1065.028 C 2274.972 1067.853, 2273 1070.831, 2273 1071.647 C 2273 1079.573, 2287.408 1083.990, 2313.338 1084.013 C 2321.677 1084.021, 2336.600 1084.693, 2346.500 1085.507 C 2356.400 1086.321, 2370.429 1086.990, 2377.676 1086.993 C 2387.017 1086.998, 2393.858 1087.605, 2401.176 1089.078 C 2407.740 1090.399, 2418.421 1091.462, 2430.500 1091.996 C 2445.402 1092.655, 2451.010 1093.303, 2456.500 1094.999 C 2461.983 1096.694, 2467.617 1097.346, 2482.500 1098.010 C 2492.950 1098.476, 2507.350 1099.143, 2514.500 1099.492 C 2533.839 1100.437, 2536.251 1098.445, 2528.690 1087.775 C 2522.533 1079.086, 2520.211 1074.149, 2518.577 1066.272 C 2516.407 1055.814, 2516.341 828.120, 2518.506 821.983 C 2519.328 819.654, 2520 816.793, 2520.001 815.624 C 2520.002 811.093, 2525.703 801.286, 2530.334 797.849 C 2538.180 792.025, 2538.328 789.891, 2531.496 781 C 2525.545 773.256, 2520.314 762.376, 2518.609 754.199 C 2516.103 742.181, 2516.293 571.510, 2518.825 559.995 C 2521.076 549.759, 2522.572 546.723, 2527.918 541.547 C 2534.543 535.132, 2532.494 529.058, 2523.149 527.409 C 2521.142 527.055, 2517.025 525.970, 2514 524.999 C 2510.631 523.917, 2503.464 522.978, 2495.500 522.576 C 2488.350 522.215, 2474.175 521.507, 2464 521.002 C 2453.825 520.497, 2441.911 519.392, 2437.524 518.547 C 2433.138 517.702, 2420.313 516.560, 2409.024 516.009 C 2382.880 514.734, 2374.120 513.983, 2371 512.749 C 2367.672 511.433, 2332.396 509.230, 2302 508.440 C 2280.135 507.871, 2277.258 507.981, 2275.250 509.458 M 2959.872 509.653 C 2958.755 510.998, 2958.449 521.096, 2958.226 563.903 C 2957.909 624.786, 2958.333 621.801, 2948.842 630.056 C 2935.556 641.612, 2935.663 647.409, 2949.285 654 C 2952.398 655.506, 2955.146 657.710, 2956.197 659.542 C 2957.843 662.413, 2957.946 677.639, 2958.033 931.265 C 2958.087 1092.650, 2958.493 1201.234, 2959.049 1203.172 C 2960.254 1207.371, 2966.742 1213.997, 2975.500 1219.973 C 2983.063 1225.132, 3005.555 1247.575, 3010.776 1255.170 C 3014.297 1260.293, 3019.003 1262.597, 3023.794 1261.545 C 3026.957 1260.851, 3034.014 1256.320, 3048.500 1245.682 C 3054 1241.643, 3062.281 1235.675, 3066.903 1232.419 C 3071.525 1229.164, 3076.131 1225.154, 3077.138 1223.510 C 3078.901 1220.632, 3078.971 1210.996, 3078.992 967.061 C 3079.014 715.533, 3079.030 713.570, 3081.018 709.464 C 3083.136 705.088, 3086.444 702.837, 3102 695.188 C 3112.793 689.881, 3113.551 685.511, 3105.781 673.376 C 3098.220 661.566, 3090.664 650.033, 3081.295 636 C 3079.275 632.975, 3075.248 627.699, 3072.345 624.276 C 3069.442 620.853, 3066.161 616.276, 3065.053 614.104 C 3063.945 611.933, 3060.635 607.533, 3057.697 604.328 C 3054.759 601.123, 3050.943 596.420, 3049.218 593.878 C 3047.492 591.336, 3042.617 585.486, 3038.384 580.878 C 3034.151 576.270, 3026.980 568.225, 3022.449 563 C 3011.067 549.875, 2976.456 514.901, 2971.100 511.112 C 2966.241 507.675, 2961.975 507.121, 2959.872 509.653 M 2579 534.290 C 2574.932 536.341, 2575.351 539.392, 2580.858 547.822 C 2583.616 552.045, 2586.914 557.975, 2588.187 561 L 2590.500 566.500 2590.725 663 C 2590.967 766.335, 2591.016 765.168, 2586.013 774.974 C 2584.897 777.161, 2581.970 781.219, 2579.507 783.992 C 2572.199 792.221, 2572.259 794.840, 2579.995 805.417 C 2587.225 815.302, 2588.976 819.879, 2589.975 831.500 C 2590.448 837, 2590.882 892.694, 2590.939 955.264 C 2591.040 1065.402, 2590.981 1069.280, 2589.068 1076.965 C 2586.978 1085.365, 2583.882 1091.088, 2578.082 1097.276 C 2572.312 1103.432, 2577.090 1107.296, 2592.617 1109.030 C 2597.503 1109.576, 2605.550 1110.500, 2610.500 1111.085 C 2615.450 1111.669, 2626.250 1112.494, 2634.500 1112.918 C 2647.637 1113.593, 2650.369 1114.042, 2656.500 1116.536 C 2662.587 1119.013, 2664.854 1119.392, 2673.878 1119.442 C 2689.048 1119.527, 2689.104 1119.342, 2678.573 1103.915 C 2675.863 1099.946, 2672.488 1093.953, 2671.073 1090.599 L 2668.500 1084.500 2668.500 960.500 L 2668.500 836.500 2671.885 830 C 2673.747 826.425, 2677.909 820.437, 2681.135 816.693 C 2688.300 808.377, 2688.550 806.219, 2683.137 799.381 C 2681.012 796.696, 2678.481 792.925, 2677.512 791 C 2676.542 789.075, 2674.118 784.834, 2672.125 781.577 L 2668.500 775.653 2668.216 724.427 C 2667.899 667.449, 2668.060 665.541, 2674.309 651.932 C 2681.609 636.034, 2690.794 628.292, 2711.026 620.982 C 2725.114 615.893, 2735.872 615.030, 2740.688 618.604 C 2745.715 622.335, 2746.269 626.009, 2745.671 651.661 C 2745.032 679.099, 2744.672 680.309, 2735.328 686.432 C 2722.165 695.059, 2721.548 698.018, 2731.750 703.585 C 2754.035 715.746, 2782.751 739.900, 2808.061 767.774 C 2815.800 776.297, 2819.087 777.296, 2820.938 771.688 C 2821.686 769.423, 2822.120 741.200, 2822.313 682.438 L 2822.595 596.500 2825.133 591 C 2826.528 587.975, 2829.545 583.335, 2831.835 580.689 C 2839.758 571.538, 2836.626 566.840, 2821.777 565.602 C 2817.290 565.228, 2810.415 563.846, 2806.500 562.532 C 2787.988 556.318, 2732.594 554.896, 2717 560.235 C 2702.111 565.332, 2684.151 573.839, 2679.232 578.124 C 2670.493 585.736, 2662.222 582.306, 2655.049 568.097 C 2652.143 562.341, 2649.419 559.657, 2636.889 550.204 C 2622.436 539.301, 2587.895 529.805, 2579 534.290 M 3603.419 559.050 C 3595.622 561.377, 3594.802 566.355, 3595.198 608.940 C 3595.453 636.409, 3595.264 641.968, 3593.991 644.491 C 3590.753 650.908, 3602.030 650.487, 3429.652 650.628 C 3275.003 650.755, 3272.766 650.784, 3270.152 652.736 C 3266.597 655.390, 3266.586 659.602, 3270.127 662.245 C 3272.706 664.171, 3275.606 664.212, 3429.627 664.522 C 3527.340 664.719, 3587.443 665.203, 3589 665.804 C 3593.776 667.650, 3595.145 670.297, 3595.658 678.678 C 3596.191 687.395, 3594.683 691.759, 3589.939 695.233 C 3587.501 697.019, 3584.103 697.118, 3518.882 697.312 C 3455.663 697.501, 3450.182 697.651, 3447.728 699.258 C 3438.090 705.574, 3446.101 711.943, 3463.799 712.035 C 3474.328 712.090, 3484.547 714.385, 3497 719.493 C 3503.325 722.087, 3510.975 725.100, 3514 726.188 C 3517.025 727.276, 3520.400 728.978, 3521.500 729.971 C 3522.600 730.963, 3525.802 733.288, 3528.616 735.137 C 3543.208 744.729, 3563.486 765.152, 3571.174 778 C 3580.380 793.385, 3585.110 803.243, 3586.683 810.322 C 3587.560 814.270, 3589.054 819.075, 3590.004 821 C 3590.953 822.925, 3592.043 827.354, 3592.425 830.843 C 3592.808 834.332, 3593.536 838.279, 3594.043 839.614 C 3594.551 840.949, 3595.148 845.184, 3595.371 849.025 C 3595.854 857.358, 3597.807 861.007, 3601.773 860.985 C 3609.127 860.943, 3608.919 863.104, 3608.839 787.652 C 3608.773 725.680, 3608.909 719.788, 3610.461 717.419 C 3615.427 709.840, 3638.601 710.179, 3640.759 717.862 C 3642.336 723.477, 3641.634 1056.531, 3640.041 1058.451 C 3637.380 1061.657, 3633.671 1062.217, 3613.500 1062.459 C 3585.387 1062.795, 3585.351 1062.819, 3584.517 1081.366 C 3583.947 1094.053, 3583.243 1096.453, 3579.751 1097.612 C 3578.513 1098.023, 3508.875 1098.391, 3425 1098.430 C 3303.471 1098.486, 3272.048 1098.759, 3270.273 1099.773 C 3265.420 1102.547, 3265.228 1107.562, 3269.854 1110.703 C 3272.368 1112.410, 3280.194 1112.513, 3426.172 1112.762 L 3579.843 1113.025 3582.276 1115.917 L 3584.710 1118.809 3584.817 1145.382 C 3584.936 1174.719, 3585.075 1175.426, 3591.398 1178.716 C 3595.477 1180.838, 3609.749 1181.656, 3629.725 1180.913 C 3657.553 1179.879, 3657.143 1180.546, 3657.133 1136.327 C 3657.124 1096.686, 3659.151 1099.264, 3627.277 1098.356 C 3602.297 1097.645, 3599.465 1096.996, 3598.483 1091.759 C 3596.248 1079.850, 3599.115 1078.001, 3620.728 1077.409 C 3647.646 1076.672, 3652.441 1075.782, 3654.970 1071.055 C 3655.665 1069.757, 3656 1012.402, 3656 894.631 C 3656 781.462, 3656.349 719.212, 3656.994 717.517 C 3658.827 712.693, 3661.673 712.308, 3700.180 711.674 C 3739.727 711.022, 3741.465 710.755, 3744.664 704.829 C 3746.296 701.806, 3746.493 697.611, 3746.803 659.234 C 3747.258 602.934, 3748.399 605.791, 3725.129 605 C 3703.083 604.251, 3702.185 603.367, 3701.744 581.958 C 3701.415 565.992, 3700.410 562.545, 3695.325 559.945 C 3691.993 558.241, 3608.842 557.431, 3603.419 559.050 M 72.263 560.063 C 65.467 562.136, 63.649 574.721, 69.427 579.691 C 74.933 584.427, 85.868 581.955, 88.627 575.349 C 90.455 570.975, 89.572 563.828, 86.906 561.415 C 84.664 559.386, 76.847 558.664, 72.263 560.063 M 118.308 559.994 C 113.340 562.031, 111.644 568.312, 111.825 584 C 112.050 603.412, 110.140 605.054, 86.192 606.041 C 68.261 606.779, 67.669 607.085, 65.890 616.519 C 64.366 624.599, 65.280 699.216, 66.955 703.480 C 69.597 710.207, 74.158 710.914, 114 710.774 C 143.466 710.671, 147.884 710.857, 150.689 712.323 C 157.553 715.908, 157 700.057, 157 893.340 L 157 1068.235 160.882 1072.118 C 165.253 1076.488, 163.265 1076.230, 194 1076.418 C 213.006 1076.534, 217.052 1079.004, 215.304 1089.426 C 213.859 1098.047, 212.758 1098.413, 186.500 1099 C 153.838 1099.730, 155.893 1096.935, 156.243 1140.171 L 156.500 1171.842 159 1174.550 C 163.699 1179.640, 165.913 1180, 192.518 1180 C 228.011 1180, 225.941 1182.185, 225.732 1144.932 C 225.580 1117.858, 225.920 1115.747, 230.810 1113.334 C 231.739 1112.875, 301.125 1112.275, 385 1112 C 553.479 1111.448, 543.170 1111.882, 543.808 1105.309 C 544.405 1099.169, 553.846 1099.547, 386 1099 C 241.396 1098.529, 232.312 1098.397, 229.250 1096.724 L 226 1094.949 226 1083.624 C 226 1063.278, 226.541 1063.665, 197.161 1063.003 L 174.823 1062.500 172.411 1059.694 C 170.701 1057.704, 169.995 1055.669, 169.984 1052.694 C 169.460 911.545, 170.027 718.819, 170.971 717.055 C 175.294 708.977, 197.385 708.553, 202.558 716.448 C 204.131 718.849, 204.281 724.668, 204.386 787.326 C 204.492 850.878, 204.622 855.774, 206.273 858.294 C 208.367 861.489, 211.002 861.761, 213.468 859.035 C 214.789 857.576, 215.594 853.738, 216.599 844.108 C 217.343 836.979, 218.841 828.526, 219.928 825.323 C 221.015 822.120, 222.862 815.675, 224.032 811 C 226.283 802.012, 237.600 779.660, 243.164 773.215 C 244.724 771.409, 246 769.549, 246 769.084 C 246 766.691, 263.092 749.834, 274.500 740.976 C 286.900 731.348, 302.785 722.300, 310.608 720.411 C 312.198 720.027, 315.975 718.489, 319 716.994 C 326.532 713.271, 332.208 712.132, 348.221 711.128 C 363.338 710.180, 367 708.888, 367 704.500 C 367 698.381, 368.459 698.502, 294.044 698.483 C 227.911 698.467, 226.416 698.424, 222.500 696.415 C 216.613 693.395, 214.786 689.245, 215.270 680 C 215.736 671.088, 217.751 666.631, 221.978 665.158 C 224.059 664.432, 273.437 664.058, 378.758 663.969 C 482.778 663.882, 533.896 663.498, 536.816 662.785 C 541.362 661.673, 544.473 658.395, 543.468 655.776 C 541.782 651.385, 546.162 651.501, 382 651.476 L 226.500 651.452 221.839 649.180 C 219.276 647.930, 216.822 646.141, 216.386 645.204 C 215.950 644.267, 215.423 625.887, 215.216 604.361 L 214.840 565.221 211.855 562.361 L 208.870 559.500 164.685 559.298 C 140.314 559.186, 119.517 559.498, 118.308 559.994 M 3724.722 561.188 C 3719.379 566.530, 3720.683 578.047, 3727 581.305 C 3731.445 583.598, 3740.049 583.170, 3742.989 580.510 C 3747.425 576.495, 3747.933 565.059, 3743.839 561.354 C 3740.379 558.223, 3727.795 558.114, 3724.722 561.188 M 1279.167 573.541 C 1265.651 582.345, 1250.527 590.643, 1241.597 594.154 C 1234.874 596.797, 1230.092 600.535, 1228.471 604.414 C 1227.429 606.909, 1227.097 624.012, 1226.878 686.614 L 1226.601 765.664 1229.295 771.170 C 1230.776 774.198, 1234.238 779.246, 1236.988 782.389 C 1244.936 791.472, 1244.878 792.474, 1235.647 805.339 C 1226.371 818.268, 1227 809.522, 1227 925.600 C 1227 981.830, 1227.280 1028.565, 1227.621 1029.455 C 1229.378 1034.033, 1235.804 1034.902, 1246.263 1031.974 C 1251.224 1030.586, 1259.004 1029.648, 1271 1028.992 C 1296.668 1027.588, 1300.250 1026.047, 1301.468 1015.884 C 1301.823 1012.923, 1301.975 967.750, 1301.806 915.500 C 1301.533 830.605, 1301.329 820.181, 1299.896 817.500 C 1294.300 807.036, 1290.225 800.874, 1285.822 796.218 C 1279.667 789.710, 1279.789 788.579, 1287.776 778.119 C 1292.906 771.402, 1295.049 767.335, 1299.696 755.500 C 1301.769 750.220, 1302.542 692.399, 1301.502 620.337 C 1300.571 555.722, 1301.983 558.680, 1279.167 573.541 M 2068.500 568.881 C 2067.400 569.367, 2065.600 570.764, 2064.500 571.987 C 2062.530 574.176, 2062.496 575.818, 2062.221 681.355 C 2062.067 740.285, 2062.181 789.481, 2062.472 790.680 C 2063.207 793.697, 2065.730 796, 2068.301 796 C 2069.685 796, 2073.355 793.041, 2078.533 787.750 C 2082.973 783.212, 2092.812 773.875, 2100.396 767 C 2115.896 752.949, 2130.891 735.692, 2134.477 727.776 C 2138.513 718.867, 2138.852 711.342, 2138.302 643.048 C 2137.723 571.316, 2138.192 575.669, 2130.667 572.148 C 2127.265 570.557, 2123.379 570.087, 2109.500 569.588 C 2100.150 569.252, 2087.550 568.757, 2081.500 568.488 C 2075.450 568.219, 2069.600 568.396, 2068.500 568.881 M 129.707 573.016 C 122.698 578.529, 123.775 600.116, 131.260 604.146 C 132.580 604.857, 139.046 605.496, 147 605.702 C 168.886 606.270, 169.244 606.637, 169.984 629.340 C 170.498 645.128, 170.509 645.187, 173.266 647.555 C 178.794 652.304, 189.799 653.087, 197.782 649.299 C 203.862 646.414, 204 645.537, 204 609.738 C 204 578.265, 203.942 577.315, 201.904 575.127 C 198.318 571.278, 195.733 571, 163.570 571 C 133.703 571, 132.152 571.092, 129.707 573.016 M 3614.500 573.549 C 3608.917 576.410, 3609 575.851, 3609 610.469 C 3609 645.811, 3608.924 645.348, 3615.311 648.670 C 3621.195 651.731, 3635.821 650.063, 3639.591 645.902 C 3641.256 644.064, 3641.564 641.703, 3642 627.418 C 3642.679 605.192, 3642.202 605.707, 3662.771 604.977 C 3684.200 604.216, 3685.423 603.346, 3686.243 588.290 C 3687.123 572.125, 3686.821 571.998, 3647.349 572.006 C 3622.474 572.011, 3617 572.268, 3614.500 573.549 M 86.500 617.417 C 84.850 618.154, 82.150 620.196, 80.500 621.955 L 77.500 625.154 77.721 656.801 C 77.965 691.576, 78.137 692.685, 83.834 696.206 C 87.354 698.382, 88.082 698.428, 117.250 698.323 C 150.667 698.201, 151.947 697.984, 155.053 691.897 C 157.253 687.584, 157.699 677.056, 155.948 670.752 C 154.393 665.151, 151.341 664.009, 137.800 663.956 C 113.424 663.862, 112.682 663.171, 111.999 639.892 C 111.499 622.867, 111.492 622.820, 108.803 620.507 C 104.140 616.496, 92.253 614.849, 86.500 617.417 M 130.206 618.480 C 125.726 622.250, 124.696 625.798, 125.190 635.752 C 125.863 649.285, 129.362 652.599, 141.717 651.409 C 149.922 650.619, 154.340 648.743, 155.861 645.405 C 157.501 641.805, 157.293 627.636, 155.538 623.436 C 152.544 616.272, 136.550 613.142, 130.206 618.480 M 3666.121 617.952 C 3657.210 620.189, 3655.442 623.310, 3656.290 635.306 C 3656.999 645.346, 3657.484 646.682, 3661.096 648.550 C 3670.397 653.359, 3683.257 650.215, 3685.838 642.500 C 3687.508 637.508, 3686.863 627.569, 3684.584 623.162 C 3682.122 618.401, 3673.747 616.038, 3666.121 617.952 M 3710.542 618.410 C 3702.705 620.601, 3702.355 621.458, 3701.517 640.459 C 3700.505 663.387, 3700.541 663.351, 3677.213 664.451 C 3657.861 665.363, 3657.162 665.846, 3656.275 678.877 C 3655.632 688.312, 3657.314 693.076, 3662.171 695.589 C 3667.273 698.228, 3724.261 698.367, 3728.257 695.750 C 3733.360 692.408, 3733.472 691.659, 3733.839 658.500 C 3734.141 631.162, 3733.986 627.137, 3732.530 624.430 C 3729.208 618.252, 3720.060 615.748, 3710.542 618.410 M 1708.129 638.084 C 1706.276 638.476, 1703.801 639.755, 1702.629 640.926 L 1700.500 643.055 1700.218 818.179 L 1699.936 993.303 1702.067 995.571 C 1706.109 999.873, 1708.744 1000.279, 1728.748 999.673 C 1739.061 999.360, 1751.775 998.624, 1757 998.036 C 1762.225 997.448, 1777.415 996.334, 1790.756 995.561 C 1817.695 994, 1820.694 993.186, 1822.912 986.824 C 1823.675 984.634, 1824 944.441, 1824 852.301 C 1824 740.298, 1824.211 720.492, 1825.430 718.135 C 1827.446 714.236, 1833.264 710.653, 1842 707.928 C 1858.171 702.885, 1858.097 695.267, 1841.818 689.051 C 1837.324 687.335, 1831.139 684.427, 1828.074 682.589 C 1825.008 680.752, 1820.700 678.704, 1818.500 678.039 C 1814.898 676.951, 1811.082 675.258, 1794.500 667.390 C 1791.750 666.085, 1786.575 664.053, 1783 662.874 C 1779.425 661.695, 1773.575 659.399, 1770 657.772 C 1766.425 656.144, 1759.231 653.250, 1754.013 651.339 C 1748.796 649.428, 1741.596 646.580, 1738.013 645.009 C 1732.311 642.509, 1728.813 641.479, 1714.500 638.083 C 1712.850 637.691, 1709.983 637.692, 1708.129 638.084 M 2900.766 654.734 C 2893.567 662.280, 2894.919 667.849, 2905.395 673.809 C 2919.871 682.046, 2922.036 677.585, 2911.368 661.498 C 2904.572 651.249, 2904.273 651.058, 2900.766 654.734 M 882.117 656.579 C 880.092 659.153, 876 671.008, 876 674.301 C 876 676.464, 879.857 679, 883.146 679 C 884.631 679, 887.238 680.171, 888.938 681.601 C 895.133 686.814, 896.500 683.350, 892.001 673.840 C 890.351 670.353, 888.956 665.700, 888.901 663.500 C 888.675 654.497, 885.945 651.712, 882.117 656.579 M 175.329 665.458 C 170.754 667.448, 169.624 670.311, 169.591 680 C 169.542 694.227, 173.083 698, 186.482 698 C 200.809 698, 205.757 692.819, 204.758 678.861 C 204.192 670.953, 202.280 667.433, 197.454 665.416 C 193.113 663.603, 179.535 663.628, 175.329 665.458 M 3614.303 666.197 C 3606.508 669.963, 3607.241 691.488, 3615.306 695.658 C 3619.634 697.896, 3635.065 697.156, 3637.919 694.573 C 3640.985 691.799, 3642.305 686.467, 3641.749 679.109 C 3641.154 671.243, 3639.645 667.615, 3636.343 666.110 C 3633.278 664.714, 3617.242 664.777, 3614.303 666.197 M 676.782 705.737 C 668.204 714.489, 668.333 717.874, 677.399 721.981 C 680.754 723.501, 684.483 725.815, 685.684 727.122 L 687.869 729.500 688.295 855 C 688.529 924.025, 689.057 981.288, 689.467 982.250 C 690.566 984.826, 693.893 984.412, 694.975 981.565 C 695.525 980.120, 695.931 926.593, 695.974 850.014 C 696.054 706.459, 696.527 716.343, 689.361 711.914 C 687.477 710.750, 684.926 707.811, 683.693 705.385 L 681.451 700.973 676.782 705.737 M 3163.635 706.073 C 3159.224 709.542, 3160.620 712, 3167 712 C 3171.275 712, 3173 711.021, 3173 708.593 C 3173 703.837, 3168.139 702.529, 3163.635 706.073 M 227.230 710.950 C 221.581 711.862, 217.802 714.814, 216.158 719.596 C 214.337 724.895, 215.050 772.120, 217.013 776.250 C 220.092 782.725, 225.173 779.088, 236.013 762.649 C 243 752.053, 263.413 732.347, 274.500 725.494 C 283.323 720.041, 285.896 715.288, 281.562 712.449 C 278.904 710.707, 236.054 709.525, 227.230 710.950 M 3532.750 713.658 C 3530.688 714.514, 3529 715.794, 3529 716.503 C 3529 718.105, 3534.944 723.402, 3539.225 725.616 C 3545.837 729.036, 3566.942 748.468, 3572.767 756.500 C 3579.400 765.646, 3589.295 777, 3590.633 777 C 3591.360 777, 3592.752 775.782, 3593.727 774.294 C 3595.301 771.892, 3595.510 768.718, 3595.591 746.044 C 3595.693 717.181, 3595.498 716.217, 3589.018 713.624 C 3583.190 711.292, 3538.389 711.319, 3532.750 713.658 M 3140.329 715.147 C 3138.250 716.189, 3136.312 720.645, 3137.445 721.778 C 3138.430 722.763, 3145.640 720.055, 3147.498 718.003 C 3148.501 716.894, 3149.104 715.770, 3148.838 715.504 C 3147.703 714.370, 3142.328 714.144, 3140.329 715.147 M 2424.969 753.463 C 2421.411 756.468, 2417.651 760.180, 2416.614 761.713 C 2415.576 763.246, 2411.751 766.841, 2408.114 769.702 C 2393.718 781.024, 2374.746 800.383, 2369.500 809.103 L 2364.500 817.413 2364.235 909.558 C 2364.089 960.238, 2364.326 1003.418, 2364.761 1005.513 C 2366.336 1013.092, 2370.478 1014.137, 2406.037 1015.927 C 2427.902 1017.027, 2432.891 1016.553, 2436.401 1013.044 L 2438.500 1010.945 2439.002 881.723 C 2439.405 778.085, 2439.252 752.055, 2438.229 750.250 C 2436.053 746.411, 2432.221 747.339, 2424.969 753.463 M 3399.662 816.936 L 3275.823 817.500 3273.912 819.861 C 3271.408 822.953, 3271.499 824.626, 3274.271 826.442 C 3276.819 828.112, 3275.300 828.097, 3445.559 828.035 C 3550.330 827.997, 3547.012 828.168, 3545.689 822.896 C 3544.680 818.877, 3539.606 816.664, 3531.046 816.508 C 3526.896 816.433, 3467.773 816.625, 3399.662 816.936 M 272.500 817.945 C 266.275 820.493, 265.741 825.618, 271.538 827.168 C 276.842 828.587, 531.157 828.135, 534 826.701 C 537.843 824.764, 537.361 820.930, 533 818.752 C 529.721 817.113, 521.457 817.007, 402 817.065 C 331.875 817.099, 273.600 817.495, 272.500 817.945 M 3282.645 857.931 C 3274.465 858.783, 3273 860.765, 3273 870.976 C 3273 884.999, 3277.443 886.972, 3292.391 879.586 C 3306.176 872.775, 3319 876.289, 3319 886.877 C 3319 893.606, 3311.703 898.139, 3286 907.377 C 3274.062 911.667, 3273 913.517, 3273 930.018 C 3273 948.754, 3272.788 948.586, 3297.500 949.388 C 3317.440 950.035, 3331.351 948.898, 3334.117 946.394 C 3336.511 944.228, 3336.789 930.824, 3334.551 925.468 C 3332.395 920.308, 3330.637 920.603, 3316.038 928.566 C 3312.825 930.319, 3310.018 931, 3306.011 931 C 3291.202 931, 3293.341 920.227, 3308.812 916.888 C 3315.091 915.533, 3330.938 908.062, 3333.974 905.026 C 3335.741 903.259, 3335.904 901.597, 3335.862 885.796 C 3335.836 876.283, 3336.125 867.285, 3336.503 865.800 C 3337.638 861.349, 3333.799 858.403, 3325.931 857.686 C 3317.921 856.957, 3290.498 857.112, 3282.645 857.931 M 3358.500 857.726 C 3349.115 859.378, 3349.369 858.795, 3349.186 879.151 C 3349.100 888.693, 3348.612 897.937, 3348.101 899.692 C 3347.521 901.687, 3347.543 905.625, 3348.161 910.192 C 3348.704 914.212, 3349.133 923.461, 3349.113 930.747 C 3349.061 950.049, 3347.564 949.268, 3383.729 948.808 L 3407.958 948.500 3410.729 945.729 L 3413.500 942.958 3414 913.229 C 3414.616 876.601, 3414.592 876.676, 3424.035 881.613 C 3429.012 884.216, 3429.051 884.220, 3433.766 882.502 C 3436.370 881.553, 3440.374 880.560, 3442.665 880.294 C 3449.913 879.455, 3450.066 880.111, 3450.560 914.105 C 3450.972 942.498, 3451.049 943.423, 3453.167 945.678 C 3456.269 948.980, 3462.219 948.872, 3465.640 945.451 C 3468.125 942.966, 3468.183 942.596, 3467.945 930.701 C 3467.806 923.759, 3468.241 915.914, 3468.954 912.500 C 3470.017 907.410, 3469.957 905.135, 3468.560 897.500 C 3467.219 890.168, 3467.075 886.091, 3467.787 875.500 C 3468.810 860.293, 3468.553 859.665, 3460.638 858.041 C 3453.352 856.545, 3428.822 857.556, 3422.251 859.622 C 3417.308 861.177, 3416.730 861.168, 3412.292 859.474 C 3408.289 857.945, 3404.046 857.652, 3384.041 857.524 C 3371.093 857.442, 3359.600 857.532, 3358.500 857.726 M 3491.919 857.853 C 3486.855 858.254, 3482.372 859.173, 3480.982 860.096 L 3478.627 861.660 3478.488 885.400 L 3478.350 909.140 3481.675 913.817 C 3485.724 919.511, 3485.721 919.433, 3481.964 923.190 C 3478.976 926.178, 3478.932 926.369, 3479.214 935.258 C 3479.645 948.864, 3478.603 948.418, 3510.870 948.823 C 3544.518 949.245, 3541.401 951.632, 3541.808 925.133 C 3542.006 912.221, 3541.735 904.373, 3541.046 903.086 C 3539.432 900.071, 3533.847 899.012, 3519.500 899.002 C 3503.933 898.991, 3500.824 897.775, 3498.995 890.981 C 3495.788 879.073, 3509.023 871.501, 3521.539 878.083 C 3528.689 881.844, 3536.044 884.047, 3537.984 883.009 C 3540.410 881.710, 3540.779 880.443, 3541.569 870.696 C 3542.439 859.980, 3541.050 858, 3532.658 858 C 3529.720 858, 3521.283 857.814, 3513.908 857.587 C 3506.534 857.360, 3496.638 857.480, 3491.919 857.853 M 497 858.943 C 483.525 859.716, 478.873 862.373, 480.392 868.427 C 480.702 869.660, 481.222 886.606, 481.548 906.084 C 482.020 934.275, 482.431 941.951, 483.566 943.709 C 485.988 947.460, 491.001 948.167, 512.725 947.821 C 539.568 947.395, 537.396 949.601, 537.822 922.327 L 538.144 901.708 534.197 894.104 C 532.026 889.922, 529.012 882.450, 527.499 877.500 C 522.586 861.429, 522.674 861.612, 518.975 859.752 C 515.396 857.951, 514.729 857.926, 497 858.943 M 272.713 861.196 C 270.369 863.540, 270.315 864.009, 269.794 886.542 C 269.502 899.169, 269.542 917.303, 269.882 926.839 C 270.700 949.792, 268.388 948, 297.188 948 L 319.154 948 322.101 945.053 L 325.048 942.106 324.392 932.303 C 323.354 916.776, 319.900 915.089, 309.533 925.043 C 302.169 932.115, 298.280 933.332, 292.038 930.517 C 283.062 926.469, 284.614 920.410, 296.190 914.306 C 306.673 908.778, 307.809 902.372, 298.739 899.930 C 287.945 897.023, 283.787 892.384, 285.594 885.262 C 287.539 877.598, 298.196 874.581, 306.381 879.377 C 317.455 885.867, 325.110 880.297, 324.077 866.500 C 323.595 860.070, 322.599 859.798, 297.646 859.278 L 275.101 858.808 272.713 861.196 M 342.680 860.273 C 339.009 861.497, 338.090 865.694, 337.768 882.712 C 337.428 900.643, 337.488 900.744, 352.063 906.509 C 374.264 915.292, 380.291 921.485, 374.086 929.139 C 370.715 933.298, 360.476 932.567, 355.189 927.789 C 344.649 918.268, 336.942 923.231, 338.226 938.712 C 338.989 947.914, 339.239 948.003, 364.361 947.986 C 388.189 947.971, 389.547 947.777, 391.438 944.119 C 393.714 939.719, 393.966 913.125, 391.764 909.764 C 389.593 906.449, 380.145 901.118, 367.347 895.989 C 356.594 891.678, 355 890.294, 355 885.263 C 355 876.389, 366.348 874.336, 379.786 880.780 C 389.776 885.570, 393 883.299, 393 871.469 C 393 863.133, 391.931 861.245, 386.473 859.940 C 381.621 858.779, 346.356 859.048, 342.680 860.273 M 409 861 C 407.340 862.660, 407 864.333, 407 870.845 C 407 881.165, 408.010 882.183, 417.904 881.843 C 427.939 881.498, 430.616 884.012, 430.032 893.237 C 429.062 908.571, 430.293 943.440, 431.872 945.345 C 433.706 947.556, 440.180 947.501, 442.872 945.250 C 444.884 943.567, 444.970 942.555, 445.100 919 C 445.174 905.525, 444.924 893.326, 444.545 891.892 C 443.591 888.289, 446.281 882.285, 449.508 880.814 C 451.526 879.895, 453.427 879.895, 457.870 880.812 C 465.590 882.407, 465.737 882.387, 468.548 879.354 C 471.284 876.401, 471.981 868.248, 469.890 863.657 C 467.927 859.350, 465.488 859, 437.453 859 C 412.333 859, 410.899 859.101, 409 861 M 3373.672 875.108 C 3367.153 878.548, 3364.995 888.934, 3368.670 899.187 C 3370.177 903.392, 3370.203 904.471, 3368.925 909.687 C 3364.942 925.938, 3369.963 934.931, 3382.356 933.740 C 3391.873 932.825, 3396.486 922.354, 3392.390 910.963 C 3390.718 906.314, 3390.713 905.751, 3392.310 900.684 C 3398.350 881.523, 3388.121 867.485, 3373.672 875.108 M 500.785 879.541 C 496.704 881.775, 495.557 887.261, 497.355 895.949 C 498.440 901.190, 498.568 904.874, 497.880 911.028 C 496.034 927.527, 503.122 936.125, 513.953 930.524 C 520.585 927.095, 521.317 923.958, 519.573 906.444 C 517.906 889.704, 515.988 883.311, 511.844 880.683 C 508.148 878.339, 503.801 877.890, 500.785 879.541 M 3497 915.993 C 3492.270 916.622, 3488 918.485, 3488 919.919 C 3488 921.386, 3496.069 928.131, 3499.578 929.597 C 3501.562 930.426, 3506.398 931, 3511.395 931 C 3519.392 931, 3519.971 930.853, 3521.976 928.303 C 3524.746 924.782, 3524.322 920.275, 3521 917.941 C 3518.242 916.002, 3505.005 914.928, 3497 915.993 M 3277.563 982.192 C 3274.125 985.149, 3274.951 987.617, 3279.853 989.041 C 3282.359 989.768, 3323.388 990.006, 3411 989.800 C 3546.204 989.482, 3543 989.600, 3543 984.914 C 3543 980.275, 3544.505 980.328, 3408.376 980.097 L 3280.253 979.878 3277.563 982.192 M 274.586 982.305 C 271.500 983.333, 270.673 985.484, 272.713 987.177 C 274.826 988.932, 527.728 989.751, 530.974 988.014 C 533.297 986.771, 533.686 983.201, 531.587 982.395 C 529.290 981.513, 277.225 981.425, 274.586 982.305 M 1493.657 992.055 C 1492.220 993.185, 1488.931 998.023, 1486.348 1002.805 C 1483.765 1007.587, 1480.492 1012.910, 1479.076 1014.633 C 1477.659 1016.356, 1474.250 1020.631, 1471.500 1024.133 C 1465.450 1031.837, 1459.271 1037.946, 1452.250 1043.162 C 1443.450 1049.701, 1444.772 1053.179, 1460.576 1065.057 C 1465.796 1068.980, 1471.289 1073.772, 1472.783 1075.705 C 1474.278 1077.638, 1477.448 1081.533, 1479.830 1084.360 C 1482.211 1087.187, 1485.879 1092.428, 1487.981 1096.006 C 1496.257 1110.094, 1498.605 1109.805, 1509.475 1093.356 C 1513.889 1086.677, 1519.806 1078.776, 1522.625 1075.798 C 1525.444 1072.820, 1528.445 1069.041, 1529.293 1067.400 C 1530.142 1065.758, 1535.148 1060.306, 1540.418 1055.284 C 1545.922 1050.038, 1550 1045.348, 1550 1044.263 C 1550 1042.065, 1546.866 1038.987, 1538.500 1032.971 C 1523.841 1022.429, 1515.630 1013.704, 1506.250 998.699 C 1500.765 989.924, 1498.132 988.535, 1493.657 992.055 M 175.333 1112.695 C 174.141 1112.927, 172.003 1114.195, 170.583 1115.511 L 168 1117.905 168.015 1137.702 C 168.025 1151.637, 168.404 1158.240, 169.293 1160 C 171.411 1164.193, 176.615 1165.222, 193.500 1164.789 C 216.044 1164.209, 215.927 1164.357, 215.629 1137 C 215.406 1116.467, 215.428 1116.552, 209.627 1113.918 C 205.669 1112.121, 182.513 1111.295, 175.333 1112.695 M 3600.941 1115.761 L 3597.851 1118.522 3597.930 1138.413 C 3597.986 1152.722, 3598.358 1158.726, 3599.254 1159.807 C 3601.970 1163.083, 3606.730 1164, 3621.018 1164 C 3635.739 1164, 3640.008 1163.027, 3641.420 1159.349 C 3642.292 1157.075, 3642.304 1119.957, 3641.433 1117.687 C 3639.974 1113.885, 3635.845 1113, 3619.565 1113 L 3604.032 1113 3600.941 1115.761 M 259 1158.299 C 254.547 1159.827, 254.054 1164.205, 258.003 1167.153 C 261.941 1170.093, 538.009 1170.126, 541.961 1167.187 C 545.576 1164.499, 545.725 1161.521, 542.355 1159.313 C 539.721 1157.587, 532.956 1157.490, 401.044 1157.299 C 295.404 1157.146, 261.669 1157.384, 259 1158.299 M 3269.315 1158.007 C 3263.769 1160.242, 3264.444 1166.034, 3270.548 1168.585 C 3275.838 1170.795, 3549.755 1170.695, 3554.035 1168.482 C 3559.049 1165.889, 3559.295 1159.823, 3554.461 1157.985 C 3551.167 1156.733, 3272.425 1156.754, 3269.315 1158.007 M 1591 1161 C 1355.235 1161.472, 1341.323 1161.597, 1338.279 1163.261 C 1333.585 1165.827, 1331.164 1168.714, 1327.710 1175.866 C 1326.020 1179.368, 1323.480 1183.275, 1322.068 1184.548 C 1311.462 1194.109, 1308.758 1196.250, 1303.473 1199.272 C 1286.100 1209.208, 1284.516 1210.532, 1283.475 1216 C 1281.970 1223.905, 1282.990 1378.336, 1284.564 1380.737 C 1285.378 1381.980, 1289.297 1384.629, 1293.272 1386.623 C 1309.818 1394.922, 1322.275 1405.937, 1329.788 1418.909 C 1334.240 1426.595, 1339.344 1430.955, 1345.185 1432.063 C 1352.531 1433.456, 2465.466 1433.240, 2470.122 1431.845 C 2475.062 1430.365, 2479.510 1425.519, 2485.692 1414.879 C 2491.542 1404.812, 2500.664 1397.190, 2517.863 1387.999 C 2531.510 1380.707, 2530.100 1391.136, 2530.142 1297.173 C 2530.185 1200.497, 2531.954 1211.400, 2514.778 1202.500 C 2499.584 1194.627, 2490.327 1186.157, 2483.500 1173.882 C 2478.846 1165.514, 2476.441 1163.463, 2468.967 1161.490 C 2463.158 1159.956, 2188.385 1159.803, 1591 1161 M 1351.302 1182.629 C 1346.070 1184.428, 1343.523 1186.492, 1336.987 1194.233 C 1328.739 1204.001, 1323.083 1209.101, 1313.240 1215.647 C 1308.696 1218.668, 1304.326 1222.404, 1303.527 1223.949 C 1302.301 1226.318, 1302.054 1237.627, 1301.946 1296.274 C 1301.796 1376.972, 1300.307 1367.705, 1315.008 1377.554 C 1324.830 1384.135, 1332.042 1391.066, 1341.723 1403.227 C 1347.588 1410.594, 1349.682 1411.460, 1364 1412.441 C 1378.778 1413.454, 2460.436 1411.538, 2462.186 1410.496 C 2463.113 1409.944, 2469.194 1403.662, 2475.699 1396.536 C 2484.150 1387.279, 2490.205 1381.705, 2496.910 1377.011 C 2502.072 1373.398, 2507.016 1369.356, 2507.897 1368.029 C 2509.319 1365.889, 2509.535 1358.109, 2509.812 1299.058 C 2509.983 1262.451, 2509.845 1231.011, 2509.505 1229.190 C 2508.693 1224.844, 2502.867 1218.507, 2496.249 1214.772 C 2492.846 1212.851, 2486.557 1207.120, 2478.721 1198.800 C 2471.999 1191.663, 2465.150 1185.076, 2463.500 1184.162 C 2460.730 1182.628, 2441.852 1182.481, 2217.500 1182.250 C 1454.912 1181.466, 1354.557 1181.510, 1351.302 1182.629 M 1364.252 1197.663 C 1363.838 1197.752, 1362.225 1198.107, 1360.666 1198.453 C 1358.817 1198.862, 1354.142 1202.914, 1347.204 1210.123 C 1341.357 1216.196, 1334.624 1222.308, 1332.240 1223.705 C 1328.024 1226.176, 1323 1232.172, 1323 1234.732 C 1323 1238.868, 1331.771 1232.898, 1345.633 1219.328 C 1352.236 1212.863, 1358.266 1207.891, 1361 1206.655 L 1365.500 1204.620 1904.500 1204.895 C 2406.640 1205.151, 2443.842 1205.285, 2448.500 1206.853 C 2455.049 1209.059, 2462.154 1214.470, 2465.310 1219.658 C 2466.769 1222.056, 2470.436 1225.579, 2473.968 1227.979 C 2477.339 1230.267, 2482.590 1234.634, 2485.637 1237.681 C 2491.944 1243.988, 2493.836 1243.820, 2492.031 1237.114 C 2490.562 1231.660, 2486.557 1227.257, 2476.918 1220.503 C 2472.560 1217.449, 2467.932 1213.269, 2466.634 1211.213 C 2463.252 1205.855, 2457.050 1199.923, 2453.105 1198.273 C 2450.183 1197.050, 2374.201 1196.897, 1907.358 1197.176 C 1609.063 1197.354, 1364.666 1197.573, 1364.252 1197.663 M 2489.435 1252.205 C 2489.050 1253.417, 2489.065 1274.962, 2489.469 1300.081 C 2490.041 1335.706, 2489.929 1346.275, 2488.960 1348.127 C 2486.095 1353.598, 2478.227 1362.103, 2473.803 1364.511 C 2471.204 1365.925, 2468.135 1368.406, 2466.984 1370.023 C 2461.455 1377.787, 2451.101 1386.226, 2445 1387.942 C 2439.624 1389.453, 1369.814 1389.566, 1364.206 1388.056 C 1360.825 1387.145, 1357.927 1384.898, 1350.527 1377.450 C 1345.363 1372.253, 1340.672 1368, 1340.102 1368 C 1339.531 1368, 1337.174 1365.495, 1334.862 1362.433 C 1328.434 1353.919, 1320 1350.491, 1320 1356.392 C 1320 1360.169, 1324.541 1364.760, 1330.233 1366.736 C 1333.899 1368.009, 1336.105 1369.588, 1338.164 1372.412 C 1339.734 1374.564, 1343.715 1378.765, 1347.011 1381.748 C 1350.308 1384.732, 1353.267 1388.216, 1353.587 1389.491 C 1353.907 1390.767, 1355.292 1392.866, 1356.665 1394.155 L 1359.160 1396.500 1543.330 1397.058 C 1884.916 1398.092, 2451.207 1397.631, 2454.139 1396.317 C 2456.674 1395.181, 2459.552 1391.683, 2465.920 1382 C 2469.401 1376.708, 2475.573 1371.360, 2483.689 1366.603 C 2494.298 1360.385, 2493.359 1366.239, 2493.126 1307.739 C 2493.014 1279.557, 2492.664 1255.037, 2492.350 1253.250 C 2491.687 1249.487, 2490.439 1249.040, 2489.435 1252.205 M 2172.827 1254.929 C 2147.895 1255.691, 2149.281 1254.459, 2148.715 1276.362 C 2148.465 1286.053, 2147.754 1294.206, 2146.937 1296.770 C 2145.778 1300.406, 2145.787 1301.518, 2146.997 1304.270 C 2147.963 1306.464, 2148.473 1311.857, 2148.588 1321.080 C 2148.849 1341.990, 2148.078 1341.269, 2170.500 1341.593 C 2194.644 1341.942, 2204.471 1341.157, 2208.312 1338.570 L 2211.500 1336.423 2211.748 1322.665 C 2211.913 1313.509, 2212.451 1308.003, 2213.356 1306.204 C 2214.435 1304.059, 2214.499 1302.052, 2213.667 1296.500 C 2213.089 1292.650, 2212.721 1283.573, 2212.848 1276.330 L 2213.079 1263.160 2209.998 1259.650 C 2205.559 1254.595, 2201.332 1254.058, 2172.827 1254.929 M 2232.851 1254.867 C 2222.857 1256, 2220.687 1260.114, 2220.385 1278.500 C 2220.276 1285.100, 2219.863 1293.620, 2219.465 1297.434 C 2218.871 1303.141, 2219.060 1304.956, 2220.530 1307.685 C 2222.038 1310.485, 2222.138 1311.596, 2221.175 1314.811 C 2220.453 1317.218, 2220.273 1321.725, 2220.684 1327.054 C 2221.479 1337.362, 2224.104 1341, 2230.749 1341 C 2237.134 1341, 2239.374 1337.737, 2240.057 1327.439 C 2240.707 1317.659, 2242.647 1314.662, 2249.435 1312.955 C 2251.671 1312.393, 2256.650 1310.880, 2260.500 1309.594 C 2264.350 1308.308, 2270.121 1306.489, 2273.323 1305.553 C 2282.380 1302.907, 2282.236 1303.313, 2282.377 1280.024 L 2282.500 1259.827 2279.694 1257.413 C 2276.976 1255.075, 2276.379 1255, 2260.569 1255 C 2251.594 1255, 2242.956 1254.826, 2241.375 1254.613 C 2239.794 1254.400, 2235.958 1254.514, 2232.851 1254.867 M 1538.376 1256.086 C 1532.998 1257.645, 1532.533 1259.010, 1532.137 1274.404 C 1531.479 1299.958, 1531.492 1309.343, 1532.202 1322.924 C 1533.183 1341.681, 1531.271 1340.417, 1559.276 1340.819 C 1582.325 1341.150, 1587.272 1340.567, 1590.359 1337.155 C 1592.730 1334.536, 1593.419 1300.718, 1591.234 1294.225 C 1590.322 1291.516, 1590.032 1288.401, 1590.443 1285.725 C 1590.800 1283.401, 1591.337 1277.159, 1591.636 1271.853 C 1592.562 1255.456, 1591.698 1254.963, 1562.282 1255.090 C 1550.852 1255.140, 1540.094 1255.588, 1538.376 1256.086 M 1611.328 1256.955 C 1604.694 1259.940, 1604.165 1261.533, 1604.996 1276 C 1605.391 1282.875, 1605.326 1289.548, 1604.852 1290.829 C 1602.631 1296.827, 1604.385 1335.133, 1606.988 1337.489 C 1609.866 1340.093, 1615.179 1340.486, 1617.885 1338.294 C 1620.039 1336.550, 1620.235 1335.598, 1620.362 1326.265 C 1620.495 1316.486, 1620.604 1316.021, 1623.452 1313.049 C 1629.160 1307.094, 1641.200 1307.047, 1647.110 1312.956 C 1650.184 1316.030, 1651.692 1323.947, 1650.522 1330.871 C 1649.746 1335.462, 1652.969 1340, 1657.004 1340 C 1661.871 1340, 1667.336 1334.971, 1665.572 1332.116 C 1664.117 1329.763, 1664.811 1311.276, 1666.562 1305.722 C 1668.348 1300.054, 1668.343 1299.840, 1666.289 1293.228 C 1664.525 1287.551, 1664.258 1284.584, 1664.578 1274.242 C 1664.956 1262.062, 1664.941 1261.966, 1662.229 1258.963 L 1659.500 1255.941 1637.500 1255.509 C 1617.562 1255.117, 1615.109 1255.253, 1611.328 1256.955 M 1683.225 1257.004 C 1678.732 1259.744, 1678 1262.345, 1678 1275.580 C 1678 1283.066, 1677.440 1289.046, 1676.382 1292.852 C 1674.884 1298.239, 1674.887 1299.099, 1676.426 1304.392 C 1677.637 1308.558, 1678.047 1313.547, 1677.935 1322.763 C 1677.783 1335.311, 1677.804 1335.434, 1680.447 1337.708 C 1682.416 1339.402, 1684.351 1340, 1687.865 1340 C 1694.109 1340, 1696.413 1338.283, 1696.062 1333.892 C 1695.227 1323.471, 1695.534 1320.100, 1697.561 1317.386 C 1700.330 1313.678, 1704.261 1312.462, 1708.943 1313.865 C 1712.976 1315.073, 1713.289 1315.537, 1718.136 1327.500 C 1721.978 1336.985, 1725.504 1341, 1729.989 1341 C 1737.544 1341, 1740.035 1336.980, 1736.640 1330.268 C 1735.313 1327.645, 1733.295 1322.476, 1732.156 1318.780 C 1729.639 1310.617, 1730.355 1307.657, 1735.932 1303.175 L 1739.753 1300.104 1739.550 1280.113 C 1739.401 1265.587, 1738.995 1259.699, 1738.065 1258.578 C 1735.703 1255.732, 1729.629 1255.011, 1708 1255.009 C 1688.270 1255.008, 1686.230 1255.172, 1683.225 1257.004 M 1758.225 1255.709 C 1753.802 1256.558, 1752.918 1259.695, 1752.316 1276.668 C 1751.705 1293.904, 1751.689 1298.931, 1752.177 1321.500 C 1752.355 1329.750, 1752.882 1337.090, 1753.348 1337.812 C 1755.051 1340.451, 1759.455 1340.953, 1782.249 1341.105 C 1814.162 1341.319, 1816.100 1340.511, 1814.045 1327.845 C 1812.372 1317.536, 1812.732 1308.859, 1815.051 1303.617 L 1817.103 1298.979 1814.423 1293.007 C 1812.170 1287.987, 1811.845 1286.194, 1812.386 1281.767 C 1815.699 1254.642, 1816.022 1254.933, 1782.782 1255.136 C 1770.527 1255.211, 1759.476 1255.469, 1758.225 1255.709 M 1831.067 1256.745 C 1828.810 1258.572, 1828.697 1259.272, 1828.500 1272.636 C 1828.386 1280.325, 1827.697 1289.615, 1826.969 1293.281 C 1825.922 1298.544, 1825.892 1301.019, 1826.822 1305.049 C 1827.470 1307.856, 1828 1315.989, 1828 1323.122 C 1828 1340.334, 1828.473 1340.915, 1842.705 1341.188 C 1891.778 1342.128, 1892 1342.059, 1892 1325.980 C 1892 1317.671, 1891.701 1315.890, 1889.927 1313.635 C 1885.647 1308.193, 1875.441 1312.053, 1871.358 1320.658 C 1868.290 1327.123, 1854.857 1329.259, 1848.237 1324.335 C 1842.682 1320.203, 1844.121 1316.162, 1853.362 1309.941 C 1865.869 1301.520, 1866.249 1295.203, 1854.435 1292.093 C 1848.165 1290.442, 1845.616 1287.083, 1845.552 1280.389 C 1845.490 1273.742, 1847.522 1271.494, 1854.543 1270.441 C 1861.657 1269.374, 1867.335 1270.694, 1872.172 1274.540 C 1879.644 1280.480, 1886.377 1278.703, 1890.554 1269.686 C 1893.215 1263.943, 1892.467 1260.008, 1888.180 1257.197 C 1883.943 1254.419, 1834.424 1254.027, 1831.067 1256.745 M 1906 1256.085 C 1902.384 1257.567, 1897 1263.076, 1897 1265.292 C 1897 1266.337, 1897.733 1269.715, 1898.630 1272.799 C 1899.930 1277.272, 1900.125 1280.739, 1899.593 1289.952 C 1899.226 1296.304, 1898.706 1309.008, 1898.437 1318.185 L 1897.947 1334.870 1900.713 1337.435 C 1904.263 1340.727, 1910.519 1340.953, 1914.365 1337.927 C 1916.841 1335.980, 1917 1335.344, 1917 1327.382 C 1917 1317.683, 1918.776 1314.695, 1925.267 1313.478 C 1932.818 1312.061, 1943 1322.887, 1943 1332.333 C 1943 1338.687, 1951.111 1342.748, 1957.611 1339.648 C 1962.101 1337.507, 1962.076 1334.349, 1957.500 1325.569 C 1952.499 1315.976, 1953.135 1308.979, 1959.556 1302.947 C 1961.988 1300.663, 1962 1300.555, 1962 1280.881 C 1962 1261.428, 1961.961 1261.067, 1959.588 1258.306 L 1957.176 1255.500 1932.838 1255.280 C 1917.983 1255.146, 1907.526 1255.460, 1906 1256.085 M 2011 1256.085 C 2004.977 1257.243, 2001.600 1260.988, 2002.628 1265.368 C 2003.032 1267.091, 2003.394 1274.215, 2003.432 1281.199 C 2003.470 1288.274, 2003.943 1294.317, 2004.500 1294.843 C 2005.589 1295.871, 2024.798 1304, 2026.138 1304 C 2028.573 1304, 2044.195 1312.432, 2045.991 1314.716 C 2051.452 1321.658, 2045.954 1326.500, 2032.613 1326.500 C 2023.570 1326.500, 2023.256 1326.420, 2017.928 1322.750 C 2009.059 1316.642, 2004.151 1318.374, 2003.232 1327.936 C 2001.980 1340.970, 2004.910 1342.245, 2034.858 1341.698 C 2046.876 1341.478, 2057.337 1340.939, 2058.104 1340.500 C 2064.029 1337.114, 2064.705 1333.778, 2064.074 1311.036 C 2063.843 1302.721, 2060.113 1299.889, 2039.500 1292.376 C 2024.054 1286.747, 2020 1283.603, 2020 1277.255 C 2020 1271.063, 2021.918 1269.999, 2033.079 1270.004 C 2043.180 1270.008, 2045.855 1270.945, 2051.301 1276.392 C 2056.809 1281.899, 2062.807 1279.269, 2063.664 1270.971 C 2064.417 1263.673, 2062.437 1258.910, 2057.722 1256.672 C 2053.793 1254.808, 2019.858 1254.381, 2011 1256.085 M 2079.451 1257.131 C 2075.250 1259.172, 2075.063 1260.630, 2074.455 1296.155 C 2074.132 1314.992, 2073.670 1330.725, 2073.427 1331.118 C 2072.327 1332.898, 2075.268 1337.096, 2078.920 1338.959 C 2088.138 1343.662, 2091.601 1340.471, 2090.529 1328.265 C 2089.306 1314.337, 2092.510 1310, 2104.026 1310 C 2116.968 1310, 2121.381 1314.861, 2120.369 1328 C 2119.457 1339.855, 2125.724 1344.793, 2133.202 1338.111 L 2136.435 1335.222 2136.145 1323.833 C 2135.899 1314.215, 2136.176 1311.627, 2137.927 1307.185 C 2140.504 1300.648, 2140.519 1298.362, 2138.022 1292.859 C 2136.366 1289.210, 2136.040 1286.282, 2136.022 1274.885 C 2135.996 1258.756, 2134.837 1256, 2128.082 1256 C 2121.517 1256, 2120.508 1258.163, 2120.454 1272.356 C 2120.388 1289.692, 2118.395 1292, 2103.487 1292 C 2091.516 1292, 2088.879 1287.316, 2090.505 1268.940 C 2091.083 1262.418, 2090.915 1260.519, 2089.582 1258.485 C 2087.827 1255.807, 2083.396 1255.214, 2079.451 1257.131 M 1556.094 1270.306 C 1543.770 1274.625, 1547.051 1294.714, 1559.567 1291.573 C 1562.720 1290.781, 1571.605 1282.665, 1573.652 1278.705 C 1577.172 1271.900, 1566.337 1266.717, 1556.094 1270.306 M 1630.380 1269.897 C 1622.206 1271.292, 1618.767 1276.109, 1620.455 1283.796 C 1622.262 1292.021, 1636.848 1295.433, 1646.992 1290.004 C 1651.154 1287.777, 1651.160 1274.882, 1647 1271.925 C 1644.080 1269.849, 1636.253 1268.894, 1630.380 1269.897 M 1704.281 1270.160 C 1696.858 1271.824, 1694.397 1277.687, 1697.075 1287.330 C 1698.444 1292.261, 1703.117 1294.504, 1709.926 1293.499 C 1718.697 1292.205, 1723 1287.791, 1723 1280.088 C 1723 1271.619, 1715.506 1267.644, 1704.281 1270.160 M 1781.500 1269.651 C 1774.478 1271.334, 1772.753 1272.346, 1771.403 1275.577 C 1767.321 1285.348, 1773.288 1292.785, 1782.980 1290.006 C 1791.863 1287.458, 1798.362 1275.212, 1792.750 1271.597 C 1790.173 1269.938, 1784.441 1268.946, 1781.500 1269.651 M 1923.295 1271.048 C 1913.021 1274.209, 1915.344 1291.932, 1926.259 1293.667 C 1934.887 1295.039, 1944 1288.821, 1944 1281.564 C 1944 1272.573, 1934.319 1267.656, 1923.295 1271.048 M 2175.333 1270.695 C 2174.141 1270.927, 2172.058 1272.144, 2170.704 1273.398 L 2168.243 1275.679 2168.372 1298.928 C 2168.498 1321.888, 2168.529 1322.200, 2170.793 1324.034 C 2175.379 1327.747, 2188.800 1327.301, 2193.234 1323.288 C 2195.513 1321.226, 2195.541 1315.029, 2193.314 1305.801 C 2191.732 1299.246, 2191.732 1298.312, 2193.319 1290.658 C 2195.404 1280.593, 2195.437 1277.069, 2193.471 1274.261 C 2191.071 1270.836, 2182.875 1269.224, 2175.333 1270.695 M 2246.772 1270.795 C 2239.618 1271.671, 2237.044 1285.335, 2243.077 1290.411 C 2248.575 1295.038, 2262.091 1292.992, 2266.367 1286.886 C 2269.355 1282.620, 2268.013 1274.148, 2264.010 1272.006 C 2261.911 1270.882, 2251.838 1270.174, 2246.772 1270.795 M 1455.236 1281.750 C 1442.484 1295.375, 1442.362 1296.752, 1452.905 1308.038 L 1460.811 1316.500 1464.572 1314.500 C 1466.641 1313.400, 1471.033 1309.455, 1474.333 1305.733 C 1483.232 1295.697, 1482.950 1294.297, 1469.724 1282.859 C 1461.538 1275.780, 1460.872 1275.729, 1455.236 1281.750 M 2342.135 1280.150 C 2340.686 1281.883, 2337.096 1285.738, 2334.158 1288.717 C 2326.836 1296.142, 2326.933 1296.421, 2342.692 1313.250 C 2347.771 1318.673, 2350.262 1318.330, 2357.189 1311.250 C 2363.850 1304.443, 2368 1298.487, 2368 1295.736 C 2368 1294.644, 2365.863 1291.619, 2363.250 1289.014 C 2360.637 1286.409, 2357.100 1282.640, 2355.390 1280.639 C 2351.155 1275.684, 2346.028 1275.495, 2342.135 1280.150 M 328 1305.134 C 303.856 1307.303, 297.228 1308.304, 291.741 1310.611 C 288.573 1311.943, 283.173 1313.698, 279.741 1314.510 C 260.821 1318.989, 221.133 1337.935, 209.215 1348.177 C 207.409 1349.730, 205.309 1351, 204.550 1351 C 202.253 1351, 184.840 1364.722, 172.190 1376.500 C 160.914 1386.999, 137.773 1412.864, 130.588 1423 C 122.975 1433.738, 117.010 1443.040, 115.652 1446.290 C 114.805 1448.318, 112.718 1452.003, 111.015 1454.478 C 109.312 1456.953, 107.317 1460.683, 106.582 1462.768 C 105.847 1464.852, 103.450 1470.144, 101.256 1474.529 C 99.062 1478.913, 95.856 1487.579, 94.132 1493.786 C 92.408 1499.993, 89.937 1507.193, 88.642 1509.786 C 85.635 1515.802, 85.380 1516.940, 83.545 1532.531 C 81.776 1547.556, 81.565 1567.347, 83.015 1582.144 C 83.974 1591.927, 84.383 1593.220, 90.394 1605.500 C 106.942 1639.301, 132.035 1658.155, 165.770 1662.133 C 179.300 1663.729, 205.640 1661.754, 211.693 1658.689 C 213.237 1657.908, 216.975 1656.709, 220 1656.024 C 226.739 1654.500, 252.131 1643.220, 261 1637.810 C 286.316 1622.370, 306.584 1603.246, 326.421 1576.081 C 337.872 1560.401, 349.370 1537.604, 355.210 1519 C 359.782 1504.439, 360.425 1471.324, 356.007 1478 C 354.684 1479.999, 350.460 1494.052, 349.004 1501.296 C 348.363 1504.484, 345.472 1512.134, 342.579 1518.296 C 339.686 1524.458, 336.554 1531.810, 335.618 1534.632 C 334.683 1537.455, 332.987 1540.605, 331.851 1541.632 C 330.714 1542.660, 328.645 1545.750, 327.253 1548.500 C 323.506 1555.905, 317.351 1564.778, 311.595 1571.072 C 308.793 1574.137, 304.304 1579.443, 301.620 1582.864 C 298.937 1586.284, 295.562 1589.701, 294.120 1590.456 C 292.679 1591.211, 289.925 1593.502, 288 1595.547 C 276.133 1608.153, 247.812 1623.845, 226.500 1629.621 C 217.243 1632.130, 215.015 1632.336, 196.500 1632.393 C 174.099 1632.461, 168.609 1631.630, 157.566 1626.498 C 144.469 1620.413, 130.777 1604.421, 127.601 1591.500 C 126.790 1588.200, 124.901 1580.613, 123.404 1574.640 C 116.067 1545.369, 124.883 1501.010, 145.691 1462.500 C 154.441 1446.305, 159.153 1439.396, 171 1425.386 C 184.423 1409.512, 204.916 1390.749, 214 1386.014 C 215.375 1385.297, 218.075 1383.492, 220 1382.002 C 225.854 1377.471, 248.530 1365.262, 256.242 1362.489 C 260.234 1361.053, 265.314 1358.819, 267.531 1357.525 C 269.749 1356.231, 276.049 1354.021, 281.531 1352.613 C 287.014 1351.206, 293.525 1349.535, 296 1348.901 C 298.475 1348.267, 305.707 1346.246, 312.070 1344.410 C 338.839 1336.688, 416.748 1335.863, 444.500 1343.008 C 454.150 1345.492, 480.694 1351.527, 490.814 1353.538 C 494.837 1354.337, 500.075 1356.132, 502.455 1357.526 C 504.835 1358.921, 510.031 1360.740, 514.002 1361.568 C 517.974 1362.396, 522.860 1363.902, 524.862 1364.915 C 526.863 1365.927, 530.075 1367.080, 532 1367.475 C 535.421 1368.179, 544.410 1371.497, 560.500 1377.995 C 568.746 1381.326, 587.292 1388.072, 594.698 1390.434 C 597.007 1391.170, 600.116 1392.733, 601.608 1393.906 C 603.100 1395.080, 607.511 1396.999, 611.410 1398.172 C 615.310 1399.345, 622.550 1402.091, 627.500 1404.274 C 632.450 1406.457, 641.225 1409.937, 647 1412.007 C 652.775 1414.076, 660.425 1417.171, 664 1418.884 C 667.575 1420.597, 671.054 1421.999, 671.730 1421.999 C 673.134 1422, 683.417 1425.910, 693 1430.086 C 696.575 1431.644, 704.900 1434.538, 711.500 1436.518 C 718.100 1438.497, 727.100 1441.483, 731.500 1443.152 C 735.900 1444.822, 743.100 1447.026, 747.500 1448.049 C 751.900 1449.073, 759.550 1451.053, 764.500 1452.449 C 795.235 1461.116, 804.895 1462.221, 849.421 1462.162 C 870.364 1462.134, 888.850 1461.693, 890.500 1461.181 L 893.500 1460.252 890.685 1459.126 C 889.137 1458.507, 884.187 1457.996, 879.685 1457.991 C 866.334 1457.977, 844.905 1456.138, 839 1454.501 C 835.975 1453.662, 826.975 1452.093, 819 1451.014 C 811.025 1449.935, 800.675 1447.874, 796 1446.433 C 791.325 1444.993, 783.675 1442.761, 779 1441.474 C 754.958 1434.855, 748.881 1433.007, 742 1430.225 C 737.875 1428.557, 732.250 1426.501, 729.500 1425.656 C 722.173 1423.404, 708.313 1418.347, 702 1415.622 C 696.621 1413.299, 693.243 1411.911, 678 1405.754 C 673.875 1404.088, 666.745 1401.437, 662.156 1399.864 C 657.567 1398.290, 652.617 1396.165, 651.156 1395.140 C 649.695 1394.116, 646.700 1392.701, 644.500 1391.997 C 639.906 1390.526, 599.758 1373.626, 596 1371.581 C 591.945 1369.374, 576.091 1363, 574.658 1363 C 573.932 1363, 571.125 1361.844, 568.419 1360.430 C 563.284 1357.747, 540.018 1348.472, 522 1341.925 C 516.225 1339.827, 508.350 1336.919, 504.500 1335.464 C 500.650 1334.008, 491.200 1330.892, 483.500 1328.538 C 475.800 1326.184, 467.143 1323.309, 464.262 1322.149 C 458.749 1319.928, 442.308 1315.926, 430.500 1313.931 C 426.650 1313.281, 420.651 1311.687, 417.170 1310.389 C 412.637 1308.699, 406.967 1307.720, 397.204 1306.940 C 389.705 1306.342, 383.196 1305.621, 382.739 1305.339 C 381.455 1304.545, 336.430 1304.376, 328 1305.134 M 3429.500 1306.154 C 3418.082 1306.829, 3411.066 1307.779, 3405 1309.473 C 3400.325 1310.778, 3393.575 1312.375, 3390 1313.022 C 3372.718 1316.152, 3350.939 1321.320, 3346 1323.463 C 3342.975 1324.776, 3337.581 1326.598, 3334.013 1327.514 C 3330.445 1328.429, 3321.556 1331.388, 3314.260 1334.089 C 3306.964 1336.790, 3300.532 1339, 3299.967 1339 C 3298.871 1339, 3288.482 1343.195, 3283.500 1345.649 C 3281.850 1346.462, 3275.100 1348.950, 3268.500 1351.179 C 3261.900 1353.407, 3253.125 1356.724, 3249 1358.550 C 3244.875 1360.377, 3237.225 1363.525, 3232 1365.547 C 3226.775 1367.569, 3219.350 1370.933, 3215.500 1373.023 C 3211.650 1375.113, 3206.475 1377.346, 3204 1377.986 C 3201.525 1378.626, 3197.799 1380.256, 3195.719 1381.609 C 3193.639 1382.962, 3186.664 1386.026, 3180.219 1388.418 C 3173.774 1390.809, 3165.575 1394.168, 3162 1395.882 C 3158.425 1397.596, 3154.947 1398.999, 3154.272 1398.999 C 3153.597 1399, 3150.672 1400.081, 3147.772 1401.403 C 3144.872 1402.725, 3139.575 1404.938, 3136 1406.321 C 3132.425 1407.704, 3122.750 1411.580, 3114.500 1414.935 C 3106.250 1418.289, 3094.859 1422.607, 3089.186 1424.530 C 3083.513 1426.452, 3077.072 1428.943, 3074.873 1430.065 C 3072.673 1431.187, 3066.515 1433.185, 3061.187 1434.505 C 3055.859 1435.825, 3049.504 1437.611, 3047.064 1438.474 C 3044.624 1439.337, 3039.899 1440.676, 3036.564 1441.449 C 3033.229 1442.223, 3028.260 1443.816, 3025.522 1444.990 C 3022.784 1446.164, 3014.459 1448.031, 3007.022 1449.139 C 2999.585 1450.247, 2990.575 1452.001, 2987 1453.037 C 2983.425 1454.073, 2974.875 1455.385, 2968 1455.954 C 2944.762 1457.876, 2940.397 1459.266, 2943.533 1463.743 C 2946.791 1468.396, 2961.817 1469.373, 2978 1465.985 C 2983.225 1464.891, 2994.250 1463.544, 3002.500 1462.992 C 3024.803 1461.498, 3031.639 1460.148, 3056 1452.428 C 3060.125 1451.121, 3067.536 1449.121, 3072.468 1447.984 C 3077.401 1446.847, 3083.926 1444.863, 3086.968 1443.575 C 3090.011 1442.287, 3099.250 1439.106, 3107.500 1436.506 C 3115.750 1433.906, 3123.041 1431.341, 3123.703 1430.806 C 3125.064 1429.705, 3138.070 1424.632, 3145.265 1422.395 C 3147.885 1421.580, 3153.712 1419.133, 3158.212 1416.957 C 3162.712 1414.781, 3167.006 1413, 3167.753 1413 C 3168.993 1413, 3183.072 1407.149, 3195.500 1401.468 C 3198.250 1400.211, 3202.406 1398.878, 3204.737 1398.506 C 3207.067 1398.133, 3210.667 1396.668, 3212.737 1395.248 C 3214.806 1393.829, 3219.650 1391.657, 3223.500 1390.422 C 3227.350 1389.186, 3234.325 1386.522, 3239 1384.502 C 3243.675 1382.481, 3252.450 1379.090, 3258.500 1376.966 C 3264.550 1374.841, 3275.800 1370.828, 3283.500 1368.048 C 3291.200 1365.267, 3300.279 1362.541, 3303.676 1361.989 C 3307.072 1361.437, 3312.697 1359.639, 3316.176 1357.993 C 3319.654 1356.348, 3323.420 1355.001, 3324.545 1355.001 C 3325.670 1355, 3330.845 1353.905, 3336.045 1352.566 C 3341.245 1351.227, 3349.100 1349.642, 3353.500 1349.045 C 3357.900 1348.447, 3366.900 1346.647, 3373.500 1345.046 C 3388.134 1341.496, 3403.204 1340.490, 3439 1340.674 C 3468.041 1340.822, 3479.972 1341.898, 3491.773 1345.431 C 3496.323 1346.794, 3504.198 1348.662, 3509.273 1349.583 C 3514.348 1350.504, 3519.625 1351.822, 3521 1352.511 C 3522.375 1353.200, 3525.525 1354.096, 3528 1354.503 C 3530.475 1354.909, 3534.750 1356.380, 3537.500 1357.770 C 3540.250 1359.161, 3545.650 1361.317, 3549.500 1362.561 C 3560.625 1366.157, 3569.063 1369.935, 3575.110 1374.027 C 3578.196 1376.116, 3582.921 1379, 3585.610 1380.437 C 3594.226 1385.038, 3604.408 1391.778, 3606.484 1394.252 C 3607.593 1395.574, 3610.075 1397.726, 3612 1399.035 C 3613.925 1400.344, 3617.582 1403.459, 3620.126 1405.957 C 3622.670 1408.456, 3626.270 1411.866, 3628.126 1413.535 C 3635.257 1419.949, 3653.380 1442.667, 3659.912 1453.380 C 3671.451 1472.305, 3682.939 1500.711, 3686.450 1519 C 3687.348 1523.675, 3688.735 1530.425, 3689.532 1534 C 3690.330 1537.575, 3691.068 1546.575, 3691.172 1554 C 3691.371 1568.066, 3691.244 1568.791, 3684.422 1592.734 C 3679.762 1609.088, 3664.698 1624.569, 3647.500 1630.677 C 3635.700 1634.868, 3593.696 1634.142, 3579.500 1629.502 C 3571.343 1626.836, 3554.879 1618.576, 3540.497 1609.933 C 3531.410 1604.473, 3516.383 1590.820, 3507.500 1579.954 C 3504.200 1575.917, 3499.645 1570.564, 3497.377 1568.057 C 3495.110 1565.551, 3492.319 1561.648, 3491.175 1559.384 C 3490.031 1557.119, 3487.994 1553.958, 3486.648 1552.359 C 3482.670 1547.631, 3477.230 1537.746, 3473.984 1529.345 C 3472.316 1525.030, 3469.156 1517.900, 3466.961 1513.500 C 3463.871 1507.305, 3462.738 1503.582, 3461.940 1497 C 3460.048 1481.412, 3455.396 1471.199, 3453.025 1477.433 C 3451.348 1481.846, 3451.856 1498.431, 3454.065 1511.389 C 3455.820 1521.679, 3456.948 1525.194, 3461.565 1534.764 C 3464.554 1540.960, 3467 1546.502, 3467 1547.079 C 3467 1549.136, 3477.387 1567.615, 3482.413 1574.500 C 3485.223 1578.350, 3488.816 1583.412, 3490.397 1585.750 C 3491.978 1588.088, 3493.621 1590, 3494.048 1590 C 3494.475 1590, 3496.835 1592.813, 3499.291 1596.250 C 3506.755 1606.693, 3532.569 1629.065, 3547 1637.596 C 3549.475 1639.060, 3553.975 1641.719, 3557 1643.506 C 3560.025 1645.292, 3563.625 1647.094, 3565 1647.508 C 3566.375 1647.923, 3568.687 1649.098, 3570.138 1650.119 C 3573.560 1652.529, 3602.577 1661.619, 3611.554 1663.094 C 3631.894 1666.436, 3655.630 1664.683, 3668.746 1658.871 C 3682.217 1652.901, 3685.123 1651.326, 3692.544 1645.968 C 3703.819 1637.829, 3718.294 1618.465, 3724.475 1603.255 C 3734.168 1579.400, 3732.839 1533.372, 3721.618 1504.351 C 3719.736 1499.483, 3717.683 1493.250, 3717.055 1490.500 C 3716.427 1487.750, 3713.973 1481.675, 3711.602 1477 C 3709.231 1472.325, 3706.715 1466.700, 3706.011 1464.500 C 3705.307 1462.300, 3703.293 1458.475, 3701.534 1456 C 3699.776 1453.525, 3696.462 1448.035, 3694.170 1443.801 C 3684.130 1425.247, 3663.167 1399.545, 3642.440 1380.376 C 3622.709 1362.127, 3616.340 1356.850, 3609.500 1353.079 C 3606.200 1351.260, 3601.984 1348.634, 3600.132 1347.244 C 3595.425 1343.714, 3585.092 1337.937, 3567 1328.721 C 3551.980 1321.070, 3548.108 1319.678, 3523.432 1313.058 C 3517.344 1311.425, 3511.044 1309.569, 3509.432 1308.933 C 3502.067 1306.030, 3457.696 1304.487, 3429.500 1306.154 M 1552.535 1313.104 C 1549.854 1315.458, 1549 1316.990, 1549 1319.449 C 1549 1324.889, 1551.824 1326.500, 1561.355 1326.500 C 1574.344 1326.500, 1579.089 1323.166, 1575.839 1316.324 C 1572.586 1309.474, 1558.833 1307.574, 1552.535 1313.104 M 1777.295 1311.107 C 1768.653 1313.606, 1768.815 1324.011, 1777.527 1326.031 C 1790.640 1329.071, 1799.881 1324.437, 1796.559 1316.487 C 1794.187 1310.809, 1786.118 1308.556, 1777.295 1311.107 M 1344.316 1457.090 C 1335.142 1457.971, 1330.686 1461.988, 1333.765 1466.600 C 1336.440 1470.606, 1330.872 1470.486, 1530 1470.800 C 1658.090 1471.002, 1721.810 1471.442, 1724.500 1472.143 C 1727.160 1472.837, 1730.092 1474.829, 1733.250 1478.090 C 1738.826 1483.846, 1739.388 1487.045, 1735.294 1489.727 C 1732.737 1491.403, 1723.758 1491.516, 1571.548 1491.785 C 1421.812 1492.050, 1410.262 1492.191, 1407.004 1493.785 C 1402.550 1495.965, 1402.280 1499.374, 1406.323 1502.392 L 1409.146 1504.500 1582.823 1505 L 1756.500 1505.500 1761.514 1508.281 C 1764.272 1509.810, 1772.737 1517.121, 1780.325 1524.527 C 1798.212 1541.984, 1798.864 1542.137, 1809.999 1531.492 C 1828.329 1513.970, 1828.015 1513.926, 1851.770 1537.250 C 1861.994 1547.287, 1872.413 1557.690, 1874.926 1560.368 C 1886.908 1573.136, 1898.901 1583.177, 1902.793 1583.699 C 1907.869 1584.380, 1916.496 1578.040, 1929.166 1564.321 C 1938.404 1554.318, 1939.573 1553.149, 1960.530 1532.980 C 1978.590 1515.600, 1981.170 1515.358, 1996.104 1529.648 C 2009.834 1542.787, 2008.734 1542.970, 2027.638 1524.403 C 2036.835 1515.369, 2044.215 1508.985, 2047 1507.653 L 2051.500 1505.500 2193 1505 C 2270.825 1504.725, 2335.227 1504.138, 2336.115 1503.695 C 2341.151 1501.184, 2339.784 1495.064, 2333.747 1493.093 C 2331.562 1492.380, 2288.592 1491.873, 2202.397 1491.542 C 2131.941 1491.272, 2073.549 1490.764, 2072.639 1490.415 C 2067.389 1488.400, 2070.591 1479.711, 2078.416 1474.733 L 2083.500 1471.500 2278.500 1471 C 2490.123 1470.457, 2477.229 1470.828, 2478.645 1465.252 C 2479.425 1462.179, 2478.598 1460.438, 2475.347 1458.308 C 2472.693 1456.569, 2451.072 1456.500, 1911.543 1456.498 C 1602.970 1456.497, 1347.717 1456.764, 1344.316 1457.090 M 1762 1470.731 C 1756.573 1471.711, 1754.471 1476.622, 1757.300 1481.711 C 1759.180 1485.094, 1766.931 1492.913, 1769.953 1494.476 C 1771.435 1495.242, 1773.828 1497.653, 1775.270 1499.832 C 1777.912 1503.824, 1791.998 1516.858, 1795.963 1518.980 C 1799.296 1520.764, 1804.171 1518.593, 1809.407 1512.996 C 1817.033 1504.843, 1816.004 1501.643, 1800.727 1486.023 C 1789.075 1474.108, 1786.273 1472.412, 1776.746 1471.501 C 1773.310 1471.173, 1769.150 1470.764, 1767.500 1470.592 C 1765.850 1470.419, 1763.375 1470.482, 1762 1470.731 M 1816.250 1472.031 C 1814.517 1472.728, 1814 1473.741, 1814 1476.436 C 1814 1479.561, 1815.424 1481.433, 1827.250 1493.857 C 1834.537 1501.512, 1844.491 1511.539, 1849.369 1516.138 C 1854.247 1520.737, 1866.847 1533.114, 1877.369 1543.642 C 1887.891 1554.169, 1897.995 1563.535, 1899.823 1564.455 C 1906.443 1567.786, 1906.384 1567.833, 1949.883 1524.120 C 1987.914 1485.900, 1993.987 1479.310, 1993.996 1476.250 C 1994.003 1473.859, 1990.050 1471, 1986.750 1471.010 C 1977.769 1471.037, 1974.967 1473.413, 1924.146 1524.109 C 1908.318 1539.898, 1906.234 1541.154, 1900.431 1538.400 C 1897.656 1537.083, 1867.883 1508.112, 1845.846 1485.285 C 1833.983 1472.996, 1824.460 1468.731, 1816.250 1472.031 M 1860.750 1472.080 C 1856.807 1474.377, 1858.804 1479.988, 1866.360 1487.844 C 1897.845 1520.576, 1902.491 1523.509, 1911.866 1516.570 C 1916.850 1512.882, 1945.706 1483.865, 1947.715 1480.521 C 1950.789 1475.405, 1948.312 1472, 1941.516 1472 C 1936.071 1472, 1932.492 1474.324, 1921.136 1485.235 C 1904.812 1500.919, 1903.853 1500.936, 1888.134 1485.794 C 1874.453 1472.617, 1866.590 1468.679, 1860.750 1472.080 M 2022.946 1473.674 C 2017.005 1476.591, 1995.632 1497.207, 1993.943 1501.650 C 1992.578 1505.241, 1994.883 1509.844, 2000.250 1514.241 C 2010.007 1522.237, 2010.737 1521.938, 2031.633 1501.375 C 2048.394 1484.883, 2051.990 1480.364, 2051.996 1475.785 C 2052.002 1471.870, 2049.505 1471, 2038.262 1471 C 2029.588 1471, 2027.733 1471.324, 2022.946 1473.674 M 1191 1552.709 C 1184.383 1555.142, 1181 1566.909, 1181 1587.486 C 1181 1614.425, 1185.348 1626, 1195.467 1626 C 1196.382 1626, 1198.082 1626.508, 1199.243 1627.130 C 1201.580 1628.381, 1206.806 1629.200, 1227.395 1631.544 C 1236.737 1632.608, 1243.454 1633.958, 1247.895 1635.666 C 1254.665 1638.268, 1256.833 1638.531, 1292 1641.009 C 1300.525 1641.609, 1310.424 1642.772, 1313.997 1643.593 C 1317.570 1644.414, 1327.695 1645.545, 1336.497 1646.107 C 1351.057 1647.036, 1361.732 1648.354, 1377 1651.109 C 1382.660 1652.131, 1404.651 1653.442, 1434.500 1654.538 C 1444.592 1654.908, 1457.596 1656.141, 1466.500 1657.570 C 1476.214 1659.129, 1490.485 1660.412, 1507 1661.210 C 1542.463 1662.925, 1547.413 1662.825, 1550.778 1660.332 C 1554.562 1657.527, 1563.840 1636.987, 1563.932 1631.210 C 1564.009 1626.369, 1567.077 1619.564, 1569.853 1618.079 C 1571.220 1617.347, 1572.583 1617.603, 1575.100 1619.064 C 1583.952 1624.202, 1591.222 1625.896, 1604.717 1625.967 C 1608.137 1625.985, 1617.812 1627.102, 1626.217 1628.448 C 1634.623 1629.794, 1647.361 1631.332, 1654.524 1631.866 C 1662.244 1632.441, 1669.270 1633.524, 1671.774 1634.526 C 1676.307 1636.340, 1681 1635.873, 1681 1633.609 C 1681 1632.864, 1679.844 1628.713, 1678.430 1624.383 C 1676.346 1617.999, 1675.985 1615.441, 1676.517 1610.852 C 1677.789 1599.897, 1674.573 1598.108, 1651.500 1596.933 C 1642.700 1596.484, 1625.825 1595.646, 1614 1595.069 C 1602.175 1594.492, 1585.300 1593.351, 1576.500 1592.532 C 1567.700 1591.714, 1554.957 1590.813, 1548.182 1590.531 C 1536.120 1590.027, 1527.503 1588.962, 1519.500 1586.984 C 1517.300 1586.440, 1502.450 1585.331, 1486.500 1584.519 C 1451.561 1582.740, 1433.832 1581.349, 1420.500 1579.341 C 1415 1578.513, 1405.325 1577.459, 1399 1576.998 C 1392.675 1576.538, 1383.675 1575.463, 1379 1574.611 C 1374.325 1573.758, 1363.975 1572.579, 1356 1571.991 C 1332.352 1570.245, 1315.017 1568.140, 1306.500 1565.978 C 1299.263 1564.141, 1288.563 1562.878, 1255.500 1559.960 C 1249.450 1559.426, 1239.775 1558.340, 1234 1557.547 C 1228.225 1556.754, 1220.125 1555.825, 1216 1555.483 C 1211.875 1555.140, 1205.256 1554.217, 1201.292 1553.430 C 1193.549 1551.894, 1193.271 1551.874, 1191 1552.709 M 2595.500 1559.468 C 2594.950 1559.686, 2585.950 1560.590, 2575.500 1561.477 C 2564.913 1562.376, 2550.301 1564.366, 2542.500 1565.973 C 2533.713 1567.783, 2522.169 1569.280, 2511.500 1569.995 C 2487.513 1571.601, 2474.651 1572.894, 2467.063 1574.463 C 2463.453 1575.210, 2456 1576.113, 2450.500 1576.471 C 2445 1576.828, 2434.200 1577.980, 2426.500 1579.030 C 2409.042 1581.410, 2380.196 1583.781, 2359.374 1584.548 C 2349.950 1584.895, 2337.812 1586.099, 2329.500 1587.512 C 2319.832 1589.156, 2307.791 1590.231, 2290.588 1590.987 C 2276.886 1591.590, 2265.266 1592.336, 2264.764 1592.646 C 2263.497 1593.429, 2218.467 1595.793, 2182.500 1596.965 C 2166 1597.503, 2150.728 1598.199, 2148.561 1598.513 C 2140.137 1599.734, 2134 1605.295, 2134 1611.707 C 2134 1616.199, 2132.273 1621.018, 2128.437 1627.234 C 2124.398 1633.777, 2124.351 1635.778, 2128.187 1637.931 C 2131.445 1639.760, 2141.717 1638.340, 2149.212 1635.024 C 2152.517 1633.563, 2157.575 1632.690, 2166.682 1632.010 C 2202.614 1629.328, 2224.673 1626.382, 2229.355 1623.638 C 2231.831 1622.187, 2234.974 1621, 2236.339 1621 C 2239.485 1621, 2243.758 1625.930, 2244.383 1630.279 C 2246.762 1646.847, 2247.906 1650.368, 2253.813 1659.293 C 2257.661 1665.108, 2260.234 1666, 2273.167 1666 C 2285.279 1666, 2307.247 1664.628, 2321 1663.013 C 2325.675 1662.464, 2341.650 1661.539, 2356.500 1660.957 C 2375.683 1660.205, 2386.250 1659.338, 2393 1657.961 C 2399.623 1656.610, 2412.041 1655.562, 2434 1654.501 C 2471.738 1652.677, 2481.795 1651.768, 2493 1649.166 C 2497.686 1648.078, 2507.233 1646.934, 2514.274 1646.616 C 2521.300 1646.299, 2532.325 1645.155, 2538.774 1644.075 C 2545.223 1642.995, 2556.554 1641.614, 2563.953 1641.005 C 2584.567 1639.311, 2591.725 1638.215, 2596.771 1635.983 C 2599.318 1634.857, 2604.245 1633.532, 2607.721 1633.040 C 2624.689 1630.637, 2629.623 1620.767, 2628.738 1591 C 2628.257 1574.811, 2626.850 1569.494, 2621.366 1563.134 L 2618.233 1559.500 2607.366 1559.286 C 2601.390 1559.168, 2596.050 1559.250, 2595.500 1559.468 M 1192.893 1584.107 C 1190.984 1586.016, 1190.850 1586.910, 1191.475 1593.577 C 1193.469 1614.858, 1197.311 1618.362, 1221.136 1620.631 C 1228.635 1621.345, 1238.067 1622.843, 1242.094 1623.959 C 1246.121 1625.075, 1253.035 1626.249, 1257.458 1626.569 C 1261.881 1626.888, 1270.844 1628.016, 1277.375 1629.075 C 1283.907 1630.134, 1291.812 1631, 1294.942 1631 C 1298.072 1631, 1303.078 1631.451, 1306.066 1632.003 C 1309.055 1632.555, 1319.150 1633.428, 1328.500 1633.943 C 1340.873 1634.624, 1348.136 1635.555, 1355.185 1637.362 C 1361.494 1638.980, 1370.385 1640.235, 1380.685 1640.963 C 1389.383 1641.578, 1401.675 1642.503, 1408 1643.020 C 1414.325 1643.537, 1426.925 1644.045, 1436 1644.150 C 1445.075 1644.255, 1455.554 1644.920, 1459.287 1645.628 C 1468.399 1647.355, 1510.538 1649.359, 1525.606 1648.782 C 1543.176 1648.109, 1549.003 1644.658, 1552.981 1632.570 C 1555.150 1625.977, 1552.956 1625.012, 1535.639 1624.946 C 1520.171 1624.887, 1509.996 1623.893, 1500 1621.465 C 1491.628 1619.431, 1461.162 1617.926, 1420.500 1617.537 C 1392.908 1617.274, 1386.857 1616.933, 1376.573 1615.066 C 1370.014 1613.875, 1364.289 1612.679, 1363.851 1612.408 C 1362.563 1611.612, 1335.488 1607.060, 1322.749 1605.499 C 1299.805 1602.686, 1298.163 1602.233, 1292.821 1597.236 C 1288.106 1592.825, 1287.897 1592.744, 1281.600 1592.881 C 1273.714 1593.052, 1271.218 1592.153, 1266.885 1587.580 C 1260.515 1580.859, 1248.579 1580.341, 1239.467 1586.391 C 1228.226 1593.854, 1214.757 1593.857, 1203.403 1586.400 C 1195.666 1581.319, 1195.679 1581.321, 1192.893 1584.107 M 2606.059 1589.092 C 2602.517 1591.248, 2598.017 1593.456, 2596.059 1594 C 2591.402 1595.294, 2578.840 1595.272, 2571.731 1593.958 C 2563.681 1592.470, 2547.536 1594.266, 2539.904 1597.499 C 2536.657 1598.875, 2531.189 1601.188, 2527.753 1602.640 C 2522.998 1604.649, 2519.354 1605.374, 2512.503 1605.674 C 2483.080 1606.963, 2469.408 1608.193, 2465.052 1609.943 C 2440.327 1619.877, 2427.874 1621.553, 2387 1620.449 C 2364.479 1619.840, 2361.618 1619.959, 2351.585 1621.915 C 2344.508 1623.296, 2333.258 1624.389, 2319.585 1625.025 C 2307.988 1625.564, 2294.225 1626.442, 2289 1626.976 C 2283.775 1627.509, 2275.213 1627.958, 2269.973 1627.973 C 2255.296 1628.015, 2253.257 1630.624, 2259.006 1642.011 C 2265.472 1654.821, 2277.669 1656.147, 2332.500 1650.001 C 2341.850 1648.953, 2358.500 1647.824, 2369.500 1647.493 C 2380.500 1647.162, 2392.650 1646.462, 2396.500 1645.938 C 2400.350 1645.413, 2413.175 1644.545, 2425 1644.008 C 2471.603 1641.893, 2492.602 1639.749, 2503.516 1635.995 C 2506.607 1634.931, 2513.473 1633.907, 2520.141 1633.515 C 2537.896 1632.472, 2559.378 1630.226, 2572.500 1628.040 C 2579.100 1626.941, 2586.556 1626.032, 2589.068 1626.021 C 2608.692 1625.932, 2621.303 1609.343, 2615.367 1591.428 C 2613.123 1584.656, 2613.283 1584.696, 2606.059 1589.092 M 1701.594 1593.041 C 1698.226 1594.049, 1692.776 1599.036, 1689.802 1603.831 C 1687.464 1607.602, 1687.644 1616.733, 1690.146 1621.224 C 1698.883 1636.911, 1719.488 1653.037, 1747.500 1666.111 C 1752.450 1668.422, 1758.075 1671.301, 1760 1672.510 C 1761.925 1673.719, 1767.100 1675.949, 1771.500 1677.465 C 1775.900 1678.982, 1781.075 1681.008, 1783 1681.969 C 1784.925 1682.930, 1787.652 1683.992, 1789.061 1684.330 C 1793.532 1685.401, 1800 1690.756, 1800 1693.388 C 1800 1696.347, 1795.347 1700.030, 1786.723 1703.900 C 1783.239 1705.463, 1777.477 1708.511, 1773.918 1710.673 C 1770.360 1712.835, 1765.435 1715.405, 1762.974 1716.385 C 1758.606 1718.125, 1744.281 1725.930, 1736.712 1730.694 C 1734.629 1732.005, 1731.785 1733.511, 1730.392 1734.041 C 1728.999 1734.571, 1722.715 1738.153, 1716.427 1742.002 C 1710.140 1745.851, 1704.581 1749, 1704.074 1749 C 1703.568 1749, 1701.057 1750.600, 1698.495 1752.556 C 1695.933 1754.512, 1692.786 1756.511, 1691.502 1756.999 C 1689.493 1757.763, 1661.575 1775.162, 1652.373 1781.385 C 1648.628 1783.918, 1635.894 1793.270, 1627.306 1799.794 C 1623.899 1802.382, 1618.104 1806.750, 1614.427 1809.500 C 1599.360 1820.772, 1569.730 1848.859, 1562.209 1859 C 1560.782 1860.925, 1558.593 1863.631, 1557.346 1865.014 C 1556.098 1866.397, 1554.395 1869.464, 1553.560 1871.830 C 1552.725 1874.196, 1551.184 1877.340, 1550.135 1878.816 C 1544.231 1887.127, 1542.187 1906.084, 1546.095 1916.296 C 1553.779 1936.377, 1577.392 1938.886, 1611.500 1923.245 C 1623.888 1917.565, 1649.684 1901.938, 1651.485 1899.024 C 1651.843 1898.445, 1653.793 1897.069, 1655.818 1895.966 C 1657.843 1894.863, 1663.325 1890.835, 1668 1887.015 C 1672.675 1883.195, 1680.100 1877.284, 1684.500 1873.878 C 1688.900 1870.473, 1694.810 1865.620, 1697.632 1863.093 C 1704.187 1857.227, 1710.556 1852.053, 1715 1848.984 C 1719.320 1846.001, 1733.376 1833.924, 1733.837 1832.799 C 1734.023 1832.347, 1737.173 1829.882, 1740.837 1827.323 C 1744.502 1824.763, 1749.525 1820.770, 1752 1818.448 C 1754.475 1816.127, 1758.300 1813.038, 1760.500 1811.585 C 1762.700 1810.132, 1768.325 1806.067, 1773 1802.552 C 1786.774 1792.195, 1812.445 1775, 1814.132 1775 C 1814.630 1775, 1819.487 1772.075, 1824.926 1768.500 C 1830.365 1764.925, 1835.419 1761.998, 1836.158 1761.996 C 1836.896 1761.994, 1838.991 1761.084, 1840.813 1759.973 C 1848.375 1755.362, 1874.280 1742.025, 1880.528 1739.526 C 1884.230 1738.044, 1889.114 1735.858, 1891.380 1734.666 C 1894.609 1732.968, 1897.230 1732.500, 1903.500 1732.500 C 1912.192 1732.500, 1914.652 1733.419, 1943.500 1747.440 C 1949.550 1750.380, 1955.850 1753.441, 1957.500 1754.242 C 1961.575 1756.219, 1981.667 1768.361, 1986 1771.466 C 1987.925 1772.845, 1991.750 1775.106, 1994.500 1776.490 C 1997.250 1777.874, 2005.498 1783.287, 2012.829 1788.518 C 2020.160 1793.750, 2027.566 1798.758, 2029.286 1799.648 C 2032.250 1801.181, 2044.658 1811.155, 2057.221 1822.102 C 2060.367 1824.844, 2065.992 1829.514, 2069.721 1832.479 C 2079.976 1840.635, 2088.879 1848.147, 2092.368 1851.591 C 2094.091 1853.291, 2097.975 1856.563, 2101 1858.862 C 2104.025 1861.161, 2109.200 1865.326, 2112.500 1868.119 C 2115.800 1870.912, 2120.750 1874.957, 2123.500 1877.108 C 2126.250 1879.260, 2131.498 1883.378, 2135.162 1886.260 C 2149.296 1897.377, 2157.690 1903.739, 2162.500 1906.980 C 2165.250 1908.832, 2170.200 1912.163, 2173.500 1914.380 C 2194.606 1928.562, 2222.746 1939.246, 2234.748 1937.634 C 2241.163 1936.773, 2251.145 1931.737, 2254.888 1927.475 C 2263.186 1918.023, 2263.456 1894.129, 2255.446 1878 C 2247.781 1862.565, 2225.234 1838.479, 2196.667 1815.211 C 2178.842 1800.692, 2173.947 1797.054, 2154 1783.508 C 2147.125 1778.838, 2138.575 1772.970, 2135 1770.467 C 2131.425 1767.963, 2127.384 1765.456, 2126.020 1764.895 C 2124.656 1764.334, 2119.931 1761.497, 2115.520 1758.591 C 2105.777 1752.171, 2092.936 1744.384, 2087.458 1741.574 C 2085.235 1740.433, 2082.073 1738.528, 2080.431 1737.341 C 2078.789 1736.153, 2072.733 1732.758, 2066.973 1729.796 C 2061.213 1726.835, 2054.138 1722.779, 2051.251 1720.784 C 2048.364 1718.788, 2044.314 1716.599, 2042.251 1715.919 C 2032.387 1712.667, 2007.561 1698.006, 2006.470 1694.788 C 2004.958 1690.328, 2011.025 1687.076, 2041 1676.277 C 2043.475 1675.386, 2047.525 1673.438, 2050 1671.949 C 2052.475 1670.460, 2056.975 1668.453, 2060 1667.489 C 2063.025 1666.525, 2067.975 1664.283, 2071 1662.507 C 2085.810 1653.811, 2090.836 1650.669, 2094.664 1647.714 C 2096.954 1645.946, 2101.600 1642.475, 2104.989 1640 C 2119.025 1629.748, 2124.067 1616.414, 2118.250 1604.929 C 2115.153 1598.815, 2106.010 1593, 2099.493 1593 C 2093.568 1593, 2074.750 1598.009, 2065.257 1602.113 C 2060.173 1604.311, 2053.212 1606.560, 2049.788 1607.112 C 2046.363 1607.663, 2042.172 1608.774, 2040.474 1609.579 C 2037.362 1611.056, 2026.765 1614.237, 2010.884 1618.460 C 2006.146 1619.720, 1997.821 1622.323, 1992.384 1624.245 C 1986.948 1626.166, 1977.325 1628.998, 1971 1630.537 C 1964.675 1632.076, 1957.250 1634.575, 1954.500 1636.091 C 1948.504 1639.396, 1907.959 1653.006, 1904.168 1652.986 C 1900.007 1652.964, 1862.407 1640.378, 1856.125 1636.904 C 1850.377 1633.725, 1848.293 1633.017, 1830 1628.026 C 1824.225 1626.450, 1815.675 1623.823, 1811 1622.187 C 1799.646 1618.216, 1777.939 1611.448, 1770.500 1609.560 C 1767.200 1608.723, 1762.133 1607.129, 1759.239 1606.019 C 1756.346 1604.908, 1753.239 1604, 1752.336 1604 C 1751.432 1604, 1748.291 1602.864, 1745.355 1601.475 C 1742.419 1600.086, 1736.975 1598.228, 1733.258 1597.347 C 1729.541 1596.466, 1723.768 1594.903, 1720.430 1593.873 C 1714.061 1591.908, 1706.498 1591.574, 1701.594 1593.041 M 1862.767 1616.563 C 1852.642 1619.286, 1850 1620.516, 1850 1622.510 C 1850 1627.183, 1866.872 1629.176, 1874.582 1625.413 C 1879.490 1623.017, 1880.589 1618.226, 1876.834 1615.596 C 1874.024 1613.628, 1873.563 1613.660, 1862.767 1616.563 M 1931.009 1615.285 C 1922.951 1619.377, 1934.464 1628.864, 1946.021 1627.656 C 1965.081 1625.663, 1964.345 1619.933, 1944.587 1616.487 C 1940.002 1615.688, 1935.632 1614.806, 1934.875 1614.527 C 1934.119 1614.248, 1932.379 1614.589, 1931.009 1615.285 M 1730.357 1615.970 C 1725.332 1618.049, 1723.215 1626.074, 1726.829 1629.345 C 1731.566 1633.632, 1742 1629.682, 1742 1623.601 C 1742 1618.408, 1735.215 1613.961, 1730.357 1615.970 M 2068.635 1619.073 C 2062.592 1623.826, 2066.874 1632.016, 2075.385 1631.985 C 2080.392 1631.966, 2081.559 1631.290, 2082.963 1627.598 C 2085.917 1619.828, 2075.531 1613.648, 2068.635 1619.073 M 1899.256 1704.975 C 1897.472 1705.398, 1895.447 1706.194, 1894.756 1706.742 C 1892.750 1708.335, 1886.464 1709.127, 1883.817 1708.120 C 1881.912 1707.396, 1880.105 1707.825, 1875.469 1710.098 C 1871.079 1712.251, 1868.105 1713, 1863.951 1713 C 1857.626 1713, 1845.530 1716.727, 1840.033 1720.370 C 1838.090 1721.658, 1834.250 1723.962, 1831.500 1725.491 C 1828.750 1727.019, 1824.111 1730.085, 1821.190 1732.303 C 1816.049 1736.208, 1815.901 1736.456, 1816.525 1740.150 C 1817.111 1743.616, 1816.920 1744.079, 1814.443 1745.208 C 1812.943 1745.891, 1809.375 1748.712, 1806.514 1751.475 C 1803.653 1754.239, 1795.372 1760.097, 1788.111 1764.493 C 1777.271 1771.055, 1774.291 1773.383, 1771.455 1777.501 C 1769.555 1780.260, 1768 1782.851, 1768 1783.259 C 1768 1784.380, 1771.791 1784.147, 1772.512 1782.981 C 1772.858 1782.421, 1775.384 1780.826, 1778.124 1779.437 C 1780.865 1778.048, 1788.103 1773.782, 1794.210 1769.956 C 1800.317 1766.130, 1805.764 1763, 1806.315 1763 C 1806.865 1763, 1809.607 1761.273, 1812.408 1759.162 C 1818.078 1754.888, 1822.099 1752.357, 1829.500 1748.403 C 1832.250 1746.934, 1835.772 1744.667, 1837.327 1743.366 C 1838.881 1742.065, 1841.377 1741, 1842.873 1741 C 1844.369 1741, 1848.047 1739.437, 1851.046 1737.526 C 1854.046 1735.615, 1856.911 1734.040, 1857.412 1734.026 C 1857.914 1734.012, 1860.409 1732.663, 1862.955 1731.029 C 1865.502 1729.395, 1869.591 1727.364, 1872.043 1726.516 C 1874.837 1725.549, 1877.844 1723.422, 1880.104 1720.813 C 1883.557 1716.826, 1883.976 1716.640, 1890.104 1716.381 C 1893.622 1716.232, 1899.200 1715.609, 1902.500 1714.996 C 1907.398 1714.086, 1909.594 1714.168, 1914.460 1715.441 C 1923.963 1717.927, 1925.078 1717.258, 1920.500 1711.818 C 1919.125 1710.184, 1918 1708.222, 1918 1707.458 C 1918 1704.282, 1907.843 1702.936, 1899.256 1704.975 M 1932.180 1723.239 C 1932.441 1725.062, 1933.670 1725.792, 1938.810 1727.176 C 1943.152 1728.346, 1946.389 1730.022, 1949.188 1732.551 C 1951.425 1734.572, 1955.335 1737.129, 1957.878 1738.233 C 1960.420 1739.338, 1963.852 1741.251, 1965.505 1742.485 C 1967.158 1743.719, 1971.684 1746.326, 1975.563 1748.280 C 1979.442 1750.233, 1983.231 1752.574, 1983.985 1753.482 C 1985.701 1755.550, 1990.362 1758, 1992.579 1758 C 1993.502 1758, 1995.953 1759.463, 1998.025 1761.250 C 2005.204 1767.443, 2036.210 1786, 2039.379 1786 C 2041.895 1786, 2041.293 1783.021, 2038.250 1780.411 C 2029.461 1772.872, 2020.128 1765.601, 2017.510 1764.253 C 2015.854 1763.401, 2013.150 1761.696, 2011.500 1760.464 C 2009.850 1759.232, 2006.250 1757.096, 2003.500 1755.717 C 1997.914 1752.917, 1988.471 1746.957, 1985.662 1744.459 C 1984.652 1743.560, 1982.177 1742.150, 1980.162 1741.326 C 1978.148 1740.502, 1971.402 1737.392, 1965.170 1734.414 C 1958.195 1731.081, 1952.508 1729, 1950.372 1729 C 1948.019 1729, 1946.197 1728.242, 1944.702 1726.643 C 1939.742 1721.335, 1931.592 1719.119, 1932.180 1723.239 M 1836.360 1813.226 C 1824.874 1819.535, 1803.502 1836.660, 1799.250 1842.961 C 1795.807 1848.064, 1796.292 1852.209, 1801.047 1858.308 C 1803.274 1861.164, 1808.427 1868.675, 1812.501 1875 C 1820.256 1887.044, 1831.334 1902.600, 1836.593 1908.834 C 1838.294 1910.850, 1844.936 1920.375, 1851.354 1930 C 1857.773 1939.625, 1864.772 1949.975, 1866.909 1953 C 1869.046 1956.025, 1873.969 1963.450, 1877.849 1969.500 C 1893.680 1994.181, 1898.704 2000, 1904.181 2000 C 1907.775 2000, 1911.441 1997.050, 1913.990 1992.106 C 1914.669 1990.789, 1916.886 1987.864, 1918.916 1985.606 C 1923.676 1980.311, 1928.188 1973.799, 1935.273 1962 C 1938.411 1956.775, 1944.112 1948.450, 1947.942 1943.500 C 1951.772 1938.550, 1959.264 1927.975, 1964.592 1920 C 1969.919 1912.025, 1975.953 1903.475, 1978 1901 C 1980.048 1898.525, 1982.524 1894.925, 1983.503 1893 C 1985.575 1888.924, 1993.124 1878.280, 1997.619 1873.097 C 1999.335 1871.119, 2002.372 1867.025, 2004.369 1864 C 2006.366 1860.975, 2008.989 1857.260, 2010.200 1855.744 C 2011.557 1854.044, 2012.400 1851.596, 2012.400 1849.356 C 2012.400 1845.310, 2006.642 1839.304, 1992.482 1828.580 C 1988.623 1825.657, 1984.832 1822.503, 1984.059 1821.571 C 1983.285 1820.639, 1980.176 1818.232, 1977.148 1816.223 C 1970.052 1811.513, 1965.488 1811.232, 1893.500 1811.071 L 1840.500 1810.952 1836.360 1813.226 M 1842.500 1822.710 C 1836.680 1824.457, 1827.201 1831.340, 1825.899 1834.765 C 1823.683 1840.595, 1827.719 1842.467, 1842.500 1842.465 C 1854.223 1842.462, 1858.318 1840.877, 1860.579 1835.466 C 1865.442 1823.826, 1857.483 1818.210, 1842.500 1822.710 M 1878.435 1826.435 C 1870.815 1834.055, 1871.111 1838.810, 1879.402 1841.963 C 1883.378 1843.475, 1919.345 1844.310, 1927.048 1843.070 C 1935.135 1841.767, 1937.370 1839.799, 1936.672 1834.592 C 1936.014 1829.682, 1933.426 1826.137, 1928.406 1823.266 C 1924.719 1821.158, 1923.359 1821.032, 1904.185 1821.016 L 1883.870 1821 1878.435 1826.435 M 1953.357 1822.938 C 1947.850 1825.299, 1946 1834.773, 1950.264 1838.778 C 1958.094 1846.135, 1984 1845.859, 1984 1838.419 C 1984 1829.759, 1962.629 1818.962, 1953.357 1822.938 M 1824.755 1853.861 C 1815.584 1855.271, 1814.796 1860.963, 1822.375 1871.046 C 1825.031 1874.579, 1828.330 1879.727, 1829.706 1882.485 C 1831.081 1885.243, 1833.685 1889.075, 1835.491 1891 C 1839.061 1894.804, 1843.637 1901.161, 1853.654 1916.228 C 1857.211 1921.579, 1860.550 1926.222, 1861.075 1926.546 C 1861.599 1926.870, 1862.988 1929.017, 1864.161 1931.315 C 1866.840 1936.568, 1875.623 1946.745, 1878.174 1947.555 C 1883.130 1949.128, 1885.079 1942.237, 1882.161 1933.461 C 1881.070 1930.183, 1879.890 1925.078, 1879.537 1922.119 C 1879.185 1919.159, 1877.585 1914.140, 1875.983 1910.966 C 1874.381 1907.792, 1872.598 1902.241, 1872.021 1898.631 C 1871.444 1895.021, 1870.137 1890.590, 1869.116 1888.784 C 1867.425 1885.791, 1865.072 1879.100, 1861.983 1868.500 C 1858.374 1856.114, 1855.668 1854.241, 1840.460 1853.596 C 1834.432 1853.341, 1827.365 1853.460, 1824.755 1853.861 M 1878.419 1854.105 C 1870.751 1856.256, 1868.871 1864.840, 1873.891 1874.784 C 1875.601 1878.171, 1877 1882.474, 1877 1884.344 C 1877 1886.215, 1877.893 1889.764, 1878.984 1892.230 C 1880.075 1894.697, 1881.660 1900.042, 1882.506 1904.108 C 1883.352 1908.173, 1884.864 1912.625, 1885.867 1914 C 1889.123 1918.465, 1890.793 1922.431, 1891.870 1928.255 C 1893.973 1939.629, 1897.968 1950.830, 1900.685 1952.967 C 1906.347 1957.421, 1911.554 1954.465, 1912.959 1946 C 1913.461 1942.975, 1915 1937.760, 1916.378 1934.411 C 1917.757 1931.062, 1919.396 1925.212, 1920.021 1921.411 C 1921.602 1911.786, 1922.766 1908.327, 1926.550 1902 C 1928.360 1898.975, 1930.140 1894.475, 1930.505 1892 C 1930.871 1889.525, 1932.043 1884.605, 1933.109 1881.067 C 1934.175 1877.529, 1935.326 1870.712, 1935.667 1865.917 L 1936.285 1857.199 1932.893 1855.349 C 1929.881 1853.708, 1926.807 1853.485, 1905.500 1853.370 C 1892.300 1853.299, 1880.113 1853.630, 1878.419 1854.105 M 1954.241 1855.995 C 1950.321 1858.385, 1947.632 1862.569, 1945.985 1868.844 C 1945.313 1871.405, 1943.735 1876.200, 1942.478 1879.500 C 1941.222 1882.800, 1939.669 1888.200, 1939.028 1891.500 C 1938.386 1894.800, 1936.318 1902.046, 1934.431 1907.602 C 1932.544 1913.158, 1931 1918.614, 1931 1919.726 C 1931 1920.838, 1930.319 1923.680, 1929.486 1926.040 C 1927.204 1932.507, 1925.560 1948.979, 1927.056 1950.381 C 1927.943 1951.212, 1928.378 1951.148, 1928.749 1950.129 C 1929.023 1949.375, 1932.705 1944.875, 1936.931 1940.129 C 1944.160 1932.010, 1950.809 1922.901, 1957.341 1912.168 C 1958.903 1909.601, 1961.206 1906.375, 1962.459 1905 C 1963.711 1903.625, 1966.309 1900.025, 1968.232 1897 C 1970.155 1893.975, 1972.958 1890.375, 1974.461 1889 C 1975.965 1887.625, 1978.106 1884.700, 1979.219 1882.500 C 1980.333 1880.300, 1983.304 1875.593, 1985.822 1872.041 C 1991.397 1864.174, 1991.881 1860.015, 1987.644 1856.370 C 1983.754 1853.025, 1959.559 1852.752, 1954.241 1855.995 M 1582.500 1873.487 C 1571.021 1878.879, 1569.510 1892.186, 1579.904 1896.345 C 1591.124 1900.834, 1600 1896.006, 1600 1885.412 C 1600 1875.546, 1591.071 1869.462, 1582.500 1873.487 M 2214.500 1876.460 C 2200.649 1881.533, 2205.022 1901, 2220.013 1901 C 2223.283 1901, 2225.545 1900.359, 2227.385 1898.912 C 2239.872 1889.089, 2229.476 1870.975, 2214.500 1876.460 M 1576.500 1911.719 C 1571.235 1913.002, 1569.481 1917.902, 1572.814 1922.018 C 1576.687 1926.801, 1591.153 1924.908, 1596.584 1918.908 C 1601.002 1914.025, 1587.245 1909.101, 1576.500 1911.719" stroke="none" fill="currentColor" fill-rule="evenodd"/>
</svg>`;var wc={old:["ALf8eb6XjQ_dCUUI6xN3BS3ELNf7k9VN9sQfrurU29Nukj9dJeHym52kp5gSEAHRBpqaXRHQUJNbJtoHQKbQo-XXXxrWpfbEYuk1OlrpustkGwgdNbHp_YPUqj9MWBqz3R9mTeqQ889q","ALf8eb60mPUR-Ba7VP7FdwbQIWknqQh8DRsN-nHP8DzExpCY2VzhFDAQ3wHuvdz2w1fxTEM8tvTz6fuq2Us8yl3aQDzfIfTOGE81H6EPdrW5sbyNvojPkojOMmhpQEQt8mHIPGSddbJbiA","ALf8eb4nnp-aUTTOR99NtLZ0vPQ-E2zoFhSTvdxaWtDHcv30PeUZ45VZWBpEB1JLFpNqIwWd8X-hbw6bBMlZzXRZ1Z6R5mun10xQHrxJOISNZUpfWkv-Omqv-NQo4zuvyqa9i9OvpqdUHw","ALf8eb7woT-bWyA_pTVQOP-fK46HhJaEQf61UJo6Yms-tamV7unWRXiWiSYF4ktkI5F25c5V3kiCcHxwhaVJveMjmZrA_GeLCGrEjtqgT713cLtdy3prPR2zXUze-6ZgFZy2HCgYqAHicw","ALf8eb6eXs982n3xIyYAsc7sVt7eceCSstSX0kye53IgL_iIuMZnc_pICpFRtS_tCoTsRIzlBjYAW0LTZin1KLQUAhfdpxhmhDxzTndK0aju-yyDr4apROVp7SfDtrFdURGNLULAUOV9mQ","ALf8eb5Xcs0NEZ24Cbf0FmW4UyHzYViUDtuJMYsKTDEk0Ak6UHy7nkA_Ca0s88-kwiwfBfFGTmrtwWIsApWPeJXdq8FjjbBFMp7KOq0fELCgNBsvVlAm-rwrGvA2SwuecHyB9DgDxBTZ","ALf8eb5wm_yJNBoSGf0IyLkOQSK3h5T3e934BZNM2wtTdnzGEzhHug_9Z_d3qq_ULa-3mQEC9U1CZzuAwPRkitr7jXnrOZqHHZzzUCIKa-E-ncaew-f2y2qYZRYUlRqqjxlVQmEJDvx4Ng","ALf8eb68bixYuiWDATxj5Ds3A8sqdyFTXhT6sLKHmMovqGIRLkL4ZWovXI3NhSXp1lBG1nxx07PKMR-CKq_1_MsrOAYX8oUKVrjvhrMrIsKs2_6Cych2ZEhxbpQlBZWnCn8RsBMm7k5p","ALf8eb4U3pdaJ5cTu5JVVnptoqLax-mzIwzi6eONtu_EH3pFFGJNPKwYXGN8eIF6A8gQs7vSjZzgnv8UhXsmPgYffngP3SRn01a_SkfgCRlmOCmhkHAT386THfwc-KySNiRY3bZE50Onvg","ALf8eb5kKK2Dbw5Rm-m5yIaSMmRd7F25pmqIMAtu5Kd7g8pZgUScmYaflLOtVdFQa-Sv3EeVVI-eguHGwKShqEILjcUkF7xwULzTqE0FYyWa8-riC0Q9LxJeItaAKTk2dj4galiHc5D0qg","ALf8eb5XOz6s4iGBXgHuXEERTxoPMZXeafGA6fEBLSCpoyBza69KZWHB_eL7jSaDdL2JpFmxFL9x3D-jBC4fnN44qisCbfsOnSGc5kop8xZOaWf0IXLeC8nqZmM0rsQ-Y4CqwN6UpijR","ALf8eb7X1NwJxQ6rPAQFd-a63U_KB-Yo2cUm7g4zgC8k8bNSl2mPqqVUFUoN8ph9Gh8LGDWQHSUAKjlCuJ8nA8dg-KQlN-ucroojHW6dqb9j4qXxXsjl2qIna4eeSlj12V5jsfxzXTVJ","ALf8eb735dpARG30EYOwKoUd4gz4_CU2uDCn4o8dJ-S_N3D8iTdzMGJ6XikZxQt0FGW3tZ6uRoHmVmGXwIlW1KKV5pOqR5d1ZPj27NAELsRdiYpPAA3sitlBj9vrymLJfLqCfG7-Cjd0","ALf8eb5m9EHmyMXkRNR9D1QugX0p59c9uuVClqqSZR7Nc_gAJKRiKR6raZ15E9czfRMZlHiJ5qdfix5F5r5BQHDAV4CKfa3Cr2mmGXxPhahmS9a49rDAktMKTS8v7NQsW6hp6Bm4","ALf8eb65O2UfPY0pRa6fQY33yd4aS06PF_ZF7xndjeH-FVcw-ybESFNVmkS10hjREObMRha6X5XW1M1dGkRBd51aLbVYVVV8xacmu2MQU_sAgV4PMkfnyJA-fQssHbq91kbbefSQ8IohOw","ALf8eb5y0jwTn0zC4Egdm3bu1vRYyBnt1W6YrHNl2Znyo_uD8nFKEoKrimjFy4ZgZayGEkgJzQM9Iy1xezHPYILiFic1jb0CalJHNF4JK3at48MUfjhMWXY6SA1mbsYDuqDGwP7jIf0","ALf8eb7ahy5TeN8wIS3sM8Z8Shx41XFSPVGO0r8E13YGKSTzrNv_PYa9saAZMfVzLBredMAO7Xk-O3pwuAKriUeOlgkzQCKOJ19sAqfn6etuBWAJhdPIIt0qSh06MQvF8i6TZ3d-yBsJ","ALf8eb78fOlUhJHpcC88Y1DC94EgvtoESj07DsEZ5etSDrZwMW4migsUUSeFirK2Gch3WZY1sByoHYx_Ui_elx3Nka8DgTibeZaPCgoCPqNVi4wK0tyGBM23GLu_Mw7EKasan8eKx_C7"],todi:["ALf8eb4h86DiBPTAT3VDzGIZL5MevBrT_0TQ6Mg5QPfkpRifQXBH1_A0Jpes0xt6ju9h5coh21k-0Y6gRZXGlMHD4Y59BtqfHdi9Fi3O_LF6ZLGd5PUxEQvkk4DdXc1bpicP7RNJU18Jv3rdcpn9","ALf8eb5VMLYgZvqMBp_EX1dK_kkrWCRxFSTM6O7XSkcUhxCmYmGvDtIalTWF7XVk9Va6MqDlKxD266-jsnnM50WmVJh5vPUY88ZbCv7l3EaicKI_nUArsBwp4eWE6o07wqvH-IAgY9jgl6RJLJpB","ALf8eb5-mjNSi9jAAV8s6_bCxLCNkuu55Om0rbRAKsxddLRyEZMfmPHOr0QXIm0qnYMVC63Rh_PVJhDhaL-8pkXie7sWrOAaLI1wqIN-sjNyycywhl3wBxtqNQQZ7RolwYKZhVIXIcI6","ALf8eb4eDkyxbV14usCSBBcrs9UsRoxectB7ELpAY98BUn66g2UgnnylsQ7e5ptgImR8WhSLZm5ron-UIBuAM5mw0qxUJOtTqBWrS3ZZlNK41XNg_nrQvvmA5V9YYkN32GhrVFx_zkErgqpqEjxE","ALf8eb642AHWPyKqNBVBmkF6OlHaHRS9OpzJZ8kADA6Az8sNpZGM2j-eCydhbEb-2gBuKMONYRkFXTbe33vK8hHOjhzlIlIcR4i_wgfNniYmkovYCdsbJgvk6qs5xuU6iuCw0EHeZACi44QaWJ2P","ALf8eb5FjIr5CASNnjUFBUu5yBqHM8Y8dw2-KuFjngFtkOo1V_W1zgXXoD77sTkNDYJdyjddOG-ue6eWtFZlxxRuqnEdriZt_ZL46qjbZoGnDqtDrmraoiRkPLGUkr39vCWz8SgyvwK-TjIi3TkF","ALf8eb6SWhxxuLdhiEqa4t57UGRWTWorsFOHbyF_3xzINBBgUJp_FJtijyfsjBxFV8MtveeqA2KUmpF_gnIFN1q4TTrFHWiwzDVVNPUlRNp1Mg8m5BzAU94OOOKcQCTjyvs-mdXnLoal_Bfsm4DT","ALf8eb6xhUpzziDJXBKImHDa9BtveZ0QyInVdvYYvwhxvyJoF2QrzzkOe_JixR5Wwpj4JGYq6wUg-_kHbz50QgDysvK9IBJUMJOm3piFS_WTDyDkVVyXmSKuTXzx4-TloruxY5g-WeWJH665Ao5D","ALf8eb7oDj-J1bDFBcF9SqGvmsd6lFSv8apNEBAsWzmmk6MQg5amC0x5xFhMYAOTKX5HLep6KiYpex-Bel0mIKqlGjaX_bu9iV2qEYJfDA5ZEmuUTQ3e1L-kptbd8Pzi8hyVtBE9be8Cf2IWEwYJ","ALf8eb7asO6Y8SDZwvbz9HrPZYbuqGLTwBKXDOjhG1Z5DMafJMHYiEEwENvFmBzMD68ceCghSAoDWttF8Z7pEzBqQ8tW2gMJH0jMWycQHf9ZuRseqX_K2YLVS6U9Sv-_d4680-nm3o6GAnSCiUU","ALf8eb7d4Xlutoq-jrP3oHGZ0yYviUCkN0vHrJkn-4TcHGPhJwKG6UF47pxPWsiADIzoHMsOTOQ25ueCpDAZ0B_3tsjb6r4HBcpkTeb_bwgkRc2P3Lw4GAXlmLzRHNoPjZxHYTLdMx0y18uGoWgj","ALf8eb42bgo6Fz9ZJwgd9xlM_g0AZeL_esW8l4XEziKgsmLQKw_cZjvgpcASPw_sCkZSLTgk5xOYjs63vx0YZioTzkb0Cqks7TtDL15ulOCUFAIPtCtQ_wUIODLv6-snJ8jA5InN8nZddRZtlQc","ALf8eb5hGde1d4jLrvdfx8gmJ9ChxPWguFb1BgPLgZSovVkE5SGPOo8N8ZaakJuqEePuJjP0sQ6CeajTNHvzSEnP8cWHf0inrCjTIfVSw1_hO8W7T2F5xJU9lbz7fAA8UnCy2UfuVZc","ALf8eb6ihEOyVucPOlp7Eg3ARunniquyWxYITPZMH4fLWYacI80RVaeBRmyNC5ledED5NhTCC5HotVnDTOjbui8qb6DeXrvp9QjPdH91Gzo1XAB0Q96whKZ00ubzlqlS-67hCQWJAGd1FUVV-OQ","ALf8eb6FV8EhxZv5lHF9unuMzEMFmrZEjg9wKnJGTj3qN4KsqEbLF1G_72IjoqygZeLAVTVbY_icGfYsauwFz57CWABXXyYGinpTGs57cIQPTUh1FyXQJq8l69lCURqFaffw9qcl12PO","ALf8eb6pTScns7lB_DaRhuvYCANxshSmob_xIMFQRWIKkLGbBV96wwmta_8i9wB8YcfFq-BGGeBljhOCIy_6CNw9-z2mv2YLj6UTvjI6DKwR4WI6yP8DktUWAqLs4t6RheE9IvQnjY23A-0rZu6G","ALf8eb6-PQGbA8wsEsouMZEzOtL0VoQs4o9k8ChLN-buBO3KsT-TuYmVhTj7wMOkNQrts29AP9WH5TXMC22N0_-lxeQEnwHffr4yLyvGWSqrO1YVUBq6t7cfltN76fNwBqm_2z7DnNA","ALf8eb7hqLzbMmL5tNIcGOv2-Cl9Sryrz1qlH8-eGzfBquEPH5SrBJHh-EMyzl8zANIRT_02j0yK-LwtyqpWw1scF0E8hcFkIFVFHyvN-qz2ZsdFRJc9OhjvMYXgPv3r8w1GpFvIHAXwnRWcU6g"],lisao:["ALf8eb4s0kLX74nSSbDh_qq3qrBnuS96Cmoni0OcZSK_iB40FPb6wLKTwDQcXiLDGhRG7oHVmnXOcs1RfvaqZ3wgqdBx9CH2N4ZFt1rj5i1HxAHU42iujWstBD0kbRytBVANTodb2_TusSIzdWoH","ALf8eb5VKYQZY8x2TtjF4Ps1AepXpiYA_n6P_S-dE5TM7-dhNP0pHFN0Al9MI3f31_tQYUoZuXxoQw_GBpBziRXccGw_IA63Dh6oTrcG0UzYMxruIoz38gRp8pJco-fmbfwwmFEzJXSkNaPNPw8","ALf8eb5tANhtVX9QVx0yBsrAOQOrpksg3wOpx_gcHrX2tnTKfKfT6qa1MqcK-d6FOEwK9_IOSYJcgDMBFj5JrQ61ihDkGmXjIsPnrTSv4mh9Mhhyvt1ajrlHTvVylh_WzJFjy2utvVNv","ALf8eb7TciyRy_dXpZlf7l8zf047lT4otHlvlfvC29R6SPhoR7A22nq6YIij2Dzz7xw-l_e0XN4Am4cZQK_KoENcixqVSbfalTqHvg6_gx8OwSqOw51IVtDKEK8PaqZmDcnk44UkpV8Q","ALf8eb5zZ3QDH5e1JsHu3dxQgfpm-7stQJmn20AHKlRXcNZgSNItFo0jwAgCLamYNQIc7pN-aoKgF8Qc9OMF0xRKN6TCJp1GcUoEJi_RooQX0mGG0yHo1e4KaxXb3lOtUZREklIB_bL1FKwspW2s","ALf8eb4q0hDahoBINhEqviHPzNg_k2HR8WmmEYtsvMxB9XFf3bIMt_Uzih_MicUltJxHHE9u-Jnd_VTNxikEd7bMIMQzvuMr4CQpXsYwOaP3gYZIIz_J5UcJFvt7OgohssHX51g1Y0FYkYK7e_L1","ALf8eb64ndxq712iepAdx-hsme1vR1hJieoNpI6ldCrBZf1BexJQCHBPH4XVUPMs6XWwwWuJr5spcgvVW5NXXaKcFU8YkCun7ZShaQOr__EfCiPAn1roseZ_yokQyvnaBSLyhJJleOtF-rynHIE",null,"ALf8eb6sDyAu3apeKVz6P8w6WJNUNXboKcc_gLPXqntm6ra081oDix3klivBiOetdaWBVs7FbQVxFeiq7z4i4TAingPWVTbRzBECVV-wwJNq31HodyFPSpIwdSgK2lB5pNdvSmsMDk3F","ALf8eb5QSU3-FP-l-nYGg2lP1pca37IzP6cLVW5f9dLaHW2fIpmtiDa0v6ByAyIp0j3frQYV00HJK-PKddsTFP0fMR4HzlDiJf9yVwxnr3hzpI621DogjpUYJDFIfuUeCrvwaBmTw6jz","ALf8eb6ygLWAQnLzOMYyyP6huJSOD5BbDU94a5aya0m6lSw3BQ8WWW_SX2cnzc9tywuwh8s2TmG5RY_goYJbRqvpAZ031xvFwyDG4wrz_a-NC3KJf3Xhk3RrqBX_FZzsDtdm_VGQst50","ALf8eb7UaO2eLIpS9sXac9GQjVEMW0VowjAa45E0AQrq3JMWvZvkkR_TssDJWpnzUwka4jwm7NyGPvVRi4fywk5hN_u22l7ZqqkC13cwOQvyQi4fe0PR2Pjo55Xrut7ZeLxFnclbvwlOPASEDWym","ALf8eb6THqwPr7JsT7IKWMItfkbX-MvFq9xBgcUuGRyuAi_-rEk6r7HEhxDwFI6gXVx6iOTnOmcs2wI2inxxfU4g63lTfF-g8i_ehFEgd9hXwbiNNPGx92UpxSniYMBnVf_SGmtz_nwkow","ALf8eb7auLxBtemqZNY6PZp9Mgci1SWqWAlrHIzWNQZU2PKcKcOr6MG4EwMp1LvBiZMG29nD7bSmAzM9ZIdN66FDL21LZp7BTJm7o90ODsxhRmUHF01gSUIHGdvJIO_Xuwrshqm3qIc","ALf8eb6GRG1w6VcISyvhaiWNIrqMs0m4FT8diJWBV-4aVMFDWW1QmIAdva4WGnghmUeiWhSsqtUkFKElJFUp_etXIpChtSWKgyaUBsoVSy-A6nC9C2RlFnFOezoGZLkT1EdI7qy8VLLUIw","ALf8eb71LWmiH-X3StoC8ktaAmUv9udXb3K_JgXLl87jflWuyyCrVh2PhuehiMZ55qV0DNKZbTf38gk6-Phm9xfDZddHU_eUgiSDx50U1RJn9GzaKfBeW8zdzFoLd-j9phkHDFv4s9W_Zw","ALf8eb4uQAUVvfhF_hiJhcir_xRxsFfKLj7C17X42IlXfqFBLrqt1nX5HkA3AlQKRbUPHchnGTjCKUJubSTmte1rsWugHdBm-Hpk0Llws949oJJroZ3ivMzC78N0ulP5R5ZEkqhwLRem","ALf8eb73eV9SgpmXyiisXDjC5mwKBnRw0YQkYbLz8HD36gU6bm4QJUutryj1E3I6-27mesjuTcBSQ041VeoSn4gX6_WmEJgHKpfvuj0oCw07BkbtySZZnZFcJmNK_ulJde_ejWCCv2If"],meia:["ALf8eb4oEjYdTR4v9OrigYcdlrHRI_vuPH9Yk7AxeXvuZinQkoFBUSm_sHMBODNuIQ2frje1Mpzc16Xp8pCBI50XXxPqUq4aff5aboeFUEiYwscy_SfeAVmABlIEjT5mWZjO8q25q1Yq","ALf8eb56D06bn8orAnuF-ABYHJKknDF2wJK4Mi9uNPpiCre1vNWUBLiBHaw1fpvTsV5MmmdebuJIJ-ui26cE4QpombfrAmKEU5OT5KafKYq9D3vQs86HvP8ptkWMKOMs0-ML2hC0ftVDYA","ALf8eb4rmHWmZvO3lJzcDRg0SHBKHYL2ZLO_meouNZfjBE8JCjseKQCZyMEAZhy-fCcgbsfbziLFo5sgIe3CpjQ3FLV_BHb-iO_j6F9PuPKrJ8G0ekdRW3dReaQFJhiF1O8VniVBE7Z6","ALf8eb4L8rapRr3DzB-dP7f_ip0_IfSP4HQBu6mP3GAYwMCt2O_fNcoQ65QSnBnJ-P27O-X9ZA8ijxr1G9HYlT8Nw71RTLH1vId34Ep1eBV-ERK0St8wzZNAtcW_lNcilw7q20ubludB","ALf8eb7yGvLSrEbplWdThsZbtnCyUkfUQoQxCVeV1KzCmB2j27mZAqARutPoww0c-fYXBITy1QNfSk4eMPt1hDpg3gSkii4fxjn7VfsdfS-Dgjqfndfbv2VbRcaPo6BJMqkIZVEec6vQ","ALf8eb4WWUIlQ3ZQ8m27Xfr2y3_k0WVjEgkGc6bYqJ3i4JGjWeeNWENSHhjp1YrNvXvaYshV8mWu4E2WGhF2rYSSt8DPsbr3PdKZQeGCgrjHAcmtoSY05yhZS__SrAnNfJXe--Iy0Ua8uFzUMwqV","ALf8eb5FLiiogxz_Db7l6HN_eQArK0yZ6DTeEYHgxZRS8IH0V8b78lDUq7CZqa6ou9eBMzjFrWJY1TRvMbLC9N9n6g2wlmmiG8qjn4Ki6kf8dB9CI9X_SkIKvkcFpmm5RoKksbUZoI8","ALf8eb5TT7rrnNLjBf5zAHeLvIlQskjua02iU5J9LXnYzP41zTxKqC_48L1F7LNadz94_iaWF4e3n8UceQY9L5vG_Uf6PLJe5oQs8a6czewMb7GM_x02x7rfTPTTDgFjw_MHAzQYAZrVcg","ALf8eb56iehc4OhehgbIJ2e9bcQJ74G5PWHKqTg9dlVbR_-N2nffYiXYQDHc1KQ33e43_RbLAFI0gZdfeMJKuL6K9Z2jwQYfwZmL9pbXL-vDDyxc03-1avDS9016hRA1vs1Sg-Y_fWVf","ALf8eb771ATPucatBxUEt-VPW-bmJro0homW50zXjZac2dl-E2DI02khE4TBylBOu8RFjEgNLIRcUaxebe2-Sgu1Qs2_mQBnDUbvEv0VDoTu4XOEjsK6GZ4maKT_0-EChCXS7_kJQ7OtQp1ICZsG","ALf8eb5Njvi0j0-eJpw98kbIPdSg46j2vaH5emzG2-pd1tpGWaFsGhsoYGmDKe-pgqSQvMG4ziyoUsFZHjSnSMGo7cW2vM2oOfgRQrltJJKfFmgQuwmpcxcSv9EixbNfph2zTA8As0VC","ALf8eb6omavlD8FkdxYoQR70lL4xFDgz_NFfw9wvtkn4XXsMRI2YxeoUGuYNWMQlI1bAXGh5bXwcrI-Jg-uIls5ybjoKJpaUhxO2NQ1QY10_h5JcEc4VRPI5cIDzYJm1OH3w6yzJMZ2Q","ALf8eb4usm04SV7fjhUfuDZ7wQ4ZICKtvxc4ljy8SJw8R_d_Ors3u1dvS8Hq4NYyAXY8ZtWtK6k6Q6ozFqFM5AlXKFdZEhEYEbvaykqDGC9iAndyD-Brz8r1uBAVckCzzf30f-0CD1Qf","ALf8eb6wj40CKHfLNvFt3Y4aZ1Tdv86CHabwRkWFAWIMS3M2KoFU4jDNB-Zlicnd05UYHV44-6xTrL9B13JuxCjRo_VCUu3gqd4OWM4oy5YNaq_5tRgaBbLegtJAHPmYpID9ICdJ9dg"],tasca:["ALf8eb6Z1UXCFCU50C5p0etv654aGW3UqhRF5iK-daK3Rh-zXnPGREtyVSbklYVBgWr6NQ69lhHqL0_IiLhIOmm3SIeqGghskVVYcmE5hpeIXP8H0vN9WlWSFn2fjfg2lTy1wTGZBkgR","ALf8eb5y7OoE-FqkjIX2wUWF2E86zbuBAvbMH_n-y4eGzVFSWgw9MdFCXbxF6hUi6RzFvHHQkJ5oITxkTiLiaPHZhY0bFXakIiZg72UepPb8D18SV8NruPv9FQeEIrGGxCgSyr4TknVv","ALf8eb7BgSNmcT2NduJXwU59LbkHvEI1RRfediWgfnNNSG_hAxN0FMD8E7de2ZzMqgu2qvSxA2Efs-jf2UzxB652Xn0jM7Pm-haHJpaUSpIzuiucW0NQKQ8oGeWrlKd0K-JyBJSxUZk7Pw","ALf8eb50b9EyXN_9TuNd-ssIfNs990Ct94W296qa3I6XJ8_8vaz48XXXveBxxbU-LmIvIhu2BfBwLU2KVy8bFJG5cR3BcHXLqLBLTmvzyXCDrp9rXUElCyH8p3JcFVv6yG0NXTENf2MN_Q","ALf8eb78Idjcy_Ov5MNyc56QTBmgCgDMUFyDwOpqvDxbPUbE8ppHFMdWBYeniciJGsQt7WY2_WP0rVaXWxREHctzbNv4lratsoJEBeFCQqynnNrSb7pBrvR5NZhJdfmkVqtaZhl_PvFp","ALf8eb79WTuwM78TWDLSLpiNxQYIwsJyK2VNybus4MK3zUtXz1yK_QLUGgqe8DnCKqGa8DztVjF8WMDEH_9tW5fEBZCmBO8uLUPyCjBlVlq47BJOypX79-Yyxe8xIIa56lsqTnZpV2BO","ALf8eb5lA6735hQVKbl32G16IYPh5Fqrg7p3rAgXEDLDh26Xpk3vT5SHhU5WeDgf5QQbcOCLf0r9AzzLhQirQle-YsW5c1UB7m3UTj4bkb_94ZdTJWIKedSgLimIDvVb68RdPvV1WFaH5w"],galo:["gps-cs-s/ALf8eb7EDQCXfD3h_bSpdv-x0RqO7XuvD1b5lqgnkEmlbnovbUc-7Mnz8a5oKDvUEsQ8rrb2ZUFOdIlpLAi6QrCTNQbypYaRKaMgyI8uZlkgTU_i7mpLyZANOPqH_ybfCdIjm2O3Cl1kqP4Bd6OR","gps-cs-s/ALf8eb4pDSSDqKg8oQ2bqdM4w5OGuqiASmedh8UEjzPtocDUEFRqd9eZw4ZX_FJGrQNFTmTHlNHtPhVzMaW2rv-CN65BjdUNMcJB9tkTY5bJ79g62I2_yF1g7YqDyR7VXdhHCDBVp4fL","gps-cs-s/ALf8eb5bbmJiU9_p1mTQcnu8A1BmocdUFXFpmJ29VwKp0OHIHuaWoInxSmAoNUAc-zYoNAELl79f6MlgVmWN-WutqEWEj7AxoLHX5QtbR-AXf-NMPw5CwxFQ0Lc_MmxXqir6PRrdJwYLDkCMz5tu","gps-cs-s/ALf8eb7Y4cDAlr-3pzd-Gk8_f0Q0fgiUsx3xq40vbAC6iYJvxtOBA-hP5mcbwqtoxhCGA2ARqp88vAIFN1zQiJA5IZkvcDMpcmxhpSJzu42tmb7E7rg-DXEqWKUtXQvto0of3_phoO3GDA3zL-Bx","gps-cs-s/ALf8eb79McPnZ3BvKUA9IDT5iRHgAdXpniq14mPjF_sRJtSBstvbGFe40h4vzJsLrhpNPF5ZIre87hqT71eiN5C38CNkXfFnH2fTZjrtA92hXjRripLng2cc56Ota_10MCzFtmT56ZlnOL0xJyU","gps-cs-s/ALf8eb5ESssb13Frjhw4ZeRcEO-pGgOM1wHtetFM4PZ93lWH3D4HgVA9AEKvZQ0ZQz0yunrx3Jm2T8Mte8a54uFacNRSvblt6fjk0bWc5375i_ceiT1klNqEqGb61-oRuzyiO-iAo_NGkN8ByjFb","gps-cs-s/ALf8eb6krzlKUasD9uHoM2Y60KfcGXg7Mta3aWknRW6QCdg10OoFuS-gd28St40_wh9rpNhrVt_BaTI70EqxgrGF5nxKctDVgu3U2NJVk4OxuXWUc9vfDxHABEJEMQciMAksFQTqGekfRQ","gps-cs-s/ALf8eb59X8AbuocutGBLkc5_aX7Yb2lMs3T97yMzWRD3MemeZSeBYuSBLw_mOPYBABm7DM5ETX3Qi0jdeYiceYe8ade36AalCBGHl82Wlgq-tcKfHRCTXQNKNZUZBJXLsdBbaoBSl6snft5Kw7Y","gps-cs-s/ALf8eb6Os36Xl_demfv8uozl_mQuW-EUwQ2dwCB_7qUquchkt1c9Ww4_S7H7fpFvZx7pf3SpITpbRWW32aFIOkbfNQLoIvqFCUS7yg8Y7nmHkLNMmc9LZQauJ9mnk7jusdf0degD7bzwvvTUNhY","gps-cs-s/ALf8eb7tJKvEtvOShngnxH9CDwxJHlArnjPMG4-V8izzlV_S4rfNSF3DBEsmHUpRYqyiNFyaRPFh_r-p1D3AyvxEP2jW7ukSTRHjAXmStIrVozB2i6Iy0-jbHSgdZxKQY5GOvPzedMiW"],eduarda:["gps-cs-s/ALf8eb6ilbXgw8EBeCmyEW7-fmiL2Si04Grsp4z4TWxv3KDRsAv8xts4t-fUPuBRWI_D_Aj0OZMNH675IUy914rgfKdniK0uSPbQODL9Dh_I6_U9BaIms6jjF8lFtCCB3CYN28kJFLRSWB19PNRn","gps-cs-s/ALf8eb4fd10R5ZLJWTtRKSNiFksKMQa1PIe0pfyvoFKc8HraK3VYT-Y_l2IeiNjrh-LB0YOYu6QyGpBicQfOdRfS5bPkfJt9jp-bq_uYWHsN5vsH2Uk3l1RSfVpeyBws0EbgLWsnl4JP4W2bTa4","gps-cs-s/ALf8eb7OKWFmAwTj8H73w_X6zepRUSz5ksU-V0efPCEuKb1Q1rIBSfdvC1eeFxnpXrKuuNbisvzd4uO3mIXckzGutdQXTb4oPSnuhqjwWdIvIlIyahMXVfS9z1d4udBFXty2Ol_wOwY0uinMPCxf","gps-cs-s/ALf8eb7l8FlBJ029jl-lmkI37c08Mp7DLI3mqoAD2PL_ZzprCLlCZyMvfurf7SGNogEjrkLngX20LqPWb2nqY-lWP6CqCrx5N8V30mcWy9qy_ry1vex_5ePSvtB1kfTl0e4e9P2eO_QPVDGNpjc","gps-cs-s/ALf8eb65ZSG6sM5ze00dFvSeNq7c_cfJznK4S2xbayrNeVEcwWkkL44tOOIAfnkSzbgYixY4V_rJPa-rK2pZNsQHDqt9fe0sEae7N5Bkp2dte3_8Qj_s1mamVu9P5q3wcYkbvND6cew2","gps-cs-s/ALf8eb5XuTuVR7zTC5iWEhi6S_WvQIwl2LgI7xJyzhNMgpZ37DUgB8wTytncE77PJ4VKhIYtAjQxybW5tv9mdeWWRKD_nFFrdGfIGLZUHsrw5Bl0G8IfCaLd8x_TmS62HNh8EbQNhvtYD-EvbB4L","gps-cs-s/ALf8eb5WDJ5Yps91Vab7srP0lq7S3gTEW0ScDKNAkA2QibARYSU3athXIAlyFTVcqSEo-u9HhM6kzgNNvU62AA8zp4kli79eYcqicSsCmiwvLaGs9JervJSHEJh77FHZya5RmLYwjChc","gps-cs-s/ALf8eb6YsFQYWMMYTHJ6bmuz2lIBHojC3xYy759wLZ9lkLhOk1qSnPluaGHOZ1uFOZ5PEaIO3J8wmTj913WfeNfaK-zABh-XIkvIdHaw3U21peCZYTxgF0kpcEvYq_2ZDvFHMOp8G_rOQg","gps-cs-s/ALf8eb48E1wyiHqAP7t-So1izL8oteWW1sQcnot9usPJymPulitNtdDuAHyn7rTaREQk5zFrnG24ekqF-NwWawS4gzimnvZamYzODFHpYVWbE1SMrTtZGMXj6AiqlxC3qheLAAqAZRw7s4R8lxBf","gps-cs-s/ALf8eb7Ux6YUD7qm9w41vLsm1G9Ihf0McvC0zGnPb1VRo5P91zNOrvyf1jNzDFLlMJOL6jq2JcCOtZQHd_p_3IQJ0f5Mp8lSi4GhgaWqdIeZ7iIBJ5cWeJrzQWuO6JmDzjZouW9xiJVU","a-/ALV-UjX0QBGtOdzrAAghIvX1ldrUQqfR5jTki4JY1Z8iqS5lyOdrbDZlTw"],sd:["gps-cs-s/ALf8eb7F7twiCXbR5kJ-ojLtHAkiEcXRU1JAAhuZClXQidK9PCoDtJ73ItYVyP-LlzYJlGbuAlDoya67btltYIo3G-Dm8TUANwgVEmxs4z5AY2Hx3NaduEOCRlIjYcZ9oLUdUySpZk0mKEOxK7xq","gps-cs-s/ALf8eb61FFnlatyEa0A1csEUk6TpG6TO1UnPP4c-_wMBYH96IGjIK0II7GR0PacfCUAfL3XqNE2feZFqlg0Kw-K_Zz49dXmS02Bku89gIT5TkH-xJDmNOyRIGDihlwWlUIAKl0gP3i4Ety6loGbo","gps-cs-s/ALf8eb7kSC9KhXpptxZVnIkIMU10-vkeeGIHoacbRYBiifGCAQ9hjTa_8KV5508C5C_qND7BNLAK2cB9HlogS625UxXBPkdEK_l-sVcRQf3oJxEw8qzakG7RAPoCAHez1Q4-EJ1rc-pKSg","gps-cs-s/ALf8eb5liih48jkcHfzN1DuuSJjpUkjLLAHtROk4EzFW0XFuvPxytV4B118i27S_Tp_qcAZ1tdlMLdmYJmcpRfysJBIeXOff8ZIlTMwRQSUe09rwQX2FkVDHp23HTEk-mTXWuXhRTSu1","gps-cs-s/ALf8eb7fLPtxUEVnLEbII3j9McT5Ribiz2aJSfDQuOW5i7EyAyLtgtRR3SLDi0WE89EuykLOhERChjxsq8FLRnGfMGyu-l9aT_nVMuPO9H7gYGpVG19pqQxarJGIqNFIJzriw0yrW69tsnlJk_3o","gps-cs-s/ALf8eb5ylPTx8901Xq4-B4bfuB_G6DZsCPwB39PKuPXg0MJkrmKA0OyCd1nwTP1SC07mKoM53Lx8xmZbg8MDnIWiRHzGdc9S27LsRJ1l7gkaWUZzl4NK-odzDl3qcyqOx32VaEGw4dk","gps-cs-s/ALf8eb4m6xsBP-njTIKd-OBe5rMcCiWzlej-8-nT2v_OpQ1YOUO2yb7fjZx6VzGJmTBQJQNQ1-P3zNXpp0Os_a3re_w1M6Lj_GlKI--ZTUkXbO-C7fYGvXXnRaO0eneGJ1PyjbZyIJN7","gps-cs-s/ALf8eb7E5dZpMKXuCjkn1t9kIP4xxnTCp4NEr3Um8RBfDoMfJI712xPF_bcUGNLnQBOIMJ42F3GbVmIAtvATNcYkmDk-P0v0WsLv0vyoZVudjIiUvXBKt7IgcDqkPAoesFxcIFCdVqVgRQ","a-/ALV-UjUj6L9rJrufamjHM7ZOXqAgDQcFGrPExL8PQ7pa5_fr3ECy0ac"],hm:["gps-cs-s/ALf8eb4AzSJC9lnle9Kp6eLU978Snp4Wm0V7EPMls4hlmb1FZMu5BluX1kyaZONvB9vrzJlgwTLnl29Lszy11MbhfzpjPvrwXbrDulxFM1euXB6mqj2ofo_LZAMtSnxSZu_HX-rgFm_tDhQqGSSC","gps-cs-s/ALf8eb7ofZ4AjZQ0zr1p6JlJfysLsBuvO-AWXTn6R2RJbE9TvYz65j8y-0w43V-p19tbmhwF6qcQfOyGzRUx8aXVpSaMTuxIE-pnlO-iHuukBoKcMutJ26Trs80zTwAY_pPIUK5fPnQ7V5bBMmY6","gps-cs-s/ALf8eb51nSQRNfhbbiSRI0IhvuI78Lh19OeLwH6e4sn-0jRjrmQyDRzQEfY5LROl3skISkjhavqI-zwf9dsThW9zZQAucSTs1QAf72uhVReaX6A8ECTk70t49x_0dMUey2VkVHHctztDRI6Dwqo","gps-cs-s/ALf8eb6fghImMFR_r6tdK0DgiCbYQdER2dAherkoujrArOR9RjH3foVaCW01M51jot9jDEV9TeeGwVxiw7PX-5XxkNoiKDtW5o8_wIra-07HA3lMzGvfEd7WugSI1WL6uKw_nxWc_Hdj9nvWJyXz","gps-cs-s/ALf8eb615SRvraHHds19KntEiPeJYM885oRjYKVirxwHisiSrkko_fIGTn2B1koCOzJ6Mgm3m2oI07v6B2kAScfOzIhmeiG_Qdu-rZyvrIjmLrfv5kfw2vX1Xwy01zHlrBOJDNZZTTVGiQ","gps-cs-s/ALf8eb5ESrd1BVZjQJVCUDnHEJjLRTuKJc9mh8hh6OMFv4BPsUn-GBed06pe1fpk_UDMBj5ETvJuTwEm7QyeviUjDHS1oPseg07dwhynJaKUkfqgVU3HGUnsKYNnPKOYdqQjvIzHFRSV7IwF3Yrt","gps-cs-s/ALf8eb6uNDbc7BaPqAKj32DUuCrg33_53iWXn7Usb0RDhNGwNToL6acu4gfiCrjm3Y2lRUqMS40y5wp4ncN19AjKmxszDwT5fHTb2JZIya1XOqpwnk8tgVSmuMH9uORh811-I1mR_7eesh9KNr8","gps-cs-s/ALf8eb776l8Va2PpkAhzkDi8i_QF2bNGEBgCOpCQGALWLT07opit0SDT96LerlcWTbWul9FuSK9bprwIcPAtvvyJPo8bhRITnH2aBEczSLQit-c7XTCcLVfc1ftQglkR7MW4vMWIgQKB","gps-cs-s/ALf8eb78uxx1NEAgNoCKYZWTWaD6Hb2-Rf8fMJ--cOk0M3_XuMlGmQQb-fEO5cX3yJpc_JbRJrV8b2wb48jt_QJ2mEQmjt2oxD9Slz9GJ1BECVHPAU2rGDeC2qHF6ygQcJ5qaS-m7WoMfg","a-/ALV-UjULe0dsmGHUkAcQVT_Mp9qE8ZpOrTDPATbfJJHAuiYI-G_rRDDqSQ"],lara:["gps-cs-s/ALf8eb7M6p2xBcPBkFeutf7pWeJgZIlUvUiEZslwaa_UTcyjeBe4lexfmB5FGj-6HChd3uM15qcfO_w2X7uFfDR_BbL5eBfSgINUo8ty1V1A1h-S6ZdhfaVfa8s-STHsEjEKxBlnu1PRIkeGxZMs","gps-cs-s/ALf8eb5a_LkLIs_NWR0aPuKkoEiGXDtHOuOolK26dIzB-Z8bD1QAw7_9pzOpimtWLaNUOYCVrHTSedS2B4hk4rnRdMDNHgQ4Xb-DRPcGNQUzH4j9i5ZqqzoEeiySnl38uqikxOEInLKa6ejORh6n","gps-cs-s/ALf8eb5G4hy00DpCYlOBcRIs1mjo4zxFtoDUsNSLcEvnIvkx_fZeA0h-5OvhAZvBfgbcbgyBr4itQCHiWi_f1A87SC9vzcB5w_UL4bT8g55AJFYwB1ETrKaf_K5Uk4caGUYQSaZD3MD13QnRHd6J","gps-cs-s/ALf8eb6hP8KwKDQGkD79MJx_wmplybFsZXjeo-Qt2GG7mJaCx_eEBe2afrIHeVJMh_zoVecfsCjMIFMSqVlcTtkJKUHjXrnMMXC5xg6fDh7JDnumdusGlvVUUHa4fYYwLONr71aho50A7EzZokFp","gps-cs-s/ALf8eb4hiAXOJqaQDa89kX12QOj72rGTJM4D0d1SFtDsNPFfOc7F-V-cDSwMZ1-Iq7kNE4p3_mGdLRfGZyPV6ygFtwpIpDN4AH0mZ1Ypvbf1raXkPjukfrmkat6IUkf5aMMs0tVzjMXdUQ","gps-cs-s/ALf8eb7-3U8WFwDcWRjTjhAaG7lJfmdxz-Q0MA3WCrQm3sESS_eEWlfOLfDDAnZwzfVsXtO4dNVX7FDaWrJHSFdmptzfx_JT6y3HhNmeAswPxtoNmz0HiZIdQhWbe3U68YUVlgO0VDPi","gps-cs-s/ALf8eb5OH8xcI0Jo-PnseFvTH2elZneZTs_6n4Zq9UohT0WsVRPbMX2rUIk_Ns0HGeR1DQcZIcMllJDX1ZphG6TiuDGGKJJcIpZWPp9bS5iPtt62KCQ2v0ne50bknsdOA1_qgJPNVf2U","gps-cs-s/ALf8eb7pi-4xAfMDTQIOWCeOW3TYjBYTYOabAPsklOLK2cg27t-itkiKFtmwBv2Wq0__GoZX9_0gwwidKD72fJz2vJw027GbdStWVAwiJZiM4TvaiUZ0V9isNJATJ43Zg-vNZq8cXW4hBA","gps-cs-s/ALf8eb5v3tbDRoLBmjCDzs2G2fuzYUG5nSna8bPtgeTz7eAK6MpMGT4QFqfDywx6ute3zVH3OqeXuknde3Q4bx8TQWUDDI42Pi8fMFmQlUlBlkc5ajSl_kXKRaG3ihcTIoR1QoqedZuS","gps-cs-s/ALf8eb49hYv_XoIdMNsnumx38eVZjokTK2xqUFLaH1iE8Hg8dHfZUKmfwv9splr_MtxkoCOxNSbLJXlHarW3G-KNIRjxs3S5LJCJ-6q6rrEy4J4NTUlojRdYA9vP3DWsZJUmnGoT_2xL","a-/ALV-UjXODSjIma7NDCgTAw8z5u9xKo_pCjnSSukjFu5gruAARWan9-A"],solange:["gps-cs-s/ALf8eb6jR-hLHcsPpe8jLAb9HwliSdp1PzE2OR75KzTMmvffkDpkxwQWFYKgctjYx3sLcEKoNFAckXwfp2ojLK0MoLBhGdlgTnmPHFbgQOv-WIx6aRkXChG6Z6vnjJCQLUIN8wDxnbu5","gps-cs-s/ALf8eb62aAYFHS0cWpOyRE8hrCPW4vbwizbOGa51QoZvEMBIssCE7MdKGGX9oVBc-mQnbhAhcGR9MlvQ8pnRBsgWqxvBx8V9QLQRzUJ1aoeBV_jXxuhTs9XIAv6AtVbV_rG7nxuCs0Q","gps-cs-s/ALf8eb5MGRs7lOh5hJMcCyGmvdIn08mRtXglZVs_czRfThuZHUopCIROhSZHQw4q-GAfMJC3fYa6VQEA2O7t3Arm5VVg7WjMNA3-8e2pT0cgDXIqIV_R0nmkOPeoakEwjB-WjpMmweBm","gps-cs-s/ALf8eb7vcX6extIPMzlVdBcPxuIdtYVMv50vR7eWZlMccoLmrrgxN_h0ORsmZMkGURh2xLqNrS1avSbx7hSY_J-32a9fEXzPUjnU6ybeGs9c6hr0FUIyheEUATtNzo86IDkmSf225Q","gps-cs-s/ALf8eb73EfZLWyU05_1L1CRrShjWE-PTZUtN-TnjjP9hZwfSO0KL2Y9aQZSkgsJVYCbNkKSc2lgFsVS-tc-_SWpoKzgwt7dBtE3KmYq9WF7xcdyIEeVhB7Z6y8Yshh5OWJR6c_cubmA","gps-cs-s/ALf8eb4ZVJvzGFsv9YUZ0jySDAiIMmPpXOF4FLA9ak-BTClv5B4oIS-9CIBHvQKN_1zQWEQOo7yJqexEmrvZvsgWy0eavVCP5ZEPxQ-Qclto5CS9yNggICwJhsoGwxx13SpshbHYSlHV","a-/ALV-UjVp5rc6mPNT9DQwF-jbUJHSz0Mdk5OgvWg7QPSIA9ybmezww3B6"],sonal:["gps-cs-s/ALf8eb5gGhTdZet7qEGgV2ETH3kr6EYujDhQFCAGamJyixI7-VvC_7KFWNnUIId8si7eytIhUYE9VF1iLkQHtpTDQbQ_6LzXFEV8LwRvKhjSleYd3nu4olyiOQzJ6zl51dli6PbVtXyj","gps-cs-s/ALf8eb5xHe1uGaV4Xj8ItopQ1TFHr4OpSNye4dgl9Oed_T2kc2gIgx3OipUjiUrQ3BwCcVSIXrTuKXXdhLQ06E-ok2hiwSYCKlrfN3GynXc-_E79nGcfB5v-TD5J6ui9KmzdxK7utJQ","a/ACg8ocK2oHSdW9tdTGQ85G0oFfcJ9i0VhcmUYZpF8EFDTGE6rfZ-1Q"],green:["gps-cs-s/ALf8eb6fASaD2v1s4jy7xcBYXPp6Lp-Xo8rJMEXm7enprFUtTzrYQlvKIjEHJlJrJiaT6ppcTdDnXu8ZMU15XQUgYYx4KmW7HfQVmw2JUkc7CeCxE7yrc5tY3F5w1hNTcDGvvf3f0HQt8trKBFlZ","gps-cs-s/ALf8eb6I0VLOSxNK1bgxKZZCHVrMd93vdhd5IkCXS4U2GfEqj8uFfhdSnAxRvzGyfnnlK3Z7YWVlSbW9KxN8b_nEsDp5l_BfoPj6gpOFK79i-PBYFv814IEhhlpehdO36vXEjYm9raDfNp2VcQIo","gps-proxy/AKm6D5b25OVbotMmCyZ-uzYkRlJr5J9UyLQl25TT0tftu4SK9VqJCNIR4y8BE54WbHuJdL1hiX0LW3BmINE6sJgotVdWIlDQqZV828wGr6rQpuv-Pl3HvVifzM8cMpENTPxPDxdKN9V3kkfHoscX9fZ7F4ei7dOuF2ubWMQ_SHxWCIPzsHf14PyPOn0","gps-proxy/AKm6D5bkdDHgsEHg9q73P2kFBJiAmxLrogcie6DDtCvZqTFUHJz6E6gJ5bzhfC8Yy9oamcSsblAZxCYoy-oOehdszEBs5U5jUvY3hS1_QjQvF3Kcdfqz5ZqhAnnKsrCqEHSc0i08QuSDfXeTOvm-VDkmedJyc0aVouo1qFedC_tfIppbYzhIldcgeHg50Q","gps-proxy/AKm6D5ZVYk9Qr15RyvoJrfe1101ui_vJY2-0vaLCQ3bzveVvibPG18yi9Z-LfPe53y3DPPbwFTZ2n_66FV-TUTD-dgcyYL_GYHIfEcCO9Aytnv7JqZMo4xEdd_6TD-QrfmKkX67cEKzhwYWLtWx6g7sAt_39eDUMKYF87cCmshj4Hv5aKbUDbSQgjyA","gps-proxy/AKm6D5bngudUtmQhGGnda1h0TZEf3MD2MWblygVsD-55pVEP1KSfkOJYbIyqUsW9tgOxOCJvbayRFiJ3ow_MWMSgKFZZV6IuYz4MbWpDhnw5gFcnn4Urncl7D353TS-L3Qvz3pJBrZmW7KbiYAl6CcXQ3p9Zh9QewjBXlPfmkU4uLaL4btl0Myg7B36_IA","gps-cs-s/ALf8eb7h98fFP-Wo15UOJPX8Yi6uQsT9Pn8Hi6FdeXTf-kgndg9G4Gi_EKNzvEwXuVCvnWc6vXK55X1S4ABNKPdsvHGh-CNscvdBVjdZyFTqztGTguD_0soZ09GzyCpe8DEdWqrs3F0FgNJxgPgP","gps-cs-s/ALf8eb4_ZIn-qArT9XxupW_o4kJNTYbm9mz0Ii41kEFCeml4-YGsvcuyEMZGMg4dQo6al6pRD3Jewgo6fBPW0pkBypvXEDkvdP4hRJi-veNeK4Dp7fxLNfqJ_QUT8ADbwD7a8_bKt_Xa","gps-cs-s/ALf8eb5NHqXUBY2PO1JuXQmGrX1hZdgxtlP-ruafj9IhdsPTI9Zx5Q4uQI7TbuqrC4MNN162Ttb3US2VLRLcexR2Zem2zmndVUISoEJSdApruN8fBckRM9bcBzwa74VOfqfYA2pvahQ","gps-cs-s/ALf8eb46MG9GCEfOu2MkvrchuufXauBrZPQBHpeB7Y7A5QaZWfZnLOJRUFvDy6lktQBeDtjZ2vk4FeCIQkYZqlp8b7WKDV5VpG4U2EzKQbIqpayel82GAfWiR7HC0nWAQTMA-xU54zcJ7ETFAGVs","a-/ALV-UjUcHAX_X_MbnylMb6uledU2E1JhNkeuv0Irx1_0qgv1C--ylO5EbQ"],armadura:["gps-cs-s/ALf8eb7Bw_PZps3ivzMe6eZbjQTnlFgwqY8ZodvmKD7kfmMmeb6qMM1GQMo-yqnTlPrUiTkbb_0epYhQpC7UpwK79WuwKNdORhH0qWB3RrTXnssn1rK47c6ZxhnE9h5ZQAItLo5EsOAv","gps-cs-s/ALf8eb4zKH9SiDz5V61KXPYbyg0OHM-66gOkzZAABcK1HZXCOzJ1h2kJAZyYYYy4nE0ntXRi82RI6hpJw56BFYbskEFZkAnyGkwm4hbuU8NoGlK7CPN6lKymTl2EFdchLVfMI-TPUl9tCw","gps-cs-s/ALf8eb6DX05otB6PAJWuETFMeBPpEaHQR1E-YLdvFo5W6ajQy1VgNoVazjeGux3FlF5AI-2z8DSi3pj5XDfkkMu-IgWo-rdqVxeYbDaMi1BGYEFy8mUmaUI6PIp2CBXfBNll_eVVFf4RRp-XrOU","gps-cs-s/ALf8eb4e11nniZpvCbJA-nKz6vYylabGGePYeTMUijSE262yXAMP7eN6EdkX74Wo2r3a90SqhZQyyYEK8hhsvjcS2doIXSE_go5Ifam7NMSb7_TO0mBbgStj4_t50BSe8JtUAXWmo18O","gps-cs-s/ALf8eb6J1dqpRJVEeEWMC-dv2V3WQtUYBfX81IOWTZ5j1dx9xh-0eP9YxLR4W80VHM3HIdzIEkvIpXtV9U4DvDZlLjmHM_KjhaCD1o6IUqVssY8Je8ZPXPFoeKSHgQieQ--AAh2FnWd3Rw","gps-cs-s/ALf8eb7JZz9azQuM8_IIpbf2ydDD8rUCsLGhupE87rmMndBEA6qiiav0vJ75qWJRkhQPwpKwbnyZhGdI1T6C_vpSVhfFaiU30DWQ3AAVyLfkn-YzoHH82jlPNl9sOe3zbW9zLkE2Ggc","gps-cs-s/ALf8eb5uG1tJzJr9kky-gJXpK6orHgsjNwBG3HNDFGrY1NAdMvqMwuL1k-NmSNpGecmEIAHURu4yxh-lXKabdUhIOkKVT2AojtqyZPZ-_1HiOp6PylCFFVZTXkDJYGhtbp7t0PlooCrqYw","gps-cs-s/ALf8eb6HqR1d0uMP0RiLUcdS4v5Tss3j8_tM2Qfw8zPBQYkjwdHRO3ptmRwSm7KLqbx1kQa18s1fAYqVX07wfAskEy1TFusNJQwb3Gce4UHjvvF3j4b-d1cQExyChscuNzJlt4ig5wWfig","gps-cs-s/ALf8eb6oIVU_BLk4s8lSgz2u8InoCBtXY51K6B3IS506dU-uAyjdZPdLMOJwnAxcYxm2PpF-reH3mUXdzGIFzcBqMdnVFm78UCpMDO_6LmKi86SeGh5A4VjAYRXHBsNBSTv0eQ07qIF-","gps-cs-s/ALf8eb5DPzrLdK2Eb-jcHCMC0G_g0UPmW93b4wt7v81dgJlBP1fk1B139BR63VjqG7xzq7nhiOqsGbEQEzUCTO84S3SHkTXCDHFJcBOH63K-rbC276xviBmg0dC1Ihyxu_5G4OetiI02Qw","a-/ALV-UjVe_R4LgC3jb1JPfQKDlEv8pIGuK21rlU_qeylKxUu8xCFfnH4"],abreu:["gps-cs-s/ALf8eb4AoSvl_3lYfSfXBom0MtqXY4GZGgsjnQ1RAFAVenaRrYGcdio-d0Bj04KCAMj9-XuH2jjYAcC1MjoVgIrXil0D7cEy56RRb9KrzzUKdo6h6Qz_K2LQAWKigN64j5Bqto952RlBWg","gps-cs-s/ALf8eb7ls0sityULK9Kum3t-DW1VQ6wS5cPndSuyGke9RFmvDLfm8MBXUzjCwkIWYxNWfknk6DPHQoEESsW4dz6jVNtG6r-73p3Bkg0XgmIzIIJpDQewjzI1zCgQW8q_p-oJ-3ySg9A6qQ","gps-cs-s/ALf8eb7GRpUJzTH1UgHUroIXoRblnaTSFSSt72uODIZsk1bi2RIJhkKuQUu4-2Y8HHYy5NOVuDK_19bBdIkoUJhXnzauratNzyN8ApzowYKkYOj3KqD5QT43lsdZ9P4eY1oC-ot0CCOrFjPluFrP","gps-cs-s/ALf8eb7jKfyCcrpN0Io0HViCienUDw0XTH1Q-0O7_FMBA6Waj5oe9oPbibRvLBAb6wAVtXrBlil1Y8oHJewW2PVqYgFhoEC6xbEgxk0nt3PyHkqXBn623rvNg8HOeqYnBkO_edCctkMPPA","gps-cs-s/ALf8eb7StOhfdz9dPRSPOyR6aAYOGL78BXGxTkuvHfAnFU7CNQb2e12qCLWfL-DCpR9qnXQm1BdsmNl7ZQDKu0BcFcpH7_NYDbaUoV1w3xj8l7Ud4YviR2tI3Yyknd9N1ljylp3FtEO2SW08K1JJ","gps-cs-s/ALf8eb4qOunDhxtIk2FeUu2x04qQt2HMkT5w8aSpAXAirRyj3TuGA5jZ1xYQbzeK4IufZjHLfBbMdwfdOi3oGPGZnsV95yWSEvLtEjecnz-AzykP78b_2lWD0d7srTO0q1UHBpjLmvA","gps-cs-s/ALf8eb6ybuEhy3bFZltTFEQ5WaWScu6Rnh6sJbQkOXvLoc-SF5RouMrNPRqhKh5e_oAxYiNZfPsSg6YEkDhUz862R5Paiyu0vLfdfLzB9NVNUWqlObFmaOh1rDsGghEat3oj4fy9CoQx","gps-cs-s/ALf8eb6JPyJwjdsAoitVR48njwrRWdSsgj9yj7gt9ZJ4fMt3fvQeGCrJEgAvFx44OXJv7ddEqFj284P_O7qCUUNLv7zm-l36EIUFtsvq7176yMymTtyu9T4yZlDXCTYJYFb6Ul1F4mo","gps-cs-s/ALf8eb77rRyXW7Yp067ifYTfQE14eupdZFQ5QEgWRFu3aQ4Vqs7PBOTow2JuQOYLCRfPk8Iya-3kKHoK6Yuv1oMAnAL2V2tePpKlcngPV9kgVt8_GnCTaGQsQAB2W62My2MKKngb_Pbe","gps-cs-s/ALf8eb655Ana7Gcu6LB8NUEqkXIg1pZJRR4kECivIt6YN1drmH4B6H1DBNJnc94BpvwIE2-fMjXJVMEsitdZf60D-_LHoeWfz4jO_lQtbRXJCDVIb5cYHPr1LpY_XnotkJUa2ZazNGm7BCAe8EU","a/ACg8ocLlrxh7i2jl2-ysktlKgJQjpA6PxZywwABmaLqe9eJ1keMJKA"],daisy:["gps-cs-s/ALf8eb5mouh0AevGhz4hAq3L-FBHTXi-G6rh87-5ksCOOZ_JZvdkZmauPM-7jEdA9Pnk7i-8-iCGK6yc92jy9ILJuSLjk79bCTjUzaDfE9n5LB8hzgR10YGwmvDkgA1wa_xRSa0DtJmdpBXx9mDw","gps-cs-s/ALf8eb508V2d6vumpTa-NnceZsZ59XE0WrGoyBSh-i0fIL-t4D3ZC7ToOx7m9DDo9gwsMtO8W731cr22TpNAILbaD1Pr-hZnG2GrLSx3gGUt8j_YrH1qaRJFxb2QgdcoVa2NTzrPOO4nWmqpNTHC","gps-cs-s/ALf8eb4hCjx7S1qbDhu4x12SXMp9YCVL-qnjfBRPCW6_BZIJSc9tDWIrWfJVqjUD8fPdL1OAKF-b8_KcXbJ4u-E8_9-bHQ4XeTt754Hj2a2ohbqvNF_ynAMw6WSrwYtGxRAN0FYp1Hx9Tu1fnqg","gps-cs-s/ALf8eb4nX_JtupN-EgkXXuu-uZUrljAppx6tjAUjArZbZtDio1wVFf5Vh7DNu8QE_RM09EX07YZ7X2NTEI0sW4Yetb_B3iVqnthtoLAfV0uGZbRilLKgPyMY5-Z-RolQE788hAkI8bounD6Q1rtV","gps-cs-s/ALf8eb4p1VQSCKLUCQFFRrlbTl7WuBkVo_sGDSxBCINYLR0ppV1IG1ShJ-9WLG92CSJn2X1QFnUj-HEqvExpojZ0FfWeZAwlEy8VdnhZp8kpZo8qVyZtp1fgUQyw_S8wve6_E57qNKf5","gps-cs-s/ALf8eb7glXZ0-aRcBQ8k3fXNd88YJBOPC35Z2uXsYFbBAttU_2wD1VfIxlarLDHg7ThEzDhwHv2ZogHhn9HkVM7KfKcXZh1gwKnM8OGkqWcnTUsrszAfeMdKtJ1sSJ0xZhR-r1-jHKi3X7rs9uRk","gps-cs-s/ALf8eb6DJBqttA4XpwtdCumcIHafcRHTgQktGnMRAqRJFaiwf1wiIr83rr4hFOxiYmI0QvbeM3sI7DPCArP_n5zKrrhDL3Jg2LPc3Z2xvb0DVqiQv0-DFbYpfenWplNwlBzjw4nybraw41LJoags","gps-cs-s/ALf8eb42Bfg_MwsClae_4YDB4cW0tUOOxO-9BsdCSkdVmgHFWYdHQYLs70TXPb9TZMaHvcit3s5q8dxryKU5p6XzOnFfvSxrF9BRhzVgLhr4HUHWxphFbpWTlgAFQdoxA-DgBPWZiCOa","gps-cs-s/ALf8eb73O3AuzNI_Rmt5EMxJAmLrYxbRnpE5zCUcy-IkizOde93Cexc7hA-eu0qbDZONSTUVtxKTZy0xQRw6Ekv5JQ8TQSJ3rS-kePpDCVliBCcEwjOXSvp7bftsPltQ2xcu9lYFOoh72cK2MRCc","gps-cs-s/ALf8eb4RMGpBE2lu9dhZI1RpIVqaL2--xYXho1ACFF7mBtY7djyFpZENpkjmGHKKwxJIyCfzViDTZlnsrcid7vL721LVpNJy6w5GtGv9oHuuYLt5CCu8Sy0F1poSyoaBzJFfynfaut8","a-/ALV-UjWKmwwZGhQNLWSmNF81OxdmzDybBfRLU6fFfu6QAWgdfH9yivA"],pearl:["gps-cs-s/ALf8eb6FLB9phWhrHSLP7FdLLsxmu8_nGT1R8rDOwZnUI-IQ9J29e_K004Z21fBPAjQ7-P9DsxA45kDN8mwf4Ha1-BILu82aM2BHGa5Yt0bVPE5f7yZU5njKKACooKoP93RKeaf6HVOaRcnQyP-e","gps-cs-s/ALf8eb7hQOlpA6pTHcl2OKomF0dHF5Bj7l_ISRN5nkSQR_HnYPrr6KONnVScFvnC_Hu5or6nu9wJ1QrwGH1XgSxzxGgR6PKzvX2H-LHzOvTNZG3lFfnJl-EmR5Q0Q0wo3W7VDQ9e7F5DOCdRuJbe","gps-cs-s/ALf8eb4n0rHYLKlg7UcvefAq0z8Nz2e8YFI66RLwptBm_u7mXlvCwH0IHPlEfV5KX6Ww4N23Cq3Uzq2fmvLP-DWDAtNwx43bnY1sdHM1uP97wGe359qC9qgO-U5CqRDd1vDRFzCdrCJLKdt7QVB0","gps-cs-s/ALf8eb5vqe58OrpC7olABsnrNsBKNHC-1s9Ih_UUjAJtU2sX-40Y-nTuiM8m8yvD7B03k0uCsYFRR4SB5jJyiNAs9mMgaxodAFRNOEim7n4y_p7WbtyxjFinW-5lQJwPqulxzi8_wrXPuUhRm5rM","gps-cs-s/ALf8eb4SKHbMOeLgzRZKqtJE8_ZdznLlEJzHu9hikJfKp1p5gQi9djEwyWGvrEzu3E4MmE5sdhyVLhuw18KiMsd7z40nlGcv-XtVG0iZv9HBBtp0g8bTJb2tho1dV_SRuSPCNxsYaePrAdVGddRq","a-/ALV-UjUzzICix0sxbYs8_otfm1eMUFldvyFhxci-DfE2NrEmz7MQPoob"],regua:["gps-cs-s/ALf8eb7NRP6IGrXmni8MaFh4Awg2POrYdMqYMouEIUbpOGwY2xDTJBP4zA2_P-gBTIMRojkdNzq-C9RbTWem4zJAoIEavONC8Rr-LU-BwDqk3nXDtZc2wbJD0QE-yc1kFpLsqDrrp4U","gps-cs-s/ALf8eb6gMvwm6V2USklm9xmk7iaRQ7q7Fc3SmJeK7cYlLab1pjXAUCuY93kKVGgFlu6GjXgrDj3Vi-YhZdvwTFJDSq01Hp-BTd714J5WsCimq7lb43jToHuLg_t0yxbiOKBCn3prHJta-A","gps-cs-s/ALf8eb5jUKy0nT2FLHjoWjesJLOs1e7HE2dwfEkJDwUkA_BzNLsPECXubfgZ0N9KFFvLB236LhCwNmTuwyXNmuoQlU0QPIB9kdABJRZmvlxi4_X_yH2c0XCmztw8ESUHJb_Rwh-Fq-vk","gps-cs-s/ALf8eb6BNLC2WKnogFp1KdhS-uHUZg7v0AmFu3Qk08JzpbdB31YiaF91YWO7IlA8d567lO6344P9cBoW8x7Mxvv_fSCNZuQ_hHNHgk0KUGKzJ7zBfvrVnrbIXy07eSjhTbSy9ku0n9Y4","gps-cs-s/ALf8eb4SdTfc0FU6s_HddBDbbXMbpGMAKAdiTTM2rwwZKBUS1speWnryujcptwwgZvMJJMa2g2v3xOshEcdcDNaKd_KgJhIRNYnzNwkqHnjct7Ue2RfJBUat9HevdUbzUJ-xlUsbRFEUCA","gps-cs-s/ALf8eb7328nPU11D65sMFAG7zK3c5yaf_RMw9BQPo2hE8tgHy8osL97jQ8P2po3p0la25VhndR2xDM45GuIjFpmQK_GY-Pd9B8cCtTksBcVCNfPI45sjbCOv4bulaBB9IvxB3lk-q1Ju","gps-cs-s/ALf8eb6ebQFA6Hnke-Lm0xke0DjrKpa1rN0RGmIAmWkslEABAIh2bliHBheanD_78ihF5FRMr4ZUyEEU5EAnBQFH5_BZGXoxmuMzpbJN3eCJWbR-pe67PQR3D125nfPnKjhDuaXm-oAKKi4tUhRF","gps-cs-s/ALf8eb5mHQJ_PRIHT0jdVX3BknOISox0FCCO28d3iQSdwabSWb0Em11qg-5rleYO8w-m-yDdJOXSwTZstQb40DWraZcYWK5OTd5SDPBz9n_WxOhq94w9X4L2TQtAEmaLn3s9bD4E6bfjGPeB8FY4","gps-cs-s/ALf8eb4BCnhZsTCY5tWyujKeSPHg5Y2QN5TmkkhpbOyolwXf7NZjvMInqUuM_2Mft1SkDjRod5W3XPoyHq44xAMKhmshRgqNu8KE5g3RVjEkH9LCzHOIBOn4qcoX11p0h9585l30_OU7","gps-cs-s/ALf8eb7QdjBYl3qN1SxR7AsuOEFQXAdvzTiVNJGXfVCUApEVWsaU4kEDJQRFLnkCFfz0QyWDp7wLR3RSazMUj5eVL-pXqibu2NoPf9QZLZQ59fjNRdrkZggzUNLHbIVl8aJx0_DLWYLINICKiG8","a-/ALV-UjWLjZ5bq2BRjGSyO6RBoK_uDvWuK3IQuQ8uXsaudYkUmb631FT7"],bueno:["gps-cs-s/ALf8eb4R_g0IwzCB3AUBTY5kYoH6IXOJYqUQTXNFHP8NQ16iKAN2MyxcLCVFsVRFL6QOyLZPCSsjYXaUhPHcoZman7lWdP9buwgpA3Jxs3P2rX8RkteNyRFmmtvfR1m309KNEybmYZFFPw","gps-cs-s/ALf8eb5mdukbOSkqH2wvRz3RnYv3Haz5D5cCGVE70ugeN3LmmqGPhyocc6CHlvKQQwrlu3H7yyVJh7wteKscMpB7y28vl74sUskvlOm1_lWqQHJamd_zZsmw4ikxM5Suh4FTGkGJOfq87Q","gps-cs-s/ALf8eb5ZQNkrg87UENPBLtUNbh1uMT6ALEkH64LpfQtW6Z_wmY094PRcGuf-B_WcHYMe2xpeUzkQF5_vtPwq6M7TzJydUdWRdm4NhR6Rqy5YT9oMygOVjMtVN1cBrj-87wy-E_r2__-a","gps-cs-s/ALf8eb7pPgistA6goi6hU4TEz4yt1Z71oSfNrO0_mTNZLtNhRq_yH6v7oPshWjhS6qXIU8KRIWGkGNmRRkpaJALoGmdjkkcXzVHlh9vAs9YRDGo8JJrHgjVg1l2axbUrparFuKmuo5iLng","gps-cs-s/ALf8eb73Q6oWQHxFn7h4LcNW3p7N2zjY2WqjR5NEjcEtLMneb7DLFwBvpuNxJ5ou1kmRqFQ11FcU6RCJhHcnYkGc56hXeoVCVXK5KP06Lj_pdKc799phoXE2IX35vkoQrRrMGGBWcCRs"],f365:["ALf8eb4gxviLuymDOvR-z_Pkh_UtFIhPfIWVfZXFqL2qQIb9DLc2CEeOMxEVW157nqg8G_UcT4T_ZTU1LeYlnvwSsEcBr1ZuJRQWn6vsMw8MUAbBbJCING8FvwWsMn3zzMwChZVoOv2aPg","ALf8eb6jpkS35m4QxS9VqjKn1A0tE7ZoVrv1YNiPnRpm4nAFUkd3_BZVx_qgzUvCgULhXO5JYWvcXaltSaMFmEXbTEQVH23woXih7UoS2FYhoIownQSth9oUcx4AxU8ARq5JdsPlqYXt","ALf8eb6kQ1kF3RGdvoXo4NbhkOSxAkTxFf4zFLZGK7EEBUK0QED60DlMG_oUizBKub5gC-HnWnw7ZObsWkBY98ZgwpjzJMK1bJdSyhf48nY_uJH2WCKCLbSxYkTArY8f0D6V6aL_5po","ALf8eb7Kf3gANXYPQHG3ji0VDdqaQZSfqhcwWhq8bZjwuPZpru4GZbn86JlqPZmdawnQskQ3YfAB51PmBcRjHQ12iJGL_XIHadLP_jFv4-oULFB4V3YifIvSLWrTaVHsORUSBcs3Xy_7","ALf8eb5kT8F2KK9DADiI18XOMoms60OmvJ95rKtSsF6JUhqv01IGEWTBNaJVmfkfs0JlkyioI0jjAjZoRgc3gzpAecYwSkm1XGQhMY4Zu-gQ170iZbmGhSzbK__9G-diGgLcHpocdD97","ALf8eb6MBOz24Oz7DwF3c9wB2bF4dTUdubZi0OSrfSgpRey-EaFq6LR2bR56ww_Olm1GUPrLApp5OLp3TXPfvB-izYycIvXCgOyO5jRAjGmd-mT0j04U7bQpWRxlal6GhRF9pideQJi5aw"]};var ts=[[10,19]];Sc([[],[],ts,ts,ts,ts,ts],"Europe/Lisbon");bc("351939250542","Ol\xE1! Vi o site da Old Beard e queria marcar.");var Tc=hr(".legenda");Tc[0].classList.add("on");try{let w=function(){C=innerWidth,m=innerHeight,f=C<800,i.setSize(C,m,!1),e.aspect=C/m,e.updateProjectionMatrix();let T=t.getObjectByName("logo");T&&T.scale.setScalar(f?.47:1)},i=new Xs({canvas:lr("#c"),antialias:!0});i.setPixelRatio(Math.min(devicePixelRatio,1.75)),i.toneMapping=Mo,i.toneMappingExposure=1.15,i.shadowMap.enabled=!0,i.shadowMap.type=yo;let t=new Ys;t.background=new Vt(787971),t.fog=new qs(787971,9,22);let e=new de(38,1,.1,60),n=7,s=()=>(n=n*16807%2147483647)/2147483647,r=document.createElement("canvas");r.width=2048,r.height=1024;let a=r.getContext("2d");for(let T=0;T<16;T++){let x=s();a.fillStyle=`hsl(${24+x*6} ${34+x*9}% ${22+x*10}%)`,a.fillRect(T*128,0,128,1024);for(let E=0;E<70;E++){a.strokeStyle=`rgba(${s()>.35?"30,12,2":"220,150,80"},${.05+s()*.13})`,a.lineWidth=.6+s()*2;let k=T*128+s()*128;a.beginPath(),a.moveTo(k,0),a.bezierCurveTo(k+s()*14-7,340,k+s()*14-7,680,k+s()*8-4,1024),a.stroke()}if(s()>.45){let E=T*128+30+s()*70,k=s()*1024;for(let O=9;O>0;O--)a.strokeStyle=`rgba(40,16,4,${.1+.05*(9-O)})`,a.lineWidth=1.5,a.beginPath(),a.ellipse(E,k,O*2,O*3.6,0,0,7),a.stroke()}a.fillStyle="rgba(10,3,0,.85)",a.fillRect(T*128,0,4,1024),a.fillStyle="rgba(255,190,120,.12)",a.fillRect(T*128+4,0,2,1024)}let o=new xi(r);o.wrapS=o.wrapT=zi,o.repeat.set(9,1.4),o.colorSpace=ue,o.anisotropy=8;let c=new fe(new on(72,11),new Vn({map:o,bumpMap:o,bumpScale:2.2,roughness:.62}));c.position.x=22,c.receiveShadow=!0,t.add(c),t.add(new er(16768184,2759184,.6));let l=new ir(16764826,150,17,.62,.85,1.7);l.castShadow=!0,l.shadow.mapSize.set(1024,1024),l.shadow.radius=6,l.shadow.bias=-.002,t.add(l,l.target);let h=new sr(16758904,6,9,1.6);t.add(h);let u=new Image;u.onload=()=>{let T=document.createElement("canvas");T.width=2048,T.height=1104,T.getContext("2d").drawImage(u,0,0,2048,1104);let M=new xi(T);M.colorSpace=ue,M.anisotropy=8;let x=new fe(new on(6.6,3.56),new gi({map:M,transparent:!0,toneMapped:!1}));x.position.set(0,.75,.03),x.name="logo",t.add(x),w()},u.src="data:image/svg+xml,"+encodeURIComponent(Ec.replace(/currentColor/g,"#fff").replace("<svg ",'<svg width="2048" height="1104" preserveAspectRatio="none" '));let d=new tr;d.setCrossOrigin("anonymous");let p=[10119724,1905163,5911062,11569733,2824720].map((T,M)=>new Vn({color:T,metalness:M==0||M==3?.75:.05,roughness:.42})),g=(T,M,x,E,k,O,G=0)=>{let Z=new _n,H=.075*Math.max(E,k)**.6+.03,j=new qi;j.moveTo(-E/2-H,-k/2-H),j.lineTo(E/2+H,-k/2-H),j.lineTo(E/2+H,k/2+H),j.lineTo(-E/2-H,k/2+H);let V=new vi;V.moveTo(-E/2,-k/2),V.lineTo(-E/2,k/2),V.lineTo(E/2,k/2),V.lineTo(E/2,-k/2),j.holes.push(V);let st=new fe(new js(j,{depth:.1,bevelEnabled:!0,bevelSize:.03,bevelThickness:.035,bevelSegments:3}),p[O]);st.castShadow=!0,Z.add(st);let ot=new Vn({color:3811868,roughness:1});Z.add(new fe(new on(E,k),ot)),Z.children[1].position.z=.05,d.load(Mc(wc.old[T],k>2.4?1100:600),lt=>{lt.colorSpace=ue,lt.anisotropy=8;let Rt=lt.image.width/lt.image.height,Ht=E/k;Rt>Ht?(lt.repeat.x=Ht/Rt,lt.offset.x=(1-Ht/Rt)/2):(lt.repeat.y=Rt/Ht,lt.offset.y=(1-Rt/Ht)*.62),ot.map=lt,ot.color.set(10263708),ot.emissiveMap=lt,ot.emissive.set(16777215),ot.emissiveIntensity=.13,ot.needsUpdate=!0},0,()=>0),Z.position.set(M,x,.02),Z.rotation.z=G,t.add(Z)};[[2,9.2,.35,2.5,3.35,0],[1,6.5,1.35,1.3,1.75,1,.012],[14,6.55,-.75,1.2,1.5,2,-.015],[11,12.4,.55,2.35,3.1,4],[5,14.9,1.35,1.35,1.75,3,.01],[0,14.85,-.7,1.3,1.6,1],[15,17.7,.3,2.4,3.2,2],[17,20.1,1.4,1.2,1.6,0,-.012],[10,20.15,-.6,1.25,1.65,1],[9,22.9,.45,2.4,3.2,3],[8,25.4,1.3,1.35,1.8,1,.014],[4,25.35,-.8,1.3,1.6,4],[13,28.1,.3,2.4,3.1,0]].forEach(T=>g(...T)),(()=>{g(3,33.6,.45,2.5,3.3,3);let T=t.children[t.children.length-1],M=document.createElement("canvas");M.width=600,M.height=792;let x=M.getContext("2d"),E=x.createLinearGradient(0,0,600,792);E.addColorStop(0,"#9aa3a3"),E.addColorStop(.45,"#e9efee"),E.addColorStop(.55,"#c3cbca"),E.addColorStop(1,"#6d7472"),x.fillStyle=E,x.fillRect(0,0,600,792);let k=new xi(M);k.colorSpace=ue;let O=new fe(new on(2.5,3.3),new Vn({map:k,roughness:.16,metalness:.35}));O.position.z=.09,T.add(O)})();let C,m,f;w(),addEventListener("resize",w);let b=0,y=0,F=0,R=0,I=-9;addEventListener("pointermove",T=>{T.pointerType=="mouse"&&(b=(T.clientX/C-.5)*2,y=-(T.clientY/m-.5)*2,I=performance.now()/1e3)},{passive:!0}),Ac(lr("#parede"),(T,M,x)=>{let E=33.6*dr(-.02,.97,T)*0+33.6*bi((T-.03)/.92),k=(f?10.5:8.2)-1.9*dr(.05,.16,T)+.5*dr(.8,.95,T);e.position.set(E-bi(M,-1,1)*0+F*.18,.15+R*.1,k),e.lookAt(E+F*.05,f?-.35:.05,0),e.rotation.z+=bi(M*.05,-.02,.02);let O=ur||x-I>4,G=O?Math.sin(x*.6)*.35:b,Z=O?.15+Math.sin(x*.9)*.12:y;F+=(G-F)*.055,R+=(Z-R)*.055;let H=ur?1:1+Math.sin(x*11)*.015+Math.sin(x*23.7)*.02,j=Math.tan(19*Math.PI/180)*k,V=j*e.aspect;l.position.set(E+F*V*.55,2.6+R*.8,5.6),l.target.position.set(E+F*V*.8,R*j*.7+.2,0),l.intensity=150*H,h.position.set(E+F*V*.8,R*j*.7,1.9),h.intensity=6*H,Tc.forEach(st=>st.classList.toggle("on",T>=+st.dataset.de&&T<+st.dataset.ate)),i.render(t,e)})}catch(i){console.warn(i),document.documentElement.classList.add("sem3d")}
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
