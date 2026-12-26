#!/usr/bin/env python3
"""Uso: python3 build.py [site ...]. Junta fonte/src/<site>.{html,css,js} em ../<site>/"""
from urllib.parse import quote
import re,json,sys,os,shutil,subprocess
from dados import D
from paginas import D0,T,C
from tipos import tipo
from interior import *
R=os.path.dirname(os.path.abspath(__file__));NM=os.environ.get('NM','/tmp/w/node_modules');F=json.load(open(R+'/fotos.json'))
L={'barbearia-todi':['anybody:standard'],'old-beard':['grenze-gotisch:wght','alegreya:wght'],'lisao-barber':['big-shoulders-display:wght','cabin:standard'],'meia-tigela':['grandstander:wght','figtree:wght'],'a-nossa-tasca':['bricolage-grotesque:wdth'],
'barbearia-bueno':['bitter:wght'],'tasca-do-galo':['baloo-2:wght'],'taberna-da-eduarda':['caveat:wght','nunito-sans:wdth'],'sd-auto':['archivo:wdth'],'hmgarage':['oswald:wght'],'lara-caetano':['cormorant-garamond:wght'],'solange-fonseca':['jost:wght'],'sonal-beauty-parlor':['kreon:wght'],'green-stay-house':['outfit:wght','cormorant-garamond:wght'],'armadura-gym':['league-spartan:wght'],'auto-abreu':['work-sans:wght'],'studio-daisy-mogne':['josefin-sans:wght'],'white-pearl-clinic':['bodoni-moda:wght','jost:wght'],'365-fitness':[],'na-regua-barbershop':['sofia-sans-extra-condensed:wght']}
FUNDO=['../']
def img(m):
    a=m.group(0);k,i=re.search(r'\bf="(\w+)\.(\d+)"',a).groups()
    if os.path.exists(f'{R}/../fotos/{k}.{i}.webp'):
        from PIL import Image
        q=f'{FUNDO[0]}fotos/{k}.{i}';w=Image.open(f'{R}/../fotos/{k}.{i}.webp').width;s=f'src="{q}.webp" srcset="{q}-900.webp 900w, {q}.webp {w}w"'
        if 'sizes=' not in a:s+=' sizes="(max-width:800px) 100vw, 60vw"'
        if 'loading=' not in a:s+=' loading="lazy"'
        return re.sub(r'\bf="[^"]+"',s,a)
    v=F[k][int(i)];u='https://lh3.googleusercontent.com/'+(v if '/' in v else 'gps-cs-s/'+v)
    s=f'src="{u}=w1200" srcset="{u}=w500 500w, {u}=w900 900w, {u}=w1600 1600w, {u}=w2400 2400w" referrerpolicy="no-referrer"'
    if 'sizes=' not in a:s+=' sizes="(max-width:800px) 100vw, 60vw"'
    if 'loading=' not in a:s+=' loading="lazy"'
    if '100vw"' not in a:s=s.replace(f', {u}=w2400 2400w','')
    s+=' decoding="async"'
    return re.sub(r'\bf="[^"]+"',s,a)
def onde(d,t):
    tb='<table id="hor"><caption class="sr">Horário</caption></table>' if d['h'] else '<p>O horário não está no Google. Confirme por WhatsApp antes de vir.</p>'
    return f'''<section class="onde" id="onde" aria-labelledby="to"><div class="info"><h2 id="to">{t}</h2><address>{d['end']}</address><p class="lig"><a href="tel:+{d['num']}">{d['tel']}</a><a target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination={d['ll'] or quote(re.sub('<.*?>',' ',d['end'])+', '+d['n'])}">Como chegar</a></p>{tb}<p class="crit">{d['nota']} em 5 no Google, com {d['crit']} críticas. <a target="_blank" rel="noopener" href="https://www.google.com/maps?cid={d['cid']}&hl=pt-PT">Ler as críticas</a></p></div><iframe title="Mapa: {d['n']}" loading="lazy" src="https://maps.google.com/maps?cid={d['cid']}&hl=pt-PT&z=16&output=embed"></iframe></section>'''
def form(t,l,ops):
    r=''.join(f'<label><input type="radio" name="que" value="{v}" {"checked" if not i else ""}><span>{v[0].upper()+v[1:]}</span></label>' for i,v in enumerate(ops.split(',')))
    return f'''<form id="marcar"><h2 id="tm">{t}</h2><fieldset class="fichas"><legend>{l}</legend>{r}</fieldset><fieldset class="fichas dias"><legend>Dia</legend></fieldset><div class="par"><label>Hora<select id="hora" name="hora"></select></label><label>Nome<input name="nome" autocomplete="given-name"></label></div><p class="previa" id="msg" aria-live="polite"></p><button class="bt">Enviar por WhatsApp</button><p class="mini">Só fica marcado depois de confirmarem consigo.</p></form>'''
def cabeca(d,cor,tit):
    return f'''<!doctype html><html lang="{'pt-PT' if d['tz'][0]=='E' else 'pt'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta name="theme-color" content="{cor}"><title>{tit}</title><style>{{{{css}}}}</style></head><body><p class="aviso">Proposta de site para {d['n']}. Ainda não é o site oficial. Fotografias publicadas no perfil do Google.</p>'''
for n in sys.argv[1:] or L:
    if n=='365-fitness':home365(R);subprocess.run([NM+'/.bin/esbuild',R+'/src/365-fitness.js','--bundle','--minify','--format=esm','--target=es2020','--log-level=warning','--loader:.svg=text',f'--outfile={R}/../{n}/app.js'],check=True,env={**os.environ,'NODE_PATH':NM});rolar(R,n,NM);FUNDO[0]='../../';paginas(R,n,D0[n],L,F,img,onde,form,cabeca,NM);FUNDO[0]='../';continue
    o=f'{R}/../{n}';os.makedirs(o,exist_ok=True);S=f'{R}/src/{n}'
    h=open(S+'.html').read()
    ff=''
    for x in L[n] if n=='old-beard' else []:
        f,e=x.split(':');shutil.copy(f'{NM}/@fontsource-variable/{f}/files/{f}-latin-{e}-normal.woff2',f'{o}/{f}.woff2')
        w={'anybody':'50% 150%','archivo':'62% 125%','nunito-sans':'75% 125%'}.get(f,'75% 100%')
        ff+=f'@font-face{{font-family:"{f}";src:url({f}.woff2) format("woff2");font-weight:100 900;font-stretch:{w};font-display:swap}}\n'
    d=D.get(n)
    if d:
        h=re.sub(r'\{\{topo\|([^|]*)\|([^}]*)\}\}',lambda m:cabeca(d,m[1],m[2]),h);h=re.sub(r'\{\{onde\|([^}]*)\}\}',lambda m:onde(d,m[1]),h);h=re.sub(r'\{\{form\|([^|]*)\|([^|]*)\|([^}]*)\}\}',lambda m:form(m[1],m[2],m[3]),h)+'<script type="module" src="app.js"></script></body></html>'

        for g in re.findall(r'src="img/([\w.-]+)"',h):os.makedirs(o+'/img',exist_ok=True);shutil.copy(R+'/img/'+g,o+'/img/'+g)
    css=ff+open(R+'/src/comum.css').read()+(open(R+'/src/novos.css').read() if d else '')+raiz(n)+cssnav(R)+open(S+'.css').read()+rcss(R,n)+tipo(n,o,'')
    h=entrada(h,n);h=re.sub(r'<img [^>]*\bf="[^>]*>',img,h)
    h=re.sub(r'\{\{logo:(\w+)\|([^}]*)\}\}',lambda m:open(f'{R}/logos/{m[1]}.svg').read().replace('<svg ',f'<svg role="img" aria-label="{m[2]}" ',1).replace(' version="1.1"',''),h)
    h=h.replace('{{css}}',css);open(o+'/index.html','w').write(h)
    subprocess.run(['/tmp/w/node_modules/.bin/esbuild',S+'.js','--bundle','--minify','--format=esm','--target=es2020','--log-level=warning','--loader:.svg=text',*(['--define:D='+json.dumps({k:d[k] for k in('n','num','h','tz')})] if d else []),f'--outfile={o}/app.js'],check=True,env={**os.environ,'NODE_PATH':NM})
    h=h.replace('</body>','<script type="module" src="rolar.js"></script></body>',1);open(o+'/index.html','w').write(h);rolar(R,n,NM)
    FUNDO[0]='../../';paginas(R,n,d or D0[n],L,F,img,onde,form,cabeca,NM)
    FUNDO[0]='../';print(n,os.path.getsize(o+'/app.js')//1024,'kB')
