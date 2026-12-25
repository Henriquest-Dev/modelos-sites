import{$,$$,gsap,anda,fixa,cria,mob,vw,vh}from'../rolar.js';
// das cinco às vinte e duas: a hora sobe com o peso
export default{titulo:'carimbo',casa(){const s=$('.hor');s.classList.add('turno');const c=cria('<p class="rel0" aria-hidden="true">05:00</p>',s,true),b=cria('<div class="ferro0" aria-hidden="true">'+Array.from({length:17},(_,i)=>`<i style="--h:${30+((i*7)%5)*4+i*3.2}%"></i>`).join('')+'</div>',s);const o={h:5};
fixa(s,mob?1.8:2.4,tl=>{tl.to(o,{h:22,duration:1,onUpdate:()=>{const m=Math.floor(o.h*4)/4;c.textContent=String(Math.floor(m)).padStart(2,'0')+':'+String(m%1*60).padStart(2,'0')}}).fromTo($$('i',b),{yPercent:-160,opacity:0},{yPercent:0,opacity:1,duration:.09,stagger:.054,ease:'power3.in'},0).fromTo('.turno h2',{x:()=>vw(6)},{x:0,duration:1},0).to({},{duration:.15})});
$$('.g img').forEach((m,i)=>anda(m,[{scale:.72,y:140},{scale:1,y:0}],{g:m,a:'top 100%',b:'top 40%'}))}};
