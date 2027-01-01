/* Pagina geologia di datigrezzi. Nessuna libreria esterna. */
(()=>{
const $=i=>document.getElementById(i),fermo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lim=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),TAU=Math.PI*2;
const caso=s=>()=>((s=Math.imul(s^s>>>15,1|s)+0x6D2B79F5|0,((s^s>>>14)>>>0)/4294967296));
function tela(c){const r=c.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);c.width=Math.round(r.width*d);c.height=Math.round(r.height*d);
  const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);return[g,r.width,r.height]}
/* anima solo cio' che si vede; con "meno movimento" disegna un fotogramma per volta */
function scena(c,disegna,sempre=true){let g,w,h,vis=false,giro=0,t0=0;
  const s={t:0,misura(){[g,w,h]=tela(c);s.w=w;s.h=h;s.nuova&&s.nuova(g,w,h);disegna(g,w,h,s.t,0)},ridisegna(dt=0){g&&disegna(g,w,h,s.t,dt)},
    attiva(){if(vis&&!giro){t0=0;giro=requestAnimationFrame(passo)}},viva:()=>sempre};
  function passo(t){giro=0;const dt=t0?Math.min(.05,(t-t0)/1000):0;t0=t;s.t+=dt;disegna(g,w,h,s.t,dt);if(vis&&s.viva())giro=requestAnimationFrame(passo)}
  new ResizeObserver(()=>s.misura()).observe(c);
  new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)s.attiva()}).observe(c);
  return s}

/* ---------- sfondo: dalle isoipse alla carta geologica ---------- */
const C=window.CARTA,piano=$('piano'),ombre=$('ombre');
if(C){
  const iso=C.iso.map(s=>new Path2D(s)),geo=C.geo.map(s=>new Path2D(s)),costa=new Path2D(C.costa);
  const nuovo=()=>piano.insertBefore(document.createElement('canvas'),ombre),cg=nuovo(),ci=C.iso.map(nuovo),cn=document.createElement('canvas');piano.append(cn);
  const ETA=[8,5,6,4,7,3,2,1,0];   // dalle rocce piu' vecchie alle piu' giovani (i vulcani hanno eta' diverse)
  let W,H,k,px,scelta=-1,ultimo='',giro=0,vw=0;
  const prepara=()=>{
    const w=innerWidth,h=innerHeight;if(w===vw&&W&&H>=h)return;vw=w;
    k=Math.max(w*1.06/C.w,h*1.22/C.h);W=C.w*k;H=C.h*k;piano.style.width=W+'px';piano.style.height=H+'px';
    px=Math.min(2,devicePixelRatio||1,Math.sqrt(3.6e6/(W*H)));
    for(const c of[cg,...ci,cn]){c.width=W*px;c.height=H*px}
    ci.forEach((c,i)=>{const g=c.getContext('2d');g.setTransform(k*px,0,0,k*px,0,0);g.lineJoin='round';g.strokeStyle='#8A5A33';
      g.globalAlpha=[.85,.7,.55,.45][i];g.lineWidth=[1.5,1,.75,.55][i]/k;g.stroke(iso[i]);if(!i){g.globalAlpha=1;g.strokeStyle='#17605C';g.lineWidth=1.8/k;g.stroke(costa)}});
    const g=cn.getContext('2d');g.setTransform(px,0,0,px,0,0);g.textBaseline='middle';g.lineJoin='round';
    for(const[n,x,y,t]of C.nomi){const X=x*k,Y=y*k;g.fillStyle='#16303B';g.beginPath();
      if(t===2){g.moveTo(X,Y-6);g.lineTo(X+6,Y+5);g.lineTo(X-6,Y+5)}else g.arc(X,Y,t?4:3,0,TAU);g.fill();
      g.font=(t===1?"500 15px Poppins":"italic 16px 'Zilla Slab'")+",serif";g.strokeStyle='rgba(251,249,243,.9)';g.lineWidth=4;g.strokeText(n,X+10,Y);g.fillText(n,X+10,Y)}
    g.font="italic 24px 'Zilla Slab',serif";g.fillStyle='#17605C';g.fillText('Mare Ionio',4350*k,2750*k);ultimo=''};
  const rocce=p=>{const g=cg.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cg.width,cg.height);if(p<=0)return;
    g.setTransform(k*px,0,0,k*px,0,0);g.globalAlpha=lim(p*4);g.fillStyle='#CFE3E8';g.fillRect(0,0,C.w,C.h);
    /* la terra resta carta finche' non arriva la sua roccia */
    geo.forEach((q,i)=>{const o=ETA.indexOf(i),a=lim(p*ETA.length*1.05-o*.95);g.globalAlpha=lim(p*4);g.fillStyle='#F4F0E6';g.strokeStyle='#F4F0E6';g.lineWidth=1.2/k;g.fill(q,'evenodd');g.stroke(q);
      if(a>0){g.globalAlpha=a*(scelta<0||scelta===i?1:.18);g.fillStyle=g.strokeStyle=C.u[i][2];g.fill(q,'evenodd');g.stroke(q)}});
    g.globalAlpha=.55*lim(p*2-.6);g.strokeStyle='#16303B';g.lineWidth=.7/k;geo.forEach(q=>g.stroke(q))};
  const F=[[0,.01],[.05,.2],[.22,.38],[.4,.55]],finestra=$('carta'),stato=$('stato');
  const passo=()=>{giro=0;const y=scrollY,p=lim(y/(finestra.offsetTop-innerHeight*.25)),tot=lim(y/(document.documentElement.scrollHeight-innerHeight));
    piano.style.transform=`translate3d(${-(W-innerWidth)*(W-innerWidth>60?.25+.6*tot:.5)}px,${-(H-innerHeight)*tot}px,0)`;
    const gp=lim((p-.56)/.4),ch=p.toFixed(3)+scelta;if(ch===ultimo)return;
    ci.forEach((c,i)=>{const a=lim((p-F[i][0])/(F[i][1]-F[i][0]));c.style.opacity=i?a*(1-.45*gp):1});
    ombre.style.opacity=.62*lim((p-.48)/.2);cn.style.opacity=lim((p-.3)/.2);
    const qui=gp.toFixed(2)+scelta;if(qui!==passo.g){passo.g=qui;rocce(gp)}
    stato.textContent=scelta>=0?C.u[scelta][0]:gp>=1?'Carta geologica':gp>.02?'Arrivano le rocce':p>.48?'Curve ogni 25 m':p>.3?'Curve ogni 50 m':p>.1?'Curve ogni 100 m':'Curve ogni 200 m';ultimo=ch};
  const chiedi=()=>giro||=requestAnimationFrame(passo),tutto=()=>{const v=vw,h=H;prepara();if(v!==vw||h!==H)passo.g='';chiedi()};
  prepara();chiedi();addEventListener('scroll',chiedi,{passive:true});addEventListener('resize',tutto);
  document.fonts&&document.fonts.ready.then(()=>{vw=0;tutto()});
  /* legenda */
  const base=$('lTesto').textContent,voci=C.u.map((u,i)=>{const b=document.createElement('button');b.type='button';b.innerHTML=`<i style="background:${u[2]}"></i><span>${u[0]}</span>`;
    b.onclick=()=>scegli(scelta===i?-1:i);const l=document.createElement('li');l.append(b);$('voci').append(l);return b});
  function scegli(i){scelta=i;voci.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));$('lTesto').textContent=i<0?base:`${C.u[i][0]}. ${i===7?'Nati da eruzioni di età diverse, molto prima dell’Etna di oggi.':'Età: '+C.u[i][1]+'.'}`;chiedi()}
  voci.forEach(b=>b.setAttribute('aria-pressed',false));
  new IntersectionObserver(e=>{if(!e[0].isIntersecting&&scelta>=0)scegli(-1)}).observe(finestra);
  finestra.onclick=e=>{if(e.target.closest('.legenda'))return;const r=piano.getBoundingClientRect(),x=(e.clientX-r.left)/k,y=(e.clientY-r.top)/k,g=cg.getContext('2d');g.setTransform(1,0,0,1,0,0);
    const i=geo.findIndex(q=>g.isPointInPath(q,x,y,'evenodd'));scegli(i===scelta?-1:i)};
}

/* ---------- lo scavo ---------- */
{const R={
 suolo:['Suolo','#7A5233','È il primo blocco che rompi, sempre.','Un centimetro di suolo può richiedere secoli per formarsi: roccia sbriciolata, resti di piante e una quantità enorme di esseri viventi.'],
 arenaria:['Arenaria','#D9C07A','Sta sotto la sabbia dei deserti.','È proprio sabbia: sepolta, schiacciata e incollata dai minerali lasciati dall’acqua. Una spiaggia diventata pietra.'],
 calcare:['Calcare','#DAD3C0','C’è la calcite, il minerale di cui è fatto.','Nasce quasi sempre in mare, da gusci e scheletri accumulati sul fondo. Una montagna di calcare è stata un fondale.'],
 fossile:['Ammonite','#DAD3C0','I fossili sono ossa giganti sepolte nel deserto.','I più comuni sono gusci. Le ammoniti nuotavano nei mari dei dinosauri e sono sparite insieme a loro, 66 milioni di anni fa.'],
 argilla:['Argilla','#8FA0A8','La trovi sott’acqua e ci fai i mattoni.','Anche noi. I suoi granelli sono più piccoli di quattro millesimi di millimetro: si depositano solo dove l’acqua è ferma.'],
 carbone:['Carbone','#8FA0A8','È il primo minerale utile: serve per le torce.','Sono foreste paludose sepolte, molte vecchie circa 300 milioni di anni. Bruciarlo libera energia del Sole di allora.'],
 basalto:['Basalto','#4B4E54','Riempie certe zone del Nether.','È la lava fluida raffreddata, come quella dell’Etna. Forma la crosta sotto gli oceani: è la roccia vulcanica più diffusa del pianeta.'],
 ossidiana:['Ossidiana','#231B33','Nasce quando l’acqua tocca la lava.','È una lava ricca di silice raffreddata così in fretta da diventare vetro. Nella preistoria quella di Lipari viaggiava per tutto il Mediterraneo.'],
 ametista:['Ametista','#4B4E54','Cresce dentro i geodi, avvolti nel basalto.','Qui il gioco è preciso: i geodi si formano davvero nelle bolle di gas della lava. È quarzo, viola per un po’ di ferro e di radioattività naturale.'],
 ardesia:['Ardesia','#3E4A57','L’ardesia profonda comincia dove finisce la pietra normale.','Era argilla. Pressione e calore l’hanno trasformata in fogli sottili: ci hanno fatto tetti e lavagne di scuola.'],
 granito:['Granito','#B98A7C','Macchie rosa in mezzo alla pietra.','È magma che non è mai uscito. Si raffredda a chilometri di profondità, così piano che i cristalli crescono fino a vedersi a occhio nudo.'],
 oro:['Oro','#B98A7C','Si cerca in profondità, con il piccone di ferro.','Lo trasporta l’acqua bollente che circola nelle fratture. Quando si raffredda lo lascia lì, spesso insieme al quarzo.'],
 peridotite:['Peridotite','#5F7A3C','Non c’è. Peccato, perché il pianeta è fatto soprattutto di questo.','È la roccia del mantello, verde di olivina. Sotto i continenti comincia a decine di chilometri; il pozzo più profondo mai scavato si è fermato a 12.'],
 diamante:['Diamante','#5F7A3C','Sta in fondo, vicino alla roccia madre.','Anche quelli veri: nascono oltre 150 chilometri sotto di noi. A portarli su sono state eruzioni violentissime.']};
 const VENE={fossile:'#8A6B45',carbone:'#1B1D20',ametista:'#A673DB',oro:'#F2C531',diamante:'#7DE8E4'},TIPI=Object.keys(R);
 const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
 function trama(t,f){const c=document.createElement('canvas');c.width=c.height=16;const g=c.getContext('2d'),r=caso(TIPI.indexOf(t)*97+13),b=hex(R[t][1]),v=VENE[t],luce=[1.1,.84,.68][f];
  const centri=Array.from({length:5},()=>[2+r()*12,2+r()*12,1.1+r()*1.1]);
  for(let y=0;y<16;y++)for(let x=0;x<16;x++){let c=b,m=.9+r()*.2;
   if(t==='suolo'&&(f===0||y<3+(x*7%3)))c=[104,150,64];
   if(t==='arenaria'&&f)m*=y%5===4?.86:1;
   if(t==='ardesia')m*=(y+(x>>2))%4===0?.72:1;
   if(t==='granito'||t==='oro'){const q=r();c=q<.18?[70,60,62]:q<.42?[232,222,212]:b}
   if(t==='ossidiana'&&r()<.09)c=[104,78,150];
   if((t==='peridotite'||t==='diamante')&&r()<.25)c=[134,164,72];
   if(t==='basalto'&&r()<.1)m*=.7;
   if(t==='fossile'){const X=x-7.5,Y=y-7.5,d=Math.hypot(X,Y),a=Math.atan2(Y,X)/TAU;if(d<7.2&&((d/2.3-a)%1+1)%1<.42)c=hex(v)}
   else if(v&&centri.some(q=>Math.abs(q[0]-x)+Math.abs(q[1]-y)<q[2]+.8)){c=hex(v);m=.85+r()*.35}
   g.fillStyle=`rgb(${c.map(n=>lim(n*m*luce,0,255)|0)})`;g.fillRect(x,y,1,1)}
  return c}
 const T=Object.fromEntries(TIPI.map(t=>[t,[0,1,2].map(f=>trama(t,f))]));
 const N=6,Z=8;let B,trovate,volanti=[];
 const STR=[['suolo'],['arenaria'],['calcare','fossile',.3],['argilla','carbone',.3],['basalto','ametista',.2,'ossidiana',.2],['ardesia'],['granito','oro',.22],['peridotite','diamante',.25]];
 function semina(){const r=caso(Date.now()&65535);B=[];for(let z=0;z<Z;z++)for(let y=0;y<N;y++)for(let x=0;x<N;x++){const s=STR[z],q=r();B.push(s[2]&&q<s[2]?s[1]:s[4]&&q<s[2]+s[4]?s[3]:s[0])}trovate=new Set();volanti=[]}
 const a=(x,y,z)=>x<0||y<0||z<0||x>=N||y>=N||z>=Z?null:B[z*N*N+y*N+x];
 let A,K,X0,Y0;
 const facce=(x,y,z)=>{const s=X0+(x-y)*A,t=Y0+(x+y)*A/2+z*K,o=[];
  if(!a(x,y,z-1))o.push([0,A,A/2,-A,A/2,s,t]);if(!a(x,y+1,z))o.push([1,A,A/2,0,K,s-A,t+A/2]);if(!a(x+1,y,z))o.push([2,A,-A/2,0,K,s,t+A]);return o};
 const cubo=(g,t,fs)=>{for(const[f,p,q,r,s,e,h]of fs){g.save();g.transform(p/16,q/16,r/16,s/16,e,h);g.drawImage(T[t][f],0,0,16.15,16.15);g.restore()}};
 const S=scena($('blocchi'),(g,w,h,t,dt)=>{g.clearRect(0,0,w,h);g.imageSmoothingEnabled=false;
  for(let z=Z-1;z>=0;z--)for(let y=0;y<N;y++)for(let x=0;x<N;x++){const b=a(x,y,z);if(b)cubo(g,b,facce(x,y,z))}
  volanti=volanti.filter(v=>(v.e+=dt*2.2)<1);
  for(const v of volanti){const q=1-v.e,X=v.x+v.d*v.e*60,Y=v.y-Math.sin(v.e*2.6)*A*2.4,m=A*q;g.globalAlpha=lim(q*2);cubo(g,v.b,[[0,m,m/2,-m,m/2,X,Y],[1,m,m/2,0,m,X-m,Y+m/2],[2,m,-m/2,0,m,X,Y+m]]);g.globalAlpha=1}});
 S.nuova=(g,w,h)=>{A=Math.min(w/(2*N+.6),h/(N+Z*1.02+1.2));K=A*1.02;X0=w/2;Y0=(h-N*A-Z*K)/2};S.viva=()=>volanti.length>0;
 function mostra(t){$('rNome').textContent=R[t][0];$('rGioco').innerHTML=`<b>Nel gioco.</b> ${R[t][2]}`;$('rVero').innerHTML=`<b>Nella realtà.</b> ${R[t][3]}`}
 function segna(){$('rConta').textContent=trovate.size===TIPI.length?'Le hai trovate tutte. Hai l’occhio da geologo.':`Trovate ${trovate.size} su ${TIPI.length}`;
  $('trovate').replaceChildren(...TIPI.map(t=>{const l=document.createElement('li');if(trovate.has(t)){l.title=R[t][0];const c=document.createElement('canvas');c.width=c.height=16;c.getContext('2d').drawImage(T[t][1],0,0);l.append(c)}return l}))}
 function rompi(x,y,z){const b=a(x,y,z);if(!b)return;if(!fermo)volanti.push({b,x:X0+(x-y)*A,y:Y0+(x+y)*A/2+z*K,d:x-y||1,e:0});B[z*N*N+y*N+x]=null;trovate.add(b);mostra(b);segna();S.ridisegna();S.attiva()}
 $('blocchi').onclick=e=>{const r=e.target.getBoundingClientRect(),X=e.clientX-r.left,Y=e.clientY-r.top,candidati=[];
  for(let z=0;z<Z;z++)for(let y=N-1;y>=0;y--)for(let x=N-1;x>=0;x--)if(a(x,y,z))for(const[,p,q,c,s,o,h]of facce(x,y,z)){const d=p*s-q*c,u=((X-o)*s-(Y-h)*c)/d,v=(p*(Y-h)-q*(X-o))/d;if(u>=0&&u<1&&v>=0&&v<1){
candidati.push([x+y-z,x,y,z])}}
  candidati.sort((m,n)=>n[0]-m[0]);const c=candidati[0];if(c)rompi(c[1],c[2],c[3])};
 /* il bottone scende sempre nella stessa colonna davanti, poi passa alla successiva */
 $('scavaBtn').onclick=()=>{for(let d=2*N-2;d>=0;d--)for(let x=N-1;x>=0;x--){const y=d-x;if(y<0||y>=N)continue;for(let z=0;z<Z;z++)if(a(x,y,z))return rompi(x,y,z)}};
 $('rifai').onclick=()=>{semina();mostra('suolo');segna();S.ridisegna()};
 semina();mostra('suolo');segna()}

/* ---------- sezione sottile ---------- */
{const n=360,r=caso(77),id=new Uint16Array(n*n),G=150,P=[];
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
 S.viva=()=>!mano&&!fermo;$('ruota').oninput=e=>{mano=true;ang=+e.target.value;S.ridisegna()}}

/* ---------- vulcano ---------- */
{let visc=false,p=[],colata=0;const r=Math.random;
 const TXT=['Il magma dell’Etna è fluido: il gas esce facilmente e la lava scorre in lunghe colate. Spettacolare, e di solito ti lascia il tempo di spostarti.','Il magma viscoso intrappola il gas finché la pressione non spacca tutto: una colonna di cenere alta chilometri. Così il Vesuvio seppellì Pompei, nel 79 dopo Cristo.'];
 const S=scena($('vulcano'),(g,w,h,t,dt)=>{const cx=w*.5,cy=h*.36,bs=h*.68,sky=g.createLinearGradient(0,0,0,bs);sky.addColorStop(0,'#101d2b');sky.addColorStop(1,visc?'#5b4a4a':'#8b4a3a');g.fillStyle=sky;g.fillRect(0,0,w,h);
  const prof=(x)=>{const d=Math.abs(x-cx)/(w*.5),c=w*.045;return Math.abs(x-cx)<c?cy+6:cy+(bs-cy)*Math.pow(lim((Math.abs(x-cx)-c)/(w*.5-c)),visc?.72:.86)};
  // particelle dietro
  const q=visc?4:2;if(dt)for(let i=0;i<q;i++)if(visc)p.push({x:cx+(r()-.5)*w*.05,y:cy+4,vx:(r()-.5)*10,vy:-h*(.3+r()*.16),e:0,m:3.2+r()*1.6,s:4+r()*7});else if(r()<.8)p.push({x:cx+(r()-.5)*w*.03,y:cy,vx:(r()-.5)*w*.22,vy:-h*(.16+r()*.22),e:0,m:3,s:1.5+r()*2.5});
  p=p.filter(a=>a.e<a.m&&(visc||a.y<prof(a.x)+1));
  for(const a of p){a.e+=dt;if(visc){a.vy*=1-.62*dt;if(a.y<h*.2){a.vy*=1-2.6*dt;a.vx+=((a.x-cx)*.9+(r()-.5)*40)*dt}a.s+=dt*9;const k=a.e/a.m;g.fillStyle=`rgba(${190-90*k|0},${150-50*k|0},${135-35*k|0},${.34*(1-k)})`}else{a.vy+=h*.42*dt;g.fillStyle=a.e<.8?'#FFD86B':'#FF7B32'}a.x+=a.vx*dt;a.y+=a.vy*dt;g.beginPath();g.arc(a.x,a.y,a.s,0,TAU);g.fill()}
  // edificio a strati
  g.save();g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=3)g.lineTo(x,prof(x));g.lineTo(w,prof(w));g.lineTo(w,h);g.clip();
  const col=['#5d4038','#7a5140','#4b3a38','#86604a','#574240'];for(let i=0;i<9;i++){g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=4)g.lineTo(x,prof(x)+i*h*.036*(1-.5*Math.abs(x-cx)/w));g.lineTo(w,h);g.fillStyle=col[i%5];g.fill()}
  ['#9d8f74','#b7a684','#85806f','#6b6a64'].forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=8)g.lineTo(x,bs+i*h*.075+Math.sin(x/w*5+i)*4);g.lineTo(w,h);g.fill()});
  const b=1+.03*Math.sin(t*2),m=g.createRadialGradient(cx,h*.9,4,cx,h*.9,w*.3);m.addColorStop(0,visc?'#FF9A62':'#FFE38A');m.addColorStop(.6,visc?'#D0452B':'#FF7A2E');m.addColorStop(1,visc?'#8E2A22':'#C93A1E');g.fillStyle=m;
  g.beginPath();g.ellipse(cx,h*.91,w*.25*b,h*.085*b,0,0,TAU);g.fill();const c=w*(visc?.03:.017);g.beginPath();g.moveTo(cx-c*2.2,h*.86);g.quadraticCurveTo(cx-c,h*.7,cx-c,cy);g.lineTo(cx+c,cy);g.quadraticCurveTo(cx+c,h*.7,cx+c*2.2,h*.86);g.fill();
  g.fillStyle='rgba(255,255,255,.65)';for(let i=0;i<14;i++){const f=(i*.37+t*(visc?.05:.16))%1,y=h*.86-(h*.86-cy)*f;g.beginPath();g.arc(cx+Math.sin(i*9+t)*c*.6,y,1+f*(visc?4:2),0,TAU);g.fill()}g.restore();
  // colata
  if(!visc){colata=Math.min(1,colata+dt*.12);g.lineCap='round';for(const[d,l]of[[1,1],[-1,.55]]){const f=cx+d*w*(.04+.4*l*colata);g.beginPath();g.moveTo(cx,cy+4);for(let x=cx;d>0?x<f:x>f;x+=d*4)g.lineTo(x,prof(x)+1);g.strokeStyle='#C93A1E';g.lineWidth=8;g.stroke();g.strokeStyle='#FFB347';g.lineWidth=3;g.setLineDash([16,9]);g.lineDashOffset=-t*26;g.stroke();g.setLineDash([])}}});
 const imp=v=>{visc=v;p=[];colata=fermo?1:0;$('vTesto').textContent=TXT[+v];for(const[i,s]of[['vFluido',!v],['vViscoso',v]]){$(i).setAttribute('aria-pressed',s);$(i).classList.toggle('vuoto',!s)}if(fermo)for(let i=0;i<90;i++)S.ridisegna(.04);S.ridisegna();S.attiva()};
 if(fermo)S.nuova=()=>setTimeout(()=>{if(!p.length)imp(visc)});
 S.viva=()=>!fermo;$('vFluido').onclick=()=>imp(false);$('vViscoso').onclick=()=>imp(true);imp(false)}

/* ---------- faglia e sismografo ---------- */
{let ini=-1,rig=.25,da=.25,a=.25;const DUR=7;
 const S=scena($('sisma'),(g,w,h,t)=>{const e=ini<0?99:t-ini,sc=e<1?Math.sin(e*60)*4*(1-e):0;if(ini>=0)rig=da+(a-da)*lim(e*2.5);
  g.fillStyle='#CFE0E4';g.fillRect(0,0,w,h);const su=h*.24,giu=h*.72,ix=w*.4,iy=h*.5,sl=rig*h*.16,fx=y=>w*.5-(y-su)*.42;
  const strati=[['#7E9A55',.02],['#E2C98D',.12],['#C98F52',.1],['#9FB3B8',.12],['#B9574A',.08],['#7F7368',.3]];
  for(const lato of[0,1]){g.save();g.beginPath();if(lato){g.moveTo(fx(0),0);g.lineTo(w,0);g.lineTo(w,giu);g.lineTo(fx(giu),giu)}else{g.moveTo(0,0);g.lineTo(fx(0),0);g.lineTo(fx(giu),giu);g.lineTo(0,giu)}g.clip();
   let y=su+(lato?sl:0)+sc*(lato?1:-1);for(const[c,d]of strati){g.fillStyle=c;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=6)g.lineTo(x,y+Math.sin(x/w*4)*5);g.lineTo(w,h);g.fill();y+=d*h}g.restore()}
  g.strokeStyle='#16303B';g.lineWidth=2.5;g.beginPath();g.moveTo(fx(su-2),su-2);g.lineTo(fx(giu),giu);g.stroke();
  const sx=w*.84,sy=su+sl-2,dist=Math.hypot(sx-ix,sy-iy),vp=dist/1.3,vs=dist/2.6;
  if(e<DUR){g.save();g.beginPath();g.rect(0,su,w,giu-su);g.clip();for(const[v,c,l]of[[vp,'#17605C',3],[vs,'#B93A28',6]])for(let i=0;i<3;i++){const R=v*e-i*13;if(R>0){g.globalAlpha=lim(1.15-R/(w*1.1))*(1-i*.28);g.strokeStyle=c;g.lineWidth=l;g.beginPath();g.arc(ix,iy,R,0,TAU);g.stroke()}}g.restore()}
  g.fillStyle='#B93A28';g.beginPath();for(let i=0;i<10;i++){const r=i%2?5:12,z=i*TAU/10-TAU/4;g.lineTo(ix+Math.cos(z)*r,iy+Math.sin(z)*r)}g.fill();
  const tr=e>1.3&&e<5?Math.sin(e*40)*(e>2.6?3:1):0;g.fillStyle='#16303B';g.fillRect(sx-15+tr,sy-20,30,22);g.beginPath();g.moveTo(sx-20+tr,sy-20);g.lineTo(sx+tr,sy-36);g.lineTo(sx+20+tr,sy-20);g.fill();
  g.fillStyle='#FBF9F3';g.fillRect(0,giu,w,h-giu);const m=(giu+h)/2+6;g.strokeStyle='#16303B';g.lineWidth=1.6;g.beginPath();const fin=ini<0?0:Math.min(e,DUR);
  for(let x=0;x<=w*lim(fin/DUR);x++){const s=x/w*DUR,A=s<1.3?.5:s<2.6?9*Math.exp(-(s-1.3)*.9):h*.095*Math.exp(-(s-2.6)*.75)+2;g.lineTo(x,m+A*Math.sin(s*31)*Math.cos(s*17+1))}if(!fin){g.moveTo(0,m);g.lineTo(w,m)}g.stroke();
  g.font='700 17px Poppins,sans-serif';if(fin>1.3){g.fillStyle='#17605C';g.fillText('P',w*1.3/DUR+4,giu+22)}if(fin>2.6){g.fillStyle='#B93A28';g.fillText('S',w*2.6/DUR+4,giu+22)}},false);
 S.viva=()=>ini>=0&&S.t-ini<DUR+.1;
 $('scossa').onclick=()=>{da=rig>.95?.1:rig;a=da+.3;if(fermo){rig=a;da=a;S.t=100;ini=S.t-DUR;S.ridisegna()}else{ini=S.t;S.attiva()}}}

/* ---------- la spirale del tempo ---------- */
{const E=[[4540,'1 gennaio','Nasce la Terra, da polveri e rocce che girano intorno al Sole.'],[3500,'25 marzo','Le prime tracce sicure di vita: microbi, in fondo al mare.'],[2400,'21 giugno','L’aria comincia a riempirsi di ossigeno, prodotto da batteri.'],[539,'18 novembre','Nei mari esplodono le forme animali: gusci, zampe, occhi.'],[233,'13 dicembre','Arrivano i primi dinosauri.'],[66,'26 dicembre','Un asteroide cade in Messico e i grandi dinosauri spariscono. A Gubbio lo racconta una riga sottile di argilla.'],[15,'30 dicembre','In un mare caldo si depositano i calcari della carta qui dietro.'],[.3,'31 dicembre, ore 23:25','Compare la nostra specie.'],[.0045,'31 dicembre, mezzo minuto a mezzanotte','Gli Egizi costruiscono le piramidi. Tutta la storia che studi a scuola sta qui.']];
 const GIRI=3.6,EO=[[4540,'#7d3a30'],[4031,'#a65a3a'],[2500,'#c9924a'],[539,'#6FA287'],[252,'#4f9bb0'],[66,'#F2DC8C']];let qui=0,meta=0;
 const S=scena($('tempo'),(g,w,h,t,dt)=>{qui+=(meta-qui)*(fermo||!dt?(fermo?1:0):1-Math.exp(-dt*4));g.fillStyle='#16303B';g.fillRect(0,0,w,h);const R=Math.min(w,h)*.455,b=Math.log(13)/(GIRI*TAU),cx=w*.5,cy=h*.515;
  const P=(f,l)=>{const a=f*GIRI*TAU,r=R*Math.exp(b*(a-GIRI*TAU))*l,z=a-GIRI*TAU-.5;return[cx+Math.cos(z)*r,cy+Math.sin(z)*r]},in_=Math.exp(-b*TAU)*1.0;
  const n=460;for(let i=0;i<n;i++){const f=i/n,f2=(i+1.4)/n,ma=4540*(1-f);let c=EO[0][1];for(const e of EO)if(ma<=e[0])c=e[1];g.globalAlpha=f<=qui+.002?1:.2;g.fillStyle=c;g.beginPath();g.moveTo(...P(f,1));g.lineTo(...P(f2,1));g.lineTo(...P(f2,in_));g.lineTo(...P(f,in_));g.fill()}
  g.globalAlpha=1;g.strokeStyle='rgba(22,48,59,.5)';for(let i=1;i<84;i++){const f=i/84,A=P(f,1),B=P(f-.006,in_),M=P(f+.004,(1+in_)/2);g.lineWidth=.6+f*2.2;g.beginPath();g.moveTo(...A);g.quadraticCurveTo(...M,...B);g.stroke()}
  g.strokeStyle='#F4F0E6';g.lineWidth=2;g.beginPath();for(let i=0;i<=500;i++)g.lineTo(...P(i/500,1));g.stroke();
  E.forEach(e=>{const[x,y]=P(1-e[0]/4540,1);g.fillStyle='#F4F0E6';g.beginPath();g.arc(x,y,3.5,0,TAU);g.fill()});
  const[x,y]=P(qui,1),pu=fermo?0:Math.sin(t*4)*2;g.fillStyle='#B93A28';g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(x,y,10+pu,0,TAU);g.fill();g.stroke()});
 S.viva=()=>!fermo;const metti=i=>{meta=1-E[i][0]/4540;$('tData').textContent=E[i][1];$('tCosa').textContent=E[i][2];$('tScorri').setAttribute('aria-valuetext',E[i][1]);if(fermo)S.ridisegna()};$('tScorri').oninput=e=>metti(+e.target.value);metti(0)}

/* ---------- grotta ---------- */
{let f=.25;const r=caso(5),ST=Array.from({length:17},(_,i)=>({x:(i+.5+(r()-.5)*.7)/17,v:.3+r()*.7,l:.5+r()*.8,t:r()*3}));ST[8]={x:.52,v:1.12,l:1.5,t:0};
 const S=scena($('grotta'),(g,w,h,t)=>{const s=g.createRadialGradient(w*.52,h*.55,10,w*.52,h*.55,w*.75);s.addColorStop(0,'#C98B4E');s.addColorStop(.5,'#6a4630');s.addColorStop(1,'#1d1716');g.fillStyle=s;g.fillRect(0,0,w,h);
  const so=x=>h*(.17+.05*Math.sin(x*7)+.025*Math.sin(x*19)),pa=x=>h*(.83+.035*Math.sin(x*6+2)+.015*Math.sin(x*21));
  g.fillStyle='rgba(50,33,26,.55)';for(let i=0;i<26;i++){const x=(i*.618%1)*w,l=h*(.08+.1*(i*.37%1)),q=i%2;g.beginPath();const y=q?0:h;g.moveTo(x-16,y);g.lineTo(x,q?h*.2+l:h*.8-l);g.lineTo(x+16,y);g.fill()}
  for(const a of ST){const x=a.x*w,y0=so(a.x),y1=pa(a.x),sp=y1-y0,L=Math.min(sp*.62,sp*.62*a.v*f),M=Math.min(sp*.4,sp*.38*a.v*f),la=(4+13*a.l*Math.sqrt(f))*w/480;
   const gr=g.createLinearGradient(x-la,0,x+la,0);gr.addColorStop(0,'#8d6a49');gr.addColorStop(.4,'#F2DDB4');gr.addColorStop(1,'#7a5638');g.fillStyle=gr;const un=L+M>=sp-2;
   g.beginPath();g.moveTo(x-la,y0-8);g.quadraticCurveTo(x-la*.3,y0+L*.5,x-(un?la*.45:1.2),y0+L);g.lineTo(x+(un?la*.45:1.2),y0+L);g.quadraticCurveTo(x+la*.3,y0+L*.5,x+la,y0-8);g.fill();
   g.beginPath();g.moveTo(x-la*1.25,y1+8);g.quadraticCurveTo(x-la*.5,y1-M*.6,x-la*(un?.45:.34),y1-M);g.quadraticCurveTo(x,y1-M-4,x+la*(un?.45:.34),y1-M);g.quadraticCurveTo(x+la*.5,y1-M*.6,x+la*1.25,y1+8);g.fill();
   if(!un&&!fermo){const T=(t*.55+a.t)%3;if(T<1){g.fillStyle='#CFEAF2';const y=y0+L+(sp-L-M)*T*T;g.beginPath();g.ellipse(x,y,2,3.6,0,0,TAU);g.fill()}else if(T<1.3){g.strokeStyle=`rgba(207,234,242,${(1.3-T)*3})`;g.lineWidth=1.5;g.beginPath();g.ellipse(x,y1-M,(T-1)*50,(T-1)*16,0,0,TAU);g.stroke()}}}
  g.fillStyle='#241a17';g.beginPath();g.moveTo(0,0);for(let x=0;x<=1;x+=.01)g.lineTo(x*w,so(x));g.lineTo(w,0);g.fill();g.beginPath();g.moveTo(0,h);for(let x=0;x<=1.001;x+=.01)g.lineTo(x*w,pa(x));g.lineTo(w,h);g.fill();
  const oy=pa(.13);g.fillStyle='#F4F0E6';g.beginPath();g.arc(w*.13,oy-h*.062,h*.0115,0,TAU);g.fill();g.fillRect(w*.13-h*.01,oy-h*.05,h*.02,h*.03);g.fillRect(w*.13-h*.009,oy-h*.022,h*.007,h*.024);g.fillRect(w*.13+h*.002,oy-h*.022,h*.007,h*.024)});
 S.viva=()=>!fermo;const metti=v=>{f=v/100;$('gAnni').textContent=`Dopo ${(v*1000).toLocaleString('it-IT')} anni`;S.ridisegna()};$('gScorri').oninput=e=>metti(+e.target.value);metti(25)}

/* ---------- il pozzo ---------- */
{const L=[['Argilla','#7C93B8',0,.2,22,.05],['Calcare','#DCCBA4',.2,.36,12,.07],['Marna','#6FA287',.36,.52,17,.08],['Arenaria','#F2DC8C',.52,.7,44,.9],['Argilla','#7C93B8',.7,.84,20,.16],['Calcare','#DCCBA4',.84,1.01,11,.1]];
 const N=420,r=caso(31),D=[];let a=20,b=.05;for(let i=0;i<N;i++){const f=i/N,l=L.find(q=>f>=q[2]&&f<q[3]);a+=(l[4]-a)*.13+(r()-.5)*5;b+=(l[5]*(l[5]>.5?1-.55*(f-.52)/.18:1)-b)*.11+(r()-.5)*.03;D.push([lim(a/56),lim(b,.01,.97)])}
 let p=fermo?1:0;
 const S=scena($('log'),(g,w,h,t,dt)=>{p+=dt*.055;if(p>1.18)p=0;const f=lim(p),T=h*.19,y1=h-10,Y=q=>T+(y1-T)*q,X=[0,w*.3,w*.5,w*.75,w];g.fillStyle='#FBF9F3';g.fillRect(0,0,w,h);
  g.fillStyle='#DCE9EC';g.fillRect(0,0,X[1],T);for(const[,c,u,v]of L){g.fillStyle=c;g.fillRect(0,Y(u),X[1],Y(Math.min(1,v))-Y(u)+1)}
  const cx=X[1]/2,fy=Y(f);g.fillStyle='#6d5a48';g.fillRect(cx-9,T,18,fy-T);
  g.fillStyle='#EFE3C6';if(!fermo)for(let i=0;i<46;i++){const q=(i*.137+t*.35)%1,y=fy-(fy-T)*q,d=i%2?6.5:-6.5,l=L.find(z=>f-.001>=z[2]&&f-.001<z[3])||L[5];g.fillStyle=l[1];g.fillRect(cx+d-1.5+Math.sin(i+t*5),y,3,3)}
  g.fillStyle='#16303B';g.fillRect(cx-2.5,T-h*.13,5,fy-T+h*.13);g.beginPath();g.moveTo(cx-10,fy-7);g.lineTo(cx+10,fy-7);g.lineTo(cx+(Math.sin(t*22)*4),fy+7);g.fill();
  g.strokeStyle='#16303B';g.lineWidth=2;g.beginPath();g.moveTo(cx-24,T);g.lineTo(cx-7,T-h*.15);g.lineTo(cx+7,T-h*.15);g.lineTo(cx+24,T);for(let i=0;i<4;i++){const u=i/4,v=(i+1)/4,s=i%2?1:-1;g.moveTo(cx+s*(24-17*u),T-h*.15*u);g.lineTo(cx-s*(24-17*v),T-h*.15*v)}g.moveTo(0,T);g.lineTo(X[1],T);g.stroke();
  // tracce
  g.strokeStyle='#DDD5C3';g.lineWidth=1;for(let i=0;i<=10;i++){g.beginPath();g.moveTo(X[1],Y(i/10));g.lineTo(w,Y(i/10));g.stroke()}
  for(const[n,c,u,v]of L){if(f<=u)continue;const e=Math.min(f,v);g.fillStyle=c;g.fillRect(X[1],Y(u),X[2]-X[1],Y(e)-Y(u));if(f>u+.06){g.fillStyle='#16303B';g.font='700 14px Poppins,sans-serif';g.textAlign='center';g.fillText(n,(X[1]+X[2])/2,Y((u+Math.min(1,v))/2)+5)}}
  const m=Math.floor(f*(N-1)),cur=(k,x,l,c,pieno)=>{g.beginPath();g.moveTo(x,Y(0));for(let i=0;i<=m;i++)g.lineTo(x+l*D[i][k],Y(i/(N-1)));if(pieno){g.lineTo(x,Y(m/(N-1)));g.fillStyle=pieno;g.fill()}else{g.strokeStyle=c;g.lineWidth=2;g.stroke()}};
  cur(0,X[2],X[3]-X[2],'#17605C');cur(1,X[3],w-X[3],'','rgba(185,58,40,.25)');cur(1,X[3],w-X[3],'#B93A28');
  g.strokeStyle='#16303B';g.lineWidth=1.3;for(const x of X.slice(1,4)){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()}
  g.textAlign='center';g.font='700 15px Poppins,sans-serif';g.fillStyle='#16303B';g.fillText('Roccia',(X[1]+X[2])/2,T-28);g.fillStyle='#17605C';g.fillText('Velocità',(X[2]+X[3])/2,T-28);g.fillStyle='#B93A28';g.fillText('Gas',(X[3]+w)/2,T-28);
  g.fillStyle='#16303B';g.font="500 14px 'IBM Plex Mono',monospace";g.fillText((2000+f*600|0)+' m',(X[1]+X[2])/2,T-8);
  if(f>.56){g.fillStyle='#B93A28';g.font='700 15px Poppins,sans-serif';g.textAlign='right';g.fillText('Gas!',w-8,Y(.5))}});
 S.viva=()=>!fermo}
})();
