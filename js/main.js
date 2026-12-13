/* hash seguro: un enlace mal formado (#%) ya no rompe la página */
const HASH=()=>{try{return decodeURIComponent(location.hash.slice(1))}catch(e){return ''}};
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* scroll suave (Lenis) + animaciones sincronizadas con el scroll */
const lenis=(!reduced&&window.Lenis)?new Lenis({lerp:.09,smoothWheel:true,syncTouch:false,anchors:false,allowNestedScroll:true,autoRaf:true}):null;
window.lenis=lenis;
const goY=(t,imm)=>{if(typeof t!=='number'){const r=t.getBoundingClientRect(),cs=getComputedStyle(t),tr=parseFloat(t.style.getPropertyValue('--rvy'))||0;t=r.top+scrollY-tr-(parseFloat(cs.scrollMarginTop)||0)-(parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0)}t=Math.max(0,t);
 if(lenis){lenis.resize();lenis.scrollTo(t,{immediate:!!imm,force:true,duration:imm?0:Math.min(1.6,.7+Math.abs(t-scrollY)/4000),easing:x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2})}else window.scrollTo({top:t,behavior:imm||reduced?'auto':'smooth'})};
const FX={rv:[],bg:[]};
const fxInit=()=>{FX.rv=$$('.rv');FX.bg=$$('.bgimg');FX.rv.forEach(el=>{const sib=[...el.parentNode.children].filter(c=>c.classList.contains('rv'));el._i=sib.length>1?sib.indexOf(el)%4:0})};
const fx=()=>{if(reduced)return;const vh=innerHeight,w=[];
 for(const el of FX.rv){if(!el.offsetParent)continue;const r=el.getBoundingClientRect(),tr=parseFloat(el.style.getPropertyValue('--rvy'))||0,top=r.top-tr;let p=(vh-top-el._i*34)/Math.max(140,Math.min(vh*.32,r.height*.9+60));p=p<0?0:p>1?1:p;const e=1-Math.pow(1-p,3);if(el._e!==e){el._e=e;w.push([el,e])}}
 const b=[];for(const el of FX.bg){if(!el.offsetParent)continue;const y=Math.max(0,Math.min(170,-el.getBoundingClientRect().top*.18));if(el._y!==y){el._y=y;b.push([el,y])}}
 for(const [el,e] of w){el.style.setProperty('--rv',e.toFixed(3));el.style.setProperty('--rvy',((1-e)*48).toFixed(1)+'px')}
 for(const [el,y] of b)el.style.setProperty('--py',y.toFixed(1)+'px')};
if(!reduced){document.documentElement.classList.add('js-rv');fxInit();fx();if(lenis)lenis.on('scroll',fx);else addEventListener('scroll',fx,{passive:true});addEventListener('resize',fx)}

/* header, progress, menu */
const hdr=$('#top'),prog=$('#prog'),menu=$('#menu');
const onScroll=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;hdr.classList.toggle('solid',y>20);prog.style.transform=`scaleX(${h>0?y/h:0})`;stepsProg()};
menu.addEventListener('click',()=>{const o=hdr.classList.toggle('open');menu.setAttribute('aria-expanded',o)});
$$('.links a').forEach(a=>a.addEventListener('click',()=>{hdr.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
addEventListener('keydown',e=>{if(e.key==='Escape'&&hdr.classList.contains('open')){hdr.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus()}});

/* marquee: duplicate content for seamless loop */
{const cv=document.getElementById('dcv');if(cv){const cx=cv.getContext('2d'),G='01ΨΦΩ⟩∑λ#$%&*ABCDEF0123456789',RM=matchMedia('(prefers-reduced-motion: reduce)').matches;let W,H,cols,cells,fs,vis=true;
function sz(){const d=Math.min(devicePixelRatio,2);W=cv.width=cv.clientWidth*d;H=cv.height=cv.clientHeight*d;fs=13*d;cols=Math.ceil(W/(fs*.9));const rows=Math.ceil(H/(fs*1.4));cells=Array.from({length:cols*rows},()=>({c:G[Math.random()*G.length|0],a:Math.random()*.25}))}
sz();addEventListener('resize',sz);let tms=[],stT=[];
(function draw(){if(vis&&W){cx.clearRect(0,0,W,H);cx.font=fs+'px JetBrains Mono, ui-monospace, monospace';for(let i=0;i<cells.length;i++){const c=cells[i];if(Math.random()<.02){c.c=G[Math.random()*G.length|0];c.a=Math.random()*.35}const x=(i%cols)*fs*.9,y=((i/cols)|0)*fs*1.4+fs,dx=(x-W/2)/W,dy=(y-H/2)/H,f=Math.max(0,1-Math.hypot(dx*1.3,dy*2.2)*1.6);cx.fillStyle='rgba(36,118,255,'+(c.a*(.25+f))+')';cx.fillText(c.c,x,y)}}if(!RM)requestAnimationFrame(draw)})();
const L=[['Agentes de IA','Criptografía poscuántica','Automatización de procesos','Plataformas web y móvil','Maquetas 3D de edificios','IA generativa y RAG','Modelos predictivos'],['IA y poscuántica en un mismo equipo','De la idea a la plataforma en marcha','Pintamos tus procesos antes de automatizarlos','Poscuántica ya en producción','Personas al mando, IA que ejecuta']],ws=[...document.querySelectorAll('.dcw')],ks=[0,0];
function show(el,t){if(el._t)clearTimeout(el._t);let f=0;const n=t.length,tot=Math.ceil(n*.9)+3;(function tick(){let s='';for(let i=0;i<n;i++){const ch=t[i];s+=ch===' '?' ':f>i*.9+3?'<span class="ok">'+ch+'</span>':'<span class="x">'+G[Math.random()*G.length|0]+'</span>'}el.innerHTML='<div>'+s+'</div>';if(f++<tot)el._t=setTimeout(tick,32)})()}
function stop(){tms.forEach(clearInterval);stT.forEach(clearTimeout);tms=[];stT=[]}
function start(){stop();ws.forEach((el,j)=>{show(el,L[j][ks[j]%L[j].length]);stT.push(setTimeout(()=>tms.push(setInterval(()=>show(el,L[j][++ks[j]%L[j].length]),3800)),j*1900))})}
if(RM){ws.forEach((el,j)=>{el.textContent=L[j][0]})}
new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!vis&&!RM)start();if(!v)stop();vis=v},{rootMargin:'0px 0px 20% 0px'}).observe(cv);vis=false}}
/* tech ticker */document.querySelectorAll('.tkr').forEach(u=>{const n=u.children.length;u.innerHTML+=u.innerHTML;u.innerHTML+=u.innerHTML;[...u.children].slice(n).forEach(li=>li.setAttribute('aria-hidden','true'))});

/* spotlight cards */
$$('.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}));

/* method steps follow scroll */
const steps=$('#steps'),stepEls=$$('.step'),trk=$('.track i');
function stepsProg(){if(!steps||!trk)return;const r=steps.getBoundingClientRect(),vh=innerHeight;let p=reduced?1:Math.max(0,Math.min(1,(vh*.75-r.top)/(r.height*.9)));trk.style.setProperty('--p',p);stepEls.forEach((s,i)=>s.classList.toggle('on',reduced||p>=i/(stepEls.length-1)-.02))}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();

/* solutions demos */
const D={
doc:{h:'Inteligencia documental',p:'Buscar, clasificar y extraer conocimiento de documentos empresariales.',l:['Lee facturas, contratos y albaranes en cualquier formato','Extrae los datos clave y los valida con tus reglas','Señala lo que necesita revisión humana']},
agt:{h:'Agentes corporativos',p:'Asistentes que ayudan a equipos a consultar información y gestionar tareas.',l:['Responden con tus datos y citan la fuente','Consultan ERP, CRM o documentación interna','Ejecutan tareas con los permisos de cada persona']},
aut:{h:'Automatización inteligente',p:'Flujos que entienden texto libre y llevan cada caso a su destino, con revisión humana cuando hace falta.',l:['Clasifica correos y solicitudes entrantes','Registra la información en tus sistemas','Avisa al equipo solo cuando hay una excepción']},
app:{h:'Plataformas web y apps',p:'Las soluciones se gestionan desde una plataforma web y desde el móvil, con la misma información y los permisos de cada persona.',l:['Aprobaciones y avisos en el bolsillo','Paneles web para gestión y administración','Un único backend seguro para todo']},
dat:{h:'Predicción y BI',p:'Modelos que anticipan lo que viene y cuadros de mando que explican por qué.',l:['Previsión de demanda, ventas o incidencias','Explicación de los factores que más influyen','Alertas cuando la realidad se desvía del plan']}};
const AP=[['Pedido 2026-1184','Cliente retail · 12.400 €'],['Orden de mantenimiento','Climatización planta 2'],['Factura proveedor','Diferencia de importe detectada']];
const F=[['Proveedor','Suministros Norte S.L.'],['NIF','B-12345678'],['Fecha','14/11/2026'],['Importe','4.812,30 €'],['Vencimiento','14/12/2026'],['Validación','Importe difiere del pedido',1]];
const CH=[['u','¿Cuántos pedidos de octubre siguen pendientes de facturar?'],['a','Hay <b>23 pedidos</b> de octubre sin factura, por 41.270 €. Los 5 de mayor importe son de dos clientes del sector retail. ¿Quieres que prepare el borrador de facturas?',['ERP · Pedidos','Informe mensual']],['u','Sí, prepara los borradores de esos 5.'],['a','Listo: 5 borradores creados y enviados a Administración para su revisión.',['ERP · Facturación']]];
const FL=[['Email recibido','“Necesito 40 unidades del ref. A-220…”','00:00'],['Clasificar','Tipo: pedido nuevo · cliente identificado','00:02'],['Extraer','Referencia, cantidad, fecha de entrega','00:03'],['Registrar en ERP','Pedido creado y stock reservado','00:05'],['Confirmar','Respuesta enviada al cliente','00:06']];
let timers=[],cur='doc';
const clearT=()=>{timers.forEach(clearTimeout);timers=[]},later=(f,ms)=>timers.push(setTimeout(f,reduced?0:ms));
function show(k){
  cur=k;clearT();const d=D[k];
  $('#dtext').innerHTML=`<h3>${d.h}</h3><p>${d.p}</p><ul>${d.l.map(x=>`<li>${x}</li>`).join('')}</ul>`;
  $$('.tab').forEach(t=>t.setAttribute('aria-selected',t.dataset.k===k));
  $('#demo').setAttribute('aria-labelledby','t-'+k);
  $$('.panel').forEach(p=>p.classList.toggle('on',p.dataset.p===k));
  if(k==='doc'){const f=$('#fields');f.innerHTML=F.map(x=>`<div class="f"><span>${x[0]}</span><b class="${x[2]?'warn':''}">${x[1]}</b></div>`).join('');[...f.children].forEach((e,i)=>later(()=>e.classList.add('on'),400+i*450));later(()=>show('doc'),7000)}
  if(k==='agt'){const c=$('#chat');c.innerHTML='';let t=300;CH.forEach(m=>{if(m[0]==='a'){later(()=>{c.insertAdjacentHTML('beforeend','<div class="msg a typing-m"><span class="typing"><i></i><i></i><i></i></span></div>')},t);t+=1300}later(()=>{c.querySelector('.typing-m')?.remove();c.insertAdjacentHTML('beforeend',`<div class="msg ${m[0]}">${m[1]}${m[2]?`<small>${m[2].map(s=>`<i>${s}</i>`).join('')}</small>`:''}</div>`)},t);t+=m[0]==='u'?700:1500});later(()=>show('agt'),t+4000)}
  if(k==='aut'){const f=$('#flow');f.innerHTML=FL.map((x,i)=>`<div class="node"><div class="ix">${i+1}</div><div><b>${x[0]}</b><span>${x[1]}</span></div><em>${x[2]}</em></div>`).join('');const n=[...f.children];n.forEach((e,i)=>{later(()=>{n.forEach(z=>z.classList.remove('on'));e.classList.add('on');n.slice(0,i).forEach(z=>z.classList.add('done'))},300+i*900)});later(()=>show('aut'),300+n.length*900+1800)}
  if(k==='dat')drawChart(true);
  if(k==='app'){const l=document.querySelector('#plist');l.innerHTML=AP.map(a=>`<div class="pi"><div><b>${a[0]}</b><span>${a[1]}</span></div><em>Aprobar</em></div>`).join('');[...l.children].forEach((e,i)=>later(()=>{e.classList.add('ok');e.querySelector('em').textContent='✓ Hecho'},900+i*1100));later(()=>show('app'),900+AP.length*1100+2500)}
}
$$('.tab').forEach(t=>t.addEventListener('click',()=>show(t.dataset.k)));
$('.tabs').addEventListener('keydown',e=>{const ks=Object.keys(D),i=ks.indexOf(cur);if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=ks[(i+(e.key==='ArrowRight'?1:ks.length-1))%ks.length];show(n);$('#t-'+n).focus()}});

/* forecast chart (sample data) */
const ACT=[812,790,845,880,860,930,975,940,1010,1060,1035,1100],FC=[1100,1145,1170,1210,1190,1250],M=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic','ene','feb','mar','abr','may','jun'];
$('#kpis').innerHTML='<div><b>1.250</b>uds. previstas en junio</div><div><b>+13,6 %</b>frente a diciembre</div><div><b>±4 %</b>margen del modelo</div>';
const ch=$('#chart');
function drawChart(anim){
  const W=ch.clientWidth,H=ch.clientHeight;if(!W)return;const L=8,R=W<520?8:46,T=16,B=28,n=ACT.length+FC.length-1,mn=700,mx=1350;
  const x=i=>L+i/n*(W-L-R),y=v=>T+(1-(v-mn)/(mx-mn))*(H-T-B);
  const a=ACT.map((v,i)=>[x(i),y(v)]),f=FC.map((v,i)=>[x(i+ACT.length-1),y(v)]);
  const up=FC.map((v,i)=>[x(i+ACT.length-1),y(v*(1+.012*i+.002))]),dn=FC.map((v,i)=>[x(i+ACT.length-1),y(v*(1-.012*i-.002))]).reverse();
  const P=p=>p.map((q,i)=>(i?'L':'M')+q[0].toFixed(1)+' '+q[1].toFixed(1)).join('');
  const area=P(a)+`L${a.at(-1)[0]} ${H-B}L${a[0][0]} ${H-B}Z`;
  const step=W<520?3:2,ticks=M.map((m,i)=>i%step?'':`<text x="${x(i)}" y="${H-6}" text-anchor="middle">${m}</text>`).join('');
  const grid=[800,1000,1200].map(v=>`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="#ffffff14"/>${W<520?'':`<text x="${W-R+8}" y="${y(v)+4}">${v.toLocaleString('es-ES')}</text>`}`).join('');
  const last=f.at(-1);
  ch.innerHTML=`<svg aria-label="Ventas reales de enero a diciembre y previsión hasta junio, con tendencia al alza"><defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2476ff" stop-opacity=".35"/><stop offset="1" stop-color="#2476ff" stop-opacity="0"/></linearGradient></defs>${grid}<path d="${area}" fill="url(#ga)"/><path d="${P(up)}L${P(dn).slice(1)}Z" fill="#00e4d71f"/><path id="pa" d="${P(a)}" fill="none" stroke="#2476ff" stroke-width="2.5" stroke-linejoin="round"/><path id="pf" d="${P(f)}" fill="none" stroke="#00e4d7" stroke-width="2.5" stroke-dasharray="6 6"/><line x1="${a.at(-1)[0]}" x2="${a.at(-1)[0]}" y1="${T}" y2="${H-B}" stroke="#ffffff30" stroke-dasharray="2 4"/><text x="${a.at(-1)[0]-6}" y="${T+10}" text-anchor="end">Real</text><text x="${a.at(-1)[0]+6}" y="${T+10}" fill="#7fe9e3" style="fill:#7fe9e3">Previsión</text><circle cx="${last[0]}" cy="${last[1]}" r="5" fill="#00e4d7"/>${ticks}</svg>`;
  if(anim&&!reduced){const pa=$('#pa'),len=pa.getTotalLength();pa.style.strokeDasharray=len;pa.style.strokeDashoffset=len;pa.getBoundingClientRect();pa.style.transition='stroke-dashoffset 1.4s ease';pa.style.strokeDashoffset=0;timers.push(setTimeout(()=>{pa.style.strokeDasharray='none'},1500))}
}
const chartRO=new ResizeObserver(()=>{if(cur==='dat')drawChart(false)});chartRO.observe(ch);
show('doc');


/* 3D sector scenes (sample data) */
const AMB='#ffb86b';
const SCN={
edif:{t:'Edificio inteligente',n:'Maqueta de ejemplo con datos simulados. Compatible con BACnet, Modbus, KNX, MQTT y OPC UA.',b:[],it:[
  ['Planta baja','Recepción, accesos y cafetería',[],[['22,1 °C','temperatura media'],['38 %','ocupación'],['212 kWh','consumo hoy'],['0','avisos']],'Pico de entradas a las 9:00: la IA adelanta la climatización del vestíbulo 20 minutos.'],
  ['Planta 1','Oficinas y salas de reunión',[],[['22,6 °C','temperatura media'],['71 %','ocupación'],['264 kWh','consumo hoy'],['0','avisos']],'6 salas sin reservas por la tarde: se apagan luz y climatización a las 14:00.'],
  ['Planta 2','Open space y zona colaborativa',[],[['23,4 °C','temperatura media'],['84 %','ocupación'],['301 kWh','consumo hoy'],['1','aviso']],'Zona este a 24,8 °C: la IA refuerza la climatización y abre una orden de revisión del fancoil.'],
  ['Planta 3','Dirección y salas',[],[['22,3 °C','temperatura media'],['52 %','ocupación'],['188 kWh','consumo hoy'],['0','avisos']],'Calidad del aire en sala B al límite: se aumenta la ventilación durante la reunión.'],
  ['Cubierta','Climatización y fotovoltaica',[],[['46 kW','generación solar'],['3/3','enfriadoras activas'],['3,9','eficiencia (COP)'],['0','avisos']],'Mañana se esperan 31 °C: el edificio se pre-enfría con energía solar a primera hora.'],
  ['Parking y recarga','4 puntos de recarga',[],[['3/4','cargadores en uso'],['38 kW','potencia'],['22:00','carga programada'],['0','avisos']],'La recarga se desplaza a tarifa valle para no superar la potencia contratada.']],sel:2},

auto:{t:'Línea de montaje',b:[[10,110,240,16,4,'#1c3550'],[20,48,44,42,34,'#2476ff'],[80,48,44,42,48,'#1f8fff'],[140,48,44,42,38,'#0fb5e8'],[200,48,44,42,26,'#00c2d1'],[20,145,80,34,18,'#16324d'],[170,145,80,34,14,'#16324d']],
 m:[{p:[[14,118],[246,118]],n:5,s:[16,11,8],z:4,c:'#dbe4ee',v:30,flag:205}],
 it:[['Estampación','Prensas y troqueles',[1],[['412','piezas/hora'],['98,7 %','disponibilidad'],['31 °C','temperatura de prensa'],['0','avisos']],'Vibración estable: próximo mantenimiento previsto en 9 días.'],
  ['Soldadura','Robots de soldadura',[2],[['24','robots activos'],['99,1 %','calidad de cordón'],['3,2 kW','consumo medio'],['1','aviso']],'Robot 7 consume un 8 % más de lo normal: la IA programa su revisión antes del fallo.'],
  ['Pintura','Cabinas de pintura',[3],[['22,4 °C','temperatura cabina'],['54 %','humedad'],['1,1 %','retoques'],['0','avisos']],'Humedad estable: la IA ajusta la ventilación según la previsión.'],
  ['Inspección IA','Visión artificial al final de línea',[4],[['1.284','carrocerías hoy'],['0,4 %','con defecto'],['0,2 s','por imagen'],['3','retenidas']],'Defecto de pintura detectado en la carrocería A-118: retenida y enviada a retoque.'],
  ['Logística interna','Almacén de piezas y expedición',[5,6],[['96 %','piezas a tiempo'],['2 h','cobertura mínima'],['18','envíos hoy'],['0','roturas']],'Reposición automática de tornillería pedida al proveedor.']],sel:3},
ener:{t:'Red de generación y consumo',b:[[15,20,20,13,3,'#2476ff'],[40,20,20,13,3,'#2476ff'],[65,20,20,13,3,'#2476ff'],[15,42,20,13,3,'#2476ff'],[40,42,20,13,3,'#2476ff'],[65,42,20,13,3,'#2476ff'],[130,18,6,6,72,'#cfe6f5'],[155,38,6,6,72,'#cfe6f5'],[180,18,6,6,72,'#cfe6f5'],[115,100,42,32,22,'#0fb5e8'],[190,108,18,18,40,'#1c3550'],[212,108,18,18,62,'#1c3550'],[234,108,18,18,30,'#1c3550'],[190,134,18,18,26,'#1c3550'],[212,134,18,18,48,'#1c3550'],[234,134,18,18,36,'#1c3550'],[40,120,44,26,14,'#00c2d1']],
 m:[{p:[[50,60],[136,112],[218,128]],n:4,s:[6,6,2],z:5,c:'#7fe9e3',v:40,glow:1},{p:[[158,46],[136,104]],n:3,s:[6,6,2],z:5,c:'#7fe9e3',v:30,glow:1},{p:[[62,132],[120,118]],n:2,s:[6,6,2],z:5,c:'#2476ff',v:25,glow:1}],
 it:[['Parque solar','Fotovoltaica · 6 campos',[0,1,2,3,4,5],[['4,8 MW','generación ahora'],['5,1 MW','previsión 13:00'],['97 %','rendimiento'],['1','campo con suciedad']],'El campo 4 rinde un 6 % menos: la IA recomienda limpieza de paneles.'],
  ['Parque eólico','3 aerogeneradores',[6,7,8],[['6,2 MW','generación ahora'],['11 m/s','viento'],['99 %','disponibilidad'],['1','aviso']],'Vibración en el aerogenerador 2: revisión programada en ventana sin viento.'],
  ['Subestación','Transformación y control',[9],[['52 °C','temperatura trafo'],['78 %','carga'],['0','anomalías'],['OK','protecciones']],'Carga dentro de margen: sin acciones.'],
  ['Consumo urbano','Barrio conectado',[10,11,12,13,14,15],[['9,4 MW','demanda'],['10,8 MW','pico previsto 20:00'],['±3 %','error de previsión'],['0','cortes']],'Pico previsto a las 20:00: se programa la descarga de baterías.'],
  ['Baterías','Almacenamiento',[16],[['72 %','carga'],['2,5 MWh','disponible'],['20:00','descarga prevista'],['0','avisos']],'Cargando con excedente solar hasta las 17:00.']],sel:0},
agro:{t:'Explotación agrícola conectada',b:[[15,15,52,42,4,'#2fbf71'],[72,15,52,42,6,'#29a866'],[129,15,52,42,3,'#38c97a'],[15,62,52,42,5,'#29a866'],[72,62,52,42,4,'#2fbf71'],[129,62,52,42,6,'#38c97a'],[15,109,52,42,3,'#2fbf71'],[72,109,52,42,3,AMB],[129,109,52,42,5,'#29a866'],[205,18,26,26,62,'#cfd8e3'],[195,80,52,44,18,'#7fe9e3'],[198,140,40,30,10,'#2476ff']],
 m:[{p:[[40,40],[160,40],[160,135],[40,135],[40,40]],n:1,s:[10,10,3],z:46,c:'#ffffff',v:30,glow:1},{p:[[224,155],[100,130]],n:3,s:[5,5,2],z:3,c:'#2476ff',v:22,glow:1}],
 it:[['Parcelas norte','Cereal · 3 parcelas',[0,1,2],[['31 %','humedad del suelo'],['6,2 t/ha','cosecha prevista'],['Sí','riego óptimo'],['0','avisos']],'Previsión de lluvia el jueves: la IA aplaza el riego 48 h.'],
  ['Parcelas sur','Hortícola · 3 parcelas',[6,7,8],[['14 %','humedad parcela S2'],['−9 %','rendimiento previsto'],['22 min','riego recomendado'],['1','aviso']],'Estrés hídrico en la parcela S2: riego programado a las 21:00.'],
  ['Invernadero','Clima controlado',[10],[['24,1 °C','temperatura'],['68 %','humedad'],['820 ppm','CO₂'],['0','avisos']],'Apertura cenital automática al superar 26 °C.'],
  ['Silo y trazabilidad','Almacenamiento y lotes',[9],[['74 %','llenado'],['18 °C','temperatura grano'],['126','lotes trazados'],['0','incidencias']],'Lote 2026-311 certificado: documentación lista para auditoría.'],
  ['Riego','Balsa y bombeo',[11],[['62 %','nivel de balsa'],['3','sectores regando'],['−18 %','agua frente a 2025'],['0','avisos']],'Bombeo desplazado a horas de tarifa baja.']],sel:1},
sani:{t:'Hospital conectado',b:[[15,112,72,58,22,AMB],[15,28,72,72,30,'#0fb5e8'],[100,28,62,52,26,'#2476ff'],[175,22,72,62,74,'#00c2d1'],[100,94,62,42,18,'#1f8fff'],[175,104,72,44,4,'#16324d'],[184,112,22,14,7,'#dbe4ee']],
 m:[{p:[[255,178],[150,178],[95,165],[90,150]],n:1,s:[18,10,8],z:0,c:'#ffffff',v:30},{p:[[60,118],[120,90],[200,70]],n:4,s:[5,5,2],z:3,c:'#7fe9e3',v:20,glow:1}],
 it:[['Urgencias','Box y triaje',[0],[['38','pacientes ahora'],['42 min','espera media'],['19:00','pico previsto'],['2','avisos']],'Pico previsto a las 19:00: la IA propone abrir 2 boxes adicionales.'],
  ['Consultas externas','Agenda y citas',[1],[['312','citas hoy'],['4 %','ausencias'],['11','huecos recuperados'],['0','avisos']],'11 huecos liberados reasignados a la lista de espera.'],
  ['Quirófanos','Bloque quirúrgico',[2],[['7/8','quirófanos en uso'],['86 %','ocupación'],['12 min','retraso medio'],['0','avisos']],'Reordenación de la tarde para recuperar el retraso.'],
  ['Hospitalización','Plantas y camas',[3],[['91 %','ocupación'],['14','altas previstas hoy'],['6','camas libres a las 16:00'],['1','aviso']],'14 altas previstas: camas asignadas por adelantado a urgencias.'],
  ['Laboratorio','Análisis clínicos',[4],[['1.106','muestras hoy'],['48 min','tiempo medio'],['99,6 %','sin repetición'],['0','avisos']],'Informes clínicos extraídos y codificados automáticamente.']],sel:0},
indu:{t:'Almacén y red de reparto',b:[[15,18,22,34,46,'#2476ff'],[45,18,22,34,30,'#2476ff'],[75,18,22,34,54,'#2476ff'],[15,62,22,34,38,'#1f8fff'],[45,62,22,34,12,AMB],[75,62,22,34,42,'#1f8fff'],[15,106,22,34,50,'#0fb5e8'],[45,106,22,34,34,'#0fb5e8'],[75,106,22,34,26,'#0fb5e8'],[125,18,40,122,10,'#16324d'],[190,18,60,48,28,'#00c2d1'],[0,160,260,18,1,'#0e2236']],
 m:[{p:[[-10,169],[270,169]],n:2,s:[26,12,12],z:1,c:'#dbe4ee',v:35},{p:[[105,30],[105,130],[115,130],[115,30],[105,30]],n:1,s:[8,8,5],z:0,c:AMB,v:22},{p:[[140,40],[140,130]],n:3,s:[8,8,6],z:10,c:'#7fe9e3',v:15}],
 it:[['Pasillo A','Estanterías de alta rotación',[0,1,2],[['92 %','ocupación'],['1.240','líneas preparadas'],['99,8 %','precisión'],['0','avisos']],'Reubicación nocturna de las 40 referencias más vendidas.'],
  ['Pasillo B','Rotura de stock prevista',[3,4,5],[['18 %','stock ref. B-220'],['2 días','cobertura'],['Mañana','pedido sugerido'],['1','aviso']],'Rotura prevista el lunes: pedido de reposición generado.'],
  ['Pasillo C','Producto voluminoso',[6,7,8],[['74 %','ocupación'],['310','palés'],['100 %','inventario cuadrado'],['0','avisos']],'Inventario cíclico conciliado sin diferencias.'],
  ['Muelle de carga','Entradas y salidas',[9],[['14','camiones hoy'],['22 min','carga media'],['3','albaranes leídos por IA'],['0','esperas']],'Albaranes y CMR leídos automáticamente al llegar.'],
  ['Rutas de reparto','Planificación diaria',[11,10],[['38','rutas'],['−12 %','kilómetros'],['97 %','entregas a tiempo'],['1','aviso']],'Atasco en la A-2: la ruta 14 se replanifica en tiempo real.']],sel:4}};
let scRaf=0,scK='',scSel=0;
const polyLen=p=>{let L=0;for(let i=1;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return L};
const polyAt=(p,f)=>{let L=polyLen(p)*f;for(let i=1;i<p.length;i++){const d=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(L<=d){const k=d?L/d:0;return[p[i-1][0]+(p[i][0]-p[i-1][0])*k,p[i-1][1]+(p[i][1]-p[i-1][1])*k]}L-=d}return p[p.length-1]};
const SCENE=k=>{const d=SCN[k];return `<div class="twin"><div class="tv" aria-label="Escena 3D de ejemplo: ${d.t}"><div class="scn" id="scn">${d.b.map((b,i)=>`<div class="bx" data-i="${i}" style="left:${b[0]}px;top:${b[1]}px;width:${b[2]}px;height:${b[3]}px;--h:${b[4]}px;--c:${b[5]};transform:translateZ(${b[4]}px)"></div>`).join('')}${d.m.map((m,mi)=>Array.from({length:m.n},(_,j)=>`<div class="bx mv${m.glow?' glow':''}" data-m="${mi}" data-j="${j}" style="width:${m.s[0]}px;height:${m.s[1]}px;--h:${m.s[2]}px;--c:${m.c}"></div>`).join('')).join('')}</div></div><div class="tinfo"><div class="fbtns" role="group" aria-label="${d.t}">${d.it.map((x,i)=>`<button type="button" class="fb" data-x="${i}">${x[0]}</button>`).join('')}</div><div class="fstat" id="sstat"></div><p class="note" style="margin-top:4px">Escena de ejemplo con datos simulados. Pulsa un elemento para ver su estado.</p></div></div>`};
function selScene(i){scSel=i;const d=SCN[scK],x=d.it[i];document.querySelectorAll('#scn .bx[data-i]').forEach(b=>b.classList.toggle('on',x[2].includes(+b.dataset.i)));document.querySelectorAll('.fb[data-x]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.x===i));document.querySelector('#sstat').innerHTML=`<b>${x[0]}</b><span>${x[1]}</span><div class="fk">${x[3].map(v=>`<div><b${/aviso|retenidas|con defecto|con suciedad/.test(v[1])&&v[0]!=='0'?' class="al"':''}>${v[0]}</b>${v[1]}</div>`).join('')}</div><div class="ev"><time>Decisión de la IA</time>${x[4]}</div>`}
function placeMovers(t){const d=SCN[scK];document.querySelectorAll('#scn .mv').forEach(el=>{const m=d.m[+el.dataset.m],j=+el.dataset.j,L=polyLen(m.p),f=((t*m.v/L)+j/m.n)%1,[x,y]=polyAt(m.p,f);el.style.transform=`translate3d(${x-m.s[0]/2}px,${y-m.s[1]/2}px,${m.z+m.s[2]}px)`;if(m.flag)el.style.setProperty('--c',j%3===0&&x>m.flag?AMB:m.c)})}
function initScene(k){scK=k;cancelAnimationFrame(scRaf);const d=SCN[k];document.querySelectorAll('.fb[data-x]').forEach(b=>b.addEventListener('click',()=>selScene(+b.dataset.x)));document.querySelectorAll('#scn .bx[data-i]').forEach(b=>b.addEventListener('click',()=>{const i=d.it.findIndex(x=>x[2].includes(+b.dataset.i));if(i>-1)selScene(i)}));selScene(d.sel);placeMovers(0);if(reduced)return;const t0=performance.now();const step=now=>{if(scK!==k||!document.querySelector('#scn'))return;placeMovers((now-t0)/1000);scRaf=requestAnimationFrame(step)};scRaf=requestAnimationFrame(step)}
/* 3D building model (sample data) */
const FLS=[['Planta baja','Recepción, accesos y cafetería',22.1,38,212,0],['Planta 1','Oficinas y salas de reunión',22.6,71,264,0],['Planta 2','Open space y zona colaborativa',23.4,84,301,1],['Cubierta','Climatización y fotovoltaica',null,null,148,0]];
let twinT=0,curF=2;
const tcol=t=>{const k=Math.max(0,Math.min(1,(t-20)/5));const a=[36,118,255],b=[0,228,215],c=[255,184,107];const m=k<.5?a.map((v,j)=>v+(b[j]-v)*k*2):b.map((v,j)=>v+(c[j]-v)*(k-.5)*2);return `rgb(${m.map(Math.round)})`};
const TWIN=()=>`<div class="twin"><div class="tv" aria-label="Maqueta 3D de ejemplo de un edificio de cuatro niveles"><div class="bld" id="bld">${FLS.map((f,i)=>`<div class="fl${i===3?' roof':''}" style="--i:${i}" data-f="${i}">${Array.from({length:12},(_,z)=>`<i></i>`).join('')}</div>`).join('')}</div></div><div class="tinfo"><div class="fbtns" role="group" aria-label="Plantas">${FLS.map((f,i)=>`<button type="button" class="fb" data-f="${i}">${f[0]}</button>`).join('')}</div><div class="fstat" id="fstat"></div><p class="note" style="margin-top:4px">Maqueta de ejemplo con datos simulados. Compatible con BACnet, Modbus, KNX, MQTT y OPC UA.</p></div></div>`;
function paintTwin(){document.querySelectorAll('#bld .fl').forEach((fl,i)=>{const f=FLS[i];fl.classList.toggle('on',i===curF);fl.querySelectorAll('i').forEach((t,z)=>{if(i===3){t.style.background=z%3===0?'#2a3b4e':'#0e3a5a';return}const v=f[2]+Math.sin(z*1.7+i+Date.now()/4000)*.9+(z===5&&f[5]?1.4:0);t.style.background=tcol(v)})});
  document.querySelectorAll('.fb').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.f===curF));
  const f=FLS[curF];document.querySelector('#fstat').innerHTML=`<b>${f[0]}</b><span>${f[1]}</span><div class="fk"><div><b>${f[2]==null?'–':f[2].toFixed(1).replace('.',',')+' °C'}</b>Temperatura media</div><div><b>${f[3]==null?'–':f[3]+' %'}</b>Ocupación</div><div><b>${f[4]} kWh</b>Consumo hoy</div><div><b class="${f[5]?'al':''}">${f[5]?f[5]+' aviso':'Sin avisos'}</b>Estado</div></div>${f[5]?'<div class="ev"><time>09:41</time>Zona este a 24,8 °C: la IA refuerza la climatización y abre una orden de revisión.</div>':''}`}
function initTwin(){paintTwin();document.querySelectorAll('.fb,#bld .fl').forEach(b=>b.addEventListener('click',()=>{curF=+b.dataset.f;paintTwin()}));clearInterval(twinT);if(!reduced)twinT=setInterval(()=>{if(!document.hidden&&document.querySelector('#bld'))paintTwin()},2500)}
/* Real 3D sector scenes (three.js) */
const K3={edif:[['f0'],['f1'],['f2'],['f3'],['roof'],['park']],auto:[['press'],['weld'],['paint'],['gate'],['agv','rack']],ener:[['solar'],['wind'],['sub'],['city'],['batt']],agro:[['fieldN'],['fieldS'],['green'],['silo'],['pivot']],sani:[['er'],['cons'],['or'],['tower'],['lab']],indu:[['aisleA'],['aisleB'],['aisleC'],['dock'],['trucks']]};
setInterval(()=>{if(!R3.k||!R3.r||document.hidden||!R3.vis||!document.querySelector('#tv3'))return;const now=performance.now();if(now<(R3.pause||0)||now-(R3.last||0)<7500)return;const n=SCN[R3.k].it.length;sel3(((R3.si==null?-1:R3.si)+1)%n,1);if(reduced)frame3(3,0)},250);
const R3={r:null,cam:null,scene:null,k:'',upd:null,groups:{},sel:[],raf:0,ring:null,drag:0,vis:true,host:null,ro:null};
const SCENE3=k=>{const d=SCN[k];return `<div class="twin t3"><div class="fbtns" role="group" aria-label="${d.t}">${d.it.map((x,i)=>`<button type="button" class="fb" data-x="${i}">${x[0]}</button>`).join('')}</div><div class="sgrid"><div class="tv tv3" id="tv3" aria-label="Escena 3D de ejemplo: ${d.t}"><span class="hint3">Recorrido automático · pulsa un elemento para detenerlo</span></div><div class="smon" aria-live="polite"><div class="sscr"><div class="stp"><b class="tclk">9:41</b><span>AnalytIA · ${d.t}</span><em>En directo</em></div><div class="fstat" id="sstat"></div></div><div class="sneck"></div><div class="sfoot"></div></div></div><p class="note">${d.n||'Escena de ejemplo con datos simulados.'}</p></div>`};
function initScene3(k){
const T=THREE,PI=Math.PI;
if(!R3.r){R3.r=new T.WebGLRenderer({antialias:true,alpha:true});R3.r.setPixelRatio(Math.min(devicePixelRatio||1,2));R3.r.shadowMap.enabled=true;R3.r.shadowMap.type=T.PCFSoftShadowMap;R3.r.outputEncoding=T.sRGBEncoding;R3.cam=new T.PerspectiveCamera(34,1,.1,200);
 const cv=R3.r.domElement;let dx=null;cv.addEventListener('pointerdown',e=>{dx=e.clientX;R3.moved=0});addEventListener('pointerup',()=>{dx=null});cv.addEventListener('pointermove',e=>{if(dx!==null){R3.drag+=(e.clientX-dx)*.008;R3.moved+=Math.abs(e.clientX-dx);dx=e.clientX;if(R3.moved>6){R3.pause=performance.now()+15000;if(R3.host)R3.host.closest('.t3').classList.add('paused')}}});
 const rc=new T.Raycaster(),mv=new T.Vector2();cv.addEventListener('click',e=>{if(R3.moved>6)return;const b=cv.getBoundingClientRect();mv.set((e.clientX-b.left)/b.width*2-1,-(e.clientY-b.top)/b.height*2+1);rc.setFromCamera(mv,R3.cam);const h=rc.intersectObjects(R3.scene.children,true)[0];if(!h)return;let o=h.object,sec=null;while(o&&!o.userData.key){o=o.parent;if(o&&o.userData.sec&&!sec)sec=o.userData.sec}if(!sec){let q=h.object;while(q&&!q.userData.sec)q=q.parent;sec=q&&q.userData.sec}if(R3.ov||(sec&&sec!==R3.wk)){if(sec)showS(sec);return}if(!o)return;const i=K3[R3.k].findIndex(a=>a.includes(o.userData.key));if(i>-1)sel3(i)});
 R3.ro=new ResizeObserver(()=>size3());new IntersectionObserver(es=>{R3.vis=es[0].isIntersecting}).observe(document.querySelector('#sectores'))}
const host=document.querySelector('#tv3');host.appendChild(R3.r.domElement);R3.host=host;R3.ro.disconnect();R3.ro.observe(host);
R3.k=k;R3.drag=0;R3.pause=0;R3.last=performance.now();R3.fc=null;
if(!R3.W){R3.groups={};const s=new T.Scene();R3.scene=s;
 R3.CB=(w,h,d,o)=>{const m=Math.min(w,h,d);if((o&&(o.map||o.transparent))||m<.12)return new T.BoxGeometry(w,h,d);
  const r=Math.min(.06,m*.1),hx=w/2,hy=h/2,hz=d/2,P=[],pt=(sx,sy,sz,a)=>a===0?[sx*hx,sy*(hy-r),sz*(hz-r)]:a===1?[sx*(hx-r),sy*hy,sz*(hz-r)]:[sx*(hx-r),sy*(hy-r),sz*hz];
  const tri=(a,b,c)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];if(n[0]*(a[0]+b[0]+c[0])+n[1]*(a[1]+b[1]+c[1])+n[2]*(a[2]+b[2]+c[2])<0)P.push(...a,...c,...b);else P.push(...a,...b,...c)};
  const q=(a,b,c,d)=>{tri(a,b,c);tri(a,c,d)},S=[-1,1];
  S.forEach(e=>{q(pt(e,-1,-1,0),pt(e,1,-1,0),pt(e,1,1,0),pt(e,-1,1,0));q(pt(-1,e,-1,1),pt(1,e,-1,1),pt(1,e,1,1),pt(-1,e,1,1));q(pt(-1,-1,e,2),pt(1,-1,e,2),pt(1,1,e,2),pt(-1,1,e,2));
   S.forEach(f=>{q(pt(e,f,-1,0),pt(e,f,1,0),pt(e,f,1,1),pt(e,f,-1,1));q(pt(e,-1,f,0),pt(e,1,f,0),pt(e,1,f,2),pt(e,-1,f,2));q(pt(-1,e,f,1),pt(1,e,f,1),pt(1,e,f,2),pt(-1,e,f,2));S.forEach(g=>tri(pt(e,f,g,0),pt(e,f,g,1),pt(e,f,g,2)))})});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Array(P.length/3*2).fill(0),2));g.computeVertexNormals();g.parameters={width:w,height:h,depth:d};return g};
 R3.cam.near=.4;
R3.W={O:{},SI:{},LY:{},RK:{},U:{},L:{}};
 /* ===== Mundo único: las 6 maquetas en un mismo tablero ===== */
 const ORD=['edif','auto','ener','agro','sani','indu'],POS=[[-35,-14],[0,-14],[35,-14],[35,14],[0,14],[-35,14]];
 s.add(new T.HemisphereLight(0xd8f6ff,0x02060b,.6));const dl=new T.DirectionalLight(0xfff6ea,1.3);dl.castShadow=true;dl.shadow.mapSize.set(2048,2048);Object.assign(dl.shadow.camera,{left:-17,right:17,top:17,bottom:-17,near:1,far:60});dl.shadow.bias=-.0004;dl.shadow.normalBias=.02;dl.shadow.camera.updateProjectionMatrix();s.add(dl);s.add(dl.target);R3.dl=dl;
 s.fog=new T.Fog(0x030609,30,90);R3.cam.far=700;R3.cam.updateProjectionMatrix();
 const base=new T.Mesh(new T.PlaneGeometry(900,900),new T.MeshBasicMaterial({color:0x02050a}));base.rotation.x=-Math.PI/2;base.position.y=-.46;s.add(base);
 const bg=new T.GridHelper(600,150,0x2476ff,0x2476ff);bg.material.transparent=true;bg.material.opacity=.06;bg.position.y=-.44;s.add(bg);
 const NAME={edif:'Edificios (BMS)',auto:'Automoción',ener:'Energía',agro:'Agroalimentario',sani:'Sanitario',indu:'Industria y logística'};
 const label=(txt)=>{const c=document.createElement('canvas');c.width=1024;c.height=128;const x=c.getContext('2d');let fz=56;x.font='600 '+fz+'px Sora, Inter, sans-serif';while(x.measureText(txt.toUpperCase()).width>980&&fz>20){fz-=2;x.font='600 '+fz+'px Sora, Inter, sans-serif'}x.fillStyle='#bff8ff';x.textAlign='center';x.textBaseline='middle';x.fillText(txt.toUpperCase(),512,64);const tx=new T.CanvasTexture(c);tx.anisotropy=4;const m=new T.Mesh(new T.PlaneGeometry(16,2),new T.MeshBasicMaterial({map:tx,transparent:true,opacity:.75,depthWrite:false}));m.rotation.x=-Math.PI/2;return m};
 const buildSec=(k,s)=>{R3.ly=.5;R3.rk=1.12;R3.si=null;
const M=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,flatShading:false,roughness:.6,metalness:.08,},o||{}));
const mesh=(g,c,o)=>{const m=new T.Mesh(g,M(c,o));m.castShadow=true;m.receiveShadow=true;return m};
const B=(w,h,d,c,o)=>mesh(R3.CB(w,h,d,o),c,o),C=(a,b,h,c,n,o)=>mesh(new T.CylinderGeometry(a,b,h,n||16),c,o),S=(r,c,o)=>mesh(new T.SphereGeometry(r,12,10),c,o),Co=(r,h,c,n,o)=>mesh(new T.ConeGeometry(r,h,n||12),c,o);
const at=(m,x,y,z)=>{m.position.set(x,y,z);return m},G=(...a)=>{const g=new T.Group();a.forEach(c=>g.add(c));return g};
const key=(g,k)=>{g.userData.key=k;(R3.groups[k]=R3.groups[k]||[]).push(g);return g};
const GLOW={emissive:0x00e4d7,emissiveIntensity:1.2};
const gr=B(28,.4,20,0x03080e);gr.position.y=-.2;gr.castShadow=false;s.add(gr);const gh=new T.GridHelper(28,28,0x00e4d7,0x00e4d7);gh.material.transparent=true;gh.material.opacity=.07;gh.position.y=.01;s.add(gh);
const road=(x,z,w,d)=>{const r=B(w,.04,d,0x1a2836);r.position.set(x,.02,z);r.castShadow=false;s.add(r);return r};
const tree=(x,z,h=1.6)=>{s.add(at(C(.08,.1,.5,0x5a4030,6),x,.25,z));s.add(at(Co(.55,h,0x1f7a4d,7),x,.5+h/2,z))};
const along=(p,f)=>{let L=0;const seg=[];for(let i=1;i<p.length;i++){const l=p[i].distanceTo(p[i-1]);seg.push(l);L+=l}let r=((f%1)+1)%1*L;for(let i=0;i<seg.length;i++){if(r<=seg[i])return p[i].clone().lerp(p[i+1],seg[i]?r/seg[i]:0);r-=seg[i]}return p[p.length-1].clone()};
const V=(x,y,z)=>new T.Vector3(x,y,z);
let U=()=>{};
 /* ===== kit de modelado detallado (hecho para AnalytIA, sin recursos de terceros) ===== */
 const KIT=()=>{const L={};return{add(k,g,x,y,z,rx,ry,rz){if(g.index)g=g.toNonIndexed();if(rx)g.rotateX(rx);if(ry)g.rotateY(ry);if(rz)g.rotateZ(rz);g.translate(x||0,y||0,z||0);(L[k]=L[k]||[]).push(g)},
  build(grp,mats){Object.keys(L).forEach(k=>{let n=0;L[k].forEach(g=>n+=g.attributes.position.count);const P=new Float32Array(n*3),N=new Float32Array(n*3);let o=0;L[k].forEach(g=>{P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);o+=g.attributes.position.count;g.dispose()});
   const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(P,3));G.setAttribute('normal',new T.BufferAttribute(N,3));const m=new T.Mesh(G,mats[k]);m.castShadow=true;m.receiveShadow=true;grp.add(m)});return grp}}};
 const BX=(w,h,d)=>R3.CB?R3.CB(w,h,d):new T.BoxGeometry(w,h,d),PB=(w,h,d)=>new T.BoxGeometry(w,h,d),CY=(a,b,h,n)=>new T.CylinderGeometry(a,b,h,n||18);
 const wheel=(K,x,z,dual,R)=>{R=R||.28;const k=R/.28,w=(dual?.26:.2)*Math.min(1,k*1.1),sz=Math.sign(z);K.add('rub',CY(R,R,w,22),x,R,z,PI/2);K.add('rub',CY(R*.86,R*.86,w+.02,22),x,R,z,PI/2);
  K.add('met',CY(.16*k,.16*k,w+.03,16),x,R,z+sz*.005,PI/2);K.add('dark',CY(.075*k,.075*k,w+.05,10),x,R,z+sz*.01,PI/2);K.add('met',CY(.035*k,.035*k,w+.07,8),x,R,z+sz*.02,PI/2);
  for(let i=0;i<6;i++){const a=i/6*PI*2;K.add('dark',CY(.014*k,.014*k,w+.06,5),x+Math.cos(a)*.11*k,R+Math.sin(a)*.11*k,z+sz*.01,PI/2)}};
 const VM=(c)=>({paint:M(c,{roughness:.26,metalness:.45}),body:M(0xf3f6f9,{roughness:.32,metalness:.15}),dark:M(0x1a2129,{roughness:.55,metalness:.35}),rub:M(0x101216,{roughness:.92,metalness:0}),met:M(0xc3ccd6,{roughness:.2,metalness:.9}),
  glass:M(0x0a1520,{roughness:.05,metalness:.95}),lw:M(0xffffff,{emissive:0xfff2d0,emissiveIntensity:1.5}),lr:M(0xff3b30,{emissive:0xff2418,emissiveIntensity:1.3}),la:M(0xffb020,{emissive:0xffa000,emissiveIntensity:1.1}),
  red:M(0xe63946,{roughness:.35}),yel:M(0xffd400,{roughness:.35,emissive:0x3a3000,emissiveIntensity:.4}),blue:M(0x2476ff,{emissive:0x2476ff,emissiveIntensity:.6,roughness:.3}),bl2:M(0x2060ff,{emissive:0x2060ff,emissiveIntensity:1.4}),rd2:M(0xff2020,{emissive:0xff2020,emissiveIntensity:1.4}),
  seat:M(0x22303d,{roughness:.7}),fend:M(c,{roughness:.3,metalness:.4,side:T.DoubleSide})});
 /* turismo: largo 1 en +x (escalar con len) */
 const CARP=(()=>{const p=new T.Shape();[[-.5,.07],[.5,.07],[.51,.15],[.47,.205],[.22,.235],[.09,.345],[-.2,.355],[-.36,.27],[-.5,.245]].forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.lineTo(-.5,.07);
  const g=new T.ExtrudeGeometry(p,{depth:.4,bevelEnabled:true,bevelSize:.025,bevelThickness:.03,bevelSegments:2,curveSegments:4});g.translate(0,0,-.2);
  const w=new T.Shape();[[.19,.238],[.075,.349],[-.195,.359],[-.335,.268]].forEach(([x,y],i)=>i?w.lineTo(x,y):w.moveTo(x,y));w.lineTo(.19,.238);const wg=new T.ExtrudeGeometry(w,{depth:.472,bevelEnabled:false});wg.translate(0,0,-.236);return{g,wg}})();
 const carModel=(c,len)=>{const g=new T.Group(),K=KIT(),m=VM(c);K.add('paint',CARP.g.clone());K.add('glass',CARP.wg.clone());
  K.add('paint',PB(.02,.11,.48),-.06,.29,0);K.add('dark',PB(.04,.05,.46),.5,.1,0);K.add('dark',PB(.04,.05,.46),-.5,.1,0);K.add('dark',PB(.02,.05,.2),.525,.15,0);
  [.15,-.15].forEach(z=>{K.add('lw',PB(.03,.035,.1),.505,.175,z);K.add('lr',PB(.03,.035,.1),-.505,.2,z);K.add('dark',PB(.05,.03,.035),.12,.24,z>0?.245:-.245)});
  [[.31,.2],[.31,-.2],[-.31,.2],[-.31,-.2]].forEach(([x,z])=>{K.add('rub',CY(.1,.1,.08,16),x,.1,z,PI/2);K.add('met',CY(.06,.06,.085,10),x,.1,z,PI/2);K.add('dark',CY(.025,.025,.09,6),x,.1,z,PI/2)});
  K.build(g,m);g.scale.setScalar(len);return g};
 /* ambulancia: +x adelante, mismas cotas que la versión simple */
 const ambulance=(glow)=>{const g=new T.Group(),K=KIT(),m=VM(0xffffff);
  K.add('body',BX(1.5,.86,.86),0,.71,0);[.432,-.432].forEach(z=>{K.add('red',PB(1.5,.1,.012),0,.55,z);K.add('yel',PB(1.5,.06,.012),0,.75,z);K.add('blue',PB(.24,.07,.012),-.2,.95,z);K.add('blue',PB(.07,.24,.012),-.2,.95,z);K.add('glass',PB(.3,.2,.012),.45,.92,z)});
  K.add('red',PB(.012,.1,.86),-.752,.55,0);K.add('yel',PB(.012,.06,.86),-.752,.75,0);K.add('dark',PB(.012,.72,.012),-.753,.72,0);[.2,-.2].forEach(z=>K.add('glass',PB(.012,.2,.24),-.753,.92,z));
  [.33,-.33].forEach(z=>K.add('lr',PB(.03,.12,.07),-.76,.42,z));K.add('dark',PB(.1,.08,.84),-.78,.26,0);
  K.add('body',BX(.5,.4,.82),1.0,.45,0);K.add('body',BX(.24,.3,.8),.87,.8,0);K.add('glass',PB(.025,.36,.74),1.1,.8,0,0,0,.5);K.add('body',PB(.12,.04,.8),1.17,.66,0,0,0,.2);
  [.41,-.41].forEach(z=>{K.add('glass',PB(.22,.22,.012),.88,.82,z);K.add('red',PB(.5,.06,.012),1.0,.55,z);K.add('dark',PB(.04,.16,.06),1.05,.9,z*1.12)});
  K.add('dark',PB(.03,.16,.5),1.255,.45,0);K.add('dark',BX(.08,.14,.84),1.27,.3,0);[.3,-.3].forEach(z=>{K.add('lw',PB(.03,.07,.14),1.255,.58,z);K.add('la',PB(.03,.04,.05),1.255,.5,z)});
  K.add('dark',PB(.22,.07,.64),.75,1.17,0);K.add('rd2',PB(.2,.06,.26),.75,1.2,-.16);K.add('bl2',PB(.2,.06,.26),.75,1.2,.16);
  wheel(K,.62,.4,0,.2);wheel(K,.62,-.4,0,.2);wheel(K,-.5,.4,0,.2);wheel(K,-.5,-.4,0,.2);
  K.build(g,m);const r=glow(0xff2020,.7),b=glow(0x2060ff,.7);r.position.set(.75,1.25,-.22);b.position.set(.75,1.25,.22);g.add(r,b);g.userData={r,b};return g};
 /* tractor: +x adelante */
 const tractor=()=>{const g=new T.Group(),K=KIT(),m=VM(0x2fbf71);m.glass=M(0x0d2a44,{transparent:true,opacity:.55,metalness:.6,roughness:.05});m.rim=M(0xffc94a,{roughness:.35,metalness:.3});
  K.add('paint',BX(.95,.4,.46),.5,.74,0);K.add('paint',BX(.5,.08,.5),.55,.97,0);K.add('dark',PB(.03,.34,.4),.985,.74,0);for(let y=.6;y<.9;y+=.05)K.add('met',PB(.035,.015,.36),.99,y,0);
  [.17,-.17].forEach(z=>K.add('lw',PB(.03,.06,.08),.99,.88,z));K.add('met',CY(.035,.035,.55,10),.7,1.2,.16);K.add('dark',CY(.045,.04,.06,10),.7,1.49,.16);
  K.add('dark',PB(1.4,.12,.36),.25,.45,0);K.add('paint',BX(.72,.3,.68),-.22,.8,0);
  [[.06,.33],[.06,-.33],[-.5,.33],[-.5,-.33]].forEach(([x,z])=>K.add('dark',PB(.05,.66,.05),x,1.27,z));K.add('paint',BX(.76,.07,.8),-.22,1.62,0);K.add('la',CY(.05,.05,.07,10),-.2,1.69,0);
  K.add('glass',PB(.02,.6,.62),.06,1.27,0);[.33,-.33].forEach(z=>K.add('glass',PB(.52,.6,.02),-.22,1.27,z));K.add('glass',PB(.02,.6,.62),-.5,1.27,0);
  K.add('seat',BX(.22,.08,.26),-.3,1.0,0);K.add('seat',BX(.06,.26,.26),-.4,1.15,0);K.add('dark',CY(.08,.08,.02,14),-.05,1.15,0,0,0,-1.0);K.add('dark',CY(.015,.015,.22,6),-.1,1.07,0,0,0,-.5);
  [.42,-.42].forEach(z=>{const fg=new T.CylinderGeometry(.6,.6,.3,18,1,true,0,PI);K.add('fend',fg,-.4,.5,z,PI/2);
   K.add('rub',CY(.5,.5,.3,24),-.4,.5,z,PI/2);K.add('rim',CY(.3,.3,.31,16),-.4,.5,z,PI/2);K.add('dark',CY(.1,.1,.33,10),-.4,.5,z,PI/2);
   for(let i=0;i<18;i++){const a=i/18*PI*2;K.add('rub',PB(.06,.05,.3),-.4+Math.cos(a)*.51,.5+Math.sin(a)*.51,z,0,0,a)}});
  [.36,-.36].forEach(z=>{K.add('rub',CY(.28,.28,.18,20),.72,.28,z,PI/2);K.add('rim',CY(.16,.16,.19,14),.72,.28,z,PI/2);K.add('fend',new T.CylinderGeometry(.33,.33,.2,14,1,true,0,PI),.72,.3,z,PI/2)});
  K.add('met',PB(.08,.08,1.36),-1.05,.48,0);[.3,-.3].forEach(z=>K.add('dark',PB(.5,.05,.05),-.82,.5,z,0,0,.25));for(let i=0;i<7;i++)K.add('met',PB(.04,.34,.04),-1.08,.3,-.6+i*.2,0,0,.35);
  K.build(g,m);return g};

/* ---------- automoción ---------- */
if(k==='auto'){
 s.fog=new T.Fog(0x030609,30,62);
 const sp=new T.PointLight(0x00e4d7,1.1,26);sp.position.set(2,7,4);s.add(sp);const sp2=new T.PointLight(0x2476ff,.9,30);sp2.position.set(-8,6,-2);s.add(sp2);
 /* nave: suelo, líneas de seguridad, pilares y cerchas con luces */
 const fl=B(27,.08,15,0x0a141f,{roughness:.9});fl.position.set(0,.04,-.5);fl.castShadow=false;s.add(fl);
 [[-.3],[2.3]].forEach(([z])=>{const l=B(24.5,.02,.08,0xffc53d,{emissive:0xffb020,emissiveIntensity:.35});l.position.set(0,.09,z);l.castShadow=false;s.add(l)});
 for(let x=-12;x<13;x+=1.2){const l=B(.5,.02,.12,0xffc53d,{emissive:0xffb020,emissiveIntensity:.25});l.position.set(x,.09,4.1);l.rotation.y=.6;l.castShadow=false;s.add(l)}
 for(let x=-12;x<=12;x+=6){s.add(at(B(.35,6.4,.35,0x1f3044),x,3.2,-7.4));const TM={transparent:true,opacity:.28,depthWrite:false};const tr=new T.Group();tr.add(at(B(.2,.2,14,0x2a3e55,TM),0,0,0));tr.add(at(B(.12,.12,14,0x2a3e55,TM),0,-.7,0));for(let z=-6.5;z<7;z+=1.4){const d=B(.08,.8,.08,0x2a3e55,TM);d.position.set(0,-.35,z);d.rotation.x=.6;tr.add(d)}tr.position.set(x,6.3,-.4);tr.traverse(o=>{if(o.isMesh){o.castShadow=false}});s.add(tr)}
 const strip=[];for(let x=-9;x<=9;x+=6){const L=at(B(.18,.04,6,0xbff8ff,{emissive:0xbff8ff,emissiveIntensity:1.4,transparent:true,opacity:.45}),x,6.1,-3);L.castShadow=false;s.add(L);strip.push(L)}
 s.add(at(B(25,.12,.12,0x2a3e55),0,6.3,-7.4));
 /* coche con silueta real (perfil extruido) */
 const prof=new T.Shape();prof.moveTo(-1.6,.28);prof.lineTo(1.55,.28);prof.quadraticCurveTo(1.68,.3,1.66,.56);prof.quadraticCurveTo(1.6,.7,1.15,.74);prof.lineTo(.6,.8);prof.quadraticCurveTo(.25,1.18,-.05,1.22);prof.lineTo(-.85,1.22);prof.quadraticCurveTo(-1.25,1.2,-1.5,.88);prof.quadraticCurveTo(-1.66,.82,-1.64,.55);prof.lineTo(-1.6,.28);
 const bodyG=new T.ExtrudeGeometry(prof,{depth:1.34,bevelEnabled:true,bevelSize:.08,bevelThickness:.1,bevelSegments:3,curveSegments:10});bodyG.translate(0,0,-.67);
 const win=new T.Shape();win.moveTo(.52,.82);win.quadraticCurveTo(.22,1.13,-.04,1.16);win.lineTo(-.82,1.16);win.quadraticCurveTo(-1.18,1.14,-1.38,.86);win.lineTo(.52,.82);
 const winG=new T.ExtrudeGeometry(win,{depth:1.56,bevelEnabled:false});winG.translate(0,0,-.78);
 const tireG=new T.CylinderGeometry(.34,.34,.26,18),rimG=new T.CylinderGeometry(.2,.2,.28,12);
 const car=c=>{const g=new T.Group();const body=mesh(bodyG,c,{metalness:.65,roughness:.25,flatShading:false});g.add(body);const w=mesh(winG,0x0a1a2c,{metalness:.9,roughness:.08,flatShading:false});g.add(w);
  [[1.02,.68],[1.02,-.68],[-1.02,.68],[-1.02,-.68]].forEach(([x,z])=>{const t1=mesh(tireG,0x0c0f13);t1.rotation.x=PI/2;g.add(at(t1,x,.34,z));const r1=mesh(rimG,0xc9d4df,{metalness:.8,roughness:.2});r1.rotation.x=PI/2;g.add(at(r1,x,.34,z))});
  [.5,-.5].forEach(z=>{g.add(at(B(.05,.1,.32,0xeaf6ff,{emissive:0xeaf6ff,emissiveIntensity:1.2}),1.72,.6,z));g.add(at(B(.05,.09,.34,0xff3b30,{emissive:0xff3b30,emissiveIntensity:.9}),-1.71,.66,z))});
  const sk=at(B(3,.1,1.1,0x3a4b5e,{metalness:.6}),0,.05,0);g.add(sk);g.userData.body=body;return g};
 /* transportador */
 const belt=B(24,.36,2.3,0x1a2633,{metalness:.4});belt.position.set(0,.18,1);s.add(belt);[-.15,2.15].forEach(z=>s.add(at(B(24,.14,.1,0x5d7186,{metalness:.7}),0,.43,z)));
 for(let x=-11.5;x<12;x+=2){s.add(at(B(.12,.4,.12,0x3a4b5e),x,.2,-.2));s.add(at(B(.12,.4,.12,0x3a4b5e),x,.2,2.2))}
 const chev=[];for(let x=-11.5;x<12;x+=1.5){const c=at(B(.5,.02,.1,0x00e4d7,{emissive:0x00e4d7,emissiveIntensity:.6}),x,.37,1);c.castShadow=false;s.add(c);chev.push(c)}
 /* prensa */
 const press=key(new T.Group(),'press');press.add(at(B(3,.6,3.4,0x173a6b,{metalness:.5}),0,.3,0));[[-1.2,-1.5],[1.2,-1.5],[-1.2,1.5],[1.2,1.5]].forEach(([x,z])=>press.add(at(B(.45,4,.45,0x2476ff,{metalness:.55,roughness:.3}),x,2.3,z)));press.add(at(B(3.3,.9,3.7,0x1b5fd6,{metalness:.55,roughness:.3}),0,4.4,0));press.add(at(B(2.2,.12,2.8,0x00e4d7,{emissive:0x00e4d7,emissiveIntensity:.6}),0,.66,0));
 const ram=at(B(2.2,.6,2.8,0xb9c7d4,{metalness:.8,roughness:.2}),0,3,0);press.add(ram);const die=at(B(2,.1,2.6,0x00e4d7,{emissive:0x00e4d7,emissiveIntensity:.2}),0,-.35,0);ram.add(die);
 press.position.set(-9,0,-3.4);s.add(press);
 const coil=new T.Group();for(let i=0;i<6;i++)coil.add(at(B(2.2,.08,1.4,0x9fb3c6,{metalness:.85,roughness:.18}),0,.1+i*.09,0));coil.position.set(-11.2,0,-.9);s.add(coil);
 /* robots de soldadura articulados con chispas */
 const OR=0xff8a1c;
 const robot=(x,z,ry)=>{const g=new T.Group();g.add(at(C(.5,.6,.3,0x26384b,16,{metalness:.5}),0,.15,0));const tur=new T.Group();tur.position.y=.3;g.add(tur);tur.add(at(C(.36,.42,.45,OR,16,{metalness:.35,roughness:.4}),0,.22,0));
  const sh=new T.Group();sh.position.y=.5;tur.add(sh);sh.add(at(S(.24,0x2a3b4e),0,0,0));sh.add(at(B(.32,1.6,.34,OR,{metalness:.35,roughness:.4}),0,.8,0));
  const el=new T.Group();el.position.y=1.6;sh.add(el);el.add(at(S(.2,0x2a3b4e),0,0,0));el.add(at(B(1.3,.26,.28,OR,{metalness:.35,roughness:.4}),.65,0,0));
  const wr=new T.Group();wr.position.x=1.3;el.add(wr);wr.add(at(C(.1,.14,.4,0x2a3b4e,10),0,-.18,0));const tip=at(S(.09,0xffffff,{emissive:0xffd08a,emissiveIntensity:3}),0,-.42,0);wr.add(tip);
  g.position.set(x,0,z);g.rotation.y=ry;g.userData={tur,sh,el,tip};return g};
 const rA=robot(-4.6,-.9,-PI/2),rB=robot(-2.6,3,PI/2),rC=robot(-4.6,3,PI/2);const weld=key(G(rA,rB,rC),'weld');s.add(weld);
 const NS=90,spG=new T.BufferGeometry(),spP=new Float32Array(NS*3),spV=[];for(let i=0;i<NS;i++){spV.push({v:new T.Vector3(),l:0,r:i%3})}spG.setAttribute('position',new T.BufferAttribute(spP,3));
 const sparks=new T.Points(spG,new T.PointsMaterial({color:0xffc070,size:.09,transparent:true,opacity:.95,blending:T.AdditiveBlending,depthWrite:false}));s.add(sparks);
 /* cabina de pintura de cristal con niebla */
 const booth=key(new T.Group(),'paint');const gl={transparent:true,opacity:.22,metalness:.1,roughness:.05};booth.add(at(B(3.6,2.8,.08,0xbfe9ff,gl),0,1.4,-.4));booth.add(at(B(3.6,2.8,.08,0xbfe9ff,gl),0,1.4,2.4));
 const fr=(w,h,d)=>{const e=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(w,h,d)),new T.LineBasicMaterial({color:0x7fe9ff,transparent:true,opacity:.8}));return e};booth.add(at(fr(3.6,2.8,2.9),0,1.4,1));
 booth.add(at(B(3.8,.25,3.1,0x1b2b3d),0,2.92,1));const lamp=at(B(3.4,.06,.2,0x7fe9e3,{emissive:0x7fe9e3,emissiveIntensity:1.6}),0,2.76,1);booth.add(lamp);
 const NM=70,mG=new T.BufferGeometry(),mP=new Float32Array(NM*3);for(let i=0;i<NM;i++){mP[i*3]=(Math.random()-.5)*3.2;mP[i*3+1]=Math.random()*2.5;mP[i*3+2]=-.2+Math.random()*2.4}mG.setAttribute('position',new T.BufferAttribute(mP,3));const mist=new T.Points(mG,new T.PointsMaterial({color:0x4fa3ff,size:.11,transparent:true,opacity:.55,blending:T.AdditiveBlending,depthWrite:false}));booth.add(mist);
 booth.position.set(1.4,0,0);s.add(booth);
 /* arco de inspección con cámaras y caja de detección */
 const gate=key(new T.Group(),'gate');gate.add(at(B(.32,3.2,.32,0x22344a,{metalness:.5}),0,1.6,-.7));gate.add(at(B(.32,3.2,.32,0x22344a,{metalness:.5}),0,1.6,2.7));gate.add(at(B(.5,.45,3.8,0x22344a,{metalness:.5}),0,3.2,1));
 [[-.2],[1],[2.2]].forEach(([z])=>{gate.add(at(B(.3,.22,.3,0x0b1a2a),0,2.88,z));gate.add(at(C(.07,.07,.06,0x00e4d7,10,{emissive:0x00e4d7,emissiveIntensity:2}),-.16,2.86,z).rotateZ(PI/2))});
 gate.position.set(6.2,0,0);s.add(gate);
 const scan=new T.Mesh(new T.PlaneGeometry(3.2,2.6),new T.MeshBasicMaterial({color:0x00e4d7,transparent:true,opacity:.22,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false}));scan.rotation.y=PI/2;scan.position.set(6.2,1.4,1);s.add(scan);
 const det=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(3.6,1.6,1.9)),new T.LineBasicMaterial({color:0x00e4d7}));det.visible=false;s.add(det);
 const tag=new T.Mesh(new T.PlaneGeometry(1.2,.32),new T.MeshBasicMaterial({color:0x00e4d7,transparent:true,opacity:.9,side:T.DoubleSide}));tag.visible=false;s.add(tag);
 /* almacén de piezas y AGV con ruta */
 const rack=key(new T.Group(),'rack');for(let i=0;i<3;i++)rack.add(at(B(1.5,.08,3.2,0x2a3b4e),0,.8+i*.95,0));[[-.7,-1.55],[.7,-1.55],[-.7,1.55],[.7,1.55]].forEach(([x,z])=>rack.add(at(B(.1,3,.1,0x2476ff),x,1.5,z)));
 [[.85,-.9],[.85,.6],[1.8,0],[1.8,-1],[2.75,.7],[2.75,-.4]].forEach(([y,z])=>rack.add(at(B(.9,.5,.75,0xc8a06a),0,y+.3,z)));rack.position.set(10,0,-4.6);s.add(rack);
 const agv=key(new T.Group(),'agv');agv.add(at(B(1.2,.28,.85,0x0fb5e8,{metalness:.4}),0,.2,0));agv.add(at(B(1.22,.05,.87,0x00e4d7,{emissive:0x00e4d7,emissiveIntensity:1}),0,.36,0));const crate=at(B(.75,.45,.6,0xc8a06a),0,.6,0);agv.add(crate);s.add(agv);
 const pth=new T.Mesh(new T.PlaneGeometry(9.4,.1),new T.MeshBasicMaterial({color:0x00e4d7,transparent:true,opacity:.35}));pth.rotation.x=-PI/2;pth.position.set(5.5,.1,-1.9);s.add(pth);
 /* nodo de IA conectado a cada estación */
 const ai=new T.Group();const ico=new T.Mesh(new T.IcosahedronGeometry(.6,1),new T.MeshBasicMaterial({color:0x7fe9ff,wireframe:true,transparent:true,opacity:.8}));ai.add(ico);ai.add(new T.Mesh(new T.SphereGeometry(.25,16,12),new T.MeshBasicMaterial({color:0xbff8ff})));const halo=new T.Mesh(new T.TorusGeometry(.85,.025,8,48),new T.MeshBasicMaterial({color:0x00e4d7,transparent:true,opacity:.7}));halo.rotation.x=PI/2;ai.add(halo);ai.position.set(0,7.2,-1);s.add(ai);
 const anchors=[V(-9,4.9,-3.4),V(-4,2.2,1),V(1.4,3,1),V(6.2,3.5,1),V(10,3.1,-4.6)];const lm=new T.LineBasicMaterial({color:0x00e4d7,transparent:true,opacity:.3});
 const flows=anchors.map(a=>{s.add(new T.Line(new T.BufferGeometry().setFromPoints([a,ai.position]),lm));return [0,1].map(()=>{const p=new T.Mesh(new T.SphereGeometry(.07,8,6),new T.MeshBasicMaterial({color:0xbff8ff}));s.add(p);return p})});
 const cars=[0,1,2,3,4].map(()=>{const c=car(0xe8eef4);s.add(c);return c});
 const wp=new T.Vector3();
 U=(t,dt)=>{dt=dt||.016;chev.forEach((c,i)=>{c.position.x=-11.5+((i*1.5+t*1.2)%24)});
  let inGate=null;cars.forEach((c,i)=>{const f=(t*.04+i/5)%1,x=-12+f*24;c.position.set(x,.37,1);const bad=i===2;const painted=x>1.4;const col=bad&&x>6.2?0xff9f1c:(x>-.3&&x<3.1?0x6fa8ff:(painted?0x2476ff:0xd5dee8));c.userData.body.material.color.setHex(col);if(Math.abs(x-6.2)<1.3)inGate={c,bad}});
  det.visible=tag.visible=!!inGate;if(inGate){det.position.set(inGate.c.position.x,1.2,1);const cc=inGate.bad?0xff9f1c:0x00e4d7;det.material.color.setHex(cc);tag.material.color.setHex(cc);tag.position.set(inGate.c.position.x,2.3,1);tag.lookAt(R3.cam.position)}
  const hit=Math.max(0,Math.sin(t*1.6));ram.position.y=3-Math.pow(hit,3)*1.9;die.material.emissiveIntensity=.2+Math.pow(hit,6)*2;
  [rA,rB,rC].forEach((r,i)=>{r.userData.tur.rotation.y=Math.sin(t*1.1+i)*.55;r.userData.sh.rotation.z=-.45+Math.sin(t*1.5+i)*.3;r.userData.el.rotation.z=-.5+Math.sin(t*1.9+i*2)*.35;r.userData.tip.material.emissiveIntensity=Math.random()<.6?4:.5});
  for(let i=0;i<NS;i++){const q=spV[i];if(q.l<=0){[rA,rB,rC][q.r].userData.tip.getWorldPosition(wp);s.worldToLocal(wp);spP[i*3]=wp.x;spP[i*3+1]=wp.y;spP[i*3+2]=wp.z;q.v.set((Math.random()-.5)*2.2,Math.random()*1.8,(Math.random()-.5)*2.2);q.l=.3+Math.random()*.5}else{q.v.y-=9.8*dt;spP[i*3]+=q.v.x*dt;spP[i*3+1]=Math.max(.05,spP[i*3+1]+q.v.y*dt);spP[i*3+2]+=q.v.z*dt;q.l-=dt}}spG.attributes.position.needsUpdate=true;
  for(let i=0;i<NM;i++){mP[i*3+1]-=dt*.5;mP[i*3]+=Math.sin(t*2+i)*dt*.2;if(mP[i*3+1]<0)mP[i*3+1]=2.5}mG.attributes.position.needsUpdate=true;lamp.material.emissiveIntensity=1.3+Math.sin(t*3)*.3;
  scan.position.x=6.2+Math.sin(t*2.2)*.9;scan.material.opacity=.14+Math.abs(Math.sin(t*2.2))*.14;
  const f=(t*.05)%1,g=f<.5?f*2:2-f*2;agv.position.set(10-g*9.2,0,-1.9);agv.rotation.y=f<.5?0:PI;crate.visible=f<.5;
  ico.rotation.y=t*.5;ico.rotation.x=t*.3;halo.scale.setScalar(1+Math.sin(t*2)*.08);ai.position.y=7.2+Math.sin(t*1.2)*.15;
  flows.forEach((ps,i)=>ps.forEach((p,j)=>{const u=((t*.4+j/2+i*.13)%1);p.position.copy(anchors[i]).lerp(ai.position,u)}));
  strip.forEach((L,i)=>L.material.emissiveIntensity=1.2+Math.sin(t*1.5+i)*.15)}}
/* ---------- energía ---------- */
if(k==='ener'){
 s.fog=new T.Fog(0x030609,34,70);
 const sunL=new T.PointLight(0xffd9a0,.9,46);sunL.position.set(-12,13,-10);s.add(sunL);const cyl=new T.PointLight(0x00e4d7,.8,24);cyl.position.set(1,6,1);s.add(cyl);const cyl2=new T.PointLight(0x2476ff,.7,22);cyl2.position.set(10,7,2);s.add(cyl2);
 let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const nr=o=>{o.raycast=()=>{};return o};
 const gc=document.createElement('canvas');gc.width=gc.height=64;{const g=gc.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.22,'rgba(255,255,255,.6)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)}
 const gTex=new T.CanvasTexture(gc);
 const glow=(c,sz,op)=>{const sp=new T.Sprite(new T.SpriteMaterial({map:gTex,color:c,transparent:true,opacity:op===undefined?1:op,blending:T.AdditiveBlending,depthWrite:false}));sp.scale.set(sz,sz,1);return nr(sp)};
 const mg=list=>{let n=0;const gs=list.map(g=>{const q=g.index?g.toNonIndexed():g;n+=q.attributes.position.count;return q});const P=new Float32Array(n*3),N=new Float32Array(n*3);let o=0;gs.forEach(q=>{P.set(q.attributes.position.array,o*3);N.set(q.attributes.normal.array,o*3);o+=q.attributes.position.count});const r=new T.BufferGeometry();r.setAttribute('position',new T.BufferAttribute(P,3));r.setAttribute('normal',new T.BufferAttribute(N,3));return r};
 const beamG=(a,b,r)=>{const d=b.clone().sub(a),L=d.length(),g=new T.CylinderGeometry(r,r,L,5);g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize())));const m=a.clone().add(b).multiplyScalar(.5);g.translate(m.x,m.y,m.z);return g};
 const boxG=(w,h,d,x,y,z)=>{const g=new T.BoxGeometry(w,h,d);g.translate(x,y,z);return g};
 /* terreno con colinas al fondo y color variable */
 const hx=x=>Math.min(1,Math.max(0,(x+3.5)/3.5));
 const hH=(x,z)=>z<-5?Math.pow((-5-z)/5,1.3)*(1.5+Math.sin(x*.42)*.6+Math.sin(x*1.1+2)*.25)*hx(x):0;
 const tg=new T.PlaneGeometry(28,20,70,50);tg.rotateX(-PI/2);{const p=tg.attributes.position,cl=[],c1=new T.Color(0x04110c),c2=new T.Color(0x0a281e),c=new T.Color();for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=hH(x,z);p.setY(i,h);c.copy(c1).lerp(c2,Math.min(1,h/2.2)*.9+rnd()*.12);cl.push(c.r,c.g,c.b)}tg.setAttribute('color',new T.Float32BufferAttribute(cl,3));tg.computeVertexNormals()}
 const ter=mesh(tg,0xffffff,{vertexColors:true,roughness:.95});ter.position.y=.02;ter.castShadow=false;s.add(nr(ter));
 /* carreteras, plaza urbana y río */
 road(0,5.6,28,1.1);road(4.9,.35,1,9.5);for(let x=-13;x<14;x+=1.6)s.add(at(B(.7,.02,.06,0xdfe7ef),x,.05,5.6));
 const plaza=B(8.4,.05,8.9,0x0c1724);plaza.position.set(9.5,.03,.45);plaza.castShadow=false;s.add(plaza);road(9.5,.75,8.4,.7);road(9.9,.4,.6,8.8);
 const rv=[],ri=[],N=80;for(let i=0;i<=N;i++){const x=-14+28*i/N,z=8.3+Math.sin(x*.35)*.5;rv.push(x,.06,z-.6,x,.06,z+.6);if(i<N){const a=i*2;ri.push(a,a+1,a+2,a+1,a+3,a+2)}}
 const rg=new T.BufferGeometry();rg.setAttribute('position',new T.Float32BufferAttribute(rv,3));rg.setIndex(ri);rg.computeVertexNormals();
 s.add(nr(new T.Mesh(rg,new T.MeshStandardMaterial({color:0x0b4f7a,metalness:.75,roughness:.12,emissive:0x07385a,emissiveIntensity:.6,transparent:true,opacity:.92}))));
 const NR=70,rG=new T.BufferGeometry(),rP=new Float32Array(NR*3),rO=[];for(let i=0;i<NR;i++){rO.push(rnd(),rnd()-.5);}rG.setAttribute('position',new T.BufferAttribute(rP,3));s.add(nr(new T.Points(rG,new T.PointsMaterial({color:0xbff8ff,size:.09,transparent:true,opacity:.8,depthWrite:false}))));
 /* parque solar: 6 campos, 144 módulos con textura de células, seguidor y brillo que recorre */
 const pc=document.createElement('canvas');pc.width=64;pc.height=96;{const g=pc.getContext('2d');g.fillStyle='#0a1c44';g.fillRect(0,0,64,96);g.strokeStyle='#4f86e6';g.lineWidth=1.4;for(let x=0;x<=64;x+=16){g.beginPath();g.moveTo(x,0);g.lineTo(x,96);g.stroke()}for(let y=0;y<=96;y+=16){g.beginPath();g.moveTo(0,y);g.lineTo(64,y);g.stroke()}g.strokeStyle='#c9d6e3';g.lineWidth=4;g.strokeRect(0,0,64,96)}
 const pTex=new T.CanvasTexture(pc);
 const solar=key(new T.Group(),'solar');const NM=144,modM=new T.InstancedMesh(new T.BoxGeometry(.36,.03,.5),new T.MeshStandardMaterial({map:pTex,emissiveMap:pTex,emissive:0x4f8dff,emissiveIntensity:.7,metalness:.5,roughness:.28}),NM);modM.castShadow=true;modM.receiveShadow=true;
 const postM=new T.InstancedMesh(new T.BoxGeometry(.05,.42,.05),M(0x8fa3b5,{metalness:.6}),48);
 const mods=[],dm=new T.Object3D();let mi=0,pi=0;const dirtyC=V(-12,0,-4.9);
 for(let f=0;f<6;f++){const col=f%3,row=Math.floor(f/3),fx=-12+col*2.8,fz=-7.8+row*2.9,dirty=f===3;
  const pad=B(2.6,.03,2.5,0x0a1a16,{roughness:1});pad.position.set(fx,.04,fz);pad.castShadow=false;solar.add(pad);
  solar.add(at(B(.3,.32,.22,0xdfe7ef,{metalness:.3}),fx+1.15,.2,fz+1.12));solar.add(at(B(.04,.04,.01,0x37ff9b,{emissive:0x37ff9b,emissiveIntensity:2}),fx+1.15,.3,fz+1.235));
  for(let r=0;r<4;r++){const tz=fz-.9+r*.6;for(let m=0;m<6;m++)mods.push({x:fx-.95+m*.38,z:tz,col,dirty,i:mi++});
   [-1.05,1.05].forEach(o=>{dm.position.set(fx+o*.95,.21,tz);dm.rotation.set(0,0,0);dm.updateMatrix();postM.setMatrixAt(pi++,dm.matrix)})}}
 mods.forEach(m=>modM.setColorAt(m.i,new T.Color(1,1,1)));solar.add(modM);solar.add(postM);
 const frame=new T.Group();[[2.8,.06,.06,0,1.3],[2.8,.06,.06,0,-1.3],[.06,.06,2.66,1.4,0],[.06,.06,2.66,-1.4,0]].forEach(([w,h,d,x,z])=>frame.add(at(B(w,h,d,0xff8a1c,{emissive:0xff8a1c,emissiveIntensity:1.4}),x,.08,z)));frame.position.copy(dirtyC);solar.add(frame);
 s.add(solar);
 const NDp=60,dG=new T.BufferGeometry(),dP=new Float32Array(NDp*3);for(let i=0;i<NDp;i++){dP[i*3]=dirtyC.x+(rnd()-.5)*2.4;dP[i*3+1]=.4+rnd()*.9;dP[i*3+2]=dirtyC.z+(rnd()-.5)*2.2}dG.setAttribute('position',new T.BufferAttribute(dP,3));s.add(nr(new T.Points(dG,new T.PointsMaterial({color:0xd9a865,size:.08,transparent:true,opacity:.75,depthWrite:false}))));
 const tint=new T.Color();
 /* aerogeneradores en la loma: torre troncocónica, góndola, palas con perfil y balizas */
 const bs=new T.Shape();bs.moveTo(-.1,0);bs.quadraticCurveTo(-.22,.5,-.13,1.2);bs.lineTo(-.03,3);bs.quadraticCurveTo(0,3.12,.03,3);bs.lineTo(.07,1);bs.quadraticCurveTo(.13,.3,.1,0);bs.lineTo(-.1,0);
 const bladeG=new T.ExtrudeGeometry(bs,{depth:.04,bevelEnabled:true,bevelThickness:.015,bevelSize:.015,bevelSegments:1});bladeG.translate(0,0,-.02);
 const WH=[[1.2,-8.4],[5.2,-9.1],[9.4,-8.2]];const rotors=[],beac=[],nacs=[];const wind=key(new T.Group(),'wind');let warn;
 WH.forEach(([x,z],i)=>{const y0=hH(x,z),h=5.2+i*.25,g=new T.Group();g.position.set(x,y0,z);
  g.add(at(C(.12,.32,.35,0xbfcad6,20),0,.17,0));g.add(at(C(.09,.24,h,0xeef3f8,24,{flatShading:false,roughness:.35}),0,h/2,0));
  const nac=new T.Group();nac.position.y=h+.1;g.add(nac);nac.add(at(B(.42,.44,1.15,0xeef3f8,{flatShading:false,roughness:.35}),0,0,-.05));nac.add(at(B(.3,.08,.5,0xc7d3df),0,.26,-.3));
  const sp=Co(.2,.42,0xf7fafc,20,{flatShading:false});sp.rotation.x=PI/2;nac.add(at(sp,0,0,.72));
  const r=new T.Group();r.position.set(0,0,.6);for(let b=0;b<3;b++){const pv=new T.Group();pv.rotation.z=b*2.094;const bl=mesh(bladeG,0xf7fafc,{flatShading:false,roughness:.3});bl.rotation.y=.35;pv.add(bl);r.add(pv)}nac.add(r);rotors.push(r);
  const bc=glow(0xff3b30,.9);bc.position.set(0,.36,-.45);nac.add(bc);beac.push(bc);nac.add(at(S(.05,0xff3b30,{emissive:0xff3b30,emissiveIntensity:2}),0,.3,-.45));
  if(i===1){warn=new T.Group();const rg2=new T.Mesh(new T.TorusGeometry(.85,.035,8,48),new T.MeshBasicMaterial({color:0xff8a1c,transparent:true,opacity:.9}));rg2.rotation.x=PI/2;warn.add(nr(rg2));warn.add(glow(0xff8a1c,2.4,.55));nac.add(warn)}
  nacs.push(nac);wind.add(g)});
 s.add(wind);
 /* torres de alta tensión de celosía (geometría fusionada) */
 const pylM=M(0xa9bccd,{metalness:.6,roughness:.35});
 const pylon=(x,z,H)=>{const y0=hH(x,z),b=.5,tp=.14,L=[[-1,-1],[1,-1],[1,1],[-1,1]],gs=[],w=y=>b+(tp-b)*y/H;
  for(let i=0;i<4;i++){const [a,c]=L[i],[a2,c2]=L[(i+1)%4];gs.push(beamG(V(a*b,0,c*b),V(a*tp,H,c*tp),.035));for(let y=0;y<H-.4;y+=.75){const y2=Math.min(H,y+.75);gs.push(beamG(V(a*w(y),y,c*w(y)),V(a2*w(y2),y2,c2*w(y2)),.018),beamG(V(a2*w(y),y,c2*w(y)),V(a*w(y2),y2,c*w(y2)),.018))}}
  [[H-.35,1.25],[H-1.15,1]].forEach(([y,l])=>{gs.push(beamG(V(0,y,-l),V(0,y,l),.04));gs.push(beamG(V(0,y-.35,-tp-.05),V(0,y,-l*.7),.02),beamG(V(0,y-.35,tp+.05),V(0,y,l*.7),.02));[-l,l].forEach(e=>gs.push(beamG(V(0,y,e),V(0,y-.3,e),.04)))});
  gs.push(beamG(V(-tp,H,-tp),V(0,H+.5,0),.02),beamG(V(tp,H,tp),V(0,H+.5,0),.02),beamG(V(-tp,H,tp),V(0,H+.5,0),.02),beamG(V(tp,H,-tp),V(0,H+.5,0),.02));
  const m=new T.Mesh(mg(gs),pylM);m.castShadow=true;m.position.set(x,y0,z);s.add(nr(m));const ay=y0+H-.65;return[V(x,ay,z-1.25),V(x,ay,z+1.25)]};
 /* subestación: trafos con radiadores, pórticos, aisladores, embarrado y caseta */
 const sub=key(new T.Group(),'sub');const SX=.6,SZ=-.6;sub.add(at(B(5,.14,3.6,0x2a3644,{roughness:.9}),0,.07,0));
 const insG=(()=>{const gs=[];for(let i=0;i<5;i++){const g=new T.CylinderGeometry(.09,.09,.04,10);g.translate(0,.06+i*.08,0);gs.push(g)}const c=new T.CylinderGeometry(.035,.035,.42,8);c.translate(0,.21,0);gs.push(c);return mg(gs)})();
 const insM=M(0xc9ecff,{metalness:.2,roughness:.3});const ins=(x,y,z,p)=>{const m=new T.Mesh(insG,insM);m.position.set(x,y,z);(p||sub).add(m);return m};
 [-.9,.9].forEach(x=>{const tf=new T.Group();tf.add(at(B(1,1,.9,0x60758b,{metalness:.55,roughness:.35}),0,.64,0));const fins=[];for(let f=-.42;f<=.43;f+=.085){fins.push(boxG(.025,.8,.32,f,.6,.63),boxG(.025,.8,.32,f,.6,-.63))}const fm=new T.Mesh(mg(fins),M(0x8fa3b5,{metalness:.6}));fm.castShadow=true;tf.add(fm);
  const ct=C(.14,.14,.7,0x8fa3b5,14,{flatShading:false});ct.rotation.z=PI/2;tf.add(at(ct,0,1.32,.3));[-.28,0,.28].forEach(z=>ins(0,1.14,z-.1,tf));tf.position.set(x,0,0);sub.add(tf)});
 const gant=(x)=>{[[-1.5],[1.5]].forEach(([z])=>sub.add(at(B(.14,2.8,.14,0x9fb3c6,{metalness:.6}),x,1.4,z)));sub.add(at(B(.14,.14,3.2,0x9fb3c6,{metalness:.6}),x,2.8,0));[-.9,.9].forEach(z=>{const m=ins(x,2.33,z);m.rotation.x=PI;m.position.y=2.78})};gant(-2.2);gant(2.2);
 const busM=new T.MeshStandardMaterial({color:0x7fe9ff,emissive:0x00e4d7,emissiveIntensity:1.2,metalness:.6,roughness:.2});const buses=[];
 [-.9,.9].forEach(z=>{const bb=new T.Mesh(new T.CylinderGeometry(.035,.035,4.2,10),busM);bb.rotation.z=PI/2;bb.position.set(0,1.75,z);sub.add(bb);buses.push(bb);[-1.9,-1.4,1.4,1.9].forEach(x=>{ins(x,1.3,z);sub.add(at(C(.11,.11,.45,0x6d8296,12),x,.38,z))})});
 const house=new T.Group();house.add(at(B(1.3,.75,.6,0xdfe7ef),0,.45,0));for(let i=0;i<3;i++)house.add(at(B(.22,.16,.02,0xfff1c1,{emissive:0xffe2a8,emissiveIntensity:1}),-.4+i*.4,.5,.31));house.position.set(-.3,0,1.45);sub.add(house);
 const fP=[];const fx0=-2.5,fx1=2.5,fz0=-1.8,fz1=1.8;[[fx0,fz0,fx1,fz0],[fx1,fz0,fx1,fz1],[fx1,fz1,fx0,fz1],[fx0,fz1,fx0,fz0]].forEach(([a,b,c,d])=>{fP.push(V(a,.55,b),V(c,.55,d),V(a,.3,b),V(c,.3,d));const n=Math.round(Math.hypot(c-a,d-b)/.5);for(let i=0;i<=n;i++){const x=a+(c-a)*i/n,z=b+(d-b)*i/n;fP.push(V(x,.14,z),V(x,.6,z))}});
 sub.add(nr(new T.LineSegments(new T.BufferGeometry().setFromPoints(fP),new T.LineBasicMaterial({color:0x6d8296}))));
 const arc=glow(0xbff8ff,1.6,0);sub.add(arc);
 sub.position.set(SX,0,SZ);s.add(sub);
 /* baterías: contenedores con climatización, nivel de carga y convertidores */
 const batt=key(new T.Group(),'batt');batt.add(at(B(4.6,.12,3.2,0x2a3644,{roughness:.9}),0,.06,0));const lv=[],leds=[];
 const ribs=[];for(let x=-.8;x<=.81;x+=.2){ribs.push(boxG(.03,.7,.02,x,.55,.41),boxG(.03,.7,.02,x,.55,-.41))}const ribG=mg(ribs);
 for(let i=0;i<6;i++){const c=new T.Group();c.add(at(B(1.8,.85,.8,0xe4ebf2,{metalness:.25,roughness:.45}),0,.55,0));const rb=new T.Mesh(ribG,M(0xb9c7d4));c.add(rb);c.add(at(B(.14,.55,.6,0x9fb3c6),.97,.45,0));c.add(at(C(.14,.14,.02,0x2a3b4e,14),1.045,.5,0).rotateZ(PI/2));
  c.add(at(B(1.3,.08,.02,0x0a141f),0,.86,.415));const fill=at(B(1.26,.06,.02,0x00e4d7,{emissive:0x00e4d7,emissiveIntensity:1.6}),0,.86,.42);c.add(fill);lv.push(fill);const ld=at(B(.05,.05,.02,0x37ff9b,{emissive:0x37ff9b,emissiveIntensity:2}),-.8,.7,.42);c.add(ld);leds.push(ld);
  c.position.set(-1.1+(i%2)*2.2,0,-1+Math.floor(i/2)*1.05);batt.add(c)}
 batt.add(at(B(.7,.8,.6,0x60758b,{metalness:.5}),1.95,.5,1.05));batt.add(at(B(.5,.5,.5,0xdfe7ef),1.95,.35,-.4));
 batt.position.set(-10.4,0,1.9);s.add(batt);
 /* barrio: edificios con fachada de ventanas (texturas), azoteas iluminadas, antenas */
 const mkC=()=>{const c=document.createElement('canvas');c.width=c.height=128;return c};
 const facC=mkC();{const g=facC.getContext('2d');g.fillStyle='#0f2236';g.fillRect(0,0,128,128);g.fillStyle='#1b3756';for(let i=0;i<8;i++)for(let j=0;j<8;j++)g.fillRect(i*16+3,j*16+4,10,8)}
 const winC=mkC(),wg=winC.getContext('2d'),cell=(i,j,on)=>{wg.fillStyle='#000';wg.fillRect(i*16+2,j*16+3,12,10);if(on){wg.fillStyle=rnd()<.25?'#bfe9ff':'#ffd98a';wg.fillRect(i*16+3,j*16+4,10,8)}};
 wg.fillStyle='#000';wg.fillRect(0,0,128,128);for(let i=0;i<8;i++)for(let j=0;j<8;j++)cell(i,j,rnd()<.6);
 const facT=new T.CanvasTexture(facC),winT=new T.CanvasTexture(winC);[facT,winT].forEach(t=>{t.wrapS=t.wrapT=T.RepeatWrapping});
 const facM=new T.MeshStandardMaterial({map:facT,emissiveMap:winT,emissive:0xffffff,emissiveIntensity:1,metalness:.35,roughness:.45});const roofM=M(0x162a40,{metalness:.3});
 const uvS=(g,w,d,h)=>{const uv=g.attributes.uv,ou=rnd(),ov=rnd();for(let i=0;i<uv.count;i++){const fw=i<8?d:i<16?1:w;uv.setXY(i,ou+uv.getX(i)*Math.max(1,Math.round(fw*2.4))/8,ov+uv.getY(i)*Math.max(1,Math.round(h*2.6))/8)}return g};
 const city=key(new T.Group(),'city');const caps=[],ants=[];
 const bld=(x,z,w,d,h,y0)=>{const g=uvS(new T.BoxGeometry(w,h,d),w,d,h);const m=new T.Mesh(g,[facM,facM,roofM,roofM,facM,facM]);m.castShadow=m.receiveShadow=true;m.position.set(x,(y0||0)+h/2,z);city.add(m);const cp=at(B(w+.04,.05,d+.04,0x123049,{emissive:0x00e4d7,emissiveIntensity:.12}),x,(y0||0)+h+.03,z);city.add(cp);caps.push(cp);return m};
 [6,7.4,8.8,11,12.4].forEach(x=>[-3.3,-1.9,-.5,1.9,3.4].forEach(z=>{if(x===6&&z===1.9)return;const c=Math.hypot(x-10,z+.8);let h=1.1+rnd()*1.6+Math.max(0,3.4-c)*.9;const w=1+rnd()*.15,d=1+rnd()*.15;
  if(x===11&&z===-1.9){h=5.8;bld(x,z,1.05,1.05,h);const sp=at(C(.02,.05,1.1,0xc9d6e3,6),x,h+.6,z);city.add(sp);const a=glow(0xff3b30,.8);a.position.set(x,h+1.2,z);city.add(a);ants.push(a);return}
  if(h>3&&rnd()<.5){bld(x,z,w,d,h*.6);bld(x,z,w*.7,d*.7,h*.4,h*.6)}else if(rnd()<.18){const g=uvS(new T.CylinderGeometry(.5,.5,h,20),1.6,1.6,h);const m=new T.Mesh(g,facM);m.castShadow=true;m.position.set(x,h/2,z);city.add(m);const cp=at(C(.52,.52,.05,0x123049,20,{emissive:0x00e4d7,emissiveIntensity:.12}),x,h+.03,z);city.add(cp);caps.push(cp)}else bld(x,z,w,d,h);
  if(h>2.6&&rnd()<.4){const a=glow(0xff3b30,.5);a.position.set(x+.3,h+.25,z+.3);city.add(a);ants.push(a);city.add(at(B(.03,.4,.03,0xc9d6e3),x+.3,h+.2,z+.3))}}));
 const kiosk=at(B(.8,.6,.8,0xdfe7ef),6,.3,1.9);city.add(kiosk);city.add(at(B(.82,.06,.82,0x00e4d7,{emissive:0x00e4d7,emissiveIntensity:.9}),6,.62,1.9));
 s.add(city);
 /* farolas y tráfico con faros */
 for(let x=-12.6;x<14;x+=2.6){if(Math.abs(x-4.9)<.8)continue;s.add(at(C(.025,.03,.9,0x6d8296,6),x,.45,5));const l=glow(0xffd98a,.75,.9);l.position.set(x,.92,5);s.add(l)}
 const traffic=[];for(let i=0;i<8;i++){const c=new T.Group(),col=[0x2476ff,0xe8eef4,0x00c2d1,0xffb86b,0xdfe7ef,0x1d4fd6,0xff5a5a,0xe8eef4][i];c.add(carModel(col,.56));const h=glow(0xffffff,.45,.9);h.position.set(.32,.17,0);c.add(h);const tl=glow(0xff3b30,.3,.8);tl.position.set(-.3,.17,0);c.add(tl);s.add(c);traffic.push(c)}
 /* líneas: celosías, conductores con catenaria y flujos de energía */
 const A=pylon(-4,-2.4,4.4),W=pylon(2.6,-4.6,4.6),W2=pylon(6.2,-6.6,4.6),Bp=pylon(3.8,3,4.2);
 const pole=(x,z)=>{s.add(at(B(.1,2.1,.1,0x9fb3c6),x,1.05,z-.35));s.add(at(B(.1,2.1,.1,0x9fb3c6),x,1.05,z+.35));s.add(at(B(.08,.08,.9,0x9fb3c6),x,2.05,z));return[V(x,1.95,z-.35),V(x,1.95,z+.35)]};
 const P0=pole(-4.6,-6.2);const gW=[V(SX-2.2,2.33,SZ-.9),V(SX-2.2,2.33,SZ+.9)],gE=[V(SX+2.2,2.33,SZ-.9),V(SX+2.2,2.33,SZ+.9)],K=[V(6,.9,1.6),V(6,.9,2.2)];
 const cabM=new T.MeshStandardMaterial({color:0x2a4a60,emissive:0x00e4d7,emissiveIntensity:.25,metalness:.6,roughness:.3});
 const cab=(a,b,sag)=>{const pts=[];for(let i=0;i<=20;i++){const f=i/20,p=a.clone().lerp(b,f);p.y-=Math.sin(f*PI)*sag;pts.push(p)}const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),24,.022,5),cabM);s.add(nr(m));return pts};
 const route=(nodes,sag)=>{let path=[];for(let i=0;i<nodes.length-1;i++){const p=cab(nodes[i][0],nodes[i+1][0],sag);cab(nodes[i][1],nodes[i+1][1],sag);path=path.concat(p)}return path};
 const trench=(pts)=>{for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],L=a.distanceTo(b),m=at(B(L,.02,.08,0x0a3a6a,{emissive:0x2476ff,emissiveIntensity:.5}),(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);m.rotation.y=-Math.atan2(b.z-a.z,b.x-a.x);m.castShadow=false;s.add(nr(m))}return pts};
 const wT=WH.map(([x,z])=>{const pts=[];for(let i=0;i<=10;i++){const f=i/10,px=x+(6.2-x)*f,pz=z+(-6.6-z)*f;pts.push(V(px,hH(px,pz)+.06,pz))}trench(pts);return pts});
 const bT=trench([V(-8.1,.07,1.9),V(-5.5,.07,1.9),V(-5.5,.07,.6),V(-2.1,.07,.6)]);
 const paths=[[route([P0,A,gW],.45),0xffd36b,.13],[route([W2,W,gE],.4),0x9fe7ff,.13],[route([gE,Bp,K],.35),0x00e4d7,.17],[bT,0x5aa0ff,.1],...wT.map(p=>[p,0x9fe7ff,.12])];
 const pulses=paths.flatMap(([p,c,v],pi)=>Array.from({length:pi<3?6:3},(_,j)=>{const g=new T.Group();g.add(new T.Mesh(new T.SphereGeometry(.07,8,6),new T.MeshBasicMaterial({color:c})));g.add(glow(c,.7,.9));s.add(nr(g));return{m:g,p,o:j/(pi<3?6:3),v}}));
 /* nodo de IA */
 const ai=new T.Group();const ico=new T.Mesh(new T.IcosahedronGeometry(.6,1),new T.MeshBasicMaterial({color:0x7fe9ff,wireframe:true,transparent:true,opacity:.8}));ai.add(ico);ai.add(new T.Mesh(new T.SphereGeometry(.24,16,12),new T.MeshBasicMaterial({color:0xbff8ff})));ai.add(glow(0x00e4d7,3.2,.7));
 const halo=new T.Mesh(new T.TorusGeometry(.9,.025,8,56),new T.MeshBasicMaterial({color:0x00e4d7,transparent:true,opacity:.7}));halo.rotation.x=PI/2;ai.add(halo);ai.position.set(-2.4,8.6,-1.6);ai.traverse(nr);s.add(ai);
 const anc=[V(-9.2,1,-6.3),V(5.2,6.4+hH(5.2,-9.1),-9.1),V(SX,2.9,SZ),V(11,6.4,-1.9),V(-10.4,1.3,1.9)],am=new T.LineDashedMaterial({color:0x00e4d7,dashSize:.25,gapSize:.18,transparent:true,opacity:.35});
 const fl=anc.map(a=>{const l=new T.Line(new T.BufferGeometry().setFromPoints([a,ai.position]),am);l.computeLineDistances();s.add(nr(l));const p=glow(0xbff8ff,.45);s.add(p);return p});
 /* vegetación */
 [[-13.3,-1.6],[-13.4,.2],[-13.2,3.4],[-7.8,-2.6],[-6.6,-2.9],[-2.6,3.6],[-1.4,4.2],[.4,3.8],[-12,6.9],[-9.6,7.1],[-6.4,6.8],[-3,7],[1.5,7.2],[7.4,7],[11.2,7.1],[13.2,6.9],[-10.8,9.6],[-4.4,9.7],[3.2,9.6],[9.4,9.7]].forEach(([x,z],j)=>tree(x,z,.9+(j%4)*.25));
 [[-1.6,-7.4],[3.4,-7.2],[7.6,-7.6],[11.8,-7],[12.6,-9.2],[-.4,-9.3],[3.2,-9.6]].forEach(([x,z],j)=>{const y=hH(x,z);s.add(at(C(.07,.09,.45,0x5a4030,6),x,y+.22,z));s.add(at(Co(.45,1.1+(j%3)*.25,0x1f7a4d,7),x,y+.45+.6,z))});
 let wt=0;const tmp=new T.Color();
 U=(t,dt)=>{dt=dt||.016;
  rotors.forEach((r,i)=>r.rotation.z=-t*(1.3+i*.12));nacs.forEach((n,i)=>{n.rotation.y=Math.sin(t*.1+i)*.22;if(i===1){n.position.x=Math.sin(t*41)*.012}});beac.forEach((b,i)=>b.material.opacity=((t+i*.4)%1.6)<.2?1:.08);
  if(warn){const p=(Math.sin(t*3)+1)/2;warn.scale.setScalar(1+p*.25);warn.children[0].material.opacity=.4+p*.5}
  const tilt=-.42+Math.sin(t*.08)*.16,sweep=(t*.3)%1.8-.4;
  mods.forEach(m=>{dm.position.set(m.x,.46,m.z);dm.rotation.set(tilt,0,0);dm.updateMatrix();modM.setMatrixAt(m.i,dm.matrix);if(m.dirty)tmp.setHex(0x9a8058);else{const d=Math.abs(m.col/2-sweep),k2=Math.max(0,1-d*4);tmp.setRGB(.6+k2*.4,.75+k2*.25,1)}modM.setColorAt(m.i,tmp)});
  modM.instanceMatrix.needsUpdate=true;if(modM.instanceColor)modM.instanceColor.needsUpdate=true;
  frame.children.forEach(b=>b.material.emissiveIntensity=.8+Math.sin(t*4)*.6);
  for(let i=0;i<NDp;i++){dP[i*3+1]+=Math.sin(t*2+i)*dt*.15;dP[i*3]+=Math.cos(t+i)*dt*.1}dG.attributes.position.needsUpdate=true;
  for(let i=0;i<NR;i++){const x=-14+((rO[i*2]+t*.025)%1)*28;rP[i*3]=x;rP[i*3+1]=.08;rP[i*3+2]=8.3+Math.sin(x*.35)*.5+rO[i*2+1]*.9}rG.attributes.position.needsUpdate=true;
  pulses.forEach(q=>q.m.position.copy(along(q.p,t*q.v+q.o)));busM.emissiveIntensity=1+Math.sin(t*4)*.5;
  arc.material.opacity=Math.max(0,arc.material.opacity-dt*3);if(Math.random()<.006){arc.material.opacity=1;arc.position.set((Math.random()-.5)*3.6,1.75,Math.random()<.5?-.9:.9)}
  const ch=.74+Math.sin(t*.3)*.1;lv.forEach((f,i)=>{const sc=Math.max(.05,ch-(i%3)*.06);f.scale.x=sc;f.position.x=-(1-sc)*.63});leds.forEach((l,i)=>l.material.emissiveIntensity=((t*1.5+i*.37)%1)<.5?2.2:.4);
  wt+=dt;if(wt>.15){wt=0;cell((Math.random()*8)|0,(Math.random()*8)|0,Math.random()<.6);winT.needsUpdate=true}
  ants.forEach((a,i)=>a.material.opacity=((t+i*.5)%2)<.25?1:.15);
  traffic.forEach((c,i)=>{if(i<6){const f=(t*.05+i/6)%1;if(i%2){c.position.set(-13.5+f*27,0,5.33);c.rotation.y=0}else{c.position.set(13.5-f*27,0,5.87);c.rotation.y=PI}}else{const f=(t*.07+(i-6)*.5)%1;if(i===6){c.position.set(4.72,0,5-f*9.2);c.rotation.y=PI/2}else{c.position.set(5.08,0,-4.2+f*9.2);c.rotation.y=-PI/2}}});
  ico.rotation.y=t*.5;ico.rotation.x=t*.3;halo.scale.setScalar(1+Math.sin(t*2)*.08);fl.forEach((p,i)=>p.position.copy(anc[i]).lerp(ai.position,(t*.4+i*.21)%1))}}

/* ---------- agroalimentario ---------- */
if(k==='agro'){
 s.fog=new T.Fog(0x030609,34,70);
 const sunL=new T.PointLight(0xffe0a8,.9,46);sunL.position.set(-10,12,-8);s.add(sunL);const cyl=new T.PointLight(0x00e4d7,.6,22);cyl.position.set(0,6,2);s.add(cyl);
 let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const nr=o=>{o.raycast=()=>{};return o};
 const gc=document.createElement('canvas');gc.width=gc.height=64;{const g=gc.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.22,'rgba(255,255,255,.6)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)}
 const gTex=new T.CanvasTexture(gc);
 const glow=(c,sz,op)=>{const sp=new T.Sprite(new T.SpriteMaterial({map:gTex,color:c,transparent:true,opacity:op===undefined?1:op,blending:T.AdditiveBlending,depthWrite:false}));sp.scale.set(sz,sz,1);return nr(sp)};
 const beamG=(a,b,r)=>{const d=b.clone().sub(a),L=d.length(),g=new T.CylinderGeometry(r,r,L,6);g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize())));const m=a.clone().add(b).multiplyScalar(.5);g.translate(m.x,m.y,m.z);return g};
 const label=(txt,c)=>{const cv=document.createElement('canvas');cv.width=512;cv.height=96;const g=cv.getContext('2d');g.fillStyle='rgba(3,10,18,.85)';g.strokeStyle=c;g.lineWidth=4;g.beginPath();g.moveTo(24,6);g.lineTo(488,6);g.quadraticCurveTo(506,6,506,24);g.lineTo(506,72);g.quadraticCurveTo(506,90,488,90);g.lineTo(24,90);g.quadraticCurveTo(6,90,6,72);g.lineTo(6,24);g.quadraticCurveTo(6,6,24,6);g.fill();g.stroke();g.fillStyle='#eaf6ff';g.font='600 38px Inter,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,256,50);const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false}));sp.scale.set(3.8,.71,1);return nr(sp)};
 /* terreno con lomas de olivar al fondo */
 const hH=(x,z)=>z<-7.8?Math.pow((-7.8-z)/2.2,1.2)*(1.3+Math.sin(x*.4)*.5+Math.sin(x*1.3+1)*.2):0;
 const tg=new T.PlaneGeometry(28,20,70,50);tg.rotateX(-PI/2);{const p=tg.attributes.position,cl=[],c1=new T.Color(0x0a160c),c2=new T.Color(0x1d3218),c=new T.Color();for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=hH(x,z);p.setY(i,h);c.copy(c1).lerp(c2,Math.min(1,h/1.6)*.8+rnd()*.15);cl.push(c.r,c.g,c.b)}tg.setAttribute('color',new T.Float32BufferAttribute(cl,3));tg.computeVertexNormals()}
 const ter=mesh(tg,0xffffff,{vertexColors:true,roughness:.95});ter.position.y=.02;ter.castShadow=false;s.add(nr(ter));
 road(0,4.4,28,1);for(let x=-13;x<14;x+=1.6)s.add(at(B(.7,.02,.06,0xdfe7ef),x,.05,4.4));
 const dirt=(x,z,w,d)=>{const r=B(w,.03,d,0x3d2c1c,{roughness:1});r.position.set(x,.035,z);r.castShadow=false;s.add(nr(r))};dirt(-7.4,-3.1,12,.8);dirt(6.6,.9,.7,6.2);dirt(-.9,-1.8,.6,10.6);
 const soil=(x,z,w,d)=>{const r=B(w,.08,d,0x3a2616,{roughness:1});r.position.set(x,.05,z);r.castShadow=false;return r};
 const frameW=(w,d,c)=>{const f=new T.Group();[[w,.05,.05,0,d/2],[w,.05,.05,0,-d/2],[.05,.05,d,w/2,0],[.05,.05,d,-w/2,0]].forEach(([a,b,e,x,z])=>f.add(at(B(a,b,e,c,{emissive:c,emissiveIntensity:1.4}),x,.14,z)));return f};
 const PX=[-11.3,-7.7,-4.1],dm=new T.Object3D(),tmp=new T.Color();
 /* parcelas norte: cereal que ondea con el viento */
 const fieldN=key(new T.Group(),'fieldN');const wheatG=new T.ConeGeometry(.04,.5,4);wheatG.translate(0,.25,0);const NW=3*23*25,wheat=new T.InstancedMesh(wheatG,M(0xffffff,{roughness:.7}),NW);wheat.castShadow=true;const wh=[];
 const WC=[0xe3bd52,0x86c24e,0xd4a843];PX.forEach((fx,pi)=>{fieldN.add(soil(fx,-5.65,3.3,3.7));for(let i=0;i<23;i++)for(let j=0;j<25;j++){const x=fx-1.54+i*.14+(rnd()-.5)*.05,z=-7.35+j*.14+(rnd()-.5)*.05;wh.push({x,z,s:.75+rnd()*.4,i:wh.length});tmp.setHex(WC[pi]).multiplyScalar(.8+rnd()*.35);wheat.setColorAt(wh.length-1,tmp)}});
 fieldN.add(wheat);s.add(fieldN);
 /* parcelas sur: hortícola en caballones con goteo; S2 con estrés hídrico */
 const fieldS=key(new T.Group(),'fieldS');const plantG=new T.IcosahedronGeometry(.14,0),NPl=3*8*12,pl=new T.InstancedMesh(plantG,M(0xffffff,{roughness:.6}),NPl);pl.castShadow=true;let n=0;const drips=[];
 PX.forEach((fx,pi)=>{fieldS.add(soil(fx,-.5,3.3,3.8));for(let r=0;r<8;r++){const x=fx-1.33+r*.38;const ridge=B(.24,.1,3.6,0x4a301b,{roughness:1});ridge.position.set(x,.12,-.5);ridge.castShadow=false;fieldS.add(ridge);
   if(pi!==1){const dl=at(B(.025,.025,3.5,0x2a9df4,{emissive:0x2a9df4,emissiveIntensity:.9}),x+.1,.19,-.5);dl.castShadow=false;fieldS.add(dl);drips.push(dl)}
   for(let j=0;j<12;j++){const z=-2.2+j*.31;dm.position.set(x,.27,z);const sc=pi===1?.6+rnd()*.25:.85+rnd()*.35;dm.scale.set(sc,sc*.8,sc);dm.rotation.set(0,rnd()*3,0);dm.updateMatrix();pl.setMatrixAt(n,dm.matrix);tmp.setHex(pi===1?0xb59a3c:0x3fbf6a).multiplyScalar(.8+rnd()*.35);pl.setColorAt(n++,tmp)}}});
 fieldS.add(pl);const s2f=frameW(3.4,3.9,0xff8a1c);s2f.position.set(PX[1],0,-.5);fieldS.add(s2f);s.add(fieldS);
 /* invernadero multitúnel: cristal, estructura, cultivo, luces de crecimiento y ventanas cenitales */
 const green=key(new T.Group(),'green');const GW=1.9,GL=3.9,GX=2.3,GZ=-.5;const glassM=M(0xbfefff,{transparent:true,opacity:.2,metalness:.3,roughness:.1,side:T.DoubleSide,depthWrite:false});
 const FP=[],vents=[],grow=[];
 for(let sp=0;sp<3;sp++){const cx=-GW+sp*GW;const ag=new T.CylinderGeometry(GW/2,GW/2,GL,18,1,true,0,PI);ag.rotateX(PI/2);ag.rotateZ(PI/2);const roof=new T.Mesh(ag,glassM);roof.position.set(cx,.95,0);green.add(roof);
  for(let z=-GL/2;z<=GL/2+.01;z+=GL/6)for(let a=0;a<12;a++){const a1=a/12*PI,a2=(a+1)/12*PI;FP.push(V(cx+Math.cos(a1)*GW/2,.95+Math.sin(a1)*GW/2,z),V(cx+Math.cos(a2)*GW/2,.95+Math.sin(a2)*GW/2,z))}
  [0,.25,.5,.75,1].forEach(f=>{const a=f*PI;FP.push(V(cx+Math.cos(a)*GW/2,.95+Math.sin(a)*GW/2,-GL/2),V(cx+Math.cos(a)*GW/2,.95+Math.sin(a)*GW/2,GL/2))});
  [-.45,.45].forEach(o=>{const bed=B(.5,.18,GL-.4,0x4a301b);bed.position.set(cx+o,.1,0);green.add(bed);for(let z=-GL/2+.35;z<GL/2-.2;z+=.28){const p=S(.13,0x2fbf71);p.scale.y=1.6;p.position.set(cx+o,.36,z);green.add(p)}
   const st=at(B(.05,.03,GL-.5,0xff6ad5,{emissive:0xff4fd8,emissiveIntensity:1.6}),cx+o,1.5,0);green.add(st);grow.push(st);for(let z=-1.4;z<=1.41;z+=1.4){const gl=glow(0xff4fd8,.9,.5);gl.position.set(cx+o,1.45,z);green.add(gl);grow.push(gl)}});
  const v=new T.Group();v.position.set(cx,.95+GW/2,0);const vp=at(B(.7,.03,GL*.8,0xbfefff,{transparent:true,opacity:.45,metalness:.4}),.35,0,0);v.add(vp);green.add(v);vents.push(v)}
 [-GW*1.5,GW*1.5].forEach(x=>{const w=new T.Mesh(new T.PlaneGeometry(GL,.95),glassM);w.rotation.y=PI/2;w.position.set(x,.48,0);green.add(w)});[-GL/2,GL/2].forEach(z=>{const w=new T.Mesh(new T.PlaneGeometry(GW*3,.95),glassM);w.position.set(0,.48,z);green.add(w)});
 [-GW*1.5,-GW*.5,GW*.5,GW*1.5].forEach(x=>{for(let z=-GL/2;z<=GL/2+.01;z+=GL/6)FP.push(V(x,0,z),V(x,.95,z));FP.push(V(x,.95,-GL/2),V(x,.95,GL/2))});
 green.add(nr(new T.LineSegments(new T.BufferGeometry().setFromPoints(FP),new T.LineBasicMaterial({color:0xe6f6ff,transparent:true,opacity:.75}))));
 green.position.set(GX,0,GZ);s.add(green);
 /* silos con chapa ondulada, elevador de cangilones, nave y camión cargando un lote trazado */
 const cc=document.createElement('canvas');cc.width=128;cc.height=32;{const g=cc.getContext('2d');const gr=g.createLinearGradient(0,0,8,0);gr.addColorStop(0,'#9fb0c0');gr.addColorStop(.5,'#eef3f8');gr.addColorStop(1,'#9fb0c0');g.fillStyle=gr;for(let x=0;x<128;x+=8){g.save();g.translate(x,0);g.fillRect(0,0,8,32);g.restore()}g.fillStyle='rgba(20,40,60,.35)';g.fillRect(0,0,128,2)}
 const corr=new T.CanvasTexture(cc);corr.wrapS=corr.wrapT=T.RepeatWrapping;corr.repeat.set(4,3);
 const silo=key(new T.Group(),'silo');const siloM=new T.MeshStandardMaterial({map:corr,metalness:.55,roughness:.3});const SP=[[-1.9,0],[0,0],[1.9,0]];const fills=[];
 SP.forEach(([x,z],i)=>{const h=3.1+(i===1?.5:0),c=new T.Mesh(new T.CylinderGeometry(.85,.85,h,28),siloM);c.castShadow=c.receiveShadow=true;c.position.set(x,h/2+.12,z);silo.add(c);silo.add(at(Co(.92,.75,0xdfe7ef,28,{flatShading:false,metalness:.5,roughness:.3}),x,h+.5,z));silo.add(at(C(.12,.12,.2,0xdfe7ef,10),x,h+.95,z));silo.add(at(C(.95,.95,.12,0x6d8296,28),x,.06,z));
  const LP=[];for(let y=.2;y<h;y+=.18)LP.push(V(x+.12,y,z+.88),V(x-.12,y,z+.88));LP.push(V(x+.12,.15,z+.88),V(x+.12,h,z+.88),V(x-.12,.15,z+.88),V(x-.12,h,z+.88));silo.add(nr(new T.LineSegments(new T.BufferGeometry().setFromPoints(LP),new T.LineBasicMaterial({color:0x2a3b4e}))));
  const bar=at(B(.06,h*.8,.04,0x0a141f),x+.5,h*.5+.12,z+.72);bar.rotation.y=.55;silo.add(bar);const fl=at(B(.06,h*.8,.05,0x00e4d7,{emissive:0x00e4d7,emissiveIntensity:1.4}),x+.5,h*.5+.12,z+.73);fl.rotation.y=.55;silo.add(fl);fills.push([fl,h*.8,h*.1+.12])});
 const legM=M(0xb9c7d4,{metalness:.6});silo.add(at(B(.45,5.6,.45,0x8fa3b5,{metalness:.6}),3.4,2.8,1.1));silo.add(at(B(.8,.5,.8,0x6d8296,{metalness:.5}),3.4,5.7,1.1));
 SP.forEach(([x,z],i)=>{const g=new T.Mesh(beamG(V(3.3,5.5,1.1),V(x,(i===1?3.6:3.1)+.9,z),.06),legM);g.castShadow=true;silo.add(g)});
 const spout=new T.Mesh(beamG(V(3.4,4.8,1.3),V(2.6,2.2,2.6),.07),legM);silo.add(spout);
 const bp=new T.Shape();bp.moveTo(-1.4,0);bp.lineTo(1.4,0);bp.lineTo(1.4,1.2);bp.lineTo(0,1.9);bp.lineTo(-1.4,1.2);bp.lineTo(-1.4,0);const barnG=new T.ExtrudeGeometry(bp,{depth:2,bevelEnabled:false});barnG.translate(0,0,-1);
 const barn=mesh(barnG,0x24405e,{metalness:.3});barn.position.set(-1.6,.12,2.6);silo.add(barn);[[0,.7,1.01],[-.8,.6,1.01],[.8,.6,1.01]].forEach(([x,y,z],i)=>silo.add(at(B(i?.35:.9,i?.3:1.1,.02,i?0xfff1c1:0x0d1b2a,i?{emissive:0xffe2a8,emissiveIntensity:1}:{}),x-1.6,y+.12,z+2.6)));
 const roofL=(sx)=>{const r=at(B(1.65,.06,2.15,0x8fa3b5,{metalness:.5}),-1.6+sx*.7,1.72,2.6);r.rotation.z=-sx*.46;silo.add(r)};roofL(-1);roofL(1);
 const truck=new T.Group();truck.add(at(B(.8,.75,1,0x2476ff,{metalness:.5,roughness:.3}),0,.6,-1.05));truck.add(at(B(.82,.35,.98,0x0a1a2c,{metalness:.8}),0,.85,-1.02));truck.add(at(B(.95,.55,2,0xdfe7ef,{metalness:.4}),0,.6,.5));truck.add(at(B(.85,.08,1.9,0xd9b44a),0,.85,.5));
 [[-.45,-1.1],[.45,-1.1],[-.45,.2],[.45,.2],[-.45,.9],[.45,.9]].forEach(([x,z])=>{const w=C(.2,.2,.14,0x16181c,12);w.rotation.z=PI/2;truck.add(at(w,x,.2,z))});truck.position.set(2.6,0,2.5);silo.add(truck);
 const lab=label('Lote 2026-311 · certificado','#37ff9b');lab.position.set(2.6,3.1,2.5);silo.add(lab);
 silo.position.set(9.8,0,-5.4);s.add(silo);
 const NG=50,gG=new T.BufferGeometry(),gP=new Float32Array(NG*3),gO=[];for(let i=0;i<NG;i++)gO.push(rnd());gG.setAttribute('position',new T.BufferAttribute(gP,3));s.add(nr(new T.Points(gG,new T.PointsMaterial({color:0xf0c860,size:.07,transparent:true,opacity:.9}))));
 /* riego: balsa con ondas, caseta de bombeo y pívot con aspersión */
 const pivot=key(new T.Group(),'pivot');const PCX=-9.4,PCZ=7.2,PR=2.3;
 const circ=new T.Mesh(new T.CircleGeometry(PR,40),M(0x1b4a24,{roughness:.9}));circ.rotation.x=-PI/2;circ.position.set(PCX,.05,PCZ);circ.receiveShadow=true;pivot.add(circ);
 for(let r=.5;r<PR;r+=.36){const ring=new T.Mesh(new T.RingGeometry(r,r+.12,48),M(0x2e8a3e,{roughness:.8}));ring.rotation.x=-PI/2;ring.position.set(PCX,.07,PCZ);pivot.add(ring)}
 const arm=new T.Group();arm.position.set(PCX,0,PCZ);pivot.add(arm);arm.add(at(C(.14,.2,1.3,0xcfd8e3,10),0,.65,0));const AP=[];
 for(let i=0;i<4;i++){const x=.6+i*.55;arm.add(at(B(.05,.9,.05,0xcfd8e3),x,.45,0));const wl=C(.12,.12,.08,0x16181c,10);wl.rotation.x=PI/2;arm.add(at(wl,x,.12,0))}
 arm.add(new T.Mesh(beamG(V(0,1.2,0),V(PR,.95,0),.035),M(0xcfd8e3,{metalness:.6})));for(let i=0;i<8;i++){const x=.25+i*.27;arm.add(new T.Mesh(beamG(V(x,1.18-x*.1,0),V(x+.27,.95,0),.012),M(0xcfd8e3)))}
 const NS=160,sG=new T.BufferGeometry(),sPos=new Float32Array(NS*3),sO=[];for(let i=0;i<NS;i++)sO.push(rnd(),rnd(),rnd()-.5);sG.setAttribute('position',new T.BufferAttribute(sPos,3));arm.add(nr(new T.Points(sG,new T.PointsMaterial({color:0x9fe7ff,size:.06,transparent:true,opacity:.85,depthWrite:false}))));
 const PDX=-4,PDZ=7.3;const pond=new T.Mesh(new T.CylinderGeometry(1,1.25,.25,40),M(0x12161b,{roughness:.8}));pond.scale.set(2,1,1.3);pond.position.set(PDX,.04,PDZ);pivot.add(pond);
 const water=new T.Mesh(new T.CircleGeometry(1,40),new T.MeshStandardMaterial({color:0x0b5f8f,metalness:.7,roughness:.12,emissive:0x0a4870,emissiveIntensity:.6}));water.rotation.x=-PI/2;water.scale.set(1.95,1.25,1);water.position.set(PDX,.2,PDZ);pivot.add(water);
 const ripples=[0,1,2].map(i=>{const r=new T.Mesh(new T.RingGeometry(.3,.34,40),new T.MeshBasicMaterial({color:0xbff8ff,transparent:true,opacity:.5,depthWrite:false}));r.rotation.x=-PI/2;r.position.set(PDX+.4,.22,PDZ);pivot.add(nr(r));return r});
 const ph=new T.Group();ph.add(at(B(.9,.7,.8,0xdfe7ef),0,.35,0));ph.add(at(B(1,.08,.9,0x24405e),0,.74,0));ph.add(at(B(.25,.2,.02,0xfff1c1,{emissive:0xffe2a8,emissiveIntensity:1}),.15,.45,.41));ph.add(at(C(.08,.08,.7,0x2a9df4,10,{metalness:.5}),-.7,.18,0).rotateZ(PI/2));ph.position.set(-1,0,6.5);pivot.add(ph);
 s.add(pivot);
 const trench=pts=>{for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],L=a.distanceTo(b),m=at(B(L,.02,.07,0x0a3a6a,{emissive:0x2a9df4,emissiveIntensity:.6}),(a.x+b.x)/2,.075,(a.z+b.z)/2);m.rotation.y=-Math.atan2(b.z-a.z,b.x-a.x);m.castShadow=false;s.add(nr(m))}return pts};
 const pipes=[trench([V(-1.4,.08,6.5),V(-1.4,.08,5.4),V(-9.4,.08,5.4),V(PCX,.08,PCZ-.2)]),trench([V(-1.4,.08,5.4),V(-1.4,.08,2.6),V(-6,.08,2.6),V(-6,.08,1.4)]),trench([V(-1.4,.08,6.5),V(-2.4,.08,6.9)])];
 const pulses=pipes.flatMap((p,pi)=>Array.from({length:4},(_,j)=>{const g=glow(0x7fd3ff,.55,.95);s.add(g);return{m:g,p,o:j/4}}));
 /* estación meteorológica, casa de campo, almendros y tractor */
 const met=new T.Group();met.add(at(C(.03,.04,2.2,0xcfd8e3,8),0,1.1,0));const cups=new T.Group();cups.position.y=2.25;for(let i=0;i<3;i++){const a=i*2.094;cups.add(nr(new T.Mesh(beamG(V(0,0,0),V(Math.cos(a)*.3,0,Math.sin(a)*.3),.012),M(0xcfd8e3))));cups.add(at(S(.06,0xdfe7ef),Math.cos(a)*.3,0,Math.sin(a)*.3))}met.add(cups);
 const vane=at(B(.4,.03,.03,0xcfd8e3),.1,1.95,0);met.add(vane);met.add(at(B(.4,.02,.3,0x1d4fd6,{metalness:.6,emissive:0x0a2a6a,emissiveIntensity:.5}),0,1.3,.15).rotateX(-.6));met.add(at(B(.22,.3,.14,0xdfe7ef),0,.8,0));const mled=glow(0x37ff9b,.35);mled.position.set(0,.95,.08);met.add(mled);met.position.set(7.6,0,2.6);s.add(met);
 const house=new T.Group();house.add(at(B(2,1.1,1.4,0xe4ebf2),0,.55,0));const hp=new T.Shape();hp.moveTo(-1.15,0);hp.lineTo(1.15,0);hp.lineTo(0,.7);hp.lineTo(-1.15,0);const hr=mesh(new T.ExtrudeGeometry(hp,{depth:1.6,bevelEnabled:false}),0x8a3b2c);hr.position.set(0,1.1,-.8);house.add(hr);[-.6,0,.6].forEach((x,i)=>house.add(at(B(i===1?.34:.3,i===1?.6:.3,.02,i===1?0x2a1d14:0xfff1c1,i===1?{}:{emissive:0xffd98a,emissiveIntensity:1.1}),x,i===1?.3:.65,.71)));house.position.set(10.6,0,1.6);s.add(house);
 for(let i=0;i<5;i++)for(let j=0;j<4;j++){const x=6.6+i*1.45,z=5.7+j*1.05;s.add(at(C(.05,.07,.45,0x5a4030,6),x,.25,z));const cr=S(.42,j%2?0x5fa84a:0x6fb85a);cr.scale.y=.8;cr.position.set(x,.72,z);s.add(cr)}
 const tr=tractor();const hl=glow(0xffffff,.5,.9);hl.position.set(1.02,.88,0);tr.add(hl);const bea=glow(0xffb020,.45,.9);bea.position.set(-.2,1.72,0);tr.add(bea);tr.scale.setScalar(.75);s.add(tr);
 /* dron multiespectral escaneando la parcela S2 */
 const dr=new T.Group();dr.add(at(B(.42,.12,.42,0xf2f6fb,{metalness:.4}),0,0,0));dr.add(at(S(.09,0x0a1a2c,{metalness:.8}),0,-.1,.12));const props=[];[[.32,.32],[.32,-.32],[-.32,.32],[-.32,-.32]].forEach(([x,z])=>{dr.add(nr(new T.Mesh(beamG(V(0,0,0),V(x,0,z),.025),M(0x8fa3b5))));const p=at(B(.42,.015,.05,0x223040),x,.07,z);dr.add(p);props.push(p);const l=glow(x>0?0x37ff9b:0xff3b30,.25);l.position.set(x,-.04,z);dr.add(l)});
 const beam=new T.Mesh(new T.ConeGeometry(1.2,3,32,1,true),new T.MeshBasicMaterial({color:0x00e4d7,transparent:true,opacity:.1,side:T.DoubleSide,depthWrite:false}));beam.position.y=-1.55;dr.add(nr(beam));s.add(dr);
 const scan=new T.Mesh(new T.PlaneGeometry(3.3,.08),new T.MeshBasicMaterial({color:0x00e4d7,transparent:true,opacity:.8,depthWrite:false,side:T.DoubleSide}));scan.rotation.x=-PI/2;s.add(nr(scan));
 /* olivar en las lomas y chopos junto al camino */
 for(let x=-13;x<13.5;x+=1.35)for(const z of [-8.5,-9.5]){const xx=x+(z<-9?.6:0),y=hH(xx,z);s.add(at(C(.05,.08,.35,0x5a4030,6),xx,y+.18,z));const c=S(.33,0x6f8f5a);c.scale.set(1.1,.75,1.1);c.position.set(xx,y+.55,z);s.add(c)}
 [[-13.2,2.6],[-13.2,-1.4],[-13.2,-5.6],[5.6,3.4],[5.6,-2],[13.3,3.6],[13.3,-1]].forEach(([x,z],j)=>tree(x,z,1.3+(j%3)*.3));
 /* nodo de IA */
 const ai=new T.Group();const ico=new T.Mesh(new T.IcosahedronGeometry(.6,1),new T.MeshBasicMaterial({color:0x7fe9ff,wireframe:true,transparent:true,opacity:.8}));ai.add(ico);ai.add(new T.Mesh(new T.SphereGeometry(.24,16,12),new T.MeshBasicMaterial({color:0xbff8ff})));ai.add(glow(0x00e4d7,3.2,.7));
 const halo=new T.Mesh(new T.TorusGeometry(.9,.025,8,56),new T.MeshBasicMaterial({color:0x00e4d7,transparent:true,opacity:.7}));halo.rotation.x=PI/2;ai.add(halo);ai.position.set(-1.5,8.6,-2.5);ai.traverse(nr);s.add(ai);
 const anc=[V(-7.7,.9,-5.6),V(-7.7,.7,-.5),V(GX,2,GZ),V(9.8,4.2,-5.4),V(PDX,.4,PDZ)],am=new T.LineDashedMaterial({color:0x00e4d7,dashSize:.25,gapSize:.18,transparent:true,opacity:.35});
 const fl=anc.map(a=>{const l=new T.Line(new T.BufferGeometry().setFromPoints([a,ai.position]),am);l.computeLineDistances();s.add(nr(l));const p=glow(0xbff8ff,.45);s.add(p);return p});
 let fc=0;
 U=(t,dt)=>{dt=dt||.016;fc++;
  if(fc%2===1){wh.forEach(w=>{const sw=Math.sin(t*1.6+w.x*.7+w.z*.35)*.16;dm.position.set(w.x,.09,w.z);dm.rotation.set(sw*.4,0,sw);dm.scale.set(1,w.s,1);dm.updateMatrix();wheat.setMatrixAt(w.i,dm.matrix)});wheat.instanceMatrix.needsUpdate=true}
  s2f.children.forEach(b=>b.material.emissiveIntensity=.8+Math.sin(t*4)*.6);drips.forEach((d,i)=>d.material.emissiveIntensity=.5+Math.max(0,Math.sin(t*3-i*.6))*1.2);
  vents.forEach((v,i)=>v.rotation.z=.15+(Math.sin(t*.4+i*.5)+1)*.25);grow.forEach(g=>{if(g.isSprite)g.material.opacity=.35+Math.sin(t*2)*.12});
  fills.forEach(([f,h,y0],i)=>{const lv=[.74,.62,.85][i]+Math.sin(t*.25+i)*.03;f.scale.y=lv;f.position.y=y0+h*lv/2});
  for(let i=0;i<NG;i++){const f=(gO[i]+t*.9)%1;gP[i*3]=12.4+(gO[i]-.5)*.14;gP[i*3+1]=2.15-f*1.25;gP[i*3+2]=-2.8+((gO[i]*7)%1-.5)*.14}gG.attributes.position.needsUpdate=true;
  arm.rotation.y=-t*.18;for(let i=0;i<NS;i++){const f=(sO[i*3+1]+t*1.2)%1,x=.2+sO[i*3]*(PR-.2);sPos[i*3]=x+sO[i*3+2]*.1;sPos[i*3+1]=.92-f*.85;sPos[i*3+2]=sO[i*3+2]*.25*f}sG.attributes.position.needsUpdate=true;
  ripples.forEach((r,i)=>{const f=(t*.3+i/3)%1;r.scale.setScalar(.6+f*3.2);r.material.opacity=.5*(1-f)});water.material.emissiveIntensity=.5+Math.sin(t*1.5)*.15;
  pulses.forEach(q=>q.m.position.copy(along(q.p,t*.12+q.o)));
  cups.rotation.y=t*4;vane.rotation.y=Math.sin(t*.3)*.5;mled.material.opacity=(t%1.4)<.15?1:.3;
  const f=(t*.045)%1,go=f<.5,x=go?-12.8+f*2*11:-1.8-(f-.5)*2*11;tr.position.set(x,0,-3.1);tr.rotation.y=go?0:PI;bea.material.opacity=(t%.8)<.4?1:.2;
  const a=t*.35;dr.position.set(PX[1]+Math.sin(a)*1.2,3.3+Math.sin(t*1.3)*.15,-.5+Math.cos(a)*1.1);dr.rotation.y=-a;props.forEach(p=>p.rotation.y=t*30);
  const sz=-2.3+((t*.35)%1)*3.6;scan.position.set(PX[1],.4,sz);scan.material.opacity=.4+Math.sin(t*6)*.25;
  ico.rotation.y=t*.5;ico.rotation.x=t*.3;halo.scale.setScalar(1+Math.sin(t*2)*.08);fl.forEach((p,i)=>p.position.copy(anc[i]).lerp(ai.position,(t*.4+i*.21)%1))}}

/* ---------- sanitario ---------- */
if(k==='sani'){
 s.fog=new T.Fog(0x030609,34,70);
 const cyl=new T.PointLight(0x00e4d7,.7,24);cyl.position.set(0,7,2);s.add(cyl);const wl=new T.PointLight(0xffe2b0,.7,30);wl.position.set(-8,9,4);s.add(wl);
 let sd=5;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const nr=o=>{o.raycast=()=>{};return o};
 const gc=document.createElement('canvas');gc.width=gc.height=64;{const g=gc.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.22,'rgba(255,255,255,.6)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)}
 const gTex=new T.CanvasTexture(gc);
 const glow=(c,sz,op)=>{const sp=new T.Sprite(new T.SpriteMaterial({map:gTex,color:c,transparent:true,opacity:op===undefined?1:op,blending:T.AdditiveBlending,depthWrite:false}));sp.scale.set(sz,sz,1);return nr(sp)};
 const label=(txt,c,bg)=>{const cv=document.createElement('canvas');cv.width=512;cv.height=96;const g=cv.getContext('2d');g.fillStyle=bg||'rgba(3,10,18,.85)';g.strokeStyle=c;g.lineWidth=4;g.beginPath();g.moveTo(24,6);g.lineTo(488,6);g.quadraticCurveTo(506,6,506,24);g.lineTo(506,72);g.quadraticCurveTo(506,90,488,90);g.lineTo(24,90);g.quadraticCurveTo(6,90,6,72);g.lineTo(6,24);g.quadraticCurveTo(6,6,24,6);g.fill();g.stroke();g.fillStyle='#ffffff';g.font='700 40px Inter,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,256,50);const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false}));sp.scale.set(3.2,.6,1);return nr(sp)};
 const beamG=(a,b,r)=>{const d=b.clone().sub(a),L=d.length(),g=new T.CylinderGeometry(r,r,L,6);g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize())));const m=a.clone().add(b).multiplyScalar(.5);g.translate(m.x,m.y,m.z);return g};
 /* campus: pavimento, jardines, setos, caminos */
 const pave=B(27,.05,15.4,0x141e2a,{roughness:.9});pave.position.set(0,.03,-2.6);pave.castShadow=false;s.add(nr(pave));
 const lawn=(x,z,w,d)=>{const l=B(w,.07,d,0x103a26,{roughness:1});l.position.set(x,.05,z);l.castShadow=false;s.add(nr(l));const hp=[];for(let i=0;i<2;i++){const h=B(i?.18:w,.22,i?d:.18,0x1d6b3f,{roughness:1});h.position.set(x+(i?-w/2+.09:0),.15,z+(i?0:d/2-.09));s.add(nr(h))}};
 lawn(-10.5,-3,4.5,6.5);lawn(-10.5,3.2,4.5,2.8);lawn(1.6,2.8,3.6,2.2);lawn(11.4,-3.4,3.6,6);
 road(0,5.4,28,1.4);for(let x=-13;x<14;x+=1.6)s.add(at(B(.7,.02,.06,0xdfe7ef),x,.05,5.4));const drv=B(1.6,.05,2.4,0x1a2836);drv.position.set(-3.2,.04,3.6);drv.castShadow=false;s.add(nr(drv));
 const grass2=B(28,.05,3.8,0x0d2a1d,{roughness:1});grass2.position.set(0,.03,8.1);grass2.castShadow=false;s.add(nr(grass2));
 /* fachadas con textura de ventanas (habitaciones iluminadas) */
 const mkC=()=>{const c=document.createElement('canvas');c.width=c.height=128;return c};
 const facC=mkC();{const g=facC.getContext('2d');g.fillStyle='#bccad6';g.fillRect(0,0,128,128);for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle='#1d3a58';g.fillRect(i*16+2,j*16+4,12,8);g.fillStyle='#b9c7d4';g.fillRect(i*16,j*16+13,16,2)}}
 const winC=mkC(),wg=winC.getContext('2d'),cell=(i,j,on)=>{wg.fillStyle='#000';wg.fillRect(i*16+2,j*16+4,12,8);if(on){wg.fillStyle=rnd()<.3?'#bff4ff':'#ffe6b0';wg.fillRect(i*16+2,j*16+4,12,8)}};
 wg.fillStyle='#000';wg.fillRect(0,0,128,128);for(let i=0;i<8;i++)for(let j=0;j<8;j++)cell(i,j,rnd()<.55);
 const facT=new T.CanvasTexture(facC),winT=new T.CanvasTexture(winC);[facT,winT].forEach(t=>{t.wrapS=t.wrapT=T.RepeatWrapping});
 const uvS=(g,w,d,h)=>{const uv=g.attributes.uv,ou=rnd(),ov=rnd();for(let i=0;i<uv.count;i++){const fw=i<8?d:i<16?1:w;uv.setXY(i,ou+uv.getX(i)*Math.max(1,Math.round(fw*2.2))/8,ov+uv.getY(i)*Math.max(1,Math.round(h*2.2))/8)}return g};
 const bl=(grp,x,y,z,w,h,d)=>{const m=new T.Mesh(uvS(new T.BoxGeometry(w,h,d),w,d,h),new T.MeshStandardMaterial({map:facT,emissiveMap:winT,emissive:0xffffff,emissiveIntensity:1,metalness:.2,roughness:.45}));m.castShadow=m.receiveShadow=true;m.position.set(x,y+h/2,z);grp.add(m);grp.add(at(B(w+.1,.1,d+.1,0x8496a8),x,y+h+.05,z));return m};
 /* hospitalización: podio + torre, camas libres en verde, cruz y helipuerto con balizas */
 const tower=key(new T.Group(),'tower');bl(tower,0,0,0,5.2,1.5,4.2);bl(tower,0,1.6,-.2,4,5.8,3);
 for(let i=0;i<4;i++)tower.add(at(B(4.1,.05,.18,0xe9eff4),0,2.2+i*1.4,1.38));
 const free=[];for(let i=0;i<6;i++){const fw=at(B(.32,.2,.02,0x37ff9b,{emissive:0x37ff9b,emissiveIntensity:1.6}),-1.6+((i*1.7)%3.2),2.6+(i%4)*1.25,1.31);tower.add(fw);free.push(fw)}
 const cross=new T.Group();cross.add(at(B(.9,.9,.06,0xffffff),0,0,0));cross.add(at(B(.62,.2,.08,0xe63946,{emissive:0xe63946,emissiveIntensity:1}),0,0,.02));cross.add(at(B(.2,.62,.08,0xe63946,{emissive:0xe63946,emissiveIntensity:1}),0,0,.02));cross.position.set(1.4,6.7,1.33);tower.add(cross);const cg=glow(0xe63946,2.2,.45);cg.position.set(1.4,6.7,1.5);tower.add(cg);
 const PADY=7.6;tower.add(at(C(1.15,1.15,.12,0x24303d,32),0,PADY-.05,-.2));[[-.3,0,.08,.8],[.3,0,.08,.8],[0,0,.55,.08]].forEach(([x,z,w,d])=>tower.add(at(B(w,.03,d,0xffffff,{emissive:0xffffff,emissiveIntensity:.3}),x,PADY+.03,z-.2)));
 const padL=[];for(let i=0;i<12;i++){const a=i/12*PI*2,l=glow(0x7fe9ff,.35);l.position.set(Math.cos(a)*1.08,PADY+.06,-.2+Math.sin(a)*1.08);tower.add(l);padL.push(l)}
 tower.position.set(2,0,-4.4);s.add(tower);
 /* helicóptero sanitario que aterriza y despega */
 const heli=new T.Group();const hb=S(.42,0xf3f6fa,{flatShading:false,metalness:.3,roughness:.3});hb.scale.set(1.5,.85,.85);heli.add(hb);heli.add(at(B(.9,.06,.86,0xe63946),0,-.05,0));const hwin=S(.36,0x0a1a2c,{metalness:.9,roughness:.1});hwin.scale.set(.9,.7,.85);heli.add(at(hwin,.32,.08,0));
 heli.add(at(B(1.4,.12,.1,0xf3f6fa),-1.1,.12,0));heli.add(at(B(.2,.4,.04,0xe63946),-1.75,.3,0));const trot=at(B(.04,.36,.04,0x223040),-1.75,.3,.06);heli.add(trot);
 [-.32,.32].forEach(z=>{heli.add(at(B(1.1,.04,.04,0x8fa3b5),0,-.45,z));heli.add(at(B(.04,.25,.04,0x8fa3b5),.25,-.32,z));heli.add(at(B(.04,.25,.04,0x8fa3b5),-.25,-.32,z))});
 const mrot=new T.Group();mrot.position.y=.45;mrot.add(at(C(.05,.05,.15,0x223040,8),0,-.05,0));mrot.add(at(B(2.6,.02,.1,0x223040),0,0,0));mrot.add(at(B(.1,.02,2.6,0x223040),0,0,0));heli.add(mrot);const hbl=glow(0xff3b30,.4);hbl.position.set(-.1,-.35,0);heli.add(hbl);heli.traverse(nr);s.add(heli);
 const PAD=V(2,PADY+.5,-4.6);
 /* consultas externas: lamas verticales, vestíbulo de cristal y pasarela */
 const cons=key(new T.Group(),'cons');bl(cons,0,0,0,5,2.7,2.8);for(let x=-2.3;x<=2.31;x+=.32)cons.add(at(B(.05,2.5,.22,0xf2f6fa),x,1.4,1.5));
 cons.add(at(B(1.8,1,.9,0x9fe7ff,{transparent:true,opacity:.35,metalness:.6,emissive:0x0a4a6a,emissiveIntensity:.6}),0,.5,1.8));cons.add(at(B(2,.08,1.1,0xf2f6fa),0,1.04,1.8));
 const qs=label('Turno A-112 · Consulta 4','#00e4d7');qs.scale.set(3.4,.64,1);qs.position.set(0,3.6,1.2);cons.add(qs);
 cons.position.set(-4.6,0,-4.6);s.add(cons);
 const bridge=at(B(1.6,.6,.9,0xbfefff,{transparent:true,opacity:.4,metalness:.6,emissive:0x0a4a6a,emissiveIntensity:.5}),-1.3,2.1,-4.4);s.add(bridge);
 /* quirófanos: bandas de cristal, 8 indicadores (7 en uso) y climatización en cubierta */
 const orb=key(new T.Group(),'or');orb.add(at(B(3.4,2.4,3,0xb9c7d4,{roughness:.45}),0,1.2,0));orb.add(at(B(3.5,.1,3.1,0x8496a8),0,2.45,0));
 [.75,1.65].forEach(y=>{orb.add(at(B(3.42,.34,.02,0x7fe9c8,{emissive:0x5fe0b8,emissiveIntensity:.9}),0,y,1.51));orb.add(at(B(.02,.34,3.02,0x7fe9c8,{emissive:0x5fe0b8,emissiveIntensity:.9}),1.71,y,0))});
 const ors=[];for(let i=0;i<8;i++){const on=i!==5,m=at(B(.2,.2,.03,on?0x00e4d7:0x3a4b5e,on?{emissive:0x00e4d7,emissiveIntensity:1.6}:{}),-1.4+i*.4,2.15,1.52);orb.add(m);if(on)ors.push(m)}
 const fans=[];[-1,.2,1.2].forEach((x,i)=>{orb.add(at(B(.8,.45,.8,0x9fb3c6,{metalness:.5}),x,2.72,-.6));const f=new T.Group();f.add(at(B(.6,.02,.08,0x223040),0,0,0));f.add(at(B(.08,.02,.6,0x223040),0,0,0));f.position.set(x,2.96,-.6);orb.add(f);fans.push(f)});
 orb.position.set(7.6,0,-4.6);s.add(orb);
 /* urgencias: marquesina, rótulo, boxes y ambulancias con sirena */
 const er=key(new T.Group(),'er');bl(er,0,0,0,4.4,1.9,3);er.add(at(B(3.4,.14,2,0xe9eff4),0,1.8,2.4));[-1.5,1.5].forEach(x=>er.add(at(B(.12,1.75,.12,0xcfd8e3),x,.88,3.3)));
 er.add(at(B(3.4,.06,.06,0xff3b3b,{emissive:0xff3b3b,emissiveIntensity:1.6}),0,1.74,3.38));const ers=label('URGENCIAS','#ff3b3b','rgba(160,20,30,.92)');ers.position.set(0,2.35,3.2);er.add(ers);
 const tri=[];for(let i=0;i<4;i++){const m=at(B(.5,.3,.03,i<2?0xff8a1c:0x00e4d7,{emissive:i<2?0xff8a1c:0x00e4d7,emissiveIntensity:1.4}),-1.5+i*1,.55,1.52);er.add(m);tri.push(m)}
 er.position.set(-3.2,0,-.2);s.add(er);
 const ambB=()=>ambulance(glow);
 const amb=ambB();s.add(amb);const parked=[ambB(),ambB()];parked.forEach((a,i)=>{a.position.set(-4.15+i*1.9,0,1.9);a.rotation.y=PI/2;s.add(a)});
 /* laboratorio: fachada de cristal, robot y tubos de muestras en cinta */
 const lab=key(new T.Group(),'lab');lab.add(at(B(3,.08,2.4,0x9fb3c6),0,.04,-.2));bl(lab,0,0,-.95,3,1.6,.9);[-1.47,1.47].forEach(x=>lab.add(at(B(.06,1.6,1.5,0xc3ced8),x,.8,.25)));
 lab.add(at(B(3,.04,1.5,0xbff4ff,{transparent:true,opacity:.25,metalness:.6,emissive:0x0a4a6a,emissiveIntensity:.5}),0,1.6,.25));lab.add(at(B(3,.08,.08,0x9fb3c6),0,1.6,1));
 lab.add(at(B(2.9,1.5,.04,0xbff4ff,{transparent:true,opacity:.2,metalness:.6,emissive:0x0a4a6a,emissiveIntensity:.4}),0,.8,1.02));lab.add(at(B(2.5,.18,.5,0x6d8296,{metalness:.5}),0,.35,.65));const lg=glow(0x7fe9ff,2.6,.35);lg.position.set(0,1,.3);lab.add(lg);
 const tubes=[];for(let i=0;i<10;i++){const t=new T.Group();t.add(at(C(.035,.035,.2,0xeaf6ff,8),0,0,0));t.add(at(C(.04,.04,.05,[0xe63946,0x9b5de5,0x37ff9b,0xffd400,0x2476ff][i%5],8),0,.12,0));t.position.set(0,.55,.65);lab.add(t);tubes.push(t)}
 const rob=new T.Group();rob.add(at(C(.12,.14,.15,0xff8a1c,10),0,.5,0));const ra=new T.Group();ra.position.y=.6;ra.add(at(B(.08,.45,.08,0xff8a1c),0,.22,0));const rb=at(B(.5,.07,.07,0xff8a1c),.22,.45,0);ra.add(rb);rob.add(ra);rob.position.set(.6,0,.35);lab.add(rob);
 for(let i=0;i<3;i++)lab.add(at(B(.5,.6,.35,0xeaf2f8),-.9+i*.6,.38,-.2));
 lab.position.set(7.2,0,.4);s.add(lab);
 const pts=[V(6.4,1.7,.2),V(6.2,3.6,-1.2),V(4.6,4.4,-2.6),V(4,4.4,-3.2)];const curve=new T.CatmullRomCurve3(pts);
 s.add(nr(new T.Mesh(new T.TubeGeometry(curve,40,.07,8),new T.MeshStandardMaterial({color:0xbff4ff,transparent:true,opacity:.35,emissive:0x00e4d7,emissiveIntensity:.4,depthWrite:false}))));
 const caps=[0,1,2].map(()=>{const g=new T.Group();g.add(new T.Mesh(new T.SphereGeometry(.07,8,6),new T.MeshBasicMaterial({color:0xffffff})));g.add(glow(0x00e4d7,.5));s.add(nr(g));return g});const cpath=curve.getPoints(40);
 /* aparcamiento con recarga eléctrica */
 const pk=B(5,.04,2.4,0x1a2836);pk.position.set(11.2,.05,3.2);pk.castShadow=false;s.add(nr(pk));for(let i=0;i<7;i++){s.add(at(B(.04,.02,1,0xdfe7ef),8.9+i*.75,.08,2.5));s.add(at(B(.04,.02,1,0xdfe7ef),8.9+i*.75,.08,3.9))}
 for(let i=0;i<6;i++)for(const z of [2.5,3.9]){if(rnd()<.25)continue;const c=new T.Group(),col=[0x2476ff,0xe8eef4,0x00c2d1,0x9fb3c6,0x1d4fd6,0xff5a5a][(i+(z>3?3:0))%6];{const cm=carModel(col,.62);cm.rotation.y=PI/2;c.add(cm)}c.position.set(9.27+i*.75,0,z);s.add(c)}
 const evs=[];for(let i=0;i<3;i++){s.add(at(B(.14,.5,.1,0xdfe7ef),9.27+i*1.5,.25,1.85));const l=glow(0x37ff9b,.4);l.position.set(9.27+i*1.5,.45,1.92);s.add(l);evs.push(l)}
 /* personas por los caminos y marquesina de autobús */
 const ppl=[];const paths=[[V(-9,0,4.6),V(-3.2,0,4.6),V(-3.2,0,3.5)],[V(-12,0,4.6),V(-4.6,0,4.6),V(-4.6,0,-2.6)],[V(13,0,4.6),V(4,0,4.6),V(2,0,1.6),V(2,0,-1.8)],[V(10,0,1.9),V(7.2,0,1.9),V(7.2,0,1.6)],[V(-4.6,0,-2.6),V(-1,0,-1.4),V(2,0,-1.8)]];
 for(let i=0;i<14;i++){const p=new T.Group();p.add(at(C(.06,.07,.24,[0x2476ff,0xe8eef4,0x00c2d1,0x9fb3c6,0x37ff9b][i%5],8),0,.14,0));p.add(at(S(.06,0xf2d2b6),0,.32,0));p.traverse(nr);s.add(p);ppl.push({p,path:paths[i%5],o:rnd(),v:.03+rnd()*.03,b:rnd()<.5})}
 const bus=new T.Group();bus.add(at(B(1.4,.05,.5,0x9fb3c6),0,1,0));bus.add(at(B(1.4,.9,.03,0xbff4ff,{transparent:true,opacity:.35}),0,.55,-.24));[-.65,.65].forEach(x=>bus.add(at(B(.05,1,.05,0x9fb3c6),x,.5,-.2)));bus.position.set(-8,0,4.45);s.add(bus);
 [[-12.6,-5.6],[-12.4,-1.2],[-9,-5.4],[-9.2,-.6],[-12.5,2.6],[-9,3.6],[12.8,-5.8],[10.2,-5.4],[12.7,-1.4],[-12,7.6],[-8,8.6],[-3.5,7.8],[1,8.8],[5,7.6],[9,8.6],[12.5,7.8]].forEach(([x,z],j)=>tree(x,z,1.1+(j%3)*.3));
 for(let x=-12.4;x<14;x+=2.8){s.add(at(C(.025,.03,.9,0x6d8296,6),x,.45,4.55));const l=glow(0xffd98a,.7,.9);l.position.set(x,.92,4.55);s.add(l)}
 /* nodo de IA */
 const ai=new T.Group();const ico=new T.Mesh(new T.IcosahedronGeometry(.6,1),new T.MeshBasicMaterial({color:0x7fe9ff,wireframe:true,transparent:true,opacity:.8}));ai.add(ico);ai.add(new T.Mesh(new T.SphereGeometry(.24,16,12),new T.MeshBasicMaterial({color:0xbff8ff})));ai.add(glow(0x00e4d7,3.2,.7));
 const halo=new T.Mesh(new T.TorusGeometry(.9,.025,8,56),new T.MeshBasicMaterial({color:0x00e4d7,transparent:true,opacity:.7}));halo.rotation.x=PI/2;ai.add(halo);ai.position.set(-6.5,8.2,-1.5);ai.traverse(nr);s.add(ai);
 const anc=[V(-3.2,2,-.2),V(-4.6,2.8,-4.6),V(7.6,2.6,-4.6),V(2,6,-4.4),V(7.2,1.7,.4)],am=new T.LineDashedMaterial({color:0x00e4d7,dashSize:.25,gapSize:.18,transparent:true,opacity:.35});
 const fl=anc.map(a=>{const l=new T.Line(new T.BufferGeometry().setFromPoints([a,ai.position]),am);l.computeLineDistances();s.add(nr(l));const p=glow(0xbff8ff,.45);s.add(p);return p});
 let wt=0;
 U=(t,dt)=>{dt=dt||.016;
  const f=(t*.06)%1;let ax,az=5.1,ry=PI;if(f<.4){ax=13.5-f/.4*16.7}else if(f<.5){ax=-3.2;az=5.1-(f-.4)/.1*1.5;ry=PI/2}else if(f<.6){ax=-3.2;az=3.6;ry=PI/2}else if(f<.7){ax=-3.2;az=3.6+(f-.6)/.1*1.5;ry=-PI/2}else{ax=-3.2-(f-.7)/.3*11;}amb.position.set(ax,0,az);amb.rotation.y=ry;
  const on=Math.floor(t*6)%2;[amb,...parked].forEach((a,i)=>{const o=i?(Math.floor(t*3+i)%2):on;a.userData.r.material.opacity=o?1:.1;a.userData.b.material.opacity=o?.1:1});
  const h=(t*.045)%1,A=V(16,10,-14),Bx=V(-16,10,-14),hov=PAD.clone().add(V(0,2.2,0));let hp;
  if(h<.3)hp=A.clone().lerp(hov,h/.3);else if(h<.4)hp=hov.clone().lerp(PAD,(h-.3)/.1);else if(h<.6)hp=PAD.clone();else if(h<.7)hp=PAD.clone().lerp(hov,(h-.6)/.1);else hp=hov.clone().lerp(Bx,(h-.7)/.3);
  heli.position.copy(hp);heli.rotation.y=h<.4?Math.atan2(-(hov.z-A.z),hov.x-A.x):h>.6?Math.atan2(-(Bx.z-hov.z),Bx.x-hov.x):heli.rotation.y;mrot.rotation.y=t*(h>.42&&h<.58?6:22);trot.rotation.z=t*30;hbl.material.opacity=(t%1)<.15?1:.2;
  padL.forEach((l,i)=>l.material.opacity=((t*2-i/12)%1+1)%1<.25?1:.25);cg.material.opacity=.35+Math.sin(t*2)*.12;free.forEach((m,i)=>m.material.emissiveIntensity=1.2+Math.sin(t*3+i)*.6);
  ors.forEach((m,i)=>m.material.emissiveIntensity=1.2+Math.sin(t*2+i)*.5);fans.forEach((f2,i)=>f2.rotation.y=t*(5+i));tri.forEach((m,i)=>m.material.emissiveIntensity=i<2?1+Math.max(0,Math.sin(t*4+i))*1.2:1.2);
  tubes.forEach((tb,i)=>{const u=((t*.15+i/10)%1);tb.position.x=-1.15+u*2.3});rob.rotation.y=Math.sin(t*1.2)*1.2;ra.rotation.z=Math.sin(t*2)*.3;
  caps.forEach((c,i)=>c.position.copy(along(cpath,t*.2+i/3)));evs.forEach((l,i)=>l.material.opacity=.5+Math.sin(t*2+i)*.4);
  ppl.forEach(q=>{const u=(q.o+t*q.v)%1,v=q.b?1-u:u;q.p.position.copy(along(q.path,v*.999));q.p.position.y=Math.abs(Math.sin(t*8+q.o*9))*.03});
  wt+=dt;if(wt>.25){wt=0;cell((Math.random()*8)|0,(Math.random()*8)|0,Math.random()<.55);winT.needsUpdate=true}
  ico.rotation.y=t*.5;ico.rotation.x=t*.3;halo.scale.setScalar(1+Math.sin(t*2)*.08);fl.forEach((p,i)=>p.position.copy(anc[i]).lerp(ai.position,(t*.4+i*.21)%1))}}

/* ---------- industria y logística ---------- */
if(k==='indu'){
 s.fog=new T.Fog(0x030609,34,70);
 const sp=new T.PointLight(0x00e4d7,.8,26);sp.position.set(-6,7,-1);s.add(sp);const sp2=new T.PointLight(0x2476ff,.8,26);sp2.position.set(10,7,0);s.add(sp2);
 let sd=3;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const nr=o=>{o.raycast=()=>{};return o};
 const gc=document.createElement('canvas');gc.width=gc.height=64;{const g=gc.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.22,'rgba(255,255,255,.6)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)}
 const gTex=new T.CanvasTexture(gc);
 const glow=(c,sz,op)=>{const sp=new T.Sprite(new T.SpriteMaterial({map:gTex,color:c,transparent:true,opacity:op===undefined?1:op,blending:T.AdditiveBlending,depthWrite:false}));sp.scale.set(sz,sz,1);return nr(sp)};
 const label=(txt,c,bg)=>{const cv=document.createElement('canvas');cv.width=512;cv.height=96;const g=cv.getContext('2d');g.fillStyle=bg||'rgba(3,10,18,.88)';g.strokeStyle=c;g.lineWidth=4;g.beginPath();g.moveTo(24,6);g.lineTo(488,6);g.quadraticCurveTo(506,6,506,24);g.lineTo(506,72);g.quadraticCurveTo(506,90,488,90);g.lineTo(24,90);g.quadraticCurveTo(6,90,6,72);g.lineTo(6,24);g.quadraticCurveTo(6,6,24,6);g.fill();g.stroke();g.fillStyle='#eaf6ff';g.font='600 38px Inter,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,256,50);const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false}));sp.scale.set(3.4,.64,1);return nr(sp)};
 const tube=(pts,r,mat)=>{const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts,false,'catmullrom',0),Math.max(8,pts.length*8),r,6),mat);s.add(nr(m));return m};
 const dm=new T.Object3D(),tmp=new T.Color();
 /* ===== modelos detallados (hechos a mano para AnalytIA, sin licencias de terceros) ===== */
 const truck=(c,mark,noCab)=>{const g=new T.Group(),K=KIT();
  const mats={body:M(0xf1f4f7,{roughness:.34,metalness:.12}),paint:M(c,{roughness:.28,metalness:.35}),dark:M(0x1a2129,{roughness:.55,metalness:.35}),rub:M(0x101216,{roughness:.92,metalness:0}),met:M(0xb9c4cf,{roughness:.22,metalness:.9}),
   glass:M(0x0a1520,{roughness:.06,metalness:.95}),lw:M(0xffffff,{emissive:0xfff2d0,emissiveIntensity:1.5}),lr:M(0xff3b30,{emissive:0xff2418,emissiveIntensity:1.3}),la:M(0xffb020,{emissive:0xffa000,emissiveIntensity:1.1}),blue:M(0x2476ff,{emissive:0x2476ff,emissiveIntensity:.6,roughness:.3})};
  /* caja / semirremolque */
  K.add('body',BX(2.98,1.2,1.1),-.42,1.13,0);
  for(let x=-1.82;x<1.0;x+=.235)[.556,-.556].forEach(z=>K.add('body',PB(.035,1.06,.02),x,1.13,z));
  [.556,-.556].forEach(z=>{K.add('body',PB(2.9,.05,.025),-.42,.6,z);K.add('body',PB(2.9,.05,.025),-.42,1.67,z)});
  if(mark){[.562,-.562].forEach(z=>{K.add('blue',PB(2.7,.13,.012),-.42,1.5,z);K.add('blue',PB(2.7,.03,.012),-.42,1.4,z)});K.add('blue',PB(.012,.13,1.0),-1.915,1.5,0)}
  /* puertas traseras: junta, barras de cierre, bisagras, pilotos */
  K.add('dark',PB(.02,1.1,.012),-1.915,1.13,0);[-.36,-.14,.14,.36].forEach(z=>{K.add('met',CY(.012,.012,1.08,6),-1.93,1.13,z);K.add('met',PB(.03,.06,.05),-1.935,.95,z)});
  [-.52,.52].forEach(z=>[.75,1.13,1.5].forEach(y=>K.add('dark',PB(.04,.07,.04),-1.93,y,z)));
  [-.42,.42].forEach(z=>{K.add('lr',PB(.03,.07,.16),-1.93,.62,z);K.add('la',PB(.03,.06,.06),-1.93,.62,z+(z>0?-.13:.13))});
  K.add('dark',PB(.08,.08,.98),-1.94,.36,0);[-.35,.35].forEach(z=>K.add('dark',PB(.06,.2,.05),-1.92,.46,z));
  /* chasis, faldones laterales, guardabarros */
  K.add('dark',PB(3.9,.12,.62),.05,.44,0);[.5,-.5].forEach(z=>{K.add('dark',PB(1.1,.22,.02),.1,.42,z);K.add('dark',PB(.86,.035,.28),-1.22,.585,z*1.04);K.add('dark',PB(.5,.035,.26),1.72,.62,z*1.04)});
  K.add('met',CY(.13,.13,.48,16),1.0,.47,.42,0,0,PI/2);K.add('dark',PB(.05,.3,.3),1.24,.47,.42);K.add('dark',PB(.05,.3,.3),.76,.47,.42);
  K.add('dark',PB(.35,.3,.28),.98,.5,-.4);
  if(!noCab){
  /* cabina */
  K.add('paint',BX(1.0,1.02,1.08),1.68,1.16,0);K.add('paint',BX(.9,.34,1.06),1.62,1.8,0);
  
  K.add('glass',PB(.04,.44,.96),2.19,1.38,0,0,0,.07);K.add('dark',PB(.05,.05,1.0),2.205,1.62,0);K.add('dark',PB(.14,.035,1.0),2.2,1.67,0);
  [.545,-.545].forEach(z=>{K.add('glass',PB(.42,.34,.012),1.9,1.38,z);K.add('dark',PB(.012,.5,.012),1.66,1.2,z);K.add('dark',PB(.09,.025,.012),1.8,1.06,z);
   K.add('dark',PB(.22,.04,.13),1.92,.56,z*.98);K.add('dark',PB(.22,.04,.13),1.92,.76,z*.98);
   K.add('dark',PB(.18,.025,.025),2.08,1.5,z*1.06);K.add('dark',PB(.05,.26,.09),2.0,1.42,z*1.17);K.add('glass',PB(.012,.22,.07),2.026,1.42,z*1.17)});
  K.add('dark',PB(.03,.34,.74),2.19,.88,0);for(let y=.76;y<1.02;y+=.06)K.add('met',PB(.035,.018,.7),2.2,y,0);
  K.add('dark',BX(.14,.2,1.1),2.22,.52,0);K.add('met',PB(.02,.03,.9),2.295,.58,0);
  [.37,-.37].forEach(z=>{K.add('lw',PB(.03,.09,.2),2.2,.7,z);K.add('la',PB(.03,.05,.07),2.2,.7,z+(z>0?.16:-.16))});
  [-.3,-.1,.1,.3].forEach(z=>K.add('la',PB(.06,.035,.06),1.55,1.87,z));
  K.add('met',CY(.035,.035,.8,10),1.13,1.5,-.47);K.add('dark',CY(.045,.035,.06,10),1.13,1.92,-.47);
  }else{[.4,-.4].forEach(z=>{K.add('dark',PB(.06,.4,.06),.7,.32,z);K.add('dark',PB(.16,.04,.16),.7,.12,z)});K.add('dark',PB(.04,.04,.8),.7,.4,0)}
  wheel(K,-1.5,.5,1);wheel(K,-1.5,-.5,1);wheel(K,-.94,.5,1);wheel(K,-.94,-.5,1);if(!noCab){wheel(K,1.72,.5);wheel(K,1.72,-.5)}
  K.build(g,mats);
  if(!noCab){const h=glow(0xffffff,.55,.9);h.position.set(2.24,.7,.37);g.add(h);const h2=glow(0xffffff,.55,.9);h2.position.set(2.24,.7,-.37);g.add(h2)}return g};
 const forklift=()=>{const g=new T.Group(),K=KIT(),mats={paint:M(0xffb020,{roughness:.3,metalness:.25}),dark:M(0x1a2129,{roughness:.55,metalness:.35}),rub:M(0x101216,{roughness:.92}),met:M(0xb9c4cf,{roughness:.22,metalness:.9}),seat:M(0x22303d,{roughness:.7}),lw:M(0xffffff,{emissive:0xfff2d0,emissiveIntensity:1.4})};
  K.add('paint',BX(1.0,.42,.78),-.05,.43,0);K.add('paint',BX(.42,.5,.8),-.44,.62,0);K.add('dark',PB(.3,.04,.6),.05,.66,0);
  K.add('seat',BX(.3,.08,.36),-.15,.72,0);K.add('seat',BX(.08,.32,.36),-.3,.9,0);K.add('dark',CY(.02,.02,.3,6),.18,.85,0,0,0,-.5);K.add('dark',CY(.09,.09,.02,14),.26,.98,0,0,0,-1.1);
  [[.32,.36],[.32,-.36],[-.42,.36],[-.42,-.36]].forEach(([x,z])=>K.add('dark',PB(.04,1.0,.04),x,1.15,z));K.add('dark',BX(.82,.05,.8),-.05,1.66,0);
  for(let x=-.36;x<.32;x+=.12)K.add('dark',PB(.02,.02,.76),x,1.69,0);
  [.27,-.27].forEach(z=>{K.add('met',PB(.06,1.9,.07),.52,.95,z);K.add('lw',PB(.03,.06,.1),.36,1.6,z)});[.2,1.0,1.8].forEach(y=>K.add('dark',PB(.05,.05,.6),.52,y,0));
  K.add('dark',PB(.08,.6,.06),.46,.95,0);
  [[.3,.37],[.3,-.37]].forEach(([x,z])=>{K.add('rub',CY(.2,.2,.16,18),x,.2,z,PI/2);K.add('met',CY(.11,.11,.17,12),x,.2,z,PI/2)});
  [[-.4,.36],[-.4,-.36]].forEach(([x,z])=>{K.add('rub',CY(.16,.16,.14,16),x,.16,z,PI/2);K.add('met',CY(.08,.08,.15,10),x,.16,z,PI/2)});
  return K.build(g,mats)};
 const fork_=()=>{const g=new T.Group(),K=KIT(),mats={met:M(0x8fa3b5,{roughness:.3,metalness:.8}),pal:M(0x9a7650,{roughness:.8}),wrap:M(0xe8f1f8,{transparent:true,opacity:.85,metalness:.15,roughness:.15}),box:M(0xc9a26e,{roughness:.75})};
  K.add('met',PB(.05,.5,.62),.56,.25,0);[.2,-.2].forEach(z=>K.add('met',PB(.75,.04,.09),.95,0,z));
  for(let z=-.33;z<=.34;z+=.165)K.add('pal',PB(1.1,.03,.11),.95,.13,z);[-.45,0,.45].forEach(x=>K.add('pal',PB(.11,.08,.75),.95+x,.07,0));
  [[-.25,-.18],[-.25,.18],[.25,-.18],[.25,.18]].forEach(([x,z])=>K.add('box',BX(.46,.3,.33),.95+x,.3,z));[[-.12,0],[.18,0]].forEach(([x,z])=>K.add('box',BX(.4,.26,.6),.95+x,.58,z));
  K.build(g,mats);return g};
 const pjack=()=>{const g=new T.Group(),K=KIT(),mats={pal:M(0x9a7650,{roughness:.8}),box:M(0xc9a26e,{roughness:.75}),org:M(0xff8a1c,{roughness:.4,metalness:.3}),dark:M(0x1a2129,{roughness:.55,metalness:.35}),wrap:M(0xe8f1f8,{transparent:true,opacity:.6,roughness:.15})};
  for(let z=-.33;z<=.34;z+=.165)K.add('pal',PB(.9,.03,.11),0,.17,z);[-.38,0,.38].forEach(x=>K.add('pal',PB(.11,.09,.75),x,.1,0));
  [[-.22,-.18],[-.22,.18],[.22,-.18],[.22,.18]].forEach(([x,z])=>K.add('box',BX(.4,.28,.32),x,.33,z));[[-.1,0],[.2,0]].forEach(([x,z])=>K.add('box',BX(.36,.24,.6),x,.6,z));
  [.14,-.14].forEach(z=>K.add('org',PB(.9,.05,.1),0,.04,z));K.add('org',BX(.16,.3,.36),-.55,.2,0);K.add('dark',CY(.02,.02,.7,6),-.72,.55,0,0,0,.5);K.add('dark',PB(.04,.04,.24),-.88,.86,0);
  K.add('dark',CY(.06,.06,.08,10),-.55,.06,0,PI/2);
  K.build(g,mats);return g};
 /* nave: solera, marcas de pasillo, muretes, pilares y cerchas translúcidas, luminarias */
 const fl=B(14.4,.08,14,0x0b1520,{roughness:.35,metalness:.35});fl.position.set(-5.9,.04,-1.3);fl.castShadow=false;s.add(nr(fl));
 const yl=(x,z,w,d)=>{const l=B(w,.02,d,0xffc53d,{emissive:0xffb020,emissiveIntensity:.35});l.position.set(x,.09,z);l.castShadow=false;s.add(nr(l))};
 [-5.7,-1.3,3.1].forEach(z=>{yl(-7.5,z-.62,9.4,.05);yl(-7.5,z+.62,9.4,.05)});yl(-1.7,-1.3,.05,13);
 const WM={transparent:true,opacity:.5};s.add(at(B(14.4,.7,.12,0x1f3044,WM),-5.9,.35,-8.3));s.add(at(B(.12,.7,14,0x1f3044,WM),-13.1,.35,-1.3));
 for(let x=-12.6;x<=1;x+=3.4){s.add(at(B(.25,4.6,.25,0x1f3044),x,2.3,-8.2));const tr=new T.Group(),TM={transparent:true,opacity:.22,depthWrite:false};tr.add(at(B(.16,.16,14,0x2a3e55,TM),0,0,0));tr.add(at(B(.1,.1,14,0x2a3e55,TM),0,-.55,0));tr.position.set(x,4.6,-1.3);tr.traverse(nr);s.add(tr)}
 const lamps=[];[-5.7,-1.3,3.1].forEach(z=>{const l=at(B(8.6,.04,.14,0xbff8ff,{emissive:0xbff8ff,emissiveIntensity:1.3,transparent:true,opacity:.6}),-7.5,4.1,z);s.add(nr(l));lamps.push(l)});
 /* estanterías: bastidores azules, largueros naranjas, cajas instanciadas por pasillo */
 const RX0=-12,RL=9,BAY=1.5,LV=[.12,.95,1.78,2.6];
 const rack=(z,grp)=>{for(let i=0;i<=6;i++)[-.42,.42].forEach(o=>grp.add(at(B(.08,3.2,.08,0x2476ff,{metalness:.5}),RX0+i*BAY,1.6,z+o)));for(let i=0;i<=6;i++)grp.add(at(B(.04,.04,.84,0x2476ff),RX0+i*BAY,1.6,z));LV.slice(1).forEach(y=>[-.42,.42].forEach(o=>grp.add(at(B(RL,.09,.06,0xff8a1c,{metalness:.4}),RX0+RL/2,y-.06,z+o))))};
 const ctC=document.createElement('canvas');ctC.width=64;ctC.height=64;{const g=ctC.getContext('2d');g.fillStyle='#c9a26e';g.fillRect(0,0,64,64);g.fillStyle='#b38a55';g.fillRect(28,0,8,64);g.fillStyle='#f4f7fa';g.fillRect(8,30,16,12);g.fillStyle='#22303d';for(let i=0;i<5;i++)g.fillRect(10+i*3,33,1.5,6)}
 const cartonM=new T.MeshStandardMaterial({map:new T.CanvasTexture(ctC),roughness:.75});
 const fillRows=(grp,zs,fill,col,nk)=>{const N=zs.length*4*6*2,im=new T.InstancedMesh(new T.BoxGeometry(.62,.5,.78),cartonM,N);im.castShadow=true;let n=0;const empty=[];
  zs.forEach(z=>LV.forEach((y,l)=>{for(let b=0;b<6;b++)for(let c=0;c<2;c++){const x=RX0+b*BAY+.4+c*.7;if(rnd()<fill){dm.position.set(x,y+.25,z);dm.scale.set(1,.85+rnd()*.3,1);dm.rotation.set(0,0,0);dm.updateMatrix();im.setMatrixAt(n,dm.matrix);tmp.setHex(col).multiplyScalar(.82+rnd()*.25);im.setColorAt(n++,tmp)}else empty.push(V(x,y+.25,z))}}));
  im.count=n;grp.add(im);return empty};
 const aisleA=key(new T.Group(),'aisleA'),aisleB=key(new T.Group(),'aisleB'),aisleC=key(new T.Group(),'aisleC');
 rack(-7,aisleA);rack(-4.4,aisleA);fillRows(aisleA,[-7,-4.4],.94,0xffffff);
 rack(-2.6,aisleB);rack(0,aisleB);const emB=fillRows(aisleB,[-2.6,0],.3,0xffffff);
 const warnB=[];emB.filter((_,i)=>i%5===0).slice(0,8).forEach(p=>{const f=at(B(.66,.5,.04,0xff8a1c,{emissive:0xff8a1c,emissiveIntensity:1.2,transparent:true,opacity:.55}),p.x,p.y,p.z+.42);aisleB.add(f);warnB.push(f)});
 const labB=label('Ref. B-220 · stock 18 %','#ff8a1c');labB.position.set(-7.5,4.6,-1.3);aisleB.add(labB);
 rack(1.8,aisleC);rack(4.4,aisleC);
 const palM=M(0x8a6a48),wrapM=M(0xe8f1f8,{transparent:true,opacity:.85,metalness:.2,roughness:.2});
 [1.8,4.4].forEach(z=>LV.forEach(y=>{for(let b=0;b<6;b++){if(rnd()<.26)continue;const p=new T.Mesh(new T.BoxGeometry(1.25,.1,.8),palM);p.position.set(RX0+b*BAY+.75,y+.05,z);aisleC.add(p);const w=new T.Mesh(new T.BoxGeometry(1.15,.6,.74),wrapM);w.castShadow=true;w.position.set(RX0+b*BAY+.75,y+.4,z);aisleC.add(w)}}));
 s.add(aisleA);s.add(aisleB);s.add(aisleC);
 const ptl=[];for(let i=0;i<10;i++){const l=glow(0x37ff9b,.32);l.position.set(RX0+.75+(i%6)*BAY,LV[1+(i%3)]-.06,i<5?-6.55:-4.85);aisleA.add(l);ptl.push(l)}
 const sign=(t,sub,c)=>{const cv=document.createElement('canvas');cv.width=256;cv.height=256;const g=cv.getContext('2d');g.fillStyle='rgba(3,10,18,.9)';g.fillRect(8,8,240,240);g.strokeStyle=c;g.lineWidth=10;g.strokeRect(8,8,240,240);g.fillStyle=c;g.font='800 150px Inter,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,128,112);g.fillStyle='#eaf6ff';g.font='600 30px Inter,Arial,sans-serif';g.fillText(sub,128,212);const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(cv),transparent:true,depthWrite:false}));sp.scale.set(1.1,1.1,1);return nr(sp)};
 [['A','Alta rotación','#00e4d7',-5.7,aisleA],['B','Reposición','#ff8a1c',-1.3,aisleB],['C','Voluminoso','#2476ff',3.1,aisleC]].forEach(([t,sb,c,z,g])=>{const sg=sign(t,sb,c);sg.position.set(-2.4,3.6,z);g.add(sg);s.add(nr(at(B(.02,.9,.02,0x6d8296),-2.4,4.5,z)))});
 const pathM=[];[-5.7,-1.3].forEach(z=>{for(let x=-11.6;x<-3.2;x+=.5){const d=at(B(.25,.015,.06,0x00e4d7,{emissive:0x00e4d7,emissiveIntensity:.8}),x,.095,z);d.castShadow=false;s.add(nr(d));pathM.push(d)}});
 s.add(nr(at(B(14.4,4.4,.05,0x8fdcff,{transparent:true,opacity:.08,metalness:.8,depthWrite:false}),-5.9,2.9,-8.3)));for(let x=-13;x<1.4;x+=1.2)s.add(nr(at(B(.05,4.4,.07,0x2a3e55,{transparent:true,opacity:.5}),x,2.9,-8.3)));
 const ops=[];[-6.2,4.2].forEach((z,i)=>{const st=new T.Group();st.add(at(B(1.1,.75,.6,0x9fb3c6,{metalness:.4}),0,.38,0));st.add(at(B(.5,.32,.03,0x0a1a2c),0,1.05,-.2));const scr=at(B(.46,.28,.02,0x00e4d7,{emissive:0x00e4d7,emissiveIntensity:1.2}),0,1.05,-.18);st.add(scr);st.add(at(B(.04,.35,.04,0x6d8296),0,.85,-.22));
  const op=new T.Group();op.add(at(C(.1,.12,.5,0x2476ff,8),0,.25,0));op.add(at(B(.22,.04,.14,0xffb020),0,.4,0));op.add(at(S(.09,0xf2d2b6),0,.6,0));op.position.set(0,0,.55);st.add(op);ops.push(op);st.add(at(B(.4,.3,.4,0xc8a06a),.3,.9,0));st.position.set(-1.9,0,z);s.add(st)});
 [[4.6,5.05],[4.6,-7.2]].forEach(([x,z])=>{const tl=truck(0xffffff,1,1);tl.position.set(x+.4,0,z);s.add(tl)});
 /* robots móviles, carretilla y dron de inventario */
 const amr=(c)=>{const g=new T.Group();g.add(at(B(.7,.22,.55,0x26384b,{metalness:.5}),0,.14,0));g.add(at(B(.72,.04,.57,c,{emissive:c,emissiveIntensity:1.4}),0,.27,0));g.add(at(B(.5,.35,.42,0xc8a06a),0,.47,0));const l=glow(c,.6,.8);l.position.set(.38,.2,0);g.add(l);s.add(g);return g};
 const amrs=[amr(0x00e4d7),amr(0x00e4d7),amr(0x2476ff)];
 const fk=forklift();const fork=fork_();fork.position.y=.25;fk.add(fork);const fkb=glow(0xffb020,.5);fkb.position.set(-.05,1.8,0);fk.add(fkb);s.add(fk);
 const dr=new T.Group();dr.add(at(B(.34,.1,.34,0xf2f6fa),0,0,0));const props=[];[[.25,.25],[.25,-.25],[-.25,.25],[-.25,-.25]].forEach(([x,z])=>{const p=at(B(.32,.015,.04,0x223040),x,.06,z);dr.add(p);props.push(p)});const scanB=new T.Mesh(new T.PlaneGeometry(.05,1.2),new T.MeshBasicMaterial({color:0x00e4d7,transparent:true,opacity:.6,side:T.DoubleSide,depthWrite:false}));scanB.position.set(0,0,-.65);scanB.rotation.x=PI/2;dr.add(scanB);dr.add(glow(0x00e4d7,.6,.7));dr.traverse(nr);s.add(dr);
 /* clasificación: cinta principal con arco de lectura */
 const conv=B(.8,.4,12.6,0x1a2633,{metalness:.4});conv.position.set(-.5,.2,-1.6);s.add(conv);[-.92,-.08].forEach(x=>s.add(at(B(.06,.1,12.6,0x5d7186,{metalness:.6}),x,.45,-1.6)));
 const chev=[];for(let z=-7.6;z<4.6;z+=.9){const c=at(B(.5,.02,.08,0x00e4d7,{emissive:0x00e4d7,emissiveIntensity:.5}),-.5,.41,z);s.add(nr(c));chev.push(c)}
 const parcels=[];for(let i=0;i<9;i++){const p=B(.42+rnd()*.2,.3+rnd()*.15,.45,0xc8a06a);s.add(p);parcels.push(p)}
 const arch=new T.Group();[-1.05,.05].forEach(x=>arch.add(at(B(.1,1.4,.12,0x2a3b4e),x,.7,0)));arch.add(at(B(1.2,.14,.14,0x2a3b4e),-.5,1.4,0));const laser=new T.Mesh(new T.PlaneGeometry(1,.9),new T.MeshBasicMaterial({color:0x00e4d7,transparent:true,opacity:.18,side:T.DoubleSide,depthWrite:false}));laser.position.set(-.5,.9,0);arch.add(nr(laser));const ag=glow(0x00e4d7,1.2,.6);ag.position.set(-.5,1.3,0);arch.add(ag);arch.position.z=-1.5;s.add(arch);
 /* muelle: fachada con 4 puertas, semáforos, rampas y camiones atracados */
 const dock=key(new T.Group(),'dock');dock.add(at(B(.3,2.6,14,0x22323f,{transparent:true,opacity:.55,depthWrite:false}),1.3,1.3,-1.3));dock.add(at(B(.32,.12,14,0x2a3e55),1.3,2.62,-1.3));const dl=[];
 [-6,-3,0,3].forEach((z,i)=>{dock.add(at(B(.34,2.2,1.6,0x05090e,{transparent:true,opacity:.75}),1.3,1.1,z));dock.add(at(B(.5,.08,1.7,0x9fb3c6),1.55,2.25,z));dock.add(at(B(.9,.5,1.6,0x2a3b4e),1.8,.25,z));const l=at(B(.06,.2,.2,i===2?0xff3b30:0x37ff9b,{emissive:i===2?0xff3b30:0x37ff9b,emissiveIntensity:2}),1.48,2.5,z+.6);dock.add(l);dl.push(l);const g=glow(i===2?0xff3b30:0x37ff9b,.6,.8);g.position.set(1.55,2.5,z+.6);dock.add(g)});
 const yard=B(5.4,.05,14,0x141e2a);yard.position.set(4.1,.03,-1.3);yard.castShadow=false;dock.add(yard);for(let z=-7;z<5;z+=1.5)dock.add(at(B(3.4,.02,.06,0xdfe7ef),4.3,.07,z-.75));

 const tk1=truck(0x2476ff,1);tk1.position.set(3.9,0,-3);dock.add(tk1);const tk2=truck(0x00c2d1,1);tk2.position.set(3.9,0,3);dock.add(tk2);
 const cmr=label('CMR leído por IA ✓','#37ff9b');cmr.scale.set(2.9,.55,1);cmr.position.set(3.9,2.6,-3);dock.add(cmr);
 s.add(dock);
 /* office */
 const off=new T.Group();off.add(at(B(3,2.2,1.8,0xc3ced8),0,1.1,0));off.add(at(B(3.1,.1,1.9,0x8496a8),0,2.25,0));for(let i=0;i<2;i++)off.add(at(B(2.6,.3,.02,0xfff1c1,{emissive:0xffe2a8,emissiveIntensity:1}),0,.7+i*.8,.91));off.position.set(4.3,0,-9);s.add(off);
 /* patio de maniobras: aparcamiento de flota, garita con barrera y camiones que entran, cargan, descargan y salen */
 const yd=B(12.6,.04,19.6,0x141e2a);yd.position.set(7.7,.02,0);yd.castShadow=false;s.add(nr(yd));
 for(let z=-8.4;z<9;z+=.9)s.add(nr(at(B(.5,.02,.08,0xdfe7ef),8.8,.06,z)));
 [1.6,3.2,4.8,6.4,8].forEach(z=>s.add(nr(at(B(4.4,.02,.06,0xdfe7ef),11.8,.06,z-.8))));
 const trucks=key(new T.Group(),'trucks');
 const fleet=[[11.8,2.4,0x2476ff],[11.8,4,0x00c2d1],[11.8,5.6,0x2476ff],[11.8,7.2,0x1d4fd6]].map(([x,z,c])=>{const tk=truck(c,1);tk.position.set(x,0,z);tk.rotation.y=PI;tk.children.forEach(o=>{if(o.isSprite)o.material.opacity=.15});trucks.add(tk);return tk});
 const gate=new T.Group();gate.add(at(B(1.2,1.4,1,0xe4ebf2),0,.7,0));gate.add(at(B(1,.35,.02,0xfff1c1,{emissive:0xffe2a8,emissiveIntensity:1}),0,.95,.51));gate.add(at(B(1.3,.08,1.1,0x2a3b4e),0,1.44,0));gate.position.set(11,0,-9.2);s.add(gate);
 const bar=new T.Group();bar.position.set(10.2,.9,-9.2);bar.add(at(B(2.6,.08,.08,0xff3b30,{emissive:0xff3b30,emissiveIntensity:.6}),-1.3,0,0));s.add(at(B(.2,.9,.2,0x9fb3c6),10.2,.45,-9.2));s.add(bar);
 for(let z=-8.5;z<9;z+=3.4){s.add(nr(at(C(.04,.05,2.6,0x6d8296,6),13.7,1.3,z)));const l=glow(0xffd98a,.9,.85);l.position.set(13.6,2.6,z);s.add(l)}
 const out=truck(0x2476ff,1);trucks.add(out);const OP=[V(3.9,0,0),V(7.4,0,0),V(8.8,0,-1.4),V(8.8,0,-11)];
 const r14=label('Ruta 14 · replanificada ✓','#00e4d7');r14.scale.set(3.2,.6,1);r14.position.set(0,2.7,0);out.add(r14);
 const inT=truck(0x00c2d1,1);trucks.add(inT);const IP=[V(8.8,0,-11),V(8.8,0,-7.4),V(8,0,-6)];const rev=glow(0xffffff,.6,0);rev.position.set(-1.95,.6,0);inT.add(rev);
 const pj=(z)=>{const g=pjack();g.position.set(0,0,z);s.add(g);return g};
 const jacks=[pj(-3),pj(3),pj(-6)];
 s.add(trucks);
 /* nodo de IA */
 const ai=new T.Group();const ico=new T.Mesh(new T.IcosahedronGeometry(.6,1),new T.MeshBasicMaterial({color:0x7fe9ff,wireframe:true,transparent:true,opacity:.8}));ai.add(ico);ai.add(new T.Mesh(new T.SphereGeometry(.24,16,12),new T.MeshBasicMaterial({color:0xbff8ff})));ai.add(glow(0x00e4d7,3.2,.7));
 const halo=new T.Mesh(new T.TorusGeometry(.9,.025,8,56),new T.MeshBasicMaterial({color:0x00e4d7,transparent:true,opacity:.7}));halo.rotation.x=PI/2;ai.add(halo);ai.position.set(-3,7.6,-1.3);ai.traverse(nr);s.add(ai);
 const anc=[V(-7.5,3.2,-5.7),V(-7.5,3.2,-1.3),V(-7.5,3.2,3.1),V(1.5,3.4,-1.3),V(11.8,2.2,4.8)],am=new T.LineDashedMaterial({color:0x00e4d7,dashSize:.25,gapSize:.18,transparent:true,opacity:.35});
 const fls=anc.map(a=>{const l=new T.Line(new T.BufferGeometry().setFromPoints([a,ai.position]),am);l.computeLineDistances();s.add(nr(l));const p=glow(0xbff8ff,.45);s.add(p);return p});
 const face=(o,p,f)=>{const a=along(p,f),b=along(p,Math.min(.9999,f+.003));o.position.set(a.x,o.position.y,a.z);const dx=b.x-a.x,dz=b.z-a.z;if(Math.abs(dx)+Math.abs(dz)>1e-5)o.rotation.y=Math.atan2(-dz,dx)};
 const AP=[[V(-11.5,0,-6.05),V(-3.4,0,-6.05)],[V(-3.4,0,-5.35),V(-11.5,0,-5.35)],[V(-11.5,0,-1.3),V(-3.4,0,-1.3)]];
 U=(t,dt)=>{
  amrs.forEach((a,i)=>{const f=(t*.05+i*.37)%1,g=f<.5?f*2:2-f*2;face(a,AP[i],Math.min(.999,g));if(f>=.5)a.rotation.y+=PI});
  ptl.forEach((l,i)=>l.material.opacity=((t*.8+i*.17)%1)<.3?1:.12);warnB.forEach((w,i)=>w.material.emissiveIntensity=.7+Math.max(0,Math.sin(t*3+i))*1.2);
  const ff=(t*.04)%1,fx=ff<.5?-11.2+ff*2*7.4:-3.8-(ff-.5)*2*7.4;fk.position.set(fx,0,3.1);fk.rotation.y=ff<.5?0:PI;fork.position.y=.25+Math.max(0,Math.sin(t*.8))*1.4;fkb.material.opacity=(t%.8)<.4?1:.2;
  const dx=-11.3+((t*.06)%1)*7.6;dr.position.set(dx,1.2+Math.sin(t*.9)*1,3.1);props.forEach(p=>p.rotation.y=t*30);scanB.material.opacity=.35+Math.sin(t*8)*.25;
  parcels.forEach((p,i)=>{const z=-7.4+((t*.12+i/9)%1)*12;p.position.set(-.5,.42+p.geometry.parameters.height/2,z)});chev.forEach((c,i)=>{c.position.z=-7.6+((i*.9+t*.7)%12.6)});
  laser.material.opacity=.12+Math.abs(Math.sin(t*5))*.2;ag.material.opacity=.4+Math.sin(t*5)*.3;
  dl[2].material.emissiveIntensity=(t%1)<.5?2.4:.6;cmr.material.opacity=.75+Math.sin(t*2)*.25;
  const of=(t*.05)%1;if(of<.3){out.position.set(3.9,0,0);out.rotation.y=0}else face(out,OP,(of-.3)/.7);
  const it=(t*.05+.5)%1;let ix,iz=-6,ir=0;rev.material.opacity=0;inT.visible=true;
  if(it<.25){face(inT,IP,it/.25);ix=null}else if(it<.4){const f=(it-.25)/.15;ix=8-f*4.1;rev.material.opacity=(t%.5)<.25?1:.2}else if(it<.75){ix=3.9}else{const f=(it-.75)/.25;if(f<.3){ix=3.9+f/.3*4.1}else{inT.position.set(8.8,0,-6-(f-.3)/.7*5);inT.rotation.y=Math.atan2(1,0);ix=null}}
  if(ix!==null){inT.position.set(ix,0,iz);inT.rotation.y=ir}
  const nearGate=[out,inT].some(o=>o.position.z<-7.2&&o.position.z>-11);bar.rotation.z+=((nearGate?1.35:0)-bar.rotation.z)*.08;
  jacks.forEach((j,i)=>{const docked=i<2||(it>.42&&it<.73);j.visible=docked;const f=(t*.18+i*.33)%1,g=f<.5?f*2:2-f*2;j.position.x=i<2?.1+g*2.2:2.3-g*2.2});
  pathM.forEach((d,i)=>d.material.emissiveIntensity=.3+Math.max(0,Math.sin(t*4-i*.5))*1.2);ops.forEach((o,i)=>o.rotation.y=Math.sin(t*1.5+i*2)*.6);
  ico.rotation.y=t*.5;ico.rotation.x=t*.3;halo.scale.setScalar(1+Math.sin(t*2)*.08);fls.forEach((p,i)=>p.position.copy(anc[i]).lerp(ai.position,(t*.4+i*.21)%1))}}

/* ---------- edificio (BMS) ---------- */
if(k==='edif'){
 const W=9,D=6,H=1.5,NF=4;R3.ly=4.3;R3.rk=.92;
 const glassM=()=>M(0x8fdcff,{transparent:true,opacity:.14,metalness:.9,roughness:.05,depthWrite:false,flatShading:false});
 const edge=(w,h,d,c,o)=>{const l=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(w,h,d)),new T.LineBasicMaterial({color:c||0x7fe9ff,transparent:true,opacity:o||.75}));return l};
 const tcol=new T.Color(),C1=new T.Color(0x2476ff),C2=new T.Color(0x00e4d7),C3=new T.Color(0xffb86b),C4=new T.Color(0xff5a4e);
 const heat=(v,c)=>{if(v<22.5)c.copy(C1).lerp(C2,Math.max(0,(v-20)/2.5));else if(v<24)c.copy(C2).lerp(C3,(v-22.5)/1.5);else c.copy(C3).lerp(C4,Math.min(1,(v-24)/1.5));return c};
 const base=[22.1,22.6,23.4,22.3],occ=[8,12,16,9];
 const floors=[],cells=[],people=[];
 for(let i=0;i<NF;i++){const g=new T.Group();key(g,'f'+i);
  const slab=B(W,.16,D,0x0b1622);slab.position.y=-.08;g.add(slab);
  const fc=[];for(let cx=0;cx<6;cx++)for(let cz=0;cz<4;cz++){const m=new T.Mesh(new T.PlaneGeometry(1.42,1.42),new T.MeshBasicMaterial({color:0x2476ff,transparent:true,opacity:.78}));m.rotation.x=-PI/2;m.position.set(-W/2+.75+cx*1.5,.012,-D/2+.75+cz*1.5);m.userData.cx=cx;m.userData.cz=cz;g.add(m);fc.push(m)}cells.push(fc);
  [[0,D/2-.02,W,.04],[0,-D/2+.02,W,.04]].forEach(([x,z,w,d])=>{const gl=new T.Mesh(new T.BoxGeometry(w,H-.16,d),glassM());gl.position.set(x,(H-.16)/2,z);g.add(gl)});
  [[W/2-.02,0],[-W/2+.02,0]].forEach(([x,z])=>{const gl=new T.Mesh(new T.BoxGeometry(.04,H-.16,D),glassM());gl.position.set(x,(H-.16)/2,z);g.add(gl)});
  const e=edge(W,H-.16,D,0x7fe9ff,.55);e.position.y=(H-.16)/2;g.add(e);
  for(let m=-3;m<=3;m++){const mu=B(.05,H-.16,.05,0x9fc3e0,{metalness:.6});mu.position.set(m*1.5,(H-.16)/2,D/2);g.add(mu);const mb=mu.clone();mb.position.z=-D/2;g.add(mb)}
  const core=B(1.1,H-.16,1.4,0x22364c);core.position.set(-3.4,(H-.16)/2,0);g.add(core);
  [-.4,1.6].forEach(x=>{const wl=new T.Mesh(new T.BoxGeometry(.05,.75,D*.42),M(0xbfe9ff,{transparent:true,opacity:.25}));wl.position.set(x,.38,-D/2+D*.21);g.add(wl)});
  if(i===0){const desk=B(2,.45,.6,0xe8eef4);desk.position.set(0,.23,1.6);g.add(desk);const can=B(3,.08,1.4,0x2a3b4e);can.position.set(0,1.2,D/2+.7);g.add(can);const door=B(1.4,1.1,.05,0x7fe9ff,{emissive:0x00e4d7,emissiveIntensity:.6,transparent:true,opacity:.6});door.position.set(0,.55,D/2+.03);g.add(door)}
  else{for(let r=0;r<2;r++)for(let c=0;c<5;c++){const d=B(.9,.32,.45,0xdfe7ef);d.position.set(-1.6+c*1.3,.16,.8+r*1.2);g.add(d);const sc=B(.3,.22,.03,0x0b1a2a,{emissive:0x2476ff,emissiveIntensity:.5});sc.position.set(-1.6+c*1.3,.43,.65+r*1.2);g.add(sc)}
   const tbl=C(.55,.55,.3,0xdfe7ef,20);tbl.position.set(1.8,.15,-1.6);g.add(tbl)}
  const sen=S(.07,0x00e4d7,{emissive:0x00e4d7,emissiveIntensity:2});sen.position.set(3.6,H-.3,-2.4);g.add(sen);g.userData.sen=sen;
  const ps=[];for(let p=0;p<occ[i];p++){const pg=new T.Group();pg.add(at(C(.08,.1,.36,0xf2f6fb,8),0,.18,0));pg.add(at(S(.09,0xf2f6fb),0,.46,0));const x=-2.5+Math.random()*6.5,z=-2.6+Math.random()*5.2;pg.position.set(x,0,z);pg.userData.tg=new T.Vector3(x,0,z);pg.userData.w=Math.random()*3;g.add(pg);ps.push(pg)}people.push(ps);
  s.add(g);floors.push(g)}
 /* cubierta */
 const roof=new T.Group();key(roof,'roof');roof.add(at(B(W,.2,D,0x1c2c3d),0,-.1,0));const re=edge(W,.2,D,0x7fe9ff,.5);re.position.y=-.1;roof.add(re);
 const fans=[];[-2.6,-1.1,.4].forEach(x=>{roof.add(at(B(1.2,.7,1.2,0xb9c7d4,{metalness:.5}),x,.35,-1.6));const f=new T.Group();f.position.set(x,.72,-1.6);f.add(B(.9,.03,.12,0x2a3b4e));f.add(at(B(.12,.03,.9,0x2a3b4e),0,0,0));roof.add(f);fans.push(f);roof.add(at(C(.48,.48,.02,0x00e4d7,24,{emissive:0x00e4d7,emissiveIntensity:.4,transparent:true,opacity:.5}),x,.71,-1.6))});
 for(let r=0;r<2;r++)for(let c=0;c<5;c++){const pn=B(.85,.04,.62,0x1d4fa0,{metalness:.7,roughness:.2,emissive:0x0a2a5c,emissiveIntensity:.4});pn.position.set(-.2+c*.92-1.4+2.6,.35,.6+r*.95);pn.rotation.x=-.35;roof.add(pn);roof.add(at(B(.05,.3,.05,0x7d8fa1),-.2+c*.92+1.2,.15,.6+r*.95))}
 const mast=at(C(.04,.04,1.6,0x9fb3c6,6),3.8,.8,-2.4);roof.add(mast);const beacon=S(.1,0xff5a4e,{emissive:0xff5a4e,emissiveIntensity:2});beacon.position.set(3.8,1.65,-2.4);roof.add(beacon);
 s.add(roof);
 /* ascensor */
 const lift=B(.8,.9,1,0x00e4d7,{emissive:0x00e4d7,emissiveIntensity:.5,transparent:true,opacity:.8});s.add(lift);
 /* nodo de IA y flujos de datos */
 const ai=new T.Group();const ico=new T.Mesh(new T.IcosahedronGeometry(.75,1),new T.MeshBasicMaterial({color:0x7fe9ff,wireframe:true,transparent:true,opacity:.8}));ai.add(ico);ai.add(new T.Mesh(new T.SphereGeometry(.32,16,12),new T.MeshBasicMaterial({color:0xbff8ff})));const halo=new T.Mesh(new T.TorusGeometry(1.05,.03,8,48),new T.MeshBasicMaterial({color:0x00e4d7,transparent:true,opacity:.7}));halo.rotation.x=PI/2;ai.add(halo);s.add(ai);
 const lm=new T.LineBasicMaterial({color:0x00e4d7,transparent:true,opacity:.35});const links=[];for(let i=0;i<NF;i++){const lg=new T.BufferGeometry().setFromPoints([V(0,0,0),V(0,1,0)]);const ln=new T.Line(lg,lm);s.add(ln);const pl=[0,1,2].map(()=>{const p=new T.Mesh(new T.SphereGeometry(.07,8,6),new T.MeshBasicMaterial({color:0xbff8ff}));s.add(p);return p});links.push({ln,pl})}
 /* parking y recarga */
 const park=new T.Group();key(park,'park');park.add(at(B(5,.05,8.6,0x1a2836),0,.03,0));for(let j=0;j<5;j++)park.add(at(B(1.6,.02,.05,0xdfe7ef),.9,.07,-3.4+j*1.7));
 const chg=[];const carC=[0x2476ff,0xe8eef4,0x00c2d1,0x9fb3c6,0xffb86b];for(let j=0;j<4;j++){const z=-2.55+j*1.7;const cp=at(B(.25,.8,.25,0xdfe7ef),-.25,.4,z);park.add(cp);const lt=at(B(.27,.12,.27,0x00e4d7,{emissive:0x00e4d7,emissiveIntensity:1.2}),-.25,.72,z);park.add(lt);chg.push(lt);if(j!==2){const cg=carModel(carC[j],1.5);cg.position.set(.95,0,z);park.add(cg)}}
 park.position.set(-9.8,0,-.5);s.add(park);
 road(0,6.8,28,2);road(-6.2,2,1.2,7);for(let x=-12;x<13;x+=2.4)s.add(at(B(1.1,.02,.08,0xdfe7ef),x,.05,6.8));
 [[-12.5,-6],[-12.5,5],[6.5,5],[8.5,-5.5],[11,1],[12,-3],[9.5,4.2],[-6,-6.5],[3,-6.5]].forEach(([x,z],j)=>tree(x,z,1.2+(j%3)*.35));
 const car2=carModel(0xe8eef4,1.5);s.add(car2);
 let off=floors.map(()=>0),hT=0;
 U=(t,dt)=>{const gap=.42+Math.sin(t*.55)*.14,si=R3.si==null?2:R3.si;
  floors.forEach((g,i)=>{const tgt=i===si?1.8:0;off[i]+= (tgt-off[i])*Math.min(1,(dt||.016)*3);g.position.set(off[i],i*(H+gap),0);g.userData.sen.material.emissiveIntensity=1+Math.sin(t*5+i)*1});
  const ry=NF*(H+gap);roof.position.set(si===4?1.8*0:0,ry+(si===4?.5:0),0);
  ai.position.set(0,ry+3.4+Math.sin(t*1.2)*.2,0);ico.rotation.y=t*.5;ico.rotation.x=t*.3;halo.scale.setScalar(1+Math.sin(t*2)*.08);
  links.forEach((L,i)=>{const a=s.worldToLocal(floors[i].userData.sen.getWorldPosition(new T.Vector3())),b=ai.position;const pa=L.ln.geometry.attributes.position;pa.setXYZ(0,a.x,a.y,a.z);pa.setXYZ(1,b.x,b.y,b.z);pa.needsUpdate=true;L.pl.forEach((p,j)=>{const f=((t*.45+j/3+i*.17)%1);p.position.copy(a).lerp(b,f)})});
  fans.forEach((f,j)=>f.rotation.y=t*(6+j));beacon.material.emissiveIntensity=(t%1.4)<.15?3:.3;
  const ly=((Math.sin(t*.35)+1)/2)*(NF-1)*(H+gap);lift.position.set(-3.4+off[Math.round(ly/(H+gap))]*0,ly+.55,0);lift.visible=si>3||Math.abs(Math.round(ly/(H+gap))-si)>0;
  hT+=dt||.016;if(hT>.15||!dt){hT=0;cells.forEach((fc,i)=>fc.forEach(m=>{let v=base[i]-.6+Math.sin(m.userData.cx*1.3+m.userData.cz*.9+t*.4+i)*1.1;if(i===2&&m.userData.cx>=4)v+=1.4+Math.sin(t*1.5)*.3;if(m.userData.cx===0&&m.userData.cz>0&&m.userData.cz<3)v=21.4;heat(v,m.material.color)}))}
  people.forEach(ps=>ps.forEach(p=>{const u=p.userData;if(u.w>0){u.w-=dt||0;return}const d=u.tg.clone().sub(p.position);if(d.length()<.08){u.tg.set(-2.4+Math.random()*6.4,0,-2.5+Math.random()*5);u.w=1+Math.random()*4}else{d.normalize().multiplyScalar((dt||0)*.7);p.position.add(d);p.rotation.y=Math.atan2(d.x,d.z)}}));
  chg.forEach((c,j)=>c.material.emissiveIntensity=j===2?.15:.8+Math.sin(t*3+j)*.6);
  const cf=(t*.05)%1;car2.position.set(-14+cf*28,0,7.3)}}
 return U};
 ORD.forEach((kk,j)=>{const g=new T.Group();g.position.set(POS[j][0],0,POS[j][1]);s.add(g);g.updateMatrixWorld(true);
  const nL=s.children.length;R3.W.U[kk]=buildSec(kk,g);R3.W.O[kk]=g.position.clone();R3.W.LY[kk]=R3.ly;R3.W.RK[kk]=R3.rk;R3.W.SI[kk]=null;
  const ed=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(28,.4,20)),new T.LineBasicMaterial({color:0x00e4d7,transparent:true,opacity:.35}));ed.position.y=-.2;g.add(ed);
  const lb=label(NAME[kk]);lb.position.set(0,.02,11.6);g.add(lb);
  const ls=[];g.traverse(o=>{if(o.isLight){o.userData.i0=o.intensity;ls.push(o)}});R3.W.L[kk]=ls;g.userData.sec=kk});
 /* red de datos entre maquetas, con pulsos de luz */
 const nets=[],pm=new T.MeshBasicMaterial({color:0xbff8ff}),lm=new T.LineBasicMaterial({color:0x00e4d7,transparent:true,opacity:.28});
 const link=(a,b)=>{const A=R3.W.O[a],B=R3.W.O[b];const pts=[];const ax=Math.sign(B.x-A.x),az=Math.sign(B.z-A.z);let P=[];
  if(ax&&!az)P=[new T.Vector3(A.x+ax*14,-.43,A.z),new T.Vector3(B.x-ax*14,-.43,B.z)];else P=[new T.Vector3(A.x,-.43,A.z+az*10),new T.Vector3(B.x,-.43,B.z-az*10)];
  const l=new T.Line(new T.BufferGeometry().setFromPoints(P),lm);s.add(l);const ps=[0,1,2].map(()=>{const m=new T.Mesh(new T.SphereGeometry(.18,8,6),pm);s.add(m);return m});nets.push({P,ps})};
 [['edif','auto'],['auto','ener'],['ener','agro'],['agro','sani'],['sani','indu'],['indu','edif'],['auto','sani']].forEach(p=>link(...p));
 R3.W.net=t=>nets.forEach((n,i)=>n.ps.forEach((p,j)=>{const f=(t*.18+j/3+i*.13)%1;p.position.copy(n.P[0]).lerp(n.P[1],f)}));
 const ring=new T.Mesh(new T.TorusGeometry(.6,.06,8,40),new T.MeshBasicMaterial({color:0x00e4d7}));ring.rotation.x=PI/2;s.add(ring);R3.ring=ring;
 s.updateMatrixWorld(true);
 R3.tr=[];s.traverse(o=>{if(o.isLine||o.isPoints||o.isSprite||o.isInstancedMesh||(o.isMesh&&[].concat(o.material).some(m=>m&&(m.transparent||m.wireframe))))R3.tr.push(o)});
 if(R3.r.capabilities.isWebGL2&&!reduced&&innerWidth>=900){const A={};R3.AO=A;
  A.dm=new T.MeshBasicMaterial({colorWrite:false});A.rd=new T.WebGLRenderTarget(4,4);A.rd.depthTexture=new T.DepthTexture();A.rd.depthTexture.type=T.UnsignedIntType;A.ra=new T.WebGLRenderTarget(4,4);
  A.cam=new T.OrthographicCamera(-1,1,1,-1,0,1);const qg=new T.PlaneGeometry(2,2),VS='varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}';
  A.mA=new T.ShaderMaterial({uniforms:{tD:{value:A.rd.depthTexture},cn:{value:.4},cf:{value:700},rs:{value:new T.Vector2()},py:{value:1},px0:{value:1}},vertexShader:VS,fragmentShader:`#include <packing>
uniform sampler2D tD;uniform float cn,cf,py,px0;uniform vec2 rs;varying vec2 vU;
vec3 VP(vec2 u){float z=perspectiveDepthToViewZ(texture2D(tD,u).x,cn,cf);vec2 nd=u*2.-1.;return vec3(nd.x*-z/px0,nd.y*-z/py,z);}
void main(){vec3 p=VP(vU);if(-p.z>cf*.85){gl_FragColor=vec4(0.);return;}
vec2 tx=1./rs;vec3 pr=VP(vU+vec2(tx.x,0.)),pl=VP(vU-vec2(tx.x,0.)),pu=VP(vU+vec2(0.,tx.y)),pd=VP(vU-vec2(0.,tx.y));
vec3 dx=abs(pr.z-p.z)<abs(p.z-pl.z)?pr-p:p-pl,dy=abs(pu.z-p.z)<abs(p.z-pd.z)?pu-p:p-pd,n=normalize(cross(dx,dy));
float a=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)*6.2832,ao=0.,rad=.9,R=rad*py*.5/(-p.z);
for(int i=0;i<12;i++){float fi=float(i),r=R*(.15+.85*fract(fi*.618+.31)),t=a+fi*2.39996;vec2 o=vec2(cos(t),sin(t)*rs.x/rs.y)*r;
 vec3 v=VP(vU+o)-p;float vv=dot(v,v);ao+=max(0.,dot(v,n)-.02)/(vv+.04)*(1.-smoothstep(rad*rad,4.*rad*rad,vv));}
gl_FragColor=vec4(clamp(ao*.32/12.*3.,0.,1.),0.,0.,1.);}`,depthTest:false,depthWrite:false});
  A.mC=new T.ShaderMaterial({uniforms:{tA:{value:A.ra.texture},rs:{value:new T.Vector2()}},vertexShader:VS,fragmentShader:`uniform sampler2D tA;uniform vec2 rs;varying vec2 vU;
void main(){float a=0.;for(int x=-2;x<=2;x++)for(int y=-2;y<=2;y++)a+=texture2D(tA,vU+vec2(float(x),float(y))*1.5/rs).x;a/=25.;
vec2 c=vU-.5;float v=1.-smoothstep(.45,.95,length(c*vec2(1.,.85)))*.38;
gl_FragColor=vec4(vec3((1.-a*.9)*v),1.);}`,transparent:true,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendSrc:T.DstColorFactor,blendDst:T.ZeroFactor,blendEquation:T.AddEquation});
  A.qA=new T.Mesh(qg,A.mA);A.qC=new T.Mesh(qg,A.mC);A.qA.frustumCulled=A.qC.frustumCulled=false;A.v=new T.Vector2();
  A.render=(sc,cm)=>{const r=R3.r;r.getDrawingBufferSize(A.v);const w=Math.max(4,A.v.x>>1),h=Math.max(4,A.v.y>>1);if(A.rd.width!==w||A.rd.height!==h){A.rd.setSize(w,h);A.ra.setSize(w,h)}
   A.mA.uniforms.rs.value.set(w,h);A.mA.uniforms.cf.value=cm.far;A.mA.uniforms.cn.value=cm.near;A.mA.uniforms.py.value=cm.projectionMatrix.elements[5];A.mA.uniforms.px0.value=cm.projectionMatrix.elements[0];A.mC.uniforms.rs.value.set(w,h);
   R3.tr.forEach(o=>{o.userData.v0=o.visible;o.visible=false});const fg=sc.fog,en=sc.environment;sc.overrideMaterial=A.dm;sc.fog=null;r.setRenderTarget(A.rd);r.render(sc,cm);sc.overrideMaterial=null;sc.fog=fg;R3.tr.forEach(o=>o.visible=o.userData.v0);
   r.setRenderTarget(A.ra);r.render(A.qA,A.cam);r.setRenderTarget(null);r.render(sc,cm);const ac=r.autoClear;r.autoClear=false;r.render(A.qC,A.cam);r.autoClear=ac}}
 }
/* vuelo de cámara entre maquetas (como los capítulos del reel, pero en tiempo real) */
const prev=R3.wk,wasOv=R3.ov;R3.wk=k;R3.ov=false;
R3.si=R3.W.SI[k];R3.ly=R3.W.LY[k];R3.rk=R3.W.RK[k];
const O=R3.W.O[k],lk1=new T.Vector3(O.x,R3.ly||.5,O.z);
if(prev&&(prev!==k||wasOv)&&R3.lk&&!reduced){R3.fly={from:prev,t0:performance.now(),dur:2600,p0:R3.cam.position.clone(),l0:R3.lk.clone()};R3.wfrom=prev}else R3.fly=null;
R3.lk=lk1;
R3.upd=(t,dt)=>{const W=R3.W;W.SI[R3.wk]=R3.si;W.U[R3.wk](t,dt);if(R3.fly&&R3.fly.from&&R3.fly.from!==R3.wk){const si=R3.si;R3.si=W.SI[R3.fly.from];W.U[R3.fly.from](t,dt);R3.si=si}W.net(t)};
size3();sel3(SCN[k].sel,1);
document.querySelectorAll('.fb[data-x]').forEach(b=>b.addEventListener('click',()=>sel3(+b.dataset.x)));
cancelAnimationFrame(R3.raf);let last=performance.now(),t=0;const loop=now=>{if(R3.k!==k||!document.querySelector('#tv3'))return;R3.raf=requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;if(!R3.vis||document.hidden)return;t+=dt;frame3(t,dt)};
if(reduced)frame3(3,0);else R3.raf=requestAnimationFrame(loop);
}
function size3(){if(!R3.host)return;const w=R3.host.clientWidth,h=R3.host.clientHeight;if(!w)return;R3.r.setSize(w,h);R3.cam.aspect=w/h;R3.cam.updateProjectionMatrix();R3.rad=w/h<1.1?34:w/h<1.6?28:24}
function frame3(t,dt){R3.t=t;
 R3.upd(t,dt);const T=THREE,O=R3.W.O[R3.wk];if(!R3.lk)R3.lk=new T.Vector3(O.x,R3.ly||.5,O.z);const tg=new T.Vector3(O.x,R3.ly||.5,O.z);if(R3.fc)tg.lerp(R3.fc,.5);R3.lk.lerp(tg,dt?Math.min(1,dt*1.6):1);
 const a=.55+Math.sin(t*.12)*.3+R3.drag,r=(R3.rad||27)*(R3.rk||1)*.9,P=new T.Vector3(O.x+(R3.lk.x-O.x)*.6+Math.sin(a)*r,r*.62,O.z+(R3.lk.z-O.z)*.6+Math.cos(a)*r),L=R3.lk.clone();if(R3.ov){const asp=R3.cam.aspect||1.6,R=(R3.rad||27)*(asp<1.1?2.6:asp<1.6?4.1:3.5),b=(asp<1.1?1.5:.12)+Math.sin(t*.08)*.1+R3.drag;L.set(0,0,0);P.set(Math.sin(b)*R,R*.8,Math.cos(b)*R)}
 let lift=0;if(R3.fly){const f=R3.fly,p=Math.min(1,(performance.now()-f.t0)/f.dur),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;lift=Math.sin(Math.PI*e)*Math.max(10,f.p0.distanceTo(P)*.32);P.lerpVectors(f.p0,P,e);P.y+=lift;L.lerpVectors(f.l0,L,e);if(p>=1)R3.fly=null}
 R3.cam.position.copy(P);R3.cam.lookAt(L);const cd=P.distanceTo(L);R3.scene.fog.near=cd*.9+lift*.5;R3.scene.fog.far=cd*(R3.ov?1.6:2.1)+lift*2;
 if(R3.dl){R3.dl.target.position.set(L.x,0,L.z);R3.dl.position.set(L.x+9,16,L.z+10)}
 const pulse=.55+Math.sin(t*4)*.35;R3.sel.forEach(m=>{m.material.emissiveIntensity=pulse});
 if(R3.ringT){R3.ring.position.set(R3.ringT.x,R3.ringT.y+.5+Math.sin(t*3)*.15,R3.ringT.z);R3.ring.rotation.z=t}
 if(R3.AO&&!R3.noAO)R3.AO.render(R3.scene,R3.cam);else R3.r.render(R3.scene,R3.cam)}
function gauge3(K,k,i){let sd=(k.charCodeAt(0)*17+i*53)%991;const r=()=>{sd=(sd*9301+49297)%233280;return sd/233280};const C=['#00e4d7','#2476ff','#7fb6ff','#00e4d7'];
 return '<div class="gk">'+K.map((v,j)=>{const al=/aviso|retenidas|con defecto|con suciedad/.test(v[1])&&v[0]!=='0',n=parseFloat(v[0].replace(',','.'))||0;let f;
  if(/aviso/.test(v[1]))f=n?Math.min(1,.3+n*.2):.03;else if(/%/.test(v[0]))f=n/100;else if(/°C/.test(v[0]))f=(n-10)/25;else if(/^\d+\/\d+/.test(v[0])){const a=v[0].split('/');f=a[0]/parseFloat(a[1])}else f=.45+r()*.4;
  f=Math.max(.03,Math.min(1,f));const mu=v[0].match(/^(\D{0,2}[\d.,\/:]+)\s+(.+)$/),num=mu?mu[1]:v[0],un=mu?mu[2]:'';const R=30,L=2*Math.PI*R*.75,c=al?'#ffb86b':C[j%4];
  return `<div><span class="gw"><svg viewBox="0 0 80 72" aria-hidden="true"><circle cx="40" cy="40" r="${R}" fill="none" stroke="#ffffff14" stroke-width="7" stroke-linecap="round" stroke-dasharray="${L.toFixed(1)} 999" transform="rotate(135 40 40)"/><circle class="arc3" cx="40" cy="40" r="${R}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${L.toFixed(1)} 999" stroke-dashoffset="${L.toFixed(1)}" data-o="${(L*(1-f)).toFixed(1)}" transform="rotate(135 40 40)" style="filter:drop-shadow(0 0 5px ${c})"/></svg><b class="${al?'al':''}"><span class="cu${num.length>4?' lg':''}" data-v="${num}">${num}</span>${un?`<small>${un}</small>`:''}</b></span>${v[1]}</div>`}).join('')+'</div>'}
function bars3(k,i){let sd=(k.charCodeAt(0)*31+i*97)%997;const r=()=>{sd=(sd*9301+49297)%233280;return sd/233280};let y=.5,s='';for(let j=0;j<22;j++){y=Math.max(.12,Math.min(.95,y+(r()-.5)*.3));s+=`<i data-h="${(y*100).toFixed(0)}"${j===21?' class="now"':''}></i>`}return `<div class="bc3">${s}</div><div class="ax3"><span>-24 h</span><span>-12 h</span><span>ahora</span></div>`}
function anim3(el){if(!el)return;const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
 el.querySelectorAll('.cu').forEach(b=>{const v=b.dataset.v,m=v.match(/^([^\d]*)(\d{1,3}(?:\.\d{3})+|\d+(?:,\d+)?)(.*)$/);if(!m||/:/.test(v)||red)return;const th=/\./.test(m[2]),t=parseFloat(m[2].replace(/\./g,'').replace(',','.')),dec=(m[2].split(',')[1]||'').length,s0=performance.now();
  (function f(now){const p=Math.min(1,(now-s0)/2600),e=1-Math.pow(1-p,3);let s=(t*e).toFixed(dec).replace('.',',');if(th)s=s.replace(/\B(?=(\d{3})+(?!\d))/g,'.');b.textContent=m[1]+s+m[3];if(p<1)requestAnimationFrame(f);else b.textContent=v})(s0)});
 requestAnimationFrame(()=>requestAnimationFrame(()=>{el.querySelectorAll('.arc3').forEach(a=>a.style.strokeDashoffset=a.dataset.o);el.querySelectorAll('.bc3 i').forEach((b,j)=>{b.style.transitionDelay=red?'0s':(j*90)+'ms';b.style.height=b.dataset.h+'%'})}))}
function spark3(k,i){let sd=(k.charCodeAt(0)*31+i*97)%997;const r=()=>{sd=(sd*9301+49297)%233280;return sd/233280};const n=24,v=[];let y=.5;for(let j=0;j<n;j++){y=Math.max(.12,Math.min(.88,y+(r()-.5)*.28));v.push(y)}const P=v.map((y,j)=>`${(j/(n-1)*300).toFixed(1)},${(70-y*60).toFixed(1)}`).join(' ');return `<svg viewBox="0 0 300 74" preserveAspectRatio="none"><defs><linearGradient id="spg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#00e4d7" stop-opacity=".35"/><stop offset="1" stop-color="#00e4d7" stop-opacity="0"/></linearGradient></defs><polygon points="0,74 ${P} 300,74" fill="url(#spg)"/><polyline points="${P}" fill="none" stroke="#00e4d7" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`}
function sel3(i,auto){const T=THREE,d=SCN[R3.k],x=d.it[i];R3.si=i;R3.last=performance.now();if(!auto)R3.pause=performance.now()+15000;if(R3.host)R3.host.closest('.t3').classList.toggle('paused',!auto);R3.sel.forEach(m=>{m.material.emissive.setHex(m.userData.e0);m.material.emissiveIntensity=m.userData.ei0});R3.sel=[];
 const keys=K3[R3.k][i],box=new T.Box3();keys.forEach(kk=>(R3.groups[kk]||[]).forEach(g=>{box.expandByObject(g);g.traverse(o=>{if(o.isMesh&&o.material&&o.material.emissive){if(o.userData.e0===undefined){o.userData.e0=o.material.emissive.getHex();o.userData.ei0=o.material.emissiveIntensity}o.material.emissive.setHex(0x00b8ad);R3.sel.push(o)}})}));
 if(!box.isEmpty()){const c=box.getCenter(new T.Vector3());R3.fc=c.clone();R3.ringT=new T.Vector3(c.x,box.max.y,c.z);const sz=box.getSize(new T.Vector3());R3.ring.scale.setScalar(Math.max(.6,Math.min(2.2,Math.max(sz.x,sz.z)*.35)))}
 document.querySelectorAll('.fb[data-x]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.x===i));{const fb=document.querySelector('.fb[data-x="'+i+'"]'),c=fb&&fb.parentNode;if(c&&c.scrollWidth>c.clientWidth)c.scrollTo({left:fb.offsetLeft-c.offsetLeft-c.clientWidth/2+fb.offsetWidth/2,behavior:'smooth'})}
 document.querySelector('#sstat').innerHTML=`<b>${x[0]}</b><span>${x[1]}</span>${gauge3(x[3],R3.k,i)}<div class="spark"><div><b>Tendencia</b><span>últimas 24 h</span></div>${bars3(R3.k,i)}</div><div class="ev"><time>Decisión de la IA · ahora</time>${x[4]}</div>`;anim3(document.querySelector('#sstat'));
 if(reduced&&R3.upd)frame3(3,0)}

/* sectors */
const SEC={
auto:['Automoción','Cadenas de suministro exigentes, calidad al milímetro y mucha documentación técnica.',[['Inspección visual de calidad','Visión artificial que detecta defectos en línea antes de que la pieza avance.'],['Mantenimiento predictivo','Avisos de avería a partir de vibración, temperatura y consumo de las máquinas.'],['Pedidos y proveedores','Lectura automática de pedidos, albaranes y EDI con conciliación en el ERP.'],['Asistente técnico','Respuestas para taller y postventa a partir de manuales y fichas técnicas.']]],
ener:['Energía','Activos distribuidos, datos de contadores en tiempo real y una regulación que cambia rápido.',[['Previsión de demanda y generación','Modelos que anticipan consumo y producción renovable por hora.'],['Detección de anomalías','Alertas tempranas en contadores, inversores y subestaciones.'],['Facturación y reclamaciones','Clasificación y respuesta de reclamaciones con revisión humana.'],['Mantenimiento de instalaciones','Planificación de intervenciones según riesgo y disponibilidad de equipos.']]],
agro:['Agroalimentario','Decisiones que dependen del clima, del campo y de una trazabilidad cada vez más estricta.',[['Previsión de cosecha','Estimación de rendimiento con datos de clima, suelo e imágenes.'],['Riego y fertilización','Recomendaciones por parcela a partir de sensores y previsión meteorológica.'],['Trazabilidad y certificaciones','Registro automático de lotes, tratamientos y documentación para auditorías.'],['Gestión documental de ayudas','Preparación y control de expedientes y justificaciones.']]],
sani:['Sanitario','Profesionales con poco tiempo, datos muy sensibles y procesos que no pueden fallar.',[['Citas y listas de espera','Asignación de huecos y recordatorios que reducen ausencias.'],['Informes clínicos','Extracción y codificación de datos de informes para gestión y calidad.'],['Asistente de protocolos','Consultas sobre procedimientos internos con la fuente citada.'],['Previsión de ocupación','Anticipación de camas, quirófanos y personal necesario.']]],
indu:['Industria y logística','Inventarios, rutas y plantas donde cada minuto parado cuesta dinero.',[['Optimización de rutas','Planificación diaria de repartos según pedidos, tráfico y capacidad.'],['Previsión de inventario','Reposición automática ajustada a la demanda prevista.'],['Documentación de envíos','Lectura de albaranes, CMR y facturas sin teclear datos.'],['Eficiencia de planta','Análisis de paradas y rendimiento de líneas con recomendaciones.']]],
edif:['Gestión integral de edificios (BMS)','Creamos maquetas 3D de tus edificios y centros de trabajo: un gemelo digital donde ves y controlas climatización, iluminación, energía, accesos y mantenimiento, planta a planta.',[['Maqueta 3D navegable','Cada planta, zona y equipo en un modelo 3D con su estado en tiempo real.'],['Climatización e iluminación con IA','Ajuste automático según ocupación, previsión meteorológica y tarifas.'],['Mantenimiento predictivo','Órdenes de trabajo automáticas cuando un equipo se desvía de lo normal.'],['Energía y sostenibilidad','Consumos y emisiones listos para auditorías e informes ESG.']]]};
let curS='auto';
const showS=k=>{curS=k;const d=SEC[k];document.querySelector('#spanel').innerHTML=`<h3>${d[0]}</h3><p>${d[1]}</p>${window.THREE?SCENE3(k):(k==='edif'?TWIN():SCENE(k))}<div class="uc">${d[2].map((u,i)=>`<div style="animation-delay:${i*60}ms"><b>${u[0]}</b><span>${u[1]}</span></div>`).join('')}</div>`;document.querySelectorAll('.sb').forEach(b=>b.setAttribute('aria-selected',b.dataset.s===k));document.querySelector('#spanel').setAttribute('aria-labelledby','s-'+k);scK='';R3.k='';if(window.THREE)initScene3(k);else if(k==='edif')initTwin();else initScene(k)};
document.querySelectorAll('.sb').forEach(b=>b.addEventListener('click',()=>showS(b.dataset.s)));
document.querySelector('.sbtns').addEventListener('keydown',e=>{const ks=Object.keys(SEC),i=ks.indexOf(curS);if(e.key==='ArrowDown'||e.key==='ArrowRight'||e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();const n=ks[(i+(e.key==='ArrowDown'||e.key==='ArrowRight'?1:ks.length-1))%ks.length];showS(n);document.querySelector('#s-'+n).focus()}});
showS('edif');




/* enlaces directos a cada sector (#sector-…) */
{const MAPS={'sector-edificios':'edif','sector-automocion':'auto','sector-energia':'ener','sector-agro':'agro','sector-sanitario':'sani','sector-industria':'indu'};
 const chk=()=>{const hh=HASH(),k=Object.prototype.hasOwnProperty.call(MAPS,hh)?MAPS[hh]:null;if(!k)return;const pg=document.querySelector('.page[data-page=sectores]');
  document.querySelectorAll('.page').forEach(p=>p.hidden=p!==pg);document.body.dataset.page='sectores';document.title='IA por sectores: edificios, industria y más | AnalytIA';
  document.querySelectorAll('#links a').forEach(a=>{const on=a.getAttribute('href')==='#sectores';a.classList.toggle('cur',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  showS(k);requestAnimationFrame(()=>{dispatchEvent(new Event('resize'));const t=document.querySelector('#s-'+k);goY(document.querySelector('.secs'),true);t.focus({preventScroll:true})})};
 addEventListener('hashchange',()=>setTimeout(chk,0));setTimeout(chk,0)}

/* quantum computer scene */
(function(){const host=document.querySelector('#qviz');if(!window.THREE||!host||host.dataset.anim)return;/* si #qviz lleva data-anim, la escena la pinta js/cuantico-anim.js */const T=THREE,PI=Math.PI;
const r=new T.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.outputEncoding=T.sRGBEncoding;r.domElement.className='qcv';host.prepend(r.domElement);
const sc=new T.Scene();sc.fog=new T.Fog(0x02112a,10,30);const cam=new T.PerspectiveCamera(50,1,.1,100);
sc.add(new T.HemisphereLight(0x6fb8ff,0x020a18,.45));sc.add(new T.AmbientLight(0x1a3f78,.25));
const pl=new T.PointLight(0xdff6ff,2.4,22);pl.position.set(0,6.3,1.5);sc.add(pl);const pl2=new T.PointLight(0x2f8cff,.9,20);pl2.position.set(0,1,6);sc.add(pl2);
/* textura de brillo */
const gc=document.createElement('canvas');gc.width=gc.height=128;const gx=gc.getContext('2d'),gg=gx.createRadialGradient(64,64,0,64,64,64);gg.addColorStop(0,'rgba(255,255,255,1)');gg.addColorStop(.25,'rgba(190,240,255,.55)');gg.addColorStop(1,'rgba(40,120,255,0)');gx.fillStyle=gg;gx.fillRect(0,0,128,128);const gtex=new T.CanvasTexture(gc);
const glow=(c,sx,sy,o)=>{const s=new T.Sprite(new T.SpriteMaterial({map:gtex,color:c,transparent:true,opacity:o==null?1:o,blending:T.AdditiveBlending,depthWrite:false,fog:false}));s.scale.set(sx,sy,1);return s};
const M=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,metalness:.75,roughness:.28},o||{}));
const B=(c,o)=>new T.MeshBasicMaterial(Object.assign({color:c},o||{}));
/* sala */
const room=new T.Group();sc.add(room);
const panelMat=new T.MeshStandardMaterial({color:0x082650,metalness:.4,roughness:.55,emissive:0x020b1f,side:T.DoubleSide});
const seam=new T.LineBasicMaterial({color:0x3f8cff,transparent:true,opacity:.4});
const wall=(w,h,cols,rows)=>{const g=new T.Group();g.add(new T.Mesh(new T.PlaneGeometry(w,h),panelMat));const pts=[];for(let i=0;i<=cols;i++){const x=-w/2+i*w/cols;pts.push(x,-h/2,.01,x,h/2,.01)}for(let j=0;j<=rows;j++){const y=-h/2+j*h/rows;pts.push(-w/2,y,.01,w/2,y,.01)}const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.add(new T.LineSegments(lg,seam));return g};
const FY=-3.2,CY=7.6,WX=9.5,BZ=-9;
const back=wall(19,CY-FY,10,5);back.position.set(0,(CY+FY)/2,BZ);room.add(back);
[-1,1].forEach(sd=>{const w=wall(22,CY-FY,11,5);w.rotation.y=-sd*PI/2;w.position.set(sd*WX,(CY+FY)/2,BZ+11);room.add(w);
 /* tubos de luz en las paredes */
 [[-5,4.2],[1,5.4],[-1.5,.6]].forEach(([z,y],k)=>{const bar=new T.Mesh(new T.BoxGeometry(.09,.09,3.4),B(0xe8fbff));bar.position.set(sd*(WX-.08),y,z);bar.rotation.x=(k%2?-.12:.1);room.add(bar);const gl=glow(0x6fd8ff,3.6,.7,.6);gl.position.copy(bar.position);gl.position.x-=sd*.2;room.add(gl)})});
const ceil=wall(19,22,10,11);ceil.rotation.x=PI/2;ceil.position.set(0,CY,BZ+11);room.add(ceil);
const floor=wall(19,22,10,11);floor.rotation.x=-PI/2;floor.position.set(0,FY,BZ+11);room.add(floor);
/* vigas del techo hacia el centro */
[[-9,-9],[9,-9],[-9,11],[9,11],[0,-9],[-9,1],[9,1]].forEach(([x,z])=>{const len=Math.hypot(x,z);const bm=new T.Mesh(new T.BoxGeometry(.55,.3,len),M(0x1a4f93,{emissive:0x0b2c5c,metalness:.5}));bm.position.set(x/2,CY-.2,z/2);bm.lookAt(0,CY-.2,0);room.add(bm)});
/* ordenador cuántico */
const qc=new T.Group();sc.add(qc);const TOP=6.1;
const mount=new T.Mesh(new T.CylinderGeometry(.55,.7,CY-TOP,24),M(0x9cc8ef));mount.position.y=(CY+TOP)/2;qc.add(mount);
const ringL=new T.Mesh(new T.TorusGeometry(2.55,.16,16,90),B(0xf4feff));ringL.rotation.x=PI/2;ringL.position.y=TOP+.45;qc.add(ringL);
const ringH=glow(0x9fe8ff,8,2.6,.8);ringH.position.y=TOP+.4;qc.add(ringH);
const ringH2=new T.Mesh(new T.TorusGeometry(2.55,.55,16,90),B(0x6fd8ff,{transparent:true,opacity:.18,blending:T.AdditiveBlending,depthWrite:false}));ringH2.rotation.x=PI/2;ringH2.position.y=TOP+.45;qc.add(ringH2);
const top=new T.Mesh(new T.CylinderGeometry(2.0,2.0,.45,64),M(0xe3f2ff,{emissive:0x0d3466}));top.position.y=TOP;qc.add(top);
const topR=new T.Mesh(new T.TorusGeometry(2.0,.05,8,64),B(0xbff8ff));topR.rotation.x=PI/2;topR.position.y=TOP-.22;qc.add(topR);
for(let k=0;k<16;k++){const a=k/16*PI*2;const bolt=new T.Mesh(new T.SphereGeometry(.07,8,6),B(0xdff6ff));bolt.position.set(Math.cos(a)*1.75,TOP+.24,Math.sin(a)*1.75);qc.add(bolt)}
const tiers=[[1.55,4.6],[1.45,3.3],[1.32,2.0],[1.2,.8]];
const wireMat=B(0x9fe8ff),rodMat=M(0xcfe8ff,{emissive:0x1a4f8f,emissiveIntensity:.8});
/* haz de cables entre la placa superior y el primer nivel */
for(let k=0;k<26;k++){const a=k/26*PI*2,r0=1.6,r1=.5+Math.random()*.8;const c=new T.CubicBezierCurve3(new T.Vector3(Math.cos(a)*r0,TOP-.2,Math.sin(a)*r0),new T.Vector3(Math.cos(a)*r0,TOP-.8,Math.sin(a)*r0),new T.Vector3(Math.cos(a)*r1,tiers[0][1]+.8,Math.sin(a)*r1),new T.Vector3(Math.cos(a)*r1,tiers[0][1]+.1,Math.sin(a)*r1));qc.add(new T.Mesh(new T.TubeGeometry(c,20,.025,5),k%3?rodMat:wireMat))}
tiers.forEach(([rad,y],i)=>{const d=new T.Mesh(new T.CylinderGeometry(rad,rad,.14,56),M(0xd6ebff,{emissive:0x0e3a70}));d.position.y=y;qc.add(d);const rim=new T.Mesh(new T.TorusGeometry(rad,.035,8,64),B(0xbff8ff));rim.rotation.x=PI/2;rim.position.y=y-.07;qc.add(rim);
 if(i<tiers.length-1){const ny=tiers[i+1][1],h=y-ny;
  for(let k=0;k<18;k++){const a=k/18*PI*2,rr=rad*.88;const rod=new T.Mesh(new T.CylinderGeometry(.03,.03,h,6),k%4?rodMat:wireMat);rod.position.set(Math.cos(a)*rr,ny+h/2,Math.sin(a)*rr);qc.add(rod)}
  for(let k=0;k<5;k++){const a=k/5*PI*2+.3,rr=rad*.5;const can=new T.Mesh(new T.CylinderGeometry(.16,.16,h*.8,16),M(0xe8f4ff,{emissive:0x12406f}));can.position.set(Math.cos(a)*rr,ny+h/2,Math.sin(a)*rr);qc.add(can);const cr=new T.Mesh(new T.TorusGeometry(.17,.025,6,20),wireMat);cr.rotation.x=PI/2;cr.position.copy(can.position);cr.position.y+=h*.25;qc.add(cr)}
  if(i===1){const pts=[];for(let j=0;j<=160;j++){const f=j/160,a=f*PI*2*9;pts.push(new T.Vector3(Math.cos(a)*.42,y-.15-f*(h-.3),Math.sin(a)*.42))}qc.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),400,.035,6),wireMat))}
  else{const core=new T.Mesh(new T.CylinderGeometry(.3,.3,h,20),M(0xe8f4ff,{emissive:0x1b5c9c}));core.position.y=ny+h/2;qc.add(core)}}});
/* conectores colgantes */
const by=tiers[3][1];for(let k=0;k<6;k++){const a=k/6*PI*2,rr=.75;const x=Math.cos(a)*rr,z=Math.sin(a)*rr;const s=new T.Mesh(new T.CylinderGeometry(.08,.08,1.1,8),rodMat);s.position.set(x,by-.6,z);qc.add(s);const bx=new T.Mesh(new T.BoxGeometry(.28,.22,.28),M(0xe3f2ff,{emissive:0x12406f}));bx.position.set(x,by-.95,z);qc.add(bx)}
for(let k=0;k<3;k++){const u=new T.Mesh(new T.TorusGeometry(.32,.04,8,24,PI),wireMat);u.rotation.z=PI;u.rotation.y=k/3*PI;u.position.y=by-1.25;qc.add(u)}
const chip=new T.Mesh(new T.BoxGeometry(.55,.14,.55),B(0x9ff3ff));chip.position.y=by-1.75;qc.add(chip);const chipG=glow(0x00e4d7,2.2,2.2,.9);chipG.position.y=by-1.75;qc.add(chipG);
/* esferas de Bloch holográficas */
const fres=new T.ShaderMaterial({uniforms:{c1:{value:new T.Color(0x1f6dff)},c2:{value:new T.Color(0xaef4ff)}},vertexShader:'varying vec3 vN;varying vec3 vV;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',fragmentShader:'uniform vec3 c1;uniform vec3 c2;varying vec3 vN;varying vec3 vV;void main(){float f=pow(1.-abs(dot(vN,vV)),2.4);vec3 c=mix(c1,c2,f);gl_FragColor=vec4(c,.10+f*.85);}',transparent:true,blending:T.AdditiveBlending,depthWrite:false});
const bloch=(R,seed)=>{const g=new T.Group();let sd=seed;const rnd=()=>{sd=(sd*9301+49297)%233280;return sd/233280};
 g.add(new T.Mesh(new T.SphereGeometry(R,48,32),fres));
 g.add(new T.Mesh(new T.SphereGeometry(R*1.001,28,18),B(0x7fd8ff,{wireframe:true,transparent:true,opacity:.07,blending:T.AdditiveBlending,depthWrite:false})));
 const lp=[],dp=[],pts=[];for(let i=0;i<16;i++){const v=new T.Vector3(rnd()-.5,rnd()-.5,rnd()-.5).normalize().multiplyScalar(R*(.82+rnd()*.15));pts.push(v);lp.push(0,0,0,v.x,v.y,v.z);dp.push(v.x,v.y,v.z)}
 for(let i=0;i<6;i++){const a=pts[i],b=pts[(i*5+3)%16];lp.push(a.x,a.y,a.z,b.x,b.y,b.z)}
 const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(lp,3));g.add(new T.LineSegments(lg,new T.LineBasicMaterial({color:0xbff8ff,transparent:true,opacity:.75,blending:T.AdditiveBlending,depthWrite:false})));
 const pg=new T.BufferGeometry();pg.setAttribute('position',new T.Float32BufferAttribute(dp,3));g.add(new T.Points(pg,new T.PointsMaterial({map:gtex,color:0xe6fdff,size:.32,transparent:true,blending:T.AdditiveBlending,depthWrite:false})));
 const el=new T.Mesh(new T.TorusGeometry(R*.96,.018,6,96),B(0xbff8ff,{transparent:true,opacity:.85,blending:T.AdditiveBlending,depthWrite:false}));el.rotation.set(rnd()*PI,rnd()*PI,0);el.scale.set(1,.62,1);g.add(el);
 const eq=new T.Mesh(new T.TorusGeometry(R*.99,.012,6,96),B(0x7fd8ff,{transparent:true,opacity:.5,blending:T.AdditiveBlending,depthWrite:false}));eq.rotation.x=PI/2;g.add(eq);
 const vec=new T.Group();const sh=new T.Mesh(new T.CylinderGeometry(.03,.03,R*.85,8),B(0xffffff));sh.position.y=R*.425;vec.add(sh);const tip=new T.Mesh(new T.ConeGeometry(.1,.26,12),B(0x7ff6ee));tip.position.y=R*.9;vec.add(tip);g.add(vec);
 const cg=glow(0x7fe9ff,R*1.1,R*1.1,.8);g.add(cg);const og=glow(0x2f8cff,R*3.2,R*3.2,.35);g.add(og);
 g.userData.vec=vec;g.userData.el=el;sc.add(g);return g};
const b1=bloch(1.55,7),b2=bloch(1.35,41);
/* enlaces de energía entre el ordenador y cada qubit */
const UP=new T.Vector3(0,1,0);
const mkLink=()=>{const g=new T.Group();const core=new T.Mesh(new T.CylinderGeometry(.045,.045,1,8,1,true),B(0xeafdff,{transparent:true,opacity:.95,blending:T.AdditiveBlending,depthWrite:false}));const aura=new T.Mesh(new T.CylinderGeometry(.2,.2,1,12,1,true),B(0x3fa8ff,{transparent:true,opacity:.32,blending:T.AdditiveBlending,depthWrite:false}));g.add(core,aura);const ps=[];for(let k=0;k<4;k++){const sp=glow(0xbff8ff,.75,.75,1);g.add(sp);ps.push(sp)}const port=glow(0x7fe9ff,1.1,1.1,.95);g.add(port);sc.add(g);return {g,core,aura,ps,port}};
const L1=mkLink(),L2=mkLink();const va=new T.Vector3(),vb=new T.Vector3(),vd=new T.Vector3(),vm=new T.Vector3();
const linkUpd=(L,b,R,i)=>{vd.set(b.position.x,0,b.position.z).normalize();const y=Math.max(1.3,Math.min(4.3,b.position.y));va.set(vd.x*1.4,y,vd.z*1.4);vb.copy(b.position);vm.subVectors(vb,va);const len=vm.length()-R*b.scale.x*.98;if(len<=.05){L.g.visible=false;return}L.g.visible=true;vm.normalize();vb.copy(va).addScaledVector(vm,len);
 [L.core,L.aura].forEach(m=>{m.position.copy(va).lerp(vb,.5);m.scale.set(1,len,1);m.quaternion.setFromUnitVectors(UP,vm)});
 L.ps.forEach((sp,k)=>{const f=((t*.55+k/4+i*.13)%1);sp.position.copy(va).lerp(vb,i?1-f:f);sp.material.opacity=Math.sin(f*PI)});L.port.position.copy(va);L.aura.material.opacity=.22+Math.sin(t*4+i)*.08};
const dust=new T.BufferGeometry(),dq=[];for(let i=0;i<260;i++)dq.push((Math.random()-.5)*18,Math.random()*10-3,(Math.random()-.5)*16);dust.setAttribute('position',new T.Float32BufferAttribute(dq,3));const dm=new T.Points(dust,new T.PointsMaterial({map:gtex,color:0x9fe8ff,size:.12,transparent:true,opacity:.8,blending:T.AdditiveBlending,depthWrite:false}));sc.add(dm);
let vis=false,t=0,last=performance.now();new IntersectionObserver(es=>{vis=es[0].isIntersecting}).observe(host);
let D=12.5;const size=()=>{const w=host.clientWidth,h=host.clientHeight;if(!w)return;r.setSize(w,h);cam.aspect=w/h;cam.fov=cam.aspect<1?58:50;D=cam.aspect<1?10.2:12.5;cam.updateProjectionMatrix()};const qro=new ResizeObserver(size);qro.observe(host);size();
const draw=()=>{const a=Math.sin(t*.12)*.22;cam.position.set(Math.sin(a)*D,-.4,Math.cos(a)*D);cam.lookAt(0,2.7,0);qc.rotation.y=t*.08;
 const orx=cam.aspect<1?3.3:5.4,orz=cam.aspect<1?2.4:3.4;
 [b1,b2].forEach((b,i)=>{const an=i*PI+.15+Math.sin(t*.32+i*1.7)*.95;b.position.set(Math.cos(an)*orx,2.7+Math.sin(t*.5+i*2)*.35,Math.sin(an)*orz);const s=cam.aspect<1?.6:.95;b.scale.setScalar(s);b.rotation.y=t*(.15+i*.05);b.rotation.x=Math.sin(t*.2+i)*.2;const v=b.userData.vec;v.rotation.z=.9+Math.sin(t*(.6+i*.25))*.7;v.rotation.y=t*(.9+i*.3);b.userData.el.rotation.z=t*(.3+i*.1)});linkUpd(L1,b1,1.55,0);linkUpd(L2,b2,1.35,1);
 ringH.material.opacity=.75+Math.sin(t*1.6)*.15;ringH2.material.opacity=.15+Math.sin(t*1.6)*.05;chipG.material.opacity=.7+Math.sin(t*3)*.25;dm.rotation.y=t*.02;r.render(sc,cam)};
const loop=now=>{requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;if(!vis||document.hidden)return;t+=dt;draw()};
if(reduced){t=2;draw()}else requestAnimationFrame(loop)})();
/* quantum key ticker */
const qk=document.querySelector('#qkey');let qbits='';
if(!reduced)setInterval(()=>{if(document.hidden)return;qbits=(qbits+(Math.random()<.5?'0':'1')).slice(-16);qk.textContent='Clave compartida: '+qbits.replace(/(.{4})/g,'$1 ').trim()},900);else qk.textContent='Clave compartida: 1011 0010 1110 0101';

/* esquema caso real: cubos de cristal (dispositivo, nube MDM, sesión cifrada, datos MDM) unidos por tubos de luz y,
   en el centro, el chip «TLS 1.3» con las dos mitades de la clave (X25519 y ML-KEM-768) orbitando. Animación SVG (SMIL);
   con prefers-reduced-motion se quitan las animaciones. Fuente: propuestas/esquema-caso-real/build.py */
{const sv=document.getElementById('qcsvg');if(sv){sv.innerHTML="<defs>\n<filter id=\"qag1\" x=\"-300%\" y=\"-300%\" width=\"700%\" height=\"700%\"><feGaussianBlur stdDeviation=\"2.4\" result=\"b\"/><feMerge><feMergeNode in=\"b\"/><feMergeNode in=\"b\"/><feMergeNode in=\"SourceGraphic\"/></feMerge></filter>\n<filter id=\"qag2\" x=\"-100%\" y=\"-100%\" width=\"300%\" height=\"300%\"><feGaussianBlur stdDeviation=\"7\"/></filter>\n<linearGradient id=\"qagl\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#9fe8ff\" stop-opacity=\".55\"/><stop offset=\".5\" stop-color=\"#2476ff\" stop-opacity=\".12\"/><stop offset=\"1\" stop-color=\"#00e4d7\" stop-opacity=\".35\"/></linearGradient>\n<linearGradient id=\"qagt\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#d8f7ff\" stop-opacity=\".7\"/><stop offset=\"1\" stop-color=\"#5aa8ff\" stop-opacity=\".2\"/></linearGradient>\n<linearGradient id=\"qags\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#2476ff\"/><stop offset=\"1\" stop-color=\"#00e4d7\"/></linearGradient>\n<radialGradient id=\"qagc\"><stop offset=\"0\" stop-color=\"#fff\"/><stop offset=\".3\" stop-color=\"#7fe9ff\"/><stop offset=\".7\" stop-color=\"#2476ff\" stop-opacity=\".35\"/><stop offset=\"1\" stop-color=\"#2476ff\" stop-opacity=\"0\"/></radialGradient>\n<radialGradient id=\"qagm\"><stop offset=\"0\" stop-color=\"#b8f4dc\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#b8f4dc\" stop-opacity=\"0\"/></radialGradient>\n<pattern id=\"qagr\" width=\"20\" height=\"20\" patternUnits=\"userSpaceOnUse\"><path d=\"M20 0H0V20\" fill=\"none\" stroke=\"#1d3a5a\" stroke-width=\".6\"/></pattern>\n</defs><rect width=\"420\" height=\"320\" fill=\"url(#qagr)\" opacity=\".5\"/><path id=\"qx0\" d=\"M148 64 C200 44,220 44,272 64\" fill=\"none\" stroke=\"url(#qags)\" stroke-width=\"5\" opacity=\".25\"/><path d=\"M148 64 C200 44,220 44,272 64\" fill=\"none\" stroke=\"#9fe8ff\" stroke-width=\"1.4\"/><circle r=\"3.2\" fill=\"#e8fbff\" filter=\"url(#qag1)\"><animateMotion dur=\"2.2s\" begin=\"-0.00s\" repeatCount=\"indefinite\"><mpath href=\"#qx0\"/></animateMotion></circle><circle r=\"3.2\" fill=\"#e8fbff\" filter=\"url(#qag1)\"><animateMotion dur=\"2.2s\" begin=\"-0.73s\" repeatCount=\"indefinite\"><mpath href=\"#qx0\"/></animateMotion></circle><circle r=\"3.2\" fill=\"#e8fbff\" filter=\"url(#qag1)\"><animateMotion dur=\"2.2s\" begin=\"-1.47s\" repeatCount=\"indefinite\"><mpath href=\"#qx0\"/></animateMotion></circle><path id=\"qx1\" d=\"M148 212 C200 232,220 232,272 212\" fill=\"none\" stroke=\"url(#qags)\" stroke-width=\"5\" opacity=\".25\"/><path d=\"M148 212 C200 232,220 232,272 212\" fill=\"none\" stroke=\"#9fe8ff\" stroke-width=\"1.4\"/><circle r=\"3.2\" fill=\"#e8fbff\" filter=\"url(#qag1)\"><animateMotion dur=\"2.2s\" begin=\"-0.00s\" repeatCount=\"indefinite\"><mpath href=\"#qx1\"/></animateMotion></circle><circle r=\"3.2\" fill=\"#e8fbff\" filter=\"url(#qag1)\"><animateMotion dur=\"2.2s\" begin=\"-0.73s\" repeatCount=\"indefinite\"><mpath href=\"#qx1\"/></animateMotion></circle><circle r=\"3.2\" fill=\"#e8fbff\" filter=\"url(#qag1)\"><animateMotion dur=\"2.2s\" begin=\"-1.47s\" repeatCount=\"indefinite\"><mpath href=\"#qx1\"/></animateMotion></circle><path id=\"qx2\" d=\"M46 66 C14 110,14 170,46 214\" fill=\"none\" stroke=\"url(#qags)\" stroke-width=\"5\" opacity=\".25\"/><path d=\"M46 66 C14 110,14 170,46 214\" fill=\"none\" stroke=\"#9fe8ff\" stroke-width=\"1.4\"/><circle r=\"3.2\" fill=\"#ffc98f\" filter=\"url(#qag1)\"><animateMotion dur=\"2.8s\" begin=\"-0.00s\" repeatCount=\"indefinite\"><mpath href=\"#qx2\"/></animateMotion></circle><circle r=\"3.2\" fill=\"#ffc98f\" filter=\"url(#qag1)\"><animateMotion dur=\"2.8s\" begin=\"-0.93s\" repeatCount=\"indefinite\"><mpath href=\"#qx2\"/></animateMotion></circle><circle r=\"3.2\" fill=\"#ffc98f\" filter=\"url(#qag1)\"><animateMotion dur=\"2.8s\" begin=\"-1.87s\" repeatCount=\"indefinite\"><mpath href=\"#qx2\"/></animateMotion></circle><path id=\"qx3\" d=\"M374 66 C406 110,406 170,374 214\" fill=\"none\" stroke=\"url(#qags)\" stroke-width=\"5\" opacity=\".25\"/><path d=\"M374 66 C406 110,406 170,374 214\" fill=\"none\" stroke=\"#9fe8ff\" stroke-width=\"1.4\"/><circle r=\"3.2\" fill=\"#ffc98f\" filter=\"url(#qag1)\"><animateMotion dur=\"2.8s\" begin=\"-0.00s\" repeatCount=\"indefinite\"><mpath href=\"#qx3\"/></animateMotion></circle><circle r=\"3.2\" fill=\"#ffc98f\" filter=\"url(#qag1)\"><animateMotion dur=\"2.8s\" begin=\"-0.93s\" repeatCount=\"indefinite\"><mpath href=\"#qx3\"/></animateMotion></circle><circle r=\"3.2\" fill=\"#ffc98f\" filter=\"url(#qag1)\"><animateMotion dur=\"2.8s\" begin=\"-1.87s\" repeatCount=\"indefinite\"><mpath href=\"#qx3\"/></animateMotion></circle><g>\n<ellipse cx=\"96\" cy=\"103.0\" rx=\"60\" ry=\"14\" fill=\"#5aa8ff\" opacity=\".18\" filter=\"url(#qag2)\"><animate attributeName=\"opacity\" values=\".12;.3;.12\" dur=\"3s\" repeatCount=\"indefinite\"/></ellipse>\n<polygon points=\"46,50 96,63.0 96,97.0 46,84\" fill=\"url(#qagl)\" stroke=\"#8fe3ff\" stroke-opacity=\".7\" stroke-width=\"1\"/>\n<polygon points=\"146,50 96,63.0 96,97.0 146,84\" fill=\"url(#qagl)\" stroke=\"#8fe3ff\" stroke-opacity=\".7\" stroke-width=\"1\" opacity=\".8\"/>\n<polygon points=\"96,37.0 146,50 96,63.0 46,50\" fill=\"url(#qagt)\" stroke=\"#8fe3ff\" stroke-width=\"1.2\"/>\n<rect x=\"82\" y=\"54\" width=\"28\" height=\"26\" rx=\"3\" fill=\"#0a1626\" stroke=\"#5aa8ff\" stroke-width=\".8\"/>\n<rect x=\"85\" y=\"57\" width=\"22\" height=\"3\" rx=\"1\" fill=\"#5aa8ff\" opacity=\".9\"><animate attributeName=\"opacity\" values=\".3;1;.3\" dur=\"1.20s\" repeatCount=\"indefinite\"/></rect><rect x=\"85\" y=\"63\" width=\"22\" height=\"3\" rx=\"1\" fill=\"#5aa8ff\" opacity=\".9\"><animate attributeName=\"opacity\" values=\".3;1;.3\" dur=\"1.57s\" repeatCount=\"indefinite\"/></rect><rect x=\"85\" y=\"69\" width=\"22\" height=\"3\" rx=\"1\" fill=\"#5aa8ff\" opacity=\".9\"><animate attributeName=\"opacity\" values=\".3;1;.3\" dur=\"1.94s\" repeatCount=\"indefinite\"/></rect><rect x=\"85\" y=\"75\" width=\"22\" height=\"3\" rx=\"1\" fill=\"#5aa8ff\" opacity=\".9\"><animate attributeName=\"opacity\" values=\".3;1;.3\" dur=\"2.31s\" repeatCount=\"indefinite\"/></rect>\n<text x=\"96\" y=\"121.0\" text-anchor=\"middle\" class=\"t1\">Dispositivo</text><text x=\"96\" y=\"135.0\" text-anchor=\"middle\" class=\"t2\">iOS · macOS 26</text></g><g>\n<ellipse cx=\"324\" cy=\"103.0\" rx=\"60\" ry=\"14\" fill=\"#5aa8ff\" opacity=\".18\" filter=\"url(#qag2)\"><animate attributeName=\"opacity\" values=\".12;.3;.12\" dur=\"3s\" repeatCount=\"indefinite\"/></ellipse>\n<polygon points=\"274,50 324,63.0 324,97.0 274,84\" fill=\"url(#qagl)\" stroke=\"#8fe3ff\" stroke-opacity=\".7\" stroke-width=\"1\"/>\n<polygon points=\"374,50 324,63.0 324,97.0 374,84\" fill=\"url(#qagl)\" stroke=\"#8fe3ff\" stroke-opacity=\".7\" stroke-width=\"1\" opacity=\".8\"/>\n<polygon points=\"324,37.0 374,50 324,63.0 274,50\" fill=\"url(#qagt)\" stroke=\"#8fe3ff\" stroke-width=\"1.2\"/>\n<rect x=\"310\" y=\"54\" width=\"28\" height=\"26\" rx=\"3\" fill=\"#0a1626\" stroke=\"#5aa8ff\" stroke-width=\".8\"/>\n<rect x=\"313\" y=\"57\" width=\"22\" height=\"3\" rx=\"1\" fill=\"#5aa8ff\" opacity=\".9\"><animate attributeName=\"opacity\" values=\".3;1;.3\" dur=\"1.20s\" repeatCount=\"indefinite\"/></rect><rect x=\"313\" y=\"63\" width=\"22\" height=\"3\" rx=\"1\" fill=\"#5aa8ff\" opacity=\".9\"><animate attributeName=\"opacity\" values=\".3;1;.3\" dur=\"1.57s\" repeatCount=\"indefinite\"/></rect><rect x=\"313\" y=\"69\" width=\"22\" height=\"3\" rx=\"1\" fill=\"#5aa8ff\" opacity=\".9\"><animate attributeName=\"opacity\" values=\".3;1;.3\" dur=\"1.94s\" repeatCount=\"indefinite\"/></rect><rect x=\"313\" y=\"75\" width=\"22\" height=\"3\" rx=\"1\" fill=\"#5aa8ff\" opacity=\".9\"><animate attributeName=\"opacity\" values=\".3;1;.3\" dur=\"2.31s\" repeatCount=\"indefinite\"/></rect>\n<text x=\"324\" y=\"121.0\" text-anchor=\"middle\" class=\"t1\">Nube MDM</text><text x=\"324\" y=\"135.0\" text-anchor=\"middle\" class=\"t2\">OpenSSL 3.5</text></g><g>\n<ellipse cx=\"96\" cy=\"251.0\" rx=\"60\" ry=\"14\" fill=\"#5aa8ff\" opacity=\".18\" filter=\"url(#qag2)\"><animate attributeName=\"opacity\" values=\".12;.3;.12\" dur=\"3s\" repeatCount=\"indefinite\"/></ellipse>\n<polygon points=\"46,198 96,211.0 96,245.0 46,232\" fill=\"url(#qagl)\" stroke=\"#8fe3ff\" stroke-opacity=\".7\" stroke-width=\"1\"/>\n<polygon points=\"146,198 96,211.0 96,245.0 146,232\" fill=\"url(#qagl)\" stroke=\"#8fe3ff\" stroke-opacity=\".7\" stroke-width=\"1\" opacity=\".8\"/>\n<polygon points=\"96,185.0 146,198 96,211.0 46,198\" fill=\"url(#qagt)\" stroke=\"#8fe3ff\" stroke-width=\"1.2\"/>\n<rect x=\"82\" y=\"202\" width=\"28\" height=\"26\" rx=\"3\" fill=\"#0a1626\" stroke=\"#5aa8ff\" stroke-width=\".8\"/>\n<rect x=\"85\" y=\"205\" width=\"22\" height=\"3\" rx=\"1\" fill=\"#5aa8ff\" opacity=\".9\"><animate attributeName=\"opacity\" values=\".3;1;.3\" dur=\"1.20s\" repeatCount=\"indefinite\"/></rect><rect x=\"85\" y=\"211\" width=\"22\" height=\"3\" rx=\"1\" fill=\"#5aa8ff\" opacity=\".9\"><animate attributeName=\"opacity\" values=\".3;1;.3\" dur=\"1.57s\" repeatCount=\"indefinite\"/></rect><rect x=\"85\" y=\"217\" width=\"22\" height=\"3\" rx=\"1\" fill=\"#5aa8ff\" opacity=\".9\"><animate attributeName=\"opacity\" values=\".3;1;.3\" dur=\"1.94s\" repeatCount=\"indefinite\"/></rect><rect x=\"85\" y=\"223\" width=\"22\" height=\"3\" rx=\"1\" fill=\"#5aa8ff\" opacity=\".9\"><animate attributeName=\"opacity\" values=\".3;1;.3\" dur=\"2.31s\" repeatCount=\"indefinite\"/></rect>\n<text x=\"96\" y=\"269.0\" text-anchor=\"middle\" class=\"t1\">Sesión cifrada</text><text x=\"96\" y=\"283.0\" text-anchor=\"middle\" class=\"t2\">AES-256</text></g><g>\n<ellipse cx=\"324\" cy=\"251.0\" rx=\"60\" ry=\"14\" fill=\"#b8f4dc\" opacity=\".18\" filter=\"url(#qag2)\"><animate attributeName=\"opacity\" values=\".12;.3;.12\" dur=\"3s\" repeatCount=\"indefinite\"/></ellipse>\n<polygon points=\"274,198 324,211.0 324,245.0 274,232\" fill=\"url(#qagl)\" stroke=\"#b8f4dc\" stroke-opacity=\".7\" stroke-width=\"1\"/>\n<polygon points=\"374,198 324,211.0 324,245.0 374,232\" fill=\"url(#qagl)\" stroke=\"#b8f4dc\" stroke-opacity=\".7\" stroke-width=\"1\" opacity=\".8\"/>\n<polygon points=\"324,185.0 374,198 324,211.0 274,198\" fill=\"url(#qagt)\" stroke=\"#b8f4dc\" stroke-width=\"1.2\"/>\n<rect x=\"310\" y=\"202\" width=\"28\" height=\"26\" rx=\"3\" fill=\"#0a1626\" stroke=\"#b8f4dc\" stroke-width=\".8\"/>\n<rect x=\"313\" y=\"205\" width=\"22\" height=\"3\" rx=\"1\" fill=\"#b8f4dc\" opacity=\".9\"><animate attributeName=\"opacity\" values=\".3;1;.3\" dur=\"1.20s\" repeatCount=\"indefinite\"/></rect><rect x=\"313\" y=\"211\" width=\"22\" height=\"3\" rx=\"1\" fill=\"#b8f4dc\" opacity=\".9\"><animate attributeName=\"opacity\" values=\".3;1;.3\" dur=\"1.57s\" repeatCount=\"indefinite\"/></rect><rect x=\"313\" y=\"217\" width=\"22\" height=\"3\" rx=\"1\" fill=\"#b8f4dc\" opacity=\".9\"><animate attributeName=\"opacity\" values=\".3;1;.3\" dur=\"1.94s\" repeatCount=\"indefinite\"/></rect><rect x=\"313\" y=\"223\" width=\"22\" height=\"3\" rx=\"1\" fill=\"#b8f4dc\" opacity=\".9\"><animate attributeName=\"opacity\" values=\".3;1;.3\" dur=\"2.31s\" repeatCount=\"indefinite\"/></rect>\n<text x=\"324\" y=\"269.0\" text-anchor=\"middle\" class=\"t1\">Datos MDM</text><text x=\"324\" y=\"283.0\" text-anchor=\"middle\" class=\"t2\">protegidos</text></g><circle cx=\"210\" cy=\"150\" r=\"50\" fill=\"url(#qagc)\" opacity=\".35\"><animate attributeName=\"r\" values=\"44;56;44\" dur=\"3s\" repeatCount=\"indefinite\"/></circle>\n<path id=\"qxob\" d=\"M156 150 a54 19 0 1 0 108 0 a54 19 0 1 0 -108 0\" fill=\"none\"/>\n<g><animateTransform attributeName=\"transform\" type=\"rotate\" values=\"20 210 150;380 210 150\" dur=\"9s\" repeatCount=\"indefinite\"/><circle r=\"5\" fill=\"#5aa8ff\" filter=\"url(#qag1)\"><animateMotion dur=\"3s\" repeatCount=\"indefinite\"><mpath href=\"#qxob\"/></animateMotion></circle></g>\n<g><animateTransform attributeName=\"transform\" type=\"rotate\" values=\"-40 210 150;-400 210 150\" dur=\"7s\" repeatCount=\"indefinite\"/><circle r=\"5\" fill=\"#00e4d7\" filter=\"url(#qag1)\"><animateMotion dur=\"2.4s\" repeatCount=\"indefinite\" keyPoints=\"1;0\" keyTimes=\"0;1\"><mpath href=\"#qxob\"/></animateMotion></circle></g>\n<g><animateTransform attributeName=\"transform\" type=\"translate\" values=\"0 0;0 -4;0 0\" dur=\"4s\" repeatCount=\"indefinite\"/>\n<polygon points=\"210,116 242,133 242,167 210,184 178,167 178,133\" fill=\"#07182b\" stroke=\"#7fe9ff\" stroke-width=\"1.5\"/>\n<text x=\"210\" y=\"155\" text-anchor=\"middle\" class=\"tm\">TLS 1.3</text></g><text x=\"210\" y=\"200\" text-anchor=\"middle\" class=\"t3\">clave híbrida compartida</text>\n<text x=\"210\" y=\"20\" text-anchor=\"middle\" class=\"tl\">Intercambio de claves X25519 + ML-KEM-768</text><text x=\"210\" y=\"316\" text-anchor=\"middle\" class=\"tl\">Inscripción, políticas y sincronización</text>";
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)sv.querySelectorAll('animate,animateTransform,animateMotion').forEach(e=>e.remove())}}

/* páginas */
{const PG=[...document.querySelectorAll('.page')],keys=PG.map(p=>p.dataset.page);
 const TT={servicios:'Servicios de IA y automatización | AnalytIA',sectores:'IA por sectores: edificios, industria y más | AnalytIA',cuantica:'Criptografía poscuántica | AnalytIA',metodo:'Método de trabajo | AnalytIA',faq:'Preguntas frecuentes sobre IA | AnalytIA',contacto:'Contacto | AnalytIA'};
 const go=(first)=>{let h=HASH()||'inicio',pg=keys.includes(h)?h:null,el=null;
  if(h==='contenido')return;
  if(!pg){el=document.getElementById(h);const p=el&&el.closest('.page');pg=p?p.dataset.page:'inicio'}
  const pgChanged=document.body.dataset.page!==pg;
  PG.forEach(p=>p.hidden=p.dataset.page!==pg);
  document.querySelectorAll('#links a').forEach(a=>{const on=a.getAttribute('href')==='#'+pg;a.classList.toggle('cur',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  document.body.dataset.page=pg;document.title=TT[pg]||'AnalytIA | Consultora de IA y automatización de procesos';
  requestAnimationFrame(()=>{window.dispatchEvent(new Event('resize'));
   const tgt=el&&!keys.includes(h)?el:null;
   if(lenis)lenis.resize();fx();
   if(tgt){if(pgChanged)goY(0,true);goY(tgt,first)}else if(!first||h!=='inicio')goY(0,true);
   if(!first){const f=tgt||document.querySelector('.page:not([hidden]) h1, .page:not([hidden]) h2');if(f){if(!f.matches('a,button,input,select,textarea,summary,[tabindex]'))f.setAttribute('tabindex','-1');f.focus({preventScroll:true})}}})};
 addEventListener('hashchange',()=>go(false));go(true)}

/* formulario de contacto: lo envía la función /api/contacto (functions/api/contacto.js) */
{const f=$('#form'),st=$('#status'),b=f.querySelector('button[type=submit]'),bl=b.querySelector('span'),sent=$('#sent');
 // «Enviar otro mensaje»: vuelve a mostrar el formulario vacío
 $('#sent-again').addEventListener('click',()=>{f.classList.remove('is-sent','leaving');f.style.minHeight='';sent.hidden=true;st.className='';st.textContent='';$('#fn').focus()});
 f.addEventListener('submit',async e=>{e.preventDefault();if(b.disabled)return;
 if(!f.checkValidity()){const bad=f.querySelector(':invalid');st.className='';st.textContent='Revisa el campo «'+(bad.closest('label')?.firstChild.textContent.trim()||'')+'».';bad.focus();return}
 const fd=new FormData(f),data={nombre:fd.get('nombre'),empresa:fd.get('empresa'),sector:fd.get('sector'),email:fd.get('email'),interes:fd.getAll('interes'),mensaje:fd.get('mensaje'),web:fd.get('web')};
 // mientras se envía: el botón muestra un indicador de carga y el resto del formulario se atenúa
 b.disabled=true;f.classList.add('sending');f.setAttribute('aria-busy','true');bl.textContent='Enviando…';st.className='sr-only';st.textContent='Enviando tu mensaje…';
 try{const r=await fetch('/api/contacto',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const j=await r.json().catch(()=>({}));if(!r.ok||!j.ok)throw new Error(j.error||'');
  // enviado: el formulario se desvanece y aparece el panel de confirmación con el check animado
  const nom=String(data.nombre||'').trim().split(/\s+/)[0];$('#sent-t').textContent=nom?'¡Gracias, '+nom+'!':'¡Gracias!';
  st.className='sr-only';st.textContent='Mensaje enviado. Te responderemos lo antes posible.';
  f.style.minHeight=f.offsetHeight+'px';f.classList.add('leaving');
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  await new Promise(ok=>setTimeout(ok,still?0:260));
  f.reset();f.classList.remove('leaving');f.classList.add('is-sent');sent.hidden=false;sent.focus({preventScroll:true});
  // la tarjeta se encoge con suavidad hasta el tamaño del panel y, si hace falta, se desplaza para que se vea
  const cs=getComputedStyle(f),sh=sent.offsetHeight,h=Math.max(420,sh+parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom)),y0=f.getBoundingClientRect().top,head=$('header').offsetHeight,py=y0+(h-sh)/2;
  requestAnimationFrame(()=>{f.style.minHeight=h+'px'});
  if(py<head+16||py+sh>innerHeight)scrollTo({top:scrollY+y0+h/2-(innerHeight+head)/2,behavior:still?'auto':'smooth'})}
 catch(err){st.className='err';st.textContent=(err.message||'No se ha podido enviar el mensaje.')+' También puedes escribirnos a contacto@analytia.net.';b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake')}
 finally{b.disabled=false;f.classList.remove('sending');f.removeAttribute('aria-busy');bl.textContent='Enviar mensaje'}});}

}

/* esquema del método: proceso hoy (AS-IS) y rediseñado (TO-BE) */
(()=>{if(!document.querySelector('#pflow'))return;
const PV={asis:{name:'Gestión de pedidos · hoy',run:'Proceso manual · 3 departamentos',W:1400,H:600,nw:160,big:1,nodes:[
 ['a1',85,100,'Email','Buzón general','n'],
 ['a2',85,250,'Llamada','Atiende quien puede','n'],
 ['a3',85,400,'Portal B2B','Descarga en PDF','n'],
 ['b',260,250,'Copiar a Excel','8 min · a mano','n'],
 ['c1',435,100,'Revisar crédito','Finanzas · por email','n'],
 ['c2',435,250,'Llamar almacén','10 min + espera','n'],
 ['d',610,250,'?','Decide una persona','hub','?'],
 ['e1',785,100,'Aprobar precio','Jefe de ventas','n'],
 ['e2',785,250,'Alta en el ERP','12 min · retecleo','n'],
 ['f',785,420,'Llamar cliente','Nueva propuesta','exc'],
 ['g1',960,250,'Imprimir albarán','Almacén · papel','n'],
 ['g2',960,420,'Corregir datos','15 min · retrabajo','exc'],
 ['h1',1135,250,'Reservar camión','Teléfono · 20 min','n'],
 ['h2',1135,100,'Confirmar email','6 min · a mano','n'],
 ['z',1310,100,'Pedido cerrado','≈ 2 días · 95 min','endw']],
 edges:[['a1','b'],['a2','b'],['a3','b'],['b','c1'],['b','c2'],['c1','d'],['c2','d'],['d','e1','','descuento'],['d','e2','','sí'],['d','f','x','no'],['e1','e2'],['f','b','xl','rehacer'],['e2','g1'],['e2','g2','x','error'],['g2','e2','x'],['g1','h1'],['h1','h2'],['h2','z']],
 tags:[['b','⚠ 4 % errores'],['c1','⏱ 1 día'],['c2','⏱ 2 h'],['e1','✉ 2 días']],
 m:[['15','pasos y 3 canales de entrada'],['11','tareas manuales, 3 departamentos y 2 bucles de retrabajo'],['≈ 2 días','por pedido, 95 min de trabajo']]},
tobe:{name:'Gestión de pedidos · automatizado',run:'Mismo proceso · 3 canales en una sola entrada',W:1400,H:600,nw:160,big:1,good:1,nodes:[
 ['a1',85,100,'Email','Buzón conectado','n'],
 ['a2',85,250,'Llamada','Agente de voz','n'],
 ['a3',85,400,'Portal B2B','Conexión por API','n'],
 ['b',260,250,'Agente IA','Lee y estructura','n'],
 ['c1',435,100,'Riesgo de crédito','API finanzas','n'],
 ['c2',435,250,'Consultar stock','ERP · API','n'],
 ['d',610,250,'✓','Decide el sistema','hub','✓'],
 ['e1',785,100,'Aprobar descuento','1 clic en Teams','exc'],
 ['e2',785,250,'Alta en el ERP','Automática','n'],
 ['f',785,420,'Alternativa','La envía el agente','exc'],
 ['g1',960,250,'Albarán digital','Validado en origen','n'],
 ['h1',1135,250,'Transporte','Reserva por API','n'],
 ['h2',1135,100,'Confirmación','Email + seguimiento','n'],
 ['z',1310,100,'Pedido cerrado','En minutos','end']],
 edges:[['a1','b'],['a2','b'],['a3','b'],['b','c1'],['b','c2'],['c1','d'],['c2','d'],['d','e1','x','descuento'],['d','e2','','ok'],['d','f','x','sin stock'],['e1','e2','x'],['f','b','xl','acepta'],['e2','g1'],['g1','h1'],['h1','h2'],['h2','z']],
 tags:[['b','✓ sin retecleo'],['c1','✓ segundos'],['c2','✓ al instante']],
 m:[['15 → 14','pasos: los mismos canales y etapas, sin Excel ni papel'],['11 → 1','tareas manuales: solo aprobar descuentos'],['2 días → minutos','por pedido, y sin bucle de correcciones']]}};
const NW=168,NH=64,HR=50,MQ=matchMedia('(max-width: 640px)');let curP='asis';
const showP=v=>{curP=v;const d0=PV[v],vert=MQ.matches,red=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const ys=d0.nodes.map(n=>n[2]),y0=Math.min(...ys),y1=Math.max(...ys),wide=y1-y0>220,NWv=vert&&wide?150:(d0.nw||NW);
 const nodesD=vert?d0.nodes.map(n=>{const c=[...n];c[1]=wide?Math.round(90+(n[2]-y0)/(y1-y0)*420):n[2]+30;c[2]=Math.round(n[1]*.6)+10;return c}):d0.nodes;
 const W=vert?(wide?640:470):d0.W,H=vert?Math.max(...nodesD.map(n=>n[2]))+90:d0.H;
 const d={...d0,nodes:nodesD},N={};d.nodes.forEach(n=>N[n[0]]=n);
 const isH=n=>n[5]==='hub',hw=n=>isH(n)?HR:(n[5]==='end'||n[5]==='endw'?NWv/2-6:NWv/2),hh=n=>isH(n)?HR:NH/2;
 const out=(n,tx,ty)=>{if(isH(n)){const an=Math.atan2(ty-n[2],tx-n[1]);return[n[1]+HR*Math.cos(an),n[2]+HR*Math.sin(an)]}return vert?[n[1],n[2]+hh(n)]:[n[1]+hw(n),n[2]]};
 const inn=n=>vert?[n[1],n[2]-hh(n)]:(isH(n)?[n[1]-HR,n[2]]:[n[1]-hw(n),n[2]]);
 let paths='',dots='',labels='';
 d.edges.forEach((e,i)=>{const A=N[e[0]],B=N[e[1]],k=e[2]||'',x=k[0]==='x';let p;
  if(k==='xl'){if(vert){const x1=A[1]+hw(A),y1=A[2],x2=B[1]+hw(B),y2=B[2],cx=Math.max(x1,x2)+60;p=`M${x1} ${y1} C${cx} ${y1},${cx} ${y2},${x2} ${y2}`;labels+=`<text x="${cx-14}" y="${(y1+y2)/2}" text-anchor="end" class="wfl o">↺ ${e[3]}</text>`}
   else{const x1=A[1],y1=A[2]+NH/2,x2=B[1],y2=B[2]+NH/2;p=`M${x1} ${y1} C${x1} ${y1+70},${x2} ${y2+170},${x2} ${y2}`;labels+=`<text x="${(x1+x2)/2}" y="${Math.max(y1,y2)+78}" text-anchor="middle" class="wfl o">↺ ${e[3]}</text>`}}
  else if(vert&&Math.abs(B[2]-A[2])<40){const dir=B[1]<A[1]?-1:1,x1=A[1]+dir*hw(A),x2=B[1]-dir*hw(B);p=`M${x1} ${A[2]} L${x2} ${B[2]}`}
  else if(!vert&&B[1]-A[1]<40){const dn=B[2]>A[2]?1:-1,x1=A[1],y1=A[2]+dn*NH/2,x2=B[1],y2=B[2]-dn*NH/2;p=`M${x1} ${y1} C${x1} ${y1+dn*50},${x2} ${y2-dn*50},${x2} ${y2}`}
  else{const [x2,y2]=inn(B),[x1,y1]=out(A,x2,y2);if(vert){const dy=Math.max(30,(y2-y1)*.55);p=`M${x1} ${y1} C${x1} ${y1+dy},${x2} ${y2-dy},${x2} ${y2}`;if(e[3])labels+=`<text x="${x1+(x2<x1?-12:12)}" y="${y1+22}" text-anchor="${x2<x1?'end':'start'}" class="wfl${x?' o':''}">${e[3]}</text>`}
   else{const dx=Math.max(40,(x2-x1)*.55);p=`M${x1} ${y1} C${x1+dx} ${y1},${x2-dx} ${y2},${x2} ${y2}`;if(e[3])labels+=`<text x="${x1+(y2<y1?14:26)}" y="${y1+(y2<y1?-12:20)}" class="wfl${x?' o':''}">${e[3]}</text>`}}
  paths+=`<path id="pe${i}" d="${p}" fill="none" stroke="${x?'#f2b77a':'#6ea8e0'}" stroke-width="${x?2.4:2}" ${x?'stroke-dasharray="3 9" stroke-linecap="round"':''} opacity="${x?.9:.85}"/>`;
  if(!red){const dur=v==='asis'?(x?6.5:4.6):1.9,nd=v==='asis'?1:3;for(let j=0;j<nd;j++)dots+=`<ellipse rx="6" ry="2.6" fill="${x?'#ffc98f':'#cfe9ff'}" filter="url(#glw)"><animateMotion dur="${dur}s" begin="-${(i*.41+j*dur/nd).toFixed(2)}s" repeatCount="indefinite" rotate="auto"><mpath href="#pe${i}"/></animateMotion></ellipse>`}});
 let nodes='';
 d.nodes.forEach(n=>{const [id,cx,cy,t,s2,k,big]=n;
  if(k==='hub'){nodes+=`<g class="wfn"><circle cx="${cx}" cy="${cy}" r="${HR+14}" fill="url(#hg)"/><circle cx="${cx}" cy="${cy}" r="${HR}" fill="#132331" stroke="#8fd3e8" stroke-width="1.6"/><text x="${cx}" y="${cy+4}" text-anchor="middle" class="wfh">${big}</text><text x="${cx}" y="${cy+26}" text-anchor="middle" class="wfhs">${v==='asis'?'Stock':'Reglas'}</text>${vert?`<text x="${cx-HR-12}" y="${cy+4}" text-anchor="end" class="wfs">${s2}</text>`:`<text x="${cx}" y="${cy+HR+30}" text-anchor="middle" class="wfs">${s2}</text>`}</g>`;return}
  const w=hw(n)*2,x0=cx-w/2,y0=cy-NH/2,fill=k==='end'?'#b8f4dc':k==='exc'?'#251a17':k==='endw'?'#231b12':'#121c2a',st=k==='end'?'#b8f4dc':k==='exc'?'#c98a52':k==='endw'?'#ffb86b88':'#2f435b',tc=k==='end'?'#06231a':k==='exc'||k==='endw'?'#ffc38a':'#f2f6fb',sc=k==='end'?'#1d4a3a':'#a9b9ca';
  nodes+=`<g class="wfn">${k==='exc'?`<rect x="${x0-5}" y="${y0-5}" width="${w+10}" height="${NH+10}" rx="18" fill="none" stroke="#c98a5240" stroke-width="6"/>`:''}${k==='end'?`<rect x="${x0-6}" y="${y0-6}" width="${w+12}" height="${NH+12}" rx="20" fill="#b8f4dc" opacity=".18"/>`:''}<rect x="${x0}" y="${y0}" width="${w}" height="${NH}" rx="14" fill="${fill}" stroke="${st}" stroke-width="1.5"/><text x="${cx}" y="${cy-4}" text-anchor="middle" class="wft" style="fill:${tc}">${t}</text><text x="${cx}" y="${cy+17}" text-anchor="middle" class="wfs" style="fill:${sc}">${s2}</text></g>`});
 (d.tags||[]).forEach(tg=>{const a=N[tg[0]],tx=a[1]+hw(a)-44,ty=a[2]-NH/2-2;nodes+=`<g transform="translate(${tx},${ty})"><rect x="-50" y="-12" width="100" height="23" rx="11.5" fill="${d.good?'#0f2a22':'#2a1416'}" stroke="${d.good?'#5fe0b088':'#ff6b5e88'}"/><text y="4" text-anchor="middle" class="wfl ${d.good?'g':'r'}">${tg[1]}</text></g>`});
 document.querySelector('#pflow').innerHTML=`<div class="wfbar"><span class="wfdot${v==='tobe'?' on':''}"></span><b>${d.name}</b><em>${d.run}</em></div><div class="wfsc${vert?' vert':''}${d.big&&!vert?' big':''}"><svg viewBox="0 0 ${W} ${H}" style="${vert&&wide?"min-width:560px!important":""}" role="img" aria-label="Diagrama del flujo: ${d.name}"><defs><filter id="glw" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><radialGradient id="hg"><stop offset="60%" stop-color="#4fc3e8" stop-opacity=".18"/><stop offset="100%" stop-color="#4fc3e8" stop-opacity="0"/></radialGradient></defs>${paths}${labels}${nodes}${dots}</svg></div>${vert&&wide?'<div class="wfhint" style="display:block">Desliza para ver el flujo completo →</div>':''}`;
 document.querySelector('#pm').innerHTML=d.m.map(x=>`<div><b>${x[0]}</b>${x[1]}</div>`).join('');document.querySelectorAll('.seg .sg').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v))};
MQ.addEventListener('change',()=>showP(curP));
document.querySelectorAll('.seg .sg').forEach(b=>b.addEventListener('click',()=>showP(b.dataset.v)));showP('asis');
})();
