const n=document.querySelector('.nv'),b=n&&n.querySelector('button');if(b)b.onclick=()=>{const a=n.classList.toggle('ab');b.setAttribute('aria-expanded',a);b.textContent=a?'Fechar':'Menu'};
