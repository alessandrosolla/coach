/* "Pronto per il sopralluogo" (IMPSO) e "Quanto costa, più o meno" (IMPPR).
   Prezzi: SOLO dal listino di papà (IMPD.P, imp-data.js), letti per id: se papà aggiorna un prezzo, cambia anche qui.
   Prezzi del 2020 o prima: segnati come vecchi. Kit: S 'kit' {h:{strumento:1}, c:{voce:1}}. */
(function(){
let C;
const esc=s=>C.esc(s);
const D=()=>window.IMPD&&IMPD.P||[];
const P=id=>D().find(p=>p.id===id);
const e0=v=>Number(v).toLocaleString('it-IT',{maximumFractionDigits:0});
const anno=f=>{const m=String(f||'').match(/20\d\d/g);return m?Math.max(...m.map(Number)):0};
const nIt=v=>{v=String(v??'').trim().replace(/\s|€/g,'');if(!v)return NaN;if(v.includes(','))v=v.replace(/\./g,'').replace(',','.');return parseFloat(v)};
function style(){if(document.getElementById('proStyle'))return;const s=document.createElement('style');s.id='proStyle';s.textContent=`
.pr-c{border:1px solid #e5dfd6;border-radius:16px;background:#fff;margin:10px 0;overflow:hidden}
.pr-c>summary{list-style:none;cursor:pointer;padding:14px;display:flex;gap:12px;align-items:center}.pr-c>summary::-webkit-details-marker{display:none}
.pr-c>summary i{font-style:normal;font-size:26px}.pr-c>summary b{display:block;font-size:17px}.pr-c>summary small{display:block;color:#8a8698;font-size:13px}
.pr-c[open]>summary{border-bottom:1px solid #f0ebe3}
.pr-in{padding:4px 14px 14px;font-size:15px;line-height:1.45}
.pr-v{display:flex;justify-content:space-between;gap:10px;padding:9px 0;border-bottom:1px dashed #ece6dc}.pr-v:last-of-type{border-bottom:0}
.pr-v span{flex:1}.pr-v b{white-space:nowrap;font-size:16px}.pr-v small{display:block;color:#8a8698;font-size:12px}
.pr-old{color:#c9761c;font-weight:800;font-size:12px}
.pr-say{background:#eef6f1;border-radius:12px;padding:10px 12px;margin:10px 0;font-size:15px}
.pr-up{background:#fff7e9;border-radius:12px;padding:10px 12px;margin:10px 0;font-size:14px}
.pr-calc{display:flex;gap:8px;align-items:center;margin-top:8px;flex-wrap:wrap}.pr-calc input{width:90px;min-height:42px;font:inherit;font-size:16px;padding:6px 10px;border:1px solid #e5dfd6;border-radius:10px}
.pr-calc output{font-weight:800;font-size:16px}
.pr-rule{background:#2d2b3a;color:#fff;border-radius:16px;padding:14px 16px;margin:12px 0;font-size:15px;line-height:1.5}.pr-rule b{color:#f3c776}
.pr-rule ol{margin:6px 0 0;padding-left:20px}.pr-rule li{margin:6px 0}
.ks-row{display:flex;gap:10px;align-items:flex-start;padding:9px 0;border-bottom:1px solid #f0ebe3}
.ks-ck{flex:none;width:30px;height:30px;border-radius:9px;border:2px solid #c9c2b8;background:#fff;color:#fff;font-size:17px}.ks-ck.on{background:#4f8f70;border-color:#4f8f70}
.ks-row div{flex:1;font-size:15px;line-height:1.4}.ks-row small{display:block;color:#8a8698;font-size:13px}
.ks-chip{min-height:40px;padding:0 13px;border-radius:20px;border:1px solid #e5dfd6;background:#fff;font:inherit;font-size:14px;margin:6px 6px 0 0;color:inherit}.ks-chip.on{background:#2d2b3a;color:#fff;border-color:#2d2b3a}
.ks-laser{background:linear-gradient(135deg,#2d2b3a,#4a3f2c);color:#fff;border-radius:16px;padding:14px 16px;margin:12px 0;font-size:15px;line-height:1.5}.ks-laser b{color:#f3c776}.ks-laser a{color:#f3c776}
.ks-h{margin:18px 0 4px;font-weight:900;font-size:16px}
.ks-g{display:grid;grid-template-columns:auto 1fr;gap:4px 10px;font-size:15px;line-height:1.45;margin-top:8px}.ks-g dt{font-weight:800;color:#6b6878}.ks-g dd{margin:0}`;document.head.appendChild(s)}

/* ---------------- QUANTO COSTA ---------------- */
/* per ogni lavoro: le voci del listino di papà (id), cosa dire, cosa fa salire il prezzo, calcolo per quantità (id per m²) */
const LAV=[
 {e:'🛁',t:'Bagno completo',v:['bagnot','bagno','doccia','sanit','elettb'],
  say:'«Un bagno completo, da noi, è stato intorno a {bagno}–{bagnot} €: dipende soprattutto se piastrelle e sanitari li scegliete voi o li mettiamo noi. Il prezzo giusto glielo do dopo il sopralluogo, che è gratuito.»',
  up:'Bagno grande o con vasca da spostare; impianti da rifare fino al collettore; piastrelle grandi o costose; doccia a filo pavimento; piano alto senza ascensore.'},
 {e:'🖌️',t:'Tinteggiatura interna',v:['pittapp','pitt'],calc:'pitt',cu:'m² di pareti e soffitti',
  say:'«Per ridipingere un appartamento intero con i ripristini, da noi è stato intorno a {pittapp} €. Dipende da quanto sono rovinate le pareti: lo vedo al sopralluogo.»',
  up:'Pareti con crepe, muffa o da rasare; soffitti alti; tanti mobili da spostare e coprire; colori scuri da coprire.'},
 {e:'🧱',t:'Pavimenti e rivestimenti',v:['posap','batt','parq','rimriv','posab'],calc:'posap',cu:'m² di pavimento',
  say:'«La sola posa di un pavimento in gres, più il battiscopa: si ragiona al metro quadro. Mi dica quanti metri sono e che piastrelle ha scelto, e al sopralluogo le do il prezzo preciso.»',
  up:'Vecchio pavimento da togliere (demolizione e smaltimento); massetto da rifare; formati grandi (60×120 e oltre); posa a spina o in diagonale; pochi m² (si paga comunque la giornata).'},
 {e:'💧',t:'Terrazza o lastrico che perde',v:['guaina','guainap','guainad','terr'],calc:'guaina',cu:'m² di terrazza',
  say:'«Una guaina nuova su una terrazza, da noi, si fa intorno a {guaina}–{guainap} € al metro quadro, togliendo la vecchia a parte. Se c’è da rifare anche il pavimento sopra cambia molto: vengo a vedere com’è.»',
  up:'Pavimento sopra la guaina da demolire e rifare (si arriva a {terr} €/m²); pendenze sbagliate; scarichi e bocchettoni da rifare; materiale da portare su senza ascensore.'},
 {e:'🏢',t:'Facciata',v:['facc','pont26','pont','silox','rasarm'],calc:'facc',cu:'m² di facciata',
  say:'«Una facciata con ripristini e pittura al quarzo, da noi, è stata intorno a {facc} € al metro quadro, più il ponteggio (circa {pont26} € al metro quadro). Serve vedere lo stato dell’intonaco e dei frontalini.»',
  up:'Intonaco che si stacca (rasatura armata: {rasarm} €/m²); ferri scoperti; ponteggio su strada (suolo pubblico, PiMUS); balconi da ripristinare.'},
 {e:'🏠',t:'Balcone',v:['balcp','balc'],
  say:'«Rifare un balcone (pavimento, guaina, massetto, battiscopa), da noi, è stato intorno a {balcp} € a corpo. I frontalini rovinati sono un lavoro a parte.»',
  up:'Frontalini e soletta con ferri scoperti; serve il ponteggio o il cestello; balconi uno sopra l’altro in condominio.'},
 {e:'🏚️',t:'Tetto',v:['tegole','coppi','coverpan'],
  say:'«Per sostituire qualche tegola rotta, da noi, è stato intorno a {tegole} €. Rifare un tetto intero in coppi è un altro lavoro: su una casa singola è stato intorno a {coppi} € più il ponteggio. Devo salire a vedere.»',
  up:'Travi marce; guaina sotto da rifare; ponteggio; grondaie e comignoli.'},
 {e:'📐',t:'Cartongesso e tramezzi',v:['cart','tram','demot'],calc:'cart',cu:'m² di controsoffitto',
  say:'«Il controsoffitto in cartongesso si fa al metro quadro, un tramezzo nuovo anche. Mi dica le misure della stanza e al sopralluogo le do il prezzo.»',
  up:'Faretti e botole; altezze grandi; pareti con porte o curve; isolante dentro.'},
 {e:'⚡',t:'Impianti (con i nostri artigiani)',v:['elettb','punto','quadro','idrico','attacco'],
  say:'«Gli impianti li fanno i nostri elettricisti e idraulici di fiducia, con la dichiarazione di conformità. Per darle un prezzo devo vedere com’è l’impianto adesso.»',
  up:'Impianto vecchio da rifare tutto; quadro da cambiare; tracce nei muri e ripristini.'},
 {e:'🏗️',t:'Ristrutturazione completa',v:['ristr','sicur'],
  say:'«Una ristrutturazione completa di circa 100 m² con i bagni, da noi, è stata intorno a {ristr} €. Ogni casa è diversa: facciamo il sopralluogo e le scrivo tutto voce per voce.»',
  up:'Impianti tutti nuovi; spostamento di muri; infissi; finiture di pregio; pratiche e tecnico (CILA o SCIA).'},
 {e:'🔍',t:'Perdite e umidità',v:['ricerca','colonna','tubo'],
  say:'«Prima di tutto bisogna trovare da dove viene l’acqua. Vengo a vedere: spesso il problema è in un punto diverso da dove compare la macchia.»',
  up:'Perdita dentro il muro o sotto il pavimento; colonna condominiale; ponteggio per arrivare al punto.'}];
function voce(id){const p=P(id);if(!p)return '';const a=anno(p.f),old=a&&a<=2020;
 return `<div class="pr-v"><span>${esc(p.v)}<small>${esc(p.f)}${old?' · <span class="pr-old">⚠️ prezzo vecchio: chiedi a papà</span>':''}</small></span><b>${p.r?esc(p.r):'€ '+e0(p.p)}<small style="text-align:right">${esc(p.u)}</small></b></div>`}
const fill=t=>t.replace(/\{(\w+)\}/g,(m,id)=>{const p=P(id);return p?e0(p.p):'—'});
function prezzi(){C.prog(0);
 C.put(`<div class="ip-lab">💶 Fondamentale</div><h1 class="ip-t">Quanto costa, più o meno</h1>
 <p class="sub">I prezzi veri dei lavori di papà, per sapere cosa rispondere quando un cliente chiede «quanto viene?». Ogni prezzo ha accanto da dove viene.</p>
 <div class="pr-rule"><b>Le 3 regole al telefono</b><ol>
  <li><b>Mai un prezzo preciso a voce.</b> «Per darle un prezzo giusto devo vedere: il sopralluogo è gratuito e il preventivo scritto arriva entro 48 ore.»</li>
  <li><b>Se insiste, dai un “intorno a”</b> dai lavori già fatti: «Un lavoro così, da noi, è stato intorno a…». Mai sotto il prezzo di papà.</li>
  <li><b>Spiega cosa lo fa salire.</b> Così il cliente non si spaventa dopo, e capisce perché serve il sopralluogo.</li></ol></div>
 <button class="ip-go" id="prZ" style="width:100%;margin:4px 0 12px">🔎 Prezzario Sardegna 2026: cerca una lavorazione →</button>
 ${LAV.map((l,i)=>{const pp=l.v.map(P).filter(Boolean);if(!pp.length)return '';const old=pp.some(p=>{const a=anno(p.f);return a&&a<=2020});const k=l.calc&&P(l.calc);
  return `<details class="pr-c"><summary><i>${l.e}</i><div style="flex:1"><b>${esc(l.t)}</b><small>${pp.length} prezzi di papà${old?' · alcuni vecchi':''}</small></div><span style="color:#8a8698;font-size:20px">›</span></summary><div class="pr-in">
  <div class="pr-say">🗣️ ${esc(fill(l.say))}</div>
  ${l.v.map(voce).join('')}
  ${k?`<div class="pr-calc">Quanti ${esc(l.cu)}? <input inputmode="decimal" data-q="${i}" placeholder="es. 40"> <output data-o="${i}"></output></div>`:''}
  <div class="pr-up">⬆️ <b>Cosa fa salire il prezzo:</b> ${esc(fill(l.up))}</div></div></details>`}).join('')}
 <p class="sub" style="font-size:13px">Sono prezzi al cliente, IVA esclusa, dei lavori fatti da papà. Il tuo costo lo sai solo chiedendo i prezzi alle squadre (I miei cantieri → La squadra). Per il calcolo con materiali e ore usa “Quanto costa un lavoro”.</p>
 ${window.IMPK?'<button class="ip-go sec" id="prK" style="width:100%">🧮 Calcolo con materiali e ore →</button>':''}`);
 const B=C.box_();B._re=prezzi;B._id='pro:prezzi';
 B.oninput=e=>{const t=e.target;if(t.dataset.q==null)return;const l=LAV[+t.dataset.q],p=P(l.calc),q=nIt(t.value),o=B.querySelector(`[data-o="${t.dataset.q}"]`);
  o.textContent=isFinite(q)&&q>0&&p?`≈ € ${e0(q*p.p)} + IVA (a ${e0(p.p)} ${p.u}, prezzo di papà)`:''};
 B.onclick=e=>{if(e.target.closest('#prZ')){prezzario();return}if(e.target.closest('#prK')&&window.IMPK)IMPK.open()}}

/* ---------------- PREZZARIO REGIONE SARDEGNA 2026 (imp-prezzario.js, caricato solo quando serve) ---------------- */
let Z=null,ZQ='',ZC=-1,ZN=30;
const e2=v=>Number(v).toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2});
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,' ');
const SIN=[[/^pontegg/,['pontegg'],/noli opere/],[/^piastrell/,['piastrell','gres','ceramic'],/^pavimenti/],[/^cartonges/,['cartonges','gesso rivestit','lastre in gesso','lastre di gesso']],[/^(imbianc|pittur|dipin|tinteg)/,['tinteggiatur','pittur','idropittur']],[/^guain/,['guain','membran']],[/^(tett|copertur)/,['tett','copertur','tegol']],[/^(finestr|infiss|serrament)/,['finestr','infiss','serrament']],[/^(sottofond|massett)/,['massett','sottofond']],[/^(mattonell)/,['piastrell','ceramic','gres'],/^pavimenti/],[/^(tramezz|parete|pareti)/,['tramezz','pareti','parete']],[/^(murator|operai)/,['operaio']],[/^(demol|togli|rimoz|rimuov|smont)/,['demoli','rimozion','smontaggi','spicconatur']],[/^(fogn|scaric)/,['fogn','scaric']]];
const STOP=/^(di|da|del|della|dei|delle|il|la|lo|le|gli|i|un|una|per|con|in|a|e|al|su|mq|m2)$/;
function zLoad(ok,ko){if(Z)return ok();const fine=()=>{const D=window.IMPZD;if(!D)return ko();let p='';Z=D.v.map(v=>{p=p.slice(0,v[4])+v[5];const s=D.sub[v[3]];return{c:v[0],u:v[1],p:v[2],k:s[0],s:s[1],t:p,n:norm(p),ns:norm(s[1])}});ok()};
 if(window.IMPZD)return fine();const x=document.createElement('script');x.src='imp-prezzario.js';x.onload=fine;x.onerror=()=>{x.remove();ko()};document.head.appendChild(x)}
function zFind(q){const w=norm(q).split(/[^a-z0-9.,]+/).filter(x=>x&&!STOP.test(x));if(!w.length)return[];
 const g=w.map(x=>{const y=SIN.find(z=>z[0].test(x));return y?y[1]:[x.length>4?x.replace(/[aeiou]+$/,''):x]}),bo=w.map(x=>(SIN.find(z=>z[0].test(x))||[])[2]).filter(Boolean),dem=w.some(x=>/^(demol|togli|rimo|rimu|smont|raschi|spicc)/.test(x)),r=[];
 Z.forEach((v,i)=>{if(ZC>=0&&v.k!==ZC)return;let sc=0,lo=9;for(const a of g){let b=0;for(const x of a){const j=(' '+v.n).search(new RegExp('[^a-z0-9]'+x.replace(/[.]/g,'\\.')));if(j>=0)b=Math.max(b,j<60?5:j<200?3:1);if(v.ns.includes(x))b=Math.max(b,j>=0?7:4)}if(!b)return;sc+=b;lo=Math.min(lo,b)}
  if(/^(demol|rimoz|raschia|spiccon|smont)/.test(v.n))sc+=dem?5:-4;if(bo.some(x=>x.test(v.ns)))sc+=6;const cn=IMPZD.cap[v.k];sc+=cn==='Edilizia'?3:cn==='Manodopera'?2:cn==='Restauro'?1:0;r.push([sc,i,lo])});
 const h=r.filter(x=>x[2]>=3);return (h.length>4?h:r).sort((a,b)=>b[0]-a[0]||a[1]-b[1]).map(x=>x[1])}
const zU=u=>u==='ora'?'all’ora':/^(m|m²|m³|kg|kW|cm|dm²|W)$/.test(u)?'al '+u:u;
const zTit=t=>t.length<=230?t:t.slice(0,120).replace(/\s\S*$/,'')+' … '+t.slice(-95).replace(/^\S*\s/,'');
function zList(){const B=C.box_(),o=B.querySelector('#pzOut');if(!o)return;if(!ZQ.trim()){o.innerHTML='<p class="sub">Scrivi cosa ti serve, oppure tocca un esempio qui sopra.</p>';return}
 const r=zFind(ZQ);o.innerHTML=r.length?`<p class="sub" style="font-size:13px">${r.length} ${r.length===1?'voce trovata':'voci trovate'}. Tocca una voce per leggere cosa comprende.</p>`+r.slice(0,ZN).map(i=>{const v=Z[i];return `<details class="pr-c" data-z="${i}"><summary style="align-items:flex-start"><div style="flex:1;min-width:0"><small>${esc(IMPZD.cap[v.k])} · ${esc(v.s)}</small><span style="font-size:15px;line-height:1.35;overflow-wrap:anywhere">${esc(zTit(v.t))}</span></div><b style="font-size:16px;white-space:nowrap;text-align:right">€ ${e2(v.p)}<small>${esc(zU(v.u))}</small></b></summary><div class="pr-in"></div></details>`}).join('')+(r.length>ZN?'<button class="ip-go sec" id="pzMore" style="width:100%">Mostra altre voci</button>':''):'<p class="sub">Nessuna voce. Prova con una parola sola, per esempio “massetto” o “intonaco”'+(ZC>=0?', oppure tocca “Tutto”':'')+'.</p>'}
function prezzario(){C.prog(0);
 C.put(`<div class="ip-lab">Prezzi ufficiali</div><h1 class="ip-t">Prezzario Sardegna 2026</h1>
 <p class="sub">I prezzi della Regione per i lavori pubblici. Comprendono spese generali e utile dell’impresa; l’IVA è esclusa.</p>
 <div class="pr-up"><b>Come usarlo:</b> è un confronto, non il tuo prezzo. Leggi sempre cosa comprende la voce, poi guarda i prezzi di papà.</div>
 <div id="pzBox"><p class="sub">Carico il prezzario…</p></div>`);
 const B=C.box_();B._re=prezzario;B._id='pro:prezzario';B.oninput=null;B.onclick=null;
 zLoad(()=>{if(C.box_()._id!=='pro:prezzario')return;const x=B.querySelector('#pzBox');if(!x)return;
  x.innerHTML=`<input id="pzQ" type="search" enterkeyhint="search" autocomplete="off" aria-label="Cerca una lavorazione" placeholder="es. massetto, intonaco esterno" value="${esc(ZQ)}" style="width:100%;box-sizing:border-box;min-height:50px;font:inherit;font-size:17px;padding:8px 14px;border:2px solid #e0a442;border-radius:14px;background:#fff;color:inherit">
  <div>${['Intonaco','Massetto','Piastrelle','Tinteggiatura','Cartongesso','Guaina','Ponteggio','Demolizione pavimento','Operaio'].map(t=>`<button class="ks-chip" data-zq="${t}">${t}</button>`).join('')}</div>
  <select id="pzC" aria-label="Capitolo" style="width:100%;min-height:46px;margin-top:10px;font:inherit;font-size:16px;padding:6px 10px;border:1px solid #e5dfd6;border-radius:12px;background:#fff;color:inherit"><option value="-1">Tutto il prezzario</option>${IMPZD.cap.map((c,i)=>`<option value="${i}"${i===ZC?' selected':''}>${esc(c)}</option>`).join('')}</select>
  <div id="pzOut" style="margin-top:10px"></div>
  <p class="sub" style="font-size:12px">Fonte: Prezzario dei lavori pubblici 2026, Regione Autonoma della Sardegna (DGR 32/68 del 24/06/2026). Qui ci sono i capitoli utili a un’impresa edile, non tutto il prezzario.</p>`;zList();
  let tm;B.oninput=e=>{const t=e.target;if(t.id==='pzQ'){clearTimeout(tm);tm=setTimeout(()=>{ZQ=t.value;ZN=30;zList()},180);return}
   if(t.dataset.zn!=null){const v=Z[+t.dataset.zn],q=nIt(t.value),o=t.parentNode.querySelector('output');o.textContent=isFinite(q)&&q>0?`= € ${e2(q*v.p)} + IVA`:''}};
  B.onchange=e=>{if(e.target.id==='pzC'){ZC=+e.target.value;ZN=30;zList()}};
  B.onclick=e=>{const g=s=>e.target.closest(s);let t;
   if(t=g('[data-zq]')){ZQ=t.dataset.zq;ZN=30;B.querySelector('#pzQ').value=ZQ;zList();return}
   if(g('#pzMore')){ZN+=30;zList();return}
   if(t=g('[data-zcopy]')){const v=Z[+t.dataset.zcopy],x='SAR26_'+v.c+' – '+v.t+' – € '+e2(v.p)+' / '+v.u;(navigator.clipboard?navigator.clipboard.writeText(x):Promise.reject()).then(()=>C.toastI('Voce copiata'),()=>C.toastI('Copia non riuscita: tieni premuto sul testo'));return}
   if(t=g('summary')){const d=t.parentNode,n=d.querySelector('.pr-in');if(d.dataset.z!=null&&!n.innerHTML){const v=Z[+d.dataset.z];n.innerHTML=`<p style="overflow-wrap:anywhere">${esc(v.t)}</p>${v.u==='%'||v.u==='%/m²'?'':`<div class="pr-calc">Quantità (${esc(v.u)}) <input inputmode="decimal" data-zn="${d.dataset.z}" placeholder="es. 40"> <output></output></div>`}<p class="sub" style="font-size:12px">Codice SAR26_${esc(v.c)}</p><button class="ks-chip" data-zcopy="${d.dataset.z}">Copia la voce</button>`}}}
 },()=>{const x=B.querySelector('#pzBox');if(x)x.innerHTML='<p class="sub">Il prezzario non si è caricato. Controlla la connessione, torna indietro e riprova.</p>'})}

/* ---------------- KIT SOPRALLUOGO ---------------- */
const STR=[
 ['laser','Metro laser','Misure di stanze, pareti e altezze in un secondo, da solo.'],
 ['metro','Metro a nastro (5–8 m)','Per i pezzi piccoli: nicchie, porte, sanitari, gradini.'],
 ['livella','Livella (60 cm) o app livella','Pavimenti storti, pendenze di terrazze e balconi.'],
 ['igro','Igrometro per muri','Dice quanto è bagnato un muro: utile per umidità e infiltrazioni.'],
 ['torcia','Torcia','Sottotetti, cantine, vani scala, dietro i mobili.'],
 ['tel','Telefono carico + powerbank','Foto, app delle misure, WhatsApp al cliente.'],
 ['verb','Verbale di sopralluogo stampato (o nell’app)','Lo fai firmare: stato dei luoghi prima dei lavori.'],
 ['bv','Biglietti da visita','Uno al cliente, uno al vicino curioso, uno all’amministratore.'],
 ['dpi','Scarpe antinfortunistiche e guanti','Se sali su tetti, terrazze o cantieri aperti.'],
 ['scala','Scaletta piccola','Per guardare controsoffitti, botole e soffitti alti.'],
 ['spatola','Cacciavite o spatola','Per sentire se l’intonaco suona vuoto o si sbriciola.']];
const PRIMA=['Conferma l’appuntamento il giorno prima (messaggio pronto in I miei contatti)','Indirizzo, piano, citofono, parcheggio','Leggi le risposte della telefonata nel contatto','Apri l’app: Nuovo preventivo → Sopralluogo, per le misure','Telefono e laser carichi'];
const SUL=[
 ['Presentati e ascolta','Fatti raccontare il problema e come lo vorrebbe finito. Non parlare di prezzi adesso.'],
 ['Foto','Una generale per ogni stanza o lato, poi i dettagli: crepe, macchie, scarichi, quadro elettrico, contatori.'],
 ['Misure','Lunghezza, larghezza e altezza di ogni ambiente; porte e finestre. Le metti subito nell’app.'],
 ['Accessi','Piano, ascensore, scale strette, dove si ferma il furgone, dove mettere macerie o cassone, ZTL o suolo pubblico.'],
 ['Acqua e luce','Ci sono in cantiere? Il contatore regge gli attrezzi?'],
 ['Condominio','C’è un amministratore? Orari di lavoro, regolamento, permessi per parti comuni e facciata.'],
 ['Chi compra cosa','Piastrelle, sanitari, rubinetti, pitture: li sceglie il cliente o li mettiamo noi?'],
 ['Tempi','Quando vuole iniziare? Ci sono date fisse (trasloco, affittuari, estate)?'],
 ['Budget','«Ha già un’idea di quanto vuole spendere?» Aiuta a proporre la soluzione giusta.'],
 ['Pratiche','Si spostano muri, si tocca la facciata o la struttura? Allora serve il tecnico (CILA o SCIA).'],
 ['Saluta così','«Le mando il preventivo scritto entro 48 ore.» E fai firmare il verbale di sopralluogo.']];
const PER=[
 {k:'bagno',t:'🛁 Bagno',m:'Pavimento, pareti fino al soffitto, altezza; posizione di wc, bidet, lavabo, doccia o vasca; finestra e porta.',g:'Dove scende lo scarico del wc (colonna); tubi vecchi in ferro o piombo; muffa e ventilazione; pendenza per una doccia a filo pavimento.',c:'Vasca o doccia? Sanitari sospesi? Piastrelle già scelte? Si usa un altro bagno durante i lavori?',a:'Scarico del wc lontano dalla colonna: spostarlo può voler dire alzare il pavimento.'},
 {k:'cucina',t:'🍳 Cucina',m:'Pareti dove va la cucina, altezza, posizione di acqua, scarico, gas, prese.',g:'Tubo del gas (serve il tecnico abilitato); cappa con uscita all’esterno; quadro elettrico.',c:'Chi monta i mobili? Piano a induzione (più potenza elettrica)? Isola?',a:'Spostare acqua e scarico su un’isola: tracce nel pavimento.'},
 {k:'pav',t:'🧱 Pavimenti',m:'Superficie di ogni stanza, perimetro (battiscopa), soglie e gradini.',g:'Il vecchio pavimento si toglie o si posa sopra? Massetto che suona vuoto o è crepato? Altezza delle porte.',c:'Formato e tipo di piastrella; posa dritta, a spina o diagonale; chi la compra.',a:'Posa sopra il vecchio: alza il pavimento e le porte vanno tagliate.'},
 {k:'pitt',t:'🖌️ Pittura',m:'Pareti e soffitti di ogni stanza (lunghezza × altezza), meno porte e finestre grandi.',g:'Crepe, muffa, macchie d’acqua, pittura che si sfoglia; mobili da spostare.',c:'Colori? Stessi colori di ora? Casa abitata durante i lavori?',a:'Muffa che torna: prima va capito da dove viene l’umidità.'},
 {k:'terr',t:'💧 Terrazza o lastrico',m:'Superficie, perimetro (risvolti sui muretti), numero e posizione degli scarichi.',g:'Pendenze con la livella e un po’ d’acqua; guaina vecchia gonfia o crepata; dove compare la macchia sotto; soglie delle porte.',c:'Da quando perde? Quando piove forte o sempre? Si cammina sopra (pavimento) o no?',a:'Se la macchia è sotto una soglia o un muretto, il problema può essere lì e non in mezzo.'},
 {k:'umid',t:'🔍 Umidità e infiltrazioni',m:'Area della macchia, altezza da terra, distanza da tubi e finestre.',g:'Igrometro su più punti; macchia in basso (risalita) o in alto (tetto, terrazza, tubo); condensa sui vetri.',c:'Peggiora quando piove? D’inverno? C’è un bagno o una cucina dall’altra parte del muro?',a:'Non promettere niente prima di aver trovato la causa: si fa la ricerca della perdita.'},
 {k:'facc',t:'🏢 Facciata e balconi',m:'Larghezza e altezza di ogni lato, numero di balconi, lunghezza dei frontalini.',g:'Intonaco che suona vuoto, crepe, ferri scoperti nei frontalini, gronde e pluviali; spazio per il ponteggio; strada o marciapiede.',c:'Condominio: c’è già una delibera? Un tecnico? Colore deciso?',a:'Ponteggio su suolo pubblico: serve il permesso del Comune e il PiMUS.'},
 {k:'tetto',t:'🏚️ Tetto',m:'Lunghezza e larghezza delle falde, altezza della gronda.',g:'Tegole rotte o spostate, travi macchiate o marce (da dentro con la torcia), comignoli, grondaie.',c:'Perde in un punto o ovunque? È mai stato rifatto?',a:'Non salire sul tetto senza sicurezza: guarda da una finestra o dal sottotetto e fai foto.'},
 {k:'cart',t:'📐 Cartongesso',m:'Superficie del controsoffitto o della parete, altezza.',g:'Impianti che passano sopra; botole per la manutenzione; travi.',c:'Faretti? Isolante acustico o termico? Velette o gole luminose?',a:'Bagni e cucine: lastre idrofughe.'},
 {k:'casa',t:'🏗️ Casa intera',m:'Pianta di tutta la casa stanza per stanza (fai uno schizzo con le misure).',g:'Impianti (quadro, tubi), muri da spostare (portanti?), infissi, stato di bagni e cucina.',c:'Cosa vuole cambiare e cosa tenere? Ci vive durante i lavori? Ha un tecnico?',a:'Muri da spostare o finestre nuove: serve il tecnico prima del preventivo definitivo.'}];
let PK='bagno';
function kit(){C.prog(0);const K=C.S.get('kit',{h:{},c:{}})||{h:{},c:{}};K.h=K.h||{};K.c=K.c||{};const nh=STR.filter(s=>K.h[s[0]]).length;const per=PER.find(p=>p.k===PK);
 const row=(key,t,d,on)=>`<div class="ks-row"><button class="ks-ck ${on?'on':''}" data-ck="${esc(key)}" aria-label="Fatto">${on?'✓':''}</button><div><b>${esc(t)}</b>${d?`<small>${esc(d)}</small>`:''}</div></div>`;
 C.put(`<div class="ip-lab">🧰 Fondamentale</div><h1 class="ip-t">Pronto per il sopralluogo</h1>
 <p class="sub">Cosa portare, cosa guardare, cosa chiedere. Spunta mentre lo fai: alla fine hai tutto per il preventivo.</p>
 <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="ip-go" data-go="pv" style="flex:1">📏 Prendi le misure</button><button class="ip-go sec" data-go="ct" style="flex:1">📄 Verbale</button></div>
 <div class="ks-h">1. Gli strumenti <span style="color:#8a8698;font-weight:600">${nh}/${STR.length} ce l’ho</span></div>
 ${STR.map(([k,t,d])=>row('h:'+k,t,d,K.h[k])).join('')}
 <div class="ks-laser">📏 <b>Il metro laser che ti consiglio: Bosch GLM 50-27 CG Professional.</b><br>Laser verde, che si vede anche all’aperto e al sole; misura fino a 50 m, con precisione di circa ±1,5 mm; ha l’inclinometro (pendenze di terrazze e scale), il Bluetooth per mandare le misure al telefono, ed è protetto da polvere e acqua (IP65). Online si trova intorno ai 170–200 €, a volte in offerta sotto.<br><br><b>Alternativa:</b> Leica DISTO D2. Arriva a 100 m, è piccolo, ha il Bluetooth e un’app per le piantine; ma il laser è rosso e si vede meno al sole, e non ha l’inclinometro. Prezzo simile.<br><small>Controlla il prezzo del giorno su Amazon.it o in una rivendita prima di comprare.</small></div>
 <div class="ks-h">2. Prima di uscire</div>
 ${PRIMA.map((t,i)=>row('p:'+i,t,'',K.c['p:'+i])).join('')}
 <div class="ks-h">3. Sul posto, sempre</div>
 ${SUL.map(([t,d],i)=>row('s:'+i,t,d,K.c['s:'+i])).join('')}
 <div class="ks-h">4. Per questo lavoro</div>
 ${PER.map(p=>`<button class="ks-chip ${p.k===PK?'on':''}" data-pk="${p.k}">${esc(p.t)}</button>`).join('')}
 <dl class="ks-g"><dt>📏 Misura</dt><dd>${esc(per.m)}</dd><dt>👀 Guarda</dt><dd>${esc(per.g)}</dd><dt>❓ Chiedi</dt><dd>${esc(per.c)}</dd><dt>⚠️ Attento</dt><dd>${esc(per.a)}</dd></dl>
 <br><button class="ks-chip" id="ksReset">↺ Ricomincia le spunte per un nuovo sopralluogo</button>
 <br><button class="ip-go sec" data-go="pr" style="width:100%;margin-top:14px">💶 Quanto costa, più o meno →</button>`);
 const B=C.box_();B._re=kit;B._id='pro:kit';
 B.onclick=e=>{const g=s=>e.target.closest(s);let t;
  if(t=g('[data-ck]')){const[a,k]=t.dataset.ck.split(/:(.+)/);const o=a==='h'?K.h:K.c,kk=a==='h'?k:t.dataset.ck;o[kk]=o[kk]?0:1;C.S.set('kit',K);t.classList.toggle('on',!!o[kk]);t.textContent=o[kk]?'✓':'';if(a==='h'){const h=B.querySelector('.ks-h span');if(h)h.textContent=STR.filter(s=>K.h[s[0]]).length+'/'+STR.length+' ce l’ho'}return}
  if(t=g('[data-pk]')){PK=t.dataset.pk;const y=B.closest('.ip-body').scrollTop;kit();C.box_().closest('.ip-body').scrollTop=y;return}
  if(t=g('#ksReset')){if(!t.dataset.sure){t.dataset.sure=1;t.textContent='Tocca di nuovo per togliere le spunte (gli strumenti restano)';return}K.c={};C.S.set('kit',K);kit();return}
  if(t=g('[data-go]')){const w=t.dataset.go;if(w==='pv'&&window.IMPV)IMPV.open();if(w==='ct'&&window.IMPCT)IMPCT.open();if(w==='pr')prezzi()}}}
window.IMPSO={ctx:null,open(){C=this.ctx;if(!C)return;style();C.overlay('Pronto per il sopralluogo');kit()}};
window.IMPPR={ctx:null,LAV,open(){C=this.ctx;if(!C)return;style();C.overlay('Quanto costa, più o meno');prezzi()}};
})();
