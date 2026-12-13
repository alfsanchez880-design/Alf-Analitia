/* «Agentes inteligentes»: las seis imágenes cobran vida y muestran lo que hace cada agente.
   Capa canvas con luz aditiva sobre la propia foto (coordenadas de la foto 1200×800). Solo cambia la imagen: el texto no se toca.
   Con prefers-reduced-motion se quedan fijas. */
{
const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
const imgs=[...document.querySelectorAll('.ag img[data-anim], #resumen-servicios img[data-anim], .cimg img[data-anim]')];
if(imgs.length&&!red){
const W=1200,H=800;
const cl=v=>v<0?0:v>1?1:v,ez=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,fr1=v=>v-Math.floor(v);
function glow(x,cx,cy,r,a,col='120,225,255'){if(a<=0)return;r*=1.5;a=Math.min(1,a*1.15);const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,`rgba(235,252,255,${a})`);g.addColorStop(.3,`rgba(${col},${a*.55})`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,7);x.fill()}
function ring(x,cx,cy,r,a,col='127,233,255',w=3){if(a<=0)return;x.strokeStyle=`rgba(${col},${a})`;x.lineWidth=w;x.beginPath();x.arc(cx,cy,r,0,7);x.stroke()}
function ell(x,cx,cy,rx,ry,a,col='170,240,255',w=7){if(a<=0)return;x.strokeStyle=`rgba(${col},${a})`;x.lineWidth=w;x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);x.stroke()}
function along(p,u){let T=0;const L=[];for(let i=1;i<p.length;i++){const d=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);L.push(d);T+=d}
 let s=cl(u)*T;for(let i=0;i<L.length;i++){if(s<=L[i]){const f=s/L[i];return[p[i][0]+(p[i+1][0]-p[i][0])*f,p[i][1]+(p[i+1][1]-p[i][1])*f]}s-=L[i]}return p[p.length-1]}
function pulse(x,p,u,len=.16,r=16,a=1){if(u<=0||u>=1+len)return;for(let i=0;i<6;i++){const q=u-len*i/6;if(q<0||q>1)continue;const[px,py]=along(p,q);glow(x,px,py,r*(1-i/8),a*(1-i/6))}}
function rr(x,a,b,c,d,r){x.beginPath();x.roundRect(a,b,c-a,d-b,r)}
/* pseudoaleatorio estable */
const hs=n=>fr1(Math.sin(n*127.1+311.7)*43758.5453);

/* capas recortadas de la imagen de Seguridad (img/servicios/, generadas con propuestas/servicios-animados/volante.py) */
const SV=window.SVC_SRC||{},VI={};['seg-placa','seg-volante'].forEach(n=>{const i=new Image();i.src=SV[n]||'img/servicios/'+n+'.webp';VI[n]=i});
const vok=n=>VI[n].complete&&VI[n].naturalWidth>0;
const S={
/* VENTAS: los contactos caen en el embudo, en cada nivel se descartan algunos y los cualificados llegan a la esfera */
ventas(x,t){
 const RG=[[135,395,36],[275,292,34],[420,200,30],[555,124,20],[660,40,8]];
 const half=y=>{for(let i=1;i<RG.length;i++)if(y<=RG[i][0]){const k=(y-RG[i-1][0])/(RG[i][0]-RG[i-1][0]);return RG[i-1][1]+(RG[i][1]-RG[i-1][1])*k}return 30};
 const flash=[0,0,0,0];
 for(let n=0;n<28;n++){const per=3.2,ph=fr1(t/per+hs(n)),x0=hs(n+50)*2-1,stage=hs(n+99)<.2?4:hs(n+99)<.4?3:hs(n+99)<.65?2:1,ys=[-20,135,275,420,555,735];
  const y=-20+ph*760;
  if(y<135){const k=(y+20)/155,px=600+x0*(380*(1-.15*k))*k+x0*120*(1-k);glow(x,px,y,13,.7*k+.3);continue}
  const lim=stage===4?735:ys[stage+1]-2;
  if(y<lim){const px=600+x0*half(Math.min(y,660))*.78;glow(x,px,y,y>660?20:15,1);
   for(let i=0;i<4;i++)if(Math.abs(y-RG[i][0])<10)flash[i]=1}
  else if(stage<4&&y<lim+90){/* descartado: se apaga hacia fuera */const k=(y-lim)/90,px=600+x0*half(lim)*(.78+.5*k);glow(x,px,lim-10*k,9,(1-k)*.5,'120,160,200')}}
 RG.slice(0,4).forEach(([y,rx,ry],i)=>{const a=.28+.14*Math.sin(t*2-i)+(flash[i]?.45:0);ell(x,600,y,rx,ry,a)});
 /* la esfera recibe a los cualificados y late; onda en el suelo */
 const b=.55+.35*Math.max(0,Math.sin(t*3.9));glow(x,600,735,70,b);
 for(let j=0;j<2;j++){const q=fr1(t/2.2+j/2);ell(x,600,770,60+q*330,14+q*55,(1-q)*.55,'127,233,255',3)}},

/* FINANZAS: se teclean importes, se pulsa la tecla de resultado y la gráfica crece barra a barra */
finanzas(x,t){
 const P=6,ph=fr1(t/P),KEYS=[[405,512],[530,512],[677,512],[360,585],[500,585],[650,585],[312,655],[460,655],[610,655]],EQ=[800,650];
 /* tecleo: 5 teclas en el primer 40 % */
 for(let i=0;i<5;i++){const k=(ph-i*.07)/.07;if(k>0&&k<1.6){const[kx,ky]=KEYS[Math.floor(hs(i+Math.floor(t/P)*7)*KEYS.length)];glow(x,kx,ky,70,Math.max(0,1-Math.abs(k-.4))*.7)}}
 const eq=(ph-.38)/.1;if(eq>0&&eq<2){glow(x,EQ[0],EQ[1],150,Math.max(0,1-Math.abs(eq-.3))*.9,'0,228,215');for(let j=0;j<2;j++){const q=cl(eq-j*.3);if(q>0&&q<1)ring(x,EQ[0],EQ[1],40+q*140,(1-q)*.6,'0,228,215')}}
 /* barras que se iluminan de abajo arriba, una tras otra */
 const BARS=[[430,520,320],[540,630,275],[655,745,225],[770,860,168],[890,985,62]],NOD=[[420,302],[535,242],[658,177],[800,107],[945,3]],B0=388;
 BARS.forEach(([a,b2,top],i)=>{const k=cl((ph-.5-i*.06)/.12),hold=ph<.95?1:cl((1-ph)/.05);if(k<=0)return;const yy=B0-(B0-top)*ez(k);
  const g=x.createLinearGradient(0,B0,0,top);g.addColorStop(0,`rgba(0,228,215,${.05*hold})`);g.addColorStop(1,`rgba(160,240,255,${.35*hold})`);x.fillStyle=g;x.fillRect(a,yy,b2-a,B0-yy);
  x.fillStyle=`rgba(230,252,255,${.8*hold})`;x.fillRect(a,yy-2,b2-a,4);glow(x,(a+b2)/2,yy,60,.5*hold*(k<1?1:.4))});
 /* trazador que recorre la línea y enciende cada punto */
 const lk=cl((ph-.55)/.35);if(lk>0){const hold=ph<.95?1:cl((1-ph)/.05),pts=[[330,330],...NOD];const[px,py]=along(pts,lk);glow(x,px,py,40,hold);
  NOD.forEach(([nx,ny],i)=>{if(lk>(i+1)/pts.length)glow(x,nx,ny,i===4?70:34,.75*hold)});if(lk>=1)for(let j=0;j<2;j++){const q=fr1(t*1.2+j/2);ring(x,945,8,20+q*80,(1-q)*.6*hold)}}},

/* OPERACIONES: el núcleo coordina; las órdenes viajan a cada estación y vuelven con datos que actualizan las pantallas */
operaciones(x,t){
 const HUB=[600,415],N=[[340,385],[170,465],[270,660],[860,385],[1050,465],[915,660]],ST=[[470,425],[440,455],[500,470],[730,425],[760,455],[700,470]];
 glow(x,600,375,110,.35+.2*Math.sin(t*3));
 N.forEach((n,i)=>{const per=4.2,q=fr1(t/per-i/6);const path=[ST[i],n];
  if(q<.4)pulse(x,path,q/.4,.2,26);else if(q<.5){glow(x,n[0],n[1]-25,70,(1-(q-.4)/.1)*.9);}else if(q<.9)pulse(x,[n,ST[i]],(q-.5)/.4,.2,20,1);
  glow(x,n[0],n[1]-25,45,.18+.12*Math.sin(t*2+i))});
 /* pantallas: barras que se actualizan, flujo de proceso que avanza y anillo que gira */
 const BL=[[100,195],[127,185],[155,192],[183,170],[210,160],[238,145],[265,130],[292,155]];
 BL.forEach(([bx,by],i)=>{const a=Math.max(0,Math.sin(t*2.4-i*.6));glow(x,bx,by,22,.45*a)});
 const FL=[[455,205],[500,193],[612,122],[673,215],[775,165],[815,165]],fq=fr1(t/3);const[fx,fy]=along(FL,fq);glow(x,fx,fy,20,.95);
 [[500,193],[612,122],[673,215],[775,165]].forEach(([bx,by],i)=>{const d=Math.abs(fq-(i+1)/5);glow(x,bx,by,55,Math.max(0,.6-d*4))});
 x.lineCap='round';const an=t*1.6;x.strokeStyle='rgba(200,250,255,.75)';x.lineWidth=12;x.beginPath();x.arc(962,163,44,an,an+1.1);x.stroke();glow(x,962+44*Math.cos(an+1.1),163+44*Math.sin(an+1.1),24,.8)},

/* SOPORTE INTERNO: las consultas llegan desde cada puesto, el asistente las resuelve y la respuesta vuelve y enciende la pantalla */
soporte(x,t){
 const R=[[[310,120],[385,190],[430,225],[470,250]],[[890,120],[810,190],[770,220],[735,250]],[[200,385],[270,385],[330,370],[390,345],[460,350]],[[1000,385],[930,385],[880,370],[820,345],[745,350]],[[410,580],[470,520],[530,470]],[[800,580],[740,520],[680,470]]];
 const MON=[[330,30],[870,30],[140,300],[1060,300],[345,600],[860,600]];
 let busy=0;R.forEach((p,i)=>{const per=5,q=fr1(t/per-i/6);
  if(q<.3)pulse(x,p,q/.3,.22,22,1);
  else if(q<.45){busy=Math.max(busy,1-Math.abs(q-.375)/.075)}
  else if(q<.75)pulse(x,[...p].reverse(),(q-.45)/.3,.22,28,1);
  else if(q<.95){const k=(q-.75)/.2;glow(x,MON[i][0],MON[i][1],90,(1-k)*.7);}});
 glow(x,600,300,170,.25+.35*busy);for(let j=0;j<3;j++){const q=fr1(t/2.4+j/3);ring(x,600,300,60+q*110,(1-q)*.35)}},

/* SELECCIÓN: el radar barre, detecta perfiles y destaca al candidato elegido */
seleccion(x,t){
 const C=[605,495],an=t*1.1;
 x.save();x.translate(C[0],C[1]);x.scale(1,.45);for(let i=0;i<22;i++){const a=an-i*.045;x.fillStyle=`rgba(127,233,255,${.3*(1-i/22)})`;x.beginPath();x.moveTo(0,0);x.arc(0,0,560,a,a+.05);x.closePath();x.fill()}
 x.strokeStyle='rgba(220,250,255,.8)';x.lineWidth=4;x.beginPath();x.moveTo(0,0);x.lineTo(560*Math.cos(an),560*Math.sin(an));x.stroke();x.restore();
 const ang=(px,py)=>Math.atan2((py-C[1])/.45,px-C[0]),hit=(px,py)=>{let d=fr1((an-ang(px,py))/(2*Math.PI));return d<.25?1-d/.25:0};
 [[360,450],[840,450],[925,535],[370,615],[680,690]].forEach(([bx,by])=>{const h=hit(bx,by);glow(x,bx,by,40,h*.9);if(h>.6)ring(x,bx,by,14+(1-h)*90,h*.6)});
 const CARDS=[[50,255,205,640,128,600],[75,105,205,345,140,330],[260,50,415,320,338,320],[795,50,950,320,872,320],[995,105,1140,345,1068,330],[1010,255,1165,640,1088,600]];
 CARDS.forEach(([a,b,c,d,px,py])=>{const h=hit(px,py);if(h<=0)return;x.strokeStyle=`rgba(190,245,255,${h*.8})`;x.lineWidth=4;rr(x,a,b,c,d,14);x.stroke();glow(x,(a+c)/2,(b+d)/2,110,h*.25)});
 /* el candidato central: marco que se cierra y pulsa */
 const ph=fr1(t/5.7),k=cl((ph-.55)/.25);if(k>0){const a=ph<.92?1:cl((1-ph)/.08);x.strokeStyle=`rgba(0,228,215,${.95*a})`;x.lineWidth=5;x.shadowColor='#00e4d7';x.shadowBlur=24;
  x.setLineDash([1200*k,1200]);rr(x,478,18,732,372,26);x.stroke();x.setLineDash([]);x.shadowBlur=0;glow(x,605,195,190,.3*a*k);glow(x,605,380,60,.6*a*k,'0,228,215')}},

/* INVESTIGACIÓN: la lupa barre la red, las señales recorren las conexiones y se encienden los hallazgos */
investigacion(x,t){
 const C=[600,245],NN=[[390,200],[490,95],[790,145],[720,30],[435,375],[775,340],[690,445]];
 NN.forEach((n,i)=>{const q=fr1(t/2.6+i/7);pulse(x,[C,n],q/.7,.25,22,1);if(q>.65&&q<.85)glow(x,n[0],n[1],60,(1-(q-.65)/.2)*.8)});
 glow(x,C[0],C[1],90,.45+.3*Math.sin(t*4));
 /* destello que barre el cristal */
 x.save();x.beginPath();x.arc(600,305,300,0,7);x.clip();const sx=-300+fr1(t/4.5)*1300;const g=x.createLinearGradient(sx-120,0,sx+120,0);g.addColorStop(0,'rgba(200,245,255,0)');g.addColorStop(.5,'rgba(200,245,255,.18)');g.addColorStop(1,'rgba(200,245,255,0)');
 x.fillStyle=g;x.save();x.translate(sx,305);x.rotate(-.5);x.fillRect(-120,-500,240,1000);x.restore();x.restore();
 /* brillo que recorre el aro de la lupa */
 const ra=t*1.3;glow(x,600+322*Math.cos(ra),305+322*Math.sin(ra),36,.7);
 /* nodos del fondo que parpadean */
 [[1060,210],[1100,350],[185,280],[115,410],[140,80],[1080,20],[925,120],[200,560]].forEach(([bx,by],i)=>glow(x,bx,by,46,.3*Math.max(0,Math.sin(t*1.7+i*1.9))))},
/* ===== Cuatro servicios (Inicio) ===== */
/* ESTRATEGIA: desde el rey salen las alternativas; se exploran los cuatro caminos y uno se elige */
estrategia(x,t){
 const PA=[[[560,420],[450,370],[330,340],[275,310],[265,250]],[[640,420],[760,370],[880,340],[945,310],[950,250]],[[570,500],[520,560],[380,610],[260,650],[200,700],[175,740]],[[630,500],[680,560],[820,610],[940,650],[1000,700],[1025,740]]];
 const PD=[[265,235,80,18],[950,235,80,18],[175,752,120,26],[1028,752,120,26]],P=6.4,ph=fr1(t/P),pick=Math.floor(t/P)%4;
 PA.forEach((p,i)=>{const q=(ph-i*.06)/.45;pulse(x,p,q,.25,20,.9);const arr=cl((q-1)/.12);if(arr>0){const[a,b,rx,ry]=PD[i],f=i===pick?1:.35;ell(x,a,b,rx,ry,(1-cl((ph-.75)/.25))*.8*f*arr,'190,245,255',6);glow(x,a,b-6,rx*.9,.35*f*arr*(1-cl((ph-.8)/.2)))}});
 /* el camino elegido se queda encendido */
 const k=cl((ph-.55)/.3);if(k>0){const p=PA[pick],a=1-cl((ph-.9)/.1);x.lineCap='round';x.strokeStyle=`rgba(190,250,255,${.55*a})`;x.lineWidth=10;x.beginPath();for(let j=0;j<=24;j++){const[px,py]=along(p,j/24*k);j?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()}
 /* brillo que sube por la pieza y destello en la corona */
 const sy=780-fr1(t/3.2)*820;x.save();x.beginPath();x.rect(510,0,180,800);x.clip();const g=x.createLinearGradient(0,sy-60,0,sy+60);g.addColorStop(0,'rgba(200,245,255,0)');g.addColorStop(.5,'rgba(200,245,255,.22)');g.addColorStop(1,'rgba(200,245,255,0)');x.fillStyle=g;x.fillRect(510,sy-60,180,120);x.restore();
 glow(x,600,22,46,.5+.4*Math.max(0,Math.sin(t*2.2)));glow(x,600,430,120,.25+.15*Math.sin(t*3))},

/* AGENTES Y AUTOMATIZACIÓN: el núcleo reparte tareas a cada agente, que las ejecuta y devuelve el resultado */
agentesia(x,t){
 const C=[600,285],SAT=[[322,205],[145,305],[175,510],[385,665],[845,665],[1035,505],[1065,305],[880,205]];
 const ED=[[[420,250],[370,230],[330,215]],[[400,345],[330,350],[260,335],[175,315]],[[430,420],[330,445],[240,480],[190,500]],[[555,470],[510,560],[470,620],[410,655]],[[645,470],[690,560],[730,620],[815,655]],[[770,420],[870,445],[960,480],[1015,500]],[[800,345],[870,350],[940,335],[1030,315]],[[780,250],[830,230],[870,215]]];
 /* remolino dentro de la esfera */
 x.save();x.beginPath();x.arc(C[0],C[1],190,0,7);x.clip();x.lineCap='round';for(let j=0;j<4;j++){const a=t*(.9+j*.2)+j*1.6;x.strokeStyle=`rgba(200,245,255,${.35-j*.06})`;x.lineWidth=6-j;x.beginPath();x.arc(C[0],C[1],60+j*32,a,a+1.4);x.stroke()}x.restore();
 glow(x,C[0],C[1],130,.35+.25*Math.sin(t*2.6));
 ED.forEach((p,i)=>{const q=fr1(t/4.4-i/8);if(q<.4)pulse(x,p,q/.4,.25,18,1);else if(q<.55){const s2=SAT[i];glow(x,s2[0],s2[1],70,(1-(q-.4)/.15)*.9);ring(x,s2[0],s2[1]+40,30+(q-.4)/.15*60,(1-(q-.4)/.15)*.6)}else if(q<.9)pulse(x,[...p].reverse(),(q-.55)/.35,.25,14,.8);
  glow(x,SAT[i][0],SAT[i][1],34,.15+.1*Math.sin(t*2+i))})},

/* CONOCIMIENTO, DATOS E IA GENERATIVA: se leen los documentos y su contenido viaja a la red de conocimiento, que se ilumina */
documental(x,t){
 const ROWS=[342,370,398,426,455,484,512];const sc=fr1(t/3.4);ROWS.forEach((y,i)=>{const d=Math.abs(sc*ROWS.length-i-.5);if(d<1.2){x.fillStyle=`rgba(190,250,255,${.45*(1-d/1.2)})`;x.fillRect(222,y-5,165*(i===ROWS.length-1?.55:1),10)}});
 const CU=[[[400,300],[480,280],[580,300],[690,330]],[[405,340],[500,345],[600,355],[700,365]],[[400,380],[490,395],[590,395],[700,385]],[[395,420],[480,440],[580,430],[700,405]],[[390,460],[470,480],[560,460],[690,420]]];
 CU.forEach((p,i)=>{for(let m=0;m<3;m++){const q=fr1(t/2.2+i*.19+m/3);pulse(x,p,q,.18,13,.9)}});
 const NO=[[800,240],[880,250],[740,290],[780,325],[920,325],[700,365],[850,365],[960,395],[760,410],[890,395],[840,455],[735,455],[810,490]];
 NO.forEach(([a,b],i)=>{const v=Math.max(0,Math.sin(t*2.1+hs(i)*9));glow(x,a,b,30,.75*v*v)});
 for(let j=0;j<3;j++){const ph2=fr1(t/1.6+j/3),i1=Math.floor(hs(j+Math.floor(t/1.6)*3)*NO.length),i2=(i1+3+j)%NO.length;pulse(x,[NO[i1],NO[i2]],ph2,.3,12,.9)}
 glow(x,850,370,190,.15+.08*Math.sin(t*3))},

/* SEGURIDAD, GOBERNANZA Y POSCUÁNTICA: la cámara se sella, la luz recorre los cierres y el núcleo protegido late */
gobernanza(x,t){
 const C=[575,345],P=5,ph=fr1(t/P);
 /* el volante (8 brazos) gira un cuarto de vuelta en cada ciclo (como al abrir/cerrar) con un pequeño rebote al final */
 if(vok('seg-placa')&&vok('seg-volante')){const k=cl((ph-.08)/.47),e=k<1?ez(k):1,bo=k>=1?Math.sin(cl((ph-.55)/.12)*Math.PI)*.04*(1-cl((ph-.55)/.12)):0,ang=(Math.floor(t/P)+e)*Math.PI/2+bo;
  x.globalCompositeOperation='source-over';x.drawImage(VI['seg-placa'],306,78);x.save();x.translate(568,340);x.rotate(ang);x.drawImage(VI['seg-volante'],-280,-280);x.restore();x.globalCompositeOperation='lighter'}
 /* luz que recorre el aro de cierre */
 for(let i=0;i<10;i++){const a=t*1.2-i*.07;glow(x,C[0]+330*Math.cos(a),C[1]+335*Math.sin(a),30*(1-i/12),.75*(1-i/10))}
 /* cierres que se encienden uno a uno al sellar */
 const BO=[[575,15],[798,90],[905,345],[800,600],[575,690],[345,600],[300,345],[350,90]];
 BO.forEach(([a,b],i)=>{const k=(ph-.1-i*.05)/.1;if(k>0&&k<2.5)glow(x,a,b,40,Math.max(0,1-Math.abs(k-.5)/1.2)*.9)});
 /* núcleo protegido: late y emite un escudo hexagonal */
 glow(x,600,345,120,.45+.3*Math.max(0,Math.sin(t*3)));
 for(let j=0;j<2;j++){const q=fr1(t/2.6+j/2),R=70+q*190;x.strokeStyle=`rgba(0,228,215,${(1-q)*.6})`;x.lineWidth=4;x.beginPath();for(let k=0;k<=6;k++){const a=Math.PI/6+k*Math.PI/3;k?x.lineTo(600+R*Math.cos(a),345+R*Math.sin(a)):x.moveTo(600+R*Math.cos(a),345+R*Math.sin(a))}x.stroke()}
 /* destello de las barras del volante al cerrarse */
 const cl2=cl((ph-.55)/.08);if(cl2>0&&cl2<1)glow(x,575,345,260,(1-cl2)*.4);
 /* haz de escaneo que cruza la caja de cristal y onda en el suelo */
 const sx=120+fr1(t/4)*960;const g=x.createLinearGradient(sx-50,0,sx+50,0);g.addColorStop(0,'rgba(127,233,255,0)');g.addColorStop(.5,'rgba(190,250,255,.18)');g.addColorStop(1,'rgba(127,233,255,0)');x.fillStyle=g;x.fillRect(sx-50,0,100,720);
 const q=fr1(t/3);ell(x,600,705,200+q*380,25+q*45,(1-q)*.5,'127,233,255',4)}
};

imgs.forEach(im=>{
 const scene=S[im.dataset.anim];if(!scene)return;
 const cv=document.createElement('canvas');cv.className='pic sfx';cv.setAttribute('aria-hidden','true');im.after(cv);
 const x=cv.getContext('2d');let run=false,vis=false,t0=performance.now()-Math.random()*4000;
 const size=()=>{const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);cv.width=Math.max(1,Math.round(r.width*d));cv.height=Math.max(1,Math.round(r.height*d))};
 size();new ResizeObserver(size).observe(cv);
 const fr=now=>{if(!run)return;const t=(now-t0)/1000,k=Math.max(cv.width/W,cv.height/H);x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);
  x.setTransform(k,0,0,k,(cv.width-W*k)/2,(cv.height-H*k)/2);x.globalCompositeOperation='lighter';x.globalAlpha=1;scene(x,t);requestAnimationFrame(fr)};
 new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis&&!run&&!document.hidden){run=true;requestAnimationFrame(fr)}else if(!vis)run=false}).observe(cv);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)run=false;else if(vis&&!run){run=true;requestAnimationFrame(fr)}});
});
}
}
