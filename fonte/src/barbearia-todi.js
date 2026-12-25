import * as T from 'three';import{RoomEnvironment}from'three/examples/jsm/environments/RoomEnvironment.js';
import{$,correr,horario,zap,marcar,passo,lim,calmo}from'./comum.js';import logo from'../logos/todi.svg';
const N='351934251905',tz='Europe/Lisbon',d=[[9,12.5],[15,19]],h=[[],d,d,d,d,d,d];
horario(h,tz);zap(N,'Olá! Vi o site da Todi e queria marcar.');
marcar(N,h,tz,{frase:o=>`Olá${o.nome?`, sou ${o.nome}`:''}! Queria marcar ${o.que} para ${o.dia}, às ${o.hora}. Têm vaga?`});
const eq=$('.equipa'),capa=$('.capa');
try{
 const R=new T.WebGLRenderer({canvas:$('#c'),antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,1.75));R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.25;
 const S=new T.Scene,C=new T.PerspectiveCamera(32,1,.05,60);const pm=new T.PMREMGenerator(R);S.environment=pm.fromScene(new RoomEnvironment,.03).texture;S.environmentIntensity=.75;
 const sol=new T.DirectionalLight(0xffffff,2);sol.position.set(-4,5,6);S.add(sol);
 // riscas
 const k=document.createElement('canvas');k.width=k.height=1024;const x=k.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,1024,1024);
 for(let j=-1;j<3;j++)['#c8202f','#1f4fa3'].forEach((c,i)=>{const y=j*1024+i*512+100;x.fillStyle=c;x.beginPath();x.moveTo(0,y);x.lineTo(1024,y-1024);x.lineTo(1024,y-1024+270);x.lineTo(0,y+270);x.fill()});
 const tx=new T.CanvasTexture(k);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(1,2.2);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;
 const G=new T.Group;S.add(G);
 const vid=new T.Mesh(new T.CylinderGeometry(1,1,7.4,96,1,true),new T.MeshPhysicalMaterial({map:tx,roughness:.35,clearcoat:1,clearcoatRoughness:.06}));G.add(vid);
 const cr=new T.MeshStandardMaterial({color:0xdadde2,metalness:1,roughness:.13});
 const pf=[[0,0],[1.02,0],[1.2,.05],[1.24,.18],[1.2,.3],[1.08,.36],[1.1,.46],[1.18,.52],[1.18,.7],[1.02,.78],[.96,.86]].map(p=>new T.Vector2(...p));for(let i=0;i<=16;i++)pf.push(new T.Vector2(.94*Math.cos(i/16*Math.PI/2),.9+.94*Math.sin(i/16*Math.PI/2)));
 const lt=new T.LatheGeometry(pf,96);for(const s of[1,-1]){const m=new T.Mesh(lt,cr);m.scale.y=s;m.position.y=3.6*s;if(s<0)m.material=Object.assign(cr.clone(),{side:T.DoubleSide});G.add(m)}
 // medalhão com o logótipo, como no poste da loja
 const L=document.createElement('canvas');L.width=1024;L.height=1024;const lx=L.getContext('2d');const lt2=new T.CanvasTexture(L);lt2.colorSpace=T.SRGBColorSpace;lt2.anisotropy=8;
 const med=new T.Mesh(new T.CylinderGeometry(1.025,1.025,2.06,64,1,true,-1.06,2.12),new T.MeshPhysicalMaterial({map:lt2,transparent:true,roughness:.4,clearcoat:.6}));G.add(med);
 const im=new Image;im.onload=()=>{lx.fillStyle='#fff';lx.strokeStyle='#000';lx.lineWidth=10;lx.beginPath();lx.ellipse(512,512,500,500,0,0,7);lx.fill();lx.beginPath();lx.ellipse(512,512,478,478,0,0,7);lx.stroke();lx.drawImage(im,112,166,800,691);lt2.needsUpdate=true};
 im.src='data:image/svg+xml,'+encodeURIComponent(logo.replace('<svg ','<svg width="1320" height="1140" '));
 let W,H,mob;const tam=()=>{W=innerWidth;H=innerHeight;mob=W<800;R.setSize(W,H,false);C.aspect=W/H;C.updateProjectionMatrix()};tam();addEventListener('resize',tam);
 let mx=0,my=0,rx=0,ry=0;addEventListener('pointermove',e=>{mx=e.clientX/W-.5;my=e.clientY/H-.5},{passive:true});
 let rot=0;correr($('#poste'),(p,v,t,dt)=>{
  const z=passo(.04,.62,p);rot+=dt*(calmo?0:.1)+v*dt*2.2;tx.offset.y=-rot;
  rx+=(mx-rx)*.06;ry+=(my-ry)*.06;
  const la=2*Math.tan(16*Math.PI/180),d0=mob?12.5:9.2,x0=mob?0:.235*d0*la*C.aspect;
  G.rotation.set(ry*.12*(1-z),rx*.5*(1-z),(mob?.0:-.13)*(1-z));G.position.set(x0*(1-z),(mob?1.75:.0)*(1-z),0);
  med.material.opacity=1-passo(.3,.5,p);med.visible=p<.5;
  C.position.set(0,0,T.MathUtils.lerp(d0,1.55,z*z*(1.6-.6*z)));C.lookAt(0,0,0);
  const c=1-passo(.05,.2,p);capa.style.opacity=c;capa.style.visibility=c<.01?'hidden':'visible';capa.style.transform=`translateY(${(1-c)*-40}px)`;
  const m=passo(.6,.86,p);eq.style.setProperty('--m',m*1.01);eq.style.visibility=m>.001?'visible':'hidden';
  if(m<.999)R.render(S,C);
 });
}catch(e){console.warn(e);document.documentElement.classList.add('sem3d')}
