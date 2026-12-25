// cabelo fio a fio: fitas viradas para a câmara com brilho anisotrópico (dois reflexos, como no cabelo verdadeiro)
import*as T from'three';
export const LUZ=`uniform vec3 uCor,uPonta,uL1,uL2;uniform float uBr;varying vec3 vT,vPw;varying float vU,vR,vO,vS;
float esp(vec3 t,vec3 h,float e){float d=dot(t,h);return pow(sqrt(max(0.,1.-d*d)),e)*smoothstep(-1.,0.,d);}
vec3 fio(){vec3 t=normalize(vT),v=normalize(cameraPosition-vPw);vec3 c=mix(uCor,uPonta,smoothstep(.35,1.,vU));c*=.72+vR*.56;c=mix(c,c*c*1.6,.35*(1.-vO));float f=sqrt(1.-pow(vS,2.));vec3 r=vec3(0.);
for(int i=0;i<2;i++){vec3 l=normalize(i==0?uL1:uL2);float k=i==0?1.:.55;float d=dot(t,l),df=sqrt(max(0.,1.-d*d));vec3 h=normalize(l+v);vec3 n1=normalize(t+.09*normalize(cross(t,cross(v,t)))+(vR-.5)*.1),n2=normalize(t-.13*normalize(cross(t,cross(v,t)))+(vR-.5)*.16);r+=k*(c*df*.62+vec3(1.,.96,.9)*esp(n1,h,190.)*.34*uBr+c*2.6*esp(n2,h,46.)*.62*uBr);}
float tr=pow(max(0.,dot(-v,normalize(uL2))),6.);r+=c*tr*.8;return r*mix(.16,1.,vO)*(.62+.38*f);}`;
export function fios(n,segs,atribs,vert,U,extraFrag=''){const g=new T.InstancedBufferGeometry,pos=[],ix=[];for(let i=0;i<=segs;i++){pos.push(i/segs,-1,0,i/segs,1,0);if(i<segs){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}}g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);for(const k in atribs)g.setAttribute(k,new T.InstancedBufferAttribute(atribs[k],atribs[k].length/n));g.instanceCount=n;
const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:U,vertexShader:`varying vec3 vT,vPw;varying float vU,vR,vO,vS;${vert}
void main(){float u=position.x;float o,w;vec3 p=ponto(u,o,w),q=ponto(min(1.02,u+.012),o,w);float o2;p=ponto(u,o,w);vec3 t=normalize(q-p+vec3(1e-6));vec4 wp=modelMatrix*vec4(p,1.);vec3 tw=normalize(mat3(modelMatrix)*t);vec3 s=normalize(cross(tw,cameraPosition-wp.xyz));float dp=length(cameraPosition-wp.xyz);wp.xyz+=s*position.y*max(w,dp*uPx*.42);vT=tw;vPw=wp.xyz;vU=u;vR=semente();vO=o;vS=position.y;gl_Position=projectionMatrix*viewMatrix*wp;}`,fragmentShader:LUZ+extraFrag+`void main(){vec3 c=fio();gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});const k=new T.Mesh(g,m);k.frustumCulled=false;return k}
export const pixel=o=>2*Math.tan(o.C.fov*Math.PI/360)/(o.H*o.R.getPixelRatio());
