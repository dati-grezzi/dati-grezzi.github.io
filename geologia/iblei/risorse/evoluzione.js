// Evoluzione dell'altopiano ibleo: rilievo 3D in WebGL2, senza librerie.
// avvia(dati, elementi) -> {tempo(t), vista(nome), gioca(bool)}
window.evoluzione=async(D,$)=>{
const{w,h,p,eta,ta,ra,x0,y1}=D,N=w*h,cv=$.tela;
const gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!gl)throw Error('webgl2');
// --- dati: differenze compresse
const B=new Uint8Array(await new Response(new Blob([Uint8Array.from(atob(D.b),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());
const u16=o=>{const r=new Float32Array(N);for(let y=0,i=0;y<h;y++)for(let x=0,v=0;x<w;x++,i++){const k=B[o+i]<<8|B[o+N+i];v+=(k>>>1)^-(k&1);r[i]=v}return r},u8=o=>{const r=new Uint8Array(N);for(let y=0,i=0;y<h;y++)for(let x=0,v=0;x<w;x++,i++)r[i]=v=(v+B[o+i])&255;return r};
const z=u16(0).map(v=>(v-400)/2),d=u16(2*N).map(v=>v/2),on=u8(4*N),fi=u8(5*N),te=u8(6*N),T1=new Float32Array(N*4),T2=new Uint8Array(N*4);
for(let i=0;i<N;i++){T1[4*i]=z[i]/1e3;T1[4*i+1]=d[i]/1e3;T1[4*i+2]=on[i]/255;T2[4*i]=fi[i];T2[4*i+1]=te[i]}
const tasso=y=>y<ta[1]?ra[0]+(ra[1]-ra[0])*Math.max(0,y-ta[0])/(ta[1]-ta[0]):ra[1]+(ra[2]-ra[1])*Math.min(1,(y-ta[1])/(ta[2]-ta[1]));
const LX=w*p/1e3,LZ=h*p/1e3,EX=5,lis=(a,b,v)=>{v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v)};
// la stessa formula e' anche nello shader
const quota=(i,t)=>{const y=y1/1e3-((i/w|0)+.5)*p/1e3,a=z[i]+d[i]-tasso(y)*eta*(1-t),o=on[i]/255,f=lis(0,1,(t-o)/Math.max(.02,Math.min(.42,1-o)));return Math.max(a-d[i]*f,Math.min(a,4))};
const cella=(X,Y)=>Math.min(h-1,Math.max(0,(y1-Y)/p|0))*w+Math.min(w-1,Math.max(0,(X-x0)/p|0));
// --- shader
const COM=`#version 300 es
precision highp float;precision highp sampler2D;
uniform sampler2D A,M;uniform float t;uniform vec2 L;const float EX=${EX.toFixed(1)};
float sale(float v){float y=${(y1/1e3).toFixed(3)}-v*L.y;float r=y<${ta[1].toFixed(1)}?mix(${ra[0].toFixed(3)},${ra[1].toFixed(3)},clamp((y-${ta[0].toFixed(1)})/${(ta[1]-ta[0]).toFixed(1)},0.,1.)):mix(${ra[1].toFixed(3)},${ra[2].toFixed(3)},clamp((y-${ta[1].toFixed(1)})/${(ta[2]-ta[1]).toFixed(1)},0.,1.));return r*${(eta/1e3).toFixed(3)};}
float scavo(vec4 a,float t){return smoothstep(0.,1.,(t-a.b)/max(.02,min(.42,1.-a.b)));}
float alt(vec2 u){vec4 a=texture(A,u);float s=a.r+a.g-sale(u.y)*(1.-t);return max(s-a.g*scavo(a,t),min(s,.004));}
`;
const VS=COM+`layout(location=0)in vec3 q;uniform mat4 V;out vec2 u;out vec3 P;out float muro;
void main(){u=q.xy;muro=q.z;float y=alt(u);float b=-1.25+sale(u.y)*t;float a=max(y,0.);P=vec3((u.x-.5)*L.x,(q.z>1.5?b:a)*EX,(u.y-.5)*L.y);gl_Position=V*vec4(P,1.);}`;
const FS=COM+`in vec2 u;in vec3 P;in float muro;out vec4 O;uniform vec3 occhio;uniform float ombre,ter;uniform vec2 px;
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
const vec3 S=normalize(vec3(-.62,.62,.48));
void main(){vec3 c;vec3 vi=normalize(occhio-P);float di=length(occhio-P);
 if(muro>.5){float y=P.y/EX,g=alt(u);
  if(g<0.&&y>g){c=mix(vec3(.16,.42,.52),vec3(.45,.70,.74),clamp(1.+y*5.,0.,1.));}
  else{float s=y-sale(u.y)*t+.012*sin((u.x+u.y)*19.)+.006*sin((u.x-u.y)*47.);float k=s*9.;float b=floor(k);c=mix(vec3(.83,.74,.56),vec3(.55,.42,.29),hs(vec2(b,3.)));c*=.93+.07*smoothstep(0.,.10,abs(fract(k)-.5)*2.-.0);c*=.94+.1*no(vec2((u.x+u.y)*260.,s*420.));c*=abs(u.y-1.)<.001?.96:.78;c=mix(c,c*.72,clamp((g-y)*.9,0.,1.));}
  O=vec4(pow(c,vec3(.96)),1);return;}
 vec2 e=px;float y=alt(u),l=alt(u-vec2(e.x,0)),r=alt(u+vec2(e.x,0)),n=alt(u-vec2(0,e.y)),s=alt(u+vec2(0,e.y));
 if(y<0.){float pr=-y;c=mix(vec3(.50,.76,.77),vec3(.17,.43,.55),smoothstep(0.,.10,pr));c=mix(c,vec3(.09,.29,.42),smoothstep(.08,.5,pr));
  float a=no(P.xz*3.+t*40.)*.5+no(P.xz*9.-t*70.)*.5;vec3 N=normalize(vec3((a-.5)*.16,1,(a-.5)*.12));c+=.30*pow(max(dot(reflect(-S,N),vi),0.),40.);c+=.05*(a-.5);c=mix(c,vec3(.93,.97,.95),.75*smoothstep(.0045,.0,pr));}
 else{float d2=2.*${(p/1e3).toFixed(3)};vec2 g=vec2(r-l,s-n)/d2;float pe=length(g);vec3 N=normalize(vec3(-g.x*EX,1.,-g.y*EX));
  float k=4.5;float me=(alt(u-vec2(e.x*k,0))+alt(u+vec2(e.x*k,0))+alt(u-vec2(0,e.y*k))+alt(u+vec2(0,e.y*k)))*.25;float cav=clamp((me-y)*16.,-1.,1.);
  float v=no(P.xz*1.3)*.6+no(P.xz*5.)*.4;
  vec3 pia=mix(vec3(.66,.64,.42),vec3(.50,.54,.33),v);pia=mix(vec3(.80,.74,.54),pia,smoothstep(0.,.16,y));pia=mix(pia,vec3(.47,.50,.33),smoothstep(.45,.85,y));
  vec3 roc=mix(vec3(.93,.88,.77),vec3(.80,.71,.57),no(vec2(y*150.,P.x*.6)));c=mix(pia,roc,smoothstep(.13,.34,pe+.05*(v-.5)));
  c=mix(c,vec3(.33,.43,.25),.75*smoothstep(.10,.7,cav)*smoothstep(.45,.15,pe));
  vec4 m=texture(M,u),a=texture(A,u);
  if(ter>0.)c=mix(c,vec3(.93,.49,.16),ter*.55*smoothstep(.35,.65,m.g)*smoothstep(.0,.012,y));
  float f=scavo(a,t),fa=f*(1.-f)*4.;c=mix(c,vec3(.80,.22,.12),.72*fa*smoothstep(.015,.07,a.g)*smoothstep(.0,.3,cav+.12));
  float om=1.;if(ombre>0.){vec2 pa=S.xz/L;float hh=y*EX;for(int i=1;i<=18;i++){float q=.075*float(i)*(1.+float(i)*.10);vec2 w=u+pa*q;if(w.x<0.||w.y<0.||w.x>1.||w.y>1.)break;om=min(om,clamp(1.-(alt(w)*EX-hh-S.y*q)*7.,0.,1.));}}
  float lu=max(dot(N,S),0.)*om;c*=vec3(.50,.54,.61)*(.66+.34*N.y)*(1.-.35*max(cav,0.))+vec3(1.0,.94,.82)*lu*.90;
  float ri=smoothstep(.10,.42,m.r)*smoothstep(-.05,.10,t-a.b*.55);c=mix(c,vec3(.13,.42,.60)*(.75+.4*lu),.88*ri);
  c=mix(c,vec3(.93,.90,.80),.6*smoothstep(.0032,.0,y));}
 c=mix(c,vec3(.86,.91,.93),.30*smoothstep(45.,120.,di));O=vec4(pow(clamp(c,0.,1.),vec3(.92)),1);}`;
const CVS=`#version 300 es
out vec2 k;void main(){k=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;gl_Position=vec4(k*2.-1.,.9999,1);}`,CFS=`#version 300 es
precision mediump float;in vec2 k;out vec4 O;void main(){O=vec4(mix(vec3(.955,.94,.90),vec3(.74,.85,.90),smoothstep(.15,1.,k.y)),1);}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o},pg=(a,b)=>{const o=gl.createProgram();gl.attachShader(o,sh(gl.VERTEX_SHADER,a));gl.attachShader(o,sh(gl.FRAGMENT_SHADER,b));gl.linkProgram(o);if(!gl.getProgramParameter(o,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(o));return o};
const PR=pg(VS,FS),CI=pg(CVS,CFS),U=Object.fromEntries(['A','M','t','L','V','occhio','ombre','ter','px'].map(n=>[n,gl.getUniformLocation(PR,n)]));
const tex=(u,f,i,y,a)=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,f,w,h,0,i,y,a);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v)};
tex(0,gl.RGBA16F,gl.RGBA,gl.FLOAT,T1);tex(1,gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,T2);
// --- maglia: superficie + quattro pareti
const passo=matchMedia('(pointer:fine)').matches&&innerWidth>900?1.34:2,mx=Math.round(w/passo),my=Math.round(h/passo),VX=[],IX=[];
for(let j=0;j<=my;j++)for(let i=0;i<=mx;i++)VX.push(i/mx,j/my,0);
for(let j=0;j<my;j++)for(let i=0;i<mx;i++){const a=j*(mx+1)+i,b=a+mx+1;IX.push(a,b,a+1,a+1,b,b+1)}
for(const[n,f]of[[mx,i=>[i/mx,1]],[mx,i=>[i/mx,0]],[my,i=>[0,i/my]],[my,i=>[1,i/my]]]){const o=VX.length/3;for(let i=0;i<=n;i++)VX.push(...f(i),1,...f(i),2);for(let i=0;i<n;i++){const a=o+2*i;IX.push(a,a+1,a+2,a+2,a+1,a+3)}}
const va=gl.createVertexArray();gl.bindVertexArray(va);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(VX),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(IX),gl.STATIC_DRAW);const NI=IX.length,vu=gl.createVertexArray();gl.enable(gl.DEPTH_TEST);
// --- camera
const qui=(X,Y)=>[(X-x0)/1e3-LX/2,(y1-Y)/1e3-LZ/2],VI={tutto:{c:[-.5,1],r:75,g:.72,a:.55},cava:{c:qui(508600,4092100),r:19,g:1.02,a:.50},anapo:{c:qui(501800,4110300),r:17,g:1.12,a:.66}};
let C={x:-.5,z:1,y:-3.6,r:75,g:.72,a:.55},vm='tutto',dg=0,da=0,t=0,W=1,H=1,ql=1,ter=1;
const mul=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)o[i*4+j]+=b[i*4+k]*a[k*4+j];return o};
let MV;const vista=()=>{const g=C.g+dg,a=Math.min(1.35,Math.max(.2,C.a+da)),r=C.r*(vm==='tutto'?Math.max(1,1.2/(W/H)):Math.max(1,1.2/(W/H))),E=[C.x+r*Math.cos(a)*Math.sin(g),C.y+r*Math.sin(a),C.z+r*Math.cos(a)*Math.cos(g)];
 const f=[C.x-E[0],C.y-E[1],C.z-E[2]],n=Math.hypot(...f);for(let i=0;i<3;i++)f[i]/=n;const s=[-f[2],0,f[0]],q=Math.hypot(s[0],s[2]);s[0]/=q;s[2]/=q;const v=[s[1]*f[2]-s[2]*f[1],s[2]*f[0]-s[0]*f[2],s[0]*f[1]-s[1]*f[0]],dt=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
 const Q=new Float32Array([s[0],v[0],-f[0],0,s[1],v[1],-f[1],0,s[2],v[2],-f[2],0,-dt(s,E),-dt(v,E),dt(f,E),1]),F=1/Math.tan(.33),a1=2,b1=260;MV=mul(new Float32Array([F/(W/H),0,0,0,0,F,0,0,0,0,(a1+b1)/(a1-b1),-1,0,0,2*a1*b1/(a1-b1),0]),Q);return E};
const prj=(x,y,Z)=>{const o=[0,1,2,3].map(i=>MV[i]*x+MV[4+i]*y+MV[8+i]*Z+MV[12+i]);return[(o[0]/o[3]*.5+.5)*W,(.5-o[1]/o[3]*.5)*H,o[3]]};
const LU=[['Siracusa',525000,4102300],['Noto',506300,4083000],['Avola',512100,4085100],['Floridia',513700,4104400],['Palazzolo',491500,4101900],['Pantalica',502700,4110800,1],['Cava Grande',509000,4091900,1]].map(l=>{const e=document.createElement('span');e.textContent=l[0];if(l[3])e.className='v';$.nomi.append(e);return{e,i:cella(l[1],l[2]),q:qui(l[1],l[2]),v:l[3]}});
const PC=[['Nord',LX/2,-LZ/2],['Sud',LX/2,LZ/2]].map(l=>{const e=document.createElement('span');e.textContent=l[0];e.className='c';$.nomi.append(e);return{e,l}});
const disegna=()=>{const d=Math.min(2,devicePixelRatio||1)*ql,w2=Math.round(W*d),h2=Math.round(H*d);if(cv.width!==w2||cv.height!==h2){cv.width=w2;cv.height=h2}gl.viewport(0,0,w2,h2);const E=vista();gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
 gl.depthMask(false);gl.useProgram(CI);gl.bindVertexArray(vu);gl.drawArrays(gl.TRIANGLES,0,3);gl.depthMask(true);
 gl.useProgram(PR);gl.bindVertexArray(va);gl.uniform1i(U.A,0);gl.uniform1i(U.M,1);gl.uniform1f(U.t,t);gl.uniform2f(U.L,LX,LZ);gl.uniform2f(U.px,1/w,1/h);gl.uniformMatrix4fv(U.V,false,MV);gl.uniform3fv(U.occhio,E);gl.uniform1f(U.ombre,ql>.55?1:0);gl.uniform1f(U.ter,ter);gl.drawElements(gl.TRIANGLES,NI,gl.UNSIGNED_INT,0);
 const pre=[];for(const o of LU){const y=quota(o.i,t),q=prj(o.q[0],Math.max(0,y)*EX/1e3+.35,o.q[1]),lar=o.e.textContent.length*5.2,ok=y>0&&q[0]>lar+6&&q[0]<W-lar-6&&q[1]>30&&q[1]<H-8&&(vm!=='tutto'||W>560||o.v||/Sir|Noto|Pal/.test(o.e.textContent))&&!pre.some(r=>Math.abs(r[0]-q[0])<lar+r[2]&&Math.abs(r[1]-q[1])<24);o.e.style.opacity=ok?1:0;if(ok){pre.push([q[0],q[1],lar]);o.e.style.transform=`translate(${q[0].toFixed(1)}px,${q[1].toFixed(1)}px) translate(-50%,-100%)`}}
 for(const{e,l}of PC){const b=(l[0]==='Nord'?-1.25+tasso(4115)*.85*t:-1.25+tasso(4077)*.85*t)*EX,q=prj(l[1],b,l[2]);e.style.opacity=vm==='tutto'&&q[0]>20&&q[0]<W-20?1:0;e.style.transform=`translate(${Math.min(W-28,Math.max(24,q[0])).toFixed(1)}px,${Math.min(H-26,q[1]+4).toFixed(1)}px) translate(-50%,0)`}
 $.ora?.(t,{cava:prof(CA,t),anapo:prof(AN,t)})};
// profondita' dei due canyon: quanto e' stato scavato nel punto piu' inciso
const piu=(X,Y)=>{let b=cella(X,Y);for(let j=-14;j<=14;j++)for(let i=-14;i<=14;i++){const k=cella(X+i*p,Y+j*p);if(d[k]>d[b])b=k}return b},CA=piu(509000,4091900),AN=piu(502900,4110700),prof=(i,t)=>{const y=y1/1e3-((i/w|0)+.5)*p/1e3,a=z[i]+d[i]-tasso(y)*eta*(1-t);return Math.max(0,a-quota(i,t))};
// --- movimento
let gio=false,vis=false,raf=0,ul=0,fer=0,len=0,nl=0;const DUR=21000,FINE=5500;
const mis=()=>{W=cv.clientWidth;H=cv.clientHeight;chiedi()},chiedi=()=>{if(!raf&&vis)raf=requestAnimationFrame(giro)};
const giro=o=>{raf=0;const dt=Math.min(80,o-ul||16);ul=o;let an=false;
 if(gio){if(t<1)t=Math.min(1,t+dt/DUR);else if((fer+=dt)>FINE){fer=0;t=0}if(!tr)dg+=dt*.000022*Math.cos(o/9000);an=true}
 const v=VI[vm],k=1-Math.exp(-dt/420),ty=vm==='tutto'?-3.6:quota(cella((v.c[0]+LX/2)*1e3+x0,y1-(v.c[1]+LZ/2)*1e3),t)*EX/1e3;let m=0;for(const[n,b]of[['x',v.c[0]],['z',v.c[1]],['y',ty],['r',v.r],['g',v.g],['a',v.a]]){m=Math.max(m,Math.abs(b-C[n]));C[n]+=(b-C[n])*k}if(m>.004)an=true;
 disegna();
 if(an){len+=dt;if(++nl===16){const q=len/nl;if(q>46&&ql>.5)ql=Math.max(.5,ql*.75);len=nl=0}chiedi()}else ul=0};
let tr=null;cv.onpointerdown=e=>{tr=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(!tr)return;dg-=(e.clientX-tr[0])*.006;if(e.pointerType==='mouse')da=Math.max(-.35,Math.min(.75,da+(e.clientY-tr[1])*.005));tr=[e.clientX,e.clientY];chiedi()};cv.onpointerup=cv.onpointercancel=()=>{tr=null};
cv.onkeydown=e=>{const k={ArrowLeft:-.12,ArrowRight:.12}[e.key];if(k){dg+=k;chiedi();e.preventDefault()}};
new ResizeObserver(mis).observe(cv);new IntersectionObserver(e=>{vis=e[0].isIntersecting;ul=0;chiedi()},{threshold:.15}).observe(cv);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();$.guasto?.()});W=cv.clientWidth;H=cv.clientHeight;
return{tempo:v=>{t=v;fer=0;chiedi()},vista:n=>{vm=n;dg=da=0;chiedi()},gioca:b=>{gio=b;ul=0;if(b&&t>=1){t=0;fer=0}chiedi()},terrazzi:b=>{ter=b?1:0;chiedi()},stato:()=>({t,ql,cava:prof(CA,t),anapo:prof(AN,t)}),foto:(v,tt)=>{vm=v;t=tt;const q=VI[v];Object.assign(C,{x:q.c[0],z:q.c[1],r:q.r,g:q.g,a:q.a,y:v==='tutto'?-3.6:quota(cella((q.c[0]+LX/2)*1e3+x0,y1-(q.c[1]+LZ/2)*1e3),t)*EX/1e3});dg=da=0;ql=1;disegna()}};
};
