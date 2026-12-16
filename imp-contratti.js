/* "I miei contratti": i modelli dell'impresa dentro l'impresa, compilati con i dati del lavoro.
   Un fascicolo per lavoro (S 'ct'), i dati dell'impresa in S 'ctImp', "rivisti dall'avvocato" in S 'ctOk'.
   Ogni documento: anteprima, PDF (jsPDF) e testo da copiare. Finché l'avvocato non li ha rivisti, escono come BOZZA.
   I dati dei clienti restano solo sul telefono: nel codice non c'è nessun nome. */
(function(){
let C,L,X;
const IMPRESA={nome:'Impresa Solla.G. di Gianluca Solla e C. s.a.s.',sede:'Via del Lavoro 5/B – 09047 Selargius (CA)',piva:'03620060925',rea:'CA-285213',pec:'03620060925@impresa.italia.it',leg:'Gianluca Solla'};
const e2=v=>Number(v).toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2});
const nIt=v=>{v=String(v??'').trim().replace(/\s|€/g,'');if(!v)return NaN;if(v.includes(','))v=v.replace(/\./g,'').replace(',','.');return parseFloat(v)};
const B_='______________';
const b=v=>String(v??'').trim()||B_;
const eur=v=>{const n=nIt(v);return isFinite(n)?'€ '+e2(n):'€ '+B_};
const dt=v=>v&&/^\d{4}-\d\d-\d\d$/.test(v)?v.split('-').reverse().join('/'):b(v);
const oggi=()=>new Date().toISOString().slice(0,10);
const esc=s=>C.esc(s);
const save=()=>{if(X){X.agg=new Date().toISOString();const i=L.findIndex(y=>y.id===X.id);if(i>=0)L[i]=X;else L.unshift(X)}C.S.set('ct',L)};
const IMPd=()=>{const m=C.S.get('mc',{})||{},f4=(m.f4&&m.f4.v)||{},f12=(m.f12&&m.f12.v)||{},pv=C.S.get('pvImp',{})||{};
 return Object.assign({tel:(pv.tel||'TEL. 345 4878320').replace(/^TEL\.?\s*/i,''),polC:f4['Compagnia']||'',polN:f4['Numero polizza']||'',polM:f4['Massimale']||'',tec:f12['Nome']||''},C.S.get('ctImp',{})||{})};
const OK=()=>!!C.S.get('ctOk',0);

/* ---------- campi ---------- */
const CASA='a casa del cliente o in cantiere',UFF='nell’ufficio dell’impresa';
const G=[
 {t:'👤 Il cliente',f:[['cn','Nome e cognome (o ditta)'],['ccf','Codice fiscale'],['cres','Residenza (via, numero, città)'],['ctel','Telefono','tel'],['cmail','Email']]},
 {t:'🏠 Il lavoro e il prezzo',f:[['ind','Indirizzo del cantiere'],['ogg','Lavori, in breve (es. rifacimento bagno)'],['pvn','Preventivo: numero o data'],['imp','Prezzo concordato, senza IVA (€)','num'],['iva','IVA % (la decide il commercialista)','num'],['mis','Come si calcola il prezzo','sel',['a corpo (prezzo fisso)','a misura (quantità vere × prezzi del preventivo)']]]},
 {t:'💶 Pagamenti',f:[['acc','Acconto (€)','num'],['sal','Pagamenti intermedi (es. 30% a fine demolizioni)'],['sgg','Saldo: entro quanti giorni dalla fine lavori','num']]},
 {t:'📅 Tempi',f:[['ini','Inizio lavori entro il','date'],['dur','Durata (giorni lavorativi)','num'],['pen','Penale per ritardo, € al giorno (vuoto = nessuna)','num'],['penmax','Penale massima totale (€)','num']]},
 {t:'✍️ Firma, permessi e sicurezza',f:[['luogo','Dove si firma','sel',[CASA,UFF]],['visita','La visita a casa','sel',['l’ha chiesta il cliente','non l’aveva chiesta il cliente (recesso 30 giorni)']],['subito','Il cliente vuole iniziare prima della fine del recesso?','sel',['no','sì, lo chiede per iscritto']],['prat','Pratica edilizia','sel',['non serve','CILA','SCIA','Permesso di costruire','da verificare con il tecnico']],['pratchi','La pratica la presenta','sel',['il cliente, con il suo tecnico','l’impresa, tramite il suo tecnico']],['tec','Tecnico / direttore dei lavori'],['csic','Coordinatore per la sicurezza (serve se lavora più di una ditta)'],['citta','Città della firma'],['dfirma','Data della firma','date']]}];
const IG=[['tel','Telefono dell’impresa','tel'],['polC','Polizza RC: compagnia'],['polN','Polizza RC: numero'],['polM','Polizza RC: massimale'],['tec','Tecnico di riferimento dell’impresa']];
/* documenti: [id, titolo, quando si usa, campi propri] */
const D=[
 ['sop','Verbale di sopralluogo','Al primo incontro in casa: stato dei luoghi, accessi, misure.',[['data','Data','date'],['pres','Presenti'],['stato','Com’è adesso (stato dei luoghi)','ta'],['acc','Accessi: piano, ascensore, scale, parcheggio','ta'],['serv','Acqua e luce disponibili in cantiere?','sel',['sì','no','da verificare']],['cond','Condominio: regole, orari, permessi','ta'],['note','Altre note','ta']]],
 ['app','Contratto d’appalto','Con il cliente: lavori, prezzo, tempi e permesso di subappaltare.',[]],
 ['rec','Informativa e modulo di recesso','Se firmi a casa del cliente: va consegnata insieme al contratto.',[]],
 ['pri','Informativa privacy','Si consegna con il contratto.',[]],
 ['sub','Contratto di subappalto','Con la squadra che esegue: prezzo chiuso, tempi, documenti.',[['ditta','Ditta del subappaltatore'],['sede','Sede'],['piva','Partita IVA'],['leg','Legale rappresentante'],['pat','Patente a crediti n.'],['tel','Telefono','tel'],['lav','Lavorazioni affidate','ta'],['prz','Prezzo chiuso, senza IVA (€)','num'],['mat','Materiali','sel',['li fornisce l’impresa','li fornisce il subappaltatore (compresi nel prezzo)']],['ini','Inizio','date'],['fin','Fine','date'],['pen','Penale per ritardo, € al giorno','num'],['pgg','Pagamento: giorni dalla fattura','num'],['dfirma','Data della firma','date']]],
 ['ini','Verbale di inizio lavori','Il primo giorno di cantiere.',[['data','Data di inizio','date'],['chiavi','Chiavi consegnate all’impresa','sel',['sì','no']],['ditte','Ditte presenti (anche in subappalto)'],['stato','Note sullo stato dei luoghi','ta'],['fine','Fine lavori prevista','date']]],
 ['var','Ordine di variante','Ogni volta che il cliente cambia qualcosa: prima si firma, poi si fa.',[['n','Numero della variante','num'],['data','Data','date'],['descr','Cosa cambia','ta'],['imp','Importo in più (o in meno con il segno −), senza IVA (€)'],['gg','Giorni lavorativi in più','num']]],
 ['sal','Stato di avanzamento (SAL)','Per chiedere un pagamento intermedio.',[['n','Numero del SAL','num'],['data','Data','date'],['fino','Lavori eseguiti fino al','date'],['eseg','Valore dei lavori eseguiti finora, senza IVA (€)','num'],['pag','Già pagato finora, senza IVA (€)','num'],['sgg','Da pagare entro quanti giorni','num'],['descr','Lavori eseguiti (in breve)','ta']]],
 ['ric','Ricevuta d’acconto','Quando il cliente ti dà un acconto.',[['data','Data del pagamento','date'],['imp','Importo ricevuto (€)','num'],['modo','Pagato con','sel',['bonifico','assegno','altro (scrivilo nelle note)']],['note','Note','ta']]],
 ['fin','Verbale di fine lavori e consegna','L’ultimo giorno: consegna, difetti da sistemare, saldo.',[['data','Data','date'],['dif','Piccoli difetti da sistemare (vuoto = nessuno)','ta'],['entro','Da sistemare entro il','date'],['saldo','Saldo ancora da pagare (€)','num'],['dich','Dichiarazioni di conformità degli impianti consegnate','sel',['non servono','sì, consegnate','da consegnare']]]]];
const DOC=id=>D.find(d=>d[0]===id);

/* ---------- testi ---------- */
const DEF=fs=>Object.fromEntries(fs.filter(f=>f[2]==='sel').map(f=>[f[0],f[3][0]]));
const fill=(def,o)=>{const r=Object.assign({},def);for(const k in o)if(String(o[k]??'').trim()!=='')r[k]=o[k];return r};
function testo(id,x0,I){const x=fill(DEF(G.flatMap(g=>g.f)),x0),e=fill(DEF((DOC(id)||[,,,[]])[3]),(x0.e&&x0.e[id])||{}),T=[],h=t=>T.push(['h',t]),a=t=>T.push(['a',t]),p=t=>T.push(['p',t]),s=l=>T.push(['sign',l]);
 const impresa=`${IMPRESA.nome}, con sede in ${IMPRESA.sede}, C.F. e P.IVA ${IMPRESA.piva}, REA ${IMPRESA.rea}, PEC ${IMPRESA.pec}, in persona del legale rappresentante ${IMPRESA.leg} (di seguito “l’Impresa”)`;
 const cliente=`${b(x.cn)}, C.F. ${b(x.ccf)}, residente in ${b(x.cres)}, tel. ${b(x.ctel)}${x.cmail?', email '+x.cmail:''} (di seguito “il Committente”)`;
 const casa=(x.luogo||CASA)===CASA,gg=/non/.test(x.visita||'')?30:14,ivaT=isFinite(nIt(x.iva))?` più IVA al ${x.iva}%`:' più IVA di legge';
 const luogoData=`${b(x.citta)}, ${dt(x.dfirma)}`;
 const pol=I.polC||I.polN?`L’Impresa è assicurata per la responsabilità civile con ${b(I.polC)}, polizza n. ${b(I.polN)}${I.polM?', massimale '+I.polM:''}.`:`L’Impresa è assicurata per la responsabilità civile con ${B_}, polizza n. ${B_}.`;
 if(id==='app'){h('CONTRATTO DI APPALTO PER LAVORI EDILI');p('Tra '+cliente+'\ne\n'+impresa+'\nsi conviene quanto segue.');
  a('Art. 1 – Oggetto');p(`Il Committente affida all’Impresa, che accetta, l’esecuzione dei seguenti lavori: ${b(x.ogg)}, nell’immobile in ${b(x.ind)}. I lavori sono descritti nel preventivo ${b(x.pvn)}, che, firmato dalle parti, fa parte di questo contratto. Ciò che non è scritto nel preventivo non è compreso, salvo accordo scritto.`);
  a('Art. 2 – Prezzo');p(/misura/.test(x.mis||'')?`Il prezzo si calcola a misura: quantità realmente eseguite, misurate insieme dalle parti, moltiplicate per i prezzi unitari del preventivo. L’importo previsto è di ${eur(x.imp)}${ivaT}.`:`Il prezzo è fisso, a corpo: ${eur(x.imp)}${ivaT}. Cambia solo con un ordine di variante firmato (art. 7).`);
  a('Art. 3 – Pagamenti');p(`Acconto: ${eur(x.acc)}${casa?', da versare all’inizio dei lavori':', alla firma'}. Pagamenti intermedi: ${b(x.sal)}, su stato di avanzamento lavori (SAL) presentato dall’Impresa. Saldo: entro ${b(x.sgg)} giorni dal verbale di fine lavori. I pagamenti si fanno con bonifico o altro mezzo tracciabile; per ogni pagamento l’Impresa emette fattura.`);
  a('Art. 4 – Tempi');p(`I lavori iniziano entro il ${dt(x.ini)}${casa&&!/^sì/.test(x.subito||'')?' e comunque dopo la scadenza del termine di recesso (art. 11)':''} e durano ${b(x.dur)} giorni lavorativi. Il termine si allunga per: maltempo che impedisce il lavoro, varianti, ritardi del Committente o di forniture da lui scelte, attesa di permessi, cause di forza maggiore.`+(isFinite(nIt(x.pen))&&nIt(x.pen)>0?` Per ogni giorno di ritardo dovuto all’Impresa è prevista una penale di ${eur(x.pen)}${isFinite(nIt(x.penmax))?`, fino a un massimo di ${eur(x.penmax)}`:''}.`:''));
  a('Art. 5 – Permessi e sicurezza');p(`Pratica edilizia: ${b(x.prat)}${/non serve/.test(x.prat||'')?'':`, presentata da ${b(x.pratchi)}`}. Tecnico / direttore dei lavori: ${b(x.tec)}. Il Committente sa di essere responsabile dei lavori per la sicurezza (D.Lgs. 81/2008): se nel cantiere lavora più di un’impresa, anche in subappalto, nomina il coordinatore per la sicurezza (art. 90): ${b(x.csic)}.`);
  a('Art. 6 – Subappalto');p('Il Committente autorizza fin d’ora l’Impresa ad affidare in subappalto parti dei lavori (art. 1656 c.c.) a ditte in regola con DURC e patente a crediti. Verso il Committente resta responsabile solo l’Impresa.');
  a('Art. 7 – Varianti');p('Ogni modifica ai lavori si concorda prima, per iscritto, con un ordine di variante firmato da entrambi, che indica il prezzo e i giorni in più o in meno (artt. 1659–1661 c.c.).');
  a('Art. 8 – Impegni del Committente');p('Il Committente garantisce l’accesso al cantiere, l’acqua e l’energia elettrica, uno spazio per i materiali, i locali liberi da mobili e oggetti, e i permessi del condominio se servono.');
  a('Art. 9 – Materiali e rifiuti');p('I materiali sono forniti dall’Impresa, salvo quanto scritto nel preventivo. Se il Committente sceglie materiali più costosi di quelli previsti, la differenza si paga a parte. I rifiuti del cantiere sono smaltiti a norma di legge dall’Impresa.');
  a('Art. 10 – Garanzia e assicurazione');p('L’Impresa garantisce i lavori come previsto dagli artt. 1667–1669 c.c.: i difetti vanno segnalati entro 60 giorni dalla scoperta e la garanzia dura 2 anni dalla consegna; per i gravi difetti dell’edificio vale il termine di 10 anni. '+pol);
  a('Art. 11 – Recesso');p((casa?`Il contratto è firmato fuori dai locali dell’Impresa: il Committente, se consumatore, può recedere entro ${gg} giorni dalla firma, senza dare motivi, con il modulo allegato o con qualsiasi dichiarazione chiara inviata all’Impresa (artt. 52 e seguenti D.Lgs. 206/2005, Codice del consumo). Se ha chiesto per iscritto di iniziare prima, in caso di recesso paga la parte di lavori già eseguita (art. 57). `:'')+'Dopo, il Committente può comunque recedere dal contratto pagando le spese sostenute, i lavori eseguiti e il mancato guadagno dell’Impresa (art. 1671 c.c.).');
  a('Art. 12 – Fine lavori');p('Alla fine dei lavori le parti firmano il verbale di fine lavori e consegna, dove si scrivono gli eventuali piccoli difetti da sistemare e la data entro cui l’Impresa li sistema.');
  a('Art. 13 – Dati personali e norme');p('I dati del Committente sono trattati come scritto nell’informativa privacy allegata. Per quanto non scritto valgono il codice civile (artt. 1655 e seguenti) e, se il Committente è un consumatore, il Codice del consumo.');
  p('Allegati: preventivo firmato'+(casa?'; informativa e modulo di recesso':'')+'; informativa privacy.');p(luogoData);s(['Il Committente','L’Impresa']);
  if(/^sì/.test(x.subito||'')&&casa){h('RICHIESTA DI INIZIO ANTICIPATO');p(`Io sottoscritto ${b(x.cn)} chiedo espressamente che i lavori inizino prima della scadenza del termine di recesso. So che, se recedo, dovrò pagare la parte di lavori già eseguita fino a quel momento (art. 57, comma 3, D.Lgs. 206/2005).`);p(luogoData);s(['Il Committente'])}}
 if(id==='rec'){h('INFORMAZIONI PER IL CONSUMATORE E DIRITTO DI RECESSO');p('(contratto concluso fuori dei locali commerciali – artt. 49 e 52 D.Lgs. 206/2005)');
  p(`Chi siamo: ${IMPRESA.nome}, ${IMPRESA.sede}, P.IVA ${IMPRESA.piva}, tel. ${b(I.tel)}, PEC ${IMPRESA.pec}.`);
  p(`Lavori: ${b(x.ogg)} in ${b(x.ind)}, come descritti nel preventivo ${b(x.pvn)}. Prezzo: ${eur(x.imp)}${ivaT}. Pagamenti e tempi: come scritti nel contratto (artt. 3 e 4). Garanzia: artt. 1667–1669 c.c. Reclami: per telefono, per iscritto o alla PEC sopra indicati.`);
  a('Diritto di recesso');p(`Lei ha il diritto di recedere dal contratto, senza dare alcuna motivazione, entro ${gg} giorni dal giorno in cui lo ha firmato. Per farlo deve informarci con una dichiarazione esplicita (lettera, email o PEC agli indirizzi sopra). Può usare il modulo qui sotto, ma non è obbligatorio. Basta inviare la comunicazione prima della scadenza.`);
  p('Effetti del recesso: le restituiremo i pagamenti ricevuti senza ritardo e comunque entro 14 giorni da quando riceviamo la sua comunicazione, con lo stesso mezzo che ha usato lei, senza costi. Se ha chiesto di iniziare i lavori durante il periodo di recesso, ci dovrà un importo proporzionato ai lavori eseguiti fino alla comunicazione.');
  a('MODULO DI RECESSO');p('(compilare e restituire solo se si desidera recedere dal contratto)');
  p(`Destinatario: ${IMPRESA.nome}, ${IMPRESA.sede}, PEC ${IMPRESA.pec}`);
  p('Con la presente io/noi (*) notifichiamo il recesso dal mio/nostro (*) contratto per la prestazione dei seguenti servizi: '+b(x.ogg));p('Concluso il (*): '+B_);p('Nome del/dei consumatore/i: '+B_);p('Indirizzo del/dei consumatore/i: '+B_);p('Firma del/dei consumatore/i (solo se il modulo è inviato su carta): '+B_);p('Data: '+B_);p('(*) Cancellare la dicitura inutile.');
  a('Ricevuta');p(`Il Committente dichiara di aver ricevuto, su carta, copia del contratto firmato e di queste informazioni con il modulo di recesso.`);p(luogoData);s(['Il Committente'])}
 if(id==='pri'){h('INFORMATIVA SUL TRATTAMENTO DEI DATI PERSONALI');p('(art. 13 Regolamento UE 2016/679)');
  a('Titolare');p(`${IMPRESA.nome}, ${IMPRESA.sede}, PEC ${IMPRESA.pec}, tel. ${b(I.tel)}.`);
  a('Quali dati e perché');p('Nome, codice fiscale, indirizzi, telefono, email, dati dell’immobile e dei pagamenti. Li usiamo per preparare il preventivo, firmare ed eseguire il contratto (art. 6.1.b) e per gli obblighi di legge fiscali, contabili e di sicurezza (art. 6.1.c). Senza questi dati non possiamo fare il lavoro.');
  a('A chi li diamo');p('Solo a chi serve per il lavoro o per legge: commercialista, tecnici e direttore dei lavori, ditte in subappalto (solo indirizzo e dati utili al cantiere), banche, pubbliche amministrazioni.');
  a('Per quanto tempo');p('Per la durata del contratto e poi per 10 anni, come previsto per i documenti contabili (art. 2220 c.c.).');
  a('I suoi diritti');p('Può chiedere di vedere, correggere o cancellare i suoi dati, limitarne l’uso, opporsi o riceverli in formato elettronico (artt. 15–22 del Regolamento), scrivendo ai contatti sopra. Può fare reclamo al Garante per la protezione dei dati personali (garanteprivacy.it).');
  p(luogoData);p('Per presa visione:');s(['Il Committente'])}
 if(id==='sop'){h('VERBALE DI SOPRALLUOGO');p(`Il giorno ${dt(e.data)} presso l’immobile in ${b(x.ind)}, alla presenza di: ${b(e.pres)}, l’Impresa ha visto i luoghi per i lavori di: ${b(x.ogg)}.`);
  a('Stato dei luoghi');p(b(e.stato));a('Accessi');p(b(e.acc));a('Acqua e luce in cantiere');p(b(e.serv));a('Condominio');p(b(e.cond));if(e.note){a('Note');p(e.note)}
  p('Le misure prese servono a preparare il preventivo. Le foto fatte durante il sopralluogo restano all’Impresa e servono solo per questo lavoro.');s(['Il cliente','L’Impresa'])}
 if(id==='ini'){h('VERBALE DI INIZIO LAVORI');p(`Lavori: ${b(x.ogg)} – immobile in ${b(x.ind)} – contratto del ${dt(x.dfirma)} tra ${b(x.cn)} (Committente) e ${IMPRESA.nome} (Impresa).`);
  p(`Il giorno ${dt(e.data)} iniziano i lavori. Chiavi consegnate all’Impresa: ${b(e.chiavi)}. Ditte presenti in cantiere: ${b(e.ditte)}. Fine lavori prevista: ${dt(e.fine)}.`);a('Stato dei luoghi');p(e.stato||'Nessuna nota.');s(['Il Committente','L’Impresa'])}
 if(id==='var'){const v=nIt(e.imp),base=nIt(x.imp);h('ORDINE DI VARIANTE N. '+b(e.n));p(`Lavori: ${b(x.ogg)} – immobile in ${b(x.ind)} – contratto del ${dt(x.dfirma)}.`);
  a('Cosa cambia');p(b(e.descr));a('Prezzo e tempi');p(`Importo della variante: ${isFinite(v)?(v<0?'− ':'+ ')+'€ '+e2(Math.abs(v)):'€ '+B_}${ivaT}. Giorni lavorativi in più: ${b(e.gg)}.`+(isFinite(v)&&isFinite(base)?` Il prezzo del contratto passa da € ${e2(base)} a € ${e2(base+v)} (senza IVA), salvo altre varianti.`:''));
  p('Il Committente chiede questa modifica e l’Impresa la esegue alle condizioni sopra. Per tutto il resto vale il contratto.');p(`${b(x.citta)}, ${dt(e.data)}`);s(['Il Committente','L’Impresa'])}
 if(id==='sal'){const es=nIt(e.eseg),pg=nIt(e.pag),d=isFinite(es)?es-(isFinite(pg)?pg:0):NaN;h('STATO DI AVANZAMENTO LAVORI N. '+b(e.n));p(`Lavori: ${b(x.ogg)} – immobile in ${b(x.ind)} – Committente: ${b(x.cn)}.`);
  p(`Lavori eseguiti fino al ${dt(e.fino)}: ${b(e.descr)}.`);
  p(`Valore dei lavori eseguiti: ${eur(e.eseg)}\nGià pagato: ${eur(e.pag||0)}\nDa pagare con questo SAL: ${isFinite(d)?'€ '+e2(d):'€ '+B_}${ivaT}, entro ${b(e.sgg)} giorni, con bonifico. Seguirà fattura.`);p(`${b(x.citta)}, ${dt(e.data)}`);s(['L’Impresa','Il Committente, per accettazione'])}
 if(id==='ric'){h('RICEVUTA DI ACCONTO');p(`L’Impresa ${IMPRESA.nome} dichiara di aver ricevuto da ${b(x.cn)} la somma di ${eur(e.imp)}, pagata con ${b(e.modo)} il ${dt(e.data)}, come acconto per i lavori di ${b(x.ogg)} nell’immobile in ${b(x.ind)}, secondo il contratto del ${dt(x.dfirma)}. Per questo pagamento l’Impresa emette fattura.`);if(e.note)p(e.note);p(`${b(x.citta)}, ${dt(e.data)}`);s(['L’Impresa'])}
 if(id==='fin'){h('VERBALE DI FINE LAVORI E CONSEGNA');p(`Lavori: ${b(x.ogg)} – immobile in ${b(x.ind)} – contratto del ${dt(x.dfirma)} tra ${b(x.cn)} e ${IMPRESA.nome}.`);
  p(`Il giorno ${dt(e.data)} le parti hanno controllato insieme i lavori, che sono finiti. L’immobile è consegnato al Committente.`);
  a('Piccoli difetti da sistemare');p(e.dif?`${e.dif}\nL’Impresa li sistema entro il ${dt(e.entro)}.`:'Nessuno.');
  a('Impianti');p('Dichiarazioni di conformità (DM 37/2008): '+b(e.dich)+'.');
  a('Saldo');p(`Resta da pagare: ${eur(e.saldo)}${ivaT}, entro ${b(x.sgg)} giorni da oggi, come da contratto. Da oggi decorre la garanzia (art. 10 del contratto).`);s(['Il Committente','L’Impresa'])}
 if(id==='sub'){h('CONTRATTO DI SUBAPPALTO');p(`Tra ${impresa.replace('(di seguito “l’Impresa”)','(di seguito “l’Appaltatore”)')}\ne\n${b(e.ditta)}, con sede in ${b(e.sede)}, P.IVA ${b(e.piva)}, in persona di ${b(e.leg)}, patente a crediti n. ${b(e.pat)} (di seguito “il Subappaltatore”).`);
  p(`Premesso che l’Appaltatore esegue lavori di ${b(x.ogg)} nell’immobile in ${b(x.ind)}, con contratto del ${dt(x.dfirma)} nel quale il committente ha autorizzato il subappalto (art. 1656 c.c.), si conviene quanto segue.`);
  a('Art. 1 – Oggetto');p(`L’Appaltatore affida al Subappaltatore, che accetta: ${b(e.lav)}. Il lavoro va fatto a regola d’arte, con mezzi e personale del Subappaltatore, seguendo le indicazioni dell’Appaltatore e del direttore dei lavori.`);
  a('Art. 2 – Prezzo');p(`Prezzo chiuso: ${eur(e.prz)} più IVA (se dovuta, con inversione contabile, art. 17, comma 6, lett. a, DPR 633/1972: lo conferma il commercialista). Comprende manodopera, attrezzi, trasporti, pulizia e smaltimento dei propri rifiuti. Materiali: ${b(e.mat)}. Il prezzo non cambia, salvo varianti ordinate per iscritto dall’Appaltatore.`);
  a('Art. 3 – Tempi e penale');p(`Inizio: ${dt(e.ini)}. Fine: ${dt(e.fin)}.`+(isFinite(nIt(e.pen))&&nIt(e.pen)>0?` Per ogni giorno di ritardo dovuto al Subappaltatore, penale di ${eur(e.pen)}.`:''));
  a('Art. 4 – Pagamento');p(`Entro ${b(e.pgg)} giorni dalla fattura, dopo il controllo del lavoro da parte dell’Appaltatore e con DURC regolare. L’Appaltatore può sospendere i pagamenti finché il Subappaltatore non dimostra di aver pagato retribuzioni e contributi dei suoi lavoratori (art. 29 D.Lgs. 276/2003).`);
  a('Art. 5 – Documenti prima di entrare in cantiere');p('Visura camerale, DURC valido, patente a crediti (art. 27 D.Lgs. 81/2008), POS, polizza di responsabilità civile, elenco dei lavoratori con formazione e idoneità sanitaria (Allegato XVII D.Lgs. 81/2008). I lavoratori sono assunti regolarmente, con contratto dell’edilizia, e portano la tessera di riconoscimento (art. 26, comma 8, D.Lgs. 81/2008).');
  a('Art. 6 – Sicurezza');p('Il Subappaltatore rispetta il D.Lgs. 81/2008, il piano di sicurezza del cantiere e il proprio POS; usa attrezzature a norma e fa usare i dispositivi di protezione ai suoi lavoratori.');
  a('Art. 7 – Responsabilità e assicurazione');p('Il Subappaltatore risponde dei danni causati da lui e dai suoi lavoratori a persone e cose e tiene indenne l’Appaltatore da ogni richiesta per questi danni. Mantiene valida per tutto il lavoro la propria polizza di responsabilità civile.');
  a('Art. 8 – Divieto di ulteriore subappalto');p('Il Subappaltatore non può affidare ad altri, neanche in parte, il lavoro senza il consenso scritto dell’Appaltatore.');
  a('Art. 9 – Garanzia');p('Il Subappaltatore garantisce il suo lavoro per gli stessi tempi per cui l’Appaltatore lo garantisce al committente (artt. 1667–1670 c.c.) e ripara a sue spese i difetti che gli vengono segnalati.');
  a('Art. 10 – Risoluzione');p('Il contratto si risolve per dichiarazione scritta dell’Appaltatore (art. 1456 c.c.) se: il DURC diventa irregolare, la patente a crediti è sospesa o revocata, sono violate le norme di sicurezza, il lavoro è affidato ad altri senza consenso, il ritardo supera 15 giorni. L’Appaltatore paga solo i lavori eseguiti bene.');
  a('Art. 11 – Foro');p('Per ogni controversia è competente il Foro di Cagliari.');p(`${b(x.citta)}, ${dt(e.dfirma)}`);s(['L’Appaltatore','Il Subappaltatore']);
  p('Il Subappaltatore approva in modo specifico, ai sensi degli artt. 1341 e 1342 c.c., gli articoli 3 (penale), 4 (sospensione dei pagamenti), 7 (responsabilità), 8 (divieto di subappalto), 10 (risoluzione) e 11 (foro).');s(['Il Subappaltatore'])}
 return T}
const plain=T=>T.map(([k,v])=>k==='sign'?v.map(l=>l+': ____________________').join('\n'):k==='h'?v.toUpperCase():v).join('\n\n');

/* ---------- stile ---------- */
function style(){if(document.getElementById('ctStyle'))return;const s=document.createElement('style');s.id='ctStyle';s.textContent=`
.ct-in{width:100%;box-sizing:border-box;min-height:44px;font:inherit;font-size:16px;padding:8px 10px;border:1px solid #e5dfd6;border-radius:10px;background:#fff;margin-top:4px;color:inherit}
.ct-lab{display:block;font-size:12px;font-weight:800;color:#6b6878;margin-top:9px}
.ct-g{border:1px solid #e5dfd6;border-radius:14px;padding:4px 12px 12px;margin:10px 0;background:#fff}.ct-g summary{cursor:pointer;font-weight:800;padding:10px 0;font-size:16px}
.ct-d{display:flex;gap:10px;align-items:center;width:100%;text-align:left;margin-top:8px;padding:12px 14px;border-radius:14px;border:1px solid #e5dfd6;background:#fff;font:inherit;color:inherit}.ct-d b{display:block;font-size:16px}.ct-d small{display:block;color:#8a8698;font-size:13px}
.ct-chip{min-height:40px;padding:0 14px;border-radius:20px;border:1px solid #e5dfd6;background:#fff;font:inherit;font-size:14px;margin:6px 6px 0 0;color:inherit;display:inline-flex;align-items:center}.ct-chip.ok{background:#2d2b3a;color:#fff;border-color:#2d2b3a}
.ct-s{margin:18px 0 6px;font-weight:900;font-size:15px}.ct-p{font-size:14px;color:#4b4858;line-height:1.45}
.ct-warn{background:#fff3df;border-radius:12px;padding:10px 12px;margin:10px 0;font-size:14px;line-height:1.45}
.ct-sheet{background:#fff;border:1px solid #ddd;border-radius:6px;padding:22px 18px;margin-top:12px;font-family:'Times New Roman',Times,serif;font-size:15px;line-height:1.45;color:#111;box-shadow:0 2px 10px rgba(0,0,0,.06)}
.ct-sheet .hd{display:flex;gap:10px;align-items:center;border-bottom:1px solid #ccc;padding-bottom:8px;margin-bottom:12px;font-size:11.5px;white-space:normal}.ct-sheet .hd img{width:38px}
.ct-sheet h3{text-align:center;font-size:16px;margin:16px 0 8px}.ct-sheet h4{font-size:15px;margin:12px 0 2px}.ct-sheet p{margin:0 0 8px;white-space:pre-line}.ct-sheet .bz{color:#c0392b;font-weight:700;text-align:center;font-family:system-ui;font-size:12px}
.ct-sheet .sg{display:flex;gap:20px;flex-wrap:wrap;margin:18px 0 10px}.ct-sheet .sg div{flex:1;min-width:120px;border-top:1px solid #555;padding-top:4px;margin-top:26px;font-size:13px}`;document.head.appendChild(s)}
const inp=(f,val,attr)=>{const[k,lab,ty,opts]=f;let el;
 if(ty==='sel')el=`<select class="ct-in" ${attr}="${k}">${opts.map(o=>`<option ${val===o?'selected':''}>${esc(o)}</option>`).join('')}</select>`;
 else if(ty==='ta')el=`<textarea class="ct-in" style="min-height:70px" ${attr}="${k}">${esc(val||'')}</textarea>`;
 else el=`<input class="ct-in" ${attr}="${k}" ${ty==='date'?'type="date"':ty==='tel'?'inputmode="tel"':ty==='num'?'inputmode="decimal"':''} value="${esc(val||'')}">`;
 return `<label class="ct-lab">${esc(lab)}</label>${el}`};

/* ---------- schermate ---------- */
function list(){X=null;C.prog(0);const I=IMPd(),pvs=C.S.get('pv',[])||[];
 C.put(`<div class="ip-lab">Impresa · I miei cantieri</div><h1 class="ip-t">I miei contratti</h1><p class="sub">Un fascicolo per ogni lavoro: scrivi una volta i dati del cliente e del lavoro, e tutti i documenti si compilano da soli. Li scarichi in PDF o copi il testo.</p>
 ${OK()?'':'<div class="ct-warn">⚠️ <b>Sono bozze.</b> Prima del primo cliente falli rivedere <b>una volta</b> da un avvocato (portagli tutti i modelli insieme). Fino ad allora il PDF esce con la scritta “BOZZA”.</div>'}
 <button class="ip-go" id="ctNew" style="width:100%;margin-top:6px">+ Nuovo lavoro</button>
 ${pvs.length?`<p class="ct-p" style="margin:12px 0 0">Oppure parti da un preventivo che hai già fatto (prende cliente, indirizzo, lavori e prezzo):</p>${pvs.slice(0,8).map(p=>`<button class="ct-chip" data-pv="${esc(p.id)}">📝 ${esc(p.cliente||'Senza nome')}</button>`).join('')}`:''}
 <div class="ct-s" style="margin-top:18px;font-weight:900">I tuoi lavori</div>
 ${L.length?L.map(y=>`<button class="ct-d" data-o="${esc(y.id)}"><span style="font-size:22px">📁</span><div style="flex:1"><b>${esc(y.cn||'Senza nome')}</b><small>${esc(y.ogg||'')}${y.ind?' · '+esc(y.ind):''}</small></div>›</button>`).join(''):'<p class="ct-p" style="margin:6px 0">Nessuno, per ora.</p>'}
 <details class="ct-g"><summary>🏢 Dati dell’impresa (polizza, tecnico)</summary><p style="font-size:13px;color:#6b6878;margin:0">${esc(IMPRESA.nome)} · P.IVA ${IMPRESA.piva} · ${esc(IMPRESA.sede)}. La polizza e il tecnico li prendo da “Le fondamenta”, se li hai scritti lì; puoi correggerli qui.</p>${IG.map(f=>inp(f,I[f[0]],'data-i')).join('')}</details>
 <button class="ct-chip ${OK()?'ok':''}" id="ctOk">${OK()?'✓ Rivisti dall’avvocato':'Segna: rivisti dall’avvocato'}</button>`);
 const B=C.box_();B._re=list;B._id='ct:list';
 B.onclick=e=>{const g=s=>e.target.closest(s);let t;
  if(g('#ctNew')){X={id:'c'+Date.now(),e:{},luogo:CASA,citta:'Selargius',dfirma:oggi()};save();fasc();return}
  if(t=g('[data-pv]')){const p=pvs.find(q=>q.id===t.dataset.pv);if(!p)return;const tt=window.IMPV&&IMPV.tot?IMPV.tot(p):0;
   X={id:'c'+Date.now(),e:{},luogo:CASA,citta:'Selargius',dfirma:oggi(),cn:p.cliente||'',ind:p.indirizzo||'',ogg:p.oggetto||(p.gruppi||[]).map(g=>g.tit).filter(Boolean).join(', '),pvn:'del '+(p.agg||'').slice(0,10).split('-').reverse().join('/'),imp:tt?e2(tt):''};save();C.toastI('Dati presi dal preventivo');fasc();return}
  if(t=g('[data-o]')){X=L.find(y=>y.id===t.dataset.o);if(X)fasc();return}
  if(g('#ctOk')){if(!OK()){const b2=g('#ctOk');if(!b2.dataset.sure){b2.dataset.sure=1;b2.textContent='Sicuro? L’avvocato li ha letti tutti? Tocca di nuovo';return}}C.S.set('ctOk',OK()?0:1);list()}};
 B.oninput=B.onchange=e=>{const t=e.target;if(t.dataset.i){const o=C.S.get('ctImp',{})||{};o[t.dataset.i]=t.value;C.S.set('ctImp',o)}}}
function fasc(){C.prog(0);const casa=(X.luogo||CASA)===CASA,miss=G.flatMap(g=>g.f).filter(f=>f[2]!=='sel'&&!['cmail','pen','penmax','csic','tec','sal'].includes(f[0])&&!String(X[f[0]]||'').trim()).length;
 C.put(`<button class="ip-mini" id="ctBack">‹ I miei contratti</button><div class="ip-lab">Fascicolo del lavoro</div><h1 class="ip-t">${esc(X.cn||'Nuovo lavoro')}</h1>
 <p class="sub">${miss?`Mancano ${miss} dati: dove mancano, il documento lascia la riga vuota da scrivere a penna.`:'Dati completi ✓'}</p>
 ${G.map((g,i)=>`<details class="ct-g" ${i===0&&!X.cn?'open':''}><summary>${g.t}</summary>${g.f.map(f=>inp(f,X[f[0]],'data-k')).join('')}</details>`).join('')}
 ${casa?`<div class="ct-warn">Firmi ${esc(CASA)}: per legge il cliente ha <b>${/non/.test(X.visita||'')?30:14} giorni</b> per ripensarci. Consegna su carta il contratto e l’<b>informativa con il modulo di recesso</b>. Si inizia dopo, salvo richiesta scritta del cliente (esce in fondo al contratto). Per i lavori che trasformano in modo importante l’edificio la legge potrebbe escludere il recesso (art. 47 Codice del consumo): chiedilo all’avvocato. Nel dubbio, il recesso lo lasci.</div>`:''}
 <div class="ct-s" style="margin-top:16px;font-weight:900">I documenti, in ordine di uso</div>
 ${D.map(([id,t,w])=>`<button class="ct-d" data-d="${id}"><span style="font-size:20px">📄</span><div style="flex:1"><b>${esc(t)}</b><small>${esc(w)}</small></div>›</button>`).join('')}
 <br><button class="ct-chip" id="ctDel" style="color:#d2452f">Elimina questo fascicolo</button>`);
 const B=C.box_(),cur=X;B._re=()=>{X=cur;fasc()};B._id='ct:'+cur.id;
 B.onclick=e=>{const g=s=>e.target.closest(s);let t;
  if(g('#ctBack')){list();return}
  if(t=g('[data-d]')){doc(t.dataset.d);return}
  if(t=g('#ctDel')){if(!t.dataset.sure){t.dataset.sure=1;t.textContent='Tocca di nuovo per eliminarlo';return}L=L.filter(y=>y.id!==X.id);C.S.set('ct',L);list()}};
 B.oninput=B.onchange=e=>{const t=e.target;if(t.dataset.k){X[t.dataset.k]=t.value;save()}}}
function sheet(T){const I=IMPd();return `<div class="ct-sheet"><div class="hd"><img src="stemma.jpg" alt=""><div><b>${esc(IMPRESA.nome)}</b><br>${esc(IMPRESA.sede)} · P.IVA ${IMPRESA.piva} · tel. ${esc(I.tel)}</div></div>${OK()?'':'<div class="bz">BOZZA – DA FAR RIVEDERE A UN AVVOCATO</div>'}
 ${T.map(([k,v])=>k==='h'?`<h3>${esc(v)}</h3>`:k==='a'?`<h4>${esc(v)}</h4>`:k==='sign'?`<div class="sg">${v.map(l=>`<div>${esc(l)}</div>`).join('')}</div>`:`<p>${esc(v)}</p>`).join('')}</div>`}
function doc(id,keep){const d=DOC(id),e=(X.e=X.e||{})[id]=X.e[id]||{};
 const sq=id==='sub'?(()=>{const m=C.S.get('mc',{})||{},o=[];['q1','q2','q3','q4','q5','q6','q7','q8','q9'].forEach(k=>((m[k]&&m[k].L)||[]).forEach(p=>{if(p.Nome||p.Ditta)o.push(p)}));return o})():[];
 C.put(`<button class="ip-mini" id="ctBack">‹ ${esc(X.cn||'Fascicolo')}</button><div class="ip-lab">${esc(X.ogg||'Lavoro')}</div><h1 class="ip-t">${esc(d[1])}</h1><p class="sub">${esc(d[2])}</p>
 ${sq.length?`<p class="ct-p" style="margin:0">Prendi i dati da “La squadra”:</p>${sq.map((p,i)=>`<button class="ct-chip" data-sq="${i}">👷 ${esc(p.Ditta||p.Nome)}</button>`).join('')}`:''}
 ${d[3].length?`<details class="ct-g" ${keep?'':'open'}><summary>Dati di questo documento</summary>${d[3].map(f=>inp(f,e[f[0]],'data-e')).join('')}</details>`:''}
 <div id="ctSheet">${sheet(testo(id,X,IMPd()))}</div>
 <div style="position:sticky;bottom:0;background:linear-gradient(transparent,var(--bg,#faf7f2) 30%);padding:14px 0 6px;display:flex;gap:8px"><button class="ip-go" id="ctPdf" style="flex:1">⬇️ PDF</button><button class="ip-go sec" id="ctCp" style="flex:1">📋 Copia testo</button></div>`);
 const B=C.box_(),cur=X;B._re=()=>{X=cur;doc(id,1)};B._id='ct:'+cur.id+':'+id;const up=()=>{B.querySelector('#ctSheet').innerHTML=sheet(testo(id,X,IMPd()))};
 B.onclick=e2_=>{const g=s=>e2_.target.closest(s);let t;
  if(g('#ctBack')){fasc();return}
  if(t=g('[data-sq]')){const p=sq[+t.dataset.sq];Object.assign(e,{ditta:p.Ditta||p.Nome||'',tel:p.Telefono||'',leg:p.Nome||''});save();doc(id,1);return}
  if(g('#ctPdf')){pdf(id);return}
  if(g('#ctCp')){const tx=plain(testo(id,X,IMPd()));(async()=>{let ok=false;try{await Promise.race([navigator.clipboard.writeText(tx),new Promise((_,j)=>setTimeout(j,1500))]);ok=true}catch(x){}C.toastI(ok?'Testo copiato: incollalo in WhatsApp o in una mail':'Copia non riuscita: usa il PDF')})()}};
 B.oninput=B.onchange=ev=>{const t=ev.target;if(t.dataset.e){e[t.dataset.e]=t.value;save();up()}}}

/* ---------- PDF ---------- */
function jspdf(){return new Promise((res,rej)=>{if(window.jspdf)return res(window.jspdf);const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';s.onload=()=>res(window.jspdf);s.onerror=rej;document.head.appendChild(s)})}
const stemma=()=>fetch('stemma.jpg').then(r=>r.blob()).then(bl=>new Promise(res=>{const f=new FileReader();f.onload=()=>res(f.result);f.readAsDataURL(bl)})).catch(()=>null);
async function pdf(id){let J;try{J=await jspdf()}catch(e){C.toastI('Il PDF non si carica: controlla la connessione');return}
 const I=IMPd(),d=new J.jsPDF({unit:'mm',format:'a4'}),X0=20,XR=190,W=XR-X0,img=await stemma();let y,pg=0;
 const head=()=>{pg++;if(img)d.addImage(img,'JPEG',X0,12,13,14.8);d.setFont('times','bold');d.setFontSize(10.5);d.text(IMPRESA.nome,X0+17,17);d.setFont('times','normal');d.setFontSize(9);d.text(`${IMPRESA.sede} · P.IVA ${IMPRESA.piva} · tel. ${I.tel} · PEC ${IMPRESA.pec}`,X0+17,22);d.setDrawColor(170);d.line(X0,29,XR,29);
  if(!OK()){d.setTextColor(192,57,43);d.setFontSize(9);d.text('BOZZA – DA FAR RIVEDERE A UN AVVOCATO',XR,35,{align:'right'});d.setTextColor(0)}
  d.setFontSize(8);d.text('pag. '+pg,XR,290,{align:'right'});y=42};
 head();const ensure=h=>{if(y+h>280){d.addPage();head()}};
 for(const[k,v]of testo(id,X,I)){
  if(k==='h'){ensure(16);d.setFont('times','bold');d.setFontSize(13.5);const ls=d.splitTextToSize(v,W);d.text(ls,105,y,{align:'center'});y+=ls.length*6+4;d.setFont('times','normal')}
  else if(k==='a'){ensure(14);d.setFont('times','bold');d.setFontSize(11.5);d.text(v,X0,y);y+=5.5;d.setFont('times','normal')}
  else if(k==='sign'){ensure(26);y+=14;const w=(W-10*(v.length-1))/v.length;v.forEach((l,i)=>{const x=X0+i*(w+10);d.setDrawColor(90);d.line(x,y,x+w,y);d.setFontSize(10);d.text(l,x,y+5)});y+=14}
  else{d.setFontSize(11.5);for(const par of v.split('\n')){const ls=d.splitTextToSize(par,W);for(const l of ls){ensure(5.4);d.text(l,X0,y);y+=5.2}}y+=2.6}}
 const name=(DOC(id)[1]+' '+(X.cn||'cliente')+' '+oggi()).replace(/[\\/:*?"<>|’]+/g,' ')+'.pdf';
 try{d.save(name);C.toastI('PDF: '+name+(window.self!==window.top?' · se non parte, apri l’app dal sito':''))}catch(e){C.toastI('Download bloccato qui: apri l’app dal sito o copia il testo')}}

window.IMPCT={testo,ctx:null,open(docId){C=this.ctx;if(!C)return;L=C.S.get('ct',[])||[];style();C.overlay('I miei contratti');list()},
 openFor(d,id,docId){C=this.ctx;if(!C)return null;L=C.S.get('ct',[])||[];style();C.overlay('I miei contratti');X=(id&&L.find(y=>y.id===id))||null;
  if(!X){X=Object.assign({id:'c'+Date.now(),e:{},luogo:CASA,citta:'Selargius',dfirma:oggi()},d||{});save()}if(docId)doc(docId);else fasc();return X.id}};
})();
