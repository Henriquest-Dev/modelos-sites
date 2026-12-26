from tipos import tipo
import re,os,json,subprocess,shutil
from paginas import T,C,D0
from dados import D
DIAS=['domingo','segunda','terça','quarta','quinta','sexta','sábado']
def rcss(R,n):rd=lambda x:open(f'{R}/src/r/{x}.css').read();return '\n'+rd('comum')+rd(n)
def rolar(R,n,NM):subprocess.run([NM+'/.bin/esbuild',R+'/src/rolar.js','--bundle','--minify','--format=esm','--target=es2020','--log-level=warning',f'--alias:casa-do-site={R}/src/r/{n}.js',f'--outfile={R}/../{n}/rolar.js'],check=True,env={**os.environ,'NODE_PATH':NM})
def raiz(n):
    t=T[n];return f"\n:root{{--nb:{t['nb']};--nf:{t['nf']};--ac0:{t['ac']};--sac0:{t['sac']};--b20:{t['b2']};--f20:{t['f2']};--f0:{t['f']};--fh0:{t['fh']};--ph0:{t['ph']}}}\n"
def cssnav(R):s=open(R+'/src/paginas.css').read();return s[:s.index('/* páginas interiores */')]
NAVJS=None
def navjs():
    global NAVJS
    NAVJS=NAVJS or '<script>'+open(os.path.dirname(os.path.abspath(__file__))+'/src/nav.js').read().strip()+'</script>';return NAVJS
def nav(n,p,b):
    c=C[n]['nav'];d=D.get(n) or D0[n];cur=lambda x:' aria-current="page"' if x==p else ''
    L=''.join(f'<a href="{b}{x}/"{cur(x)}>{y}</a>' for x,y in c[:-1]);x,y=c[-1]
    return f'<div class="nv" role="navigation" aria-label="Páginas"><div><a class="casa0" href="{b or "./"}">{d["n"].replace(" Cabeleireiro","")}</a><div class="ls">{L}</div><a class="cta" href="{b}{x}/"{cur(x)}>{y}</a><button type="button" aria-expanded="false">Menu</button></div></div>'
CRED={'hmgarage':'Carro 3D: <a href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept">Car Concept</a>, de Eric Chadwick e DGG, <a href="https://creativecommons.org/licenses/by/4.0/deed.pt">CC BY 4.0</a>, com cores e peças alteradas. '}
def rodape(n,b):
    d=D.get(n) or D0[n];c=C[n]['nav']
    return f'<footer class="rodape"><div><b>{d["n"]}</b><p style="margin-top:14px">{d["end"]}</p></div><div><a href="{b or "./"}">Início</a>'+''.join(f'<a href="{b}{x}/">{y}</a>' for x,y in c)+f'</div><div><a href="tel:+{d["num"]}">{d["tel"]}</a>'+('' if n=='white-pearl-clinic' else f'<a target="_blank" rel="noopener" href="https://wa.me/{d["num"]}">WhatsApp</a>')+f'<a target="_blank" rel="noopener" href="https://www.google.com/maps?cid={d["cid"]}&hl=pt-PT">Ver no Google Maps</a></div><small>{CRED.get(n,"")}Site de demonstração, por aprovar pelo negócio.</small></footer>'
def guia(n):
    c=C[n];o=''
    for x,y in c['nav'][:-1]:
        f={'sobre':c['sobre'][2],'galeria':c['gal'] and c['gal'][2][0][0]}.get(x) or c['serv'][2]
        o+=f'<a href="{x}/"><span>{y}</span><img f="{f}" sizes="30vw" alt=""></a>'
    return f'<section class="guia" aria-label="Mais páginas">{o}</section>'
def entrada(h,n):
    h=re.sub(r'<header>.*?</header>|<nav aria-label="Principal">.*?</nav>','',h,count=1,flags=re.S)
    h=h.replace('<main',nav(n,'','')+'<main',1)
    m=[i for i in(h.find('<section class="marca'),h.find('<section class="ped"'),h.find('<section class="reserva'),h.find('<section class="marcacao'),h.find('<section class="capa-listras'),h.find('<section class="lig2'),h.find('<section class="onde')) if i>0]
    i=min(m);h=h[:i]+guia(n)+h[i:]
    return h.replace('</main>','</main>'+rodape(n,'')+navjs(),1)
def home365(R):
    n='365-fitness';src=R+'/src/365-fitness.base.html';o=R+'/../'+n+'/index.html'
    if not os.path.exists(src):shutil.copy(o,src)
    h=open(src).read();F=json.load(open(R+'/fotos.json'))
    h=re.sub(r'(<header><div>.*?</a>)<a class="bt zap".*?</a>',r'\1',h,count=1,flags=re.S);h=h.replace('<main',nav(n,'','')+'<main',1)
    g=re.sub(r'f="f365\.(\d)"',lambda m:f'referrerpolicy="no-referrer" loading="lazy" src="https://lh3.googleusercontent.com/gps-cs-s/{F["f365"][int(m[1])]}=w700"',guia(n))
    h=h.replace('<section class="vir"',g+'<section class="vir"',1);h=re.sub(r'<footer>.*?</footer>',rodape(n,'')+navjs(),h,flags=re.S).replace('</body>','<script type="module" src="rolar.js"></script></body>',1).replace('</style>',raiz(n)+cssnav(R)+'.rodape a{color:inherit}'+rcss(R,n)+tipo(n,f'{R}/../{n}','')+'</style>',1);open(o,'w').write(h)
def hm(x):return f'{int(x)}h'+(f'{round(x%1*60):02d}' if x%1 else '')
def fecha(d):
    if not d['h']:return None
    f=[DIAS[i] for i in(1,2,3,4,5,6,0) if not d['h'][i]];return f
def junta(L):return L[0] if len(L)==1 else ', '.join(L[:-1])+' e '+L[-1]
def duvidas(n,d,b,verbo):
    f=fecha(d);tel=n=='white-pearl-clinic';canal='telefone' if tel else 'WhatsApp'
    q=[(f'Como é que {verbo}?',f'Por {canal}, para o {d["tel"]}. '+('Diga o que sente e quando pode ir.' if tel else 'A página de contactos escreve a mensagem por si e só falta enviar.'))]
    if f is None:q.append(('Qual é o horário?','O horário não está publicado no Google. Confirme por WhatsApp antes de ir.'))
    elif f:q.append(('Há algum dia fechado?',f'Sim: {junta(f)}. '+'Nos feriados, confirme antes de sair de casa.'))
    else:q.append(('Abre todos os dias?','Sim, segundo o horário publicado no Google. Nos feriados, confirme antes de sair de casa.'))
    q.append(('Onde fica?',re.sub(r'<br>',', ',re.sub(r'<small>.*?</small>','',d['end'])).rstrip(', ')+f'. O mapa e as direcções estão na <a href="{b}contactos/">página de contactos</a>.'))
    q.append(('E os preços?',{'meia-tigela':'Peça a ementa do dia por WhatsApp.','a-nossa-tasca':'Os da ementa são os publicados no Google. Confirme na casa se algum mudou.','tasca-do-galo':'Os da ementa são os da fotografia publicada no Google. Confirme na casa.','taberna-da-eduarda':'Os do quadro mudam com o peixe do dia.'}.get(n,f'Pergunte por {canal} antes de {"marcar" if tel or "marco" in verbo else "decidir"}.')))
    return '<section class="duvidas" aria-labelledby="td"><h2 id="td">Antes de vir</h2><div>'+''.join(f'<details{" open" if not i else ""}><summary>{a}</summary><p>{r}</p></details>' for i,(a,r) in enumerate(q))+'</div></section>'
def ementa(R,k):
    if k=='tasca':
        s=open(R+'/src/a-nossa-tasca.js').read();s=s[s.index('const E={')+9:];s=s[:s.index('`};')+1]
        G=[(a.strip("'"),b.split('\n')) for a,b in re.findall(r"('[^']+'):`([^`]*)`",s)];u=' MT'
    elif k=='galo':
        s=open(R+'/src/tasca-do-galo.js').read();q=re.findall(r'[SM]=`([^`]*)`',s)[:2];e=lambda x:f'{float(x):.2f}'.replace('.',',')
        G=[(t,[f'{l.split("|")[0]}|{e(l.split("|")[1])}' for l in b.split('\n')]) for t,b in zip(('Sandes','Mistas'),q)]+[('Para juntar',['Batatas fritas, dose|1,90','Queijo|1,50'])];u=' €'
    else:G=[('Peixe na brasa',['Sardinha|13,50','Carapau|13,50','Peixe-espada preto|14,00','Salmão|14,00','Dourada|14,00','Perca|15,00','Cantarilho|15,00','Robalo|15,00'])];u=' €'
    return '<section class="ementa">'+''.join(f'<div><h2>{t}</h2><ul>'+''.join((lambda p:f'<li><span>{p[0]}{" ("+p[2].lower()+")" if len(p)>2 else ""}</span><b>{p[1]}{u}</b></li>')(l.split('|')) for l in b)+'</ul></div>' for t,b in G)+'</section>'
def topo(n,t,p,f,alt='',curta=False):
    c=T[n]['cab'];s='100vw' if c=='cheia' else '(max-width:800px) 100vw, 50vw'
    return f'<section class="cabp {c}"><div class="tx"><h1>{t}</h1><p>{p}</p></div><div class="fo"><img f="{f}" loading="eager" sizes="{s}" alt="{alt}"></div></section>'
def paginas(R,n,d,L,F,img,onde,form,cabeca,NM):
    t=T[n];c=C[n];b='../';ff='';tel=n=='white-pearl-clinic'
    for x in L[n] if n=='old-beard' else []:
        f=x.split(':')[0];w={'anybody':'50% 150%','archivo':'62% 125%','nunito-sans':'75% 125%','Saira':'50% 125%'}.get(f,'75% 100%');ar='saira' if f=='Saira' else f
        ff+=f'@font-face{{font-family:"{f}";src:url(../{ar}.woff2) format("woff2");font-weight:100 900;font-stretch:{w};font-display:swap}}\n'
    rd=lambda x:open(f'{R}/src/{x}.css').read()
    css=ff+rd('comum')+rd('novos')+f":root{{--f:{t['f']};--fh:{t['fh']};--ph:{t['ph']};--bg:{t['bg']};--fg:{t['fg']};--b2:{t['b2']};--f2:{t['f2']};--ac:{t['ac']};--sac:{t['sac']};--r:{t['r']};--ls:{t['ls']};--lh:{t['lh']};--forma:{t['forma']};--raio:{t['raio']};--hoje:inherit}}"+raiz(n)+rd('paginas')+t['x']+rcss(R,n)+tipo(n,f'{R}/../{n}','../')
    restaurante='ementa' in c;verbo='reservo mesa' if restaurante else 'peço quarto' if n=='green-stay-house' else 'marco'
    chama=c['nav'][-1][1];fecho=f'<section class="fecho"><h2>{c["cont"][0]}</h2><a class="bt" href="{b}contactos/">{chama}</a></section>'
    P={}
    s=c['serv'];pasta=c['nav'][0][0]
    if c.get('ementa') and c['ementa']!='perguntar':corpo=ementa(R,c['ementa'])
    elif t['serv']=='linhas':corpo='<section class="linhas">'+''.join(f'<article><h2>{a}</h2><p>{x}</p><img f="{f}" sizes="30vw" alt="{a}"></article>' for a,x,f in s[3])+'</section>'
    else:corpo=''.join(f'<section class="bloco"><div class="fo"><img f="{f}" alt="{a}"></div><div><h2>{a}</h2><p>{x}</p></div></section>' for a,x,f in s[3])
    P[pasta]=(s[0],topo(n,*s[:3])+f'<div>{corpo}</div>'+duvidas(n,d,b,verbo)+fecho)
    s=c['sobre'];ab=(lambda f:'Todos os dias' if f==[] else 'Fecha '+junta(f) if f else 'Horário a confirmar')(fecha(d))
    P['sobre']=(s[0],topo(n,*s[:3])+f'<section class="duo{" um" if len(s[3])==1 else ""}">'+''.join(f'<div><img f="{f}" alt="{a}"><h2>{a}</h2><p>{x}</p></div>' for a,x,f in s[3])+f'</section><section class="factos"><div><b>{d["nota"]} em 5</b>no Google, com {d["crit"]} críticas</div><div><b>{ab}</b>{"Confirme por WhatsApp" if fecha(d) is None else "Veja as horas nos contactos"}</div><div><b>{re.sub("<small>.*?</small>","",d["end"]).split("<br>")[-1].split(",")[-1].strip() or "Maputo"}</b>{re.sub("<small>.*?</small>","",d["end"]).split("<br>")[0]}</div></section><section class="dono"><h2>A história, contada por quem a fez</h2><div><p>Como começou, quem trabalha cá e o que a casa faz questão de fazer bem.</p><em>Este texto é para completar com o dono</em></div></section>'+fecho)
    if c['gal']:P['galeria']=(c['gal'][0],f'<section class="cabp curta"><div class="tx" style="padding-left:var(--lado);padding-right:var(--lado);padding-bottom:clamp(36px,4vw,60px)"><h1>{c["gal"][0]}</h1><p>{c["gal"][1]}</p></div></section><ul class="gal {t["gal"]}">'+''.join(f'<li><button type="button" aria-label="Ampliar: {a}"><img f="{f}" alt="{a}"></button></li>' for f,a in c['gal'][2])+'</ul>'+fecho)
    s=c['cont'];fo=c['form']
    if fo=='estadia':
        h=open(R+'/src/green-stay-house.html').read();q=re.search(r'<form id="est">.*?</form>',h,re.S)[0];meio=f'<section class="pedir">{q}<img f="green.5" alt="Toalhas verdes bordadas"></section>'
    elif fo:meio=f'<section class="pedir">{form(*fo)}<img f="{c["sobre"][2]}" alt=""></section>'
    elif tel:meio=f'<section class="pedir"><div><h2>Ligue para a recepção</h2><p style="font-size:clamp(44px,7vw,120px);font-family:var(--fh);line-height:1.2"><a href="tel:+{d["num"]}">{d["tel"]}</a></p><p>Diga o que sente e que dias lhe dão jeito.</p></div><img f="pearl.2" alt="Dentista a atender um paciente"></section>'
    else:meio=f'<section class="pedir"><div><h2>O que dizer na mensagem</h2><ul style="font-size:23px;line-height:1.7;margin:22px 0 28px;padding-left:1.1em"><li>Marca, modelo e ano</li><li>O que o carro está a fazer</li><li>Desde quando</li></ul><a class="bt zap" data-t="Olá! O meu carro é um [marca, modelo, ano]. O que se passa é: ">Abrir a mensagem</a></div><img f="{c["serv"][2]}" alt=""></section>'
    P['contactos']=(s[0],topo(n,*s)+meio+onde(d,'Onde fica'))
    for p,(tit,h) in P.items():
        o=f'{R}/../{n}/{p}';os.makedirs(o,exist_ok=True)
        h=cabeca(d,t['b2'],f'{tit} | {d["n"]}').replace('<body>','<body class="interior">')+nav(n,p,b)+'<main>'+h+'</main>'+rodape(n,b)+navjs()+'<script type="module" src="../pagina.js"></script><script type="module" src="../rolar.js"></script></body></html>'
        h=re.sub(r'<img [^>]*\bf="[^>]*>',img,h).replace('{{css}}',css);open(o+'/index.html','w').write(h)
    js=R+'/src/pagina.js'
    if fo=='estadia':
        g=open(R+'/src/green-stay-house.js').read();i=g.index("const e=$('#e')");open(R+'/src/_p.js','w').write(open(js).read()+"\nif($('#est')){"+g[i:]+'}');js=R+'/src/_p.js'
    subprocess.run([NM+'/.bin/esbuild',js,'--bundle','--minify','--format=esm','--target=es2020','--log-level=warning','--define:D='+json.dumps({**{k:d[k] for k in('n','num','h','tz')},'t':'mesa' if restaurante else 'visita' if n in('365-fitness','armadura-gym') else 'carro' if n in('sd-auto','auto-abreu') else ''}),f'--outfile={R}/../{n}/pagina.js'],check=True)
    if fo=='estadia':os.remove(js)
