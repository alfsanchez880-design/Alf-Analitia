/* Vídeo de la Tierra en la portada: se reproduce solo mientras la portada está a la vista */
{
const v=document.querySelector('.pv-hero video');
if(v&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const play=()=>{const p=v.play();if(p)p.catch(()=>{})};
 new IntersectionObserver(e=>{e[0].isIntersecting?play():v.pause()}).observe(v.closest('.hero')||v);
 document.addEventListener('visibilitychange',()=>{document.hidden?v.pause():play()});
}
}

/* FAQ en tarjetas: la respuesta se despliega con suavidad y al abrir una pregunta se cierra la anterior */
{
const ds=[...document.querySelectorAll('#faq .faq details')];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
ds.forEach(d=>{const p=d.querySelector('p');if(!p)return;const b=document.createElement('div');b.className='fa-b';p.before(b);b.appendChild(p)});
function openD(d){const b=d.querySelector('.fa-b');d.open=true;if(RM||!b)return;b.style.height='0px';requestAnimationFrame(()=>{b.style.height=b.scrollHeight+'px';b.addEventListener('transitionend',()=>{b.style.height=''},{once:true})})}
function closeD(d){const b=d.querySelector('.fa-b');if(RM||!b){d.open=false;return}b.style.height=b.scrollHeight+'px';requestAnimationFrame(()=>{b.style.height='0px';b.addEventListener('transitionend',()=>{d.open=false;b.style.height=''},{once:true})})}
ds.forEach(d=>d.querySelector('summary').addEventListener('click',e=>{e.preventDefault();if(d.open)closeD(d);else{ds.forEach(o=>{if(o!==d&&o.open)closeD(o)});openD(d)}}));
}

/* Detector de oportunidades: barra de progreso de las cuatro preguntas y entrada suave del resultado */
{
const f=document.getElementById('dq'),out=document.getElementById('dr');
if(f&&out){
 const fs=[...f.querySelectorAll('fieldset')];
 const prog=()=>{const n=fs.filter(x=>x.querySelector('input:checked')).length;f.style.setProperty('--dp',(n/fs.length).toFixed(3))};
 f.addEventListener('change',prog);prog();
 let lastSec=null;
 new MutationObserver(()=>{
  const bar=out.querySelector('.mbar i');const sec=(new FormData(f)).get('sec');
  if(!bar){lastSec=null;out.classList.remove('dr-in');return}
  const w=bar.style.width;bar.style.transition='none';bar.style.width='0%';bar.offsetWidth;bar.style.transition='';bar.style.width=w;
  if(sec!==lastSec){out.classList.remove('dr-in');out.offsetWidth;out.classList.add('dr-in');lastSec=sec}
 }).observe(out,{childList:true});
}
}
