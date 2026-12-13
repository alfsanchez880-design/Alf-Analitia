/* Método: las tres fases en un único panel. Un número gigante hecho de partículas se transforma 1 → 2 → 3
   mientras el texto de cada fase entra letra a letra y sus pasos se encienden. No cambia ningún texto
   (los textos son los mismos <article class="phase">; sin JS se ven las tres tarjetas de siempre). */
{
const box=document.querySelector('#metodo .phases');
if(box){
const P=[...box.querySelectorAll('.phase')],RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
box.classList.add('pstage');
const cv=document.createElement('canvas');cv.className='pnum';cv.setAttribute('aria-hidden','true');
const slides=document.createElement('div');slides.className='pslides';P.forEach(p=>slides.appendChild(p));
const bar=document.createElement('div');bar.className='pbar';
const segs=P.map((p,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',(p.querySelector('small')||p).textContent.trim());b.innerHTML='<i></i>';bar.appendChild(b);b.addEventListener('click',()=>go(i,true));return b});
box.append(cv,slides,bar);
/* letras del título para la entrada letra a letra (el texto no cambia) */
P.forEach(p=>{const h=p.querySelector('h3');if(!h)return;const t=h.textContent;h.setAttribute('aria-label',t);h.textContent='';[...t].forEach((c,k)=>{const sp=document.createElement('span');sp.className='pl';sp.setAttribute('aria-hidden','true');sp.style.setProperty('--k',k);sp.textContent=c===' '?'\u00a0':c;h.appendChild(sp)})});
const DUR=5200;let cur=-1,timer=0,hover=false,vis=false,chT=[];
function go(i,user){i=(i+P.length)%P.length;if(i===cur&&!user)return;cur=i;
 P.forEach((p,j)=>{p.classList.toggle('cur',j===i);p.classList.toggle('out',j!==i&&p.classList.contains('cur'))});
 chT.forEach(clearTimeout);chT=[];P.forEach(p=>p.querySelectorAll('.pst span').forEach(s=>s.classList.remove('lit')));
 [...P[i].querySelectorAll('.pst span')].forEach((s,k)=>chT.push(setTimeout(()=>s.classList.add('lit'),900+k*700)));
 segs.forEach((b,j)=>{b.classList.toggle('done',j<i);b.classList.remove('run');if(j===i){void b.offsetWidth;b.classList.add('run')}});
 box.style.setProperty('--pd',DUR+'ms');morph(i);clearTimeout(timer);if(!RM)timer=setTimeout(tick,DUR)}
function tick(){if(!vis){return}if(hover){timer=setTimeout(tick,600);return}go(cur+1)}
box.addEventListener('pointerenter',()=>{hover=true;box.classList.add('hold')});box.addEventListener('pointerleave',()=>{hover=false;box.classList.remove('hold')});

/* ---------- partículas ---------- */
const x=cv.getContext('2d');let W=0,H=0,D=1,pts=[],tg=[[],[],[]],mx=-1e4,my=-1e4,run=false;
const N=()=>W<420?1100:2200;
function sample(n){const o=document.createElement('canvas');o.width=W;o.height=H;const q=o.getContext('2d');const fs=Math.min(H*.95,W*.95);q.font=`700 ${fs}px Sora, Inter, sans-serif`;q.textAlign='center';q.textBaseline='middle';q.fillStyle='#fff';q.fillText(String(n),W/2,H*.53);
 const d=q.getImageData(0,0,W,H).data,c=[],st=Math.max(2,Math.round(Math.sqrt(W*H/16000)));for(let y=0;y<H;y+=st)for(let xx=0;xx<W;xx+=st)if(d[(y*W+xx)*4+3]>128)c.push([xx,y]);
 for(let i=c.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[c[i],c[j]]=[c[j],c[i]]}return c}
function size(){const r=cv.getBoundingClientRect();if(!r.width)return;D=Math.min(2,devicePixelRatio||1);W=Math.round(r.width);H=Math.round(r.height);cv.width=W*D;cv.height=H*D;
 tg=[1,2,3].map(sample);const n=N();if(pts.length!==n)pts=Array.from({length:n},(_,i)=>({x:Math.random()*W,y:Math.random()*H,vx:0,vy:0,s:1+Math.random()*1.5,h:Math.random(),i}));
 if(cur>=0)assign(cur)}
function assign(i){const T=tg[i];if(!T.length)return;pts.forEach((p,k)=>{const t=T[k%T.length];p.tx=t[0]+(Math.random()-.5)*1.2;p.ty=t[1]+(Math.random()-.5)*1.2})}
function morph(i){if(!W)size();assign(i);if(RM){pts.forEach(p=>{p.x=p.tx;p.y=p.ty});draw(0);return}
 const cx=W/2,cy=H/2;pts.forEach(p=>{const a=Math.atan2(p.y-cy,p.x-cx)+(Math.random()-.5)*1.2,f=6+Math.random()*10;p.vx+=Math.cos(a)*f+(p.y-cy)*.04;p.vy+=Math.sin(a)*f-(p.x-cx)*.04;p.dl=Math.random()*14})}
function draw(t){x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);
 const cx=W/2,cy=H*.53,g=x.createRadialGradient(cx,cy,0,cx,cy,Math.min(W,H)*.55);g.addColorStop(0,'rgba(0,228,215,.16)');g.addColorStop(.5,'rgba(36,118,255,.07)');g.addColorStop(1,'rgba(36,118,255,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
 /* anillo orbital */
 x.save();x.translate(cx,cy);x.rotate(-.18);x.scale(1,.3);x.strokeStyle='rgba(127,233,255,.18)';x.lineWidth=1;x.beginPath();x.arc(0,0,Math.min(W,H)*.46,0,7);x.stroke();
 for(let k=0;k<3;k++){const a=t*1.1+k*2.09,r=Math.min(W,H)*.46;x.fillStyle=k===cur?'rgba(191,248,255,1)':'rgba(0,228,215,.6)';x.beginPath();x.arc(Math.cos(a)*r,Math.sin(a)*r,k===cur?5:3,0,7);x.fill()}x.restore();
 x.globalCompositeOperation='lighter';
 for(const p of pts){if(p.dl>0){p.dl--;}else{p.vx+=(p.tx-p.x)*.045;p.vy+=(p.ty-p.y)*.045}
  const dx=p.x-mx,dy=p.y-my,dd=dx*dx+dy*dy;if(dd<2500){const f=(2500-dd)/2500*2.2,l=Math.sqrt(dd)||1;p.vx+=dx/l*f;p.vy+=dy/l*f}
  p.vx*=.86;p.vy*=.86;p.x+=p.vx;p.y+=p.vy;
  const sp=Math.min(1,Math.hypot(p.vx,p.vy)/6),tw=.65+.35*Math.sin(t*3+p.i);const c=p.h<.5?`rgba(${36+Math.round(p.h*2*0)},${118+Math.round(110*p.h*2)},255,`:`rgba(0,${200+Math.round(28*(p.h-.5)*2)},${215+Math.round(40*(1-p.h))},`;
  x.fillStyle=c+(.75*tw+.25*sp)+')';const s=p.s*(1+sp*1.5);x.fillRect(p.x-s/2,p.y-s/2,s,s);
  if(p.i%9===0){x.fillStyle='rgba(191,248,255,'+(.5*tw)+')';x.fillRect(p.x-.6,p.y-.6,1.2,1.2)}}
 x.globalCompositeOperation='source-over'}
const t0=performance.now();const loop=n=>{if(!run)return;draw((n-t0)/1000);requestAnimationFrame(loop)};
cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});cv.addEventListener('pointerleave',()=>{mx=my=-1e4});
new ResizeObserver(()=>{const w=W;size();if(W!==w&&cur>=0){pts.forEach(p=>{p.x=p.tx;p.y=p.ty})}}).observe(cv);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{size()});
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis){if(cur<0){size();go(0)}else{clearTimeout(timer);timer=setTimeout(tick,DUR)}if(!run&&!RM){run=true;requestAnimationFrame(loop)}}else{run=false;clearTimeout(timer)}},{threshold:.3}).observe(box);
}
}
