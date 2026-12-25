# Propostas de sites

Uma pasta por negócio. São propostas, não sites oficiais: têm faixa de aviso e `noindex`.

- O código está em `fonte/src/<site>.html, .css, .js`; o que é comum está em `comum.css` e `comum.js`.
- Os logótipos vectoriais estão em `fonte/logos`. Pedir sempre o ficheiro original ao cliente antes de publicar a sério.
- As fotografias vêm do perfil de cada negócio no Google (`fonte/fotos.json`). Substituir pelos originais quando o cliente aprovar.
- Para gerar: `NM=<node_modules> python3 fonte/build.py [site]`. A 365 Fitness gera-se à parte, a partir de `fonte/365-fitness.js`.
- Letras: licença OFL. three.js: licença MIT.
