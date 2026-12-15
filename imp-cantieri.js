/* "I miei cantieri": il piano ad albero dell'impresa dentro l'impresa (cagliaritano), da spuntare dal telefono.
   Struttura: rami (r) > sotto-rami (s) > punti [id, testo, dettaglio html facoltativo].
   Salva in S 'mc' {id:{ok:1,n:'nota'}}. Si apre da IMPQ.open(); strumenti di impresa.js in IMPQ.ctx. */
(function(){
const L=(t,u)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const R=[
{id:'f',e:'🧱',t:'Le fondamenta',w:'Prima del primo cliente · settimane 1–3',s:[
 {t:'La cartella dell’impresa',d:'Chiedila a papà e al commercialista: una copia PDF di ogni cosa sul telefono.',p:[
  ['f1','Visura camerale aggiornata','Dice chi è l’impresa e cosa può fare. Si scarica dal sito della Camera di commercio o la dà il commercialista.'],
  ['f2','DURC valido','Dura 120 giorni: segna sul telefono quando scade e rinnovalo prima.'],
  ['f3','Patente a crediti: numero e crediti','Senza patente non si lavora in cantiere. Sotto 15 crediti l’impresa si ferma.'],
  ['f4','Polizza di responsabilità civile (RCT/RCO)','Chiedi quanto copre e se copre anche i lavori fatti dai subappaltatori.'],
  ['f5','POS “base” dell’impresa','Il Piano operativo di sicurezza: da adattare a ogni cantiere.'],
  ['f6','Attestati di formazione sicurezza','Di papà, degli operai e tuoi.'],
  ['f7','Iscrizione alla Cassa Edile','Serve anche per il certificato di congruità sopra i 70.000 €.'],
  ['f8','Intestazione e stemma per i preventivi','Già pronti nell’app (Nuovo preventivo).'],
  ['f9','PEC e firma digitale dell’impresa','Servono per pratiche, SardegnaCAT e gare.']]},
 {t:'Cosa serve a te',p:[
  ['f10','Corso da preposto sulla sicurezza','Sui tuoi cantieri sorvegli tu chi lavora. Chiedi a papà con chi fa la formazione l’impresa.'],
  ['f11','Attrezzi da sopralluogo','Metro laser, metro a nastro, livella, torcia, scaletta, casco, scarpe antinfortunistiche, quaderno, power bank.'],
  ['f12','Il tecnico di riferimento','Il geometra o architetto che firma CILA e SCIA quando servono. Nome e numero qui sotto.'],
  ['f13','I fornitori e le condizioni','I magazzini dove compra papà (sono nelle sue fatture) e lo sconto o il conto aperto.']]},
 {t:'Prezzi giusti prima di vendere',p:[
  ['f14','Aggiornare con papà le 21 voci vecchie del listino','Sono segnate con ⚠️ nel listino dell’app.'],
  ['f15','Per ogni tipo di lavoro: quanto ti costa e quanto lo vendi','Costo = subappalto + materiali + smaltimento + sicurezza + spese generali. Nessun lavoro parte senza questo numero.']]},
 {t:'Il kit dei contratti',d:'Te li preparo io, già impostati. Vanno fatti rivedere UNA volta da un avvocato o dal commercialista prima di usarli.',p:[
  ['f16','Contratto d’appalto con il cliente privato','Lavori, prezzo, tempi, acconto, SAL, saldo, varianti solo per iscritto, garanzie. Deve contenere il permesso di subappaltare: nei lavori privati senza il consenso del cliente non si può ('+L('art. 1656 c.c.','https://www.brocardi.it/codice-civile/libro-quarto/titolo-iii/capo-vii/art1656.html')+').'],
  ['f17','Informativa e modulo di recesso','Se il contratto si firma a casa del cliente, lui può ripensarci per 14 giorni (30 se la visita non l’aveva chiesta lui). Se non lo informi, il termine si allunga. Pagamenti in quei giorni solo se chiede lui di iniziare subito ('+L('MIMIT','https://www.mimit.gov.it/it/mercato-e-consumatori/tutela-del-consumatore/diritti-del-consumatore/diritto-di-recesso')+'). Firmando in ufficio non vale. Eventuali eccezioni per i lavori edili: chiedile all’avvocato.'],
  ['f18','Contratto di subappalto','Per ogni squadra o artigiano: prezzo chiuso, tempi e penali, DURC, patente a crediti, POS, polizza, sicurezza, foto di ogni fase, pagamento dopo il controllo.'],
  ['f19','Informativa privacy','Obbligatoria per i dati del cliente.'],
  ['f20','Verbale di sopralluogo','Cosa hai visto e cosa è escluso, con foto.'],
  ['f21','Ordine di variante','Ogni lavoro in più: prezzo e firma PRIMA di farlo.'],
  ['f22','Verbale di inizio e di fine lavori','Con foto prima/dopo e firme.'],
  ['f23','Stato di avanzamento (SAL) e ricevuta d’acconto','Per ogni pagamento.']]},
 {t:'Tre regole sui soldi da conoscere',d:'Le applica il commercialista: tu devi saperle.',p:[
  ['f24','Responsabilità solidale','Se un subappaltatore non paga operai o contributi, per 2 anni possono chiederli anche all’impresa (art. 29 D.Lgs. 276/2003). Per questo controlli il DURC di tutti.'],
  ['f25','Reverse charge nel subappalto edile','L’IVA sulle fatture dei subappaltatori la versa l’impresa, non l’artigiano. Fattelo confermare dal commercialista.'],
  ['f26','Congruità della manodopera sopra i 70.000 €','Per i lavori privati da 70.000 € in su (IVA esclusa) serve il certificato della Cassa Edile prima del saldo; senza, sanzioni da 1.000 a 5.000 € e rischio per il bonus ('+L('lavoripubblici.it','https://www.lavoripubblici.it/news/congruita-manodopera-non-dichiara-dimostra-trasparenza-lavoro-regolare-36822')+').']]}]},
{id:'q',e:'👷',t:'La squadra',w:'Chi esegue · settimane 1–4',s:[
 {t:'I mestieri: almeno 2 nomi per ognuno',d:'Documenti da chiedere sempre: visura, DURC, patente a crediti, POS, polizza.',p:[
  ['q1','Muratori (squadra)','Demolizioni, tramezzi, intonaci, massetti.'],
  ['q2','Piastrellista','Bagni, cucine, pavimenti.'],
  ['q3','Idraulico','Bagni, cucine, perdite. A fine lavoro: dichiarazione di conformità (DM 37/08).'],
  ['q4','Elettricista','Impianti e bagni. A fine lavoro: dichiarazione di conformità (DM 37/08).'],
  ['q5','Pittore','Tinteggiature, scale, facciate.'],
  ['q6','Impermeabilizzatore','Guaine, terrazze, balconi.'],
  ['q7','Cartongessista','Controsoffitti e pareti.'],
  ['q8','Fabbro e serramentista','Ringhiere e infissi.'],
  ['q9','Ponteggi','Facciate e tetti: serve anche il PiMUS.'],
  ['q10','Rifiuti: cassoni e macerie','Iscrizione all’Albo Gestori Ambientali e formulario (FIR) a ogni viaggio.'],
  ['q11','Noleggi','Piattaforme, montacarichi: contratto di noleggio.']]},
 {t:'Dove trovarli',p:[
  ['q12','I contatti di papà','Chiedigli chi è affidabile e chi no.'],
  ['q13','I magazzini edili dove compra papà','Sanno chi lavora bene e chi paga.'],
  ['q14','I cantieri della zona','Quando vedi un lavoro fatto bene, chiedi chi l’ha fatto.'],
  ['q15','Gruppi Facebook e Subito.it','“Cerco piastrellista Cagliari”.']]},
 {t:'Come sceglierli (per ognuno)',p:[
  ['q16','Documenti in regola','Visura, DURC, patente a crediti, polizza.'],
  ['q17','2 lavori suoi visti di persona',''],
  ['q18','Prezzo chiuso su un lavoro tipo','Per esempio un bagno di 5 m²: così confronti.'],
  ['q19','Disponibilità e preavviso','Quando è libero, quanto prima va chiamato.'],
  ['q20','Prima un lavoro piccolo di prova','Poi quelli grandi.']]}]},
{id:'c',e:'📣',t:'I clienti',w:'Dove trovarli · dalla settimana 3, poi sempre',s:[
 {t:'I canali',d:'Per ogni contatto segna da dove arriva: dopo 2 mesi tieni solo i canali che portano lavori.',p:[
  ['c1','grupposolla.it: pagina “Richiedi un sopralluogo”','Con il tuo numero, WhatsApp e foto vere prima/dopo.'],
  ['c2','I 1000 biglietti da visita','A ogni sopralluogo, agenzia, cantiere e vicino.'],
  ['c3','Profilo Google dell’impresa','Foto, orari, zona. Una recensione chiesta a ogni cliente contento.'],
  ['c4','Agenzie immobiliari (Cagliari, Selargius, Quartu, Monserrato, Quartucciu)','Visita di persona: “Preventivo in 48 ore per i vostri acquirenti”.'],
  ['c5','Amministratori di condominio nuovi','Presentazione e numero per le urgenze (infiltrazioni, cornicioni).'],
  ['c6','Vicini dei cantieri','Cartello con il tuo numero e volantini nelle cassette.'],
  ['c7','Subito.it e gruppi Facebook di quartiere','Un annuncio con prima/dopo a settimana.'],
  ['c8','Portali di preventivi (ProntoPro, Instapro)','Contatti a pagamento: budget fisso al mese, tieni solo se rende.'],
  ['c9','Instagram e Facebook dell’impresa','Un prima/dopo e un video di cantiere a settimana; poi pubblicità mirata sul cagliaritano se porta contatti.']]}]},
{id:'p',e:'🤝',t:'Dal contatto al contratto',w:'Il processo, uguale ogni volta',s:[
 {t:'I 7 passi',p:[
  ['p1','Telefonata (5 minuti) con le domande fisse','Che lavoro, dove, quanto è grande, da quando, l’ha già visto qualcuno, c’è un condominio, è casa sua, tempi, bonus. Fissa il sopralluogo entro 48 ore.'],
  ['p2','Sopralluogo','Misure con l’app, foto di tutto, checklist del lavoro, cosa compra il cliente, accessi per scale e macerie, se servono pratica, ponteggio o suolo pubblico. Verbale di sopralluogo.'],
  ['p3','Preventivo entro 48 ore','Prima chiedi i prezzi alle squadre (sai il tuo costo), poi il preventivo con l’app nello stile di papà: cosa è escluso e validità 30 giorni.'],
  ['p4','Invio e richiamo dopo 5 giorni','PDF e messaggio; poi una telefonata.'],
  ['p5','Trattativa','Niente sconti a caso: se il prezzo è alto, togli o cambia una voce.'],
  ['p6','Firma','Contratto, preventivo allegato, privacy; se firmi a casa sua anche informativa e modulo di recesso.'],
  ['p7','Acconto sul conto dell’impresa','Con il bonus: bonifico parlante.']]}]},
{id:'k',e:'🏗️',t:'Il cantiere',w:'Dall’inizio alla fine',s:[
 {t:'Gli 8 passi',p:[
  ['k1','Prima di iniziare','Pratica (tramite il tecnico) se serve; suolo pubblico e PiMUS se c’è ponteggio su strada; notifica preliminare e coordinatore per la sicurezza se lavorano più imprese (quasi sempre se subappalti); avviso ad amministratore e vicini; cartello; contratti di subappalto firmati con DURC e POS controllati; materiali ordinati.'],
  ['k2','Il programma','Fasi in ordine, chi fa cosa e quando, consegne. Bagno: demolizione → impianti → prove di tenuta → massetto → impermeabilizzazione → piastrelle → sanitari → pittura.'],
  ['k3','Inizio lavori','Verbale e foto “prima”.'],
  ['k4','Ogni giorno','Diario (chi c’era, cosa ha fatto), foto, controllo di ogni fase PRIMA di chiuderla.'],
  ['k5','Varianti','Sempre con l’ordine firmato prima.'],
  ['k6','SAL','Incassi dal cliente, poi paghi i subappaltatori per il lavoro controllato.'],
  ['k7','Fine lavori','Giro con il cliente e lista ritocchi; dichiarazioni di conformità di idraulico ed elettricista; formulari dei rifiuti; foto “dopo”; verbale di fine lavori; saldo; recensione su Google.'],
  ['k8','Consuntivo','Quanto hai speso davvero e quanto ti è rimasto: si segna in Papà → Compiti veri.']]}]},
{id:'s',e:'💶',t:'I soldi',w:'Regole fisse',s:[
 {t:'Le regole',p:[
  ['s1','Conosci il costo prima di vendere','Subappalto, materiali, smaltimento, sicurezza, spese generali.'],
  ['s2','Incassa prima di pagare','L’acconto copre i materiali, ogni SAL copre il lavoro fatto.'],
  ['s3','Fattura sempre l’impresa','IVA 10% sulla manutenzione delle abitazioni, 22% su negozi e uffici.'],
  ['s4','Segui il margine di ogni cantiere','È il numero che dice se stai guadagnando.']]}]},
{id:'x',e:'🚧',t:'I problemi e cosa fare',w:'Da sapere prima che succedano',s:[
 {t:'Se succede…',p:[
  ['x1','Il cliente non paga un SAL','Ti fermi, per iscritto: il contratto lo prevede.'],
  ['x2','Un subappaltatore sparisce','Chiami il secondo nome dello stesso mestiere.'],
  ['x3','Un lavoro fatto male','Si rifà a spese di chi l’ha fatto, come scritto nel contratto di subappalto.'],
  ['x4','Spunta l’amianto','Ti fermi subito: ditta specializzata e ASL.'],
  ['x5','Un incidente','Prima i soccorsi, poi papà e l’assicurazione.'],
  ['x6','Lamentele dei vicini','Avvisi prima, rispetti gli orari, tieni pulito.']]}]},
{id:'m',e:'📊',t:'Come capisci se funziona',w:'Ogni mese',s:[
 {t:'I numeri del mese',p:[
  ['m1','Contatti e da dove arrivano',''],['m2','Sopralluoghi fatti',''],['m3','Preventivi inviati',''],['m4','Preventivi accettati (%)',''],['m5','Lavori finiti e margine totale',''],['m6','Recensioni ricevute','']]}]},
{id:'t',e:'📅',t:'Il calendario',w:'Le prime 6 settimane',s:[
 {t:'Le tappe',p:[
  ['t1','Settimane 1–3: cartella impresa, corso preposto, listino, contratti rivisti dall’avvocato',''],
  ['t2','Settimane 2–4: squadra, 2 nomi per mestiere, documenti, un lavoro di prova',''],
  ['t3','Settimane 3–6: Google, agenzie, amministratori, annunci, biglietti',''],
  ['t4','Dalla settimana 5: primi sopralluoghi e preventivi, il primo cantiere tuo','']]}]},
{id:'d',e:'❓',t:'Da chiedere a papà',w:'Le risposte le sa solo lui',s:[
 {t:'Domande',p:[
  ['d1','L’assicurazione copre anche i lavori dei subappaltatori?','',1],
  ['d2','Chi è il tecnico di riferimento per pratiche e sicurezza (POS, coordinatore)?','',1],
  ['d3','L’impresa ha un avvocato che possa rivedere i contratti una volta?','',1]]}]}
];
let C,M;
const save=()=>C.S.set('mc',M);
const all=r=>r.s.flatMap(s=>s.p);
const done=list=>list.filter(p=>M[p[0]]&&M[p[0]].ok).length;
function style(){if(document.getElementById('mcStyle'))return;const s=document.createElement('style');s.id='mcStyle';s.textContent=`
.mc-r{display:flex;gap:12px;align-items:center;width:100%;text-align:left;margin-top:10px;padding:14px;border-radius:16px;border:1px solid var(--line,#e5dfd6);background:#fff;font:inherit;color:inherit}
.mc-r i{font-style:normal;font-size:26px}.mc-r b{display:block;font-size:17px}.mc-r small{display:block;color:#8a8698;font-size:13px}
.mc-bar{height:6px;border-radius:4px;background:#eee;margin-top:6px;overflow:hidden}.mc-bar u{display:block;height:100%;background:#4f8f70}
.mc-s{margin:18px 0 6px;font-weight:900;font-size:15px}.mc-sd{color:#6b6878;font-size:14px;margin:0 0 6px}
.mc-p{border-top:1px solid var(--line,#eee);padding:10px 0}.mc-row{display:flex;gap:10px;align-items:flex-start}
.mc-ck{flex:none;width:30px;height:30px;border-radius:9px;border:2px solid #c9c2b8;background:#fff;font-size:18px;line-height:1;color:#fff}.mc-ck.on{background:#4f8f70;border-color:#4f8f70}
.mc-tx{flex:1;text-align:left;background:none;border:0;font:inherit;font-size:16px;padding:3px 0;color:inherit}.mc-tx.on{color:#8a8698;text-decoration:line-through}
.mc-d{margin:6px 0 0 40px;font-size:14px;color:#4b4858;line-height:1.45}.mc-chip{min-height:38px;padding:0 12px;border-radius:19px;border:1px solid #e5dfd6;background:#fff;font:inherit;font-size:14px}.mc-d a{color:#c9761c;font-weight:700}.mc-d textarea{width:100%;box-sizing:border-box;margin-top:8px;min-height:60px;font:inherit;font-size:15px;padding:8px;border:1px solid #e5dfd6;border-radius:10px}`;document.head.appendChild(s)}
function home(){const tot=R.flatMap(all),n=done(tot);C.prog(n/tot.length);
 C.put(`<div class="ip-lab">Impresa</div><h1 class="ip-t">I miei cantieri</h1><p class="sub">L’impresa dentro l’impresa: trovi tu i lavori, li fai eseguire a squadre fidate e li guidi tu. L’Impresa Solla firma e fattura. Spunta ogni punto quando è fatto.</p>
 <div class="ip-card" style="font-size:15px"><b>${n} su ${tot.length} fatti</b><div class="mc-bar"><u style="width:${Math.round(n/tot.length*100)}%"></u></div></div>
 ${R.map(r=>{const p=all(r),k=done(p);return `<button class="mc-r" data-r="${r.id}"><i>${r.e}</i><div style="flex:1"><b>${C.esc(r.t)}</b><small>${C.esc(r.w)} · ${k}/${p.length}</small><div class="mc-bar"><u style="width:${Math.round(k/p.length*100)}%"></u></div></div><span style="font-size:20px;color:#8a8698">›</span></button>`}).join('')}
 <p class="sub" style="margin-top:14px">Prossimi passi: i contratti compilabili, la tua squadra con le schede, i contatti dei clienti dal primo sopralluogo al saldo.</p>`);
 C.box_().onclick=e=>{const b=e.target.closest('[data-r]');if(b){C.box_().onclick=null;ramo(R.find(r=>r.id===b.dataset.r))}}}
function ramo(r,openId){const p=all(r);C.prog(done(p)/p.length);
 C.put(`<button class="ip-mini" id="mcBack">‹ I miei cantieri</button><div class="ip-lab">${r.e} ${C.esc(r.w)}</div><h1 class="ip-t">${C.esc(r.t)}</h1>
 ${r.s.map(s=>`<div class="mc-s">${C.esc(s.t)} <span style="color:#8a8698;font-weight:600">${done(s.p)}/${s.p.length}</span></div>${s.d?`<p class="mc-d" style="margin:0 0 6px">${s.d}</p>`:''}
  ${s.p.map(([id,t,d,ask])=>{const m=M[id]||{};return `<div class="mc-p" id="mc_${id}"><div class="mc-row"><button class="mc-ck ${m.ok?'on':''}" data-ck="${id}" aria-label="Fatto">${m.ok?'✓':''}</button><button class="mc-tx ${m.ok?'on':''}" data-op="${id}">${C.esc(t)}${m.n?' 📝':''}</button></div>
   <div class="mc-d" data-dt="${id}" ${openId===id?'':'hidden'}>${d||''}${ask?`<br><button class="mc-chip" data-ask="${id}" style="margin-top:8px">+ Aggiungi a “Domande per papà”</button>`:''}<textarea data-n="${id}" placeholder="I tuoi appunti: nomi, numeri, date…">${C.esc(m.n||'')}</textarea></div></div>`}).join('')}`).join('')}`);
 const B=C.box_();B.querySelector('#mcBack').onclick=home;
 B.onclick=e=>{const ck=e.target.closest('[data-ck]'),op=e.target.closest('[data-op]'),as=e.target.closest('[data-ask]');
  if(ck){const id=ck.dataset.ck,m=M[id]=M[id]||{};m.ok=m.ok?0:1;save();ck.classList.toggle('on',!!m.ok);ck.textContent=m.ok?'✓':'';B.querySelector(`[data-op="${id}"]`).classList.toggle('on',!!m.ok);C.prog(done(p)/p.length);if(m.ok)C.toastI('Fatto ✓');return}
  if(op){const d=B.querySelector(`[data-dt="${op.dataset.op}"]`);d.hidden=!d.hidden;return}
  if(as){const t=all(r).find(x=>x[0]===as.dataset.ask)[1];if(C.addAsk)C.addAsk(t,'I miei cantieri');return}};
 B.addEventListener('input',e=>{const t=e.target.closest('[data-n]');if(!t)return;const m=M[t.dataset.n]=M[t.dataset.n]||{};m.n=t.value;save()})}
window.IMPQ={ctx:null,open(){C=this.ctx;if(!C)return;M=C.S.get('mc',{})||{};style();C.overlay('I miei cantieri');home()}};
})();
