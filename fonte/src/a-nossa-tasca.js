import{$,$$,correr,horario,zap,marcar,passo,lim,calmo}from'./comum.js';import logo from'../logos/tasca.svg';
const N='258844506174',tz='Africa/Maputo',a=[[11.5,22]],b=[[11.5,23]],h=[a,a,a,a,b,a,b];horario(h,tz);zap(N,'Olá!');
marcar(N,h,tz,{fim:1,frase:o=>`Olá! Queria reservar mesa para ${o.q} pessoas, ${o.dia}, às ${o.hora}${o.nome?`, em nome de ${o.nome}`:''}. É possível?`});
const E={'Entradas':`Bolo do caco|160
Bolo do caco com manteiga de alho|190
Broa de milho|150
Azeitonas pretas|100
Ovos verdes, 3 unidades|300
Pimentos marinados|330
Peixinhos da horta|280
Confit de bacalhau|680
Moelas no tachinho|450
Pastéis de bacalhau, 1 ou 3|100 / 300
Chamuças, 1 ou 3|100 / 300
Croquetes, 1 ou 3|100 / 300
Rissóis de camarão, 1 ou 3|110 / 330
Salada de polvo|700
Carpaccio|600
Chouriço assado|790
Tempura de camarão|700
Camarão ao alhinho|750
Queijo de cabra|720`,'Pratos':`Franguinho à Nossa Tasca|960
Picanha na brasa, 2 pessoas|3.600
Espetada madeirense de alcatra|1.490
Espetada madeirense de filete|1.850
Espetada de frango com camarão e ananás|1.450
Costeletão|1.490
Bife de alcatra na brasa|1.650
Medalhões de filete|1.880
Bitoque|970 / 1.370
Prego no prato|850 / 1.250
Alheira com ovo e batata frita|850
Pianinho de porco|1.490
Bacalhau grelhado à Nossa Tasca, 1 ou 2 pessoas|2.150 / 4.300
Bife de atum com molho à vilão|1.700|Só na época
Garoupa com vegetais|1.150|Só na época`,'No bolo do caco':`Prego de alcatra|700
Prego de filete|850
Prego de frango|650`,'Saladas':`Frango e ananás|1.200
Atum|1.300
Grega|620`,'Acompanhamentos':`Couve salteada|300
Ananás grelhado|410
Feijão preto|460
Vegetais|380
Puré|250
Ovo|80`,'Sobremesas':`Tarte de caju|300
Pudim de veludo madeirense|290
Baba de camelo com caju|290
Bolo de chocolate húmido com gelado|350
Delícia de leite condensado e chocolate|320
Mousse de chocolate|320
Mousse de maracujá ou de lima|290
Fruta|350`};
const ab=$('.abas'),li=$('#lista');li.id='lista';li.setAttribute('role','tabpanel');
const ver=n=>{li.innerHTML='<table>'+E[n].split('\n').map((l,i)=>{const[x,y,z]=l.split('|');return`<tr style="--i:${i}"><td>${x}${z?`<small>${z}</small>`:''}</td><td>${y}</td></tr>`}).join('')+'</table>';li.setAttribute('aria-label',n);$$('button',ab).forEach(b=>{const s=b.textContent==n;b.setAttribute('aria-selected',s);b.tabIndex=s?0:-1})};
Object.keys(E).forEach(n=>{const b=document.createElement('button');b.type='button';b.role='tab';b.setAttribute('role','tab');b.textContent=n;b.onclick=()=>ver(n);ab.append(b)});ab.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();const B=$$('button',ab),i=(B.indexOf(document.activeElement)+d+B.length)%B.length;B[i].focus();B[i].click()};ver('Entradas');
// fundo: laranja com o logótipo, que arde e deixa ver o carvão
try{
 const c=$('#fogo'),g=c.getContext('webgl',{alpha:false,antialias:false});if(!g)throw 0;
 const V='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}',Fg=`precision highp float;uniform vec2 R,C;uniform float T,K,M;uniform vec4 L;uniform sampler2D S;
 float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 float b(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+vec2(17.,9.);a*=.5;}return s;}
 vec3 carvao(vec2 p){vec2 q=vec2(p.x,p.y);float pr=1.05-q.y;vec2 s=q*vec2(9.,13.)*mix(1.,1.5,q.y);s+=.35*vec2(b(s*1.3),b(s*1.3+7.));vec2 i=floor(s),f=fract(s);float d1=9.,d2=9.;float id=0.;
  for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 o=vec2(float(x),float(y)),r=o+.5+.42*vec2(h(i+o)-.5,h(i+o+3.7)-.5)*2.-f;float d=dot(r,r);if(d<d1){d2=d1;d1=d;id=h(i+o+9.1);}else if(d<d2)d2=d;}
  float e=sqrt(d2)-sqrt(d1);float br=.55+.45*sin(T*(.5+id)+id*20.);float br2=b(q*3.+vec2(0.,-T*.12));float calor=smoothstep(.95,.0,q.y)*(.45+br2);
  float fenda=exp(-e*6.5)*calor*(.55+1.1*b(q*4.+T*.05));float pele=b(s*3.)*.5+.5*b(s*9.);vec3 col=vec3(.035,.022,.018)+vec3(.085,.075,.07)*pele*smoothstep(0.,.35,e);
  col+=vec3(1.,.27,.035)*fenda*(1.+br);col+=vec3(1.,.75,.3)*pow(fenda,3.)*.55;col+=vec3(.9,.16,.02)*smoothstep(.62,.9,pele*(.6+.5*br))*calor*.9;return col*smoothstep(1.25,.1,q.y);}
 void main(){vec2 px=gl_FragCoord.xy,u=px/R;vec2 a=vec2((px.x-R.x*.5)/R.y,u.y);
  vec3 lar=mix(vec3(.985,.47,.12),vec3(.925,.33,.06),smoothstep(.0,1.15,length((u-vec2(.62,.45))*vec2(R.x/R.y,1.))));
  vec2 l=(px-L.xy)/L.zw;float tin=0.;if(l.x>0.&&l.x<1.&&l.y>0.&&l.y<1.)tin=texture2D(S,vec2(l.x,1.-l.y)).a;
  vec3 col=mix(lar,vec3(0.),tin);
  if(K>.001){float d=length((px-C)/R.y);float m=b(a*3.2+3.)*.75+b(a*11.)*.22+d*.62;float t=K*2.05-.08;float e=m-t;
   vec3 dep=carvao(vec2(a.x,u.y));float q=smoothstep(.0,.16,e);col*=mix(.06,1.,q);
   float fio=exp(-abs(e)*48.);col=e<0.?dep:col;col+=vec3(1.,.42,.06)*fio*1.25+vec3(1.,.85,.5)*exp(-abs(e)*150.);col+=vec3(.9,.2,.02)*exp(-abs(e)*11.)*.35*step(e,0.);}
  gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(1.)),1.);}`;
 const P=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,V],[g.FRAGMENT_SHADER,Fg]]){const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw g.getShaderInfoLog(o);g.attachShader(P,o)}g.linkProgram(P);g.useProgram(P);
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'p');g.vertexAttribPointer(g.getAttribLocation(P,'p'),2,g.FLOAT,false,0,0);
 const U=n=>g.getUniformLocation(P,n),uR=U('R'),uC=U('C'),uT=U('T'),uK=U('K'),uL=U('L');
 const im=new Image;im.onload=()=>{const k=document.createElement('canvas');k.width=2048;k.height=962;k.getContext('2d').drawImage(im,0,0,2048,962);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,k);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR)};
 im.src='data:image/svg+xml,'+encodeURIComponent(logo.replace(/currentColor/g,'#000').replace('<svg ','<svg width="1704" height="800" '));
 // fumo e faúlhas à frente do prato
 const f=$('#fumo'),x=f.getContext('2d'),pu=document.createElement('canvas');pu.width=pu.height=256;{const q=pu.getContext('2d');let s=3;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<46;i++){const a=r()*6.28,d=r()*62,X=128+Math.cos(a)*d,Y=128+Math.sin(a)*d,R=20+r()*44,z=q.createRadialGradient(X,Y,0,X,Y,R);z.addColorStop(0,'rgba(255,255,255,.1)');z.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=z;q.fillRect(0,0,256,256)}}
 let W,H,D,mob,lg,q=Math.min(devicePixelRatio,1.5);const tam=()=>{const e=$('#brasa .palco');W=e.clientWidth;H=e.clientHeight;mob=W<800;D=Math.min(devicePixelRatio,1.5);c.width=W*q;c.height=H*q;g.viewport(0,0,c.width,c.height);f.width=W*D;f.height=H*D;const o=$('.lg0');lg=[o.offsetLeft,o.offsetTop,o.offsetWidth,o.offsetHeight]};tam();addEventListener('resize',tam);
 const pr=$('.prato'),cp=$('.capa'),le=$('.lema');let mx=0,my=0,ax=0,ay=0;if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{mx=e.clientX/W-.5;my=e.clientY/H-.5},{passive:true});
 const fa=Array.from({length:90},()=>({v:0})),fu=Array.from({length:30},(_,i)=>({t:i/30,s:Math.random(),r:Math.random()*6}));let cx,cy,pw,lento=0;
 correr($('#brasa'),(p,v,t,dt)=>{
  ax+=(mx-ax)*.06;ay+=(my-ay)*.06;const a=passo(0,.85,p),k=passo(.2,.72,p);
  pw=pr.offsetWidth;const ph=pr.offsetHeight,bx=pr.offsetLeft+pw/2,by=pr.offsetTop+ph*.66,s=1+a*(mob?.12:.34),dx=(W*(mob?.5:.6)-bx)*a,dy=(H*(mob?.62:.66)-by)*a+Math.sin(t*1.1)*(calmo?0:5);
  pr.style.transform=`perspective(1400px) translate3d(${dx-ax*26}px,${dy-ay*16}px,0) rotateX(${-ay*7}deg) rotateY(${ax*9}deg) rotate(${-a*5}deg) scale(${s})`;cx=bx+dx;cy=by+dy;
  g.uniform2f(uR,c.width,c.height);g.uniform2f(uC,cx*q,(H-cy)*q);g.uniform1f(uT,t);g.uniform1f(uK,k);const lx=lg[0]+ax*20,ly=lg[1]+ay*12-a*20;g.uniform4f(uL,lx*q,(H-ly-lg[3])*q,lg[2]*q,lg[3]*q);g.drawArrays(g.TRIANGLES,0,3);
  const o=1-passo(.08,.24,p);cp.style.opacity=o;cp.style.visibility=o<.01?'hidden':'visible';const m=passo(.6,.78,p);le.style.opacity=m;le.style.transform=`translateY(${(1-m)*40}px)`;
  x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);if(calmo)return;
  fu.forEach(e=>{e.t+=dt*.11;if(e.t>1){e.t-=1;e.s=Math.random()}const y=cy-pw*s*.1-e.t*H*.62,X=cx+(e.s-.5)*pw*s*.62+Math.sin(e.t*5+e.r)*36+v*0,R=(130+e.t*360)*(mob?.6:1);x.globalAlpha=Math.sin(Math.PI*Math.min(1,e.t*1.05))*.26;x.save();x.translate(X,y);x.rotate(e.r+t*.12*(e.s>.5?1:-1));x.drawImage(pu,-R,-R,R*2,R*2);x.restore()});
  x.globalCompositeOperation=k>.05?'lighter':'source-over';fa.forEach((e,i)=>{if(e.v<=0){if(i>18+k*72)return;e.v=1;e.x=Math.random()*W;e.y=H+10;e.u=(Math.random()-.5)*50;e.w=-(110+Math.random()*260);e.z=.7+Math.random()*2.2;e.l=.16+Math.random()*.25;e.k=Math.random()*9}
   e.v-=dt*e.l;e.x+=(e.u+Math.sin(t*2.4+e.k)*46)*dt;e.y+=e.w*dt;x.globalAlpha=Math.max(0,Math.min(1,e.v*2.4))*(.6+.4*Math.sin(t*17+e.k));x.strokeStyle=k>.05?(e.z>2?'#ffd98a':'#ff8a2a'):'#ffe9b0';x.lineWidth=e.z;x.lineCap='round';x.beginPath();x.moveTo(e.x,e.y);x.lineTo(e.x-e.u*.03,e.y-e.w*.035);x.stroke()});x.globalAlpha=1;x.globalCompositeOperation='source-over';
  if(dt>.028&&q>.7){if(++lento>50){q*=.8;lento=0;tam()}}else lento=Math.max(0,lento-1);
 });
}catch(e){console.warn(e);document.documentElement.classList.add('sem3d')}
