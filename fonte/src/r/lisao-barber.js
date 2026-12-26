import{$,$$,gsap,anda,corredor,fixa,velocidade,cria,mob,vw}from'../rolar.js';
// passeio de mota: a parede de fotografias passa ao lado
export default{titulo:'lados',mao:1,casa(){const s=$('.verde');s.classList.add('estrada');cria('<div class="faixa0" aria-hidden="true"></div>',s);corredor(s,'.tira',{len:mob?2.6:3.6,f:(tl,s,f)=>{tl.to('.estrada h2',{x:()=>-vw(46)},0).to('.faixa0',{backgroundPositionX:'-4200px'},0);$$('img',f).forEach((m,i)=>tl.fromTo(m,{objectPosition:'100% 50%'},{objectPosition:'0% 50%'},0))}});const I=$$('.tira img');let k=0;velocidade(v=>{k+=(Math.max(-9,Math.min(9,v*.16))-k)*.1;I.forEach(m=>m.style.transform=`skewX(${-k}deg)`)});
anda('.capa-listras',[{backgroundPositionX:'0px',scaleY:.35},{backgroundPositionX:'440px',scaleY:1.25}],{g:'.capa-listras'})}};
