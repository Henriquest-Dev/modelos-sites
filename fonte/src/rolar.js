// o scroll de todas as páginas: GSAP + ScrollTrigger. Cada casa tem a sua coreografia em r/<site>.js
import gsap from'gsap';import{ScrollTrigger as ST}from'gsap/ScrollTrigger';import{SplitText}from'gsap/SplitText';import Lenis from'lenis';import casa from'casa-do-site';
export{gsap,ST,SplitText};export const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
export const mob=innerWidth<800,vh=n=>innerHeight*n/100,vw=n=>innerWidth*n/100,lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
export const cria=(html,pai,antes)=>{const t=document.createElement('template');t.innerHTML=html.trim();const e=t.content.firstChild;antes?pai.prepend(e):pai.append(e);return e};
// secção presa ao ecrã enquanto a cena corre
export const fixa=(s,len,f,o={})=>{s=typeof s=='string'?$(s):s;if(!s)return;s.dataset.p=1;const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:s,start:'top top',end:()=>'+='+innerHeight*len,pin:true,scrub:.55,invalidateOnRefresh:true,anticipatePin:1,...o}});f(tl,s);return tl};
export const anda=(t,v,o={})=>gsap.fromTo(t,v[0],{...v[1],ease:'none',scrollTrigger:{trigger:o.g||t,start:o.a||'top bottom',end:o.b||'bottom top',scrub:o.s??.5,invalidateOnRefresh:true}});
// corredor horizontal
export const corredor=(sec,fila,o={})=>fixa(sec,o.len||(mob?2.2:3),(tl,s)=>{const f=$(fila,s),d=()=>-(f.scrollWidth-s.clientWidth);tl.to(f,{x:d},0);o.f&&o.f(tl,s,f)});
let vel=0;export const velocidade=f=>gsap.ticker.add(()=>f(vel));
const T={
sobe:(h,o)=>{const s=new SplitText(h,{type:'lines',mask:'lines',tag:'span'});return gsap.from(s.lines,{yPercent:115,duration:1,stagger:.1,ease:'power4.out',...o})},
estica:(h,o)=>gsap.from(h,{fontStretch:'52%',opacity:.2,duration:1.1,ease:'power3.out',...o}),
peso:(h,o)=>{const s=new SplitText(h,{type:'words,chars',tag:'span'});return gsap.from(s.chars,{fontWeight:100,opacity:0,duration:.9,stagger:{each:.018,from:'start'},ease:'power2.out',...o})},
gira:(h,o)=>{const s=new SplitText(h,{type:'words,chars',tag:'span'});gsap.set(h,{perspective:900});return gsap.from(s.chars,{rotationX:-95,opacity:0,transformOrigin:'50% 100%',duration:.9,stagger:.022,ease:'back.out(1.5)',...o})},
lados:(h,o)=>{const s=new SplitText(h,{type:'lines',tag:'span'});return gsap.from(s.lines,{xPercent:i=>i%2?38:-38,opacity:0,duration:1.1,stagger:.07,ease:'power3.out',...o})},
foco:(h,o)=>{const s=new SplitText(h,{type:'words',tag:'span'});return gsap.from(s.words,{filter:'blur(16px)',opacity:0,y:14,duration:1.1,stagger:.07,ease:'power2.out',...o})},
carimbo:(h,o)=>{const s=new SplitText(h,{type:'words',tag:'span'});return gsap.from(s.words,{scale:1.9,opacity:0,duration:.5,stagger:.11,ease:'power4.in',...o})},
torto:(h,o)=>{const s=new SplitText(h,{type:'lines',mask:'lines',tag:'span'});return gsap.from(s.lines,{yPercent:120,rotation:7,transformOrigin:'0 100%',duration:1.1,stagger:.12,ease:'power3.out',...o})},
corre:(h,o)=>{const s=new SplitText(h,{type:'words',tag:'span'});return gsap.from(s.words,{x:()=>vw(30),skewX:-24,opacity:0,duration:.8,stagger:.07,ease:'power4.out',...o})},
cai:(h,o)=>{const s=new SplitText(h,{type:'words,chars',tag:'span'});return gsap.from(s.chars,{y:-70,rotation:()=>gsap.utils.random(-24,24),opacity:0,duration:.8,stagger:.02,ease:'bounce.out',...o})}
};
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
function liga(){
 gsap.registerPlugin(ST,SplitText);ST.config({ignoreMobileResize:true});const R=document.documentElement;R.classList.add('rl');const dentro=document.body.classList.contains('interior');
 if(!mob&&matchMedia('(pointer:fine)').matches){const l=new Lenis({lerp:.11,wheelMultiplier:1,anchors:true,prevent:n=>n.closest&&!!n.closest('dialog,iframe')});l.on('scroll',e=>{vel=e.velocity;ST.update()});gsap.ticker.add(t=>l.raf(t*1000));gsap.ticker.lagSmoothing(0);window.__lenis=l}
 else{let y=scrollY;gsap.ticker.add(()=>{vel+=((scrollY-y)-vel)*.2;y=scrollY})}
 const livre=e=>!e.closest('[data-p]'),abertura=dentro?null:$('main>section');
 if(!dentro&&casa.casa)casa.casa();
 // as fotografias aparecem com a forma da casa
 $$('main img').filter(m=>livre(m)&&!m.closest('.guia,.lg,.tol')&&(!abertura||!abertura.contains(m))).forEach(m=>{
  if(m.closest('.cabp')){m.classList.add('sg');gsap.fromTo(m,{'--p':0},{'--p':1,duration:1.5,delay:.1,ease:'power3.inOut',onComplete:()=>m.classList.remove('sg')});anda(m,[{scale:1.02},{scale:1.22}],{a:'top top',b:'bottom top'});return}
  m.classList.add('sg');gsap.fromTo(m,{'--p':0},{'--p':1,ease:casa.ease||'none',scrollTrigger:{trigger:m,start:'top 96%',end:casa.fim||'top 38%',scrub:.4,onUpdate:s=>m.classList.toggle('sg',s.progress<.999),onRefresh:s=>m.classList.toggle('sg',s.progress<.999)}});
  if(casa.foto)casa.foto(m)});
 // títulos
 const tt=T[casa.titulo||'sobe'];const h1=$('.cabp h1');document.fonts.ready.then(()=>{if(h1){tt(h1,{delay:.15});const p=$('.cabp .tx p');p&&gsap.from(p,{opacity:0,y:24,duration:.8,delay:.6})}
  $$('main h2').filter(h=>livre(h)&&!h.closest('.mold')&&(!abertura||!abertura.contains(h))).forEach(h=>tt(h,{scrollTrigger:{trigger:h,start:'top 86%',once:true}}));ST.refresh()});
 // caminhos para as outras páginas
 $$('.guia a').forEach((a,i)=>{const t={trigger:a,start:'top 100%',end:'top 55%',scrub:.5};gsap.from($('span',a),{x:()=>vw(i%2?16:-16),ease:'none',scrollTrigger:t});gsap.from($('img',a),{x:()=>vw(i%2?-24:24),rotation:i%2?-8:8,ease:'none',scrollTrigger:t})});
 // páginas interiores
 $$('.linhas article').forEach(a=>{const t={trigger:a,start:'top 95%',end:'top 50%',scrub:.5};gsap.from($('h2',a),{x:()=>vw(-7),ease:'none',scrollTrigger:t});gsap.from($('p',a),{x:()=>vw(7),opacity:0,ease:'none',scrollTrigger:t})});
 $$('.bloco').forEach((b,i)=>{anda($('div:not(.fo)',b),[{y:90},{y:-90}],{g:b})});$$('.duo>div').forEach((d,i)=>!mob&&anda(d,[{y:i%2?130:20},{y:i%2?-130:-20}],{g:d.parentNode}));
 const f0=$('.factos b');if(f0){const m=f0.textContent.match(/^([\d,]+)(.*)/);if(m){const v=parseFloat(m[1].replace(',','.')),o={v:0};gsap.to(o,{v,duration:1.6,ease:'power3.out',scrollTrigger:{trigger:f0,start:'top 88%',once:true},onUpdate:()=>f0.textContent=o.v.toFixed(1).replace('.',',')+m[2]})}gsap.from('.factos>div',{y:70,opacity:0,stagger:.12,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.factos',start:'top 85%',once:true}})}
 $$('.duvidas details').forEach(d=>gsap.from(d,{x:60,opacity:0,duration:.7,ease:'power3.out',scrollTrigger:{trigger:d,start:'top 92%',once:true}}));
 $$('.ementa li').forEach(l=>gsap.from(l,{opacity:.12,x:-26,ease:'none',scrollTrigger:{trigger:l,start:'top 96%',end:'top 72%',scrub:.3}}));
 const g=$('.gal');if(g&&!mob){if(g.classList.contains('tira')){g.style.overflow='hidden';fixa(g,2.4,tl=>tl.to(g,{scrollLeft:()=>g.scrollWidth-g.clientWidth}),{start:'center center'})}else $$('li',g).forEach((l,i)=>anda(l,[{y:(i%3)*46},{y:-(i%3)*46}],{g:l}))}
 if(dentro&&casa.dentro)casa.dentro();
 const no=$('.rodape b');if(no)document.fonts.ready.then(()=>{const s=new SplitText(no,{type:'words,chars',tag:'span'});gsap.from(casa.mao?s.words:s.chars,{yPercent:90,opacity:0,stagger:.05,ease:'none',scrollTrigger:{trigger:'.rodape',start:'top 95%',end:'top 45%',scrub:.5}})});
 let tm;const re=()=>{clearTimeout(tm);tm=setTimeout(()=>ST.refresh(),180)};$$('img').forEach(m=>m.complete||m.addEventListener('load',re,{once:true}));addEventListener('load',re);
}
if(!calmo)liga();
