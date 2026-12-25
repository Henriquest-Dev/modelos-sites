P='Europe/Lisbon';M='Africa/Maputo';F=[]
def d(n,site,fk,num,tel,end,cid,ll,h,nota,crit,tz):return dict(n=n,site=site,fk=fk,num=num,tel=tel,end=end,cid=cid,ll=ll,h=h,nota=nota,crit=crit,tz=tz)
a=[[9,19]];s=[[12.5,21]];e=[[12,15.5]];o=[[9,13],[14,19]];l=[[9,12.5],[14,19]];c=[[9.5,19]];b=[[8.5,19]];g=[[5,22]];u=[[7.5,15.5]];y=[[10,20]];w=[[8,17]];r=[[9.5,20.5]]
D={
'barbearia-bueno':d('Barbearia Bueno','','bueno','351938389799','938 389 799','Rua António José Baptista, 35<br>Setúbal','16692255470358071860','38.5314865,-8.8793583',[F,F,a,a,[[9,20]],a,[[9,18]]],'5,0',194,P),
'tasca-do-galo':d('Tasca do Galo','','galo','351967613869','967 613 869','Largo de São Tiago, Troino<br>Setúbal','4852190529685407733','38.5243103,-8.8960863',[F,F,s,s,s,s,s],'4,7',776,P),
'taberna-da-eduarda':d('Taberna da Eduarda','','eduarda','351967625708','967 625 708','Rua José Augusto Rocha, 4<br>Setúbal','6277042861736264807','38.5260874,-8.8809071',[e,F,e,e,e,e,e],'4,7',357,P),
'sd-auto':d('SD Auto','','sd','351915000768','915 000 768','Rua Feliciano Ramos, 28<br>Braga','2908320701185157200','41.5590821,-8.4211611',[F,[[9,19]],o,o,o,o,[[9,13]]],'4,8',137,P),
'hmgarage':d('HMGarage','','hm','351929218451','929 218 451','Estrada Vale de Mulatas, 8, armazém D<br>Setúbal','16204126946130484301','38.5446454,-8.8806586',None,'5,0',116,P),
'lara-caetano':d('Lara Caetano','','lara','351926192361','926 192 361','Rua Luís Soares Barbosa, 27, loja 2<br>Braga','11562016569080605235','41.5610577,-8.4068735',[F,F,[[9,12.5],[14.5,18.5]],[[9,12.5],[14,18.5]],l,l,[[8.5,19]]],'4,9',135,P),
'solange-fonseca':d('Solange Fonseca Cabeleireiro','','solange','351937183990','937 183 990','Praceta Afonso de Paiva, 13, loja 6<br>Setúbal','6134946821671831843','38.5357969,-8.8694535',[F,F,c,c,c,c,[[9.5,15]]],'4,9',92,P),
'sonal-beauty-parlor':d('Sonal Beauty Parlor','','sonal','258847471154','84 747 1154','Avenida Ho Chi Min, 1665<br>Maputo','13176780479037682030','-25.96456,32.5681535',[F,b,b,b,b,b,b],'5,0',267,M),
'green-stay-house':d('Green Stay House','','green','258855994617','85 599 4617','Maputo<br><small>Código do Google: 2HM9+8MQ</small>','13189740901411011943','-25.9666565,32.569224',None,'4,6',220,M),
'armadura-gym':d('Armadura Gym','','armadura','258879917612','87 991 7612','Avenida 24 de Julho, 1768<br>Maputo','11606385786516783395','-25.9676404,32.5789201',[[[9,13]],g,g,g,g,g,[[7,15]]],'4,3',141,M),
'auto-abreu':d('Auto Abreu','','abreu','258846787911','84 678 7911','Rua das Estâncias<br>Maputo','12089587560931346749','-25.9628152,32.5585483',[F,u,u,u,u,u,F],'4,5',76,M),
'studio-daisy-mogne':d('Studio Daisy Mogne','','daisy','258849518718','84 951 8718','Rua Valentim Siti<br>Maputo','4199087034781212564','-25.9617811,32.5886421',[F,F,y,y,y,y,[[9,17]]],'4,6',48,M),
'white-pearl-clinic':d('White Pearl Clinic','','pearl','258848475170','84 847 5170','Rua dos Voluntários<br>Maputo','6009147033294586591','-25.9636698,32.5688885',[F,w,w,w,w,w,[[8,13]]],'4,8',43,M),
'na-regua-barbershop':d('Na Régua Barbershop','','regua','258853866661','85 386 6661','Rua 4560<br>Maputo','4187746630228797627','-25.8566499,32.6284832',[r]*7,'4,8',43,M),
}
