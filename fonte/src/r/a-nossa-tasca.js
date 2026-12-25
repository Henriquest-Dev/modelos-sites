import{$,$$,gsap,ST,anda,fixa,vw,mob}from'../rolar.js';
// a ementa aquece quando passa a meio do ecrã; o prato roda como numa mesa giratória
export default{titulo:'foco',casa(){const L=$('#lista');ST.create({trigger:'.ementa',start:'top bottom',end:'bottom top',onUpdate(){const m=innerHeight*.52;$$('tr',L).forEach(r=>{const b=r.getBoundingClientRect(),q=Math.max(0,1-Math.abs(b.top+b.height/2-m)/170);r.style.setProperty('--q',q.toFixed(2))})}});
anda('.r2',[{rotation:-70,scale:.82},{rotation:60,scale:1.08}],{g:'.sala'});anda('.sala h2',[{y:120},{y:-160}],{g:'.sala'});anda('.s2',[{y:140},{y:-60}],{g:'.s2'})}};
