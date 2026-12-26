import{$,$$,gsap,anda,fixa,cria,mob}from'../rolar.js';
// a capa às riscas levanta-se, tira a tira, e mostra a montra
export default{titulo:'sobe',casa(){const s=$('.montra'),N=mob?9:16;const c=cria('<div class="capa0" aria-hidden="true">'+'<i></i>'.repeat(N)+'</div>',s);fixa(s,1.7,tl=>{tl.fromTo($$('i',c),{yPercent:0},{yPercent:i=>i%2?-101:101,duration:.6,stagger:{each:.035,from:'center'},ease:'power2.inOut'}).fromTo($('img',s),{scale:1.4},{scale:1,duration:1.15},0).fromTo('.montra div:not(.capa0)',{yPercent:100},{yPercent:0,duration:.45,ease:'power2.out'},.85).to({},{duration:.3})});
if(!mob){anda('.cortes img:first-child',[{y:80},{y:-120}],{g:'.cortes'});anda('.cortes img+img',[{y:-60},{y:140}],{g:'.cortes'})}}};
