/* Efectos de la home (10 dic, elegidos por Alfredo): cascada de luz, eco en titulares grandes,
   imágenes de servicios que se forman con partículas y acordeón en «Por qué AnalytIA».
   No toca la animación de partículas de la A (logo-particles.js). Estilos en css/styles.css. */
/* Cascada de luz entre la portada y los servicios + eco de velocidad en titulares grandes */
{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sm=(a,b,v)=>{const t=cl((v-a)/(b-a));return t*t*(3-2*t)};
/* sección (marcado en body.html) */
const sec=document.querySelector('.cas'),cv=sec?sec.querySelector('canvas'):null,x=cv?cv.getContext('2d'):null,txt=sec?sec.querySelector('.cas-t'):null;
let W,H,D,S=[],BK=[],hills=[];const COLS=['150,215,255','36,118,255','0,228,215','235,248,255','95,176,255'];
const rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
function size(){if(!cv)return;W=cv.clientWidth;H=cv.clientHeight;if(!W)return;D=Math.max(.75,Math.min(devicePixelRatio||1,1.5,Math.sqrt(9e5/(W*H))));cv.width=W*D;cv.height=H*D;
 const n=W<700?150:300,cx=W/2;S=[];
 for(let i=0;i<n;i++){const u=rnd(i+1),g=(rnd(i+2)+rnd(i+3)+rnd(i+4))/3-.5,s=cx+g*W*(W<700?.34:.2),side=s<cx?-1:1;
  S.push({s,e:s+side*(W*.04+Math.pow(u,1.6)*W*.75),dy:rnd(i+5)*H*.06,b:i%15,off:rnd(i+9)*380,dl:rnd(i+11)*.5})}
 BK=Array.from({length:15},(_,b)=>({c:COLS[b%5],L:20+rnd(b+6)*90,G:120+rnd(b+7)*260,sp:60+rnd(b+8)*160,w:.5+rnd(b+10)*.8,S:S.filter(k=>k.b===b)}));
 hills=[];for(let q=0;q<=W+40;q+=40)hills.push([q,H*.5-(Math.sin(q*.004)*.5+.5)*H*.04-Math.sin(q*.013+1)*H*.01-Math.exp(-Math.pow((q-cx)/(W*.12),2))*H*.045]);}
function prog(){const r=sec.getBoundingClientRect();return cl(-r.top/(r.height-innerHeight),-.7,1)}
function draw(p,t){if(!W)size();if(!W)return;
 const rain=sm(-.45,.12,p),spread=sm(.1,.48,p),h0=H*.5,cx=W/2;
 txt.style.opacity=sm(.38,.54,p);txt.style.transform=`translateY(${(1-sm(.38,.54,p))*30}px)`;
 x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);
 const g=x.createLinearGradient(0,h0-H*.3,0,H);g.addColorStop(0,'rgba(10,30,60,0)');g.addColorStop(.3,`rgba(20,60,130,${.35*rain})`);g.addColorStop(.42,'rgba(5,12,22,.85)');g.addColorStop(1,'rgba(3,6,9,0)');x.fillStyle=g;x.fillRect(0,h0-H*.3,W,H);
 x.globalAlpha=rain;x.beginPath();x.moveTo(0,H);hills.forEach(q=>x.lineTo(q[0],q[1]));x.lineTo(W,H);x.closePath();x.fillStyle='rgba(8,16,28,.95)';x.fill();x.globalAlpha=1;
 x.globalCompositeOperation='lighter';
 for(const bk of BK){x.beginPath();let any=false;
  for(const k of bk.S){const r=cl((rain-k.dl)/(1-k.dl));if(r<=0)continue;any=true;
   const ex=k.s+(k.e-k.s)*spread,dy=k.dy*spread;x.moveTo(k.s,-10-k.off);x.lineTo(k.s,-10);
   if(spread<=0)x.lineTo(k.s,-10+(h0+10)*r);else{x.bezierCurveTo(k.s,h0*.72,k.s+(ex-k.s)*.12,h0+dy*.6,ex,h0+dy);x.lineTo(ex+(ex-k.s)*.9,h0+dy*2.4+H*.06*spread)}}
  if(!any)continue;x.lineWidth=bk.w;x.setLineDash([]);x.strokeStyle=`rgba(${bk.c},.08)`;x.stroke();
  x.setLineDash([bk.L,bk.G]);x.lineDashOffset=-(t*bk.sp);x.strokeStyle=`rgba(${bk.c},.75)`;x.stroke()}
 x.setLineDash([]);
 const rg=x.createRadialGradient(cx,h0,0,cx,h0,W*.3);rg.addColorStop(0,`rgba(170,220,255,${.45*spread+.1*rain})`);rg.addColorStop(.3,`rgba(40,120,255,${.16*spread})`);rg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=rg;x.fillRect(0,0,W,H);
 x.globalCompositeOperation='source-over';}
/* eco */
const heads=[...document.querySelectorAll('.hero h1,.shead h2,.cas-t h2')],onH=new Set();
if(window.IntersectionObserver){const hio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)onH.add(e.target);else{onH.delete(e.target);e.target.style.setProperty('--v',0);e.target.style.setProperty('--va',0)}}));heads.forEach(h=>hio.observe(h))}else heads.forEach(h=>onH.add(h));
heads.forEach(h=>{const html=h.innerHTML;h.classList.add('echo');['e1','e2'].forEach(c=>{const s=document.createElement('span');s.className='eco '+c;s.setAttribute('aria-hidden','true');s.innerHTML=html;h.appendChild(s)})});
let vis=false,lastY=scrollY,vel=0,lastV='';
if(sec)new IntersectionObserver(e=>vis=e[0].isIntersecting,{rootMargin:'200px 0px'}).observe(sec);
addEventListener('resize',size);
const t0=performance.now();
function loop(now){const t=(now-t0)/1000;
 const dy=scrollY-lastY;lastY=scrollY;vel+=(cl(dy,-60,60)-vel)*.2;if(Math.abs(vel)<.08)vel=0;
 const vs=(-vel).toFixed(1)+'|'+cl(Math.abs(vel)/26).toFixed(2);
 if(vs!==lastV){lastV=vs;const[a,b]=vs.split('|');onH.forEach(h=>{h.style.setProperty('--v',a);h.style.setProperty('--va',b)})}
 if(vis)draw(prog(),t);requestAnimationFrame(loop)}
if(RM){size();draw(1,0);addEventListener('scroll',()=>draw(prog(),0),{passive:true})}else requestAnimationFrame(loop);
}

/* Opción C: las imágenes de las tarjetas de servicios se forman con partículas y se deshacen al pasar el ratón */
{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
const tiles=[...document.querySelectorAll('#resumen-servicios .stile')];
if(tiles.length&&!RM){
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const T=tiles.map(el=>{const cv=document.createElement('canvas');cv.className='pt';cv.setAttribute('aria-hidden','true');el.querySelector('.pic').after(cv);return{el,cv,img:el.querySelector('.pic'),P:null,t0:0,hx:-999,hy:-999,run:false}});
function sample(o){const w=o.el.clientWidth,h=o.el.clientHeight;if(!w)return false;const D=Math.min(devicePixelRatio||1,2);o.W=w;o.H=h;o.D=D;o.cv.width=w*D;o.cv.height=h*D;
 const step=w<220?4:5,cw=Math.ceil(w/step),ch=Math.ceil(h/step),off=document.createElement('canvas');off.width=cw;off.height=ch;const q=off.getContext('2d');
 const iw=o.img.naturalWidth||1200,ih=o.img.naturalHeight||800,sc=Math.max(cw/iw,ch/ih);q.drawImage(o.img,(cw-iw*sc)/2,(ch-ih*sc)/2,iw*sc,ih*sc);
 const d=q.getImageData(0,0,cw,ch).data;o.P=[];
 for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){const k=(y*cw+x)*4,r=d[k],g=d[k+1],b=d[k+2],l=Math.max(r,g,b);if(l<18)continue;
  const a=Math.random()*6.283,rr=Math.random()*Math.max(w,h);
  o.P.push({tx:x*step+step/2,ty:y*step+step/2,sx:w/2+Math.cos(a)*rr,sy:h/2+Math.sin(a)*rr*.8-h*.3,c:`rgb(${r&0xf0},${g&0xf0},${b&0xf0})`,s:.6+l/255*(step*.42),dl:Math.random()*.5,ox:0,oy:0})}
 o.P.sort((a,b)=>a.c<b.c?-1:a.c>b.c?1:0);return true}
function draw(o,now){const x=o.cv.getContext('2d');x.setTransform(o.D,0,0,o.D,0,0);x.clearRect(0,0,o.W,o.H);
 const t=(now-o.t0)/1000,hv=o.el.classList.contains('pth');let all=true,mov=false,lc='';
 for(const p of o.P){let k=cl((t-p.dl)/1.5);k=1-Math.pow(1-k,3);if(k<1)all=false;
  const X=p.sx+(p.tx-p.sx)*k,Y=p.sy+(p.ty-p.sy)*k;
  if(hv){const dx=X-o.hx,dy=Y-o.hy,dd=Math.hypot(dx,dy),f=dd<90?(1-dd/90)**2*38:0;p.ox+=((dd?dx/dd:0)*f-p.ox)*.18;p.oy+=((dd?dy/dd:0)*f-p.oy)*.18}else{p.ox*=.85;p.oy*=.85}
  if(Math.abs(p.ox)>.2||Math.abs(p.oy)>.2)mov=true;
  if(p.c!==lc){lc=p.c;x.fillStyle=lc}x.fillRect(X+p.ox-p.s/2,Y+p.oy-p.s/2,p.s,p.s)}
 if(all)o.el.classList.add('ptd');return !all||hv||mov}
function start(o){if(o.run)return;o.run=true;const f=now=>{if(draw(o,now))requestAnimationFrame(f);else o.run=false};requestAnimationFrame(f)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const o=T.find(c=>c.el===e.target);
 const go=()=>{let ok;try{ok=sample(o)}catch(err){o.el.classList.add('ptd');io.unobserve(o.el);return}if(!ok)return;io.unobserve(o.el);setTimeout(()=>{o.t0=performance.now();start(o)},T.indexOf(o)*200)};
 o.img.complete&&o.img.naturalWidth?go():o.img.addEventListener('load',go,{once:true})}),{threshold:.3});
T.forEach(o=>io.observe(o.el));
if(FINE)T.forEach(o=>{o.el.addEventListener('pointermove',e=>{const r=o.el.getBoundingClientRect();o.hx=e.clientX-r.left;o.hy=e.clientY-r.top;if(o.el.classList.contains('ptd')){o.el.classList.add('pth');start(o)}});
 o.el.addEventListener('pointerleave',()=>{o.el.classList.remove('pth');o.hx=o.hy=-999})});
addEventListener('resize',()=>T.forEach(o=>{try{if(o.P&&sample(o)){o.t0=-1e9;start(o)}}catch(err){}}));
}
}

/* Opción B: los tres cuadros de «Por qué AnalytIA» como acordeón que se expande */
{
const box=document.querySelector('#mensajes .hm3');
if(box){
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
box.classList.add('acc');
const cards=[...box.querySelectorAll('.hm')];
cards.forEach((el,i)=>{const d=el.querySelector('div'),p=d.querySelector('p'),m=d.querySelector('.more');
 const hid=document.createElement('div');hid.className='hid';const inn=document.createElement('div');hid.appendChild(inn);if(p)inn.appendChild(p);if(m)inn.appendChild(m);d.appendChild(hid);
 const bar=document.createElement('i');bar.className='accln';bar.setAttribute('aria-hidden','true');el.appendChild(bar);if(!i)el.classList.add('on')});
let cur=0,tm=null;
function setA(k){cur=k;cards.forEach((el,i)=>el.classList.toggle('on',i===k));clearTimeout(tm);if(!RM)tm=setTimeout(()=>{if(!box.classList.contains('hold'))setA((cur+1)%cards.length)},5000)}
cards.forEach((el,i)=>{
 el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){box.classList.add('hold');if(cur!==i)setA(i)}});
 el.addEventListener('focus',()=>setA(i));
 el.addEventListener('click',e=>{if(cur!==i){e.preventDefault();setA(i)}})}); // primer toque abre, segundo navega
box.addEventListener('pointerleave',()=>{box.classList.remove('hold');setA(cur)});
new IntersectionObserver(es=>{if(es[0].isIntersecting)setA(cur);else clearTimeout(tm)},{threshold:.3}).observe(box);
}
}


/* Edificio de «Cuatro líneas de servicio»: la imagen de fondo se construye de abajo arriba con una línea de luz
   y después la recorre un barrido suave. Copia el estilo calculado del fondo (.bgimg:before) para no cambiar su encuadre. */
{
const sec=document.getElementById('resumen-servicios');
if(sec&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
const fx=document.createElement('div');fx.className='edfx';fx.setAttribute('aria-hidden','true');fx.innerHTML='<div class="edimg"></div><div class="edsw"></div><div class="edln"></div>';
const bi=fx.querySelector('.edimg'),bl=fx.querySelector('.edln'),bs=fx.querySelector('.edsw');let ih=0,iw=0,k=0,started=false;
function fit(){const cs=getComputedStyle(sec,'::before');if(!cs||cs.backgroundImage==='none')return false;
 ['backgroundImage','backgroundSize','backgroundPosition','opacity'].forEach(p=>bi.style[p]=cs[p]);
 ['maskImage','webkitMaskImage','maskComposite','webkitMaskComposite','maskSize','maskPosition','maskRepeat'].forEach(p=>{if(cs[p]!==undefined)fx.style[p]=cs[p]});
 const W=sec.clientWidth,bs0=cs.backgroundSize.split(' ')[0];
 if(bs0.startsWith('min('))iw=Math.min(W*.62,980);else if(bs0.endsWith('%'))iw=W*parseFloat(bs0)/100;else iw=parseFloat(bs0)||W*.62;
 ih=iw*2/3;[bl,bs].forEach(e=>{e.style.width=iw+'px'});fx.style.setProperty('--ih',ih+'px');return true}
function paint(){const y=ih*(1-k);bi.style.clipPath=`inset(${y}px 0 0 0)`;bl.style.top=y+'px';bl.style.opacity=k>0&&k<1?1:0}
function build(){if(started)return;started=true;const t0=performance.now(),D=2400;
 const f=now=>{const p=Math.min(1,(now-t0)/D);k=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;paint();if(p<1)requestAnimationFrame(f);else fx.classList.add('done')};requestAnimationFrame(f)}
sec.prepend(fx);
if(fit()){sec.classList.add('edfx-on');paint();
 const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){fit();build();io.disconnect()}},{threshold:.2});io.observe(sec);
 addEventListener('resize',()=>{fit();paint()})}
else fx.remove();
}
}

/* Cajas de años de «Experiencia real»: al entrar, los años se descifran cifra a cifra y una línea fina
   con un punto de luz recorre 2026 → 2030 → 2035 encendiendo cada caja; se repite cada pocos segundos. */
{
const box=document.querySelector('.hqn');
if(box&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
box.classList.add('hqfx');const ln=document.createElement('span');ln.className='hqline';ln.setAttribute('aria-hidden','true');ln.innerHTML='<i></i>';box.prepend(ln);
const cards=[...box.querySelectorAll(':scope>div')],yrs=cards.map(c=>c.querySelector('b'));yrs.forEach(b=>{b.dataset.y=b.textContent;b.setAttribute('aria-label',b.textContent)});
const G='0123456789#%&*$@';
function decrypt(b,delay){if(!/^\d+$/.test(b.dataset.y))return;const y=b.dataset.y,t0=performance.now()+delay,D=900;
 const f=now=>{const p=(now-t0)/D;if(p<0){b.textContent=y.replace(/./g,()=>G[Math.floor(Math.random()*G.length)]);requestAnimationFrame(f);return}
  const k=Math.floor(Math.min(1,p)*y.length);b.textContent=y.slice(0,k)+y.slice(k).replace(/./g,()=>G[Math.floor(Math.random()*G.length)]);if(p<1)requestAnimationFrame(f);else b.textContent=y};requestAnimationFrame(f)}
const vert=()=>{const v=cards[1].offsetTop>cards[0].offsetTop+5;box.classList.toggle('hqvt',v);return v};vert();addEventListener('resize',vert);
let run=false,vis=false,tm=null;
function sweep(){if(run)return;run=true;const t0=performance.now(),D=2600,v=vert(),L=v?box.clientHeight:box.clientWidth;
 const mids=cards.map(c=>v?(c.offsetTop+c.offsetHeight/2)/L:(c.offsetLeft+c.offsetWidth/2)/L),hit=cards.map(()=>false);
 const f=now=>{const p=Math.min(1,(now-t0)/D),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;box.style.setProperty('--hqp',(e*100).toFixed(2)+'%');box.style.setProperty('--hqo',p<1?1:0);
  mids.forEach((m,i)=>{if(!hit[i]&&e>=m){hit[i]=true;cards[i].classList.add('hqhit');setTimeout(()=>cards[i].classList.remove('hqhit'),1100)}});
  if(p<1)requestAnimationFrame(f);else{setTimeout(()=>{box.style.setProperty('--hqp','0%')},900);run=false;if(vis)tm=setTimeout(sweep,4200)}};requestAnimationFrame(f)}
let first=true;
new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis){if(first){first=false;yrs.forEach((b,i)=>decrypt(b,i*300));setTimeout(sweep,500)}else if(!run){clearTimeout(tm);tm=setTimeout(sweep,600)}}else clearTimeout(tm)},{threshold:.5}).observe(box);
}
}
