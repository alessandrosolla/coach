/* "I miei contatti": ogni persona che ti chiama, dalla telefonata al lavoro finito.
   Fasi: nuovo → sopralluogo → preventivo → firmato → in corso → finito (oppure perso, con il motivo).
   Per ogni fase: il prossimo passo, i messaggi pronti e i tasti per preventivo e contratti.
   Salva in S 'cl' (solo sul telefono). I numeri dicono quali canali portano lavori. */
(function(){
let C,L,X,FIL=null;
const F=[['nuovo','📞','Nuovo contatto','Fissa il sopralluogo entro 48 ore.'],['sop','📏','Sopralluogo fissato','Vai, misura, fai le foto e il verbale. Preventivo entro 48 ore.'],['prev','📝','Preventivo inviato','Richiama dopo 5 giorni. Niente sconti a caso: se è caro, cambia una voce.'],['firm','✍️','Firmato','Contratti firmati, acconto sul conto dell’impresa, squadra e materiali.'],['corso','🏗️','Lavori in corso','Controlla ogni giorno. Varianti solo firmate. SAL per i pagamenti.'],['fin','✅','Finito','Verbale di fine lavori, saldo, recensione e passaparola.']];
const CAN=['Passaparola','Papà / la sua rete','Cliente di prima','grupposolla.it','Biglietto da visita','Agenzia immobiliare','Amministratore di condominio','Vicino di un cantiere','Subito.it / gruppi Facebook','Portale preventivi','Instagram / Facebook','Google','Altro'];
const PERSO=['Prezzo troppo alto','Ha scelto un’altra impresa','Ha rimandato','Non risponde più','Lavoro non adatto a noi','Altro'];
const Q=['Che lavoro è?','Dove (via e comune)?','Quanto è grande (stanze, m²)?','Da quando c’è il problema?','L’ha già visto qualcuno?','È un condominio? C’è un amministratore?','È casa sua o in affitto?','Quando vorrebbe farlo?','Pensa di usare un bonus?'];
const e2=v=>Number(v).toLocaleString('it-IT',{minimumFractionDigits:0,maximumFractionDigits:0});
const nIt=v=>{v=String(v??'').trim().replace(/\s|€/g,'');if(!v)return NaN;if(v.includes(','))v=v.replace(/\./g,'').replace(',','.');return parseFloat(v)};
const oggi=()=>new Date().toISOString().slice(0,10);
const piu=(d,n)=>{const t=new Date();t.setDate(t.getDate()+n);return t.toISOString().slice(0,10)};
const dIt=v=>v?v.slice(0,10).split('-').reverse().join('/'):'';
const esc=s=>C.esc(s);
const save=()=>{if(X){const i=L.findIndex(y=>y.id===X.id);if(i>=0)L[i]=X;else L.unshift(X)}C.S.set('cl',L)};
const log=t=>{(X.log=X.log||[]).unshift([new Date().toISOString(),t])};
const nome1=c=>(c.nome||'').trim().split(/\s+/)[0]||'';
const wa=t=>{const d=String(t||'').replace(/\D/g,'');return d?'https://wa.me/'+(d.length===10?'39'+d:d):''};
const val=c=>{let v=nIt(c.val);if(!isFinite(v)&&c.pvId&&window.IMPV&&IMPV.get){const p=IMPV.get(c.pvId);if(p)v=IMPV.tot(p)}return isFinite(v)&&v>0?v:NaN};
const attivo=c=>!c.perso&&(c.fase||0)<5;
const tardi=c=>attivo(c)&&c.nxd&&c.nxd<=oggi();
const gRev=()=>{const m=C.S.get('mc',{})||{};return (m.c3&&m.c3.v&&m.c3.v['Link al profilo'])||''};
/* messaggi pronti per fase: [titolo, testo] */
function msgs(c){const n=nome1(c),ci=n?'Buongiorno '+n:'Buongiorno',lav=c.lav||'i lavori',sd=c.sopd?dIt(c.sopd.slice(0,10))+(c.sopd.length>10?' alle '+c.sopd.slice(11,16):''):'[giorno] alle [ora]';
 return [
  [[`Conferma del sopralluogo`,`${ci}, sono Alessandro dell’Impresa Solla. Come d’accordo passo a vedere ${lav} il ${sd}${c.zona?' in '+c.zona:''}. Se ha un imprevisto mi scriva pure qui. A presto!`]],
  [[`Promemoria il giorno prima`,`${ci}, le ricordo che domani passo per il sopralluogo (${sd}). Ci vorrà circa mezz’ora. A domani! Alessandro – Impresa Solla`],[`Dopo il sopralluogo`,`${ci}, grazie per il tempo di oggi. Le preparo il preventivo e glielo mando entro due giorni. Alessandro – Impresa Solla`]],
  [[`Invio del preventivo`,`${ci}, come promesso le mando il preventivo per ${lav}. Resto a disposizione per qualsiasi domanda o modifica. Alessandro – Impresa Solla`],[`Richiamo dopo 5 giorni`,`${ci}, le scrivo per sapere se ha avuto modo di guardare il preventivo per ${lav}. Se vuole lo rivediamo insieme: possiamo anche cambiare qualche voce. Alessandro – Impresa Solla`]],
  [[`Dopo la firma`,`${ci}, grazie per la fiducia! Le confermo l’inizio dei lavori ${c.ini?'il '+dIt(c.ini):'nella data concordata'}. Per l’acconto le mando i dati del conto dell’impresa. Alessandro – Impresa Solla`]],
  [[`Aggiornamento sui lavori`,`${ci}, un aggiornamento sul cantiere: [cosa è stato fatto]. Prossimi giorni: [cosa si fa]. Per qualsiasi cosa mi chiami pure. Alessandro – Impresa Solla`]],
  [[`Recensione e passaparola`,`${ci}, grazie ancora per averci scelto. Se è contento del lavoro, ci aiuterebbe molto una recensione su Google${gRev()?': '+gRev():''}. E se conosce qualcuno che deve fare dei lavori, gli passi pure il mio numero!`]]][c.fase||0]}

function style(){if(document.getElementById('clStyle'))return;const s=document.createElement('style');s.id='clStyle';s.textContent=`
.cl-in{width:100%;box-sizing:border-box;min-height:44px;font:inherit;font-size:16px;padding:8px 10px;border:1px solid #e5dfd6;border-radius:10px;background:#fff;margin-top:4px;color:inherit}
.cl-lab{display:block;font-size:12px;font-weight:800;color:#6b6878;margin-top:9px}
.cl-c{display:flex;gap:10px;align-items:center;width:100%;text-align:left;margin-top:8px;padding:12px 14px;border-radius:14px;border:1px solid #e5dfd6;background:#fff;font:inherit;color:inherit}.cl-c b{display:block;font-size:16px}.cl-c small{display:block;color:#8a8698;font-size:13px}.cl-c.late{border-color:#d2452f;background:#fff5f3}
.cl-chip{min-height:40px;padding:0 13px;border-radius:20px;border:1px solid #e5dfd6;background:#fff;font:inherit;font-size:14px;margin:6px 6px 0 0;color:inherit;display:inline-flex;align-items:center;text-decoration:none}.cl-chip.on{background:#2d2b3a;color:#fff;border-color:#2d2b3a}
.cl-s{margin:18px 0 6px;font-weight:900;font-size:15px}.cl-p{font-size:14px;color:#4b4858;line-height:1.45;margin:4px 0}
.cl-box{border:1px solid #e5dfd6;border-radius:14px;padding:4px 12px 12px;margin:10px 0;background:#fff}.cl-box>summary{cursor:pointer;font-weight:800;padding:10px 0;font-size:16px}
.cl-step{display:flex;gap:4px;margin:10px 0}.cl-step span{flex:1;height:8px;border-radius:4px;background:#e9e4dc}.cl-step span.on{background:#4f8f70}
.cl-next{background:#fff7e9;border-radius:14px;padding:10px 12px;margin:10px 0;font-size:15px;line-height:1.45}
.cl-msg{background:#eef6f1;border-radius:12px;padding:8px 12px;margin:6px 0;white-space:pre-line;font-size:14px}
.cl-num{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}.cl-num div{background:#f6f2ec;border-radius:12px;padding:8px 10px;font-size:13px;color:#6b6878}.cl-num b{display:block;font-size:20px;color:#2d2b3a}
.cl-t{width:100%;border-collapse:collapse;font-size:14px;margin-top:8px}.cl-t td{padding:5px 2px;border-top:1px solid #eee}.cl-t td+td{text-align:right}`;document.head.appendChild(s)}
const fld=(k,lab,v,ty,opts,attr='data-k')=>`<label class="cl-lab">${esc(lab)}</label>`+(ty==='sel'?`<select class="cl-in" ${attr}="${k}"><option value=""></option>${opts.map(o=>`<option ${v===o?'selected':''}>${esc(o)}</option>`).join('')}</select>`:ty==='ta'?`<textarea class="cl-in" style="min-height:70px" ${attr}="${k}">${esc(v||'')}</textarea>`:`<input class="cl-in" ${attr}="${k}" ${ty==='date'?'type="date"':ty==='dt'?'type="datetime-local"':ty==='tel'?'inputmode="tel"':ty==='num'?'inputmode="decimal"':''} value="${esc(v||'')}">`);
const call=t=>t?`<a class="cl-chip" href="tel:${esc(String(t).replace(/[^\d+]/g,''))}">📞 Chiama</a>${wa(t)?`<a class="cl-chip" href="${wa(t)}" target="_blank" rel="noopener">💬 WhatsApp</a>`:''}`:'';
async function copia(t){let ok=false;try{await Promise.race([navigator.clipboard.writeText(t),new Promise((_,j)=>setTimeout(j,1500))]);ok=true}catch(x){}C.toastI(ok?'Messaggio copiato: incollalo su WhatsApp':'Tieni premuto sul testo per copiarlo')}

/* ---------- elenco ---------- */
function home(){X=null;C.prog(0);
 const todo=L.filter(tardi).sort((a,b)=>a.nxd<b.nxd?-1:1);
 const cnt=i=>L.filter(c=>!c.perso&&(c.fase||0)===i).length,persi=L.filter(c=>c.perso).length;
 const shown=L.filter(c=>FIL==null?true:FIL==='perso'?c.perso:!c.perso&&(c.fase||0)===FIL).sort((a,b)=>(attivo(b)-attivo(a))||((a.nxd||'9')<(b.nxd||'9')?-1:1));
 const card=c=>{const v=val(c),f=F[c.fase||0];return `<button class="cl-c ${tardi(c)?'late':''}" data-clo="${esc(c.id)}"><span style="font-size:22px">${c.perso?'✖️':f[1]}</span><div style="flex:1"><b>${esc(c.nome||'Senza nome')}</b><small>${esc(c.lav||'')}${c.zona?' · '+esc(c.zona):''}${isFinite(v)?' · € '+e2(v):''}</small><small>${c.perso?'Perso: '+esc(c.perso):esc(f[2])}${attivo(c)&&c.nx?' · '+(tardi(c)?'⚠️ ':'')+esc(c.nx)+(c.nxd?' ('+dIt(c.nxd)+')':''):''}</small></div>›</button>`};
 C.put(`<div class="ip-lab">Impresa</div><h1 class="ip-t">I miei contatti</h1><p class="sub">Ogni persona che ti chiama, dalla telefonata al lavoro finito. L’app ti dice il prossimo passo e ti prepara i messaggi.</p>
 <button class="ip-go" id="clNew" style="width:100%">📞 Mi ha chiamato qualcuno: nuovo contatto</button>
 ${todo.length?`<div class="cl-s">⚠️ Da fare oggi (${todo.length})</div>${todo.map(card).join('')}`:L.length?'<p class="cl-p" style="margin-top:12px">✓ Niente in ritardo oggi.</p>':''}
 <div class="cl-s">Dove sono i tuoi contatti</div>
 <button class="cl-chip ${FIL==null?'on':''}" data-clf="">Tutti ${L.length}</button>${F.map((f,i)=>`<button class="cl-chip ${FIL===i?'on':''}" data-clf="${i}">${f[1]} ${esc(f[2])} ${cnt(i)}</button>`).join('')}<button class="cl-chip ${FIL==='perso'?'on':''}" data-clf="perso">✖️ Persi ${persi}</button>
 ${shown.length?shown.map(card).join(''):`<p class="cl-p" style="margin-top:10px">${L.length?'Nessuno qui.':'Ancora nessun contatto. Quando ti chiama qualcuno, tocca il tasto in alto mentre sei al telefono: ti fa le domande giuste.'}</p>`}
 ${L.length?numeri():''}`);
 const B=C.box_();B._re=home;B._id='cl:home';B.onclick=e=>{const g=s=>e.target.closest(s);let t;
  if(g('#clNew')){X={id:'k'+Date.now().toString(36),d0:oggi(),fase:0,max:0,q:{},nx:'Fissare il sopralluogo',nxd:piu(0,1)};log('Primo contatto');save();scheda(1);return}
  if(t=g('[data-clf]')){const v=t.dataset.clf;FIL=v===''?null:v==='perso'?'perso':+v;home();return}
  if(t=g('[data-clo]')){X=L.find(c=>c.id===t.dataset.clo);if(X)scheda();return}}}
function numeri(){const reach=i=>L.filter(c=>(c.max||0)>=i).length,firm=L.filter(c=>(c.max||0)>=3);
 const inv=reach(2),fv=firm.reduce((a,c)=>a+(isFinite(val(c))?val(c):0),0),mg=firm.reduce((a,c)=>{const v=val(c),k=nIt(c.cost);return a+(isFinite(v)&&isFinite(k)?v-k:0)},0),senzaCosto=firm.filter(c=>!isFinite(nIt(c.cost))).length;
 const can={};L.forEach(c=>{const k=c.canale||'Non segnato';can[k]=can[k]||[0,0];can[k][0]++;if((c.max||0)>=3)can[k][1]++});
 const per={};L.filter(c=>c.perso).forEach(c=>{per[c.perso]=(per[c.perso]||0)+1});
 return `<details class="cl-box" style="margin-top:18px"><summary>📊 I numeri</summary>
 <div class="cl-num"><div><b>${L.length}</b>contatti</div><div><b>${reach(1)}</b>sopralluoghi</div><div><b>${inv}</b>preventivi inviati</div><div><b>${firm.length}</b>firmati${inv?' ('+Math.round(firm.length/inv*100)+'%)':''}</div><div><b>€ ${e2(fv)}</b>lavori firmati</div><div><b>€ ${e2(mg)}</b>margine previsto${senzaCosto?` <br>(${senzaCosto} senza costo scritto)`:''}</div></div>
 <div class="cl-s">Da dove arrivano</div><table class="cl-t"><tr><td><b>Canale</b></td><td><b>Contatti</b></td><td><b>Firmati</b></td></tr>${Object.entries(can).sort((a,b)=>b[1][0]-a[1][0]).map(([k,v])=>`<tr><td>${esc(k)}</td><td>${v[0]}</td><td>${v[1]}</td></tr>`).join('')}</table>
 <p class="cl-p">Dopo 2 mesi tieni i canali che portano lavori firmati e lascia gli altri.</p>
 ${Object.keys(per).length?`<div class="cl-s">Perché li hai persi</div><table class="cl-t">${Object.entries(per).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<tr><td>${esc(k)}</td><td>${v}</td></tr>`).join('')}</table>`:''}</details>`}

/* ---------- scheda del contatto ---------- */
function scheda(nuovo){const c=X,fi=c.fase||0,f=F[fi],v=val(c),k=nIt(c.cost),pv=c.pvId&&window.IMPV&&IMPV.get?IMPV.get(c.pvId):null;C.prog(c.perso?0:(fi+1)/F.length);
 const azioni=[];
 if(fi<=1&&!c.perso)azioni.push(`<button class="cl-chip" data-cla="prz">💶 Cosa dire sul prezzo</button>`);
 if(fi===1&&!c.perso)azioni.push(`<button class="cl-chip" data-cla="kit">🧰 Kit sopralluogo</button>`);
 if(fi>=1&&!c.perso)azioni.push(`<button class="cl-chip on" data-cla="pv">📝 ${pv?'Apri il preventivo':'Fai il preventivo'}</button>`);
 if(fi>=1&&!c.perso)azioni.push(`<button class="cl-chip" data-cla="ct">✍️ ${fi>=3?'Contratti, SAL e varianti':fi===1?'Verbale di sopralluogo':'Prepara il contratto'}</button>`);
 C.put(`<button class="ip-mini" id="clBack">‹ I miei contatti</button><div class="ip-lab">${c.perso?'✖️ Perso':f[1]+' '+esc(f[2])}</div><h1 class="ip-t">${esc(c.nome||'Nuovo contatto')}</h1>
 <div>${call(c.tel)}<button class="cl-chip cl-del" style="color:#d2452f">🗑️ Elimina</button></div>
 <div class="cl-step">${F.map((_,i)=>`<span class="${!c.perso&&i<=fi?'on':''}"></span>`).join('')}</div>
 ${nuovo?`<div class="cl-next"><b>Sei al telefono?</b> Scrivi nome e numero, poi fai le domande qui sotto e fissa il sopralluogo entro 48 ore.</div>`:''}
 ${c.perso?`<div class="cl-next">Perso: <b>${esc(c.perso)}</b>. <button class="cl-chip" data-cla="riapri">Riapri</button></div>`:`
 <div class="cl-next"><b>Adesso:</b> ${esc(f[3])}
  ${fld('nx','Prossima cosa da fare',c.nx)}${fld('nxd','Entro il',c.nxd,'date')}
  ${fi===0?fld('sopd','Sopralluogo fissato per','' +(c.sopd||''),'dt'):''}${fi===3?fld('ini','Inizio lavori',c.ini,'date'):''}
  <div style="margin-top:8px">${azioni.join('')}</div>
  ${fi<5?`<button class="ip-go" data-cla="avanti" style="width:100%;margin-top:12px">✓ Fatto: passa a “${esc(F[fi+1][2])}”</button>`:''}</div>
 ${msgs(c).map(([t,m],i)=>`<div class="cl-lab">💬 ${esc(t)}</div><div class="cl-msg">${esc(m)}</div><button class="cl-chip" data-clm="${i}">📋 Copia</button>${wa(c.tel)?`<a class="cl-chip" href="${wa(c.tel)}?text=${encodeURIComponent(m)}" target="_blank" rel="noopener">💬 Manda su WhatsApp</a>`:''}`).join('')}`}
 <details class="cl-box" ${nuovo?'open':''}><summary>👤 Dati del contatto</summary>${fld('nome','Nome e cognome',c.nome)}${fld('tel','Telefono',c.tel,'tel')}${fld('zona','Zona o indirizzo',c.zona)}${fld('lav','Lavoro (in breve)',c.lav)}${fld('canale','Da dove arriva',c.canale,'sel',CAN)}${fld('d0','Primo contatto',c.d0,'date')}</details>
 <details class="cl-box" ${nuovo?'open':''}><summary>❓ Le domande della telefonata</summary>${Q.map((q,i)=>fld(i,q,(c.q||{})[i],'','','data-q')).join('')}</details>
 <details class="cl-box"><summary>💶 Soldi: prezzo e costo</summary>
  ${pv?`<p class="cl-p">Dal preventivo: <b>€ ${e2(IMPV.tot(pv))}</b> + IVA. Se scrivi un prezzo qui sotto vale quello.</p>`:''}
  ${fld('val','Prezzo al cliente, senza IVA (€)',c.val,'num')}${fld('cost','Quanto ti costa: squadra + materiali + smaltimento + altro (€)',c.cost,'num')}
  ${isFinite(v)&&isFinite(k)?`<p class="cl-p" style="font-size:16px">Margine: <b>€ ${e2(v-k)}</b> (${Math.round((v-k)/v*100)}% del prezzo)</p>`:'<p class="cl-p">Scrivi prezzo e costo: ti dico quanto ci guadagni.</p>'}</details>
 <details class="cl-box"><summary>📝 Note e storia</summary>${fld('note','Note',c.note,'ta')}<div class="cl-p">${(c.log||[]).map(([d,t])=>`${dIt(d)} · ${esc(t)}`).join('<br>')}</div></details>
 ${c.perso?'':`<details class="cl-box"><summary>✖️ Non se ne fa niente</summary><p class="cl-p">Segna perché: ti serve per capire cosa cambiare.</p>${PERSO.map(p=>`<button class="cl-chip" data-clx="${esc(p)}">${esc(p)}</button>`).join('')}</details>`}
 <button class="cl-chip cl-del" style="color:#d2452f;margin-top:14px">🗑️ Elimina il contatto</button>`);
 const B=C.box_();B._re=()=>{X=c;scheda()};B._id='cl:'+c.id;
 B.onclick=e=>{const g=s=>e.target.closest(s);let t;
  if(g('#clBack')){home();return}
  if(t=g('[data-clm]')){copia(msgs(c)[+t.dataset.clm][1]);return}
  if(t=g('[data-clx]')){c.perso=t.dataset.clx;log('Perso: '+c.perso);save();C.toastI('Segnato come perso');scheda();return}
  if(t=g('[data-cla]')){const a=t.dataset.cla;
   if(a==='prz'&&window.IMPPR){IMPPR.open();return}
   if(a==='kit'&&window.IMPSO){IMPSO.open();return}
   if(a==='riapri'){c.perso='';log('Riaperto');save();scheda();return}
   if(a==='avanti'){c.fase=fi+1;c.max=Math.max(c.max||0,c.fase);log('Passato a: '+F[c.fase][2]);
    const nx={1:['Sopralluogo',c.sopd?c.sopd.slice(0,10):piu(0,2)],2:['Richiamare per il preventivo',piu(0,5)],3:['Acconto e contratti di subappalto',piu(0,3)],4:['Controllo in cantiere',oggi()],5:['Chiedere la recensione',piu(0,2)]}[c.fase];
    if(nx){c.nx=nx[0];c.nxd=nx[1]}if(c.fase===5){c.nx='';c.nxd=''}save();C.toastI(F[c.fase][1]+' '+F[c.fase][2]);scheda();return}
   if(a==='pv'&&window.IMPV&&IMPV.openFor){const id=IMPV.openFor({cliente:c.nome||'',indirizzo:c.zona||'',oggetto:c.lav||''},c.pvId);if(id&&id!==c.pvId){c.pvId=id;log('Preventivo creato');save()}return}
   if(a==='ct'&&window.IMPCT&&IMPCT.openFor){const id=IMPCT.openFor({cn:c.nome||'',ctel:c.tel||'',ind:c.zona||'',ogg:c.lav||'',imp:isFinite(v)?String(Math.round(v*100)/100).replace('.',','):''},c.ctId,fi===1?'sop':null);if(id&&id!==c.ctId){c.ctId=id;save()}return}}
  if(t=g('.cl-del')){if(!t.dataset.sure){t.dataset.sure=1;t.textContent='Sicuro? Tocca di nuovo per eliminarlo';return}L=L.filter(y=>y.id!==c.id);X=null;C.S.set('cl',L);home()}};
 B.oninput=B.onchange=e=>{const t=e.target;
  if(t.dataset.k){c[t.dataset.k]=t.value;save();if(e.type==='change'&&/^(val|cost)$/.test(t.dataset.k)){const y=B.closest('.ip-body').scrollTop;scheda();C.box_().closest('.ip-body').scrollTop=y;C.box_().querySelectorAll('details').forEach(d=>{if(d.querySelector('[data-k="val"]'))d.open=true})}return}
  if(t.dataset.q!=null){(c.q=c.q||{})[t.dataset.q]=t.value;save()}}}

window.IMPLC={ctx:null,open(){C=this.ctx;if(!C)return;L=C.S.get('cl',[])||[];FIL=null;style();C.overlay('I miei contatti');home()}};
})();
