import{$,correr,horario,zap,marcar,passo,lim,calmo}from'./comum.js';
const N='258848268606',tz='Africa/Maputo',a=[[8,22]],h=[[[8,21]],a,a,[[9,22]],a,a,a];horario(h,tz);zap(N,'Olá! Vi o site do Meia Tigela.');
marcar(N,h,tz,{fim:1,frase:o=>`Olá! Queria reservar mesa para ${o.q} ${o.q==1?'pessoa':'pessoas'}, ${o.dia}, às ${o.hora}${o.nome?`, em nome de ${o.nome}`:''}. É possível?`});
const r=$('[name=q]');r.addEventListener('input',()=>$('#nq').value=r.value);
// fios de luzes com corda a sério (verlet): o rato e o scroll abanam-nas
const c=$('#c'),x=c.getContext('2d');let W,H,D,F=[];
function monta(){D=Math.min(devicePixelRatio,1.75);W=innerWidth;H=innerHeight;c.width=W*D;c.height=H*D;const m=W<800;
 F=[[-.04,.05,1.04,.16,.17],[-.04,.27,.62,-.03,.12],[.36,-.03,1.05,.34,.15]].map(([x0,y0,x1,y1,s],k)=>{const n=Math.round((m?11:20)*(k?.75:1)),L=Math.hypot((x1-x0)*W,(y1-y0)*H)*(1+s*(m?1.1:.55))/n;return{L,P:Array.from({length:n+1},(_,i)=>{const t=i/n,X=(x0+(x1-x0)*t)*W,Y=(y0+(y1-y0)*t)*H+Math.sin(t*Math.PI)*s*H;return{x:X,y:Y,a:X,b:Y,f:i==0||i==n}})}});for(let i=0;i<200;i++)anda(0,0)}
let mx=-999,my=-999,vx=0,vy=0;addEventListener('pointermove',e=>{vx=e.clientX-mx;vy=e.clientY-my;if(Math.abs(vx)>200)vx=vy=0;mx=e.clientX;my=e.clientY},{passive:true});
function anda(t,v){for(const f of F){f.P.forEach((p,i)=>{if(p.f)return;const dx=(p.x-p.a)*.985,dy=(p.y-p.b)*.985;p.a=p.x;p.b=p.y;p.x+=dx+Math.sin(t*.8+i*.35)*.012;p.y+=dy+.32-v*1.1;const d=Math.hypot(p.x-mx,p.y-my);if(d<110){p.x+=vx*.05*(1-d/110);p.y+=vy*.05*(1-d/110)}});
 for(let k=0;k<14;k++)for(let i=1;i<f.P.length;i++){const p=f.P[i-1],q=f.P[i],dx=q.x-p.x,dy=q.y-p.y,l=Math.hypot(dx,dy)||1,e=(l-f.L)/l/2*((p.f||q.f)?2:1);if(!p.f){p.x+=dx*e;p.y+=dy*e}if(!q.f){q.x-=dx*e;q.y-=dy*e}}}vx*=.9;vy*=.9}
const S=document.createElement('canvas');S.width=S.height=160;{const g=S.getContext('2d'),q=g.createRadialGradient(80,80,0,80,80,80);q.addColorStop(0,'rgba(255,236,180,1)');q.addColorStop(.1,'rgba(255,205,110,.75)');q.addColorStop(.35,'rgba(255,160,50,.2)');q.addColorStop(1,'rgba(255,140,30,0)');g.fillStyle=q;g.fillRect(0,0,160,160)}
monta();let lw=W;addEventListener('resize',()=>{if(innerWidth!=lw||Math.abs(innerHeight-H)>140){lw=innerWidth;monta()}});
const n=$('.noite'),d=$('.dia'),u=$('.um'),o=$('.dois');
correr($('#jardim'),(p,v,t)=>{
 const k=passo(.3,.72,p);n.style.opacity=k;d.style.filter=`brightness(${1-.45*passo(.15,.6,p)}) saturate(${1+.25*passo(.1,.4,p)}) sepia(${.35*passo(.1,.35,p)*(1-k)})`;const z=1.02+p*.07;d.style.transform=n.style.transform=`scale(${z})`;
 const a=1-passo(.14,.3,p),b=passo(.66,.8,p);u.style.opacity=a;u.style.visibility=a<.01?'hidden':'visible';o.style.opacity=b;o.style.visibility=b<.01?'hidden':'visible';
 if(!calmo)anda(t,lim(v,-.6,.6));x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);
 F.forEach((f,j)=>{x.strokeStyle='rgba(10,20,14,.9)';x.lineWidth=2;x.beginPath();f.P.forEach((q,i)=>{const w=f.P[i+1];i?w&&x.quadraticCurveTo(q.x,q.y,(q.x+w.x)/2,(q.y+w.y)/2):x.moveTo(q.x,q.y)});x.stroke();
  f.P.forEach((q,i)=>{if(q.f)return;const l=passo(0,.05,p-.24-(i/f.P.length*.24+j*.07)),r=W<800?5:7.5;x.fillStyle='#1b1b1b';x.fillRect(q.x-3,q.y,6,8);if(l>0){x.globalCompositeOperation='lighter';x.globalAlpha=l*(calmo?1:.93+Math.sin(t*3+i*7+j)*.07);const R=(W<800?46:78);x.drawImage(S,q.x-R,q.y+13-R,R*2,R*2);x.globalAlpha=1;x.globalCompositeOperation='source-over'}
   x.fillStyle=l>0?`rgb(255,${200+l*44|0},${120+l*90|0})`:'rgba(240,235,220,.85)';x.beginPath();x.ellipse(q.x,q.y+8+r,r*.86,r*1.1,0,0,7);x.fill()})});
});
