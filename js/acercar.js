/* Acercamiento al hacer scroll en las imágenes de los 4 servicios y de «Otros sectores»:
   la imagen (y su capa animada) empieza completa y se va acercando mientras recorre la pantalla. */
{
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
const boxes=[...document.querySelectorAll('.stile,.cimg')].filter(b=>b.querySelector('img.pic[data-anim]'));
const MAX=.28;let q=0;
const upd=()=>{q=0;const vh=innerHeight;boxes.forEach(b=>{const r=b.getBoundingClientRect();if(!r.height||r.bottom<-50||r.top>vh+50)return;
 const p=Math.min(1,Math.max(0,(vh-r.top)/(vh+r.height))),e=p*p*(3-2*p),s=(1+MAX*e).toFixed(4);
 b.querySelectorAll('.pic').forEach(el=>{el.style.scale=s})})};
const req=()=>{if(!q)q=requestAnimationFrame(upd)};
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);addEventListener('hashchange',()=>setTimeout(upd,60));
new MutationObserver(req).observe(document.body,{childList:true,subtree:true});
upd();
}
}
