import * as T from 'three';import{$,$$,correr,horario,zap,passo,lim,calmo,foto}from'./comum.js';import logo from'../logos/oldbeard.svg';import F from'../fotos.json';
const d=[[10,19]];horario([[],[],d,d,d,d,d],'Europe/Lisbon');zap('351939250542','Olá! Vi o site da Old Beard e queria marcar.');
const leg=$$('.legenda');leg[0].classList.add('on');
try{
 const R=new T.WebGLRenderer({canvas:$('#c'),antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,1.75));R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.15;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
 const S=new T.Scene;S.background=new T.Color(0x0c0603);S.fog=new T.Fog(0x0c0603,9,22);const C=new T.PerspectiveCamera(38,1,.1,60);
 let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
 // tábuas verticais
 const k=document.createElement('canvas');k.width=2048;k.height=1024;const x=k.getContext('2d');
 for(let i=0;i<16;i++){const l=128,t=rnd();x.fillStyle=`hsl(${24+t*6} ${34+t*9}% ${22+t*10}%)`;x.fillRect(i*l,0,l,1024);for(let j=0;j<70;j++){x.strokeStyle=`rgba(${rnd()>.35?'30,12,2':'220,150,80'},${.05+rnd()*.13})`;x.lineWidth=.6+rnd()*2;const a=i*l+rnd()*l;x.beginPath();x.moveTo(a,0);x.bezierCurveTo(a+rnd()*14-7,340,a+rnd()*14-7,680,a+rnd()*8-4,1024);x.stroke()}
  if(rnd()>.45){const a=i*l+30+rnd()*70,b=rnd()*1024;for(let q=9;q>0;q--){x.strokeStyle=`rgba(40,16,4,${.1+.05*(9-q)})`;x.lineWidth=1.5;x.beginPath();x.ellipse(a,b,q*2,q*3.6,0,0,7);x.stroke()}}
  x.fillStyle='rgba(10,3,0,.85)';x.fillRect(i*l,0,4,1024);x.fillStyle='rgba(255,190,120,.12)';x.fillRect(i*l+4,0,2,1024)}
 const wt=new T.CanvasTexture(k);wt.wrapS=wt.wrapT=T.RepeatWrapping;wt.repeat.set(9,1.4);wt.colorSpace=T.SRGBColorSpace;wt.anisotropy=8;
 const wall=new T.Mesh(new T.PlaneGeometry(72,11),new T.MeshStandardMaterial({map:wt,bumpMap:wt,bumpScale:2.2,roughness:.62}));wall.position.x=22;wall.receiveShadow=true;S.add(wall);
 S.add(new T.HemisphereLight(0xffdcb8,0x2a1a10,.6));
 const lan=new T.SpotLight(0xffcf9a,150,17,.62,.85,1.7);lan.castShadow=true;lan.shadow.mapSize.set(1024,1024);lan.shadow.radius=6;lan.shadow.bias=-.002;S.add(lan,lan.target);
 const br=new T.PointLight(0xffb878,6,9,1.6);S.add(br);
 // logótipo pintado
 const im=new Image;im.onload=()=>{const c=document.createElement('canvas');c.width=2048;c.height=1104;c.getContext('2d').drawImage(im,0,0,2048,1104);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(6.6,3.56),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false}));m.position.set(0,.75,.03);m.name='logo';S.add(m);tam()};im.src='data:image/svg+xml,'+encodeURIComponent(logo.replace(/currentColor/g,'#fff').replace('<svg ','<svg width="2048" height="1104" preserveAspectRatio="none" '));
 const ld=new T.TextureLoader;ld.setCrossOrigin('anonymous');
 const Mz=[0x9a6a2c,0x1d120b,0x5a3216,0xb08a45,0x2b1a10].map((c,i)=>new T.MeshStandardMaterial({color:c,metalness:i==0||i==3?.75:.05,roughness:.42}));
 const q=(i,X,Y,w,h,m,rz=0)=>{const g=new T.Group,e=.075*Math.max(w,h)**.6+.03;const pr=new T.Shape;pr.moveTo(-w/2-e,-h/2-e);pr.lineTo(w/2+e,-h/2-e);pr.lineTo(w/2+e,h/2+e);pr.lineTo(-w/2-e,h/2+e);const fu=new T.Path;fu.moveTo(-w/2,-h/2);fu.lineTo(-w/2,h/2);fu.lineTo(w/2,h/2);fu.lineTo(w/2,-h/2);pr.holes.push(fu);
  const mo=new T.Mesh(new T.ExtrudeGeometry(pr,{depth:.1,bevelEnabled:true,bevelSize:.03,bevelThickness:.035,bevelSegments:3}),Mz[m]);mo.castShadow=true;g.add(mo);
  const mt=new T.MeshStandardMaterial({color:0x3a2a1c,roughness:.5});g.add(new T.Mesh(new T.PlaneGeometry(w,h),mt));g.children[1].position.z=.05;
  ld.load(foto(F.old[i],h>2.4?1100:600),t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const a=t.image.width/t.image.height,b=w/h;if(a>b){t.repeat.x=b/a;t.offset.x=(1-b/a)/2}else{t.repeat.y=a/b;t.offset.y=(1-a/b)*.62}mt.map=t;mt.color.set(0xffffff);mt.emissiveMap=t;mt.emissive.set(0xffffff);mt.emissiveIntensity=.09;mt.needsUpdate=true},0,()=>0);
  g.position.set(X,Y,.02);g.rotation.z=rz;S.add(g)};
 // quadros: [foto,x,y,larg,alt,moldura,rot]
 [[2,9.2,.35,2.5,3.35,0],[1,6.5,1.35,1.3,1.75,1,.012],[14,6.55,-.75,1.2,1.5,2,-.015],[11,12.4,.55,2.35,3.1,4],[5,14.9,1.35,1.35,1.75,3,.01],[0,14.85,-.7,1.3,1.6,1],
  [15,17.7,.3,2.4,3.2,2],[17,20.1,1.4,1.2,1.6,0,-.012],[10,20.15,-.6,1.25,1.65,1],[9,22.9,.45,2.4,3.2,3],[8,25.4,1.3,1.35,1.8,1,.014],[4,25.35,-.8,1.3,1.6,4],[13,28.1,.3,2.4,3.1,0]].forEach(a=>q(...a));
 // o quadro vazio, à espera
 (()=>{q(3,33.6,.45,2.5,3.3,3);const g=S.children[S.children.length-1];const k=document.createElement('canvas');k.width=600;k.height=792;const c=k.getContext('2d');const gr=c.createLinearGradient(0,0,600,792);gr.addColorStop(0,'#9aa3a3');gr.addColorStop(.45,'#e9efee');gr.addColorStop(.55,'#c3cbca');gr.addColorStop(1,'#6d7472');c.fillStyle=gr;c.fillRect(0,0,600,792);const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;const e=new T.Mesh(new T.PlaneGeometry(2.5,3.3),new T.MeshStandardMaterial({map:t,roughness:.16,metalness:.35}));e.position.z=.09;g.add(e)})();
 let W,H,mob;function tam(){W=innerWidth;H=innerHeight;mob=W<800;R.setSize(W,H,false);C.aspect=W/H;C.updateProjectionMatrix();const l=S.getObjectByName('logo');if(l)l.scale.setScalar(mob?.47:1)}tam();addEventListener('resize',tam);
 let mx=0,my=0,lx=0,ly=0,tt=-9;addEventListener('pointermove',e=>{if(e.pointerType!='mouse')return;mx=(e.clientX/W-.5)*2;my=-(e.clientY/H-.5)*2;tt=performance.now()/1000},{passive:true});
 correr($('#parede'),(p,v,t)=>{
  const X=33.6*passo(-.02,.97,p)*(.0)+33.6*lim((p-.03)/.92),z=(mob?10.5:8.2)-1.9*passo(.05,.16,p)+.5*passo(.8,.95,p);
  C.position.set(X-lim(v,-1,1)*.0+lx*.18,.15+ly*.1,z);C.lookAt(X+lx*.05,mob?-.35:.05,0);C.rotation.z+=lim(v*.05,-.02,.02);
  const idle=calmo||t-tt>4;const ax=idle?Math.sin(t*.6)*.35:mx,ay=idle?.15+Math.sin(t*.9)*.12:my;lx+=(ax-lx)*.055;ly+=(ay-ly)*.055;
  const fl=calmo?1:1+Math.sin(t*11)*.015+Math.sin(t*23.7)*.02,vh=Math.tan(19*Math.PI/180)*z,vw=vh*C.aspect;
  lan.position.set(X+lx*vw*.55,2.6+ly*.8,5.6);lan.target.position.set(X+lx*vw*.8,ly*vh*.7+.2,0);lan.intensity=150*fl;br.position.set(X+lx*vw*.8,ly*vh*.7,1.9);br.intensity=6*fl;
  leg.forEach(e=>e.classList.toggle('on',p>=+e.dataset.de&&p<+e.dataset.ate));R.render(S,C)
 });
}catch(e){console.warn(e);document.documentElement.classList.add('sem3d')}
