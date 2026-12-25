import{$,$$,calmo}from'./comum.js';import{arranca}from'./arranque.js';arranca('Olá!');
const S=`Bifinhos de frango|2.9|#e2b26a
Pregos|3.6|#8a4b2c
Entremeadas|2.6|#c9785a
Torresmos na brasa|3|#b0612f
Couratos|2.1|#d9964e
Lombinhos|2.8|#c98f62
Lombinhos com molho de mostarda|2.9|#c98f62|#e5b21c
Lombinhos com queijo|4.3|#c98f62|#f4c94c
Chouriço de carne|2.9|#a4302a
Chouriço de sangue|2.9|#3d1c1f`,M=`Entremeada e lombinho|3.9|#c9785a|#c98f62
Lombinho e courato|3.9|#c98f62|#d9964e
Chouriço de carne e lombinho|4.4|#a4302a|#c98f62
Chouriço de sangue e entremeada|4.4|#3d1c1f|#c9785a`;const L=[...S.split('\n'),...M.split('\n')].map(l=>l.split('|')),e=n=>(+n).toFixed(2).replace('.',',')+' €';
const r=(l,i)=>`<label><input type="radio" name="s" value="${i}" ${i==1?'checked':''}>${l[0]}<b>${e(l[1])}</b></label>`;
$('#op').innerHTML=`<fieldset><legend>Sandes</legend>${L.slice(0,10).map(r).join('')}</fieldset><fieldset><legend>Mistas</legend>${L.slice(10).map((l,i)=>r(l,i+10)).join('')}</fieldset><fieldset><legend>Para juntar</legend><label><input type="checkbox" name="b">Batatas fritas, dose<b>1,90 €</b></label><label><input type="checkbox" name="q">Queijo<b>1,50 €</b></label></fieldset>`;
const ver=()=>{const l=L[+$('[name=s]:checked').value],b=$('[name=b]').checked,q=$('[name=q]').checked;const T=[['74%',62,'linear-gradient(#e8b979,#c98a44)','14px 14px 46px 46px'],['80%',20,'#6fa04a','10px']];T.push(['82%',34,l[2],'16px']);if(l[3])T.push(['80%',26,l[3],'14px']);if(q)T.push(['84%',14,'#f7cf55','3px']);T.push(['76%',96,'radial-gradient(circle at 30% 30%,#fff6 0 3px,#0000 4px) 0 0/46px 34px,linear-gradient(#edc387,#c9853c)','110px 110px 16px 16px']);
 let y=20,h='';T.forEach(([w,a,c,rr],i)=>{h+=`<i style="width:${w};height:${a}px;background:${c};border-radius:${rr};bottom:${y}px;animation-delay:${i*70}ms;z-index:${i}"></i>`;y+=a-5});if(b)for(let i=0;i<9;i++)h+=`<i style="width:13px;height:${70+i%3*14}px;background:#f3c044;border-radius:3px;left:${86+i%5*3}%;bottom:14px;rotate:${(i-4)*7}deg;animation-delay:${400+i*30}ms;z-index:${9+i}"></i>`;$('#pilha').innerHTML=h;
 const t=+l[1]+(b?1.9:0)+(q?1.5:0),n=l[0].toLowerCase()+(q?' com queijo':'')+(b?' e batatas fritas':'');$('.tot').textContent=`${l[0]}${q?', queijo':''}${b?', batatas':''}: ${e(t)}`;$('#ped').href=`https://wa.me/${D.num}?text=${encodeURIComponent(`Olá! Queria uma sande: ${n}. Dá para encomendar?`)}`};$('#op').addEventListener('change',ver);ver();