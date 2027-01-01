/* Discipline della geologia di datigrezzi. Nessuna libreria esterna. */
(()=>{
const $=i=>document.getElementById(i),fermo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),TAU=Math.PI*2;
const caso=s=>()=>((s=Math.imul(s^s>>>15,1|s)+0x6D2B79F5|0,((s^s>>>14)>>>0)/4294967296));
function tela(c){const r=c.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);c.width=Math.round(r.width*d);c.height=Math.round(r.height*d);
  const g=c.getContext('2d');if(!LISCE.has(c.id))stampa(g);g.setTransform(d,0,0,d,0,0);return[g,r.width,r.height]}
/* anima solo cio' che si vede; con "meno movimento" disegna un fotogramma per volta */
function scena(c,disegna,sempre=true){let g,w,h,vis=false,giro=0,t0=0;
  const s={t:0,misura(){if(c.clientWidth<2)return;[g,w,h]=tela(c);s.w=w;s.h=h;s.nuova&&s.nuova(g,w,h);disegna(g,w,h,s.t,0)},ridisegna(dt=0){g&&disegna(g,w,h,s.t,dt)},
    attiva(){if(vis&&!giro){t0=0;giro=requestAnimationFrame(passo)}},viva:()=>sempre};
  function passo(t){giro=0;const dt=t0?Math.min(.05,(t-t0)/1000):0;t0=t;s.t+=dt;disegna(g,w,h,s.t,dt);if(vis&&s.viva())giro=requestAnimationFrame(passo)}
  new ResizeObserver(()=>s.misura()).observe(c);
  new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)s.attiva()}).observe(c);
  return s}

const pigro=(id,f)=>{const c=$(id),o=new IntersectionObserver(e=>{if(e[0].isIntersecting){o.disconnect();f(c)}},{rootMargin:'900px'});o.observe(c)};
const scelta1=(ids,f)=>ids.forEach((id,i)=>$(id).onclick=()=>{ids.forEach((q,j)=>{$(q).setAttribute('aria-pressed',i===j);$(q).classList.toggle('vuoto',i!==j)});f(i)});
const mescola=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t),rgb=(c,m=1)=>`rgb(${c.map(x=>lim(x*m,0,255)|0)})`;

/* ====== stile da atlante geologico: retini litologici, china, carta ====== */
const CHINA='#2B3A40',CARTA='#F6F1E5',SCURE=new Set(['sottile','interno','tempo','crateri','fondale','micro','pangea']),LISCE=new Set([...SCURE,'cristallo','erosione','sedimenti','orologio','scavofossile','inquina','giacitura','strati']);
const RETINI=(()=>{const M={},fai=(n,w,h,f)=>M[n]=()=>{const d=2,c=document.createElement('canvas');c.width=w*d;c.height=h*d;const g=c.getContext('2d');g.scale(d,d);g.strokeStyle=g.fillStyle='rgba(43,40,34,.5)';g.lineWidth=.8;g.lineCap='round';f(g,w,h);return[c,d]},
 L=(g,...p)=>{g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()},pt=(g,x,y,r)=>{g.beginPath();g.arc(x,y,r,0,TAU);g.fill()},giro=(w,h,x,y,f)=>{for(const a of[-w,0,w])for(const b of[-h,0,h])f(x+a,y+b)};
 fai('calc',30,20,g=>{L(g,0,.5,30,.5);L(g,0,10.5,30,10.5);L(g,8,.5,8,10.5);L(g,23,10.5,23,20.5)});
 fai('sabb',46,46,(g,w,h)=>{const r=caso(5);for(let i=0;i<92;i++)pt(g,r()*w,r()*h,.45+r()*.5)});
 fai('arg',36,18,g=>{L(g,2,4,13,4);L(g,20,4,30,4);L(g,10,9.5,22,9.5);L(g,28,9.5,35,9.5);L(g,1,15,9,15);L(g,17,15,29,15)});
 fai('marna',40,24,g=>{L(g,3,5,14,5);L(g,24,11,35,11);L(g,8,19,19,19);for(const[x,y]of[[20,5],[26,4],[6,12],[14,12],[30,19],[36,20]])pt(g,x,y,.7)});
 fai('gran',34,34,g=>{for(const[x,y]of[[7,8],[24,5],[16,20],[31,24],[6,29]]){L(g,x-2.6,y,x+2.6,y);L(g,x,y-2.6,x,y+2.6)}for(const[x,y]of[[14,10],[28,14],[10,18],[22,29]])pt(g,x,y,.5)});
 fai('bas',32,26,g=>{for(const[x,y]of[[6,7],[21,4],[14,16],[27,19],[3,21]])L(g,x-2.4,y-2.4,x,y+1.6,x+2.4,y-2.4)});
 fai('terra',50,40,(g,w,h)=>{const r=caso(9);for(let i=0;i<46;i++)pt(g,r()*w,r()*h,.4+r()*.5);for(let i=0;i<9;i++){const x=r()*w,y=r()*h,a=r()*3;giro(w,h,x,y,(X,Y)=>L(g,X,Y,X+Math.cos(a)*3.5,Y+Math.sin(a)*1.6))}});
 fai('ghiaia',56,44,(g,w,h)=>{const r=caso(31);for(let i=0;i<13;i++){const x=(i%5+.5+r()*.5)*w/5,y=((i/5|0)+.5+r()*.5)*h/3,a=r()*3,s=2+r()*3.4;giro(w,h,x,y,(X,Y)=>{g.beginPath();g.ellipse(X,Y,s,s*.66,a,0,TAU);g.stroke()})}for(let i=0;i<30;i++)pt(g,r()*w,r()*h,.45)});
 fai('mant',60,40,(g,w,h)=>{for(const[x,y]of[[2,8],[34,16],[12,28],[42,35]])giro(w,h,x,y,(X,Y)=>{g.beginPath();g.moveTo(X,Y);g.bezierCurveTo(X+5,Y-4,X+11,Y+4,X+17,Y);g.stroke()})});
 fai('acqua',64,22,g=>{g.strokeStyle='rgba(32,84,100,.4)';L(g,4,5,26,5);L(g,38,9,58,9);L(g,16,16,34,16);L(g,48,19,62,19)});
 fai('ghiac',26,26,g=>{g.strokeStyle='rgba(60,110,130,.3)';L(g,4,22,12,6);L(g,17,25,23,13)});
 const C={};return(g,n)=>{if(!C[n]){const[c,d]=M[n]();C[n]=g.createPattern(c,'repeat');C[n].setTransform(new DOMMatrix().scale(1/d))}return C[n]}})();
/* colore nel codice -> colore in stampa + retino */
const MAT={'#e2c98d':['#E3D2A3','sabb'],'#c98f52':['#D3B07F','sabb'],'#9fb3b8':['#B4BFBC','arg'],'#b9574a':['#C58F7C','arg'],'#7f7368':['#B3A89B','gran'],'#7e9a55':['#9DA97F',''],'#6fa287':['#B0C0A6','marna'],'#dccba4':['#DDD6C0','calc'],
 '#5d4038':['#9A8479','terra'],'#7a5140':['#BBA18B','ghiaia'],'#4b3a38':['#8A7B74','bas'],'#86604a':['#C6AF98','terra'],'#574240':['#9C8A82','bas'],'#9d8f74':['#E0D0A6','sabb'],'#b7a684':['#DDD6C0','calc'],'#85806f':['#B4BAB0','arg'],'#6b6a64':['#C9B8A9','gran'],
 '#5f6f5c':['#8E988A','bas'],'#b99b6b':['#DCC7AB','gran'],'#4f9bb0':['#A9C8CC','acqua'],'#3d8aa3':['#A9C8CC','acqua'],'#cfe3e8':['#E6ECE8',''],'#cfe0e4':['#EAEDE6',''],'#b5472d':['#D09A7C','mant'],'#e6d9b4':['#DDD6C0','calc'],
 '#8aa35f':['#AEB592',''],'#d2b27c':['#E0CC9F','sabb'],'#b98f5d':['#DDD6C0','calc'],'#a57a50':['#CDB198','gran'],'#8d6a49':['#B9A28C','gran'],'#a3955f':['#B9B592',''],'#cfa48a':['#DFC3AD','marna'],'#b98a7c':['#CFB0A4','arg'],'#a27367':['#C2A093','gran'],'#865e55':['#AD8F85','gran'],'#f2dc8c':['#EBDDAE','sabb'],
 '#cdb78d':['#E3D5B0','sabb'],'#6b7f8f':['#9FABAC','arg'],'#6fb3c9':['#B3CFD2',''],'#9fb0b8':['#DADFD8','ghiac'],'#6d5f54':['#B5AA9D','gran'],'#584b43':['#A2978A','gran'],'#e8f4f8':['#F1F6F4','ghiac'],'#eef7fa':['#F1F6F4','ghiac'],
 '#8f9a9e':['#C4C6BD','calc'],'#b3a078':['#D2C6A6','ghiaia'],'#a5623c':['#C39479','arg'],'#5c3d28':['#8C725B','terra'],'#2b201a':['#54473C','terra'],'#7f8b90':['#C6C7BE','calc'],'#a5845f':['#D0B995','terra'],'#c9a98a':['#DDD6C0','calc'],'#4b4338':['#8F8777','arg'],
 '#6b5a45':['#A3937E','ghiaia'],'#8b7355':['#B7A284','terra'],'#d3c29a':['#EADFC0','sabb'],'#a07d58':['#CBB08D','terra'],'#3a302b':['#635750','terra'],'#94805f':['#BFAE90','terra'],'#b49a6e':['#D8C6A0','ghiaia'],'#241a17':['#BDB39E','calc'],'#7d9a5a':['#9DA97F',''],'#5d8b50':['#7F9468',''],
 '#d8452a':['#C0523A',''],'#ff7b32':['#D8743F','']};
const PF=CanvasRenderingContext2D.prototype.fill,PR=CanvasRenderingContext2D.prototype.fillRect;
function stampa(g){if(g.stampa)return;g.stampa=true;
 g.fill=function(...a){const f=this.fillStyle,m=typeof f==='string'&&MAT[f];if(!m)return PF.apply(this,a);this.fillStyle=m[0];PF.apply(this,a);if(m[1]){this.fillStyle=RETINI(this,m[1]);PF.apply(this,a);if(!a.length){const s=this.strokeStyle,l=this.lineWidth,j=this.lineJoin;this.lineJoin='round';this.save();this.clip();this.strokeStyle='rgba(60,45,30,.1)';this.lineWidth=11;this.stroke();this.restore();this.strokeStyle=CHINA;this.lineWidth=1.1;this.stroke();this.strokeStyle=s;this.lineWidth=l;this.lineJoin=j}}this.fillStyle=f};
 g.fillRect=function(x,y,w,h){const f=this.fillStyle,m=typeof f==='string'&&w*h>1500&&MAT[f];if(!m)return PR.call(this,x,y,w,h);this.fillStyle=m[0];PR.call(this,x,y,w,h);if(m[1]){this.fillStyle=RETINI(this,m[1]);PR.call(this,x,y,w,h)}this.fillStyle=f}}
const chiaro=c=>{if(c[0]!=='#')return false;const e=c.length<5?[1,2,3].map(i=>parseInt(c[i]+c[i],16)):[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));return e[0]*.3+e[1]*.59+e[2]*.11>140};
const scrivi=(g,s,x,y,px=16,c=CHINA,al='left')=>{g.font=`500 ${px}px Poppins,sans-serif`;g.textAlign=al;const buio=SCURE.has(g.canvas.id),ss=g.strokeStyle,ll=g.lineWidth;if(!buio&&px>13){if(chiaro(c)||c==='#16303B')c=CHINA;if(1){g.strokeStyle='rgba(250,247,239,.86)';g.lineWidth=4.5;g.lineJoin='round';g.strokeText(s,x,y)}}g.strokeStyle=ss;g.lineWidth=ll;g.fillStyle=c;g.fillText(s,x,y)};
const pieno=(g,c,p)=>{g.fillStyle=c;g.beginPath();p.forEach(q=>g.lineTo(q[0],q[1]));g.closePath();g.fill()};
const sotto=(g,c,f,w,h,k=4)=>{g.fillStyle=c;g.beginPath();g.moveTo(-9,h+9);g.lineTo(-9,f(0));for(let x=0;x<=w+k;x+=k)g.lineTo(x,f(x));g.lineTo(w+9,h+9);g.fill()};
const cielo=(g,w,h,a,b)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,a==='scuro'?'#C3CCCB':'#D9E3E1');s.addColorStop(1,'#F8F4EA');g.fillStyle=s;g.fillRect(0,0,w,h)};
const punto=(g,c,x,y,r)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);PF.call(g)};
const freccia=(g,x,y,d,s=18)=>{g.save();g.translate(x,y);g.scale(d,1);g.beginPath();g.moveTo(-s,-s*.22);g.lineTo(s*.1,-s*.22);g.lineTo(s*.1,-s*.6);g.lineTo(s,0);g.lineTo(s*.1,s*.6);g.lineTo(s*.1,s*.22);g.lineTo(-s,s*.22);g.closePath();g.fillStyle=CARTA;PF.call(g);g.strokeStyle=CHINA;g.lineWidth=1.3;g.stroke();g.restore()};
/* casa in tre quarti e albero a chioma, a china */
const casa=(g,x,y,s,c='#F1EADB')=>{const a=s*.62,b=s*.36,h=s*.5,t=s*.34,X=x-s*.5,P=(col,...p)=>{g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fillStyle=col;PF.call(g);g.stroke()};g.strokeStyle=CHINA;g.lineWidth=Math.max(.7,s*.022);g.lineJoin='round';
 P('#D5CBB7',X+a,y,X+a+b,y-s*.06,X+a+b,y-h-s*.03,X+a,y-h);P(c,X,y,X+a,y,X+a,y-h,X+a*.5,y-h-t,X,y-h);P('#A9614A',X+a*.5-s*.04,y-h-t-s*.03,X+a*.5+b-s*.02,y-h-t-s*.06,X+a+b+s*.05,y-h+s*.0,X+a+s*.03,y-h+s*.04);
 g.lineWidth*=.6;for(let i=1;i<4;i++){const u=i/4;g.beginPath();g.moveTo(X+a*.5+(a*.5+s*.03)*u,y-h-t+(t+s*.03)*u);g.lineTo(X+a*.5+b+(a*.5+s*.05)*u,y-h-t-s*.04+(t+s*.04)*u);g.stroke()}
 g.fillStyle='#4A5A60';PR.call(g,X+a*.42,y-h*.52,a*.2,h*.52);PR.call(g,X+a*.12,y-h*.78,a*.17,h*.28);PR.call(g,X+a*.73,y-h*.78,a*.17,h*.28);PR.call(g,X+a+b*.35,y-h*.72,b*.26,h*.28)};
const albero=(g,x,y,s)=>{if(s<3)return;g.strokeStyle='#5E4E41';g.lineCap='round';g.lineWidth=s*.07;g.beginPath();g.moveTo(x,y);g.lineTo(x+s*.01,y-s*.5);g.stroke();g.lineWidth=s*.035;g.beginPath();g.moveTo(x,y-s*.34);g.lineTo(x-s*.13,y-s*.55);g.moveTo(x,y-s*.38);g.lineTo(x+s*.14,y-s*.58);g.stroke();
 const B=[[0,-.56,.2],[-.19,-.52,.14],[.2,-.54,.15],[-.11,-.7,.17],[.12,-.72,.16],[0,-.84,.13]];for(const[a,b,r]of B)punto(g,CHINA,x+a*s,y+b*s,r*s+Math.max(.6,s*.012));for(const[a,b,r]of B)punto(g,'#6F8260',x+a*s,y+b*s,r*s);for(const[a,b,r]of B)punto(g,'#8A9C74',x+a*s-r*s*.2,y+b*s-r*s*.24,r*s*.68);for(const[a,b,r]of B.slice(3))punto(g,'#A6B58C',x+a*s-r*s*.32,y+b*s-r*s*.36,r*s*.34)};
const fumetto=(g,s,x,y,w,c=CHINA)=>{g.font='500 16px Poppins,sans-serif';const l=g.measureText(s).width+24;x=lim(x-l/2,6,w-l-6);g.beginPath();g.roundRect(x,y-21,l,31,3);g.fillStyle='rgba(251,249,243,.96)';PF.call(g);g.strokeStyle=c==='#16303B'?CHINA:c;g.lineWidth=1.4;g.stroke();g.textAlign='left';g.fillStyle=c==='#16303B'?CHINA:c;g.fillText(s,x+12,y)};

/* ---------- cristalli disegnati come nelle tavole di mineralogia ---------- */
const FORME=(()=>{const t=1/Math.sqrt(3),G=(n,r,z,f=0)=>Array.from({length:n},(_,i)=>[r*Math.cos(f+i*TAU/n),r*Math.sin(f+i*TAU/n),z]),p=(l,d)=>l.map(n=>{const m=Math.hypot(...n);return[n.map(x=>x/m),d]}),pz=d=>p([[0,0,1],[0,0,-1]],d),cu=(a,b,c)=>[...p([[1,0,0],[-1,0,0]],a),...p([[0,1,0],[0,-1,0]],b),...pz(c)],ott=[];for(const a of[-1,1])for(const b of[-1,1])for(const c of[-1,1])ott.push([a,b,c]);const pm=l=>l.flatMap(([a,b,c])=>[[a,b,c],[-a,-b,-c]]),te=ott.filter(o=>o[0]*o[1]*o[2]>0),tn=ott.filter(o=>o[0]*o[1]*o[2]<0),ro=G(3,.89,.455);
 return{talco:[...p(G(6,1,0),.72),...pz(.2)],gesso:[...p(pm([[0,1,0]]),.2),...p(pm([[.8,.5,0],[-.8,.5,0]]),.4),...p(pm([[.5,0,.85]]),.9),...p(pm([[.45,.45,-.78]]),.86)],calcite:p([...ro,...ro.map(n=>n.map(x=>-x))],.62),fluorite:cu(.58,.58,.58),apatite:[...p(G(6,1,0),.42),...p(G(6,.72,.7),.8),...p(G(6,.72,-.7),.8),...pz(.86)],
 ortoclasio:[...p(pm([[0,1,0]]),.42),...p(pm([[.86,.5,0],[-.86,.5,0]]),.54),...p(pm([[.42,0,.9]]),.78),...p(pm([[-.77,0,.64]]),.78)],quarzo:[...p(G(6,1,0),.34),...p(G(6,.786,.618),.76),...p(G(6,.786,-.618),.76)],topazio:[...p(pm([[.9,.47,0],[-.9,.47,0]]),.42),...p(pm([[.55,.83,0],[-.55,.83,0]]),.46),...p(pm([[0,.72,.69],[0,-.72,.69]]),.76),...p(pm([[.62,.35,.7],[-.62,.35,.7],[.62,-.35,.7],[-.62,-.35,.7]]),.8),...pz(.86)],
 corindone:[...p(G(6,.985,.17),.5),...p(G(6,.985,-.17),.5),...pz(.72)],diamante:p(ott,.56),rame:[...p(te,.4),...p(tn,.62)],oro:[...p(ott,.55),...cu(.72,.72,.72)],litio:[...p(pm([[1,0,0]]),.32),...p(pm([[.5,.86,0],[-.5,.86,0]]),.3),...p(pm([[.3,.45,.84]]),.88)],cobalto:[...cu(.6,.6,.6),...p(ott,.8)],stagno:[...p(G(4,1,0),.48),...p(G(4,.74,.67),.74),...p(G(4,.74,-.67),.74)],tantalio:[...cu(.52,.24,.76),...p(pm([[.7,0,.7],[-.7,0,.7]]),.78)],neodimio:[...p(G(6,1,0),.64),...pz(.26)],indio:[...p(te,.42),...p(tn,.56)]}})();
/* o: colore [r,g,b], vetro 0-1, metallo, righe (striature) */
const disegnaCristallo=(g,F,x,y,R,a,b,o)=>{const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),ruota=v=>{const X=v[0]*ca-v[1]*sa,Y=v[0]*sa+v[1]*ca;return[X,Y*cb-v[2]*sb,Y*sb+v[2]*cb]},fac=[];
 F.forEach(([n,d],i)=>{let u=Math.abs(n[2])<.9?[n[1],-n[0],0]:[0,n[2],-n[1]];const l=Math.hypot(...u);u=u.map(q=>q/l);const v=[n[1]*u[2]-n[2]*u[1],n[2]*u[0]-n[0]*u[2],n[0]*u[1]-n[1]*u[0]];let pol=[[-3,-3],[3,-3],[3,3],[-3,3]].map(([p,r])=>n.map((q,j)=>q*d+u[j]*p+v[j]*r));
  F.forEach(([m,e],j)=>{if(i===j||!pol.length)return;const out=[];pol.forEach((A,z)=>{const B=pol[(z+1)%pol.length],f=A[0]*m[0]+A[1]*m[1]+A[2]*m[2]-e,f2=B[0]*m[0]+B[1]*m[1]+B[2]*m[2]-e;if(f<=1e-6)out.push(A);if((f<-1e-6&&f2>1e-6)||(f>1e-6&&f2<-1e-6))out.push(A.map((q,k)=>q+(B[k]-q)*f/(f-f2)))});pol=out});
  if(pol.length>2){const P=pol.map(ruota);fac.push({n:ruota(n),p:P.map(q=>[x+q[0]*R,y+q[1]*R])})}});
 const via=f=>{g.beginPath();f.p.forEach(q=>g.lineTo(q[0],q[1]));g.closePath()},L=f=>lim(.52+.5*(-f.n[0]*.5-f.n[1]*.72+f.n[2]*.45),0,1),asse=ruota([0,0,1]),vis=fac.filter(f=>f.n[2]>.004);g.lineJoin='round';
 for(const f of vis){const l=L(f),xs=f.p.map(q=>q[0]),ys=f.p.map(q=>q[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),G=g.createLinearGradient(x0,y0,x1,y1),c=(k,w)=>rgb(mescola(o.c.map(q=>q*k),[255,255,255],w));
  if(o.metallo){G.addColorStop(0,c(.55+.75*l,.05));G.addColorStop(.32,c(1.15,.35+.45*l));G.addColorStop(.5,c(.8+.3*l,.1));G.addColorStop(1,c(.35+.5*l,0))}else{G.addColorStop(0,c(.82+.25*l,.5*l));G.addColorStop(.45,c(.72+.35*l,.22*l));G.addColorStop(1,c(.5+.45*l,.04))}via(f);g.fillStyle=G;PF.call(g);
  g.save();via(f);g.clip();
  if(o.vetro){/* facce posteriori che si intravedono e riflesso di finestra */for(const q of fac)if(q.n[2]<=0){via(q);g.fillStyle=`rgba(255,255,255,${.16*o.vetro*L(q)+.03})`;PF.call(g);g.strokeStyle=`rgba(43,58,64,${.3*o.vetro})`;g.lineWidth=.9;g.stroke()}
   g.fillStyle=`rgba(255,255,255,${(.12+.4*l*l)*o.vetro})`;const W=x1-x0,H=y1-y0;g.beginPath();g.moveTo(x0+W*.12,y0);g.lineTo(x0+W*.34,y0);g.lineTo(x0+W*.12,y1);g.lineTo(x0-W*.1,y1);PF.call(g);g.beginPath();g.moveTo(x0+W*.42,y0);g.lineTo(x0+W*.47,y0);g.lineTo(x0+W*.25,y1);g.lineTo(x0+W*.2,y1);PF.call(g)}
  if(o.righe){const m=Math.hypot(asse[0],asse[1])||1,dx=o.righe==='o'?-asse[1]/m:asse[0]/m,dy=o.righe==='o'?asse[0]/m:asse[1]/m,cx=(x0+x1)/2,cy=(y0+y1)/2,D=Math.hypot(x1-x0,y1-y0);g.strokeStyle=`rgba(43,40,34,${.12+.26*(1-l)})`;g.lineWidth=.7;let k=0;for(let s=-D/2;s<D/2;s+=4+((k*7)%5)*1.5,k++){const q=((k*13)%7)/14;g.beginPath();g.moveTo(cx-dy*s-dx*D*(.5-q),cy+dx*s-dy*D*(.5-q));g.lineTo(cx-dy*s+dx*D*(.5-q*.6),cy+dx*s+dy*D*(.5-q*.6));g.stroke()}}
  g.restore();via(f);g.strokeStyle=CHINA;g.lineWidth=1.25;g.stroke()}
 /* contorno piu' marcato */const c=new Path2D();vis.forEach(f=>{f.p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath()});return vis};
const gruppo=(g,nome,cx,cy,R,a,o)=>{const F=FORME[nome],s=g.createRadialGradient(cx,cy+R*.86,2,cx,cy+R*.86,R*1.25);s.addColorStop(0,'rgba(60,50,35,.34)');s.addColorStop(1,'rgba(60,50,35,0)');g.save();g.translate(0,(cy+R*.86)*.8);g.scale(1,.2);g.fillStyle=s;g.fillRect(cx-R*1.4,cy-R*.6,R*2.8,R*2.9);g.restore();
 disegnaCristallo(g,F,cx-R*.72,cy+R*.42,R*.46,a+1.1,-1.0,o);disegnaCristallo(g,F,cx,cy,R,a,-1.2,o);disegnaCristallo(g,F,cx+R*.66,cy+R*.52,R*.4,a+2.3,-1.35,o)};

/* ---------- sezione sottile ---------- */
pigro('sottile',()=>{const n=360,r=caso(77),id=new Uint16Array(n*n),G=150,P=[];
 const c0=document.createElement('canvas');c0.width=c0.height=n;const g0=c0.getContext('2d'),im=g0.createImageData(n,n),bordo=new Uint8Array(n*n);
 for(let i=0;i<G;i++){const t=r();P.push({x:r()*n,y:r()*n,t:t<.52?0:t<.78?1:2,a:r()*Math.PI,s:r()<.45?0:.1+r()*.16,o:r()*Math.PI,
  c:t<.52?[205+r()*40,210+r()*35,215+r()*30]:t<.78?[[236,72,140],[60,150,230],[64,196,130],[250,190,50],[150,80,210]][r()*5|0]:[[240,150,50],[250,205,90],[205,95,60]][r()*3|0]})}
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){let b=1e9,b2=1e9,j=0;for(let i=0;i<G;i++){const p=P[i],X=x-p.x,Y=y-p.y,u=X*Math.cos(p.o)+Y*Math.sin(p.o),v=Y*Math.cos(p.o)-X*Math.sin(p.o),f=p.t?1:.42,d=Math.hypot(u*f,v)/(p.t===1?1.25:1);if(d<b){b2=b;b=d;j=i}else if(d<b2)b2=d}
  const p=P[j],gem=p.t===0&&(Math.floor(((y-p.y)*Math.cos(p.o)-(x-p.x)*Math.sin(p.o))/4)&1);id[y*n+x]=j*2+gem;bordo[y*n+x]=b2-b<1.1?60:255}
 let ang=20,mano=false;
 const S=scena($('sottile'),(g,w,h,t,dt)=>{if(!mano&&!fermo){ang=(ang+dt*9)%180;$('ruota').value=ang}
  const A=ang*Math.PI/180,L=new Uint8Array(G*6);P.forEach((p,i)=>{for(let k=0;k<2;k++){const s=Math.sin(2*(p.a+A+k*p.s))**2,l=.07+.93*s;for(let c=0;c<3;c++)L[(i*2+k)*3+c]=p.c[c]*l}});
  const d=im.data;for(let i=0;i<n*n;i++){const q=id[i]*3,m=bordo[i]/255;d[i*4]=L[q]*m;d[i*4+1]=L[q+1]*m;d[i*4+2]=L[q+2]*m;d[i*4+3]=255}g0.putImageData(im,0,0);
  g.fillStyle='#0d1a20';g.fillRect(0,0,w,h);const D=Math.min(w,h)*.9;g.save();g.beginPath();g.arc(w/2,h/2,D/2,0,TAU);g.clip();g.translate(w/2,h/2);g.rotate(A);g.drawImage(c0,-D*.72,-D*.72,D*1.44,D*1.44);g.restore();
  g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=1;g.beginPath();g.moveTo(w/2-D/2,h/2);g.lineTo(w/2+D/2,h/2);g.moveTo(w/2,h/2-D/2);g.lineTo(w/2,h/2+D/2);g.stroke()});
 S.viva=()=>!mano&&!fermo;$('ruota').oninput=e=>{mano=true;ang=+e.target.value;S.ridisegna()}});

/* ---------- vulcano ---------- */
pigro('vulcano',()=>{let visc=false,p=[],colata=0;const r=Math.random;
 const TXT=['Il magma dell’Etna è fluido: il gas esce facilmente e la lava scorre in lunghe colate. Spettacolare, e di solito ti lascia il tempo di spostarti.','Il magma viscoso intrappola il gas finché la pressione non spacca tutto: una colonna di cenere alta chilometri. Così il Vesuvio seppellì Pompei, nel 79 dopo Cristo.'];
 const S=scena($('vulcano'),(g,w,h,t,dt)=>{const cx=w*.5,cy=h*.36,bs=h*.68,sky=g.createLinearGradient(0,0,0,bs);sky.addColorStop(0,'#D9E3E1');sky.addColorStop(1,'#F8F4EA');g.fillStyle=sky;g.fillRect(0,0,w,h);
  const prof=(x)=>{const d=Math.abs(x-cx)/(w*.5),c=w*.045;return Math.abs(x-cx)<c?cy+6:cy+(bs-cy)*Math.pow(lim((Math.abs(x-cx)-c)/(w*.5-c)),visc?.72:.86)};
  // particelle dietro
  const q=visc?4:2;if(dt)for(let i=0;i<q;i++)if(visc)p.push({x:cx+(r()-.5)*w*.05,y:cy+4,vx:(r()-.5)*10,vy:-h*(.3+r()*.16),e:0,m:3.2+r()*1.6,s:4+r()*7});else if(r()<.8)p.push({x:cx+(r()-.5)*w*.03,y:cy,vx:(r()-.5)*w*.22,vy:-h*(.16+r()*.22),e:0,m:3,s:1.5+r()*2.5});
  p=p.filter(a=>a.e<a.m&&(visc||a.y<prof(a.x)+1));
  for(const a of p){a.e+=dt;if(visc){a.vy*=1-.62*dt;if(a.y<h*.2){a.vy*=1-2.6*dt;a.vx+=((a.x-cx)*.9+(r()-.5)*40)*dt}a.s+=dt*9;const k=a.e/a.m;g.fillStyle=`rgba(${96+50*k|0},${90+52*k|0},${86+54*k|0},${.36*(1-k)})`}else{a.vy+=h*.42*dt;g.fillStyle=a.e<.8?'#FFD86B':'#FF7B32'}a.x+=a.vx*dt;a.y+=a.vy*dt;g.beginPath();g.arc(a.x,a.y,a.s,0,TAU);g.fill()}
  // edificio a strati
  g.save();g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=3)g.lineTo(x,prof(x));g.lineTo(w,prof(w));g.lineTo(w,h);g.clip();
  const col=['#5d4038','#7a5140','#4b3a38','#86604a','#574240'];for(let i=0;i<9;i++){g.beginPath();g.moveTo(0,h);for(let x=0;x<=w+12;x+=4)g.lineTo(x,prof(x)+i*h*.036*(1-.5*Math.abs(x-cx)/w));g.lineTo(w,h);g.fillStyle=col[i%5];g.fill()}
  ['#9d8f74','#b7a684','#85806f','#6b6a64'].forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w+12;x+=8)g.lineTo(x,bs+i*h*.075+Math.sin(x/w*5+i)*4);g.lineTo(w,h);g.fill()});
  const b=1+.03*Math.sin(t*2),m=g.createRadialGradient(cx,h*.9,4,cx,h*.9,w*.3);m.addColorStop(0,visc?'#FF9A62':'#FFE38A');m.addColorStop(.6,visc?'#D0452B':'#FF7A2E');m.addColorStop(1,visc?'#8E2A22':'#C93A1E');g.fillStyle=m;
  g.beginPath();g.ellipse(cx,h*.91,w*.25*b,h*.085*b,0,0,TAU);g.fill();const c=w*(visc?.03:.017);g.beginPath();g.moveTo(cx-c*2.2,h*.86);g.quadraticCurveTo(cx-c,h*.7,cx-c,cy);g.lineTo(cx+c,cy);g.quadraticCurveTo(cx+c,h*.7,cx+c*2.2,h*.86);g.fill();
  g.fillStyle='rgba(255,255,255,.65)';for(let i=0;i<14;i++){const f=(i*.37+t*(visc?.05:.16))%1,y=h*.86-(h*.86-cy)*f;g.beginPath();g.arc(cx+Math.sin(i*9+t)*c*.6,y,1+f*(visc?4:2),0,TAU);g.fill()}g.restore();
  // colata
  if(!visc){colata=Math.min(1,colata+dt*.12);g.lineCap='round';for(const[d,l]of[[1,1],[-1,.55]]){const f=cx+d*w*(.04+.4*l*colata);g.beginPath();g.moveTo(cx,cy+4);for(let x=cx;d>0?x<f:x>f;x+=d*4)g.lineTo(x,prof(x)+1);g.strokeStyle='#C93A1E';g.lineWidth=8;g.stroke();g.strokeStyle='#FFB347';g.lineWidth=3;g.setLineDash([16,9]);g.lineDashOffset=-t*26;g.stroke();g.setLineDash([])}}});
 const imp=v=>{visc=v;p=[];colata=fermo?1:0;$('vTesto').textContent=TXT[+v];for(const[i,s]of[['vFluido',!v],['vViscoso',v]]){$(i).setAttribute('aria-pressed',s);$(i).classList.toggle('vuoto',!s)}if(fermo)for(let i=0;i<90;i++)S.ridisegna(.04);S.ridisegna();S.attiva()};
 if(fermo)S.nuova=()=>setTimeout(()=>{if(!p.length)imp(visc)});
 S.viva=()=>!fermo;$('vFluido').onclick=()=>imp(false);$('vViscoso').onclick=()=>imp(true);imp(false)});

/* ---------- faglia e sismografo ---------- */
pigro('sisma',()=>{let ini=-1,rig=.25,da=.25,a=.25;const DUR=7;
 const S=scena($('sisma'),(g,w,h,t)=>{const e=ini<0?99:t-ini,sc=e<1?Math.sin(e*60)*4*(1-e):0;if(ini>=0)rig=da+(a-da)*lim(e*2.5);
  g.fillStyle='#CFE0E4';g.fillRect(0,0,w,h);const su=h*.24,giu=h*.72,ix=w*.4,iy=h*.5,sl=rig*h*.16,fx=y=>w*.5-(y-su)*.42;
  const strati=[['#7E9A55',.02],['#E2C98D',.12],['#C98F52',.1],['#9FB3B8',.12],['#B9574A',.08],['#7F7368',.3]];
  for(const lato of[0,1]){g.save();g.beginPath();if(lato){g.moveTo(fx(0),0);g.lineTo(w,0);g.lineTo(w,giu);g.lineTo(fx(giu),giu)}else{g.moveTo(0,0);g.lineTo(fx(0),0);g.lineTo(fx(giu),giu);g.lineTo(0,giu)}g.clip();
   let y=su+(lato?sl:0)+sc*(lato?1:-1);for(const[c,d]of strati){g.fillStyle=c;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=6)g.lineTo(x,y+Math.sin(x/w*4)*5);g.lineTo(w,h);g.fill();y+=d*h}g.restore()}
  g.strokeStyle='#16303B';g.lineWidth=2.5;g.beginPath();g.moveTo(fx(su-2),su-2);g.lineTo(fx(giu),giu);g.stroke();
  const sx=w*.84,sy=su+sl-2,dist=Math.hypot(sx-ix,sy-iy),vp=dist/1.3,vs=dist/2.6;
  if(e<DUR){g.save();g.beginPath();g.rect(0,su,w,giu-su);g.clip();for(const[v,c,l]of[[vp,'#17605C',3],[vs,'#B93A28',6]])for(let i=0;i<3;i++){const R=v*e-i*13;if(R>0){g.globalAlpha=lim(1.15-R/(w*1.1))*(1-i*.28);g.strokeStyle=c;g.lineWidth=l;g.beginPath();g.arc(ix,iy,R,0,TAU);g.stroke()}}g.restore()}
  g.fillStyle='#B93A28';g.beginPath();for(let i=0;i<10;i++){const r=i%2?5:12,z=i*TAU/10-TAU/4;g.lineTo(ix+Math.cos(z)*r,iy+Math.sin(z)*r)}g.fill();
  const tr=e>1.3&&e<5?Math.sin(e*40)*(e>2.6?3:1):0;casa(g,sx+tr,sy+3,w*.095);
  g.fillStyle='#FBF9F3';g.fillRect(0,giu,w,h-giu);g.strokeStyle='#E5DAC2';g.lineWidth=1;g.beginPath();for(let x=0;x<w;x+=14){g.moveTo(x+.5,giu);g.lineTo(x+.5,h)}for(let y=giu;y<h;y+=14){g.moveTo(0,y+.5);g.lineTo(w,y+.5)}g.stroke();g.strokeStyle=CHINA;g.beginPath();g.moveTo(0,giu);g.lineTo(w,giu);g.stroke();const m=(giu+h)/2+6;g.strokeStyle='#16303B';g.lineWidth=1.6;g.beginPath();const fin=ini<0?0:Math.min(e,DUR);
  for(let x=0;x<=w*lim(fin/DUR);x++){const s=x/w*DUR,A=s<1.3?.5:s<2.6?9*Math.exp(-(s-1.3)*.9):h*.095*Math.exp(-(s-2.6)*.75)+2;g.lineTo(x,m+A*Math.sin(s*31)*Math.cos(s*17+1))}if(!fin){g.moveTo(0,m);g.lineTo(w,m)}g.stroke();
  g.font='500 17px Poppins,sans-serif';if(fin>1.3){g.fillStyle='#17605C';g.fillText('P',w*1.3/DUR+4,giu+22)}if(fin>2.6){g.fillStyle='#B93A28';g.fillText('S',w*2.6/DUR+4,giu+22)}},false);
 S.viva=()=>ini>=0&&S.t-ini<DUR+.1;
 $('scossa').onclick=()=>{da=rig>.95?.1:rig;a=da+.3;if(fermo){rig=a;da=a;S.t=100;ini=S.t-DUR;S.ridisegna()}else{ini=S.t;S.attiva()}}});

/* ---------- la spirale del tempo ---------- */
pigro('tempo',()=>{const E=[[4540,'1 gennaio','Nasce la Terra, da polveri e rocce che girano intorno al Sole.'],[3500,'25 marzo','Le prime tracce sicure di vita: microbi, in fondo al mare.'],[2400,'21 giugno','L’aria comincia a riempirsi di ossigeno, prodotto da batteri.'],[539,'18 novembre','Nei mari esplodono le forme animali: gusci, zampe, occhi.'],[233,'13 dicembre','Arrivano i primi dinosauri.'],[66,'26 dicembre','Un asteroide cade in Messico e i grandi dinosauri spariscono. A Gubbio lo racconta una riga sottile di argilla.'],[15,'30 dicembre','In un mare caldo si depositano i calcari chiari dei Monti Iblei, in Sicilia.'],[.3,'31 dicembre, ore 23:25','Compare la nostra specie.'],[.0045,'31 dicembre, mezzo minuto a mezzanotte','Gli Egizi costruiscono le piramidi. Tutta la storia che studi a scuola sta qui.']];
 const GIRI=3.6,EO=[[4540,'#7d3a30'],[4031,'#a65a3a'],[2500,'#c9924a'],[539,'#6FA287'],[252,'#4f9bb0'],[66,'#F2DC8C']];let qui=0,meta=0;
 const S=scena($('tempo'),(g,w,h,t,dt)=>{qui+=(meta-qui)*(fermo||!dt?(fermo?1:0):1-Math.exp(-dt*4));g.fillStyle='#16303B';g.fillRect(0,0,w,h);const R=Math.min(w,h)*.455,b=Math.log(13)/(GIRI*TAU),cx=w*.5,cy=h*.515;
  const P=(f,l)=>{const a=f*GIRI*TAU,r=R*Math.exp(b*(a-GIRI*TAU))*l,z=a-GIRI*TAU-.5;return[cx+Math.cos(z)*r,cy+Math.sin(z)*r]},in_=Math.exp(-b*TAU)*1.0;
  const n=460;for(let i=0;i<n;i++){const f=i/n,f2=(i+1.4)/n,ma=4540*(1-f);let c=EO[0][1];for(const e of EO)if(ma<=e[0])c=e[1];g.globalAlpha=f<=qui+.002?1:.2;g.fillStyle=c;g.beginPath();g.moveTo(...P(f,1));g.lineTo(...P(f2,1));g.lineTo(...P(f2,in_));g.lineTo(...P(f,in_));g.fill()}
  g.globalAlpha=1;g.strokeStyle='rgba(22,48,59,.5)';for(let i=1;i<84;i++){const f=i/84,A=P(f,1),B=P(f-.006,in_),M=P(f+.004,(1+in_)/2);g.lineWidth=.6+f*2.2;g.beginPath();g.moveTo(...A);g.quadraticCurveTo(...M,...B);g.stroke()}
  g.strokeStyle='#F4F0E6';g.lineWidth=2;g.beginPath();for(let i=0;i<=500;i++)g.lineTo(...P(i/500,1));g.stroke();
  E.forEach(e=>{const[x,y]=P(1-e[0]/4540,1);g.fillStyle='#F4F0E6';g.beginPath();g.arc(x,y,3.5,0,TAU);g.fill()});
  const[x,y]=P(qui,1),pu=fermo?0:Math.sin(t*4)*2;g.fillStyle='#B93A28';g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(x,y,10+pu,0,TAU);g.fill();g.stroke()});
 S.viva=()=>!fermo;const metti=i=>{meta=1-E[i][0]/4540;$('tData').textContent=E[i][1];$('tCosa').textContent=E[i][2];$('tScorri').setAttribute('aria-valuetext',E[i][1]);if(fermo)S.ridisegna()};$('tScorri').oninput=e=>metti(+e.target.value);metti(0)});

/* ---------- grotta ---------- */
pigro('grotta',()=>{let f=.25;const r=caso(5),ST=Array.from({length:17},(_,i)=>({x:(i+.5+(r()-.5)*.7)/17,v:.3+r()*.7,l:.5+r()*.8,t:r()*3}));ST[8]={x:.52,v:1.12,l:1.5,t:0};
 const S=scena($('grotta'),(g,w,h,t)=>{const s=g.createRadialGradient(w*.52,h*.55,10,w*.52,h*.55,w*.75);s.addColorStop(0,'#97866F');s.addColorStop(.5,'#665A4E');s.addColorStop(1,'#3D3732');g.fillStyle=s;g.fillRect(0,0,w,h);
  const so=x=>h*(.17+.05*Math.sin(x*7)+.025*Math.sin(x*19)),pa=x=>h*(.83+.035*Math.sin(x*6+2)+.015*Math.sin(x*21));
  g.fillStyle='rgba(50,33,26,.55)';for(let i=0;i<26;i++){const x=(i*.618%1)*w,l=h*(.08+.1*(i*.37%1)),q=i%2;g.beginPath();const y=q?0:h;g.moveTo(x-16,y);g.lineTo(x,q?h*.2+l:h*.8-l);g.lineTo(x+16,y);g.fill()}
  for(const a of ST){const x=a.x*w,y0=so(a.x),y1=pa(a.x),sp=y1-y0,L=Math.min(sp*.62,sp*.62*a.v*f),M=Math.min(sp*.4,sp*.38*a.v*f),la=(4+13*a.l*Math.sqrt(f))*w/480;
   const gr=g.createLinearGradient(x-la,0,x+la,0);gr.addColorStop(0,'#8d6a49');gr.addColorStop(.4,'#F2DDB4');gr.addColorStop(1,'#7a5638');g.fillStyle=gr;const un=L+M>=sp-2;
   g.beginPath();g.moveTo(x-la,y0-8);g.quadraticCurveTo(x-la*.3,y0+L*.5,x-(un?la*.45:1.2),y0+L);g.lineTo(x+(un?la*.45:1.2),y0+L);g.quadraticCurveTo(x+la*.3,y0+L*.5,x+la,y0-8);g.fill();
   g.beginPath();g.moveTo(x-la*1.25,y1+8);g.quadraticCurveTo(x-la*.5,y1-M*.6,x-la*(un?.45:.34),y1-M);g.quadraticCurveTo(x,y1-M-4,x+la*(un?.45:.34),y1-M);g.quadraticCurveTo(x+la*.5,y1-M*.6,x+la*1.25,y1+8);g.fill();
   if(!un&&!fermo){const T=(t*.55+a.t)%3;if(T<1){g.fillStyle='#CFEAF2';const y=y0+L+(sp-L-M)*T*T;g.beginPath();g.ellipse(x,y,2,3.6,0,0,TAU);g.fill()}else if(T<1.3){g.strokeStyle=`rgba(207,234,242,${(1.3-T)*3})`;g.lineWidth=1.5;g.beginPath();g.ellipse(x,y1-M,(T-1)*50,(T-1)*16,0,0,TAU);g.stroke()}}}
  g.fillStyle='#241a17';g.beginPath();g.moveTo(0,0);for(let x=0;x<=1.04;x+=.01)g.lineTo(x*w,so(x));g.lineTo(w,0);g.fill();g.beginPath();g.moveTo(0,h);for(let x=0;x<=1.04;x+=.01)g.lineTo(x*w,pa(x));g.lineTo(w,h);g.fill();
  const oy=pa(.13);g.fillStyle='#F4F0E6';g.beginPath();g.arc(w*.13,oy-h*.062,h*.0115,0,TAU);g.fill();g.fillRect(w*.13-h*.01,oy-h*.05,h*.02,h*.03);g.fillRect(w*.13-h*.009,oy-h*.022,h*.007,h*.024);g.fillRect(w*.13+h*.002,oy-h*.022,h*.007,h*.024)});
 S.viva=()=>!fermo;const metti=v=>{f=v/100;$('gAnni').textContent=`Dopo ${(v*1000).toLocaleString('it-IT')} anni`;S.ridisegna()};$('gScorri').oninput=e=>metti(+e.target.value);metti(25)});

/* ---------- cristalli: ogni forma e' un insieme di piani ---------- */
pigro('cristallo',c=>{const q=Math.SQRT1_2,t=1/Math.sqrt(3),giro=(n,h,z,f=0)=>Array.from({length:n},(_,i)=>[h*Math.cos(f+i*TAU/n),h*Math.sin(f+i*TAU/n),z]),pm=[-1,1];
 const assi=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],F=[
  {p:assi.map(n=>[n,.72]),c:[240,196,190],t:'Il sale da cucina. Sodio e cloro si alternano ad angolo retto, e il cristallo viene a cubi: guarda un granello con la lente.'},
  {p:[...giro(6,1,0).map(n=>[n,.46]),...giro(6,.786,.618).map(n=>[n,.92]),...giro(6,.786,-.618).map(n=>[n,.92])],c:[205,226,236],t:'Un prisma a sei facce con la punta. È tra i minerali più comuni della crosta: quasi tutta la sabbia chiara è quarzo.'},
  {p:[].concat(...pm.map(a=>[].concat(...pm.map(b=>[[a*q,b*q,0],[a*q,0,b*q],[0,a*q,b*q]])))).map(n=>[n,.82]),c:[176,44,52],t:'Dodici facce a rombo. Nasce nelle rocce schiacciate e scaldate in profondità: racconta ai geologi quanto erano calde.'},
  {p:[].concat(...pm.map(a=>[].concat(...pm.map(b=>pm.map(d=>[a*t,b*t,d*t]))))).map(n=>[n,.66]),c:[196,240,240],t:'Due piramidi unite per la base. È carbonio puro, come la grafite della matita: cambia solo il modo in cui sono legati gli atomi.'},
  {p:[...giro(3,.702,.712),...giro(3,.702,.712).map(n=>n.map(x=>-x))].map(n=>[n,.66]),c:[244,222,160],t:'Un cubo che sembra spinto di lato. È il minerale del calcare e, se è limpida, fa vedere doppio quello che c’è dietro.'}];
 let k=0,cr=0,a=.5,b=-1.15,giu=null;
 const S=scena(c,(g,w,h,T,dt)=>{cr=fermo?1:Math.min(1,cr+dt*.75);if(!giu&&!fermo)a+=dt*.45;
  const s=g.createRadialGradient(w/2,h*.45,10,w/2,h/2,w*.75);s.addColorStop(0,'#FFFDF8');s.addColorStop(1,'#E9E1CF');g.fillStyle=s;g.fillRect(0,0,w,h);
  const R=Math.min(w,h)*(k===1?.335:.4)*(1-Math.pow(1-cr,3)),P=F[k].p,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),ruota=v=>{const x=v[0]*ca-v[1]*sa,y=v[0]*sa+v[1]*ca;return[x,y*cb-v[2]*sb,y*sb+v[2]*cb]};
  const o=g.createRadialGradient(w/2,h*.9,2,w/2,h*.9,R*1.1);o.addColorStop(0,'rgba(60,50,35,.3)');o.addColorStop(1,'rgba(60,50,35,0)');g.save();g.translate(0,h*.9*.82);g.scale(1,.18);g.fillStyle=o;g.fillRect(0,h*.9-R*1.2,w,R*2.4);g.restore();disegnaCristallo(g,P,w/2,h*.48,R,a,b,{c:F[k].c,vetro:k===2?.45:.9,righe:k===1?'o':0})});
 S.viva=()=>!fermo;c.style.touchAction='pan-y';
 c.onpointerdown=e=>{giu=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(!giu)return;a-=(e.clientX-giu[0])*.01;b+=(e.clientY-giu[1])*.01;giu=[e.clientX,e.clientY];S.ridisegna()};c.onpointerup=c.onpointercancel=()=>giu=null;
 const metti=i=>{k=i;cr=0;$('crTesto').textContent=F[i].t;S.ridisegna()};scelta1(['cr0','cr1','cr2','cr3','cr4'],metti);metti(1)});

/* ---------- placche ---------- */
pigro('placche',c=>{const r=caso(9),bolle=Array.from({length:60},()=>({f:r(),c:r()<.5?0:1,k:.45+r()*.5})),mag=Array.from({length:9},()=>({f:r(),x:r()}));let anni=0;
 const dash=[14,9,5,12,20,6,9,16,7,11];
 const S=scena(c,(g,w,h,t,dt)=>{anni+=dt;const m=h*.3,ri=w*.27,tr=w*.63,s=g.createLinearGradient(0,m,0,h);s.addColorStop(0,'#E3B595');s.addColorStop(.45,'#D39B7C');s.addColorStop(1,'#B5745A');g.fillStyle='#CFE3E8';g.fillRect(0,0,w,h);g.fillStyle=s;g.fillRect(0,m,w,h);g.fillStyle=RETINI(g,'mant');g.fillRect(0,m,w,h);
  for(const b of bolle){const z=(b.f+t*.035)%1*TAU,cx=b.c?w*.45:w*.06,d=b.c?1:-1,x=cx+Math.cos(z)*w*.2*b.k*d,y=h*.72+Math.sin(z)*h*.21*b.k;g.fillStyle='rgba(255,205,130,.35)';g.beginPath();g.arc(x,y,3,0,TAU);g.fill()}
  const pen=g.createRadialGradient(ri,m+20,4,ri,m+70,w*.17);pen.addColorStop(0,'#FFE38A');pen.addColorStop(1,'rgba(255,170,80,0)');g.fillStyle=pen;g.fillRect(0,m,w*.6,h*.5);
  g.fillStyle='#4f9bb0';g.fillRect(0,m-h*.055,tr+w*.05,h*.075);
  const via=(d)=>{g.beginPath();g.moveTo(ri,m+h*.012);if(d<0)g.lineTo(-20,m+h*.045);else{g.lineTo(tr-w*.05,m+h*.045);g.quadraticCurveTo(tr+w*.04,m+h*.05,tr+w*.1,m+h*.17);g.lineTo(tr+w*.25,m+h*.5)}};
  g.lineJoin='round';const vel=-(anni*16);
  for(const d of[-1,1]){via(d);g.strokeStyle=CHINA;g.lineWidth=h*.075+2.6;g.stroke();g.strokeStyle='#8E988A';g.lineWidth=h*.075;g.stroke();g.strokeStyle=RETINI(g,'bas');g.stroke();g.save();g.translate(0,-h*.027);via(d);g.strokeStyle='#dfe3d4';g.lineWidth=h*.02;g.stroke();via(d);g.setLineDash(dash);g.lineDashOffset=vel;g.strokeStyle='#16303B';g.stroke();g.setLineDash([]);g.restore()}
  // continente
  g.fillStyle='#B99B6B';g.beginPath();g.moveTo(tr+w*.02,m+h*.02);const cr=x=>m-h*(.03+.13*Math.exp(-Math.pow((x-w*.82)/(w*.085),2))+.012*Math.sin(x*.09)+.01*Math.sin(x*.21));for(let x=tr+w*.02;x<=w+4;x+=4)g.lineTo(x,cr(x));g.lineTo(w+4,m+h*.16);g.lineTo(tr+w*.14,m+h*.16);g.quadraticCurveTo(tr+w*.07,m+h*.05,tr+w*.02,m+h*.02);g.fill();
  g.strokeStyle='rgba(90,60,35,.35)';g.lineWidth=2;for(let i=1;i<4;i++){g.beginPath();for(let x=tr+w*(.05+.025*i);x<=w;x+=6)g.lineTo(x,m+h*(.035*i)+Math.sin(x*.05+i)*3);g.stroke()}
  const vx=w*.82,vy=cr(vx);for(const q of mag){const f=(q.f+t*.07)%1,y0=m+h*.36,y=y0+(vy-y0)*f;g.fillStyle=`rgba(255,${120+80*f|0},60,.95)`;g.beginPath();g.ellipse(vx+(q.x-.5)*w*.07*(1-f),y,4+3*(1-f),7,0,0,TAU);g.fill()}
  g.fillStyle='#FF7B32';g.beginPath();g.moveTo(vx-7,vy+1);g.lineTo(vx+7,vy+1);g.lineTo(vx+2,vy+h*.16);g.lineTo(vx-2,vy+h*.16);g.fill();
  for(let i=0;i<7;i++){const f=(i/7+t*.12)%1;g.fillStyle=`rgba(90,80,80,${.35*(1-f)})`;g.beginPath();g.arc(vx+f*w*.1,vy-6-f*h*.11,5+f*15,0,TAU);g.fill()}
  g.fillStyle='#16303B';g.font='500 16px Poppins,sans-serif';g.textAlign='left';g.fillText(`${Math.floor(anni).toLocaleString('it-IT')} ${anni>=1&&anni<2?'milione':'milioni'} di anni`,14,28);g.font='500 15px Poppins,sans-serif';g.fillText(`${Math.floor(anni)*50} km di fondale nuovo`,14,50)});
 S.viva=()=>!fermo});

/* ---------- pieghe ---------- */
pigro('pieghe',c=>{let s=.35,mano=false;const L=['#E2C98D','#B9574A','#9FB3B8','#C98F52','#6FA287','#DCCBA4','#7F7368'];
 const S=scena(c,(g,w,h,t)=>{if(!mano&&!fermo){s=.5-.5*Math.cos(t*.45);$('pScorri').value=s*100}
  g.fillStyle='#CFE0E4';g.fillRect(0,0,w,h);const W=w*.86*(1-.45*s),x0=(w-W)/2,A=h*.125*Math.pow(s,.8),sp=h*.062*(1+.5*s),N=150;
  const P=(u,i)=>{const e=Math.sin(Math.PI*lim(u,0,1)),f=u*TAU*2.5,y=Math.sin(f)+.25*Math.sin(f*2+.8);const d=A*y*(.45+.55*e)*(1-i*.035);return[x0+u*W+Math.max(0,s-.45)*d*1.5,h*.66-(7-i)*sp*.5+i*sp*.72-h*.05*s-d]};
  for(let i=0;i<7;i++){g.beginPath();for(let j=0;j<=N;j++)g.lineTo(...P(j/N,i));for(let j=N;j>=0;j--)g.lineTo(...P(j/N,i+1));g.closePath();g.fillStyle=L[i];g.fill();g.strokeStyle='#16303B';g.lineWidth=1.4;g.stroke()}
  for(const d of[-1,1]){const x=d<0?x0:x0+W;g.fillStyle='#B9C0BC';g.fillRect(d<0?0:x+3,h*.3,d<0?x-3:w-x,h*.62);g.fillStyle='#F4F0E6';const q=d<0?x/2:(x+w)/2,y=h*.61,k=Math.min(18,(d<0?x:w-x)*.28);g.beginPath();g.moveTo(q-d*k,y);g.lineTo(q+d*k,y-k);g.lineTo(q+d*k,y+k);g.fill()}
  g.fillStyle='#8E9896';g.fillRect(0,h*.92,w,h*.08);g.fillStyle=CHINA;g.font='500 18px Poppins,sans-serif';g.textAlign='center';g.fillText(`Accorciamento ${Math.round(45*s)}%`,w/2,h*.1)});
 S.viva=()=>!fermo&&!mano;$('pScorri').oninput=e=>{mano=true;s=e.target.value/100;S.ridisegna()}});

/* ---------- le onde dentro la Terra: raggi veri, legge di Snell in una sfera ---------- */
pigro('interno',c=>{const RT=6371,CMB=3480,ICB=1221,DT=8,NT=190;
 const vP=r=>r>CMB?13.7-(r-CMB)/(RT-CMB)*5.7:r>ICB?10.3-(r-ICB)/(CMB-ICB)*2.2:11.1,vS=r=>7.3-(r-CMB)/(RT-CMB)*2.8;
 const raggio=(ang,v,S)=>{let r=RT-1,th=0,giu=true;const seg=Math.sign(ang),p=r*Math.sin(Math.abs(ang))/v(r),o=[[r,0]];let fine=1e9;
  for(let i=1;i<=NT;i++){for(let k=0;k<4;k++){const d=DT/4,V=v(r);let s=p*V/r;if(s>=1){giu=!giu&&false;s=1}const nr=r+(giu?-1:1)*V*Math.sqrt(Math.max(0,1-s*s))*d;th+=V*Math.min(1,s)/r*d;
    if(S&&nr<=CMB){return{o,fine:i,esce:false,seg}}
    if(giu&&p*v(Math.max(nr,1))/Math.max(nr,1)>=1){giu=false}else r=nr;
    if(giu&&r<12){giu=false;th+=Math.PI}
    if(r>=RT){o.push([RT,th]);return{o,fine:i,esce:true,seg,th}}}
   o.push([r,th])}return{o,fine,esce:false,seg}};
 const ang=Array.from({length:150},(_,i)=>-1.5+3*(i+.5)/150),RP=ang.map(a=>raggio(a,vP,false)),RS=ang.map(a=>raggio(a,vS,true));
 let T0=-99,ep=-Math.PI/2-.5;
 const S=scena(c,(g,w,h,t)=>{g.fillStyle='#0d1a20';g.fillRect(0,0,w,h);const R=Math.min(w,h)*.43,cx=w/2,cy=h/2,k=R/RT,cerchio=(r,c)=>{g.fillStyle=c;g.beginPath();g.arc(cx,cy,r*k,0,TAU);g.fill()};
  const m=g.createRadialGradient(cx,cy,CMB*k,cx,cy,R);m.addColorStop(0,'#B5472D');m.addColorStop(1,'#7d3a30');cerchio(RT,m);const n=g.createRadialGradient(cx,cy,ICB*k,cx,cy,CMB*k);n.addColorStop(0,'#FFC857');n.addColorStop(1,'#E8862E');cerchio(CMB,n);cerchio(ICB,'#FFF1C4');
  g.strokeStyle='#6FA287';g.lineWidth=4;g.beginPath();g.arc(cx,cy,R+1,0,TAU);g.stroke();
  const e=(t-T0)*20,i=Math.min(NT,e*6/DT*1.0),pos=(q,j)=>{const a=ep+q.seg*q.o[j][1],r=q.o[j][0]*k;return[cx+Math.cos(a)*r,cy+Math.sin(a)*r]};
  if(T0>-90)for(const[Q,col]of[[RP,'#8FF0DC'],[RS,'#FF6B57']]){g.strokeStyle=col;g.fillStyle=col;for(const q of Q){const f=Math.min(i|0,q.o.length-1);g.globalAlpha=.24;g.lineWidth=1;g.beginPath();for(let j=0;j<=f;j+=2)g.lineTo(...pos(q,j));g.stroke();g.globalAlpha=1;if(i<q.o.length){const[x,y]=pos(q,f);g.beginPath();g.arc(x,y,2.6,0,TAU);g.fill()}else if(q.esce){const a=ep+q.seg*q.th,z=Q===RP?0:7;g.beginPath();g.arc(cx+Math.cos(a)*(R+9+z),cy+Math.sin(a)*(R+9+z),2.4,0,TAU);g.fill()}}}
  g.fillStyle='#fff';g.beginPath();const ex=cx+Math.cos(ep)*R,ey=cy+Math.sin(ep)*R;for(let j=0;j<10;j++){const r=j%2?5:12,z=j*TAU/10-TAU/4;g.lineTo(ex+Math.cos(z)*r,ey+Math.sin(z)*r)}g.fill();
  g.fillStyle='#F4F0E6';g.font='500 15px Poppins,sans-serif';g.textAlign='left';if(T0>-90)g.fillText(`${Math.min(NT*DT,e*6)/60|0} minuti`,14,h-16)});
 S.viva=()=>T0>-90&&(S.t-T0)*120<NT*DT+60;
 const via=()=>{T0=S.t;S.attiva()};$('ondeBtn').onclick=via;c.onclick=e=>{const r=c.getBoundingClientRect();ep=Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2);via()};
 const o=new IntersectionObserver(e=>{if(e[0].isIntersecting&&!fermo){o.disconnect();setTimeout(via,500)}},{threshold:.5});o.observe(c)});

/* ---------- erosione: gocce che scavano, trasportano e depositano ---------- */
pigro('erosione',c=>{const N=100;let H,F,gocce=0,meta=0,r=caso(3);
 const nuova=()=>{H=new Float32Array(N*N);F=new Float32Array(N*N);gocce=0;const a=Array.from({length:6},()=>[r()*9,r()*9]);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X=x/N-.5,Y=y/N-.5;let n=0,am=1,f=3;for(let o=0;o<5;o++){n+=am*Math.sin(X*f*2.1+a[o][0]+1.7*Math.sin(Y*f+a[o][1]))*Math.cos(Y*f*1.9+a[o][1]);am*=.5;f*=2}
   H[y*N+x]=Math.max(0,30*Math.exp(-(X*X*7+Y*Y*9))+n*3.2*Math.exp(-(X*X+Y*Y)*3)+r()*.25)}};
 const alt=(x,y)=>{const i=x|0,j=y|0,u=x-i,v=y-j,k=j*N+i,a=H[k],b=H[k+1],c=H[k+N],d=H[k+N+1];return[a*(1-u)*(1-v)+b*u*(1-v)+c*(1-u)*v+d*u*v,(b-a)*(1-v)+(d-c)*v,(c-a)*(1-u)+(d-b)*u]};
 const agg=(x,y,q)=>{const i=x|0,j=y|0,u=x-i,v=y-j,k=j*N+i;H[k]+=q*(1-u)*(1-v);H[k+1]+=q*u*(1-v);H[k+N]+=q*(1-u)*v;H[k+N+1]+=q*u*v};
 const goccia=()=>{let x=1+r()*(N-3),y=1+r()*(N-3),dx=0,dy=0,v=1,w=1,s=0;for(let i=0;i<56;i++){const[h,gx,gy]=alt(x,y);dx=dx*.08-gx*.92;dy=dy*.08-gy*.92;const l=Math.hypot(dx,dy);if(l<1e-5)break;dx/=l;dy/=l;const X=x+dx,Y=y+dy;F[(y|0)*N+(x|0)]+=w;
   if(X<1||Y<1||X>=N-2||Y>=N-2)break;const d=alt(X,Y)[0]-h,cap=Math.max(-d,.01)*v*w*3.2;if(s>cap||d>0){const q=d>0?Math.min(d,s):(s-cap)*.3;s-=q;agg(x,y,q)}else{const q=Math.min((cap-s)*.28,-d);s+=q;agg(x,y,-q)}v=Math.sqrt(Math.max(0,v*v-d*1.2));v=Math.min(v,4);w*=.985;x=X;y=Y}};
 const frana=()=>{for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++){const k=y*N+x;let b=0,z=0;for(const q of[1,-1,N,-N]){const d=H[k]-H[k+q];if(d>b){b=d;z=q}}if(b>1){const m=(b-1)*.45;H[k]-=m;H[k+z]+=m}const a=(H[k-1]+H[k+1]+H[k-N]+H[k+N])/4;if(H[k]<a-.5)H[k]+=(a-.5-H[k])*.5;else if(H[k]>a+.35)H[k]-=(H[k]-a-.35)*.6}};
 const S=scena(c,(g,w,h,t,dt)=>{if(gocce<meta&&dt){for(let i=0;i<170;i++)goccia();gocce+=170;for(let i=0;i<N*N;i++)F[i]*=.965;for(let n=0;n<2;n++)frana()}
  const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,gocce<meta?'#C3CCCB':'#D9E3E1');s.addColorStop(1,'#F8F4EA');g.fillStyle=s;g.fillRect(0,0,w,h);
  const A=w/(2*N)*.97,B=A*.52,Z=h/92,X=(x,y)=>w/2+(x-y)*A,Y=(x,y,z)=>h*.34+(x+y)*B-z*Z;
  for(let y=0;y<N-1;y++)for(let x=0;x<N-1;x++){const k=y*N+x,a=H[k],b=H[k+1],d=H[k+N],e=H[k+N+1],gx=b-a,gy=d-a,l=lim(.78+.3*(-gx*.9+gy*.25),.35,1.3),pe=Math.hypot(gx,gy);
   let col=a>24?[240,240,236]:pe>1.15?[166,146,122]:a>15?[183,170,136]:a<2.2?[222,209,168]:[150,163,118];const ac=lim((F[k]-9)/26);if(ac>0)col=mescola(col,[58,128,160],ac);
   g.fillStyle=rgb(col,l);g.beginPath();g.moveTo(X(x,y),Y(x,y,a));g.lineTo(X(x+1,y)+.6,Y(x+1,y,b));g.lineTo(X(x+1,y+1),Y(x+1,y+1,e)+.7);g.lineTo(X(x,y+1)-.6,Y(x,y+1,d));g.fill()}
  for(const d of[0,1]){g.fillStyle=d?'#B59C7D':'#CDB693';g.beginPath();for(let i=0;i<N;i++){const[x,y]=d?[N-1,i]:[i,N-1];g.lineTo(X(x,y),Y(x,y,H[y*N+x]))}const[x,y]=d?[N-1,0]:[0,N-1];if(d){g.lineTo(X(N-1,N-1),Y(N-1,N-1,-9));g.lineTo(X(x,y),Y(x,y,-9))}else{g.lineTo(X(N-1,N-1),Y(N-1,N-1,-9));g.lineTo(X(x,y),Y(x,y,-9))}g.fill()}
  if(gocce<meta){g.strokeStyle='rgba(230,243,248,.55)';g.lineWidth=1;g.beginPath();for(let i=0;i<70;i++){const x=(i*.618%1)*w,y=(i*.37+t*1.5)%1*h;g.moveTo(x,y);g.lineTo(x-3,y+15)}g.stroke()}
  g.fillStyle='#16303B';g.font='500 16px Poppins,sans-serif';g.textAlign='left';g.fillText(`${gocce.toLocaleString('it-IT')} gocce`,14,28)});
 S.viva=()=>gocce<meta;nuova();$('piove').onclick=()=>{meta=gocce+34000;S.attiva()};$('monte').onclick=()=>{nuova();meta=0;S.ridisegna()}});

/* ---------- sedimenti ---------- */
pigro('sedimenti',c=>{const TIPI3=[{n:150,r:4.2,v:.72,c:['#8a7a66','#a08d74','#6f6253']},{n:800,r:2.1,v:.38,c:['#D9B765','#E6CB86','#C9A24E']},{n:1100,r:1.35,v:.2,c:['#6b7f8f','#7C93B8','#5d6f80']}];
 let gr=[],letto,col,eta=0,f=null,eventi=0;const PX=3;
 const S=scena(c,(g,w,h,t,dt)=>{eta+=dt;const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,'#8cc3d0');s.addColorStop(1,'#2c6274');g.fillStyle=s;g.fillRect(0,0,w,h);const tor=lim(gr.length/1600)*.5;g.fillStyle=`rgba(150,125,85,${tor})`;g.fillRect(0,0,w,h);
  const resta=[];for(const a of gr){const k=lim(1-eta/2.2);a.x+=(Math.sin(a.y*.02+eta*4+a.q)*90*k+Math.sin(eta*2+a.q*3)*6)*dt+a.sp*k*dt;a.y+=(a.v*h*(1-k*.8)+Math.cos(a.x*.03+eta*3+a.q)*70*k)*dt;if(a.x<2)a.x=2;if(a.x>w-2)a.x=w-2;if(a.y<4)a.y=4;
   const i=Math.min(col.length-1,a.x/PX|0);if(a.y>=h-col[i]-a.r){let j=i;for(let p=0;p<12;p++){let m=j;for(let z=-7;z<=7;z++)if(col[j+z]<col[m])m=j+z;if(col[j]-col[m]<1.5)break;j=m}const x=(j+Math.random())*PX,y=h-col[j]-a.r*.6;f.fillStyle=a.c;f.beginPath();f.arc(x,y,a.r,0,TAU);f.fill();const l=Math.ceil(a.r/PX),q=a.r*a.r*3.7/(PX*(2*l+1));for(let n=0;n<=2*l;n++){let m=j;for(let z=-5;z<=5;z++)if(col[j+z]<col[m])m=j+z;col[m]+=q;f.fillRect(m*PX,h-col[m],PX+.5,q+1)}}else{resta.push(a);g.fillStyle=a.c;g.beginPath();g.arc(a.x,a.y,a.r,0,TAU);g.fill()}}gr=resta;
  g.drawImage(letto,0,0,w,h)});
 S.nuova=(g,w,h)=>{letto=document.createElement('canvas');const d=Math.min(2,devicePixelRatio||1);letto.width=w*d;letto.height=h*d;f=letto.getContext('2d');f.setTransform(d,0,0,d,0,0);col=new Float32Array(Math.ceil(w/PX)).fill(h*.05);f.fillStyle='#4a4038';f.fillRect(0,h*.95,w,h);gr=[];if(!fermo)versa()};
 const versa=()=>{if(gr.length>700)return;const w=S.w,h=S.h,alt=Math.max(...col);if(alt>h*.55){const g=h*.22,d=letto.width/w,co=document.createElement('canvas');co.width=letto.width;co.height=letto.height;co.getContext('2d').drawImage(letto,0,0);f.clearRect(0,0,w,h);f.drawImage(co,0,g,w,h);for(let i=0;i<col.length;i++)col[i]-=g}
  const sc=w/500;for(const T of TIPI3)for(let i=0;i<T.n*sc;i++)gr.push({x:Math.random()*w,y:Math.random()*h*.45,r:T.r*(.8+Math.random()*.4),v:T.v*(.85+Math.random()*.3),c:T.c[Math.random()*3|0],q:Math.random()*6,sp:(Math.random()-.5)*160});eta=0;eventi++;S.attiva()};
 S.viva=()=>gr.length>0;$('frana').onclick=versa});

/* ---------- crateri ---------- */
pigro('crateri',c=>{const N=380,H=new Float32Array(N*N),AL=new Float32Array(N*N).fill(1),r=caso(21),o=document.createElement('canvas');o.width=o.height=N;const og=o.getContext('2d'),im=og.createImageData(N,N);let met=[],sch=[],conta=0;
 const scava=(cx,cy,R,nuovo)=>{const M=R*3.4,ra=Array.from({length:11},()=>[r()*TAU,.05+r()*.09]);for(let y=Math.max(0,cy-M|0);y<Math.min(N,cy+M);y++)for(let x=Math.max(0,cx-M|0);x<Math.min(N,cx+M);x++){const X=x-cx,Y=y-cy,d=Math.hypot(X,Y)/R;if(d>3.4)continue;const k=y*N+x;
   if(d<1){H[k]=H[k]*(.15+.85*d**6)+R*(-.34+.52*d*d*d*d);if(R>25)H[k]+=R*.24*Math.exp(-d*d*26)}else H[k]+=R*.19*Math.exp(-(d-1)*3.6);
   if(nuovo){const a=Math.atan2(Y,X);let q=d<1.15?.25:0;for(const[z,l]of ra){const e=Math.abs(Math.atan2(Math.sin(a-z),Math.cos(a-z)));if(e<l)q=Math.max(q,(1-e/l)*.45*(1-d/3.4))}AL[k]=Math.min(1.5,AL[k]+q)}}};
 const luce=()=>{for(let y=0;y<N;y++)for(let x=0;x<N;x++){const k=y*N+x,gx=H[y*N+Math.min(N-1,x+1)]-H[y*N+Math.max(0,x-1)],gy=H[Math.min(N-1,y+1)*N+x]-H[Math.max(0,y-1)*N+x],l=lim(.56+gx*.36+gy*.2,.05,1.25)*AL[k]*(.96+.08*((x*7919+y*104729)%97)/97);im.data[k*4]=178*l;im.data[k*4+1]=172*l;im.data[k*4+2]=162*l;im.data[k*4+3]=255}og.putImageData(im,0,0)};
 for(let i=0;i<130;i++)scava(r()*N,r()*N,2.2+Math.pow(r(),5)*38,false);luce();
 const S=scena(c,(g,w,h,t,dt)=>{const L=Math.max(w,h),x0=(w-L)/2,y0=(h-L)/2;let sx=0,sy=0;for(const m of met)if(m.e>1&&m.e<1.5){sx=(Math.random()-.5)*8;sy=(Math.random()-.5)*8}g.fillStyle='#111';g.fillRect(0,0,w,h);g.drawImage(o,x0+sx-5,y0+sy-5,L+10,L+10);
  met=met.filter(m=>m.e<2.2);for(const m of met){const p=m.e;m.e+=dt*1.9;const q=m.e;if(q<1){const X=m.x+(1-q)*w*.7,Y=m.y-(1-q)*h*.9,G=g.createLinearGradient(X,Y,X+w*.18,Y-h*.23);G.addColorStop(0,'rgba(255,236,170,.95)');G.addColorStop(1,'rgba(255,120,50,0)');g.strokeStyle=G;g.lineWidth=m.R*.5;g.lineCap='round';g.beginPath();g.moveTo(X,Y);g.lineTo(X+w*.18,Y-h*.23);g.stroke();g.fillStyle='#FFF6D8';g.beginPath();g.arc(X,Y,m.R*.3,0,TAU);g.fill()}
   else{if(p<1){scava((m.x-x0)/L*N,(m.y-y0)/L*N,m.R/L*N,true);luce();conta++;$('cConta').textContent=conta===1?'1 impatto':conta+' impatti';for(let i=0;i<90;i++){const a=Math.random()*TAU,v=m.R*(1+Math.random()*4);sch.push({x:m.x,y:m.y,a:Math.cos(a)*v,b:Math.sin(a)*v,e:0,s:1+Math.random()*2.6})}}
    const f=q-1;g.fillStyle=`rgba(255,240,205,${lim(1-f*1.8)})`;g.beginPath();g.arc(m.x,m.y,m.R*(.7+f*2.4),0,TAU);g.fill();g.strokeStyle=`rgba(255,220,170,${lim(.8-f*.8)})`;g.lineWidth=3;g.beginPath();g.arc(m.x,m.y,m.R*(1+f*4),0,TAU);g.stroke()}}
  sch=sch.filter(a=>(a.e+=dt)<1);g.fillStyle='#E9E2D2';for(const a of sch){const f=a.e;g.globalAlpha=1-f;g.beginPath();g.arc(a.x+a.a*f,a.y+a.b*f-Math.sin(f*Math.PI)*16,a.s,0,TAU);g.fill()}g.globalAlpha=1});
 S.viva=()=>met.length>0||sch.length>0;const lancia=(x,y)=>{met.push({x,y,R:Math.min(S.w,S.h)*(.035+Math.pow(Math.random(),1.7)*.13),e:0});S.attiva()};
 c.onclick=e=>{const r=c.getBoundingClientRect();lancia(e.clientX-r.left,e.clientY-r.top)};$('asteroide').onclick=()=>lancia(S.w*(.15+Math.random()*.7),S.h*(.2+Math.random()*.65))});

/* ---------- mineralogia: la scala di Mohs ---------- */
pigro('durezza',c=>{const M=[['Talco','talco',[172,193,170],'Si riga con l’unghia e al tatto è quasi untuoso. È la polvere del borotalco.',0,'o'],['Gesso','gesso',[226,217,196],'Si riga con l’unghia. Ci si fanno gli stucchi e i pannelli dei muri.',.8,'v'],['Calcite','calcite',[222,190,112],'L’unghia non basta più. È il minerale del calcare e del marmo.',.8,0],['Fluorite','fluorite',[132,104,178],'Viola, verde, azzurra. Da qui viene il fluoro dei dentifrici.',.8,0],['Apatite','apatite',[96,160,152],'È parente stretta del minerale di cui sono fatti i tuoi denti.',.6,'v'],['Ortoclasio','ortoclasio',[214,164,140],'Un feldspato: dà il rosa a tanti graniti. Riga il vetro.',0,'v'],['Quarzo','quarzo',[186,206,212],'Riga il vetro e resiste all’acciaio. Per questo la sabbia dura così a lungo.',1,'o'],['Topazio','topazio',[222,160,74],'Una gemma: è più duro di quasi tutte le pietre che raccogli.',.9,'v'],['Corindone','corindone',[178,50,70],'Se è rosso si chiama rubino, se è blu zaffiro.',.7,'o'],['Diamante','diamante',[190,222,226],'In natura non c’è niente di più duro: lo riga solo un altro diamante.',1,0]],U=[['unghia',2.5],['rame',3.5],['vetro',5.5],['lima',6.5]];let k=6,v=6;
 const S=scena(c,(g,w,h,t,dt)=>{v+=(k-v)*(dt?1-Math.exp(-dt*9):1);const s=g.createRadialGradient(w*.5,h*.36,10,w*.5,h*.4,w*.8);s.addColorStop(0,'#FFFDF8');s.addColorStop(1,'#E9E1CF');g.fillStyle=s;g.fillRect(0,0,w,h);const m=M[k],hs=h*.27,R=Math.min(w*.34,(h-hs)*.4);
  scrivi(g,m[0],18,36,24);scrivi(g,`Durezza ${k+1}`,18,60,15,'#7A4A35');
  gruppo(g,m[1],w*.53,(h-hs)*.53,R,(fermo?0:t*.22)+.45,{c:m[2],vetro:m[4],righe:m[5]});
  const y=h-hs*.6,x0=w*.07,dx=(w*.86)/9,X=i=>x0+dx*(i-1);g.strokeStyle=CHINA;g.lineWidth=1.3;g.beginPath();g.moveTo(X(1),y);g.lineTo(X(10),y);g.stroke();
  for(let i=1;i<=10;i++){g.beginPath();g.moveTo(X(i),y-6);g.lineTo(X(i),y+6);g.stroke();scrivi(g,String(i),X(i),y+25,15,i-1===k?'#A23B2A':CHINA,'center')}
  U.forEach(([n,d],i)=>{const x=X(d),q=y-20-(i%2)*19,riga=d>k+1;g.strokeStyle=riga?'#A23B2A':'#8A9496';g.lineWidth=1.2;g.beginPath();g.moveTo(x,y);g.lineTo(x,q+4);g.stroke();scrivi(g,n,x,q,15,riga?'#A23B2A':'#5F6B6E','center')});
  g.fillStyle=rgb(m[2]);g.strokeStyle=CHINA;g.lineWidth=1.4;g.beginPath();g.arc(X(v+1),y,8.5,0,TAU);g.fill();g.stroke();const sc=U.filter(u=>u[1]>k+1).length;scrivi(g,sc?'In rosso: chi lo riga':'Nessuno di questi lo riga',w/2,h-9,15,'#5F6B6E','center')});
 S.viva=()=>!fermo;const metti=i=>{k=i;$('duTesto').innerHTML=`<b>${M[i][0]}.</b> ${M[i][3]}`;S.ridisegna()};$('duScorri').oninput=e=>metti(e.target.value-1);metti(6)});

/* ---------- geochimica: un atomo di carbonio in viaggio ---------- */
pigro('carbonio',c=>{const P=[[.82,.3],[.72,.13],[.45,.1],[.22,.2],[.17,.42],[.24,.55],[.16,.68],[.34,.77],[.56,.86],[.74,.87],[.81,.7],[.82,.48]],n=P.length,r=caso(8);
 const A=Array.from({length:80},()=>({f:r(),v:.7+r()*.6,a:(r()-.5)*.06,b:(r()-.5)*.05}));let q=A[0];q.f=.1;
 const pos=f=>{const u=f*n,i=u|0,z=u-i,[a,b,d,e]=[-1,0,1,2].map(k=>P[(i+k+n)%n]);return[0,1].map(k=>.5*(2*b[k]+(d[k]-a[k])*z+(2*a[k]-5*b[k]+4*d[k]-e[k])*z*z+(3*b[k]-a[k]-3*d[k]+e[k])*z*z*z))};
 const DOVE=[[.3,'Nell’aria','dentro l’anidride carbonica. Ci può restare qualche anno.'],[.46,'In mare','sciolto nell’acqua. Ci passa secoli, a volte millenni.'],[.62,'Nel fondale','chiuso in un guscio diventato calcare. Ci resta milioni di anni.'],[.84,'In viaggio verso il mantello','trascinato giù da una placca che sprofonda.'],[1.1,'Nel magma','sta risalendo: uscirà da un vulcano e tornerà nell’aria.']];let ult='';
 const S=scena(c,(g,w,h,t,dt)=>{cielo(g,w,h*.45,'#9cc6d6','#e6efe9');const mare=h*.38,fo=x=>h*(.6+.03*Math.sin(x/w*9))-Math.max(0,(x/w-.34))*h*.9;
  const terra=x=>Math.min(h*.6,h*(.37-.02*Math.sin(x/w*12)));
  g.fillStyle='#3d8aa3';g.fillRect(0,mare,w,h);
  const top=x=>x/w<.5?Math.max(mare-h*.012,fo(x)):mare-h*.02-h*.11*Math.exp(-(((x/w-.82)/.075)**2))-h*.01*Math.sin(x/w*25);sotto(g,'#b99b6b',top,w,h);
  sotto(g,'#e6d9b4',x=>Math.max(h*.66+x/w*h*.12,top(x)+h*.03),w,h);sotto(g,'#5f6f5c',x=>h*.71+Math.pow(x/w,2)*h*.2,w,h);sotto(g,'#b5472d',x=>h*.79+Math.pow(x/w,2)*h*.2,w,h);
  const m=g.createRadialGradient(w*.8,h*.76,4,w*.8,h*.76,w*.15);m.addColorStop(0,'#F0B36A');m.addColorStop(1,'rgba(206,110,66,0)');g.fillStyle=m;g.fillRect(w*.6,h*.6,w*.4,h*.32);
  pieno(g,'#FF7B32',[[w*.805,h*.26],[w*.835,h*.26],[w*.825,h*.74],[w*.795,h*.74]]);
  for(const a of A){a.f=(a.f+dt*.016*a.v)%1;const[x,y]=pos(a.f);punto(g,a.f<.3?'#16303B':a.f<.46?'#F4F0E6':a.f<.84?'#3a2b26':'#FFF1C4',(x+a.a)*w,(y+a.b)*h,3.4)}
  const[x,y]=pos(q.f),X=(x+q.a)*w,Y=(y+q.b)*h;punto(g,'#fff',X,Y,11+(fermo?0:Math.sin(t*4)*2));punto(g,'#B93A28',X,Y,8);scrivi(g,'C',X,Y+4,11,'#fff','center');
  const d=DOVE.find(e=>q.f<e[0]);if(d[1]!==ult){ult=d[1];$('caTesto').innerHTML=`<b>${d[1]}:</b> ${d[2]}`}
  scrivi(g,'Aria',14,h*.06+10);scrivi(g,'Mare',w*.05,h*.5,16,'#fff');scrivi(g,'Calcari',w*.05,h*.7,16)});
 S.viva=()=>!fermo;$('caBtn').onclick=()=>{let i=DOVE.findIndex(e=>q.f<e[0]);q=A[Math.random()*A.length|0];q.f=[.38,.54,.7,.9,.1][i];S.ridisegna()}});

/* ---------- tettonica: due continenti si scontrano ---------- */
pigro('scontro',c=>{let s=0,mano=false;
 const S=scena(c,(g,w,h,t)=>{if(!mano&&!fermo){s=.5-.5*Math.cos(t*.32);$('scScorri').value=s*100}
  cielo(g,w,h*.5);const L=h*.45,a=lim(s/.5),m=lim((s-.5)*2),gap=w*.44*(1-a),cx=w*.5,xl=cx-gap/2,xr=cx+gap/2,sp=h*.12;
  const man=g.createLinearGradient(0,L,0,h);man.addColorStop(0,'#E0B091');man.addColorStop(1,'#B5745A');g.fillStyle=man;g.fillRect(0,L+sp*.5,w,h);
  // placca oceanica che scende sotto il continente di destra
  g.fillStyle=RETINI(g,'mant');g.fillRect(0,L+sp*.5,w,h);g.lineCap='butt';g.lineJoin='round';g.globalAlpha=1-m*.75;g.beginPath();g.moveTo(xl-20,L+h*.06);g.lineTo(xr-w*.02,L+h*.06);g.quadraticCurveTo(xr+w*.07,L+h*.07,xr+w*.13,L+h*.2);g.lineTo(xr+w*.25,L+h*.48);g.strokeStyle=CHINA;g.lineWidth=h*.055+2.6;g.stroke();g.strokeStyle='#8E988A';g.lineWidth=h*.055;g.stroke();g.strokeStyle=RETINI(g,'bas');g.stroke();g.globalAlpha=1;
  if(gap>2){g.fillStyle='#3d8aa3';g.fillRect(xl-4,L-h*.005,gap+8,h*.045)}
  const e=x=>Math.exp(-(((x-cx)/(w*.17))**2))*m,cresta=x=>1+.16*Math.sin(x*.13)+.1*Math.sin(x*.31+1),su=x=>L-h*.02-h*.24*e(x)*cresta(x),giu=x=>L+sp+h*.24*e(x);
  const blocco=(x0,x1,col)=>{const n=90,S0=5;for(let k=0;k<S0;k++){const f=(x,z)=>{const q=su(x)+(giu(x)-su(x))*z;return q+Math.sin(x*.07+k)*h*.022*e(x)*(z>0&&z<1?1:0)};g.fillStyle=col[k];g.beginPath();for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n;g.lineTo(x,f(x,k/S0))}for(let i=n;i>=0;i--){const x=x0+(x1-x0)*i/n;g.lineTo(x,f(x,(k+1)/S0)+1)}g.fill()}};
  blocco(-2,xl,['#8aa35f','#d2b27c','#b98f5d','#a57a50','#8d6a49']);blocco(xr,w+2,['#a3955f','#cfa48a','#b98a7c','#a27367','#865e55']);
  // sedimenti marini: dal fondo alla cima
  const q=lim(a*1.1),yS=x=>m?su(x):L+h*.03-h*.03*q;g.fillStyle='#F2DC8C';g.beginPath();const B=m?w*.07:gap/2+w*.02;for(let i=0;i<=30;i++){const x=cx-B+2*B*i/30;g.lineTo(x,yS(x)+(m?-3:0))}for(let i=30;i>=0;i--){const x=cx-B+2*B*i/30;g.lineTo(x,yS(x)+h*(.012+.018*q)*Math.sin(Math.PI*i/30)+2)}g.fill();
  for(let i=-1;i<2;i++){const x=cx+i*Math.max(w*.03,gap*.25),y=yS(x)+h*.012;g.strokeStyle='#8A5A33';g.lineWidth=2;g.beginPath();for(let z=0;z<9;z+=.4)g.lineTo(x+Math.cos(z)*z*.75,y+Math.sin(z)*z*.75);g.stroke()}
  if(m>.45){g.fillStyle='rgba(255,255,255,.9)';for(let x=cx-w*.15;x<cx+w*.15;x+=3)if(su(x)<L-h*.2)g.fillRect(x,su(x)-2,3.5,h*.016)}
  for(const d of[-1,1]){const x=cx+d*w*.38,y=L+sp*.5;freccia(g,x,y,-d)}
  scrivi(g,s<.12?'Un oceano tra due continenti':s<.5?'L’oceano si chiude':s<.62?'Lo scontro':'Nasce una catena di montagne',w/2,h*.09,18,'#16303B','center')});
 S.viva=()=>!fermo&&!mano;$('scScorri').oninput=e=>{mano=true;s=e.target.value/100;S.ridisegna()}});

/* ---------- idrogeologia: la falda e il pozzo ---------- */
pigro('falda',c=>{const r=caso(12),G=Array.from({length:900},()=>[r(),r(),1.6+r()*3]);let q=.2,qq=.2,P=[];
 const S=scena(c,(g,w,h,t,dt)=>{qq+=(q-qq)*(dt?1-Math.exp(-dt*1.6):fermo?1:0);cielo(g,w,h*.5);const xw=w*.62,lago=h*.47,su=x=>{const u=x/w;return h*(.5-.17*lim((u-.16)/.5)**.8+.012*Math.sin(u*20))+(u<.17?h*.05*(1-(u/.17)**2):0)};
  const con=x=>Math.max(0,1-Math.log(1+Math.abs(x-xw)/(w*.03))/Math.log(21)),fa=x=>lago-h*.07*lim((x/w-.15)/.85)+h*.36*qq*con(x)+h*.05*qq;
  sotto(g,'#cdb78d',su,w,h);g.save();g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=3)g.lineTo(x,Math.max(su(x),fa(x)));g.lineTo(w,h);g.clip();g.fillStyle='#6fb3c9';g.fillRect(0,0,w,h);g.restore();
  for(const a of G){const x=a[0]*w,y=h*(.3+.6*a[1]);if(y>su(x)+4){punto(g,y>fa(x)?'#4f7f92':'#a88f63',x,y,a[2])}}
  sotto(g,'#6b7f8f',x=>h*.9+Math.sin(x*.01)*4,w,h);scrivi(g,'Argilla: l’acqua non passa',12,h*.965,15,'#F4F0E6');
  const la=fa(0);if(la<h*.545){g.fillStyle='#3d8aa3';g.beginPath();g.moveTo(0,la);for(let x=0;x<w*.17;x+=3)if(su(x)>la)g.lineTo(x,su(x));const fine=w*.17*Math.sqrt(lim((h*.55-la)/(h*.05)));g.lineTo(fine,la);g.fill()}
  g.strokeStyle='#17605C';g.lineWidth=2.5;g.setLineDash([9,6]);g.beginPath();for(let x=w*.15;x<=w;x+=4)g.lineTo(x,fa(x));g.stroke();g.setLineDash([]);
  // gocce
  if(dt&&P.length<150&&Math.random()<.7)P.push({x:w*(.18+Math.random()*.8),y:-5,f:0});
  P=P.filter(p=>{if(!p.f){p.y+=h*.8*dt;if(p.y>su(p.x))p.f=1}else if(p.f===1){p.y+=h*.07*dt;if(p.y>fa(p.x)+4)p.f=2}else{const X=Math.abs(p.x-xw),vp=qq>.03&&X<w*(.1+.5*qq);if(vp){p.x+=Math.sign(xw-p.x)*w*(.03+.06*qq)*dt*(1+w*.08/(X+w*.03));p.y+=((h*.8)-p.y)*dt*.35;if(X<6)return false}else{p.x-=w*.04*dt;p.y+=(h*.62-p.y)*dt*.1;if(p.x<w*.13)return false}p.y=Math.max(p.y,fa(p.x)+4)}punto(g,p.f<2?'#3F7F9A':'#F4F0E6',p.x,p.y,2.6);return true});
  const ys=su(xw),liv=fa(xw);g.fillStyle='#FBF9F3';g.fillRect(xw-8,ys-6,16,h*.83-ys);g.fillStyle='#3F7F9A';g.fillRect(xw-6,liv,12,h*.82-liv);g.strokeStyle='#16303B';g.lineWidth=2;g.strokeRect(xw-8,ys-6,16,h*.83-ys);g.fillStyle='#16303B';g.fillRect(xw-17,ys-24,34,20);casa(g,xw+w*.13,su(xw+w*.13)+2,w*.075);albero(g,w*.3,su(w*.3)+2,h*.09);albero(g,w*.42,su(w*.42)+2,h*.08);
  if(qq>.03){g.strokeStyle='#3F7F9A';g.lineWidth=2+qq*7;g.beginPath();g.moveTo(xw+17,ys-15);g.quadraticCurveTo(xw+w*.045,ys-14,xw+w*.05,ys+2);g.stroke()}
  scrivi(g,la<h*.53?'Lago':'Lago asciutto',10,h*.43,16,la<h*.53?'#16303B':'#a02a1a');scrivi(g,'Falda',w*.9,fa(w*.9)+24,16,'#fff','center')});
 S.viva=()=>!fermo;$('faScorri').oninput=e=>{q=e.target.value/100;S.ridisegna()}});

/* ---------- glaciologia ---------- */
pigro('ghiacciaio',c=>{let T=0,L=.6,mor=[],ghi=Array.from({length:60},(_,i)=>({x:i/60,z:(i*.618)%1})),mas=.6;
 const S=scena(c,(g,w,h,t,dt)=>{const M=lim(.58-T*.115,.12,.95),v=(M-L)*(fermo||!dt?(fermo?1:0):1-Math.exp(-dt*.55)),prima=L;L+=v;
  cielo(g,w,h,'#8fb9cb','#f0ece0');const le=u=>h*(.28+.5*Math.pow(u,.75)+.012*Math.sin(u*23)),sp=u=>u>=L?0:h*.17*Math.pow(1-u/L,.55)*(.55+.45*Math.min(1,u*6+.3));
  pieno(g,'#9fb0b8',[[0,h*.05],[w*.1,h*.12],[w*.2,h*.04],[w*.34,h*.3],[w*.5,h*.22],[w*.7,h*.45],[w,h*.38],[w,h],[0,h]]);
  if(L<prima-.0004){const u=mor[mor.length-1];if(!u||Math.abs(u.x-L)>.028)mor.push({x:L+.012,s:.5+.5*((mor.length*.618)%1)})}else if(L>prima+.0004)mor=mor.filter(m=>m.x>L+.01);
  if(mor.length>40)mor.shift();
  sotto(g,'#6d5f54',x=>le(x/w),w,h);sotto(g,'#584b43',x=>le(x/w)+h*.07,w,h);
  for(const m of mor){const x=m.x*w,y=le(m.x);for(let i=0;i<7;i++)punto(g,i%2?'#a89583':'#86715f',x+(i-3)*5,y-3-(3-Math.abs(i-3))*3*m.s,3.4+m.s*2)}
  g.fillStyle='#e8f4f8';g.beginPath();const n=90;for(let i=0;i<=n;i++){const u=L*i/n;g.lineTo(u*w,le(u)-sp(u))}for(let i=n;i>=0;i--){const u=L*i/n;g.lineTo(u*w,le(u)+2)}g.fill();
  g.strokeStyle='#7db4cc';g.lineWidth=1.6;for(let i=0;i<12;i++){const u=L*((i/12+t*.012)%1),s=sp(u);if(s>12&&u>.07){g.beginPath();g.moveTo(u*w,le(u)-s);g.lineTo(u*w-5,le(u)-s*.62);g.stroke()}}
  for(const a of ghi){a.x+=dt*.03*(1-.6*a.z);if(a.x>L){a.x=0;a.z=Math.random()}const s=sp(a.x);punto(g,a.z<.25?'#86715f':'#9fcfe2',a.x*w,le(a.x)-s*(1-a.z*.95),a.z<.25?3.4:2.2)}
  g.strokeStyle='#3d8aa3';g.lineWidth=2+Math.max(0,T+3)*1.1;g.beginPath();for(let u=L;u<=1.01;u+=.02)g.lineTo(u*w,le(u)-1);g.stroke();
  if(T<0)for(let i=0;i<50;i++)punto(g,'#fff',((i*.618+t*.02)%1)*w*.7,((i*.37+t*.13)%1)*h*.5,2);
  scrivi(g,L>M+.01?'Il fronte si ritira':L<M-.01?'Il fronte avanza':'In equilibrio',14,h*.93,18,'#F4F0E6')});
 S.viva=()=>!fermo;$('ghScorri').oninput=e=>{T=+e.target.value;$('ghEt').textContent=T===0?'Clima stabile':T>0?`Più caldo di ${T} ${T>1?'gradi':'grado'}`:`Più freddo di ${-T} ${T<-1?'gradi':'grado'}`;S.ridisegna()}});

/* ---------- pedologia ---------- */
pigro('suolo',c=>{const r=caso(19),K=Array.from({length:420},()=>[r(),r(),r(),r()]);let f=.45;
 const S=scena(c,(g,w,h,t)=>{cielo(g,w,h);const y0=h*.36,D=h*.5*f,su=x=>y0+Math.sin(x*.02)*4,b=(k,i)=>x=>su(x)+D*k+Math.sin(x*.035+i*2)*D*.035;
  sotto(g,'#8f9a9e',su,w,h);g.strokeStyle='rgba(22,48,59,.35)';g.lineWidth=1.5;for(let i=0;i<9;i++){g.beginPath();const x=w*(i*.13);g.moveTo(x,su(x));g.lineTo(x+w*.03,h*.6);g.lineTo(x-w*.02,h);g.stroke()}
  if(f>.03){sotto(g,'#b3a078',su,w,h);sotto(g,'#8f9a9e',b(1,1),w,h)}
  for(const k of K){const x=k[0]*w,z=k[1],y=su(x)+D*(.45+z*.62);if(f>.05){const s=(2+13*k[2])*lim((z-.05)*1.3)*(.5+.5*(1-f*.5));pieno(g,k[3]<.5?'#8f9a9e':'#a4adaf',[[x-s,y],[x-s*.2,y-s*.8],[x+s,y-s*.2],[x+s*.5,y+s*.7]])}}
  if(f>.25){const a=lim((f-.25)*3);g.globalAlpha=a;g.save();g.beginPath();g.moveTo(0,su(0));for(let x=0;x<=w;x+=5)g.lineTo(x,b(.62,2)(x));g.lineTo(w,0);g.lineTo(0,0);g.clip();sotto(g,'#a5623c',su,w,h);g.restore();g.globalAlpha=1}
  if(f>.1){g.save();g.beginPath();g.moveTo(0,0);for(let x=0;x<=w;x+=5)g.lineTo(x,b(.3*lim(f*2),3)(x));g.lineTo(w,0);g.clip();sotto(g,'#5c3d28',su,w,h);g.restore();g.save();g.beginPath();g.moveTo(0,0);for(let x=0;x<=w;x+=5)g.lineTo(x,b(.07,4)(x));g.lineTo(w,0);g.clip();sotto(g,'#2b201a',su,w,h);g.restore()}
  const ve=(x,s)=>{for(let i=-2;i<=2;i++){g.strokeStyle='#7F9468';g.lineWidth=2;g.beginPath();g.moveTo(x,su(x));g.quadraticCurveTo(x+i*2,su(x)-s*.6,x+i*4+(fermo?0:Math.sin(t*1.5+x)*2),su(x)-s);g.stroke()}};
  if(f<.2)for(let i=0;i<22;i++){g.fillStyle=i%2?'#c9a24e':'#8fae6a';g.beginPath();g.ellipse(w*((i*.618)%1),su(w*((i*.618)%1)),5+f*50,2.5,0,0,TAU);g.fill()}
  if(f>.1)for(let i=0;i<30;i++)ve(w*(i+.4)/30,h*.05*lim((f-.1)*5)*(.6+.5*((i*.37)%1)));
  const rad=(x,y,l,a,n)=>{const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;g.lineWidth=n*1.3;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();if(n>1)for(const d of[-.5,.15,.6])rad(X,Y,l*.68,a+d,n-1)};
  if(f>.4){const a=lim((f-.4)*1.9);for(const[x,s]of[[.27,1],[.72,.8]]){albero(g,x*w,su(x*w)+3,h*.33*a*s);g.strokeStyle='#8d6a49';rad(x*w,su(x*w),D*.24*a,1.6,4)}}
  if(f>.3)for(let i=0;i<3;i++){const x=w*((.15+i*.33+t*.008)%1),y=su(x)+D*(.13+.05*i);g.strokeStyle='#e09a8a';g.lineWidth=5;g.lineCap='round';g.beginPath();for(let j=0;j<7;j++)g.lineTo(x+j*4,y+Math.sin(j+t*3)*3);g.stroke()}
  if(f>.55){[['Foglie e resti',.05,'#F4F0E6'],['Humus',.2,'#F4F0E6'],['Argille e ferro',.47,'#F4F0E6'],['Roccia in frantumi',.8,'#16303B']].forEach(e=>e[1]>.1&&scrivi(g,e[0],w-12,su(w)+D*e[1]+5,16,e[2],'right'))}scrivi(g,'Roccia',w-12,h*.96,16,'#16303B','right')});
 S.viva=()=>!fermo;const metti=v=>{f=v/100;const a=Math.round(Math.pow(f,2)*100)*100;$('suEt').textContent=a?`Dopo circa ${a.toLocaleString('it-IT')} anni`:'Roccia nuda';S.ridisegna()};$('suScorri').oninput=e=>metti(+e.target.value);metti(67)});

/* ---------- geologia marina: il sonar ---------- */
pigro('fondale',c=>{const N=180,o=document.createElement('canvas');o.width=o.height=N;const og=o.getContext('2d');let riga=0,x=0,giri=0,se=1;
 const z=(x,y)=>{const X=x/N,Y=y/N,a=se*1.7;let d=3900-900*Math.exp(-(((X-.5-.1*Math.sin(Y*4+a))/.16)**2))+160*Math.sin(X*13+a)*Math.cos(Y*11);for(const[p,q,s,l]of[[.24,.3,.07,2600],[.8,.68,.09,2300],[.68,.2,.05,1400]])d-=l*Math.exp(-(((X-p)**2+(Y-q)**2)/(s*s)));d+=900*Math.exp(-(((Y-.82+.15*Math.sin(X*5))/.03)**2))*lim(1-X*1.3);return d+50*Math.sin(X*70+Y*31)};
 const R=[[120,40,90],[50,70,160],[50,150,180],[110,180,110],[240,210,110],[200,80,50]],col=d=>{const u=lim((4900-d)/3700)*4.99,i=u|0;return mescola(R[i],R[i+1],u-i)},B=30;
 const col1=(i,y0)=>{for(let y=y0;y<Math.min(N,y0+B);y++){const l=lim(.95+(z(i+1,y)-z(i-1,y))*.0011+(z(i,y+1)-z(i,y-1))*.0008,.45,1.35);og.fillStyle=rgb(col(z(i,y)),l);og.fillRect(i,y,1,1)}};
 const S=scena(c,(g,w,h,t,dt)=>{const M=h*.44,av=riga<N;if(av){const n=dt*78,da=x;x=Math.min(N,x+n);for(let i=da|0;i<(x|0);i++)col1(riga/B%2?N-1-i:i,riga);if(x>=N){x=0;riga+=B}}
  const inv=riga/B%2,sx=(inv?N-x:x)/N,yr=Math.min(N-1,riga+B/2),Z=d=>h*.1+(M-h*.13)*lim(d/5000);
  const s=g.createLinearGradient(0,0,0,M);s.addColorStop(0,'#3d8aa3');s.addColorStop(1,'#0d2733');g.fillStyle=s;g.fillRect(0,0,w,M);g.fillStyle='#cfe3e8';g.fillRect(0,0,w,h*.08);
  sotto(g,'#3b3330',X=>X/w*N<(inv?-1:x)||(inv&&X/w*N>N-x)||!av?Z(z(X/w*N,yr)):M,w,M,3);
  const X=sx*w,Y=h*.08,fo=Z(z(sx*N,yr));if(av){const q=(t*1.4)%1;g.fillStyle='rgba(255,230,140,.25)';pieno(g,'rgba(255,230,140,.22)',[[X,Y],[X-w*.07,fo],[X+w*.07,fo]]);g.strokeStyle=`rgba(255,240,180,${1-q})`;g.lineWidth=2;g.beginPath();g.arc(X,Y,(fo-Y)*q,Math.PI*.38,Math.PI*.62);g.stroke()}
  if(av){const d=inv?-1:1;pieno(g,'#B93A28',[[X-26*d,Y-7],[X+32*d,Y-7],[X+20*d,Y+6],[X-22*d,Y+6]]);g.fillStyle='#F4F0E6';g.fillRect(X-14,Y-20,22,13);g.fillRect(X-4,Y-30,3,12)}
  if(av)scrivi(g,`${Math.round(z(sx*N,yr)/10)*10} m`,X>w*.7?X-w*.09:X+w*.09,Math.min(fo,M-20)-8,17,'#FFF1C4',X>w*.7?'right':'left');
  g.fillStyle='#0d1a20';g.fillRect(0,M,w,h-M);g.imageSmoothingEnabled=true;g.drawImage(o,0,M,w,h-M);if(av){g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(X-4,M+riga/N*(h-M),8,B/N*(h-M))}
  scrivi(g,av?'La mappa del fondale':'Mappa completa',12,M+24,16,'#fff');
  if(!av){g.fillStyle='rgba(13,26,32,.8)';g.fillRect(0,h-34,w,34);for(let i=0;i<w*.4;i++){g.fillStyle=rgb(col(4900-3700*i/(w*.4)));g.fillRect(w*.3+i,h-24,1.5,12)}scrivi(g,'4900 m',w*.28,h-12,15,'#fff','right');scrivi(g,'1200 m',w*.72,h-12,15,'#fff')}});
 const via=()=>{riga=0;x=0;og.clearRect(0,0,N,N);if(fermo){for(let y=0;y<N;y+=B)for(let i=0;i<N;i++)col1(i,y);riga=N}S.ridisegna();S.attiva()};S.viva=()=>!fermo&&riga<N;$('foBtn').onclick=()=>{se++;via()};via()});

/* ---------- paleontologia: pennello e fossili ---------- */
pigro('scavofossile',c=>{const o=document.createElement('canvas'),og=o.getContext('2d'),Q=18;let k=0,fatto=false,tolti,auto=0,giu=false;
 const F=[['Ammonite','Parente di seppie e polpi, viveva in mare dentro l’ultima camera del guscio. È sparita 66 milioni di anni fa.',(g,R)=>{const b=.17,G=3.2*TAU,p=(a,l)=>{const r=R*Math.exp(b*(a-G))*l;return[Math.cos(a)*r,Math.sin(a)*r]};const q=Math.exp(-b*TAU);for(let i=0;i<300;i++){const a=G*i/300,d=G*1.5/300;pieno(g,i%2?'#8a6239':'#96703f',[p(a,1),p(a+d,1),p(a+d,q),p(a,q)])}g.strokeStyle='#5a3b20';for(let i=0;i<75;i++){const a=G*i/75;g.lineWidth=.8+2.4*i/75;g.beginPath();g.moveTo(...p(a,.99));g.quadraticCurveTo(...p(a+.06,(1+q)/2),...p(a-.05,q));g.stroke()}g.lineWidth=3;g.beginPath();for(let i=0;i<=300;i++)g.lineTo(...p(G*i/300,1));g.stroke()}],
  ['Trilobite','Uno dei primi animali con occhi complessi. Ha popolato i mari per quasi 300 milioni di anni, prima dei dinosauri.',(g,R)=>{g.fillStyle='#5f5248';g.strokeStyle='#33291f';g.lineWidth=2.5;g.beginPath();g.moveTo(-R*.68,-R*.3);g.bezierCurveTo(-R*.7,-R*1.1,R*.7,-R*1.1,R*.68,-R*.3);g.quadraticCurveTo(0,-R*.18,-R*.68,-R*.3);g.fill();g.stroke();for(let i=0;i<12;i++){const y=-R*.24+i*R*.083,l=R*(.62-.022*i-.0016*i*i);for(const d of[-1,1]){g.beginPath();g.moveTo(d*R*.17,y);g.quadraticCurveTo(d*l*.8,y-R*.02,d*l,y+R*.13);g.quadraticCurveTo(d*l*.7,y+R*.07,d*R*.17,y+R*.075);g.fill();g.stroke()}g.beginPath();g.ellipse(0,y+R*.035,R*(.18-.006*i),R*.05,0,0,TAU);g.fill();g.stroke()}g.beginPath();g.ellipse(0,R*.82,R*.27,R*.16,0,0,TAU);g.fill();g.stroke();g.fillStyle='#7a6a5c';g.beginPath();g.ellipse(0,-R*.57,R*.2,R*.27,0,0,TAU);g.fill();g.stroke();for(const d of[-1,1]){g.fillStyle='#2b2018';g.beginPath();g.ellipse(d*R*.36,-R*.55,R*.07,R*.12,d*.3,0,TAU);g.fill()}}],
  ['Felce','Trecento milioni di anni fa foreste di piante così, alte come alberi, sono diventate carbone.',(g,R)=>{g.strokeStyle='#26292b';g.fillStyle='#303638';g.lineCap='round';const fo=(x,y,a,l,n)=>{const X=Math.cos(a),Y=Math.sin(a);g.lineWidth=n?4:1.5;g.beginPath();g.moveTo(x,y);g.lineTo(x+X*l,y+Y*l);g.stroke();const m=n?11:10;for(let i=1;i<m;i++){const u=i/m,s=l*(n?.5:.16)*Math.sin(Math.PI*(.18+.8*u));for(const d of[-1,1])if(n)fo(x+X*l*u,y+Y*l*u,a+d*1.05,s,0);else{g.save();g.translate(x+X*l*u,y+Y*l*u);g.rotate(a+d*1.1);g.beginPath();g.ellipse(s*.5,0,s*.55,s*.24,0,0,TAU);g.fill();g.restore()}}};fo(-R*.1,R*.98,-1.5,R*1.9,1)}]];
 const scr=()=>{$('fsTesto').innerHTML=fatto?`<b>${F[k][0]}.</b> ${F[k][1]}`:'Passa il dito sulla roccia: c’è qualcosa là sotto.'};
 const copri=()=>{o.width=S.w;o.height=S.h;const r=caso(k+40);og.globalCompositeOperation='source-over';og.fillStyle='#b59a6c';og.fillRect(0,0,o.width,o.height);for(let i=0;i<5000;i++){og.fillStyle=['#a3875a','#c6ad80','#94794f','#d4bf95'][r()*4|0];og.fillRect(r()*o.width,r()*o.height,1+r()*4,1+r()*3)}tolti=new Uint8Array(Q*Q);fatto=false;auto=0;scr()};
 const togli=(x,y)=>{const R=Math.min(S.w,S.h)*.085;og.globalCompositeOperation='destination-out';og.beginPath();for(let i=0;i<=20;i++){const a=i*TAU/20,l=R*(.8+Math.random()*.35);og.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l)}og.fill();for(let j=0;j<Q;j++)for(let i=0;i<Q;i++)if(Math.hypot((i+.5)/Q*S.w-x,(j+.5)/Q*S.h-y)<R)tolti[j*Q+i]=1;
  let n=0,m=0;for(let j=0;j<Q;j++)for(let i=0;i<Q;i++)if(Math.hypot((i+.5)/Q*S.w-S.w/2,(j+.5)/Q*S.h-S.h/2)<Math.min(S.w,S.h)*.38){m++;n+=tolti[j*Q+i]}if(!fatto&&n/m>.72){fatto=true;scr()}};
 const S=scena(c,(g,w,h,t,dt)=>{g.fillStyle='#d9c9a3';g.fillRect(0,0,w,h);const r=caso(3);for(let i=0;i<300;i++){g.fillStyle=i%2?'#cdbb92':'#e4d7b6';g.fillRect(r()*w,r()*h,6+r()*14,2)}g.save();g.translate(w/2,h/2);F[k][2](g,Math.min(w,h)*.41);g.restore();
  if(auto>0&&dt){auto=Math.max(0,auto-dt);const p=1-auto/3.2,a=Math.min(w,h)*.42;togli(w/2+Math.sin(p*38)*a,h/2-a+2*a*p)}g.drawImage(o,0,0,w,h)});
 S.nuova=copri;S.viva=()=>auto>0;const muovi=e=>{const r=c.getBoundingClientRect();togli(e.clientX-r.left,e.clientY-r.top);S.ridisegna()};
 c.style.touchAction='none';c.onpointerdown=e=>{giu=true;c.setPointerCapture(e.pointerId);muovi(e)};c.onpointermove=e=>giu&&muovi(e);c.onpointerup=c.onpointercancel=()=>giu=false;
 $('fsAuto').onclick=()=>{if(fermo){og.clearRect(0,0,o.width,o.height);fatto=true;scr();S.ridisegna()}else{auto=3.2;S.attiva()}};$('fsAltro').onclick=()=>{k=(k+1)%F.length;copri();S.ridisegna()}});

/* ---------- micropaleontologia: dalla spiaggia ai gusci ---------- */
pigro('micro',c=>{const r=caso(14),K=['Globigerina','Orbulina','Uvigerina','Radiolario','Diatomea'],O=[];let z=0;
 for(let j=-7;j<=7;j++)for(let i=-7;i<=7;i++)O.push({x:i+(r()-.5)*.35,y:j+(r()-.5)*.35,k:r()*5|0,a:r()*TAU,s:.8+r()*.25,g:r()<.45});
 [[0,0,0],[1,0,3],[-1,0,2],[0,1,4],[0,-1,1]].forEach(([x,y,k])=>{const o=O.find(o=>Math.round(o.x)===x&&Math.round(o.y)===y);o.x=x;o.y=y;o.k=k;o.g=false;if(!x&&!y)o.a=.4});
 const palla=(g,x,y,R,col,pori)=>{const s=g.createRadialGradient(x-R*.35,y-R*.4,R*.05,x,y,R);s.addColorStop(0,'#fffdf4');s.addColorStop(.6,col);s.addColorStop(1,'#8f7c5c');punto(g,s,x,y,R);if(pori>1)for(let i=0;i<70;i++){const a=i*2.4,l=R*.93*Math.sqrt(i/70);punto(g,'rgba(90,70,45,.5)',x+Math.cos(a)*l,y+Math.sin(a)*l,R*.028)}};
 const D=[(g,R,d)=>{for(let i=0;i<9;i++){const a=i*1.25,l=R*.06*Math.pow(1.25,i),q=R*.075*Math.pow(1.24,i);palla(g,Math.cos(a)*l,Math.sin(a)*l,q,'#e6d5ae',d&&i>5?2:0)}},
  (g,R,d)=>palla(g,0,0,R*.78,'#eadfc4',d?2:0),
  (g,R,d)=>{for(let i=0;i<9;i++){const u=i/8,q=R*(.15+.19*Math.sin(Math.PI*(.12+.7*u)));palla(g,(i%2?1:-1)*q*.55,R*(.72-1.35*u),q,'#e0cfa6',0)}if(d){g.strokeStyle='rgba(110,85,55,.5)';g.lineWidth=R*.014;for(let i=-4;i<5;i++){g.beginPath();g.moveTo(i*R*.07,-R*.5);g.quadraticCurveTo(i*R*.12,0,i*R*.06,R*.75);g.stroke()}}g.fillStyle='#e0cfa6';g.fillRect(-R*.05,-R*.98,R*.1,R*.28)},
  (g,R,d)=>{g.strokeStyle='#dcebf0';g.lineWidth=R*.05;for(let i=0;i<8;i++){const a=i*TAU/8;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*R,Math.sin(a)*R);g.stroke()}punto(g,'#9fbcc8',0,0,R*.58);for(let j=0;j<4;j++){const n=[1,6,12,18][j],l=R*[0,.17,.33,.48][j];for(let i=0;i<n;i++)punto(g,'#22404d',Math.cos(i*TAU/n)*l,Math.sin(i*TAU/n)*l,R*.06)}g.lineWidth=R*.03;g.beginPath();g.arc(0,0,R*.58,0,TAU);g.stroke()},
  (g,R,d)=>{punto(g,'#7fa9a0',0,0,R*.72);punto(g,'#a9cfc4',0,0,R*.64);g.strokeStyle='#35594f';g.lineWidth=R*.016;if(d)for(let i=0;i<48;i++){const a=i*TAU/48;g.beginPath();g.moveTo(Math.cos(a)*R*.2,Math.sin(a)*R*.2);g.lineTo(Math.cos(a)*R*.64,Math.sin(a)*R*.64);g.stroke()}punto(g,'#7fa9a0',0,0,R*.18);g.lineWidth=R*.04;g.beginPath();g.arc(0,0,R*.68,0,TAU);g.stroke()}];
 const S=scena(c,(g,w,h,t)=>{g.fillStyle='#0d1a20';g.fillRect(0,0,w,h);const R0=Math.min(w,h)*.47,cx=w/2,cy=h/2,U=R0*.17*Math.pow(8,z);g.save();g.beginPath();g.arc(cx,cy,R0,0,TAU);g.clip();g.fillStyle='#1f3540';g.fillRect(0,0,w,h);
  for(const o of O){const x=cx+o.x*U,y=cy+o.y*U,R=U*.43*o.s;if(Math.abs(x-cx)>R0+R||Math.abs(y-cy)>R0+R)continue;g.save();g.translate(x,y);g.rotate(o.a+(fermo?0:Math.sin(t*.3+o.x)*.06));if(o.g)pieno(g,'#b9a57c',Array.from({length:7},(_,i)=>{const l=R*(.7+.3*Math.sin(i*5+o.a*9));return[Math.cos(i*TAU/7)*l,Math.sin(i*TAU/7)*l]}));else D[o.k](g,R,R>45);g.restore();if(R>62&&!o.g)scrivi(g,K[o.k],x,y+R+15,16,'#F4F0E6','center')}
  g.restore();g.strokeStyle='#46585F';g.lineWidth=8;g.beginPath();g.arc(cx,cy,R0+2,0,TAU);g.stroke();
  const mm=[1,.5,.2,.1].find(m=>m*U/.35<R0*.75)||.1,l=mm*U/.35;g.fillStyle='rgba(13,26,32,.8)';g.fillRect(cx-l/2-12,cy+R0*.72,l+24,42);g.fillStyle='#fff';g.fillRect(cx-l/2,cy+R0*.72+30,l,4);scrivi(g,`${String(mm).replace('.',',')} mm`,cx,cy+R0*.72+21,15,'#fff','center')});
 S.viva=()=>!fermo;$('miScorri').oninput=e=>{z=e.target.value/100;S.ridisegna()};z=.15});

/* ---------- geocronologia: l'orologio radioattivo ---------- */
pigro('orologio',c=>{const I=[['Uranio 238','piombo 206',4468,'#B93A28','#8b97a0'],['Potassio 40','argo 40',1250,'#8a5fb0','#F2DC8C'],['Carbonio 14','azoto 14',.00573,'#17605C','#9fcfe2']],N=18,r=caso(6),U=Array.from({length:N*N},()=>-Math.log2(1-r()*.99999)),V=new Float32Array(N*N);let k=0,n=1;
 const eta=()=>{const a=n*I[k][2];return a>=1000?`${(a/1000).toLocaleString('it-IT',{maximumFractionDigits:1})} miliardi di anni`:a>=1?`${Math.round(a)} milioni di anni`:`${(Math.round(a*1e4)*100).toLocaleString('it-IT')} anni`};
 const S=scena(c,(g,w,h,t,dt)=>{cielo(g,w,h);const L=Math.min(w*.88,h*.62),x0=(w-L)/2,y0=h*.04,p=L/N;let vivi=0,mosso=false;
  for(let i=0;i<N*N;i++){const x=x0+(i%N+.5)*p,y=y0+((i/N|0)+.5)*p,dec=U[i]<n;if(!dec)vivi++;const m=dec?1:0;if(dt&&!fermo){V[i]+=(m-V[i])*(1-Math.exp(-dt*5))}else V[i]=m;if(Math.abs(V[i]-m)>.02)mosso=true;
   const q=V[i];const rr=p*.39*(1+.45*Math.sin(Math.PI*q));punto(g,CHINA,x,y,rr+.9);punto(g,q<.5?I[k][3]:I[k][4],x,y,rr);punto(g,'rgba(255,255,255,.32)',x-rr*.28,y-rr*.3,rr*.38)}S.m=mosso;
  const gx=w*.06,gw=w*.88,gy=y0+L+h*.03,gh=h-gy-34;g.fillStyle='#FBF9F3';g.fillRect(gx,gy,gw,gh);g.strokeStyle=I[k][3];g.lineWidth=3;g.beginPath();for(let i=0;i<=80;i++)g.lineTo(gx+gw*i/80,gy+gh*(1-.92*Math.pow(.5,i/80*6)));g.stroke();g.strokeStyle='#D6CDB8';g.lineWidth=1;for(let i=1;i<6;i++){g.beginPath();g.moveTo(gx+gw*i/6,gy);g.lineTo(gx+gw*i/6,gy+gh);g.stroke()}
  const X=gx+gw*n/6,Y=gy+gh*(1-.92*Math.pow(.5,n));punto(g,'#16303B',X,Y,7);scrivi(g,`Ne resta il ${(vivi/N/N*100).toFixed(0)}%`,gx+gw-10,gy+24,17,'#16303B','right');scrivi(g,`Ogni riga: un dimezzamento`,gx,h-11,15,'#F4F0E6')});
 S.viva=()=>!fermo&&S.m;const metti=()=>{$('orTesto').innerHTML=`<b>${eta()}</b><span>${I[k][0]} diventa ${I[k][1]}. ${k===2?'Serve per ossa, legno e carbone di legna, fino a circa 50.000 anni fa.':k===1?'Serve per le rocce vulcaniche: l’argo resta intrappolato nei cristalli.':'Serve per le rocce più antiche, grazie a un minerale resistentissimo: lo zircone.'}</span>`;S.m=true;S.ridisegna();S.attiva()};
 scelta1(['or0','or1','or2'],i=>{k=i;metti()});$('orScorri').oninput=e=>{n=e.target.value/10;metti()};metti()});

/* ---------- paleoclimatologia ---------- */
pigro('glaciazioni',c=>{const D=[[800,.3],[785,.8],[760,.3],[740,.35],[718,.12],[695,.72],[670,.2],[630,.02],[618,.72],[595,.4],[575,.72],[540,.2],[500,.74],[470,.3],[434,0],[408,1],[380,.4],[342,.04],[330,1],[300,.3],[270,.08],[240,.98],[225,.4],[210,.75],[185,.25],[140,0],[127,1.12],[110,.55],[85,.55],[65,.18],[50,.38],[20,0],[10,.95],[0,.92]];
 const val=a=>{let i=D.findIndex(d=>d[0]<=a);if(i<1)return D[i<0?D.length-1:0][1];const[p,q]=[D[i-1],D[i]],u=(p[0]-a)/(p[0]-q[0]),s=u*u*(3-2*u);return p[1]+(q[1]-p[1])*s};let a=20,mano=false;
 const S=scena(c,(g,w,h,t,dt)=>{if(!mano&&!fermo){a=(a-dt*28+800)%800;$('glScorri').value=800-a}const T=val(a),M=h*.63;g.save();g.beginPath();g.rect(0,0,w,M);g.clip();
  const q=lim(T),ca=mescola([205,213,213],[219,229,226],q);g.fillStyle=rgb(ca);g.fillRect(0,0,w,M);
  const su=x=>{const u=x/w;return h*(.21+.06*Math.sin(u*9)*(1-u)+.46*Math.pow(u,1.35))},mare=h*(.585-.12*q);
  sotto(g,rgb(mescola([176,173,155],[157,169,127],q)),su,w,M);sotto(g,'#8d6a49',x=>su(x)+h*.035,w,M);
  for(let i=0;i<9;i++){const x=w*(.12+.072*i);if(su(x)<mare-8&&q>.35+.05*(8-i)*.6)albero(g,x,su(x)+2,h*.085*lim((q-.3)*2.2))}
  if(q<.95){const l=w*(.12+.5*(1-q));g.fillStyle='#eef7fa';g.beginPath();g.moveTo(-5,M);g.lineTo(-5,su(0)-h*.16*(1-q));for(let x=0;x<=l;x+=4)g.lineTo(x,su(x)-h*.16*(1-q)*Math.sqrt(Math.max(0,1-x/l)));for(let x=l;x>=0;x-=4)g.lineTo(x,su(x)+1);g.fill()}
  g.fillStyle='rgba(150,190,198,.95)';g.beginPath();g.moveTo(w,mare);let x0=w;for(let x=w;x>0;x-=3){if(su(x)<mare)break;x0=x}g.lineTo(x0,mare);for(let x=x0;x<=w;x+=4)g.lineTo(x,su(x)+1);g.fill();
  if(q<.4)for(let i=0;i<60;i++)punto(g,'#fff',((i*.618+t*.03)%1)*w,((i*.37+t*.1)%1)*M,2);g.restore();
  fumetto(g,a<1?'Oggi':`${Math.round(a)}.000 anni fa`,w*.5,h*.06+8,w);const dm=Math.round(-125*(1-Math.min(1,T/.92))/5)*5;scrivi(g,dm<-4?`Mare: ${-dm} m più basso`:dm>4?`Mare: più alto di oggi`:'Mare: come oggi',w-12,M-14,16,'#fff','right');
  g.fillStyle='#FBF9F3';g.fillRect(0,M,w,h-M);const G0=M+h*.06,G1=h-h*.06,Y=v=>G1-(G1-G0)*lim(v/1.12),X=A=>w*(1-A/800);g.beginPath();g.moveTo(0,G1+6);for(let A=800;A>=0;A-=3)g.lineTo(X(A),Y(val(A)));g.lineTo(w,G1+6);g.fillStyle='rgba(185,58,40,.16)';g.fill();g.strokeStyle='#B93A28';g.lineWidth=2.5;g.beginPath();for(let A=800;A>=0;A-=3)g.lineTo(X(A),Y(val(A)));g.stroke();
  g.strokeStyle='#16303B';g.lineWidth=2;g.beginPath();g.moveTo(X(a),M);g.lineTo(X(a),h);g.stroke();punto(g,'#16303B',X(a),Y(T),7);scrivi(g,'Caldo',8,M+19,15);scrivi(g,'Freddo',8,h-8,15);scrivi(g,'Curva semplificata',w-8,h-8,15,'#46585F','right','500')});
 S.viva=()=>!fermo&&!mano;$('glScorri').oninput=e=>{mano=true;a=800-e.target.value;S.ridisegna()}});

/* ---------- paleogeografia: coste vere, rotazioni vere ---------- */
pigro('pangea',c=>{const C=window.CONTINENTI;if(!C)return;let e=250,mano=false,lo=20,la=12,giu=null,verso=-1;
 const P=C.p.map(([k,p])=>{const v=[];for(let i=0;i<p.length;i+=2){const l=p[i]/10*Math.PI/180,f=p[i+1]/10*Math.PI/180;v.push([Math.cos(f)*Math.cos(l),Math.cos(f)*Math.sin(l),Math.sin(f)])}return[k,v]});
 const mat=q=>{const[w,x,y,z]=q;return[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w),2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w),2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]};
 const S=scena(c,(g,w,h,t,dt)=>{if(!mano&&!fermo){e+=verso*dt*14;if(e<0){e=0;verso=1}if(e>300){e=300;verso=-1}$('paScorri').value=300-e;testo()}
  g.fillStyle='#0d1a20';g.fillRect(0,0,w,h);const R=Math.min(w,h)*.45,cx=w/2,cy=h*.51,s=g.createRadialGradient(cx-R*.35,cy-R*.4,R*.1,cx,cy,R);s.addColorStop(0,'#5fb0c6');s.addColorStop(1,'#1c4c60');punto(g,s,cx,cy,R);
  const A=lo*Math.PI/180,B=la*Math.PI/180,ca=Math.cos(A),sa=Math.sin(A),cb=Math.cos(B),sb=Math.sin(B),i=Math.min(C.r[0].length-2,e/C.passo|0),u=e/C.passo-i;
  const MA=C.r.map(r=>{const p=r[i],q=r[i+1];if(!p&&!q)return null;if(!p)return u>.5?mat(q):null;if(!q)return u<.5?mat(p):null;let m=mescola(p,q,u);const l=Math.hypot(...m);return mat(m.map(x=>x/l))});
  g.fillStyle=g.strokeStyle='#CBB27C';g.lineWidth=1.4;g.lineJoin='round';
  for(const[k,V]of P){const m=MA[k];if(!m)continue;let vis=0;const o=V.map(v=>{const x=m[0]*v[0]+m[1]*v[1]+m[2]*v[2],y=m[3]*v[0]+m[4]*v[1]+m[5]*v[2],z=m[6]*v[0]+m[7]*v[1]+m[8]*v[2],X=y*ca-x*sa,q=x*ca+y*sa,Y=z*cb-q*sb,Z=q*cb+z*sb;if(Z>0){vis++;return[X,Y]}const l=Math.hypot(X,Y)||1;return[X/l,Y/l]});if(!vis)continue;g.beginPath();for(const p of o)g.lineTo(cx+p[0]*R,cy-p[1]*R);g.closePath();g.fill();g.stroke()}
  g.strokeStyle='rgba(255,255,255,.16)';for(let f=-60;f<=60;f+=30){g.beginPath();let su=false;for(let l=0;l<=360;l+=4){const F=f*Math.PI/180,l2=l*Math.PI/180,x=Math.cos(F)*Math.cos(l2),y=Math.cos(F)*Math.sin(l2),z=Math.sin(F),q=x*ca+y*sa;if(q*cb+z*sb>0){const X=cx+(y*ca-x*sa)*R,Y=cy-(z*cb-q*sb)*R;su?g.lineTo(X,Y):g.moveTo(X,Y);su=true}else su=false}g.stroke()}
  const o=g.createRadialGradient(cx-R*.3,cy-R*.35,R*.5,cx,cy,R);o.addColorStop(0,'rgba(0,0,0,0)');o.addColorStop(1,'rgba(4,14,20,.55)');punto(g,o,cx,cy,R);
  scrivi(g,e<2?'Oggi':`${Math.round(e)} milioni di anni fa`,14,28,18,'#F4F0E6')});
 const TX=[[30,'Le coste sono quasi quelle di oggi. L’India ha già spinto contro l’Asia: cresce l’Himalaya.'],[66,'I grandi dinosauri sono appena spariti. L’India è un’isola in viaggio verso l’Asia.'],[90,'I grandi dinosauri ci sono ancora. L’India è un’isola in viaggio verso nord.'],[150,'L’Atlantico del Sud si apre: l’Africa e il Sudamerica si separano, e i loro bordi combaciano ancora.'],[210,'La Pangea si rompe. Tra Africa e Nordamerica entra il mare: nasce l’Atlantico.'],[301,'Quasi tutte le terre sono unite in un solo supercontinente, la Pangea.']];let ult='';
 const testo=()=>{const s=TX.find(q=>e<q[0])[1];if(s!==ult)$('paTesto').textContent=ult=s};
 S.viva=()=>!fermo&&!mano;$('paScorri').oninput=x=>{mano=true;e=300-x.target.value;testo();S.ridisegna()};c.style.touchAction='pan-y';
 c.onpointerdown=x=>{giu=[x.clientX,x.clientY];c.setPointerCapture(x.pointerId)};c.onpointermove=x=>{if(!giu)return;lo-=(x.clientX-giu[0])*.4;la=lim(la+(x.clientY-giu[1])*.4,-85,85);giu=[x.clientX,x.clientY];S.ridisegna()};c.onpointerup=c.onpointercancel=()=>giu=null;testo()});

/* ---------- rilevamento: la regola delle V, calcolata davvero ---------- */
pigro('giacitura',c=>{const N=120,H=new Float32Array(N*N);let d=35,mano=false;const COL=[[229,212,166],[196,134,113],[180,192,189],[170,189,160],[212,175,124]];
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X=x/(N-1)-.5+.05*Math.sin(y/N*7.5),Y=y/(N-1);H[y*N+x]=7+(1-Y)*9+27*Math.pow(Math.abs(X)*2,1.15)*(1-.18*Y)}
 const S=scena(c,(g,w,h,t)=>{if(!mano&&!fermo){d=45-45*Math.cos(t*.35);$('giScorri').value=d}cielo(g,w,h);const A=Math.min(w,h)/(2*N)*.95,B=A*.55,Z=h/135,X=(x,y)=>w/2+(x-y)*A,Y=(x,y,z)=>h*.4+(x+y)*B-z*Z,cd=Math.max(.004,Math.cos(d*Math.PI/180)),sd=Math.sin(d*Math.PI/180);
  /* y cresce verso valle: gli strati scendono da quella parte */
  const TH=6.5,tv=y=>(y/N-.5)*52*sd+200,st=(y,z)=>{const u=(z*cd+tv(y))/TH,i=Math.floor(u);return[COL[i%5],u-i]};
  for(let y=0;y<N-1;y++)for(let x=0;x<N-1;x++){const k=y*N+x,a=H[k],b=H[k+1],q=H[k+N],e=H[k+N+1],l=lim(.86+.26*(-(b-a)*.9+(q-a)*.3),.5,1.2),[col,f]=st(y+.5,(a+b+q+e)/4);g.fillStyle=rgb(col,l*(f<.1?.62:1));g.beginPath();g.moveTo(X(x,y),Y(x,y,a));g.lineTo(X(x+1,y)+.6,Y(x+1,y,b));g.lineTo(X(x+1,y+1),Y(x+1,y+1,e)+.7);g.lineTo(X(x,y+1)-.6,Y(x,y+1,q));g.fill()}
  for(const q of[0,1]){const b=-9,C=Array.from({length:N},(_,i)=>q?[N-1,i]:[i,N-1]).map(([x,y])=>[x,y,H[y*N+x],tv(y)]),k0=Math.floor((b*cd+Math.min(C[0][3],C[N-1][3]))/TH),k1=Math.floor(Math.max(...C.map(c=>c[2]*cd+c[3]))/TH),zb=(k,c)=>lim((k*TH-c[3])/cd,b,c[2]),fa=(a,z,col)=>{g.fillStyle=col;g.beginPath();for(const c of C)g.lineTo(X(c[0],c[1]),Y(c[0],c[1],zb(a,c)));for(let i=N-1;i>=0;i--)g.lineTo(X(C[i][0],C[i][1]),Y(C[i][0],C[i][1],zb(z,C[i]))+.5);g.fill()};
   for(let k=k0;k<=k1;k++){const m=q?.74:.92,c=COL[k%5];fa(k+1,k,rgb(c,m));fa(k+.1,k,rgb(c,m*.66))}}
  g.strokeStyle='#3F7F9A';g.lineWidth=3;g.lineJoin='round';g.beginPath();for(let y=0;y<N;y++){let m=0;for(let x=1;x<N;x++)if(H[y*N+x]<H[y*N+m])m=x;g.lineTo(X(m,y),Y(m,y,H[y*N+m])-1)}g.stroke();
  g.fillStyle='rgba(251,249,243,.94)';g.beginPath();g.roundRect(12,12,124,92,10);g.fill();g.strokeStyle='#16303B';g.lineWidth=4;g.lineCap='butt';const sx=50,sy=50;g.beginPath();if(d<3){g.arc(sx,sy,15,0,TAU);g.moveTo(sx-22,sy);g.lineTo(sx+22,sy);g.moveTo(sx,sy-22);g.lineTo(sx,sy+22)}else{g.moveTo(sx-24,sy-13);g.lineTo(sx+24,sy+13);g.moveTo(sx,sy);g.lineTo(sx-7,sy+13);if(d>87){g.moveTo(sx,sy);g.lineTo(sx+7,sy-13)}}g.stroke();scrivi(g,`${Math.round(d)}°`,82,56,20);scrivi(g,'Simbolo',22,94,15,'#46585F','left','500')});
 S.viva=()=>!fermo&&!mano;$('giScorri').oninput=e=>{mano=true;d=+e.target.value;S.ridisegna()}});

/* ---------- GIS: strati di dati ---------- */
pigro('strati',c=>{const N=150,f=(x,y)=>{const X=x/N,Y=y/N;return .5+.27*Math.sin(X*5+1)*Math.cos(Y*4)+.16*Math.sin(X*9+Y*7)+.07*Math.sin(X*19-Y*15)},fiume=y=>N*(.5+.2*Math.sin(y/N*5)+.05*Math.sin(y/N*13)),arg=(x,y)=>Math.sin(x/N*6+y/N*3+1)+.5*Math.sin(y/N*9)>.35;
 const pen=(x,y)=>Math.hypot(f(x+1,y)-f(x-1,y),f(x,y+1)-f(x,y-1))*N/2,r=caso(33),CA=Array.from({length:44},()=>{const x=8+r()*(N-16),y=8+r()*(N-16);return{x,y,al:Math.abs(x-fiume(y))<11,fr:arg(x,y)&&pen(x,y)>1.25}}),foglio=dis=>{const o=document.createElement('canvas');o.width=o.height=N*2;const g=o.getContext('2d');g.scale(2,2);dis(g);return o};
 const pix=col=>g=>{for(let y=0;y<N;y++)for(let x=0;x<N;x++){const q=col(x,y);if(q){g.fillStyle=q;g.fillRect(x,y,1.1,1.1)}}};
 const E=[['Il rilievo',foglio(pix((x,y)=>{const l=lim(.95+(f(x-1,y)-f(x+1,y)+f(x,y-1)-f(x,y+1))*5,.72,1.25);const q=f(x,y)*11,k=q-Math.floor(q)<.13?.72:1;return rgb(mescola([168,184,140],[236,226,202],lim(f(x,y))),l*k)}))],['Le rocce',foglio(pix((x,y)=>arg(x,y)?'rgba(124,147,184,.92)':'rgba(242,220,140,.92)'))],['I fiumi',foglio(g=>{g.fillStyle='rgba(255,255,255,.25)';g.fillRect(0,0,N,N);for(const[l,q]of[[22,'rgba(95,176,198,.5)'],[5,'#3F7F9A']]){g.strokeStyle=q;g.lineWidth=l;g.beginPath();for(let y=-5;y<=N+5;y+=2)g.lineTo(fiume(y),y);g.stroke()}})],['Le case',foglio(g=>{g.fillStyle='rgba(255,255,255,.25)';g.fillRect(0,0,N,N);g.strokeStyle='#46585F';g.lineWidth=1.6;g.beginPath();g.moveTo(0,N*.3);g.quadraticCurveTo(N*.5,N*.45,N,N*.2);g.moveTo(N*.25,0);g.quadraticCurveTo(N*.35,N*.6,N*.8,N);g.stroke();for(const a of CA){g.fillStyle='#16303B';g.fillRect(a.x-2.5,a.y-2.5,5,5)}})]];
 const ris=foglio(g=>{pix((x,y)=>arg(x,y)&&pen(x,y)>1.25?'rgba(185,58,40,.5)':null)(g);for(const a of CA){g.fillStyle=a.al||a.fr?'#B93A28':'#FBF9F3';g.strokeStyle='#16303B';g.lineWidth=1;g.fillRect(a.x-3,a.y-3,6,6);g.strokeRect(a.x-3,a.y-3,6,6)}}),n=CA.filter(a=>a.al||a.fr).length;let s=0,mano=false;
 const S=scena(c,(g,w,h,t)=>{if(!mano&&!fermo){s=lim(.5-.75*Math.cos(t*.5));$('stScorri').value=s*100}cielo(g,w,h);const L=Math.min(w*.47,h*.44),cx=w*.55,m=(1-s)*h*.165,y0=h*.5-L*.5+m*1.5;
  E.forEach(([nome,o],i)=>{const y=y0-i*m;g.save();g.transform(.866*L/(2*N),.5*L/(2*N),-.866*L/(2*N),.5*L/(2*N),cx,y);g.globalAlpha=i?1-s*[0,.5,.25,.2][i]:1;g.drawImage(o,0,0);g.strokeStyle=CHINA;g.lineWidth=2;g.strokeRect(0,0,2*N,2*N);if(i===3&&s>.85){g.globalAlpha=(s-.85)/.15;g.drawImage(ris,0,0)}g.restore();if(s<.6){g.globalAlpha=1-s/.6;scrivi(g,nome,12,y+L*.5-10,16,'#F4F0E6');g.globalAlpha=1}});
  if(s>.9){fumetto(g,`${n} case su ${CA.length} in zona a rischio`,w/2,h*.1,w,'#B93A28')}});
 S.viva=()=>!fermo&&!mano;$('stScorri').oninput=e=>{mano=true;s=e.target.value/100;S.ridisegna()}});

/* ---------- geologia applicata: la frana ---------- */
pigro('versante',c=>{let b=28,m=.1,sc=0,giu=false;const r=caso(44),G=Array.from({length:200},()=>[r(),r(),r()]);
 const FS=()=>{const B=b*Math.PI/180;return .06/(Math.sin(B)*Math.cos(B))+(1-.5*m)*Math.tan(30*Math.PI/180)/Math.tan(B)};
 const S=scena(c,(g,w,h,t,dt)=>{if(giu)sc=Math.min(1,sc+(dt||1)*(.15+sc*1.6));cielo(g,w,h,m>.55?'#8b9aa2':'#a9cbd6');const tg=Math.tan(b*Math.PI/180),x0=w*.24,x1=w*.86,y0=h*.84,le=x=>y0-Math.min(tg*(Math.max(x,x0)-x0),tg*(x1-x0)),y1=le(x1);
  const cima=x=>le(x);sotto(g,'#7f8b90',x=>le(x)+h*.07,w,h);g.strokeStyle='rgba(22,48,59,.3)';g.lineWidth=1.5;for(let i=0;i<8;i++){g.beginPath();g.moveTo(w*.3+i*w*.1,le(w*.3+i*w*.1)+h*.08);g.lineTo(w*.22+i*w*.1,h);g.stroke()}
  sotto(g,'#a5845f',x=>x<x0||x>x1?cima(x):sc?le(x)+h*.066:le(x),w,y0+h*.07);sotto(g,'#7f8b90',x=>le(x)+h*.07,w,h);
  // coltre che scivola
  const sp=sc*(x1-x0)*.42,u=h*.07,P=[],Q=[];for(let i=0;i<=40;i++){const q=i/40,x=x0+(x1-x0)*q-sp*(1-.25*q),sq=sc*Math.sin(q*9)*h*.012,z=x<x0?y0:le(x),sg=x<x0?h*.05*sc*lim((x-(x0-sp))/(w*.06+1)):0;P.push([x,z-sg-sq*.6]);Q.push([x,x<x0?y0+2:le(x)+u])}
  pieno(g,'#a5845f',[...P,...Q.reverse()]);g.save();g.beginPath();P.forEach(p=>g.lineTo(...p));Q.forEach(p=>g.lineTo(...p));g.clip();if(m>0){const wa=[];for(let i=0;i<=40;i++){const x=i/40*w;wa.push([x,(x<x0?y0:le(x))+u*(1-m)])}pieno(g,'rgba(44,134,173,.5)',[...wa,[w,h],[0,h]])}for(const a of G){const x=x0-sp+(x1-x0)*a[0];punto(g,a[2]<.5?'#8d6a49':'#c9ad84',x,(x<x0?y0:le(x))+u*a[1],1.5+a[2]*2.5)}g.restore();
  g.strokeStyle='#7F9468';g.lineWidth=5;g.lineJoin='round';g.beginPath();P.forEach(p=>g.lineTo(...p));g.stroke();g.beginPath();g.moveTo(0,y0);g.lineTo(x0-sp,y0);g.moveTo(x1,y1);g.lineTo(w,y1);g.stroke();
  for(const q of[.3,.5,.72]){const x=x0+(x1-x0)*q-sp*(1-.25*q),y=x<x0?y0:le(x);g.save();g.translate(x,y);g.rotate(-sc*(.5+q*.5));albero(g,0,3,h*.11);g.restore()}
  const col=sc>.75;g.save();g.translate(w*.12,y0);if(col)g.rotate(-.18);casa(g,0,0,w*.095);g.restore();
  if(m>.3){g.strokeStyle='rgba(230,243,248,.75)';g.lineWidth=1.3;g.beginPath();for(let i=0;i<90*m;i++){const x=(i*.618%1)*w,y=((i*.37+t*1.5)%1)*h*.85;g.moveTo(x,y);g.lineTo(x-3,y+14)}g.stroke()}
  const F=FS(),e=giu?'Frana!':F<1.15?'Al limite':F<1.5?'Da tenere d’occhio':'Stabile';fumetto(g,e,w*.25,h*.07+8,w,giu||F<1.15?'#B93A28':F<1.5?'#a8702a':'#17605C');scrivi(g,`Sicurezza ${Math.min(9.9,F).toFixed(2).replace('.',',')}`,14,h*.07+46,16)});
 S.viva=()=>!fermo&&(m>.3||(giu&&sc<1));const agg=()=>{const f=FS()<1;if(f&&!giu){giu=true;sc=0;if(fermo)sc=1}else if(!f){giu=false;sc=0}S.ridisegna();S.attiva()};$('vePend').oninput=e=>{b=+e.target.value;agg()};$('veAcqua').oninput=e=>{m=e.target.value/100;agg()}});

/* ---------- geologia ambientale: trova chi inquina ---------- */
pigro('inquina',c=>{const FA=[['A',.3,.2],['B',.17,.47],['C',.3,.76]];let col=0,P=[],svela=0,esito='';const dx=Math.cos(.16),dy=Math.sin(.16);
 const conc=(x,y)=>{const[,a,b]=FA[col],X=(x-a)*dx+(y-b)*dy,Y=-(x-a)*dy+(y-b)*dx;if(X<-.02)return 0;const s=.022+.075*X;return lim(Math.exp(-Y*Y/(2*s*s))*Math.exp(-X*.9)*lim((X+.02)*25))};
 const S=scena(c,(g,w,h,t,dt)=>{if(esito)svela=Math.min(1,svela+(dt||1)*1.2);g.fillStyle='#EEF0DF';g.fillRect(0,0,w,h);const r=caso(7);for(let i=0;i<14;i++){const x=r()*w,y=r()*h,a=w*(.1+r()*.16),b=h*(.07+r()*.12);g.fillStyle=['#DDE5C8','#E6E8CF','#F0E8CC'][i%3];g.fillRect(x,y,a,b);g.strokeStyle='rgba(80,90,60,.28)';g.lineWidth=.8;g.strokeRect(x,y,a,b);if(i%2){g.save();g.beginPath();g.rect(x,y,a,b);g.clip();g.beginPath();for(let q=-b;q<a;q+=7){g.moveTo(x+q,y+b);g.lineTo(x+q+b,y)}g.globalAlpha=.55;g.stroke();g.restore()}}
  /* isoipse: il terreno scende verso il fiume */g.lineWidth=1;for(let i=0;i<9;i++){g.strokeStyle=i%4?'rgba(160,112,70,.4)':'rgba(150,100,58,.75)';g.beginPath();for(let y=-5;y<=h+5;y+=8)g.lineTo(w*(.12+i*.09+.035*Math.sin(y/h*6+i*.5)+.015*Math.sin(y/h*15+i)),y);g.stroke()}
  for(const[q,l]of[[CHINA,w*.019+2],['#FFFDF6',w*.019]]){g.strokeStyle=q;g.lineWidth=l;g.beginPath();g.moveTo(w*.06,-5);g.lineTo(w*.06,h+5);g.moveTo(w*.06,h*.33);g.lineTo(w*.93,h*.36);g.stroke()}
  for(const[q,l]of[['#3F7F9A',w*.05+2],['#A9C8CC',w*.05]]){g.strokeStyle=q;g.lineWidth=l;g.beginPath();g.moveTo(w*.95,-5);g.quadraticCurveTo(w*.88,h*.5,w*.96,h+5);g.stroke()}
  if(svela){const s=8;for(let y=0;y<h;y+=s)for(let x=0;x<w;x+=s){const q=conc((x+s/2)/w,(y+s/2)/h);if(q>.03){g.fillStyle=`rgba(150,40,110,${q*.8*svela})`;g.fillRect(x,y,s,s)}}}
  g.strokeStyle='rgba(23,96,92,.55)';g.fillStyle='rgba(23,96,92,.55)';g.lineWidth=2.5;for(let j=0;j<3;j++)for(let i=0;i<4;i++){const u=((i/4+t*.03)%1)*.9,x=(.06+u)*w,y=(.12+j*.34+u*.14)*h;g.beginPath();g.moveTo(x-16,y-3);g.lineTo(x,y);g.stroke();pieno(g,'rgba(23,96,92,.55)',[[x+8,y+1.5],[x-3,y-6],[x-4,y+6]])}
  for(const[n,x,y]of FA){const X=x*w,Y=y*h,s=w*.085;g.fillStyle='#46585F';g.fillRect(X-s*.6,Y-s*.5,s*1.2,s);g.fillStyle='#8b97a0';for(let i=0;i<3;i++)pieno(g,'#8b97a0',[[X-s*.6+i*s*.4,Y-s*.5],[X-s*.6+i*s*.4,Y-s*.8],[X-s*.2+i*s*.4,Y-s*.5]]);g.font='500 21px Poppins,sans-serif';g.textAlign='center';g.fillStyle='#FBF9F3';g.fillText(n,X,Y+s*.27)}
  for(const[x,y]of[[.72,.2],[.78,.55],[.7,.86],[.83,.72]])casa(g,x*w,y*h,w*.05);
  for(const p of P){const q=conc(p[0],p[1]),X=p[0]*w,Y=p[1]*h;punto(g,'#fff',X,Y,14);punto(g,q>.45?'#8f1f66':q>.12?'#d06aa8':'#3F7F9A',X,Y,11);scrivi(g,q>.45?'!!':q>.12?'!':'ok',X,Y+5,13,'#fff','center')}
  fumetto(g,esito||(P.length?`${P.length} ${P.length>1?'pozzetti scavati':'pozzetto scavato'}`:'Tocca la mappa per scavare'),w/2,h*.94,w,esito?(esito[0]==='G'?'#17605C':'#B93A28'):'#16303B')});
 S.viva=()=>!fermo;const scava=(x,y)=>{if(esito)return;P.push([x,y]);S.ridisegna()},nuovo=()=>{col=Math.random()*3|0;P=[];svela=0;esito='';S.ridisegna()};
 c.onclick=e=>{const r=c.getBoundingClientRect();scava((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)};
 FA.forEach((f,i)=>$('in'+i).onclick=()=>{if(esito)return;esito=i===col?`Giusto, è la ${f[0]}!`:`No, era la ${FA[col][0]}`;if(fermo)svela=1;S.ridisegna()});$('inNuovo').onclick=nuovo;$('inCaso').onclick=()=>scava(.25+Math.random()*.6,.08+Math.random()*.78);nuovo()});

/* ---------- giacimenti: le miniere dentro il telefono ---------- */
pigro('telefono',c=>{const M=[['Rame','calcopirite','nei fili e nelle piste della scheda',.36,.3,'#d08a4e'],['Oro','oro nativo','sui contatti: conduce bene e non si ossida',.62,.27,'#F2C531'],['Litio','spodumene','nella batteria. Si ricava anche da laghi salati',.5,.64,'#c9b6e0'],['Cobalto','cobaltite','in molte batterie, per farle durare',.6,.72,'#5f7fd0'],['Stagno','cassiterite','nelle saldature, è la colla dei circuiti',.44,.4,'#b9c4c9'],['Tantalio','coltan','nei condensatori, minuscole riserve di energia',.63,.4,'#8b97a0'],['Neodimio','bastnäsite','nei magneti dell’altoparlante e della vibrazione',.5,.895,'#d98a5c'],['Indio','sfalerite','nello schermo: è trasparente e sente il tocco',.3,.5,'#7fd0c0']];let k=0;
 const S=scena(c,(g,w,h,t)=>{cielo(g,w,h);const H=h*.86,W=Math.min(w*.56,H*.5),x0=w*.04,y0=h*.07,X=u=>x0+W*(u-.2)/.6,Y=v=>y0+H*(v-.05)/.92;
  g.fillStyle='#0d1a20';g.strokeStyle='#8b97a0';g.lineWidth=4;g.beginPath();g.roundRect(x0,y0,W,H,W*.13);g.fill();g.stroke();
  g.fillStyle='#1f6b54';g.beginPath();g.roundRect(x0+W*.1,Y(.17),W*.8,H*.31,8);g.fill();g.strokeStyle='#d08a4e';g.lineWidth=1.6;for(let i=0;i<9;i++){g.beginPath();const y=Y(.19+i*.032);g.moveTo(x0+W*.14,y);g.lineTo(x0+W*(.3+.05*(i%3)),y);g.lineTo(x0+W*(.38+.05*(i%3)),y+H*.02);g.lineTo(x0+W*.84,y+H*.02);g.stroke()}
  for(const[a,b,l,q]of[[.34,.23,.24,.1],[.62,.24,.2,.07],[.64,.36,.16,.07],[.2,.36,.3,.07]]){g.fillStyle='#16303B';g.fillRect(x0+W*a,Y(b),W*l,H*q)}
  g.fillStyle='#3a4a52';g.beginPath();g.roundRect(x0+W*.12,Y(.52),W*.76,H*.3,8);g.fill();g.strokeStyle='#8b97a0';g.lineWidth=2;g.stroke();scrivi(g,'Batteria',x0+W*.5,Y(.57),15,'#a9b7bc','center');
  g.fillStyle='#3a4a52';g.beginPath();g.roundRect(x0+W*.3,Y(.865),W*.4,H*.055,8);g.fill();punto(g,'#3a4a52',x0+W*.26,Y(.115),W*.075);punto(g,'#16303B',x0+W*.26,Y(.115),W*.045);
  M.forEach((m,i)=>{const x=X(m[3]),y=Y(m[4]),q=i===k;if(q)punto(g,m[5]+'55',x,y,22+(fermo?0:Math.sin(t*4)*4));punto(g,m[5],x,y,q?12:8);g.strokeStyle='#fff';g.lineWidth=q?3:1.5;g.stroke()});
  const m=M[k],cx=x0+W+(w-x0-W)/2,cy=h*.42,R=Math.min((w-x0-W)*.34,h*.17),b=[...Array(3)].map((_,i)=>parseInt(m[5].slice(1+i*2,3+i*2),16)),rr=caso(k+5);g.strokeStyle=m[5];g.lineWidth=2;g.setLineDash([5,5]);g.beginPath();g.moveTo(X(m[3])+14,Y(m[4]));g.lineTo(cx-R*.9,cy);g.stroke();g.setLineDash([]);
  const T=['rame','oro','litio','cobalto','stagno','tantalio','neodimio','indio'][k];gruppo(g,T,cx,cy,R*1.02,(fermo?0:t*.25)+.5,{c:[[190,150,70],[222,176,64],[196,170,206],[158,150,156],[92,62,48],[74,72,80],[190,126,88],[128,84,52]][k],metallo:[0,1,3].includes(k),vetro:[0,0,.8,0,.35,.15,.4,.5][k],righe:[0,0,'v',0,'v','v','o','v'][k]});
  scrivi(g,m[0],cx,cy-R*1.55,Math.min(24,(w-W)*.1),'#F4F0E6','center');scrivi(g,m[1],cx,cy+R*1.6,16,'#a9d6cf','center')});
 S.viva=()=>!fermo;const metti=i=>{k=(i+M.length)%M.length;$('teTesto').innerHTML=`<b>${M[k][0]}:</b> ${M[k][2]}. Il minerale è ${M[k][1]==='oro nativo'?'l’oro stesso, in granelli':M[k][1]==='coltan'?'il coltan':'la '+M[k][1]}.`.replace('la spodumene','lo spodumene');S.ridisegna()};
 c.onclick=e=>{const r=c.getBoundingClientRect(),H=S.h*.86,W=Math.min(S.w*.56,H*.5),x=e.clientX-r.left,y=e.clientY-r.top;let d=[1e9];M.forEach((m,i)=>{const l=Math.hypot(S.w*.04+W*(m[3]-.2)/.6-x,S.h*.07+H*(m[4]-.05)/.92-y);if(l<d[0])d=[l,i]});if(d[0]<70)metti(d[1])};$('teBtn').onclick=()=>metti(k+1);metti(0)});

/* ---------- geologia del petrolio: la trappola ---------- */
pigro('trappola',c=>{let A,P=[],G=[],svela=false,hai=0;const Y=(x,k)=>.56-A[0]*Math.exp(-(((x-A[1])/.15)**2))-A[2]*Math.exp(-(((x-A[3])/.12)**2))+.1*k+.02*x,VU=()=>{A=[.15,.24+Math.random()*.1,.1,.72+Math.random()*.1,Math.random()<.5];if(Math.random()<.5)[A[1],A[3]]=[A[3],A[1]];P=[];svela=false;hai=0;G=Array.from({length:110},(_,i)=>({x:Math.random(),y:0,i}));G.forEach(a=>a.y=Y(a.x,1)+.1+Math.random()*.3)};VU();
 const cg=()=>Y(A[1],0)+.045,co=()=>Y(A[1],0)+.1,tr=x=>Math.abs(x-A[1])<.2,cosa=x=>{const y=Y(x,0);return tr(x)&&y<cg()?0:tr(x)&&y<co()?1:2},R=[['Gas!','#e8b04a'],['Petrolio!','#1b1d20'],['Solo acqua','#3F7F9A']];
 const S=scena(c,(g,w,h,t,dt)=>{cielo(g,w,h*.3);const T=h*.2,ly=[['#cdb78d',-9],['#9fb3b8',-3.2],['#c9a98a',-2.2],['#6b7f8f',-.9],['#F2DC8C',0],['#8f9a9e',1],['#4b4338',2.4]];
  ly.forEach(([col,k])=>sotto(g,col,x=>k===-9?T+Math.sin(x*.02)*3:Math.max(T+4,h*Y(x/w,k)),w,h));
  const fluidi=(x0,x1)=>{g.save();g.beginPath();g.rect(x0,0,x1-x0,h);g.clip();g.beginPath();for(let x=0;x<=w;x+=4)g.lineTo(x,h*Y(x/w,0));for(let x=w;x>=0;x-=4)g.lineTo(x,h*Y(x/w,1));g.clip();g.fillStyle='rgba(44,134,173,.55)';g.fillRect(0,0,w,h);const a=(A[1]-.2)*w;g.fillStyle='#2b2622';g.fillRect(a,0,w*.4,h*co());g.fillStyle='#e8b04a';g.fillRect(a,0,w*.4,h*cg());g.restore()};
  if(svela)fluidi(0,w);else for(const p of P)if(p.y>=1)fluidi(p.x*w-w*.035,p.x*w+w*.035);
  const r=caso(2);for(let i=0;i<420;i++){const x=r(),y=Y(x,r());g.fillStyle='rgba(120,90,40,.4)';g.fillRect(x*w,y*h,2,2)}
  for(const a of G){const su=Y(a.x,0);if(a.y>su+.012)a.y-=dt*.045;else{const d=Y(a.x+.01,0)-Y(a.x-.01,0);a.x-=Math.sign(d)*dt*.03;a.y=su+.012;if(Math.abs(d)<.0016||a.x<0||a.x>1){a.x=Math.random();a.y=Y(a.x,2.4)+.06}}if(a.y>Y(a.x,1))punto(g,a.i%2?'#1b1d20':'#e8b04a',a.x*w,a.y*h,2.6)}
  for(const p of P){const X=p.x*w,fo=h*(Y(p.x,0)+.035);if(p.y<1){p.y=fermo?1:Math.min(1,p.y+dt*.9);if(p.y>=1){p.e=cosa(p.x);if(p.e<2)hai++;S.testo()}}g.strokeStyle='#16303B';g.lineWidth=5;g.beginPath();g.moveTo(X,T);g.lineTo(X,T+(fo-T)*p.y);g.stroke();g.lineWidth=2.5;g.beginPath();g.moveTo(X-14,T);g.lineTo(X,T-44);g.lineTo(X+14,T);g.moveTo(X-9,T-16);g.lineTo(X+9,T-16);g.stroke();if(p.y>=1&&p.e!==undefined)punto(g,R[p.e][1],X,T-52,9)}
  const eti=(s,y)=>{scrivi(g,s,w-10,y,15,'#F4F0E6','right')};eti('Argilla: chiude',h*Y(.87,-.45)+5);eti('Arenaria porosa',h*Y(.87,.5)+5);eti('Roccia madre',h*.95)});
 S.testo=()=>{const p=P[P.length-1];$('trTesto').innerHTML=!P.length?'Tocca un punto per perforare. Dove la cupola è più alta?':`<b>${R[p.e??2][0].replace(/a$/,'a.')}</b> Pozzi: ${P.length}, riusciti: ${hai}.`};
 S.viva=()=>!fermo;const fora=x=>{if(P.length&&P[P.length-1].y<1)return;P.push({x:lim(x,.03,.97),y:0});S.ridisegna();if(!fermo)S.attiva()};c.onclick=e=>{const r=c.getBoundingClientRect();fora((e.clientX-r.left)/r.width)};
 $('trFora').onclick=()=>fora(Math.random());$('trSvela').onclick=()=>{svela=!svela;S.ridisegna()};$('trNuovo').onclick=()=>{VU();S.testo();S.ridisegna()};S.testo()});

/* ---------- geotermia ---------- */
pigro('calore',c=>{let p=2,vul=false,P=Array.from({length:70},(_,i)=>i/70);const TM=()=>Math.min(350,15+p*(vul?110:30));
 const S=scena(c,(g,w,h,t,dt)=>{const Y0=h*.3,K=h*.16,T=TM(),fo=Y0+K*p;cielo(g,w,Y0);const s=g.createLinearGradient(0,Y0,0,h);(vul?['#DCCBA8','#DBA582','#C97656','#D98A50']:['#DFD0AE','#D9C19C','#D2AC8C','#C98F70']).forEach((q,i)=>s.addColorStop(i/3,q));g.fillStyle=s;g.fillRect(0,Y0,w,h);['sabb','calc','arg','gran','gran'].forEach((r,i)=>{const y=i?Y0+K*i:Y0,q=Y0+K*(i+1);g.fillStyle=RETINI(g,r);g.fillRect(0,y,w,(i>3?h:q)-y)});g.fillStyle='#7d9a5a';g.fillRect(0,Y0-3,w,9);
  if(vul){const m=g.createRadialGradient(w*.5,h*1.05,5,w*.5,h*1.05,w*.5);m.addColorStop(0,'#FFE38A');m.addColorStop(1,'rgba(255,120,50,0)');g.fillStyle=m;g.fillRect(0,h*.6,w,h*.4)}
  g.strokeStyle='rgba(22,48,59,.28)';g.lineWidth=1;for(let i=1;i<5;i++){const y=Y0+K*i;g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke();scrivi(g,`${i} km`,w-10,y-6,15,'#F4F0E6','right')}
  const xa=w*.36,xb=w*.58,f=lim(T/200),cal=rgb(mescola([44,134,173],[226,62,32],lim((T-20)/160)));
  g.lineWidth=13;g.lineJoin='round';g.strokeStyle='#16303B';g.beginPath();g.moveTo(xa,Y0-h*.05);g.lineTo(xa,fo);g.lineTo(xb,fo);g.lineTo(xb,Y0-h*.05);g.stroke();
  const L=fo-Y0+h*.05,tot=2*L+xb-xa;P=P.map(q=>(q+dt*.17)%1);for(const q of P){const d=q*tot;let x,y,c2;if(d<L){x=xa;y=Y0-h*.05+d;c2=rgb(mescola([120,200,230],[226,62,32],lim((d/L)*f*.6)))}else if(d<L+xb-xa){x=xa+d-L;y=fo;c2=cal}else{x=xb;y=fo-(d-L-xb+xa);c2=cal}punto(g,c2,x+Math.sin(q*90)*2,y,3.4)}
  const on=T>=120,px=w*.47,py=Y0-4;g.fillStyle='#F1EADB';g.fillRect(px-w*.15,py-h*.1,w*.3,h*.1);g.strokeStyle=CHINA;g.lineWidth=1.3;g.strokeRect(px-w*.15,py-h*.1,w*.3,h*.1);g.fillStyle='#7E8E8F';g.fillRect(px-w*.16,py-h*.118,w*.32,h*.02);g.strokeRect(px-w*.16,py-h*.118,w*.32,h*.02);punto(g,'#D9D2BF',px,py-h*.05,h*.043);g.save();g.translate(px,py-h*.05);g.rotate(on&&!fermo?t*(2+T*.03):0);g.strokeStyle=on?'#B93A28':'#8b97a0';g.lineWidth=4;for(let i=0;i<4;i++){g.rotate(TAU/8);g.beginPath();g.moveTo(-h*.036,0);g.lineTo(h*.036,0);g.stroke()}g.restore();
  if(T>=150)for(let i=0;i<8;i++){const q=(i/8+t*.15)%1;punto(g,`rgba(255,255,255,${.7*(1-q)})`,xb+q*w*.07,Y0-h*.12-q*h*.13,6+q*16)}
  [.1,.22,.76,.9].forEach((x,i)=>{casa(g,x*w,Y0-2,w*.085);if(T>=40||on){g.fillStyle='#FFD86B';g.fillRect(x*w-w*.032,Y0-2-w*.045,w*.016,w*.016);g.fillRect(x*w+w*.016,Y0-2-w*.045,w*.016,w*.016)}});
  fumetto(g,`${Math.round(T)} °C`,(xa+xb)/2,Math.min(h-16,fo+38),w,'#B93A28')});
 S.viva=()=>!fermo;const metti=()=>{const T=TM();$('coTesto').innerHTML=`<b>A ${String(p).replace('.',',')} km trovi circa ${Math.round(T)} gradi.</b> ${T<40?'Con una pompa di calore ci riscaldi una casa.':T<120?'Basta per scaldare un quartiere, una serra o una piscina.':T<150?'Si può già fare elettricità, con impianti speciali.':'È vapore: fa girare una turbina e accende una città.'}`;S.ridisegna()};
 scelta1(['co0','co1'],i=>{vul=!!i;metti()});$('coScorri').oninput=e=>{p=e.target.value/10;metti()};metti()});

/* ---------- geoarcheologia ---------- */
pigro('scavoarcheo',c=>{let d=0;const r=caso(23),G=Array.from({length:420},()=>[r(),r(),r()]);
 const E=[['Oggi','#6b5a45',.1,'Terreno smosso, plastica, cemento: un geologo del futuro ci riconoscerà così.',(g,s)=>{g.fillStyle='#7fc4d8';g.beginPath();g.roundRect(-s*.2,-s*.45,s*.4,s*.95,s*.1);g.fill();g.fillRect(-s*.08,-s*.65,s*.16,s*.22);g.fillStyle='#B93A28';g.fillRect(-s*.1,-s*.74,s*.2,s*.12);g.fillStyle='#F4F0E6';g.fillRect(-s*.2,-s*.1,s*.4,s*.25)}],
  ['Medioevo','#8b7355',.14,'Un piatto di ceramica dipinta. Il suolo scuro dice che qui c’erano orti concimati.',(g,s)=>{punto(g,'#efe6d0',0,0,s*.6);g.strokeStyle='#2c6f8f';g.lineWidth=s*.06;g.beginPath();g.arc(0,0,s*.46,0,TAU);g.stroke();for(let i=0;i<8;i++){g.beginPath();g.ellipse(Math.cos(i*TAU/8)*s*.24,Math.sin(i*TAU/8)*s*.24,s*.13,s*.05,i*TAU/8,0,TAU);g.fillStyle=i%2?'#2c6f8f':'#B97a28';g.fill()}}],
  ['Alluvione','#d3c29a',.16,'Nessun oggetto, solo sabbia pulita: il fiume ha coperto tutto in pochi giorni. Questo lo capisce il geologo.',null],
  ['Età romana','#a07d58',.16,'Un’anfora. L’argilla con cui è fatta rivela da quale zona del Mediterraneo arrivava.',(g,s)=>{g.fillStyle='#e39a63';g.beginPath();g.moveTo(-s*.12,-s*.75);g.lineTo(s*.12,-s*.75);g.lineTo(s*.1,-s*.5);g.bezierCurveTo(s*.55,-s*.35,s*.35,s*.45,0,s*.85);g.bezierCurveTo(-s*.35,s*.45,-s*.55,-s*.35,-s*.1,-s*.5);g.fill();g.strokeStyle='#e39a63';g.lineWidth=s*.08;for(const q of[-1,1]){g.beginPath();g.moveTo(q*s*.1,-s*.68);g.quadraticCurveTo(q*s*.45,-s*.7,q*s*.34,-s*.28);g.stroke()}}],
  ['Incendio','#3a302b',.07,'Cenere e argilla cotta dal fuoco: un villaggio è bruciato. Con il carbone si misura la data.',null],
  ['Età del bronzo','#94805f',.15,'Un’ascia. Rame e stagno vengono da miniere diverse: qualcuno commerciava lontano.',(g,s)=>{g.fillStyle='#6f9a80';g.beginPath();g.moveTo(-s*.13,-s*.7);g.lineTo(s*.13,-s*.7);g.quadraticCurveTo(s*.1,s*.1,s*.45,s*.5);g.quadraticCurveTo(0,s*.8,-s*.45,s*.5);g.quadraticCurveTo(-s*.1,s*.1,-s*.13,-s*.7);g.fill();g.strokeStyle='#4b7360';g.lineWidth=s*.05;g.stroke()}],
  ['Neolitico','#b49a6e',.22,'Una lama di ossidiana. La sua composizione dice da quale vulcano viene: in Italia spesso da Lipari.',(g,s)=>{pieno(g,'#231B33',[[-s*.18,-s*.75],[s*.14,-s*.65],[s*.24,s*.3],[s*.02,s*.8],[-s*.26,s*.2]]);g.strokeStyle='#7f78a0';g.lineWidth=s*.04;g.beginPath();g.moveTo(-s*.02,-s*.68);g.lineTo(s*.02,s*.7);g.moveTo(-s*.02,-s*.1);g.lineTo(-s*.22,s*.15);g.stroke()}]];
 const S=scena(c,(g,w,h)=>{cielo(g,w,h*.2);const T=h*.15,H=h-T;let y=0,qui=0;const ym=[];E.forEach((e,i)=>{ym.push(y);y+=e[2]});for(let i=0;i<7;i++)if(d>=ym[i]-.001)qui=i;
  const on=(i,x)=>T+H*ym[i]+(i?Math.sin(x*.018+i*2)*5:0);E.forEach((e,i)=>sotto(g,e[1],x=>on(i,x),w,h));
  for(const q of G){const Y=T+H*q[1];let i=6;while(i&&Y<on(i,q[0]*w)+4)i--;if(Y<T+6)continue;g.globalAlpha=.55;punto(g,i===2?'#b59d68':i===4?(q[2]<.5?'#d8452a':'#15100d'):q[2]<.5?'#5d4a36':'#d8c6a0',q[0]*w,Y,1+q[2]*(i===2?1.6:3));g.globalAlpha=1}
  const x0=w*.3,x1=w*.94,fo=T+H*Math.min(1,d);E.forEach((e,i)=>{if(!e[4])return;const Y=T+H*(ym[i]+e[2]*.52),X=w*[.5,.74,0,.5,0,.76,.52][i];if(fo>=T+H*ym[i]){g.save();g.translate(X,Y);g.rotate([.5,0,0,-.9,0,.7,1.1][i]);g.shadowColor='rgba(35,28,20,.75)';g.shadowBlur=4;g.shadowOffsetX=1;g.shadowOffsetY=2;e[4](g,Math.min(h*.075,H*e[2]*.62));g.restore()}});
  // terreno ancora da scavare
  g.fillStyle='rgba(247,242,230,.84)';g.fillRect(x0,fo,x1-x0,h-fo);scrivi(g,fo<h-30?'Ancora da scavare':'',(x0+x1)/2,Math.min(h-12,fo+30),16,'#F4F0E6','center');g.strokeStyle=CHINA;g.lineWidth=2;g.strokeRect(x0,T,x1-x0,Math.max(0,fo-T));
  E.forEach((e,i)=>{if(d>=ym[i]-.001)scrivi(g,e[0],10,T+H*(ym[i]+e[2]*.5)+6,Math.min(16,w*.036),[2,6].includes(i)?'#16303B':'#F4F0E6')});
  if(S.q!==qui){S.q=qui;$('arTesto').innerHTML=`<b>${E[qui][0]}.</b> ${E[qui][3]}`}},false);
 S.viva=()=>false;$('arScorri').oninput=e=>{d=e.target.value/100;S.ridisegna()};d=.05});

/* ---------- una disciplina per volta ---------- */
{const T=[...document.querySelectorAll('.tavola')],ind=$('elenco'),tit=document.title;
 const vai=()=>{const id=decodeURIComponent(location.hash.slice(1)),q=T.find(s=>s.id===id);ind.hidden=!!q;T.forEach(s=>s.hidden=s!==q);document.title=q?q.dataset.nome+' · Discipline della geologia · datigrezzi':tit;scrollTo(0,0)};
 addEventListener('hashchange',vai);history.scrollRestoration='manual';vai();
 addEventListener('keydown',e=>{if(e.target.matches('input')||e.altKey||e.ctrlKey||e.metaKey)return;const q=T.find(s=>!s.hidden);if(q&&(e.key==='ArrowRight'||e.key==='ArrowLeft'))q.querySelector(e.key==='ArrowRight'?'.dopo':'.prima').click()})}
})();
