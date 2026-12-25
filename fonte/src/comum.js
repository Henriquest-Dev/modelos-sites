export const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
export const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
export const foto=(id,w=1600)=>`https://lh3.googleusercontent.com/gps-cs-s/${id}=w${w}`;
export const lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
export const passo=(a,b,v)=>{v=lim((v-a)/(b-a));return v*v*(3-2*v)};
const D=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
const hm=h=>String(Math.floor(h)).padStart(2,'0')+':'+String(Math.round(h%1*60)).padStart(2,'0');
// h: horas por dia da semana, 0 = domingo; [] = fechado
export function horario(h,tz){
  const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:tz,weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()).map(x=>[x.type,x.value]));
  const hoje=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday),ag=(+p.hour%24)+p.minute/60;
  const tb=$('#hor');
  if(tb)for(let i=1;i<8;i++){const d=i%7,r=tb.insertRow();if(d==hoje)r.className='hoje';r.insertCell().textContent=D[d];r.insertCell().innerHTML=h[d].length?h[d].map(x=>`<span style="white-space:nowrap">${hm(x[0])} às ${hm(x[1])}</span>`).join('<br>'):'Fechado'}
  let s='';const a=h[hoje].find(x=>ag>=x[0]&&ag<x[1]);
  if(a)s=`Aberto agora, até às ${hm(a[1])}`;
  else{const b=h[hoje].find(x=>x[0]>ag);if(b)s=`Abre hoje às ${hm(b[0])}`;else for(let i=1;i<8;i++){const d=(hoje+i)%7;if(h[d].length){s=`Abre ${i==1?'amanhã':D[d].toLowerCase()} às ${hm(h[d][0][0])}`;break}}}
  const dm=new Intl.DateTimeFormat('en-GB',{timeZone:tz,day:'2-digit',month:'2-digit'}).format(new Date());if(dm=='25/12'||dm=='01/01')s='Hoje é feriado, confirme por WhatsApp se há serviço';
  $$('.estado').forEach(e=>e.textContent=s);
  return {hoje,ag};
}
export function zap(num,txt){$$('a.zap').forEach(a=>{a.href=`https://wa.me/${num}?text=${encodeURIComponent(a.dataset.t||txt)}`;a.target='_blank';a.rel='noopener'})}
// formulário que escreve a mensagem; cada casa define as horas possíveis por dia
export function marcar(num,h,tz,{passoH=.5,fim=.5,extra='',frase}){
  const f=$('#marcar');if(!f)return;const {hoje,ag}=(()=>{const d=new Date(new Date().toLocaleString('en-US',{timeZone:tz}));return{hoje:d,ag:d.getHours()+d.getMinutes()/60}})();
  const dias=[];for(let i=0;dias.length<6&&i<14;i++){const d=new Date(hoje);d.setDate(d.getDate()+i);const hs=[];h[d.getDay()].forEach(([a,b])=>{for(let x=a;x<=b-fim+1e-6;x+=passoH)if(i||x>ag+.4)hs.push(x)});if(hs.length)dias.push({n:i==0?'Hoje':i==1?'Amanhã':`${D[d.getDay()]} ${d.getDate()}`,l:`${i<2?(i?'amanhã, ':'hoje, '):''}${D[d.getDay()].toLowerCase()} dia ${d.getDate()}`,hs})}
  const D1=$('.dias',f),H=$('#hora',f);
  D1.insertAdjacentHTML('beforeend',dias.map((d,i)=>`<label><input type="radio" name="dia" value="${i}" ${i?'':'checked'}><span>${d.n}</span></label>`).join(''));
  const m=()=>{const d=dias[+f.dia.value],v=H.value;H.innerHTML=d.hs.map(x=>`<option>${hm(x)}</option>`).join('');if([...H.options].some(o=>o.value==v))H.value=v;t()};
  const t=()=>{const d=dias[+f.dia.value],o=Object.fromEntries(new FormData(f));$('#msg',f).textContent=frase({...o,dia:d.l,hora:H.value})};
  f.addEventListener('change',e=>e.target.name=='dia'?m():t());f.addEventListener('input',t);
  f.addEventListener('submit',e=>{e.preventDefault();open(`https://wa.me/${num}?text=${encodeURIComponent($('#msg',f).textContent)}`,'_blank','noopener')});m();
}
// progresso amortecido de uma secção alta com palco fixo
export function correr(sec,cb){
  let v=0,vel=0,on=true;new IntersectionObserver(e=>on=e[0].isIntersecting,{rootMargin:'20%'}).observe(sec);
  const alvo=()=>lim((scrollY-sec.offsetTop)/Math.max(1,sec.offsetHeight-innerHeight));v=alvo();let a=performance.now();
  (function q(n){const dt=Math.min(.05,(n-a)/1000||0);a=n;if(on){const x=alvo(),o=v;v=calmo?x:v+(x-v)*(1-Math.exp(-dt*6));vel=dt?(v-o)/dt:0;cb(v,vel,n/1000,dt)}requestAnimationFrame(q)})(a);
}
