import * as T from 'three';
import {Reflector} from 'three/examples/jsm/objects/Reflector.js';
import logo from './logos/f365.svg';
const G='https://lh3.googleusercontent.com/gps-cs-s/';
const F=[
 ['ALf8eb4gxviLuymDOvR-z_Pkh_UtFIhPfIWVfZXFqL2qQIb9DLc2CEeOMxEVW157nqg8G_UcT4T_ZTU1LeYlnvwSsEcBr1ZuJRQWn6vsMw8MUAbBbJCING8FvwWsMn3zzMwChZVoOv2aPg','A pista','O chão preto e a linha amarela que atravessa o ginásio.'],
 ['ALf8eb6jpkS35m4QxS9VqjKn1A0tE7ZoVrv1YNiPnRpm4nAFUkd3_BZVx_qgzUvCgULhXO5JYWvcXaltSaMFmEXbTEQVH23woXih7UoS2FYhoIownQSth9oUcx4AxU8ARq5JdsPlqYXt','Relva de sprint','Três corredores marcados, com trenós e bicicletas de ar ao lado.'],
 ['ALf8eb6kQ1kF3RGdvoXo4NbhkOSxAkTxFf4zFLZGK7EEBUK0QED60DlMG_oUizBKub5gC-HnWnw7ZObsWkBY98ZgwpjzJMK1bJdSyhf48nY_uJH2WCKCLbSxYkTArY8f0D6V6aL_5po','Sala de ciclismo','Luz azul, ecrãs ao fundo e uma bicicleta à sua espera.'],
 ['ALf8eb7Kf3gANXYPQHG3ji0VDdqaQZSfqhcwWhq8bZjwuPZpru4GZbn86JlqPZmdawnQskQ3YfAB51PmBcRjHQ12iJGL_XIHadLP_jFv4-oULFB4V3YifIvSLWrTaVHsORUSBcs3Xy_7','Cardio','Máquinas com ecrã táctil para escolher o treino.'],
 ['ALf8eb5kT8F2KK9DADiI18XOMoms60OmvJ95rKtSsF6JUhqv01IGEWTBNaJVmfkfs0JlkyioI0jjAjZoRgc3gzpAecYwSkm1XGQhMY4Zu-gQ170iZbmGhSzbK__9G-diGgLcHpocdD97','Musculação','Filas de máquinas e pesos num salão aberto.'],
 ['ALf8eb6MBOz24Oz7DwF3c9wB2bF4dTUdubZi0OSrfSgpRey-EaFq6LR2bR56ww_Olm1GUPrLApp5OLp3TXPfvB-izYycIvXCgOyO5jRAjGmd-mT0j04U7bQpWRxlal6GhRF9pideQJi5aw','Recepção','O 365 FitBar fica no mesmo edifício, para depois do treino.']
].map(([u,n,t])=>({u:G+u,n,t}));
const H={0:[7,13],1:[5,21],2:[5,21],3:[5,21],4:[5,21],5:[5,21],6:[6,17]},D=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
const $=i=>document.getElementById(i),lim=(x,a,b)=>Math.min(b,Math.max(a,x)),hm=h=>String(Math.floor(h)).padStart(2,'0')+':'+String(Math.floor(h%1*60)).padStart(2,'0');
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
// --- página
document.querySelectorAll('.zap').forEach(a=>a.href='https://wa.me/258870365365?text='+encodeURIComponent('Olá! Queria saber os preços e marcar uma visita ao ginásio.'));
const ag=(()=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Maputo',weekday:'short',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return{d:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday),h:+p.hour+p.minute/60}})();
const [ab,fe]=H[ag.d],aberto=ag.h>=ab&&ag.h<fe;
$('agora').textContent=aberto?'Ir para agora, '+hm(ag.h):'Ver o dia';
[1,2,3,4,5,6,0].forEach(d=>{const r=$('hor').tBodies[0].insertRow();if(d==ag.d)r.className='hoje';r.insertCell().textContent=D[d]+(d==ag.d?(aberto?', aberto agora':', fechado agora'):'');r.insertCell().textContent=H[d].map(hm).join(' às ')});
F.forEach(f=>{const g=document.createElement('figure'),i=new Image();i.loading='lazy';i.referrerPolicy='no-referrer';i.alt=f.n+' da 365 Fitness';i.draggable=false;i.onerror=()=>g.remove();i.src=f.u+'=w1600';const c=document.createElement('figcaption');c.textContent=f.n;g.append(i,c);$('tira').append(g)});
{const t=$('tira');let x=null,s;t.onpointerdown=e=>{if(e.pointerType!='mouse')return;x=e.clientX;s=t.scrollLeft;t.setPointerCapture(e.pointerId);t.classList.add('puxa')};t.onpointermove=e=>{if(x!=null)t.scrollLeft=s-(e.clientX-x)*1.2};t.onpointerup=t.onpointercancel=()=>{x=null;t.classList.remove('puxa')}}
// --- a pista: 05h a 21h
const PASSO=7,Z=h=>-(h-5)*PASSO,PARA=[[7.2,4],[9.6,1],[12,2],[14.4,3],[16.8,0],[19.2,5]];
const cenas=[...document.querySelectorAll('.cena')],pista=$('pista');
const prog=()=>lim(-pista.getBoundingClientRect().top/(pista.offsetHeight-innerHeight),0,1);
const vai=h=>scrollTo({top:pista.offsetTop+(lim(h,5,21)-5)/16.6*(pista.offsetHeight-innerHeight),behavior:calmo?'auto':'smooth'});
$('agora').onclick=()=>vai(aberto?Math.max(6.3,ag.h):7.2);
let sala=-1;
function textos(h){cenas.forEach(c=>c.classList.toggle('on',h>=c.dataset.de&&h<c.dataset.ate));$('hora').textContent=hm(lim(h,5,21));
 let m=PARA[0];for(const p of PARA)if(Math.abs(p[0]-h)<Math.abs(m[0]-h))m=p;if(m[1]!=sala){sala=m[1];$('sala').textContent=F[sala].n;$('texto').textContent=F[sala].t}}
textos(5);
{const cab=document.querySelector('header'),sl=document.querySelector('.salas'),f=()=>{const b=sl.getBoundingClientRect();cab.classList.toggle('claro',b.top<40&&b.bottom>40)};addEventListener('scroll',f,{passive:true});f()}
async function cena(){
 await Promise.all([document.fonts.load('850 100px Saira','0365'),document.fonts.ready]);
 const mob=innerWidth<800,r=new T.WebGLRenderer({canvas:$('c'),antialias:!mob,powerPreference:'high-performance'});
 r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.15;
 const s=new T.Scene();s.background=new T.Color(0);s.fog=new T.Fog(0,16,58);
 const cam=new T.PerspectiveCamera(50,1,.1,120);
 // reflexos: uma sala escura com tubos de luz
 {const e=new T.Scene();e.background=new T.Color(0x050505);const m=new T.MeshBasicMaterial({color:new T.Color(9,9,9)}),am=new T.MeshBasicMaterial({color:new T.Color(2.2,1.7,0)});
  for(const x of[-6,-2,2,6]){const b=new T.Mesh(new T.BoxGeometry(.35,.1,40),m);b.position.set(x,5,0);e.add(b)}const f=new T.Mesh(new T.PlaneGeometry(4,40),am);f.rotation.x=-Math.PI/2;f.position.y=-2;e.add(f);
  s.environment=new T.PMREMGenerator(r).fromScene(e,.02).texture}
 s.add(new T.HemisphereLight(0xffffff,0x6b5700,.5));const foco=new T.DirectionalLight(0xffffff,1.6);foco.position.set(-3,8,6);s.add(foco);
 // chão espelhado
 const esp=new Reflector(new T.PlaneGeometry(60,170),{textureWidth:mob?512:1024,textureHeight:mob?512:1024,color:0x7f7f7f});esp.rotation.x=-Math.PI/2;esp.position.set(0,-.012,-60);s.add(esp);
 const veu=new T.Mesh(new T.PlaneGeometry(60,170),new T.MeshBasicMaterial({color:0,transparent:true,opacity:.6}));veu.rotation.x=-Math.PI/2;veu.position.set(0,-.006,-60);s.add(veu);
 const deitado=(w,l,x,z,mat,y=0)=>{const m=new T.Mesh(new T.PlaneGeometry(w,l),mat);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);s.add(m);return m};
 const am=new T.MeshBasicMaterial({color:0xffd000,transparent:true,opacity:.93,toneMapped:false}),pr=new T.MeshBasicMaterial({color:0,toneMapped:false});
 deitado(3.6,128,0,-52,am);for(const x of[-2.35,2.35])deitado(.12,128,x,-52,am);
 // marcas de 15 em 15 minutos e horas no chão
 for(let q=0;q<=64;q++){const g=q%4==0;for(const x of[-1,1])deitado(g?.5:.26,g?.1:.05,x*(1.8-(g?.25:.13)),Z(5+q/4),pr,.004)}
 for(let h=5;h<=21;h++){const c=document.createElement('canvas');c.width=512;c.height=512;const x=c.getContext('2d');x.font='850 430px Saira';if('fontStretch'in x)x.fontStretch='extra-condensed';x.textAlign='center';x.textBaseline='middle';x.fillText(String(h).padStart(2,'0'),256,276);
  const t=new T.CanvasTexture(c);t.anisotropy=8;deitado(2.5,3.4,0,Z(h)-2.3,new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthWrite:false}),.006)}
 // tubos de luz, um troço por meia hora
 const tubos=[];const gt=new T.BoxGeometry(.13,.05,3.3);for(let k=-3;k<34;k++){const m=new T.MeshBasicMaterial({color:0xffffff,toneMapped:false,fog:true});const z=Z(5+k/2);for(const x of[-7,-2.6,2.6,7]){const b=new T.Mesh(gt,m);b.position.set(x,5.2,z);s.add(b)}tubos.push({m,h:5+k/2})}
 // painéis com as fotografias
 const car=new T.TextureLoader();car.setCrossOrigin('anonymous');
 const pg=new T.PlaneGeometry(1,1),quadros=PARA.map(([h,i],k)=>{const l=k%2?-1:1,m=new T.MeshBasicMaterial({color:0x111111,toneMapped:false}),p=new T.Mesh(pg,m);p.scale.set(mob?4.2:6.6,mob?2.8:4.4,1);p.position.set(l*(mob?2.7:5.4),mob?3.1:2.55,Z(h)-5.5);p.rotation.y=-l*(mob?.25:.5);s.add(p);p.visible=false;
  car.load(F[i].u+'=w1600',t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;m.map=t;m.color.set(0xffffff);m.needsUpdate=true;p.visible=true});return p});
 // barra carregada
 const bar=new T.Group(),aco=new T.MeshStandardMaterial({color:0xd9d9d9,metalness:1,roughness:.22}),bor=new T.MeshStandardMaterial({color:0x0c0c0c,roughness:.42,metalness:.1}),amb=new T.MeshStandardMaterial({color:0xffc800,roughness:.5,metalness:0});
 const cil=(ra,l,x,m)=>{const c=new T.Mesh(new T.CylinderGeometry(ra,ra,l,48),m);c.rotation.z=Math.PI/2;c.position.x=x;bar.add(c)};
 cil(.045,3.9,0,aco);
 const R=.74,perfil=(ra,e)=>{const p=[[.1,-e],[.24,-e],[.26,-e*.55],[ra*.76,-e*.55],[ra*.79,-e],[ra*.96,-e],[ra,-e*.7],[ra,e*.7],[ra*.96,e],[ra*.79,e],[ra*.76,e*.55],[.26,e*.55],[.24,e],[.1,e]].map(a=>new T.Vector2(...a));return new T.LatheGeometry(p,96)};
 const g1=perfil(R,.095),g2=perfil(R,.075);
 const c=document.createElement('canvas');c.width=c.height=1024;{const x=c.getContext('2d');x.translate(512,512);x.fillStyle='#000';x.textAlign='center';x.textBaseline='middle';x.font='850 170px Saira';for(const a of[0,Math.PI]){x.save();x.rotate(a);x.fillText('365',0,-268);x.restore()}x.font='850 88px Saira';for(const a of[Math.PI/2,-Math.PI/2]){x.save();x.rotate(a);x.fillText('20 KG',0,-272);x.restore()}}
 const ct=new T.CanvasTexture(c);ct.anisotropy=8;const face=new T.MeshBasicMaterial({map:ct,transparent:true,polygonOffset:true,polygonOffsetFactor:-2});
 for(const l of[-1,1]){const a=new T.Mesh(g1,amb),b=new T.Mesh(g2,bor);a.rotation.z=b.rotation.z=Math.PI/2;a.position.x=l*1.16;b.position.x=l*1.35;bar.add(a,b);
  cil(.085,.62,l*1.62,aco);cil(.13,.09,l*1.0,aco);cil(.13,.1,l*1.5,bor);
  const f=new T.Mesh(new T.CircleGeometry(R*.985,64),face);f.rotation.y=-l*Math.PI/2;f.position.x=l*(1.16-.058);bar.add(f)}
 bar.position.y=R;s.add(bar);
 // kettlebells ao longo da linha
 {const kb=new T.Group(),co=new T.Mesh(new T.SphereGeometry(.27,32,24),bor);co.scale.y=.92;co.position.y=.25;const as=new T.Mesh(new T.TorusGeometry(.17,.042,14,40),bor);as.position.y=.55;as.scale.y=1.05;const an=new T.Mesh(new T.CylinderGeometry(.205,.205,.07,40),amb);an.position.y=.43;kb.add(co,as,an);
  [[6.1,-2.9],[8.4,2.9],[8.55,3.5],[10.9,-2.9],[13.2,2.9],[15.6,-2.9],[15.72,-3.5],[18,2.9],[20.3,-2.9]].forEach(([h,x],i)=>{const k=kb.clone();k.position.set(x,0,Z(h));k.rotation.y=i;s.add(k)})}
 // letreiro com o logótipo sobre a pista
 let letreiro;
 {const vb=logo.match(/viewBox="0 0 (\d+) (\d+)"/),im=new Image();im.onload=()=>{const k=document.createElement('canvas');k.width=1400;k.height=1400*vb[2]/vb[1];k.getContext('2d').drawImage(im,0,0,k.width,k.height);const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const l=mob?3.4:5.4,m=new T.Mesh(new T.PlaneGeometry(l,l*vb[2]/vb[1]),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,fog:false,depthWrite:false}));m.position.set(mob?0:1.2,mob?3.5:3.05,Z(5)-9);s.add(m);letreiro=m};im.src='data:image/svg+xml,'+encodeURIComponent(logo.replace(/currentColor/g,'#F5D90F').replace('<svg ',`<svg width="${vb[1]}" height="${vb[2]}" `))}
 let alvo=5,h=5,mx=0,my=0,vis=true,t0=performance.now(),qual=Math.min(devicePixelRatio,mob?1.5:1.75);
 const tam=()=>{const p=$('c').parentElement;r.setPixelRatio(qual);r.setSize(p.clientWidth,p.clientHeight,false);cam.aspect=p.clientWidth/p.clientHeight;cam.fov=cam.aspect<.8?66:50;cam.updateProjectionMatrix()};tam();addEventListener('resize',tam);
 if(!mob)addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
 new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(pista);
 const olho=new T.Vector3(),px={x:0,y:0};let len=0,nq=0;
 function quadro(t){requestAnimationFrame(quadro);if(!vis)return;
  const dt=Math.min(.05,(t-(quadro.u||t))/1000);quadro.u=t;
  if(dt>.034)len++;else len=Math.max(0,len-1);if(len>50&&nq<2){nq++;len=0;qual*=.75;tam()}
  alvo=5+prog()*16.6;h+=(alvo-h)*(calmo?1:1-Math.exp(-dt*7));if(Math.abs(alvo-h)<.0005)h=alvo;textos(h);
  const hb=Math.min(h,21),z=Z(hb);bar.position.z=z-1.2;bar.rotation.x=z/R;
  // câmara: perto do chão na capa, sobe e olha para a fotografia mais próxima
  const ini=1-lim((h-5)/1.1,0,1),ent=lim((t-t0)/1700,0,1),k=calmo?1:1-Math.pow(1-ent,3);
  px.x+=(mx-px.x)*.05;px.y+=(my-px.y)*.05;
  let lado=0;PARA.forEach(([p],i)=>{const d=(h-p)/.85;lado+=(i%2?-1:1)*Math.exp(-d*d)});
  const fim=lim((h-20.2)/.9,0,1);
  cam.position.set(-lado*(mob?.3:1.5)-ini*1.7*(mob?.35:1)+px.x*.7,1.75-ini*.75+fim*.9-px.y*.35,z+5.6-ini*1.1+(1-k)*5);
  olho.set(lado*(mob?.9:2.1)-ini*(mob?.35:4.6),(mob?.75:1.35)+lado*lado*.35-ini*(mob?2.1:.75)-fim*(mob?1.4:.9),z-6);cam.lookAt(olho);
  // luzes: acendem em sequência ao abrir, apagam-se às 21h
  const des=lim((h-20.45)/1.0,0,1);
  tubos.forEach(({m,h:b},i)=>{let v=calmo?1:lim((t-t0-250-i*45)/70,0,1);if(v>0&&v<1)v=Math.random();const ap=lim(des*1.25-(i/tubos.length)*.25,0,1)>.5+((i*37)%10)/40;m.color.setScalar(ap?.015:v*1.0+.01)});
  const br=1-des*.86;foco.intensity=1.6*br*k;s.environmentIntensity=(.95*br)*k;am.color.setRGB(1*br,.63*br,0);quadros.forEach(q=>q.material.map&&q.material.color.setScalar(br));
  if(letreiro)letreiro.material.opacity=k*(1-lim((h-5.55)/.55,0,1));
  r.render(s,cam)}
 requestAnimationFrame(quadro)}
const semWebgl=()=>{document.documentElement.classList.add('sem3d');document.querySelector('.palco').style.backgroundImage='linear-gradient(rgba(0,0,0,.2),rgba(0,0,0,.75)),url('+F[0].u+'=w1600)'};
cena().catch(e=>{console.error(e);semWebgl()});
