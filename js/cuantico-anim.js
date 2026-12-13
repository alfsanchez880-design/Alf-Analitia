/* Imagen «IA y criptografía poscuántica» en movimiento. Las dos esferas (qubits) orbitan 360° alrededor del
   ordenador, pasando por detrás (más pequeñas, tapadas por la columna) y por delante, unidas a él por su haz.
   Cada 4 s: el anillo superior late, la luz baja por los niveles, sale un pulso por cada haz y, al llegar, las dos
   esferas cambian de estado a la vez y en espejo (entrelazamiento), con un destello, y se enciende la Ψ.
   Las esferas son de cristal (modo «screen»): se ve el ordenador a través de ellas. Dentro, una red neuronal 3D que gira con ella y por la que viajan fotones.
   Capas recortadas de la propia foto (img/cuantico/). Con prefers-reduced-motion se queda la imagen fija.
   Sirve para la imagen de la tarjeta (img[data-anim="cuantico"], la sustituye) y para la escena de la sección Cuántica
   (div[data-anim="cuantico"], p. ej. #qviz: se dibuja dentro ocupándolo entero). */
{
const QA_RUN=im=>{
const BASE=window.QA_BASE!=null?window.QA_BASE:'img/cuantico/',isImg=im.tagName==='IMG';
const cv=document.createElement('canvas');cv.className=isImg?im.className+' pcv':'qacv';cv.setAttribute('aria-hidden','true');
if(!isImg)cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block';
const x=cv.getContext('2d');
const L=src=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=src});
const W=1600,H=900,FT=window.QA_T!=null?window.QA_T:null;
/* órbita: centro, radios (elipse en perspectiva), vuelta completa en ORB s */
const OC=[800,456],RX=458,RY=58,ORB=9,SR=142,COL=[650,230];
const CORE=[800,450],T=4,EMIT=.9,FLY=.85,TURN=.55,RING=[800,128],LEV=[270,385,495,605],PSI=[800,742];
const cl=v=>v<0?0:v>1?1:v,ez=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
let DT=0,I,run=false,vis=false,t0=performance.now();
function size(){const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=Math.max(1,Math.round(r.width*d));cv.height=Math.max(1,Math.round(r.height*d))}
function glow(cx,cy,rx,ry,a){if(a<=0)return;x.save();x.globalCompositeOperation='lighter';x.translate(cx,cy);x.scale(1,ry/rx);
 const g=x.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,`rgba(200,245,255,${a})`);g.addColorStop(.35,`rgba(90,210,255,${a*.45})`);g.addColorStop(1,'rgba(36,140,255,0)');
 x.fillStyle=g;x.beginPath();x.arc(0,0,rx,0,7);x.fill();x.restore()}
/* haz del ordenador a la esfera: línea de luz con halo */
function beam(q){const dx=q.x-CORE[0],dy=q.y-CORE[1],len=Math.hypot(dx,dy);x.save();x.globalCompositeOperation='lighter';
 x.translate(CORE[0],CORE[1]);x.rotate(Math.atan2(dy,dx));
 for(const [h,a] of [[26*q.s,.10],[10*q.s,.25],[3.5*q.s,.9]]){const g=x.createLinearGradient(0,0,len,0);
  g.addColorStop(0,`rgba(120,225,255,${a*.6})`);g.addColorStop(.5,`rgba(120,225,255,${a})`);g.addColorStop(1,`rgba(190,245,255,${a})`);
  x.fillStyle=g;x.fillRect(0,-h/2,len,h)}
 x.restore()}
/* red neuronal 3D dentro de cada esfera: nodos (superficie + interior), conexiones a los vecinos más cercanos
   y fotones que viajan por ellas saltando de conexión en conexión */
function mkNet(seed){let r=seed;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;
 const P=[],NS=40;for(let i=0;i<NS;i++){const y=1-2*(i+.5)/NS,rr=Math.sqrt(1-y*y),a=i*2.39996;P.push([Math.cos(a)*rr*.86,y*.86,Math.sin(a)*rr*.86])}
 for(let i=0;i<14;i++){const u=rnd()*2-1,a=rnd()*6.283,rr=Math.sqrt(1-u*u),R=.25+rnd()*.4;P.push([Math.cos(a)*rr*R,u*R,Math.sin(a)*rr*R])}
 const E=[],adj=P.map(()=>[]),key=new Set();
 P.forEach((p,i)=>{P.map((q,j)=>[j,Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])]).filter(([j])=>j!==i).sort((a,b)=>a[1]-b[1]).slice(0,i<NS?3:4).forEach(([j])=>{
  const k=i<j?i+'-'+j:j+'-'+i;if(!key.has(k)){key.add(k);adj[i].push(E.length);adj[j].push(E.length);E.push([i,j])}})});
 const F=[];for(let i=0;i<16;i++)F.push({e:Math.floor(rnd()*E.length),d:rnd()<.5?1:-1,p:rnd(),v:.9+rnd()*1.2});
 return{P,E,adj,F,rnd}}
const NET=[mkNet(11),mkNet(29)];let lastT=null;
function netDraw(q,i,ang,dt){const N=NET[i],R=SR*.92*q.s,yaw=(i?-1:1)*ang*1.4,ty=.38,cy=Math.cos(yaw),sy=Math.sin(yaw),ct=Math.cos(ty),st=Math.sin(ty);
 const pr=N.P.map(([a,b,c])=>{const X=a*cy+c*sy,Z=-a*sy+c*cy,Y=b*ct-Z*st,Z2=b*st+Z*ct,k=1/(1+Z2*.35);return[q.x+X*R*k,q.y+Y*R*k,Z2]});
 x.save();x.globalCompositeOperation='lighter';x.lineWidth=1.1*q.s;
 for(const [a,b] of N.E){const z=(pr[a][2]+pr[b][2])/2,al=.10+.22*(1-z)/2;x.strokeStyle=`rgba(120,220,255,${al})`;x.beginPath();x.moveTo(pr[a][0],pr[a][1]);x.lineTo(pr[b][0],pr[b][1]);x.stroke()}
 for(const p of pr){const al=.35+.5*(1-p[2])/2;x.fillStyle=`rgba(170,235,255,${al})`;x.beginPath();x.arc(p[0],p[1],1.9*q.s,0,7);x.fill()}
 /* fotones */
 for(const f of N.F){f.p+=f.v*dt;while(f.p>=1){f.p-=1;const [a,b]=N.E[f.e],end=f.d>0?b:a,opts=N.adj[end].filter(e=>e!==f.e),ne=opts.length?opts[Math.floor(N.rnd()*opts.length)]:f.e;f.e=ne;f.d=N.E[ne][0]===end?1:-1}
  const [a,b]=N.E[f.e],A=f.d>0?pr[a]:pr[b],B=f.d>0?pr[b]:pr[a],px=A[0]+(B[0]-A[0])*f.p,py=A[1]+(B[1]-A[1])*f.p,z=A[2]+(B[2]-A[2])*f.p,al=.45+.55*(1-z)/2;
  const tx=A[0]+(B[0]-A[0])*Math.max(0,f.p-.35),tyy=A[1]+(B[1]-A[1])*Math.max(0,f.p-.35);
  const g=x.createLinearGradient(tx,tyy,px,py);g.addColorStop(0,'rgba(120,230,255,0)');g.addColorStop(1,`rgba(220,250,255,${al})`);x.strokeStyle=g;x.lineWidth=2.2*q.s;x.beginPath();x.moveTo(tx,tyy);x.lineTo(px,py);x.stroke();
  const gg=x.createRadialGradient(px,py,0,px,py,7*q.s);gg.addColorStop(0,`rgba(255,255,255,${al})`);gg.addColorStop(.4,`rgba(140,230,255,${al*.6})`);gg.addColorStop(1,'rgba(36,140,255,0)');x.fillStyle=gg;x.beginPath();x.arc(px,py,7*q.s,0,7);x.fill()}
 x.restore()}
function sphere(q,i,ang){const sp=I['e'+(i+1)],hz=I['h'+(i+1)];
 x.save();x.translate(q.x,q.y);x.scale(q.s,q.s);x.save();x.globalCompositeOperation='screen';x.rotate((i?-1:1)*ang);x.drawImage(sp,-SR,-SR);x.restore();x.save();x.globalCompositeOperation='screen';
 x.rotate(Math.atan2(q.y-CORE[1],q.x-CORE[0])+(q.x<CORE[0]?Math.PI:0));x.drawImage(hz,-hz.width/2,-16);x.restore();x.restore();netDraw(q,i,ang,DT)}
function frame(now){
 const t=FT!=null?+FT/1000:(now-t0)/1000,n=Math.floor(t/T),u0=t-n*T,u=u0-EMIT;DT=lastT==null?0:Math.min(.05,Math.max(0,t-lastT));lastT=t;
 const k=Math.max(cv.width/W,cv.height/H);x.setTransform(k,0,0,k,(cv.width-W*k)/2,(cv.height-H*k)/2);
 x.drawImage(I.bg,0,0,W,H);
 /* posición de cada esfera en la órbita (z>0 = por detrás) */
 const Q=[Math.PI,0].map(p0=>{const f=p0+t*2*Math.PI/ORB,z=Math.sin(f);return{x:OC[0]+RX*Math.cos(f),y:OC[1]-RY*z,s:1-.24*z,z}});
 const turn=n+ez(cl((u-FLY)/TURN)),ang=t*.25+turn*Math.PI/2;
 const draw=i=>{beam(Q[i]);sphere(Q[i],i,ang)};
 [0,1].filter(i=>Q[i].z>0).sort((a,b)=>Q[b].z-Q[a].z).forEach(draw);
 x.drawImage(I.col,COL[0],COL[1]);
 [0,1].filter(i=>Q[i].z<=0).sort((a,b)=>Q[b].z-Q[a].z).forEach(draw);
 /* el anillo superior late y la luz baja por los niveles del ordenador */
 const rp=Math.exp(-Math.pow((u0-.2)/.18,2));glow(RING[0],RING[1],260,70,.25+.5*rp);
 LEV.forEach((y,i)=>{const a=Math.exp(-Math.pow((u0-.3-i*.15)/.1,2));glow(800,y,150,22,a*.8)});
 /* pulso del ordenador hacia las dos esferas */
 if(u>=0){const e=cl(u/.25);glow(CORE[0],CORE[1],110,90,(u<.25?e:1-cl((u-.25)/.5))*.55)}
 if(u>=0&&u<FLY){const p=ez(u/FLY);for(const q of Q){const px=CORE[0]+(q.x-CORE[0])*p,py=CORE[1]+(q.y-CORE[1])*p,a=q.z>0&&Math.abs(px-800)<150?.25:1;
  glow(px,py,110*q.s,18*q.s,a);glow(px,py,30*q.s,30*q.s,a);glow(px,py,11,11,a)}}
 /* destello en las dos esferas al llegar y la Ψ de abajo se enciende con la medida */
 const f=u>=FLY?Math.exp(-(u-FLY)*4):0;
 if(f>0.01){Q.forEach(q=>{glow(q.x,q.y,SR*1.1*q.s,SR*1.1*q.s,f*.55);glow(q.x,q.y,40*q.s,40*q.s,f)});
  glow(PSI[0],PSI[1],70,60,f*.9);glow(PSI[0],PSI[1]+40,160,30,f*.5)}
 if(run)requestAnimationFrame(frame)}
function go(){if(run||!vis||document.hidden)return;run=true;requestAnimationFrame(frame)}
const S=n=>(window.QA_SRC&&window.QA_SRC[n])||BASE+n+'.webp';
Promise.all(['fondo','columna','esfera1','esfera2','haz1','haz2'].map(n=>L(S(n)))).then(([bg,col,e1,e2,h1,h2])=>{I={bg,col,e1,e2,h1,h2};
 if(isImg){im.after(cv);im.style.display='none'}else im.prepend(cv);size();new ResizeObserver(size).observe(cv);
 new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)go();else run=false}).observe(cv);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)run=false;else go()})}).catch(()=>{});
};
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.querySelectorAll('[data-anim="cuantico"]').forEach(QA_RUN);
}
