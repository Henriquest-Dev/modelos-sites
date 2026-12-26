# letra de cada casa: o título sai do logótipo (ou do letreiro fotografado), o texto acompanha
# (ficheiro do título, texto, espaço entre letras, altura de linha, ajuste de tamanho, css próprio)
A={
'barbearia-todi':('oleo-script@700','dm-sans','0','1.08',''),
'lisao-barber':('norican@400','cabin','0','1.08','main>section:first-of-type h1{font-size:clamp(58px,min(8vw,17svh),148px)!important;max-width:6.4em!important}main>section:first-of-type :has(>h1){max-width:min(92vw,860px)!important}'),
'meia-tigela':('kalam@700','figtree','-.01em','1.08',''),
'a-nossa-tasca':('caveat-brush@400','karla','0','.98',''),
'365-fitness':('sofia-sans-condensed@800','sofia-sans','-.01em','.96',''),
'barbearia-bueno':('libre-caslon-text@700','libre-franklin','-.015em','1.08','.rodape b,.fr h1{text-transform:uppercase;letter-spacing:.05em!important}'),
'tasca-do-galo':('nunito@900','nunito','-.02em','1.02',''),
'taberna-da-eduarda':('caveat@700','nunito-sans','0','.95','.cabp p,.dono p{line-height:1.3!important}'),
'sd-auto':('montserrat@800i','montserrat','-.035em','1',''),
'hmgarage':('roboto-slab@800','source-sans-3','-.025em','1.02',''),
'auto-abreu':('rubik@800','rubik','-.03em','1',''),
'lara-caetano':('great-vibes@400','raleway','0','1.12',''),
'solange-fonseca':('playfair-display@400','jost','-.02em','1.06',''),
'sonal-beauty-parlor':('cormorant@600','mulish','-.02em','1',''),
'green-stay-house':('marcellus-sc@400','outfit','-.01em','1.06',''),
'armadura-gym':('urbanist@800','urbanist','-.03em','.98',''),
'studio-daisy-mogne':('playball@400','josefin-sans','0','1.1',''),
'white-pearl-clinic':('baskervville@400','jost','-.02em','1.06','.num{font-family:Titulo;font-variant-numeric:lining-nums}'),
'na-regua-barbershop':('manrope@800','manrope','-.03em','1.04','')}
import json,os,shutil
NM='/tmp/w/node_modules'
AJ=json.load(open(os.path.dirname(os.path.abspath(__file__))+'/ajuste.json')) if os.path.exists(os.path.dirname(os.path.abspath(__file__))+'/ajuste.json') else {}
def tit(n):
    f,w=A[n][0].split('@');it=w.endswith('i');w=w.rstrip('i');return f'{NM}/@fontsource/{f}/files/{f}-latin-{w}-{"italic" if it else "normal"}.woff2',it
def txt(n):f=A[n][1];return f'{NM}/@fontsource-variable/{f}/files/{f}-latin-wght-normal.woff2'
def tipo(n,o,pre):
    if n not in A:return''
    p,it=tit(n);shutil.copy(p,o+'/titulo.woff2');shutil.copy(txt(n),o+'/texto.woff2');_,_,ls,lh,x=A[n];a,b=AJ.get(n,[100,100]);lh=str(round(float(lh)*min(1,a/100),2))
    v='sans-serif' if n not in('barbearia-bueno',) else 'serif'
    return f'''
@font-face{{font-family:Titulo;src:url({pre}titulo.woff2) format("woff2");font-weight:100 950;size-adjust:{a}%;font-display:swap}}@font-face{{font-family:Texto;src:url({pre}texto.woff2) format("woff2");font-weight:100 900;size-adjust:{b}%;font-display:swap}}
:root{{--f:Texto,system-ui,sans-serif;--f0:Texto,system-ui,sans-serif;--fh:Titulo,Georgia,serif;--fh0:Titulo,Georgia,serif}}
body,button,input,select,textarea,.nv,.nv button{{font-family:Texto,system-ui,sans-serif;font-stretch:100%;font-variant-numeric:lining-nums}}
h1,h2,h3,.rodape b,.factos b{{font-family:Titulo,Georgia,serif!important;font-weight:{A[n][0].split("@")[1].rstrip("i")}!important;font-stretch:100%!important;font-style:normal;font-synthesis:none;letter-spacing:{ls}!important;line-height:{lh}!important;font-variant-numeric:lining-nums}}
{x}
'''
