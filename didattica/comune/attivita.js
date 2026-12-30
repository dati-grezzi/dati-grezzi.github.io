/* Motore comune delle attività: passi, risposte numeriche, scelte, testi, riepilogo.
   Tutto resta nel browser (localStorage); nessun dato viene inviato. */
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const nf=(x,d=0,m=d)=>x.toLocaleString('it-IT',{minimumFractionDigits:d,maximumFractionDigits:m,useGrouping:'always'});
const eur=(x,d=0)=>nf(x,d)+'\u00a0€';

/* legge i numeri come li scrive un alunno: 40.000 · 196,67 · 196.67 · 0,003 · € e % */
function leggi(t){
  t=t.replace(/[\s€%+'’]/g,'').replace('−','-');
  if(!t) return NaN;
  if(t.includes(',')) t=t.replace(/\./g,'').replace(',','.');
  else if(/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(t)) t=t.replace(/\./g,'');
  return /^-?\d*\.?\d+$/.test(t)?Number(t):NaN;
}

const CHIAVE='datigrezzi:'+document.body.dataset.app;
let S={passo:0,campi:{},gruppi:{},scelte:{},testi:{},altro:{}};
try{const v=JSON.parse(localStorage.getItem(CHIAVE)); if(v&&v.campi) S=Object.assign(S,v);}catch(e){}
function salva(){try{localStorage.setItem(CHIAVE,JSON.stringify(S));}catch(e){}}
function avvisa(){salva();document.dispatchEvent(new CustomEvent('stato'));}
const risolto=id=>!!(S.gruppi[id]&&S.gruppi[id].chiuso);

/* ---- gruppi di campi numerici: .gruppo[data-id][data-aiuto][data-spiega] ---- */
function preparaGruppo(g){
  const id=g.dataset.id, campi=$$('input[data-a]',g), st=S.gruppi[id]||(S.gruppi[id]={n:0,chiuso:false,aiutato:false});
  const piede=document.createElement('div');
  piede.innerHTML='<div class="riga"><button class="b" type="button">Controlla</button><button class="b v" type="button" hidden>Mostra la soluzione</button></div><div class="esito" role="status" hidden></div>';
  g.append(piede);
  const [ctrl,sol]=$$('button',piede), esito=$('.esito',piede);
  const nome=i=>id+'.'+i.dataset.k;
  const giusto=i=>Math.abs(leggi(i.value)-Number(i.dataset.a))<=Number(i.dataset.t||0)+1e-9;
  const mostra=i=>{const a=Number(i.dataset.a),d=Number(i.dataset.d||0);return nf(a,d);};
  function chiudi(){
    campi.forEach(i=>{i.readOnly=true;i.classList.remove('no');i.classList.add('si');});
    ctrl.hidden=sol.hidden=true; esito.hidden=false; esito.className='esito si';
    esito.innerHTML='<b>'+(st.aiutato?'Ecco la soluzione.':'Giusto!')+'</b> '+(g.dataset.spiega||'');
  }
  campi.forEach(i=>{i.type='text';i.inputMode='decimal';i.autocomplete='off';i.value=S.campi[nome(i)]||'';
    i.addEventListener('input',()=>{S.campi[nome(i)]=i.value;i.classList.remove('si','no');salva();});
    i.addEventListener('keydown',e=>{if(e.key==='Enter'&&!i.readOnly)ctrl.click();});});
  ctrl.onclick=()=>{
    const vuoti=campi.filter(i=>!i.value.trim());
    esito.hidden=false;
    if(vuoti.length){esito.className='esito';esito.textContent=campi.length>1?'Completa tutte le caselle prima di controllare.':'Scrivi un numero prima di controllare.';vuoti[0].focus();return;}
    let err=0;
    campi.forEach(i=>{const k=giusto(i);i.classList.toggle('si',k);i.classList.toggle('no',!k);if(!k)err++;});
    st.n++;
    if(!err){st.chiuso=true;chiudi();avvisa();return;}
    esito.className='esito no';
    esito.innerHTML='<b>'+(campi.length>1?(err===1?'Una casella da rivedere.':err+' caselle da rivedere.'):'Non ancora.')+'</b> '+(g.dataset.aiuto||'');
    if(st.n>=2) sol.hidden=false;
    salva();
  };
  sol.onclick=()=>{
    campi.forEach(i=>{if(!giusto(i)){i.value=mostra(i);S.campi[nome(i)]=i.value;}});
    st.chiuso=true;st.aiutato=true;chiudi();avvisa();
  };
  if(st.chiuso) chiudi(); else if(st.n>=2) sol.hidden=false;
}

/* ---- scelte: .scelta[data-id][data-ok]; ogni bottone ha data-v; data-spiega ---- */
function preparaScelta(c){
  const id=c.dataset.id, bb=$$('button[data-v]',c), esito=document.createElement('div');
  esito.className='esito';esito.hidden=true;esito.setAttribute('role','status');c.append(esito);
  function disegna(){
    const v=S.scelte[id]; if(v===undefined) return;
    const ok=v===c.dataset.ok;
    bb.forEach(b=>{b.disabled=true;b.classList.toggle('si',b.dataset.v===c.dataset.ok);b.classList.toggle('no',b.dataset.v===v&&!ok);});
    esito.hidden=false;esito.className='esito '+(ok?'si':'no');
    esito.innerHTML='<b>'+(ok?'Giusto!':'Non proprio.')+'</b> '+c.dataset.spiega;
  }
  bb.forEach(b=>b.onclick=()=>{S.scelte[id]=b.dataset.v;disegna();avvisa();});
  disegna();
}

function preparaTesto(t){
  t.value=S.testi[t.dataset.testo]||'';
  t.addEventListener('input',()=>{S.testi[t.dataset.testo]=t.value;avvisa();});
}

/* ---- passi ---- */
const passi=$$('section.passo');
function vai(n,fuoco=true){
  n=Math.max(0,Math.min(passi.length-1,n)); S.passo=n; salva();
  passi.forEach((p,i)=>p.hidden=i!==n);
  $$('nav.passi button').forEach((b,i)=>{if(i===n){b.setAttribute('aria-current','step');b.scrollIntoView({block:'nearest',inline:'center'});}else b.removeAttribute('aria-current');b.classList.toggle('fatto',i<n);});
  $('#indietro').style.visibility=n?'visible':'hidden';
  $('#avanti').hidden=n===passi.length-1;
  $('.intro').hidden=n>0;
  if(fuoco){scrollTo(0,0);const h=$('h2',passi[n]);h.tabIndex=-1;h.focus({preventScroll:true});}
  document.dispatchEvent(new CustomEvent('stato'));
}
function avvia(){
  const ol=$('nav.passi ol');
  passi.forEach((p,i)=>{const li=document.createElement('li'),b=document.createElement('button');b.type='button';b.textContent=p.dataset.nome;b.onclick=()=>vai(i);li.append(b);ol.append(li);});
  $$('.gruppo').forEach(preparaGruppo); $$('.scelta').forEach(preparaScelta); $$('[data-testo]').forEach(preparaTesto);
  $('#indietro').onclick=()=>vai(S.passo-1); $('#avanti').onclick=()=>vai(S.passo+1);
  $('#ricomincia').onclick=()=>{if(confirm('Cancellare tutte le risposte e ricominciare?')){try{localStorage.removeItem(CHIAVE);}catch(e){}location.reload();}};
  $('#stampa').onclick=()=>print();
  vai(S.passo,false);
}
/* conteggi per il riepilogo */
function conta(){const g=Object.values(S.gruppi);return{tot:g.length,soli:g.filter(x=>x.chiuso&&!x.aiutato).length,aiutati:g.filter(x=>x.aiutato).length};}
const sicuro=t=>{const d=document.createElement('div');d.textContent=t||'—';return d.innerHTML;};
