#!/usr/bin/env python3
"""Uso: python3 build.py [site ...]. Junta fonte/src/<site>.{html,css,js} em ../<site>/"""
import re,json,sys,os,shutil,subprocess
R=os.path.dirname(os.path.abspath(__file__));NM=os.environ.get('NM','/tmp/w/node_modules');F=json.load(open(R+'/fotos.json'))
L={'barbearia-todi':['anybody:standard'],'old-beard':['grenze-gotisch:wght','alegreya:wght'],'lisao-barber':['big-shoulders-display:wght','cabin:standard'],'meia-tigela':['grandstander:wght','figtree:wght'],'a-nossa-tasca':['bricolage-grotesque:wdth']}
def img(m):
    a=m.group(0);k,i=re.search(r'\bf="(\w+)\.(\d+)"',a).groups();u='https://lh3.googleusercontent.com/gps-cs-s/'+F[k][int(i)]
    s=f'src="{u}=w1200" srcset="{u}=w500 500w, {u}=w900 900w, {u}=w1600 1600w" referrerpolicy="no-referrer"'
    if 'sizes=' not in a:s+=' sizes="(max-width:800px) 100vw, 60vw"'
    if 'loading=' not in a:s+=' loading="lazy"'
    return re.sub(r'\bf="[^"]+"',s,a)
for n in sys.argv[1:] or L:
    o=f'{R}/../{n}';os.makedirs(o,exist_ok=True);S=f'{R}/src/{n}'
    h=open(S+'.html').read()
    ff=''
    for x in L[n]:
        f,e=x.split(':');shutil.copy(f'{NM}/@fontsource-variable/{f}/files/{f}-latin-{e}-normal.woff2',f'{o}/{f}.woff2')
        w='50% 150%' if f=='anybody' else '75% 100%'
        ff+=f'@font-face{{font-family:"{f}";src:url({f}.woff2) format("woff2");font-weight:100 900;font-stretch:{w};font-display:swap}}\n'
    css=ff+open(R+'/src/comum.css').read()+open(S+'.css').read()
    h=re.sub(r'<img [^>]*\bf="[^>]*>',img,h)
    h=re.sub(r'\{\{logo:(\w+)\|([^}]*)\}\}',lambda m:open(f'{R}/logos/{m[1]}.svg').read().replace('<svg ',f'<svg role="img" aria-label="{m[2]}" ',1).replace(' version="1.1"',''),h)
    h=h.replace('{{css}}',css);open(o+'/index.html','w').write(h)
    subprocess.run(['/tmp/w/node_modules/.bin/esbuild',S+'.js','--bundle','--minify','--format=esm','--target=es2020','--log-level=warning','--loader:.svg=text',f'--outfile={o}/app.js'],check=True,env={**os.environ,'NODE_PATH':NM})
    print(n,os.path.getsize(o+'/app.js')//1024,'kB')
