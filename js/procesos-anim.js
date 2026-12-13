/* Imagen «Pintamos tus procesos» en movimiento, como un brazo de recoger y colocar:
   1) el brazo baja con la tapa en vertical (giran a la vez hombro y codo, como un brazo real de dos eslabones), 2) entra despacio
   y deja la tapa sobre la caja, 3) sube, 4) la cinta avanza y aparece una tapa nueva en la pinza.
   La pinza se mantiene vertical (la muñeca compensa el giro del antebrazo). Capas recortadas de la propia imagen.
   Con prefers-reduced-motion se queda la imagen fija. */
{
const im=document.querySelector('img[data-anim="procesos"]');
if(im&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
const BASE=window.PROC_BASE!=null?window.PROC_BASE:'img/procesos/';
const cv=document.createElement('canvas');cv.className=im.className+' pcv';cv.setAttribute('aria-hidden','true');
const x=cv.getContext('2d');
const L=n=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=(window.PROC_SRC&&window.PROC_SRC[n])||BASE+n+'.webp'});
/* geometría en la imagen original (1200×800) */
const CUBE={ox:324,oy:385,ax:486,ay:640},FO={ox:238,oy:0},GR={ox:360,oy:110};
const S=[[-150,880,1.55,0],[486,640,1,1],[791,532,.75,1],[1005,455,.57,1],[1118,418,.44,0]];
/* brazo de dos eslabones: hombro S (fijo), codo E y muñeca W tal como están en la foto */
const S0=[85,350],E=[185,8],W=[480,140],UO=[-30,-40],DROP=85,T=7600,SPD=4;/* SPD: velocidad (×4 sobre la versión inicial) */
const L1=Math.hypot(E[0]-S0[0],E[1]-S0[1]),L2=Math.hypot(W[0]-E[0],W[1]-E[1]);
const A0=Math.atan2(E[1]-S0[1],E[0]-S0[0]),B0=Math.atan2(W[1]-E[1],W[0]-E[0]);
const cl=v=>v<0?0:v>1?1:v,ez=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,lerp=(a,b,t)=>a+(b-a)*t,seg=(t,a,b)=>ez(cl((t-a)/(b-a)));
/* cinemática inversa: para que la muñeca baje d px en vertical, el hombro y el codo giran a la vez (codo arriba) */
function ik(d){const tx=W[0],ty=W[1]+d,dx=tx-S0[0],dy=ty-S0[1],D=Math.hypot(dx,dy);
 const c=Math.acos(Math.max(-1,Math.min(1,(L1*L1+D*D-L2*L2)/(2*L1*D)))),a=Math.atan2(dy,dx)-c;
 const ex=S0[0]+L1*Math.cos(a),ey=S0[1]+L1*Math.sin(a);return{a:a-A0,b:Math.atan2(ty-ey,tx-ex)-B0,e:[ex,ey]}}
const FT=window.PROC_T!=null?window.PROC_T:null;let I,FX=null,LIDC=null,run=false,vis=false,t0=performance.now();
function size(){const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=Math.max(1,Math.round(r.width*d));cv.height=Math.max(1,Math.round(r.height*d))}
/* antebrazo prolongado hacia arriba siguiendo su eje, para que al girar nunca se vea el corte del borde de la foto */
function mkFore(){const P=360,c=document.createElement('canvas'),f=I.fore;c.width=f.width+P*1.6;c.height=f.height+P;const g=c.getContext('2d'),ox=P*1.545,oy=P;
 for(let h=P;h>0;h-=2){g.drawImage(f,0,0,f.width,3,ox-1.545*h,oy-h,f.width,3)}
 g.drawImage(f,ox,oy);FX={c,ox:FO.ox-ox,oy:FO.oy-oy}}
function mkLid(){const LY0=391,LY1=436,c=document.createElement('canvas'),sh=LY1-LY0;c.width=I.cube.width;c.height=sh;const g=c.getContext('2d');
 g.drawImage(I.cube,0,LY0-CUBE.oy,c.width,sh,0,0,c.width,sh);
 const d=g.getImageData(0,0,c.width,sh),D=d.data;for(let i=0;i<D.length;i+=4){const l=Math.max(D[i],D[i+1],D[i+2]),k=l<70?0:Math.min(1,(l-70)/90);D[i]*=k;D[i+1]*=k;D[i+2]*=k}g.putImageData(d,0,0);
 g.globalCompositeOperation='destination-in';const m=g.createLinearGradient(0,0,0,sh);m.addColorStop(0,'#000');m.addColorStop(.62,'#000');m.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=m;g.fillRect(0,0,c.width,sh);LIDC={c,y0:LY0}}
function lidD(ax,ay,s,al){const dx=ax+(CUBE.ox-CUBE.ax)*s,dy=ay+(LIDC.y0-CUBE.ay)*s,w=LIDC.c.width*s,h=LIDC.c.height*s;
 x.save();x.globalCompositeOperation='lighter';x.globalAlpha=al;x.drawImage(LIDC.c,dx,dy,w,h);x.globalAlpha=al*.6;x.drawImage(LIDC.c,dx,dy,w,h);x.restore()}
function slot(f){const i=Math.floor(f),u=f-i,a=S[Math.max(0,Math.min(4,i))],b=S[Math.max(0,Math.min(4,i+1))];return[lerp(a[0],b[0],u),lerp(a[1],b[1],u),lerp(a[2],b[2],u),lerp(a[3],b[3],u)]}
function glow(cx,cy,rx,ry,a){if(a<=0)return;x.save();x.globalCompositeOperation='lighter';x.translate(cx,cy);x.scale(1,ry/rx);const g=x.createRadialGradient(0,0,0,0,0,rx);g.addColorStop(0,`rgba(120,220,255,${.55*a})`);g.addColorStop(.5,`rgba(36,118,255,${.25*a})`);g.addColorStop(1,'rgba(36,118,255,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,rx,0,7);x.fill();x.restore()}
function cube(f,lid){const [ax,ay,s,al]=slot(f);if(al<=.01)return;x.globalAlpha=al;
 x.drawImage(I.cube,ax+(CUBE.ox-CUBE.ax)*s,ay+(CUBE.oy-CUBE.ay)*s,I.cube.width*s,I.cube.height*s);x.globalAlpha=1;
 if(lid)lidD(ax,ay,s,al);glow(ax,ay-6*s,170*s,26*s,al*.6)}
/* recorrido vertical de la muñeca (px; negativo = por encima de la foto), como un brazo real de recoger y colocar:
   aproximación rápida hasta justo encima de la caja, entrada lenta, pausa al soltar, salida lenta y retirada rápida */
const UP=-85,NEAR=55;
function lift(t){
 if(t<1100)return lerp(UP,NEAR,seg(t,0,1100));          /* aproximación */
 if(t<1700)return lerp(NEAR,DROP,seg(t,1100,1700));      /* entrada lenta hasta apoyar la tapa */
 if(t<2100)return DROP;                                  /* suelta la tapa */
 if(t<2500)return lerp(DROP,NEAR,seg(t,2100,2500));      /* salida lenta */
 if(t<3300)return lerp(NEAR,UP,seg(t,2500,3300));        /* retirada */
 return UP}
function frame(now){
 const k=Math.max(cv.width/1200,cv.height/800);x.setTransform(k,0,0,k,(cv.width-1200*k)/2,(cv.height-800*k)/2);
 const t=FT!=null?+FT:((now-t0)*SPD)%T,d=lift(t),K=ik(d),o=[0,d];
 const placed=t>=1700,u=t<3300?0:t<5700?ez((t-3300)/2400):1;
 x.drawImage(I.plate,0,0);
 for(let i=4;i>=1;i--)cube(i-u,i===1&&placed);
 if(t>1600&&t<2500){const a=Math.sin(Math.PI*(t-1600)/900);glow(486,418,190,24,a*1.4)}
 /* antebrazo: gira en el codo, que a su vez se mueve con el brazo */
 x.save();x.translate(K.e[0],K.e[1]);x.rotate(K.b);x.translate(-E[0],-E[1]);x.drawImage(FX.c,FX.ox,FX.oy);x.restore();
 /* brazo: gira en el hombro (la articulación de abajo a la izquierda) */
 x.save();x.translate(S0[0],S0[1]);x.rotate(K.a);x.translate(-S0[0],-S0[1]);x.drawImage(I.upper,UO[0],UO[1]);x.restore();
 /* pinza: sigue a la muñeca y se mantiene vertical */
 x.drawImage(I.grip,GR.ox+o[0],GR.oy+o[1]);
 /* tapa en la pinza: la que se coloca y, después, una nueva que aparece */
 const lx=CUBE.ax+o[0],ly=CUBE.ay+o[1]-DROP;
 if(!placed)lidD(lx,ly,1,1);
 else if(t>3500){const a=cl((t-3500)/1500);lidD(lx,ly,1,a);glow(lx,ly-232,140,30,(1-a)*a*2.5)}
 if(run)requestAnimationFrame(frame)}
function go(){if(run||!vis||document.hidden)return;run=true;requestAnimationFrame(frame)}
Promise.all(['plate2','cube','upper','forearm','gripper'].map(L)).then(([plate,c,u,f,g])=>{I={plate,cube:c,upper:u,fore:f,grip:g};mkFore();mkLid();
 im.after(cv);im.style.display='none';size();new ResizeObserver(size).observe(cv);
 new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)go();else run=false}).observe(cv);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)run=false;else go()})}).catch(()=>{});
}
}
