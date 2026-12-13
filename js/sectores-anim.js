/* «Otros sectores con los que trabajamos»: las cuatro imágenes cobran vida y presentan, una tras otra, las tres
   capacidades de cada tarjeta. Solo cambia la imagen: el texto de la tarjeta no se toca.
   Capa canvas con luz aditiva sobre la propia foto. Con prefers-reduced-motion se quedan fijas. */
{
const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
const tiles=[...document.querySelectorAll('.stile img[data-anim]')];
if(tiles.length&&!red){
const W=1200,H=800,D=4/3,STEP=2.6;
const P=a=>a.map(([x,y])=>[x*D,y*D]);
const cl=v=>v<0?0:v>1?1:v,ez=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
function glow(x,cx,cy,r,a,col='120,225,255'){if(a<=0)return;const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,`rgba(235,252,255,${a})`);g.addColorStop(.3,`rgba(${col},${a*.55})`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,7);x.fill()}
function ring(x,cx,cy,r,a,col='127,233,255',w=3){if(a<=0)return;x.strokeStyle=`rgba(${col},${a})`;x.lineWidth=w;x.beginPath();x.arc(cx,cy,r,0,7);x.stroke()}
/* recorrido a lo largo de una polilínea: punto en la fracción u */
function along(pts,u){const L=[];let T=0;for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);L.push(d);T+=d}
 let s=u*T;for(let i=0;i<L.length;i++){if(s<=L[i]){const f=s/L[i];return[pts[i][0]+(pts[i+1][0]-pts[i][0])*f,pts[i][1]+(pts[i+1][1]-pts[i][1])*f]}s-=L[i]}return pts[pts.length-1]}
function trail(x,pts,u,len,col,w){x.lineCap='round';for(let i=0;i<14;i++){const a=u-len*i/14,b=u-len*(i+1)/14;if(b<0)break;const p=along(pts,a),q=along(pts,b);x.strokeStyle=`rgba(${col},${(1-i/14)*.9})`;x.lineWidth=w*(1-i/20);x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(q[0],q[1]);x.stroke()}}
/* capas recortadas de las propias fotos (img/sectores/, generadas con propuestas/sectores-animados/*.py) */
const SRC=window.SEC_SRC||{},IM={};
/* huecos de la vitrina: [nombre, x, y, ancho, alto, nº de artículos] */
const SLOTS=[['perfume',225,55,255,197,4],['bolso',488,22,254,230,3],['bola',800,105,160,147,4],['cascos',282,262,170,170,4],['reloj',548,292,144,142,4],['movil',812,272,143,162,4],['zapa',505,488,250,130,4]];
const CN=[];SLOTS.forEach(([n,,,,,k])=>{for(let i=0;i<k;i++)CN.push('com-'+n+'-'+i)});
['fin-velas','fin-off','seg-off','seg-on','edu-globo','edu-mol','edu-mol-base','edu-cer','edu-cer-base','edu-mon','edu-mon-base',...CN].forEach(n=>{const i=new Image();i.src=SRC[n]||'img/sectores/'+n+'.webp';IM[n]=i});
const ok=n=>IM[n].complete&&IM[n].naturalWidth>0,T=3*STEP;
const VELAS=[[41,287],[68,289],[83,300],[109,281],[126,261],[141,264],[156,231],[171,241],[185,235],[199,216],[212,194],[226,183],[239,195],[255,185],[270,158],[283,176],[296,203],[310,227],[323,252],[337,250],[350,226],[365,236],[379,252],[393,240],[407,250],[420,266],[433,261],[446,274],[459,279],[472,285],[485,284],[497,270],[511,261],[518,281],[765,175],[792,200],[808,254],[830,247],[830,215],[847,281],[847,240],[863,256],[862,280],[880,260],[897,223],[914,205],[930,208],[949,175],[968,132],[986,99],[1004,98],[1023,112],[1042,87],[1061,51],[1081,52],[1101,37],[1123,61]];
/* edificios de seguros (orden de encendido) y sus zonas en la foto */
const EDI=[[[275,300,565,445]],[[365,150,565,300]],[[565,0,700,430],[700,0,790,245]],[[700,245,955,425]]];
const SEGO=[303,98],LIT0=.4,LITD=1.25;
function litY(tt,k,r){const s=cl((tt-LIT0-k*LITD)/(LITD*.95));return r[3]-(r[3]-r[1])*ez(s)}
/* ventanas extra en las plantas altas de la torre (la foto las trae apagadas): celdas siguiendo la perspectiva de cada fachada */
const TORRE=(()=>{const c=[];let n=7;const rnd=()=>(n=(n*9301+49297)%233280)/233280;
 for(let k=-4;k<=2;k++){for(let x=571;x<684;x+=11.5){const y=150+20*k-.32*(x-620)+4;if(y<97-.32*(x-580)+5||y>200)continue;if(rnd()<.55)c.push([x,y,9,-.32,rnd()])}}
 for(let k=-5;k<=1;k++){for(let x=703;x<776;x+=10){const y=164+20*k+.25*(x-740)+4;if(y<62+.33*(x-700)+5||y>200)continue;if(rnd()<.55)c.push([x,y,7.5,.25,rnd()])}}
 return c})();
/* cada hueco cambia de artículo cada SP s, escalonados para que no cambien todos a la vez */
const SP=T/2,WIPE=.7;function slotState(tt,j,k){const q=tt+j*SP/SLOTS.length,i=Math.floor(q/SP);return[i%k,(i+k-1)%k,cl((q%SP)/WIPE)]}
/* ---------- escenas (coordenadas de la foto 1200×800) ---------- */
const EDU={mol:[300,160,375,238],cer:[870,150,942,225],mon:[492,330]};
const PRE={
educacion(x,tt,t){if(!ok('edu-globo')||!ok('edu-mon'))return;
 /* fondo de cada panel sin su dibujo, y el dibujo en movimiento encima */
 ['mol','cer','mon'].forEach(k=>x.drawImage(IM['edu-'+k+'-base'],EDU[k][0]-6,EDU[k][1]-6));
 /* globo: gira de verdad (36 fotogramas, una vuelta cada 12 s) */
 const G=IM['edu-globo'],S=G.naturalHeight,n=Math.floor(t*3)%36;x.drawImage(G,n*S,0,S,S,650-100,200-100,S,S);
 x.globalCompositeOperation='lighter';
 /* molécula: gira despacio y respira */
 {const[a,b,cx,cy]=EDU.mol,M=IM['edu-mol'];x.save();x.translate(cx,cy);x.rotate(Math.sin(t*.7)*.5+t*.25);const sc=1+.05*Math.sin(t*2.3);x.scale(sc,sc);x.drawImage(M,a-cx,b-cy);x.restore()}
 /* cerebro: late */
 {const[a,b,cx,cy]=EDU.cer,M=IM['edu-cer'],ph=Math.max(0,Math.sin(t*2.6)),sc=1+.05*ph;x.save();x.translate(cx,cy);x.scale(sc,sc);x.globalAlpha=.85+.3*ph;x.drawImage(M,a-cx,b-cy);x.restore();x.globalAlpha=1}
 /* montañas: el relieve ondula como datos en directo */
 {const M=IM['edu-mon'],[a,b]=EDU.mon,w=M.naturalWidth,h=M.naturalHeight;for(let i=0;i<w;i+=4){const dy=6*Math.sin(i/38+t*2.2)+3*Math.sin(i/17-t*3.1);x.drawImage(M,i,0,4,h,a+i,b+dy-2,4,h)}}
 x.globalCompositeOperation='source-over'},
financieros(x,tt){if(!ok('fin-off'))return;const sw=cl(tt/(T*.68))*1240,fade=cl((tt-(T-.6))/.6);
 /* velas aún sin encender: apagadas; al final del ciclo se apagan todas */
 x.save();x.beginPath();x.rect(sw,0,1300,340);x.clip();x.drawImage(IM['fin-off'],0,4);x.restore();
 if(fade>0&&sw>0){x.save();x.beginPath();x.rect(0,0,sw,340);x.clip();x.globalAlpha=fade;x.drawImage(IM['fin-off'],0,4);x.restore();x.globalAlpha=1}},
seguros(x,tt){if(!ok('seg-off'))return;const fade=cl((tt-(T-.6))/.6);
 EDI.forEach((rs,k)=>rs.forEach(r=>{const y=litY(tt,k,r);
  /* lo aún apagado, opaco; lo encendido se vuelve a apagar al final del ciclo */
  x.save();x.beginPath();x.rect(r[0],r[1],r[2]-r[0],y-r[1]);x.clip();x.drawImage(IM['seg-off'],SEGO[0],SEGO[1]);x.restore();
  if(fade>0){x.save();x.beginPath();x.rect(r[0],y,r[2]-r[0],r[3]-y);x.clip();x.globalAlpha=fade;x.drawImage(IM['seg-off'],SEGO[0],SEGO[1]);x.restore();x.globalAlpha=1}}))},
comercio(x,tt,t2){SLOTS.forEach(([n,X,Y,Wd,Ht,k],j)=>{const[i,pi,w]=slotState(t2,j,k),cur=IM['com-'+n+'-'+i],prev=IM['com-'+n+'-'+pi];
 if(!(cur.complete&&cur.naturalWidth&&prev.complete&&prev.naturalWidth))return;
 if(w<1){x.drawImage(prev,X,Y);const wy=Y+Ht*ez(w);x.save();x.beginPath();x.rect(X,Y,Wd,wy-Y);x.clip();x.drawImage(cur,X,Y);x.restore()}else x.drawImage(cur,X,Y)})}
};
const S={
financieros(x,t,c,u){
 const WV=P([[0,150],[60,170],[130,215],[200,248],[270,250],[340,230],[400,190],[450,130],[500,80],[540,62],[590,70],[640,105],[700,160],[760,200],[810,190],[860,140],[900,95]]);
 /* las velas se van iluminando de izquierda a derecha y se apagan al final del ciclo */
 {const tt=t%T,sw=cl(tt/(T*.68))*1240,fade=1-cl((tt-(T-.6))/.6);
  if(ok('fin-velas')&&sw>0){x.save();x.beginPath();x.rect(0,0,sw,340);x.clip();x.globalAlpha=(.9+.1*Math.sin(t*3))*fade;x.drawImage(IM['fin-velas'],0,4);x.restore();x.globalAlpha=1}
  VELAS.forEach(([a,b])=>{const d=(sw-a)/90;if(d>0&&d<1)glow(x,a,b,34,(1-d)*.9*fade);else if(d>=1)glow(x,a,b,14,.18*fade)});
  if(sw<1200)glow(x,sw,200,60,.25*fade)}
 if(c===0){/* riesgo: un trazador recorre la curva y deja una banda de confianza */
  const v=ez(cl(u/.85));trail(x,WV,v,.25,'190,245,255',8);trail(x,WV,v,.25,'120,225,255',16);const p=along(WV,v);glow(x,p[0],p[1],70,1);glow(x,p[0],p[1],26,1);
  x.fillStyle='rgba(0,228,215,.18)';x.beginPath();WV.forEach(([a,b],i)=>{if(a/W<=v*1.02)(i?x.lineTo(a,b-26):x.moveTo(a,b-26))});for(let i=WV.length-1;i>=0;i--){const [a,b]=WV[i];if(a/W<=v*1.02)x.lineTo(a,b+26)}x.closePath();x.fill()}
 if(c===1){/* fraude: barrido que encuentra una vela anómala */
  const sx=cl(u/.6)*W;x.fillStyle='rgba(127,233,255,.2)';x.fillRect(sx-30,0,60,300*D);x.fillStyle='rgba(220,250,255,.7)';x.fillRect(sx-1.5,0,3,300*D);glow(x,sx,140*D,80,.6);
  if(u>.55){const k=(u-.55)/.45,cx=812*D,cy=28*D;glow(x,cx,cy,50,.9*(1-k*.4),'255,140,90');for(let j=0;j<3;j++)ring(x,cx,cy,12+((k*1.6+j/3)%1)*70,(1-((k*1.6+j/3)%1))*.9,'255,150,100',2.5)}}
 if(c===2){/* atención al cliente: los puestos se encienden y aparece una burbuja escribiendo */
  [[250,345],[700,335],[760,338],[110,350],[580,320]].forEach(([a,b],i)=>{const k=cl((u-i*.1)/.3);glow(x,a*D,b*D,55,k*.55)});
  const bx=250*D,by=270*D,k=cl((u-.2)/.2);if(k>0){x.globalAlpha=k;x.fillStyle='rgba(10,30,50,.9)';x.strokeStyle='rgba(127,233,255,.9)';x.lineWidth=2;x.beginPath();x.roundRect(bx-46,by-24,92,46,22);x.fill();x.stroke();
   x.beginPath();x.moveTo(bx-8,by+22);x.lineTo(bx,by+34);x.lineTo(bx+8,by+22);x.fill();for(let j=0;j<3;j++){const a=.4+.6*Math.max(0,Math.sin(t*7-j*.9));x.fillStyle=`rgba(200,245,255,${a})`;x.beginPath();x.arc(bx-18+j*18,by-1,5,0,7);x.fill()}x.globalAlpha=1}}
},
seguros(x,t,c,u){
 const tt=t%T;if(ok('seg-on')){const fade=1-cl((tt-(T-.6))/.6);
  EDI.forEach((rs,k)=>rs.forEach(r=>{const y=litY(tt,k,r);if(y>=r[3]-.5)return;const fl=cl(1-(tt-LIT0-k*LITD-LITD)/1.2);
   x.save();x.beginPath();x.rect(r[0],y,r[2]-r[0],r[3]-y);x.clip();x.globalAlpha=(.5+.5*fl)*fade;x.drawImage(IM['seg-on'],SEGO[0],SEGO[1]);x.restore();x.globalAlpha=1;
   if(y>r[1]+1)glow(x,(r[0]+r[2])/2,y,(r[2]-r[0])*.35,.35*fade,'255,214,150')}));
  /* plantas altas de la torre: se encienden algunas ventanas cuando les llega el turno */
  const ry=litY(tt,2,EDI[2][0]);TORRE.forEach(([a,b,w,sl,r])=>{const on=cl((b+20-r*40-ry)/14);if(on<=0)return;
   const al=(.6+.12*Math.sin(t*1.3+r*20))*on*fade;x.fillStyle=`rgba(255,214,150,${al})`;x.beginPath();x.moveTo(a,b);x.lineTo(a+w,b+w*sl);x.lineTo(a+w,b+w*sl+11);x.lineTo(a,b+11);x.closePath();x.fill();
   if(on<1)glow(x,a+w/2,b+6,16,(1-on)*.9,'255,220,160')})}
 const SH=P([[118,0],[124,120],[140,230],[180,330],[250,430],[340,505],[450,548],[560,505],[650,430],[720,330],[760,230],[778,120],[786,0]]);
 /* el escudo respira */
 x.lineCap='round';x.strokeStyle=`rgba(150,230,255,${.22+.12*Math.sin(t*2)})`;x.lineWidth=12;x.shadowColor='#7fe9ff';x.shadowBlur=24;x.beginPath();SH.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke();x.shadowBlur=0;
 if(c===0){/* siniestros: impactos que el escudo absorbe */
  for(let i=0;i<5;i++){const ph=(u*1.6+i*.21)%1,px=(170+i*140)*D,py=-20+ph*320*D;const hit=along(SH,i<2?.2+i*.08:i<4?.8-(i-2)*.08:.5);
   if(ph<.8){x.strokeStyle=`rgba(200,240,255,${.8*(1-ph)})`;x.lineWidth=3;x.beginPath();x.moveTo(hit[0]+(px-hit[0])*(1-ph/.8),hit[1]-120*(1-ph/.8));x.lineTo(hit[0]+(px-hit[0])*(1-ph/.8)+6,hit[1]-120*(1-ph/.8)-30);x.stroke()}
   else{const k=(ph-.8)/.2;glow(x,hit[0],hit[1],70,1-k);ring(x,hit[0],hit[1],10+k*60,1-k)}}}
 if(c===2){/* detección de fraude: un punto sospechoso y el escudo se cierra en alerta */
  const cx=620*D,cy=250*D,k=cl(u/.5);for(let j=0;j<3;j++){const q=(u*2+j/3)%1;ring(x,cx,cy,8+q*60,(1-q)*.9,'255,150,100',2.5)}glow(x,cx,cy,40,.8,'255,140,90');
  if(u>.45){const v=cl((u-.45)/.5);x.strokeStyle=`rgba(200,245,255,${.9*(1-v*.5)})`;x.lineWidth=5;x.shadowColor='#7fe9ff';x.shadowBlur=20;x.beginPath();const n=Math.max(2,Math.round(SH.length*v));SH.slice(0,n).forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke();
   x.beginPath();SH.slice(SH.length-n).forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke();x.shadowBlur=0}}
},
comercio(x,t,c,u){
 /* barrido de luz en cada cambio de artículo */
 SLOTS.forEach(([n,X,Y,Wd,Ht,k],j)=>{const[,,w]=slotState(t,j,k);if(w>=1)return;const wy=Y+Ht*ez(w);x.fillStyle=`rgba(200,245,255,${.85*(1-w*.5)})`;x.fillRect(X+16,wy-1.5,Wd-32,3);glow(x,X+Wd/2,wy,Wd*.38,.45*(1-w));
  for(let m=0;m<5;m++){const px=X+24+((m*53+w*300)%(Wd-48));glow(x,px,wy-6,9,.8*(1-w))}});
 const PR=P([[262,135],[460,110],[655,130],[275,265],[462,272],[660,265],[470,415]]);
 if(c===0){/* recomendación: el foco salta entre productos que combinan */
  const seq=[0,1,4,6],f=u*seq.length,i=Math.min(seq.length-1,Math.floor(f)),k=f-i;
  for(let j=0;j<i;j++){const a=PR[seq[j]],b=PR[seq[j+1]];x.setLineDash([6,8]);x.strokeStyle='rgba(127,233,255,.7)';x.lineWidth=2;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke();x.setLineDash([])}
  seq.slice(0,i+1).forEach((s,j)=>{const p=PR[s];ring(x,p[0],p[1],70,j===i?.9:.35);glow(x,p[0],p[1],90,j===i?.45*(1-k*.4):.15)});
  if(i<seq.length-1){const a=PR[seq[i]],b=PR[seq[i+1]],e=ez(cl(k*1.3));glow(x,a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e,26,.9)}}
 if(c===1){/* precios: etiquetas que se ajustan */
  PR.forEach(([a,b],i)=>{const k=cl((u-i*.08)/.25);if(k<=0)return;const px=a+60,py=b-50,s=.6+.4*ez(k);x.save();x.translate(px,py);x.scale(s,s);x.globalAlpha=k;
   x.fillStyle='rgba(8,26,44,.92)';x.strokeStyle='rgba(127,233,255,.95)';x.lineWidth=2;x.beginPath();x.moveTo(-26,-16);x.lineTo(18,-16);x.lineTo(32,0);x.lineTo(18,16);x.lineTo(-26,16);x.closePath();x.fill();x.stroke();
   x.strokeStyle='#bff8ff';x.lineWidth=3;x.lineCap='round';const ph=(u*4+i*.5)%1,up=ph<.5;x.beginPath();x.moveTo(-4,up?8:-8);x.lineTo(-4,up?-8:8);x.moveTo(-11,up?-1:1);x.lineTo(-4,up?-8:8);x.lineTo(3,up?-1:1);x.stroke();x.restore();x.globalAlpha=1;
   const pulse=(u*3+i*.3)%1;ring(x,px,py,20+pulse*26,(1-pulse)*.5*k)})}
 if(c===2){/* reposición: barrido por cada balda y los huecos se rellenan con un destello */
  [[185],[322],[455]].forEach(([y],r)=>{const k=cl((u-r*.18)/.45),xs=(130+k*620)*D,yy=y*D;x.fillStyle='rgba(127,233,255,.55)';x.fillRect(130*D,yy-2,(xs-130*D),4);glow(x,xs,yy,50,k<1?.9:0)});
  PR.forEach(([a,b],i)=>{const k=cl((u-.25-i*.07)/.2);if(k>0&&k<1){glow(x,a,b,80,(1-k)*.8);ring(x,a,b,20+k*70,(1-k)*.8)}})}
},
educacion(x,t,c,u){
 /* paneles holográficos con brillo continuo */
 [[285,180,72],[490,145,90],[718,160,72],[490,290,90]].forEach(([a,b,r],i)=>glow(x,a*D,b*D,r*D,.12+.08*Math.sin(t*2+i*1.4)));
 if(c===0){/* tutores con IA: el cerebro manda pulsos a los alumnos */
  const B=[718*D,160*D];glow(x,B[0],B[1],90,.5+.3*Math.sin(t*8));
  [[60,520],[230,470],[700,470],[860,520],[160,580],[780,580]].forEach(([a,b],i)=>{const q=(u*1.5+i*.17)%1,e=ez(q),px=B[0]+(a*D-B[0])*e,py=B[1]+(b*D-B[1])*e;glow(x,px,py,22,(1-q*.6)*.9);if(q>.85)glow(x,a*D,b*D,45,(1-q)*5)})}
 if(c===1){/* gestión académica: la red de la molécula emite ondas y se conecta con el globo y el cerebro */
  for(let j=0;j<3;j++){const q=(u*1.8+j/3)%1;ring(x,375,238,20+q*90,(1-q)*.7)}glow(x,375,238,60,.5+.3*Math.sin(t*7));
  [[650,200],[942,225]].forEach(([ex,ey],j)=>{const k=cl((u-.15-j*.25)/.35);if(k<=0)return;x.setLineDash([6,8]);x.strokeStyle=`rgba(127,233,255,${.8*k})`;x.lineWidth=2;x.beginPath();x.moveTo(375,238);x.lineTo(375+(ex-375)*k,238+(ey-238)*k);x.stroke();x.setLineDash([]);if(k>=1)glow(x,ex,ey,50,.5)})}
 if(c===2){/* contenidos: del globo salen partículas hacia el panel de montañas y los paneles laterales */
  [[650,390],[380,240],[945,225]].forEach(([ex,ey],j)=>{for(let m=0;m<6;m++){const q=(u*1.6+m/6+j*.13)%1,e=ez(q),px=650+(ex-650)*e,py=200+(ey-200)*e-40*Math.sin(Math.PI*q);glow(x,px,py,14,(1-q)*.9)}});glow(x,650,200,130,.18+.1*Math.sin(t*6))}
}};
tiles.forEach(im=>{
 const key=im.dataset.anim,scene=S[key];if(!scene)return;
 const cv=document.createElement('canvas');cv.className='pic sfx';cv.setAttribute('aria-hidden','true');im.after(cv);
 const x=cv.getContext('2d');let run=false,vis=false,t0=performance.now()-Math.random()*3000;
 const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=Math.max(1,Math.round(r.width*d));cv.height=Math.max(1,Math.round(r.height*d))};
 size();new ResizeObserver(size).observe(cv);
 const fr=now=>{if(!run)return;const t=(now-t0)/1000,c=Math.floor(t/STEP)%3,u=(t%STEP)/STEP;
  const k=Math.max(cv.width/W,cv.height/H);x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);
  x.setTransform(k,0,0,k,(cv.width-W*k)/2,(cv.height-H*k)/2);x.globalCompositeOperation='source-over';if(PRE[key])PRE[key](x,t%T,t);x.globalCompositeOperation='lighter';
  x.globalAlpha=1;scene(x,t,c,u);requestAnimationFrame(fr)};
 new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis&&!run&&!document.hidden){run=true;requestAnimationFrame(fr)}else if(!vis)run=false}).observe(cv);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)run=false;else if(vis&&!run){run=true;requestAnimationFrame(fr)}});
});
}
}
