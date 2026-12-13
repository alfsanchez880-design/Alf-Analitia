/* Vídeo de la Tierra en la portada: se reproduce solo mientras la portada está a la vista */
{
const v=document.querySelector('.pv-hero video');
if(v&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const play=()=>{const p=v.play();if(p)p.catch(()=>{})};
 new IntersectionObserver(e=>{e[0].isIntersecting?play():v.pause()}).observe(v.closest('.hero')||v);
 document.addEventListener('visibilitychange',()=>{document.hidden?v.pause():play()});
}
}
