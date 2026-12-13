/* «Plataformas web y móvil»: contenido de la pantalla y del móvil dibujado en canvas, con detalle y en movimiento.
   Mantiene los rótulos de cada panel (HTML); solo sustituye los gráficos sencillos por versiones ricas. */
{
const mon=document.querySelector('.platband .mon');
if(mon){
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const CY='0,228,215',BL='36,118,255',LT='191,248,255',AM='255,184,107';
const cl=v=>v<0?0:v>1?1:v,fr=v=>v-Math.floor(v),ez=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,hs=n=>fr(Math.sin(n*127.1+311.7)*43758.5453);
const rgba=(c,a)=>`rgba(${c},${a})`;
function glow(x,cx,cy,r,a,c=CY){if(a<=0)return;const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,rgba(LT,a));g.addColorStop(.35,rgba(c,a*.5));g.addColorStop(1,rgba(c,0));x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,7);x.fill()}
function rr(x,a,b,w,h,r){x.beginPath();x.roundRect(a,b,w,h,r)}
function poly(x,p){x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.closePath()}

const F=(s,wt=600)=>`${wt} ${s}px Inter,system-ui,sans-serif`;
const nf=(v,d=0)=>v.toLocaleString('es-ES',{minimumFractionDigits:d,maximumFractionDigits:d});
function txt(x,s,a,b,sz,c,al='left',wt=600){x.font=F(sz,wt);x.textAlign=al;x.textBaseline='middle';x.fillStyle=c;x.fillText(s,a,b)}
function pill(x,s,cx,cy,sz){x.font=F(sz,700);const tw=x.measureText(s).width+8,hh=sz+5;const g=x.createLinearGradient(cx-tw/2,0,cx+tw/2,0);g.addColorStop(0,rgba(BL,1));g.addColorStop(1,rgba(CY,1));x.fillStyle=g;rr(x,cx-tw/2,cy-hh/2,tw,hh,hh/2);x.fill();txt(x,s,cx,cy+.5,sz,'#00141a','center',700)}
function spark(x,a,b,w,h,t,seed,c=CY){x.strokeStyle=rgba(c,.95);x.lineWidth=1.3;x.beginPath();for(let i=0;i<=16;i++){const v=.45+.2*Math.sin(i*.8+seed+t*1.6)+.12*Math.sin(i*.31+seed*2)+.018*(i-8)*(c===AM?-1:1);const xx=a+w*i/16,yy=b+h*(1-cl(v));i?x.lineTo(xx,yy):x.moveTo(xx,yy)}x.stroke();const g=x.createLinearGradient(0,b,0,b+h);g.addColorStop(0,rgba(c,.25));g.addColorStop(1,rgba(c,0));x.lineTo(a+w,b+h);x.lineTo(a,b+h);x.closePath();x.fillStyle=g;x.fill()}
const icon=(x,k,cx,cy,r)=>{x.strokeStyle=rgba(LT,1);x.lineWidth=1.3;x.lineCap='round';x.beginPath();
 if(k===0){for(let i=0;i<3;i++){x.moveTo(cx-r*.5+i*r*.5,cy+r*.5);x.lineTo(cx-r*.5+i*r*.5,cy+r*.5-r*(.4+i*.3))}}
 else if(k===1){x.moveTo(cx-r*.5,cy);x.lineTo(cx-r*.1,cy+r*.4);x.lineTo(cx+r*.55,cy-r*.4)}
 else if(k===2){x.arc(cx,cy+r*.35,r*.28,0,7);x.moveTo(cx,cy+r*.1);x.lineTo(cx,cy-r*.55)}
 else{x.moveTo(cx+r*.15,cy-r*.6);x.lineTo(cx-r*.35,cy+r*.05);x.lineTo(cx+r*.1,cy+r*.05);x.lineTo(cx-r*.15,cy+r*.6)}x.stroke()};

/* ---------- escenas: (x, w, h, t) en píxeles CSS ---------- */
const S={
/* Franja superior: indicadores que cuentan, con tendencia y minigráfica (solo cifras) */
w0(x,w,h,t){
 const K=[[1284,0,'',.12],[98,0,' %',.03],[24.8,1,' °C',-.01],[12,0,' %',.12]];
 const n=Math.max(2,Math.min(4,Math.floor(w/88))),gp=6,tw=(w-gp*(n-1))/n,sz=Math.min(13,h*.34);
 for(let i=0;i<n;i++){const [v,d,u]=K[i],a=i*(tw+gp),k=ez(cl(fr(t/8+i*.07)/.25));
  const g=x.createLinearGradient(a,0,a+tw,h);g.addColorStop(0,'rgba(16,48,77,.85)');g.addColorStop(1,'rgba(7,22,39,.85)');x.fillStyle=g;rr(x,a,0,tw,h,9);x.fill();
  x.strokeStyle=rgba(LT,.16);x.lineWidth=1;rr(x,a+.5,.5,tw-1,h-1,9);x.stroke();
  const gl=x.createLinearGradient(a,0,a+tw,0);gl.addColorStop(0,rgba(LT,0));gl.addColorStop(.5,rgba(LT,.5));gl.addColorStop(1,rgba(LT,0));x.fillStyle=gl;x.fillRect(a+8,0,tw-16,1);
  const ir=h*.2,ix=a+8+ir,iy=h*.32;const gi=x.createLinearGradient(ix-ir,iy-ir,ix+ir,iy+ir);gi.addColorStop(0,rgba(BL,.9));gi.addColorStop(1,rgba(CY,.9));x.fillStyle=gi;x.beginPath();x.arc(ix,iy,ir,0,7);x.fill();icon(x,i,ix,iy,ir*.9);
  const val=(i===3?'+':'')+nf(v*k,d)+u;txt(x,val,a+8,h*.72,sz,'#ffffff','left',700);
  const up=i!==2;x.fillStyle=rgba(up?CY:AM,1);const tx=ix+ir+5,ty=iy;x.beginPath();if(up){x.moveTo(tx,ty+2.5);x.lineTo(tx+3,ty-2);x.lineTo(tx+6,ty+2.5)}else{x.moveTo(tx,ty-2.5);x.lineTo(tx+3,ty+2);x.lineTo(tx+6,ty-2.5)}x.fill();
  const ld=.5+.5*Math.sin(t*3+i);x.fillStyle=rgba(CY,.4+.6*ld);x.beginPath();x.arc(a+tw-6,6,1.6,0,7);x.fill();
  const sw=tw*.36;spark(x,a+tw-sw-7,h*.22,sw,h*.56,t,i*1.7+1,up?CY:AM)}},

/* Ventas por región: barras 3D con periodo anterior, eje con cifras y valor destacado */
w1(x,w,h,t){
 const sm=h<70,n=6,L=sm?2:16,top=sm?14:10,base=h-6,gap=(w-L)/(n+.5),bw=gap*.5,dz=bw*.42,maxH=base-top-8;
 for(let i=0;i<4;i++){const y=base-maxH*i/3;x.strokeStyle=rgba(LT,i?.08:.2);x.lineWidth=1;x.beginPath();x.moveTo(L,y);x.lineTo(w,y);x.stroke();if(!sm)txt(x,String(i*25),L-3,y,7,rgba(LT,.45),'right',500)}
 const sel=Math.floor(fr(t/9)*n),vals=[];
 for(let i=0;i<n;i++){const v=cl(.32+.5*hs(i)+.14*Math.sin(t*1.2+i*1.1)),bh=maxH*v,bx=L+gap*.4+i*gap,tp=base-bh;vals.push(v);
  const pv=cl(v*(.7+.3*hs(i+5)));x.fillStyle=rgba(LT,.10);x.fillRect(bx-bw*.35,base-maxH*pv,bw*.4,maxH*pv);
  const on=i===sel;const gF=x.createLinearGradient(0,tp,0,base);gF.addColorStop(0,rgba(LT,on?1:.9));gF.addColorStop(.15,rgba(CY,on?1:.85));gF.addColorStop(1,rgba(BL,.8));
  x.fillStyle=gF;x.fillRect(bx,tp,bw,bh);
  x.fillStyle=rgba(BL,.55);poly(x,[[bx+bw,tp],[bx+bw+dz,tp-dz*.6],[bx+bw+dz,base-dz*.6],[bx+bw,base]]);x.fill();
  x.fillStyle=rgba(LT,.9);poly(x,[[bx,tp],[bx+dz,tp-dz*.6],[bx+bw+dz,tp-dz*.6],[bx+bw,tp]]);x.fill();
  if(on){glow(x,bx+bw/2,tp,bw*1.8,.45);x.strokeStyle=rgba(LT,.3);x.setLineDash([2,3]);x.beginPath();x.moveTo(bx+bw/2,tp-8);x.lineTo(bx+bw/2,top-4);x.stroke();x.setLineDash([])}}
 const v=vals[sel],bx=L+gap*.4+sel*gap+bw/2;pill(x,nf(Math.round(v*100)),cl((bx-12)/w)*w+12>w-12?w-12:Math.max(12,bx),Math.max(6,base-maxH*v-12),7)},

/* Previsión: serie en directo, banda de confianza, cifra en la punta y cono de previsión */
w2(x,w,h,t){
 const sm=h<70,L=sm?2:18,B=h-(sm?4:10),N=44,now=L+(w-L)*.62,sp=(now-L)/(N-4),off=fr(t/.9);const f=j=>{const u=j*.35;return .55-.16*Math.sin(u*.7)-.1*Math.sin(u*1.9+1)-.08*Math.sin(u*.21)};
 const yv=v=>6+(B-6)*v;
 for(let i=0;i<4;i++){const y=6+(B-6)*i/3;x.strokeStyle=rgba(LT,i===3?.2:.07);x.lineWidth=1;x.beginPath();x.moveTo(L,y);x.lineTo(w,y);x.stroke();if(!sm)txt(x,String(300-i*100),L-3,y,7,rgba(LT,.45),'right',500)}
 if(!sm)for(let i=0;i<8;i++){const xx=L+(w-L)*i/7;x.fillStyle=rgba(LT,.3);x.fillRect(xx,B+2,1,3)}
 const bs=Math.floor(t/.9),pts=[];for(let i=0;i<=N;i++){const xx=now-(N-i-off)*sp;pts.push([xx,yv(f(bs+i))])}
 x.save();x.beginPath();x.rect(L,0,w-L,h);x.clip();
 const head=pts[N];const gA=x.createLinearGradient(0,0,0,B);gA.addColorStop(0,rgba(CY,.38));gA.addColorStop(1,rgba(BL,0));x.fillStyle=gA;x.beginPath();x.moveTo(pts[0][0],B);pts.forEach(p=>x.lineTo(p[0],p[1]));x.lineTo(head[0],B);x.closePath();x.fill();
 const gL=x.createLinearGradient(L,0,w,0);gL.addColorStop(0,rgba(BL,1));gL.addColorStop(1,rgba(CY,1));x.strokeStyle=gL;x.lineWidth=2;x.lineJoin='round';x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.stroke();
 /* previsión con banda */
 const M=12,fp=[],lo=[],hi=[];for(let i=0;i<=M;i++){const xx=head[0]+(w-head[0])*i/M,yy=head[1]-(h*.22)*Math.pow(i/M,1.1)+3*Math.sin(i*.9+t),e=(B*.2)*i/M;fp.push([xx,yy]);lo.push([xx,yy+e]);hi.push([xx,yy-e])}
 const gB=x.createLinearGradient(head[0],0,w,0);gB.addColorStop(0,rgba(LT,.18));gB.addColorStop(1,rgba(LT,.05));x.fillStyle=gB;x.beginPath();hi.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));lo.slice().reverse().forEach(p=>x.lineTo(...p));x.closePath();x.fill();
 x.strokeStyle=rgba(LT,.85);x.lineWidth=1.4;x.setLineDash([3,3]);x.lineDashOffset=-t*12;x.beginPath();fp.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke();x.setLineDash([]);
 /* anomalía detectada en la serie */
 const ai=Math.floor(N*.35),ap=pts[ai],qa=fr(t/2.2);x.strokeStyle=rgba(AM,1-qa);x.lineWidth=1.2;x.beginPath();x.arc(ap[0],ap[1],2+qa*8,0,7);x.stroke();x.fillStyle=rgba(AM,1);x.beginPath();x.arc(ap[0],ap[1],2,0,7);x.fill();
 x.restore();
 x.strokeStyle=rgba(LT,.25);x.beginPath();x.moveTo(now,4);x.lineTo(now,B);x.stroke();
 glow(x,head[0],head[1],9,.9);const q=fr(t/1.2);x.strokeStyle=rgba(CY,1-q);x.lineWidth=1.5;x.beginPath();x.arc(head[0],head[1],3+q*10,0,7);x.stroke();
 const val=Math.round(300-300*(head[1]-6)/(B-6));pill(x,nf(val),Math.min(w-14,head[0]),Math.max(8,head[1]-13),7)},

/* Pedidos: número, estado, progreso y avance de la lista */
w3(x,w,h,t){
 const rh=Math.max(15,h/5),P=2.4,k=fr(t/P),sh=ez(cl(k/.35))*rh,first=Math.floor(t/P);
 x.save();x.beginPath();x.rect(0,0,w,h);x.clip();
 for(let r=0;r<8;r++){const id=first+r,y=r*rh-sh;if(y>h)break;const st=Math.floor(hs(id)*3),pr=st===2?1:cl(.25+hs(id+9)*.6+(r===2?k*.3:0));
  const hl=r===2?1-Math.abs(k-.5)*1.2:0;if(hl>0){x.fillStyle=rgba(CY,.12*hl);rr(x,0,y+1,w,rh-2,5);x.fill()}
  const cx=6,cy=y+rh/2,c=st===0?AM:st===1?BL:CY;x.fillStyle=rgba(c,.25);x.beginPath();x.arc(cx,cy,5,0,7);x.fill();x.strokeStyle=rgba(c,1);x.lineWidth=1.3;x.beginPath();
  if(st===2){x.moveTo(cx-2.3,cy);x.lineTo(cx-.5,cy+1.8);x.lineTo(cx+2.6,cy-2)}else if(st===1){x.arc(cx,cy,2.6,-1.5,1.5)}else{x.moveTo(cx,cy-2.4);x.lineTo(cx,cy+.5);x.moveTo(cx,cy+2);x.lineTo(cx,cy+2.4)}x.stroke();
  txt(x,'#'+(1180+id),15,cy-3,7.5,rgba(LT,.9),'left',700);
  const bx=15,bw=w-bx-2;x.fillStyle=rgba(LT,.1);rr(x,bx,cy+3,bw,3,1.5);x.fill();const g=x.createLinearGradient(bx,0,bx+bw,0);g.addColorStop(0,rgba(BL,1));g.addColorStop(1,rgba(c===AM?AM:CY,1));x.fillStyle=g;rr(x,bx,cy+3,bw*pr,3,1.5);x.fill();
  txt(x,nf(Math.round(pr*100))+' %',w-2,cy-3,6.5,rgba(LT,.5),'right',500);
  if(pr<1)glow(x,bx+bw*pr,cy+4.5,6,.8)}
 x.restore();
 const gT=x.createLinearGradient(0,0,0,h);gT.addColorStop(0,'rgba(9,28,46,.95)');gT.addColorStop(.12,'rgba(9,28,46,0)');gT.addColorStop(.85,'rgba(9,28,46,0)');gT.addColorStop(1,'rgba(9,28,46,.95)');x.fillStyle=gT;x.fillRect(0,0,w,h)},

/* Mapa de activos: plano isométrico con edificios, rutas con tráfico, radar y una alerta */
w4(x,w,h,t){
 const cx=w/2,cy=h*.55,sx=w*.075,sy=sx*.5,iso=(i,j)=>[cx+(i-j)*sx,cy+(i+j)*sy-h*.3];
 x.strokeStyle=rgba(LT,.12);x.lineWidth=1;for(let i=-1;i<=6;i++){let a=iso(i,-1),b=iso(i,6);x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke();a=iso(-1,i);b=iso(6,i);x.beginPath();x.moveTo(...a);x.lineTo(...b);x.stroke()}
 /* radar */
 const ra=t*1.4,c0=iso(2.5,2.5);x.save();x.translate(...c0);x.scale(1,.5);const g=x.createRadialGradient(0,0,0,0,0,sx*5);g.addColorStop(0,rgba(CY,.35));g.addColorStop(1,rgba(CY,0));x.fillStyle=g;x.beginPath();x.moveTo(0,0);x.arc(0,0,sx*5,ra,ra+.7);x.closePath();x.fill();x.restore();
 const B=[[0,0,1.4],[1,3,2.2],[3,1,1.8],[4,4,1.1],[0,5,1.6],[5,0,2.6],[2,2,3.2]],NODE=B.map(([i,j])=>iso(i+.5,j+.5));
 /* rutas con pulsos */
 const R=[[0,6],[6,2],[6,1],[2,5],[1,4],[6,3]];R.forEach(([a,b],k)=>{const A=NODE[a],Bp=NODE[b];x.strokeStyle=rgba(CY,.35);x.setLineDash([2,2]);x.beginPath();x.moveTo(...A);x.lineTo(...Bp);x.stroke();x.setLineDash([]);const q=fr(t/2+k*.17);glow(x,A[0]+(Bp[0]-A[0])*q,A[1]+(Bp[1]-A[1])*q,5,.9)});
 /* edificios extruidos, de atrás adelante */
 B.slice().sort((p,q)=>(p[0]+p[1])-(q[0]+q[1])).forEach(([i,j,hh],k)=>{const H=hh*sy*2.2,p0=iso(i+.15,j+.15),p1=iso(i+.85,j+.15),p2=iso(i+.85,j+.85),p3=iso(i+.15,j+.85),up=([a,b])=>[a,b-H];
  x.fillStyle=rgba(BL,.55);poly(x,[p3,p2,up(p2),up(p3)]);x.fill();x.fillStyle=rgba(BL,.32);poly(x,[p1,p2,up(p2),up(p1)]);x.fill();
  const lit=.5+.5*Math.sin(t*1.5+i*2+j);x.fillStyle=rgba(CY,.35+.4*lit);poly(x,[up(p0),up(p1),up(p2),up(p3)]);x.fill();
  /* ventanas */
  x.fillStyle=rgba(LT,.5);for(let f=1;f<hh*2;f++){const yy=f/(hh*2);const a=[p3[0]+(p2[0]-p3[0])*.25,p3[1]+(p2[1]-p3[1])*.25-H*yy];if(hs(i*7+j*3+f+Math.floor(t/1.5))>.45)x.fillRect(a[0],a[1]-1,(p2[0]-p3[0])*.5,1.4)}});
 /* alerta */
 const al=iso(4.5,4.5),q=fr(t/1.4);x.strokeStyle=rgba(AM,1-q);x.lineWidth=1.5;x.save();x.translate(al[0],al[1]-sy*2.4);x.scale(1,.5);x.beginPath();x.arc(0,0,4+q*18,0,7);x.stroke();x.restore();glow(x,al[0],al[1]-sy*2.4,8,.9,AM)},

/* Asistente IA: pregunta, respuesta con gráfica que se construye y nueva pregunta */
w5(x,w,h,t){
 const P=8,k=fr(t/P);let y=2;const inH=11,lim=h-inH-4;
 const bub=(me,t0,wd,hh,fn)=>{const a=cl((k-t0)/.06);if(a<=0||y+hh>lim)return;const bw=w*wd,bx=me?w-bw:12;x.globalAlpha=a;
  if(me){const g=x.createLinearGradient(bx,0,bx+bw,0);g.addColorStop(0,rgba(BL,.95));g.addColorStop(1,rgba(CY,.95));x.fillStyle=g}else x.fillStyle='rgba(28,60,92,.95)';
  rr(x,bx,y+(1-a)*4,bw,hh,6);x.fill();if(!me){glow(x,5,y+5,7,.6);x.fillStyle=rgba(LT,1);x.beginPath();x.arc(5,y+5,2.4,0,7);x.fill()}
  fn(bx,y,bw,hh,cl((k-t0-.03)/.12));x.globalAlpha=1;y+=hh+4};
 const lines=(c,n)=>(bx,by,bw,bh,p)=>{x.fillStyle=c;for(let i=0;i<n;i++){rr(x,bx+5,by+4+i*5,(bw-10)*cl(p*n-i)*(i===n-1?.6:1),2.4,1.2);x.fill()}};
 bub(1,0,.7,10,lines('rgba(0,20,26,.55)',1));
 bub(0,.12,.86,Math.min(34,h*.42),(bx,by,bw,bh,p)=>{lines(rgba(LT,.5),1)(bx,by,bw,bh,p);const n=7,gx=bx+5,gw=bw-10,gb=by+bh-4,gh=bh-14;
  for(let i=0;i<n;i++){const v=cl((p*1.4-i/n))*(.35+.6*hs(i+2)),bh2=gh*v;const g=x.createLinearGradient(0,gb-bh2,0,gb);g.addColorStop(0,rgba(CY,1));g.addColorStop(1,rgba(BL,.7));x.fillStyle=g;x.fillRect(gx+i*gw/n+1,gb-bh2,gw/n-2,bh2)}
  x.strokeStyle=rgba(LT,.9);x.lineWidth=1.1;x.beginPath();for(let i=0;i<n;i++){const v=cl(p*1.4-i/n)*(.35+.6*hs(i+2)),xx=gx+i*gw/n+gw/n/2,yy=gb-gh*v-2;i?x.lineTo(xx,yy):x.moveTo(xx,yy)}x.stroke()});
 bub(1,.5,.55,10,lines('rgba(0,20,26,.55)',1));
 bub(0,.62,.75,15,lines(rgba(LT,.5),2));
 if((k>.08&&k<.12)||(k>.55&&k<.62)){for(let j=0;j<3;j++){const b=Math.max(0,Math.sin(t*8-j*.8));x.fillStyle=rgba(LT,.3+.6*b);x.beginPath();x.arc(16+j*6,Math.min(y+5,lim-4)-b*2,1.8,0,7);x.fill()}}
 x.strokeStyle=rgba(LT,.25);x.lineWidth=1;rr(x,.5,h-inH-.5,w-1,inH,inH/2);x.stroke();if(fr(t)<.5){x.fillStyle=rgba(CY,1);x.fillRect(7,h-inH+3,1.2,inH-6)}
 const gS=x.createLinearGradient(w-14,0,w-2,0);gS.addColorStop(0,rgba(BL,1));gS.addColorStop(1,rgba(CY,1));x.fillStyle=gS;x.beginPath();x.arc(w-inH/2-1,h-inH/2-.5,inH/2-1.5,0,7);x.fill()},

/* Columna derecha: actividad en tiempo real (solo iconos y horas) */
w6(x,w,h,t){
 const rh=24,P=3,k=fr(t/P),sh=ez(cl(k/.3))*rh,first=Math.floor(t/P);
 x.strokeStyle=rgba(CY,.25);x.lineWidth=1;x.beginPath();x.moveTo(9,0);x.lineTo(9,h);x.stroke();
 for(let r=-1;r<Math.ceil(h/rh)+1;r++){const id=first-r,y=r*rh+sh+6,c=hs(id)>.8?AM:CY;
  x.fillStyle=rgba(c,.25);x.beginPath();x.arc(9,y+6,5,0,7);x.fill();x.fillStyle=rgba(c,1);x.beginPath();x.arc(9,y+6,2.2,0,7);x.fill();
  const m=(41+id*3)%60,hh=9+Math.floor((41+id*3)/60)%12;txt(x,`${hh}:${String(m).padStart(2,'0')}`,20,y+3,6.5,rgba(LT,.55),'left',500);
  x.fillStyle=rgba(LT,.35);rr(x,20,y+9,(w-26)*(.5+.5*hs(id+4)),2.5,1.2);x.fill();
  if(r===-1){glow(x,9,y+6,12,.8*(1-k))}}
 const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(9,28,46,.9)');g.addColorStop(.15,'rgba(9,28,46,0)');g.addColorStop(.85,'rgba(9,28,46,0)');g.addColorStop(1,'rgba(9,28,46,.9)');x.fillStyle=g;x.fillRect(0,0,w,h)},

/* Móvil: anillo de KPI que se llena y gráfica de actividad */
ph(x,w,h,t){
 const k=ez(cl(fr(t/6)/.5)),r=h*.36,cx=r+4,cy=h/2;
 x.lineWidth=5;x.strokeStyle=rgba(LT,.12);x.beginPath();x.arc(cx,cy,r,0,7);x.stroke();
 const g=x.createLinearGradient(cx-r,0,cx+r,0);g.addColorStop(0,rgba(BL,1));g.addColorStop(1,rgba(CY,1));x.strokeStyle=g;x.lineCap='round';x.beginPath();x.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+6.1*.98*k);x.stroke();
 const ea=-Math.PI/2+6.1*.98*k;glow(x,cx+r*Math.cos(ea),cy+r*Math.sin(ea),8,.9);txt(x,nf(Math.round(98*k)),cx,cy+.5,Math.min(12,r*.8),'#ffffff','center',700);
 const x0=cx+r+10,ww=w-x0-2;x.strokeStyle=rgba(CY,.95);x.lineWidth=1.6;x.beginPath();for(let i=0;i<=24;i++){const xx=x0+ww*i/24,yy=cy+h*.25*Math.sin(i*.6+t*2)*.6-h*.12*Math.sin(i*.23+t*.7);i?x.lineTo(xx,yy):x.moveTo(xx,yy)}x.stroke();
 for(let i=0;i<8;i++){const v=.3+.7*Math.abs(Math.sin(t*1.7+i*.9)),bh=h*.28*v;x.fillStyle=rgba(BL,.6);x.fillRect(x0+i*(ww/8),h-2-bh,ww/8-2,bh)}}
};


/* ---------- móvil: tarjetas vivas (sin textos nuevos) ---------- */
const P2={
/* aviso: temperatura en directo */
tmp(x,w,h,t){const N=28;x.strokeStyle=rgba(LT,.08);x.beginPath();x.moveTo(0,h-1);x.lineTo(w,h-1);x.stroke();const v=i=>.5+.25*Math.sin((i+t*3)*.45)+.15*Math.sin((i+t*3)*1.3)+(i>N-6?.12*(i-(N-6))/6:0);
 const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,rgba(BL,.9));g.addColorStop(1,rgba(AM,1));x.strokeStyle=g;x.lineWidth=1.3;x.beginPath();for(let i=0;i<=N;i++){const xx=w*i/N,yy=h-2-(h-4)*cl(v(i));i?x.lineTo(xx,yy):x.moveTo(xx,yy)}x.stroke();
 const yy=h-2-(h-4)*cl(v(N)),q=fr(t/1.3);glow(x,w-3,yy,7,.9,AM);x.strokeStyle=rgba(AM,1-q);x.beginPath();x.arc(w-3,yy,2+q*6,0,7);x.stroke()},
/* KPI: barra que se llena hasta el 98 % */
kpi(x,w,h,t){const k=ez(cl(fr(t/6)/.45))*.98;x.fillStyle=rgba(LT,.1);rr(x,0,1,w,h-2,(h-2)/2);x.fill();const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,rgba(BL,1));g.addColorStop(1,rgba(CY,1));x.fillStyle=g;rr(x,0,1,w*k,h-2,(h-2)/2);x.fill();glow(x,w*k,h/2,8,.9);
 const sx=fr(t/2.5)*w*k;const gs=x.createLinearGradient(sx-14,0,sx,0);gs.addColorStop(0,'rgba(255,255,255,0)');gs.addColorStop(1,'rgba(255,255,255,.55)');x.fillStyle=gs;rr(x,Math.max(0,sx-14),1,Math.min(14,sx),h-2,(h-2)/2);x.fill()}
};
/* montar un canvas en cada panel; la franja superior y la columna de actividad se crean aquí (sin textos) */
const scr=mon.querySelector('.mscr');
['w0','w6'].forEach(k=>{if(scr&&!scr.querySelector('.mw.'+k)){const d=document.createElement('div');d.className='mw '+k;scr.appendChild(d)}});
const items=[];
['w0','w1','w2','w3','w4','w5','w6'].forEach(k=>{const el=mon.querySelector('.mw.'+k);if(!el)return;el.classList.add('cvon');const cv=document.createElement('canvas');cv.className='mcv';cv.setAttribute('aria-hidden','true');el.appendChild(cv);items.push({k,cv})});
const phone=document.querySelector('.platband .mphone');
if(phone){const hd=document.createElement('div');hd.className='mphero';const cv=document.createElement('canvas');cv.className='mcv';cv.setAttribute('aria-hidden','true');hd.appendChild(cv);phone.querySelector('.mpn').after(hd);items.push({k:'ph',cv})}

/* móvil: tiras con canvas en Aviso y KPI, superposición en Aprobación y notificación que baja */
const ph2=[];let apr=null,toast=null;
if(phone){const cards=phone.querySelectorAll('.mpc');
 [[cards[1],'tmp',14],[cards[2],'kpi',7]].forEach(([c,k,hh])=>{if(!c)return;const cv=document.createElement('canvas');cv.className='mps';cv.style.height=hh+'px';cv.setAttribute('aria-hidden','true');c.appendChild(cv);const o={k,cv};items.push(o);ph2.push(o)});
 if(cards[0]){const cv=document.createElement('canvas');cv.className='mpo';cv.setAttribute('aria-hidden','true');cards[0].appendChild(cv);apr={k:'apr',cv,c:cards[0],em:cards[0].querySelector('em')};items.push(apr)}
 const cv=document.createElement('canvas');cv.className='mpo mtoast';cv.setAttribute('aria-hidden','true');phone.appendChild(cv);toast={k:'toast',cv};items.push(toast)}
Object.assign(S,P2,{
/* aprobación: pendiente (punto ámbar) → pulsación con onda → insignia de aprobado */
apr(x,w,h,t){const an=apr.em&&apr.em.getAnimations?apr.em.getAnimations()[0]:null;const p=an&&an.currentTime!=null?fr(an.currentTime/9000):fr(t/9);
 const e=apr.em,bx=e?e.offsetLeft+e.offsetWidth/2:w*.3,by=e?e.offsetTop+e.offsetHeight/2:h*.75,bx2=w-10,by2=10;
 if(p<.33){const b=.5+.5*Math.sin(t*5);glow(x,bx2,by2,8,.5*b,AM);x.fillStyle=rgba(AM,1);x.beginPath();x.arc(bx2,by2,2.4,0,7);x.fill()}
 if(p>.32&&p<.5){const q=(p-.32)/.18;x.strokeStyle=rgba(CY,1-q);x.lineWidth=1.5;x.beginPath();x.arc(bx,by,6+q*40,0,7);x.stroke();x.strokeStyle=rgba(LT,(1-q)*.6);x.beginPath();x.arc(bx,by,3+q*24,0,7);x.stroke()}
 if(p>=.35&&p<.9){const q=ez(cl((p-.35)/.06)),r=6*q;glow(x,bx2,by2,14*q,.7);const g=x.createLinearGradient(bx2-r,by2-r,bx2+r,by2+r);g.addColorStop(0,rgba(BL,1));g.addColorStop(1,rgba(CY,1));x.fillStyle=g;x.beginPath();x.arc(bx2,by2,r,0,7);x.fill();
  const d=cl((p-.38)/.05);if(d>0){x.strokeStyle='#00141a';x.lineWidth=1.5;x.lineCap='round';x.beginPath();x.moveTo(bx2-2.6,by2);const m=[bx2-.8,by2+1.9],z=[bx2+2.8,by2-2];if(d<.4){x.lineTo(bx2-2.6+(m[0]-bx2+2.6)*d/.4,by2+(m[1]-by2)*d/.4)}else{x.lineTo(...m);const u=(d-.4)/.6;x.lineTo(m[0]+(z[0]-m[0])*u,m[1]+(z[1]-m[1])*u)}x.stroke()}
  const bq=cl(1-(p-.36)/.12);if(bq>0){x.strokeStyle=rgba(CY,.8*bq);x.lineWidth=1.5;rr(x,.75,.75,w-1.5,h-1.5,8);x.stroke()}}},
/* notificación que baja desde la isla cada pocos segundos */
toast(x,w,h,t){const P=6.5,k=fr(t/P+.4);if(k>.42)return;const a=k<.08?ez(k/.08):k>.34?1-ez((k-.34)/.08):1;const tw=w*.84,th=Math.min(26,w*.2),tx=(w-tw)/2,ty=6+(a-1)*20;
 x.globalAlpha=a;x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=12;const g=x.createLinearGradient(tx,ty,tx+tw,ty+th);g.addColorStop(0,'rgba(22,62,98,.97)');g.addColorStop(1,'rgba(8,26,44,.97)');x.fillStyle=g;rr(x,tx,ty,tw,th,th/2);x.fill();x.shadowBlur=0;
 x.strokeStyle=rgba(LT,.35);x.lineWidth=1;rr(x,tx+.5,ty+.5,tw-1,th-1,th/2);x.stroke();
 const ir=th*.32,ix=tx+th/2,iy=ty+th/2,gi=x.createLinearGradient(ix-ir,iy-ir,ix+ir,iy+ir);gi.addColorStop(0,rgba(BL,1));gi.addColorStop(1,rgba(CY,1));x.fillStyle=gi;x.beginPath();x.arc(ix,iy,ir,0,7);x.fill();glow(x,ix,iy,ir*2.4,.5*(.5+.5*Math.sin(t*6)));
 const n=Math.floor(t/P)%3;icon(x,n===0?1:n===1?3:0,ix,iy,ir*.85);
 x.fillStyle=rgba(LT,.85);rr(x,ix+ir+5,iy-4,tw*.42,2.6,1.3);x.fill();x.fillStyle=rgba(LT,.4);rr(x,ix+ir+5,iy+1.5,tw*.28,2.2,1.1);x.fill();x.globalAlpha=1}
});
const size=o=>{const r=o.cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);o.w=r.width;o.h=r.height;o.d=d;o.cv.width=Math.max(1,Math.round(r.width*d));o.cv.height=Math.max(1,Math.round(r.height*d))};
items.forEach(o=>{size(o);new ResizeObserver(()=>size(o)).observe(o.cv)});
const draw=t=>items.forEach(o=>{if(!o.w)return;const x=o.cv.getContext('2d');x.setTransform(o.d,0,0,o.d,0,0);x.clearRect(0,0,o.w,o.h);x.globalCompositeOperation='source-over';S[o.k](x,o.w,o.h,t)});

/* la pantalla y el móvil siguen suavemente al cursor (solo con ratón) */
if(!RM&&matchMedia('(pointer:fine)').matches){const wrap=mon.parentElement;let tx=0,ty=0,cx=0,cy=0,raf=0;
 const step=()=>{cx+=(tx-cx)*.08;cy+=(ty-cy)*.08;mon.style.transform=`rotateY(${-8+cx*7}deg) rotateX(${3-cy*5}deg)`;if(phone)phone.style.translate=`${cx*-8}px ${cy*-6}px`;raf=(Math.abs(tx-cx)+Math.abs(ty-cy)>.002)?requestAnimationFrame(step):0};
 wrap.addEventListener('pointermove',e=>{const r=wrap.getBoundingClientRect();tx=(e.clientX-r.left)/r.width*2-1;ty=(e.clientY-r.top)/r.height*2-1;if(!raf)raf=requestAnimationFrame(step)});
 wrap.addEventListener('pointerleave',()=>{tx=0;ty=0;if(!raf)raf=requestAnimationFrame(step)})}

/* acercamiento: el conjunto empieza lejos y se acerca a medida que la sección entra en pantalla */
if(!RM){const wrap=mon.parentElement;let zq=0;
 const zoom=()=>{zq=0;const r=wrap.getBoundingClientRect(),vh=innerHeight,p=cl((vh-r.top)/(vh*.7)),e=1-Math.pow(1-p,3);
  wrap.style.scale=(.42+.58*e).toFixed(4);wrap.style.opacity=(.25+.75*e).toFixed(3);
  if(phone){const q=cl((p-.25)/.75),eq=1-Math.pow(1-q,3);phone.style.scale=(.6+.4*eq).toFixed(4)}};
 const req=()=>{if(!zq)zq=requestAnimationFrame(zoom)};addEventListener('scroll',req,{passive:true});addEventListener('resize',req);zoom()}
let run=false,vis=false;const t0=performance.now();
const fr2=now=>{if(!run)return;draw((now-t0)/1000);requestAnimationFrame(fr2)};
if(RM){requestAnimationFrame(()=>draw(3))}else{
 new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis&&!run&&!document.hidden){run=true;requestAnimationFrame(fr2)}else if(!vis)run=false}).observe(mon);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)run=false;else if(vis&&!run){run=true;requestAnimationFrame(fr2)}})}
}
}
