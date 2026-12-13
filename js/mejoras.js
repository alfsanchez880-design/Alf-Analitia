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
 /* radar con los sectores del propio formulario */
 /* sectores en el anillo exterior y lo que os quita tiempo en el interior, intercalados para que no se pisen */
 const ecos=[['sec','edif',30,.86],['dol','docs',62,.52],['sec','auto',96,.7],['dol','clientes',128,.4],['sec','ener',160,.86],['dol','plan',196,.56,'r'],['sec','agro',226,.8],['dol','inf',258,.42],['sec','sani',290,.86],['dol','mant',322,.56,'r'],['sec','indu',350,.66]];
 const nombre=(n,v)=>{const i=f.querySelector('input[name='+n+'][value="'+v+'"]');return i&&i.nextElementSibling?i.nextElementSibling.textContent:''};
 const radar=()=>{const r=document.createElement('div');r.className='rdr';r.setAttribute('aria-hidden','true');
  r.innerHTML='<i class="gl"></i><i class="rg"></i><i class="rx"></i><i class="tk"></i><i class="rm"></i><i class="pu"></i><i class="pu p2"></i><i class="sw"></i><i class="ln"></i><i class="cn"></i>'+ecos.map(([n,v,a,d,s])=>{const t=a*Math.PI/180,x=50+Math.sin(t)*d*50,y=50-Math.cos(t)*d*50;return '<b class="'+(s==='r'?'r ':x<50?'l ':'')+(n==='dol'?'p':'')+'" style="--x:'+x.toFixed(1)+'%;--y:'+y.toFixed(1)+'%;--d:calc(var(--T) * '+(a/360).toFixed(3)+')"><span></span></b>'}).join('');
  r.querySelectorAll('b span').forEach((s,i)=>{s.textContent=nombre(ecos[i][0],ecos[i][1])});return r};
 const ponRadar=()=>{if(out.querySelector('.empty')&&!out.querySelector('.rdr'))out.appendChild(radar())};
 ponRadar();
 new MutationObserver(()=>{ponRadar();
  const bar=out.querySelector('.mbar i');const sec=(new FormData(f)).get('sec');
  if(!bar){lastSec=null;out.classList.remove('dr-in');return}
  const w=bar.style.width;bar.style.transition='none';bar.style.width='0%';bar.offsetWidth;bar.style.transition='';bar.style.width=w;
  if(sec!==lastSec){out.classList.remove('dr-in');out.offsetWidth;out.classList.add('dr-in');lastSec=sec}
 }).observe(out,{childList:true});
}
}

/* El formulario del detector no se envía nunca: solo calcula en la página (antes era un onsubmit en línea) */
{const dq=document.getElementById('dq');if(dq)dq.addEventListener('submit',e=>e.preventDefault())}

/* Cinta de tecnologías: se detiene cuando no está en pantalla */
{const tw=document.querySelectorAll('.tkw');if(tw.length&&'IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('off',!e.isIntersecting)));tw.forEach(w=>io.observe(w))}}
