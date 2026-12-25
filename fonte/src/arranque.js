import{$,horario,zap,marcar}from'./comum.js';
export function arranca(txt,verbo='Queria marcar',fimF='Têm vaga?'){if(D.h)horario(D.h,D.tz);zap(D.num,txt);if($('#marcar')&&D.h)marcar(D.num,D.h,D.tz,{fim:.5,frase:o=>`Olá${o.nome?`, sou ${o.nome}`:''}! ${verbo} ${o.que} para ${o.dia}, às ${o.hora}. ${fimF}`})}
