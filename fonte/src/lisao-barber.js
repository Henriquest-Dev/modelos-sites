import{$,correr,horario,zap,passo,lim,calmo}from'./comum.js';
const d=[[10,20]];horario([[],[],d,d,d,d,[[10,16]]],'Europe/Lisbon');zap('351963758158','Olá! Vi o site da Lisão Barber e queria marcar.');
// a fachada cresce a partir da porta até a sala ocupar o ecrã
const f=$('.fachada img'),fa=$('.fachada'),de=$('.dentro'),ti=$('.dentro h2'),ca=$('.cartao');const px=.512,py=.545,ar=1600/1539;let W,H,w,h,x0,y0;
const tam=()=>{W=innerWidth;H=innerHeight;w=Math.max(W*(W<800?1.35:1),H*ar);h=w/ar;x0=lim(W*(W<800?.5:.56)-w*px,W-w,0);y0=lim(H*.0-0,H-h,0);if(W<800)y0=0;f.style.cssText=`width:${w}px;height:${h}px;left:0;top:0;transform-origin:0 0`};tam();addEventListener('resize',tam);
correr($('#porta'),p=>{const k=passo(.08,.66,p),s=Math.exp(k*Math.log(5.2)),cx=x0+w*px,cy=y0+h*py,tx=cx+(W*.5-cx)*k,ty=cy+(H*.5-cy)*k;
 f.style.transform=`translate(${tx-w*px*s}px,${ty-h*py*s}px) scale(${s})`;const o=1-passo(.46,.64,p);fa.style.opacity=o;fa.style.visibility=o<.01?'hidden':'visible';
 de.style.transform=`scale(${1.32-.32*passo(.4,.92,p)})`;const t=passo(.66,.8,p);ti.style.opacity=t;const c=1-passo(.06,.2,p);ca.style.opacity=c;ca.style.visibility=c<.01?'hidden':'visible';ca.style.transform=`translateY(${(1-c)*50}px)`});
const t=$('#tira');let a=null;t.addEventListener('pointerdown',e=>{if(e.pointerType!='mouse')return;a=[e.clientX,t.scrollLeft];t.setPointerCapture(e.pointerId);t.classList.add('puxa')});t.addEventListener('pointermove',e=>{if(a)t.scrollLeft=a[1]-(e.clientX-a[0])*1.2});['pointerup','pointercancel'].forEach(n=>t.addEventListener(n,()=>{a=null;t.classList.remove('puxa')}));
