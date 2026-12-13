/* Imagen «De la idea a la plataforma en marcha» en movimiento: pulsos de luz (datos) que recorren los cables
   entre el servidor central y los cuatro de alrededor, luces de los racks que parpadean y núcleo central que late.
   Usa la propia foto y un mapa (img/servidores/mapa.png) que marca, píxel a píxel, los cables (posición a lo largo
   del cable y nº de cable) y las luces de los racks. Con prefers-reduced-motion se queda la imagen fija. */
{
const im=document.querySelector('img[data-anim="servidores"]');
if(im&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
const BASE=window.SRV_BASE!=null?window.SRV_BASE:'img/servidores/';
const cv=document.createElement('canvas');cv.className=im.className+' pcv';cv.setAttribute('aria-hidden','true');
const x=cv.getContext('2d');
const L=src=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=src});
const W=1200,H=800,FT=window.SRV_T!=null?window.SRV_T:null;
/* extremos de cada cable (lado del servidor) y si su mapa va del servidor al centro (1) o al revés (0) */
const END=[[275,152],[925,150],[352,540],[850,540]],INV=[1,1,0,0],CORE=[605,205];
/* paquetes: cable, desfase, velocidad (vueltas/s), sentido (1 = del centro hacia fuera) */
const PK=[[0,0,.8,1],[0,.55,.8,-1],[1,.25,.8,1],[1,.8,.8,-1],[2,.1,.8,1],[2,.62,.8,-1],[3,.38,.8,1],[3,.9,.8,-1]];
let photo,ov,od,og,gx,cab,led,run=false,vis=false,t0=performance.now();
function size(){const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=Math.max(1,Math.round(r.width*d));cv.height=Math.max(1,Math.round(r.height*d))}
function prep(map){
 const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.drawImage(map,0,0);
 const D=g.getImageData(0,0,W,H).data,cs=[],ls=[];
 for(let i=0,p=0;p<W*H;p++,i+=4){const a=D[i+3];if(!a)continue;const id=D[i+1];
  if(id>=1&&id<=4){const k=id-1,s=D[i]/255;cs.push(p,k,INV[k]?1-s:s,a/255)}else if(id>=100)ls.push(p,(id-100)/150,a/255)}
 cab=Float32Array.from(cs);led=Float32Array.from(ls);
 ov=document.createElement('canvas');ov.width=W;ov.height=H;og=ov.getContext('2d');od=og.createImageData(W,H);
 gx=document.createElement('canvas');gx.width=W/6;gx.height=H/6}
function glow(cx,cy,r,a,col){if(a<=0)return;x.save();x.globalCompositeOperation='lighter';const g=x.createRadialGradient(cx,cy,0,cx,cy,r);
 g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.restore()}
function frame(now){
 const t=FT!=null?+FT/1000:(now-t0)/1000,d=od.data;
 const k=Math.max(cv.width/W,cv.height/H);x.setTransform(k,0,0,k,(cv.width-W*k)/2,(cv.height-H*k)/2);
 x.globalCompositeOperation='source-over';x.drawImage(photo,0,0,W,H);
 /* posición de cada paquete (0 = centro, 1 = servidor) */
 const pos=PK.map(([c,o,v,dir])=>{let u=(t*v+o)%1;return[c,dir>0?u:1-u]});
 for(let n=0;n<cab.length;n+=4){const p=cab[n],c=cab[n+1],s=cab[n+2],a=cab[n+3];let I=0;
  for(const [pc,pp] of pos){if(pc!==c)continue;const q=(s-pp)/.05;if(q>-3&&q<3)I+=Math.exp(-q*q)*1.6}
  const v=Math.min(1,I*a),i=p*4;d[i]=210*v;d[i+1]=250*v;d[i+2]=255*v;d[i+3]=255}
 for(let n=0;n<led.length;n+=3){const p=led[n],ph=led[n+1],a=led[n+2];
  const f=Math.sin(t*(2.2+ph*5)+ph*40),v=(f>.55?1:f>.2?.35:0)*a,i=p*4;d[i]=120*v;d[i+1]=225*v;d[i+2]=255*v;d[i+3]=255}
 og.putImageData(od,0,0);
 x.globalCompositeOperation='lighter';x.drawImage(ov,0,0);
 /* halo: la misma capa reducida y ampliada (desenfoque barato) */
 const gg=gx.getContext('2d');gg.clearRect(0,0,gx.width,gx.height);gg.drawImage(ov,0,0,gx.width,gx.height);
 x.globalAlpha=.9;x.drawImage(gx,0,0,W,H);x.drawImage(gx,-3,-3,W+6,H+6);x.globalAlpha=1;
 /* núcleo central que late y destello al llegar cada paquete a su servidor */
 glow(CORE[0],CORE[1],120,.22+.14*Math.sin(t*3.2),'110,220,255');
 for(const [c,pp] of pos){const e=END[c],a=pp>.9?(pp-.9)*10:0,b=pp<.08?(.08-pp)*12:0;glow(e[0],e[1],60,a*.6,'120,230,255');if(b)glow(CORE[0],CORE[1]+150,90,b*.35,'120,230,255')}
 x.globalCompositeOperation='source-over';
 if(run)requestAnimationFrame(frame)}
function go(){if(run||!vis||document.hidden)return;run=true;requestAnimationFrame(frame)}
Promise.all([L(im.currentSrc||im.src),L((window.SRV_SRC&&window.SRV_SRC.mapa)||BASE+'mapa.png')]).then(([p,m])=>{photo=p;prep(m);
 im.after(cv);im.style.display='none';size();new ResizeObserver(size).observe(cv);
 new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)go();else run=false}).observe(cv);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)run=false;else go()})}).catch(()=>{});
}
}
