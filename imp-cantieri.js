/* "I miei cantieri": il piano ad albero dell'impresa dentro l'impresa (cagliaritano), da usare dal telefono.
   Ogni punto: [id, titolo, spiegazione, opzioni]. Opzioni: how (passi "come si fa"), msg (testo da copiare),
   f (tipo di dati: people|doc|person|visits|fields), cols (campi), docs (documenti da spuntare per persona).
   Salva in S 'mc' {id:{ok,n,v:{campo:valore},L:[{...}]}}: le spunte e gli appunti di prima restano validi. */
(function(){
const A=(t,u)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const DOCS=['Visura','DURC','Patente a crediti','POS','Polizza'];
const PEOPLE={f:'people',docs:DOCS};
const MSG_PAPA_SQ='Papà, sto preparando i miei cantieri. Mi dici quali muratori, piastrellisti, idraulici, elettricisti e pittori conosci che lavorano bene e sono in regola (DURC e patente a crediti)? E quali invece meglio evitare? Mi servono nome e numero.';
const MSG_ART='Buongiorno, sono Alessandro Solla dell’Impresa Solla di Selargius. Sto organizzando alcuni lavori nel cagliaritano e cerco [mestiere] seri con cui collaborare in subappalto, a prezzo chiuso. Le andrebbe di sentirci 10 minuti? Le chiederei anche visura, DURC, patente a crediti e polizza.';
const R=[
{id:'f',e:'🧱',t:'Le fondamenta',w:'Prima del primo cliente · settimane 1–3',s:[
 {t:'La cartella dell’impresa',d:'Una copia PDF di ogni cosa sul telefono (in una cartella “Impresa Solla – documenti”).',p:[
  ['f1','Visura camerale aggiornata','Dice chi è l’impresa e cosa può fare.',{f:'doc',how:['La strada più semplice: chiedila al commercialista di papà, la scarica in un minuto.','Oppure online sul sito del Registro delle imprese (registroimprese.it): è a pagamento, cerchi “Impresa Solla G.” e scarichi la visura ordinaria.','Salvala sul telefono e scrivi qui la data.'],msg:'Buongiorno, sono Alessandro Solla. Mi servirebbe una visura camerale aggiornata dell’Impresa Solla G. di Solla Gianluca & C. sas, e se possibile anche il DURC in corso di validità. Grazie!'}],
  ['f2','DURC valido','Dura 120 giorni.',{f:'doc',how:['Lo richiede chi ha la delega dell’impresa (di solito il commercialista o il consulente del lavoro) dal servizio “DURC On Line” di INPS e INAIL.','Chiedi a papà chi glielo fa e fattelo mandare in PDF.','Scrivi qui la scadenza: 10 giorni prima chiedi quello nuovo.']}],
  ['f3','Patente a crediti: numero e crediti','Senza patente non si lavora in cantiere; sotto 15 crediti l’impresa si ferma.',{f:'fields',cols:['Numero patente','Crediti','Data controllo'],how:['La patente si vede sul portale dell’Ispettorato del Lavoro, entrando con lo SPID di papà (titolare).','Fatti mostrare numero e crediti e scrivili qui.']}],
  ['f4','Polizza di responsabilità civile (RCT/RCO)','',{f:'fields',cols:['Compagnia','Numero polizza','Massimale','Scadenza','Copre i subappaltatori? (sì/no)'],how:['Chiedi a papà il contratto della polizza o il numero dell’agente.','Domanda chiave all’agente: “La polizza copre anche i danni causati dai subappaltatori nei nostri cantieri?”.','Se no, chiedi quanto costa estenderla.'],msg:'Buongiorno, sono Alessandro Solla dell’Impresa Solla. Vorrei sapere se la nostra polizza RCT/RCO copre anche i danni causati dalle ditte in subappalto nei nostri cantieri, e in caso contrario quanto costerebbe estenderla. Grazie.'}],
  ['f5','POS “base” dell’impresa','Il Piano operativo di sicurezza, da adattare a ogni cantiere.',{f:'fields',cols:['Chi lo prepara (nome e telefono)','Data ultimo POS'],how:['Chiedi a papà chi gli prepara il POS (spesso un consulente della sicurezza).','Fatti dare l’ultimo POS fatto: è il modello da cui partire.']}],
  ['f6','Attestati di formazione sicurezza','Di papà, degli operai e tuoi.',{f:'visits',cols:['Persona','Corso','Scadenza'],how:['Chiedi a papà la cartellina degli attestati.','Per ognuno scrivi corso e scadenza (gli aggiornamenti vanno rifatti periodicamente).']}],
  ['f7','Iscrizione alla Cassa Edile','Serve anche per il certificato di congruità sopra i 70.000 €.',{f:'fields',cols:['Cassa Edile (quale)','Numero iscrizione'],how:['La sa il consulente del lavoro di papà: è dove si versano gli accantonamenti degli operai.']}],
  ['f8','Intestazione e stemma per i preventivi','Già pronti nell’app (Nuovo preventivo).',{}],
  ['f9','PEC e firma digitale dell’impresa','Servono per pratiche, SardegnaCAT e gare.',{f:'fields',cols:['Indirizzo PEC','Chi ha la firma digitale','Scadenza firma'],how:['La PEC dell’impresa è nella visura camerale.','La firma digitale è su una chiavetta o un’app del titolare: chiedi a papà se ce l’ha e quando scade.']}]]},
 {t:'Cosa serve a te',p:[
  ['f10','Corso da preposto sulla sicurezza','Sui tuoi cantieri sorvegli tu chi lavora.',{f:'fields',cols:['Ente o consulente','Data corso','Attestato ricevuto (sì/no)'],how:['Chiedi a papà con chi fa la formazione l’impresa: di solito lo stesso consulente organizza anche il corso da preposto.','In alternativa: l’ente di formazione dell’edilizia della provincia (scuola edile).','Prenota e scrivi qui la data.']}],
  ['f11','Attrezzi da sopralluogo','Metro laser, metro a nastro, livella, torcia, scaletta, casco, scarpe antinfortunistiche, quaderno, power bank.',{f:'fields',cols:['Cosa manca']}],
  ['f12','Il tecnico di riferimento','Il geometra o architetto che firma CILA e SCIA.',{f:'person',how:['Chiedi a papà chi usa per le pratiche e per la sicurezza.','Presentati: gli porterai lavori anche tu.'],msg:'Buongiorno, sono Alessandro Solla, figlio di Gianluca. Sto iniziando a seguire dei cantieri per l’impresa e quando servirà una pratica (CILA, SCIA) o un coordinatore per la sicurezza vorrei rivolgermi a lei. Possiamo conoscerci?'}],
  ['f13','I fornitori e le condizioni','I magazzini dove compra papà.',{f:'people',cols:['Condizioni (sconto, conto aperto)'],how:['Nelle fatture di papà i fornitori principali sono già nell’app (Consulta → Magazzino).','Vai di persona: presentati come figlio di papà, chiedi se puoi ordinare tu per i tuoi cantieri e a che condizioni.']}]]},
 {t:'Prezzi giusti prima di vendere',p:[
  ['f14','Aggiornare con papà le 21 voci vecchie del listino','Sono segnate con ⚠️ nel listino dell’app (Consulta → Listino).',{how:['Fissa mezz’ora con papà.','Per ogni voce con ⚠️ chiedi: “Oggi quanto lo faresti?”.','Scrivimi i prezzi nuovi: li aggiorno io nell’app.']}],
  ['f15','Per ogni tipo di lavoro: quanto ti costa e quanto lo vendi','Costo = subappalto + materiali + smaltimento + sicurezza + spese generali.',{f:'visits',cols:['Lavoro','Mi costa (€)','Lo vendo (€)'],how:['Il costo lo sai solo dopo aver chiesto i prezzi alle squadre (ramo “La squadra”).','Usa “Quanto costa un lavoro” per i materiali e le ore.']}]]},
 {t:'Il kit dei contratti',d:'Sono già pronti in “✍️ I miei contratti”: si compilano da soli con i dati del lavoro. Poi si fanno rivedere UNA volta da un avvocato.',p:[
  ['f16','Contratto d’appalto con il cliente privato','Deve contenere il permesso di subappaltare: nei lavori privati senza il consenso del cliente non si può ('+A('art. 1656 c.c.','https://www.brocardi.it/codice-civile/libro-quarto/titolo-iii/capo-vii/art1656.html')+').',{}],
  ['f17','Informativa e modulo di recesso','Firmato a casa del cliente: 14 giorni per ripensarci (30 se la visita non l’aveva chiesta lui). Pagamenti in quei giorni solo se chiede lui di iniziare subito ('+A('MIMIT','https://www.mimit.gov.it/it/mercato-e-consumatori/tutela-del-consumatore/diritti-del-consumatore/diritto-di-recesso')+'). Firmando in ufficio non vale.',{}],
  ['f18','Contratto di subappalto','Prezzo chiuso, tempi e penali, documenti, sicurezza, foto, pagamento dopo il controllo.',{}],
  ['f19','Informativa privacy','',{}],
  ['f20','Verbale di sopralluogo','',{}],
  ['f21','Ordine di variante','',{}],
  ['f22','Verbale di inizio e di fine lavori','',{}],
  ['f23','Stato di avanzamento (SAL) e ricevuta d’acconto','',{}],
  ['f27','Avvocato che rivede i contratti','',{f:'person',how:['Chiedi a papà se l’impresa ha un avvocato.','Portagli tutti i modelli insieme: è una revisione sola.']}]]},
 {t:'Tre regole sui soldi da conoscere',d:'Le applica il commercialista: tu devi saperle.',p:[
  ['f24','Responsabilità solidale','Se un subappaltatore non paga operai o contributi, per 2 anni possono chiederli anche all’impresa (art. 29 D.Lgs. 276/2003): per questo controlli il DURC di tutti.',{}],
  ['f25','Reverse charge nel subappalto edile','L’IVA sulle fatture dei subappaltatori la versa l’impresa. Fattelo confermare dal commercialista.',{f:'fields',cols:['Confermato dal commercialista il']}],
  ['f26','Congruità della manodopera sopra i 70.000 €','Certificato della Cassa Edile prima del saldo; senza, sanzioni da 1.000 a 5.000 € ('+A('lavoripubblici.it','https://www.lavoripubblici.it/news/congruita-manodopera-non-dichiara-dimostra-trasparenza-lavoro-regolare-36822')+').',{}]]}]},
{id:'q',e:'👷',t:'La squadra',w:'Chi esegue · settimane 1–4',s:[
 {t:'I mestieri: almeno 2 nomi per ognuno',d:'Per ogni persona: nome, ditta, telefono, documenti ricevuti, prezzo, voto. Tocca “+ Aggiungi”.',p:[
  ['q1','Muratori (squadra)','Demolizioni, tramezzi, intonaci, massetti.',PEOPLE],
  ['q2','Piastrellista','Bagni, cucine, pavimenti.',PEOPLE],
  ['q3','Idraulico','A fine lavoro: dichiarazione di conformità (DM 37/08).',PEOPLE],
  ['q4','Elettricista','A fine lavoro: dichiarazione di conformità (DM 37/08).',PEOPLE],
  ['q5','Pittore','Tinteggiature, scale, facciate.',PEOPLE],
  ['q6','Impermeabilizzatore','Guaine, terrazze, balconi.',PEOPLE],
  ['q7','Cartongessista','Controsoffitti e pareti.',PEOPLE],
  ['q8','Fabbro e serramentista','Ringhiere e infissi.',PEOPLE],
  ['q9','Ponteggi','Facciate e tetti: serve anche il PiMUS.',PEOPLE],
  ['q10','Rifiuti: cassoni e macerie','Iscrizione all’Albo Gestori Ambientali e formulario (FIR).',{f:'people',docs:['Iscrizione Albo Gestori','DURC','Polizza']}],
  ['q11','Noleggi','Piattaforme, montacarichi.',{f:'people',docs:['Contratto di noleggio']}]]},
 {t:'Dove trovarli',p:[
  ['q12','I contatti di papà','Chiedigli chi è affidabile e chi no.',{how:['Mandagli il messaggio qui sotto o chiediglielo a cena.','Ogni nome che ti dà, scrivilo nel mestiere giusto qui sopra.'],msg:MSG_PAPA_SQ}],
  ['q13','I magazzini edili dove compra papà','Sanno chi lavora bene e chi paga.',{how:['Al banco chiedi: “Chi sono i piastrellisti / idraulici bravi che vengono a comprare qui?”.','Chiedi anche chi paga regolarmente: chi non paga i fornitori di solito ha problemi.']}],
  ['q14','I cantieri della zona','Quando vedi un lavoro fatto bene, chiedi chi l’ha fatto.',{how:['Fermati, guarda il cartello di cantiere (c’è il nome dell’impresa).','Chiedi agli operai o all’impresa: “Collaborate in subappalto?”.']}],
  ['q15','Gruppi Facebook e Subito.it','',{how:['Pubblica il messaggio qui sotto nei gruppi di lavoro edile della Sardegna.','Rispondi solo a chi ha partita IVA e documenti.'],msg:'Impresa edile del cagliaritano cerca artigiani in regola (DURC, patente a crediti) per collaborazioni in subappalto: muratori, piastrellisti, idraulici, elettricisti, pittori. Lavori continuativi, prezzi chiusi, pagamenti puntuali. Scrivetemi in privato.'}]]},
 {t:'Il primo contatto con un artigiano',p:[
  ['q16','Il messaggio di presentazione','',{how:['Sostituisci [mestiere] e mandalo su WhatsApp.','Poi una telefonata di 10 minuti: zona in cui lavora, disponibilità, prezzi per un lavoro tipo.'],msg:MSG_ART}],
  ['q17','Vedere 2 lavori suoi di persona','',{how:['Chiedi: “Posso vedere due lavori che ha finito di recente?”.','Guarda le finiture: angoli, fughe, pulizia.']}],
  ['q18','Prezzo chiuso su un lavoro tipo','Per esempio un bagno di 5 m²: così confronti.',{}],
  ['q19','Un lavoro piccolo di prova prima di quelli grandi','',{}]]}]},
{id:'c',e:'📣',t:'I clienti',w:'Dove trovarli · dalla settimana 3, poi sempre',s:[
 {t:'I canali',d:'Per ogni contatto segna da dove arriva: dopo 2 mesi tieni solo i canali che portano lavori.',p:[
  ['c1','grupposolla.it: pagina “Richiedi un sopralluogo”','Con il tuo numero, WhatsApp e foto prima/dopo.',{how:['Te la scrivo io nel prossimo passo, pronta da mettere sul sito.']}],
  ['c2','I 1000 biglietti da visita','A ogni sopralluogo, agenzia, cantiere e vicino.',{f:'fields',cols:['Dati via finora (circa)']}],
  ['c3','Profilo Google dell’impresa','Foto, orari, zona; una recensione chiesta a ogni cliente contento.',{f:'fields',cols:['Link al profilo','Recensioni']},],
  ['c4','Agenzie immobiliari','Cagliari, Selargius, Quartu, Monserrato, Quartucciu.',{f:'visits',cols:['Agenzia','Zona','Telefono','Data visita','Esito'],how:['Vai di persona, al mattino.','Chiedi del titolare, lascia il biglietto e 3 foto di lavori.','Dopo 10 giorni passa o richiama.'],msg:'Buongiorno, sono Alessandro dell’Impresa Solla di Selargius. Molti vostri clienti comprano case da rinnovare: noi facciamo il sopralluogo e il preventivo entro 48 ore, così possono decidere sapendo quanto spenderanno. Posso lasciarvi il mio numero?'}],
  ['c5','Amministratori di condominio nuovi','',{f:'visits',cols:['Studio','Telefono','Data','Esito'],how:['Cerca su Google “amministratore condominio” + quartiere.','Presentati per le urgenze: infiltrazioni, cornicioni, pluviali.'],msg:'Buongiorno, sono Alessandro dell’Impresa Solla di Selargius. Lavoriamo da anni su condomini (facciate, balconi, tetti, infiltrazioni). Per le urgenze facciamo il sopralluogo in tempi brevi e il preventivo entro 48 ore. Le lascio il mio numero per qualsiasi necessità.'}],
  ['c6','Vicini dei cantieri','Cartello con il tuo numero e volantini nelle cassette.',{f:'visits',cols:['Cantiere (via)','Data','Volantini lasciati']}],
  ['c7','Subito.it e gruppi Facebook di quartiere','Un annuncio con prima/dopo a settimana.',{f:'visits',cols:['Dove','Data','Contatti arrivati'],msg:'Ristrutturazioni nel cagliaritano: bagni, terrazze che perdono, tinteggiature, facciate. Sopralluogo e preventivo scritto entro 48 ore. Impresa Solla, Selargius. Scrivimi su WhatsApp.'}],
  ['c8','Portali di preventivi (ProntoPro, Instapro)','Contatti a pagamento.',{f:'visits',cols:['Portale','Spesa del mese (€)','Contatti','Lavori presi']}],
  ['c9','Instagram e Facebook dell’impresa','Un prima/dopo e un video di cantiere a settimana.',{f:'fields',cols:['Instagram','Facebook']}]]}]},
{id:'p',e:'🤝',t:'Dal contatto al contratto',w:'Il processo, uguale ogni volta',s:[
 {t:'I 7 passi',p:[
  ['p1','Telefonata con le domande fisse','Fissa il sopralluogo entro 48 ore.',{how:['Che lavoro è?','Dove (via e comune)?','Quanto è grande (stanze, m²)?','Da quando c’è il problema?','L’ha già visto qualcuno?','È un condominio? C’è un amministratore?','È casa sua o in affitto?','Quando vorrebbe farlo?','Pensa di usare il bonus?']}],
  ['p2','Sopralluogo','',{how:['Misure con l’app (Nuovo preventivo → Misure).','Foto di tutto, anche dei dettagli.','Cosa compra il cliente (piastrelle, sanitari)?','Accessi: scale, ascensore, dove si mettono le macerie.','Serve una pratica? Un ponteggio? Il suolo pubblico?','Verbale di sopralluogo firmato.']}],
  ['p3','Preventivo entro 48 ore','',{how:['Chiedi i prezzi alle squadre: così sai il tuo costo.','Fai il preventivo con l’app (stile di papà).','Scrivi cosa è escluso e che vale 30 giorni.']}],
  ['p4','Invio e richiamo dopo 5 giorni','',{msg:'Buongiorno, come promesso le mando il preventivo per i lavori di [lavoro]. Resto a disposizione per qualsiasi domanda o modifica. Alessandro – Impresa Solla'}],
  ['p5','Trattativa','Niente sconti a caso: se il prezzo è alto, togli o cambia una voce.',{}],
  ['p6','Firma','Contratto, preventivo allegato, privacy; se firmi a casa sua anche informativa e modulo di recesso.',{}],
  ['p7','Acconto sul conto dell’impresa','Con il bonus: bonifico parlante.',{}]]}]},
{id:'k',e:'🏗️',t:'Il cantiere',w:'Dall’inizio alla fine',s:[
 {t:'Gli 8 passi',p:[
  ['k1','Prima di iniziare','',{how:['Pratica tramite il tecnico, se serve.','Suolo pubblico e PiMUS se c’è un ponteggio su strada.','Notifica preliminare e coordinatore per la sicurezza se lavorano più imprese.','Avviso all’amministratore e ai vicini.','Cartello di cantiere.','Contratti di subappalto firmati, DURC e POS controllati.','Materiali ordinati.']}],
  ['k2','Il programma','Fasi in ordine, chi fa cosa e quando. Bagno: demolizione → impianti → prove di tenuta → massetto → impermeabilizzazione → piastrelle → sanitari → pittura.',{}],
  ['k3','Inizio lavori','Verbale e foto “prima”.',{}],
  ['k4','Ogni giorno','Diario, foto, controllo di ogni fase PRIMA di chiuderla.',{}],
  ['k5','Varianti','Sempre con l’ordine firmato prima.',{}],
  ['k6','SAL','Incassi dal cliente, poi paghi i subappaltatori per il lavoro controllato.',{}],
  ['k7','Fine lavori','Giro col cliente, dichiarazioni di conformità, formulari rifiuti, foto “dopo”, verbale, saldo, recensione.',{msg:'Buongiorno, grazie per averci scelto! Se è contento del lavoro, ci aiuterebbe moltissimo con una recensione su Google: [link]. Alessandro – Impresa Solla'}],
  ['k8','Consuntivo','Quanto hai speso davvero e quanto ti è rimasto (Papà → Compiti veri).',{}]]}]},
{id:'s',e:'💶',t:'I soldi',w:'Regole fisse',s:[
 {t:'Le regole',p:[
  ['s1','Conosci il costo prima di vendere','',{}],
  ['s2','Incassa prima di pagare','L’acconto copre i materiali, ogni SAL copre il lavoro fatto.',{}],
  ['s3','Fattura sempre l’impresa','IVA 10% sulla manutenzione delle abitazioni, 22% su negozi e uffici.',{}],
  ['s4','Segui il margine di ogni cantiere','',{}]]}]},
{id:'x',e:'🚧',t:'I problemi e cosa fare',w:'Da sapere prima che succedano',s:[
 {t:'Se succede…',p:[
  ['x1','Il cliente non paga un SAL','Ti fermi, per iscritto: il contratto lo prevede.',{}],
  ['x2','Un subappaltatore sparisce','Chiami il secondo nome dello stesso mestiere.',{}],
  ['x3','Un lavoro fatto male','Si rifà a spese di chi l’ha fatto.',{}],
  ['x4','Spunta l’amianto','Ti fermi subito: ditta specializzata e ASL.',{}],
  ['x5','Un incidente','Prima i soccorsi, poi papà e l’assicurazione.',{}],
  ['x6','Lamentele dei vicini','Avvisi prima, rispetti gli orari, tieni pulito.',{}]]}]},
{id:'m',e:'📊',t:'Come capisci se funziona',w:'Ogni mese',s:[
 {t:'I numeri del mese',p:[
  ['m1','I numeri di questo mese','',{f:'fields',cols:['Contatti','Sopralluoghi','Preventivi inviati','Preventivi accettati','Lavori finiti','Margine totale (€)','Recensioni']}]]}]},
{id:'t',e:'📅',t:'Il calendario',w:'Le prime 6 settimane',s:[
 {t:'Le tappe',p:[
  ['t1','Settimane 1–3: cartella impresa, corso preposto, listino, contratti rivisti','',{}],
  ['t2','Settimane 2–4: squadra, 2 nomi per mestiere, documenti, un lavoro di prova','',{}],
  ['t3','Settimane 3–6: Google, agenzie, amministratori, annunci, biglietti','',{}],
  ['t4','Dalla settimana 5: primi sopralluoghi e preventivi, il primo cantiere tuo','',{}]]}]},
{id:'d',e:'❓',t:'Da chiedere a papà',w:'Le risposte le sa solo lui',s:[
 {t:'Domande',p:[
  ['d1','L’assicurazione copre anche i lavori dei subappaltatori?','',{f:'fields',cols:['Risposta'],ask:1}],
  ['d2','Chi è il tecnico di riferimento per pratiche e sicurezza?','',{f:'fields',cols:['Risposta'],ask:1}],
  ['d3','L’impresa ha un avvocato che possa rivedere i contratti?','',{f:'fields',cols:['Risposta'],ask:1}]]}]}
];
let C,M;
const save=()=>C.S.set('mc',M);
const all=r=>r.s.flatMap(s=>s.p);
const done=list=>list.filter(p=>M[p[0]]&&M[p[0]].ok).length;
const esc=s=>C.esc(s);
const PCOLS=['Nome','Ditta','Telefono','Prezzo / note sul prezzo','Voto (1–5)','Note'];
const wa=t=>{const d=String(t||'').replace(/\D/g,'');return d?'https://wa.me/'+(d.length===10?'39'+d:d):''};
function style(){if(document.getElementById('mcStyle'))return;const s=document.createElement('style');s.id='mcStyle';s.textContent=`
.mc-r{display:flex;gap:12px;align-items:center;width:100%;text-align:left;margin-top:10px;padding:14px;border-radius:16px;border:1px solid var(--line,#e5dfd6);background:#fff;font:inherit;color:inherit}
.mc-r i{font-style:normal;font-size:26px}.mc-r b{display:block;font-size:17px}.mc-r small{display:block;color:#8a8698;font-size:13px}
.mc-bar{height:6px;border-radius:4px;background:#eee;margin-top:6px;overflow:hidden}.mc-bar u{display:block;height:100%;background:#4f8f70}
.mc-s{margin:18px 0 6px;font-weight:900;font-size:15px}
.mc-p{border-top:1px solid var(--line,#eee);padding:10px 0}.mc-row{display:flex;gap:10px;align-items:flex-start}
.mc-ck{flex:none;width:30px;height:30px;border-radius:9px;border:2px solid #c9c2b8;background:#fff;font-size:18px;line-height:1;color:#fff}.mc-ck.on{background:#4f8f70;border-color:#4f8f70}
.mc-tx{flex:1;text-align:left;background:none;border:0;font:inherit;font-size:16px;padding:3px 0;color:inherit}.mc-tx.on{color:#8a8698;text-decoration:line-through}.mc-tx small{color:#c9761c;font-weight:800;font-size:12px;text-decoration:none}
.mc-d{margin:6px 0 0 40px;font-size:14px;color:#4b4858;line-height:1.45}.mc-d a{color:#c9761c;font-weight:700}
.mc-how{background:#fff7e9;border-radius:12px;padding:8px 12px;margin:8px 0}.mc-how ol{margin:4px 0 0;padding-left:18px}.mc-how li{margin:3px 0}
.mc-msg{background:#eef6f1;border-radius:12px;padding:8px 12px;margin:8px 0;white-space:pre-line}
.mc-in{width:100%;box-sizing:border-box;min-height:44px;font:inherit;font-size:16px;padding:8px 10px;border:1px solid #e5dfd6;border-radius:10px;background:#fff;margin-top:4px}
.mc-lab{display:block;font-size:12px;font-weight:800;color:#6b6878;margin-top:8px}
.mc-card{border:1px solid #e5dfd6;border-radius:14px;padding:10px 12px;margin:8px 0;background:#fff}.mc-card b{font-size:15px}
.mc-chip{min-height:38px;padding:0 12px;border-radius:19px;border:1px solid #e5dfd6;background:#fff;font:inherit;font-size:14px;margin:6px 6px 0 0;color:inherit;text-decoration:none;display:inline-flex;align-items:center}
.mc-chip.on{background:#4f8f70;border-color:#4f8f70;color:#fff}.mc-chip.ok{background:#2d2b3a;color:#fff;border-color:#2d2b3a}`;document.head.appendChild(s)}
function home(){const tot=R.flatMap(all),n=done(tot);C.prog(n/tot.length);
 C.put(`<div class="ip-lab">Impresa</div><h1 class="ip-t">I miei cantieri</h1><p class="sub">L’impresa dentro l’impresa: trovi tu i lavori, li fai eseguire a squadre fidate e li guidi tu. L’Impresa Solla firma e fattura. Ogni punto ha “Come si fa”, i messaggi pronti e lo spazio per i tuoi dati.</p>
 <div class="ip-card" style="font-size:15px"><b>${n} su ${tot.length} fatti</b><div class="mc-bar"><u style="width:${Math.round(n/tot.length*100)}%"></u></div></div>
 ${R.map(r=>{const p=all(r),k=done(p),ppl=p.reduce((a,x)=>a+((M[x[0]]&&M[x[0]].L||[]).length),0);return `<button class="mc-r" data-r="${r.id}"><i>${r.e}</i><div style="flex:1"><b>${esc(r.t)}</b><small>${esc(r.w)} · ${k}/${p.length}${ppl?' · '+ppl+' schede':''}</small><div class="mc-bar"><u style="width:${Math.round(k/p.length*100)}%"></u></div></div><span style="font-size:20px;color:#8a8698">›</span></button>`}).join('')}`);
 C.box_()._re=home;C.box_()._id='mc';C.box_().onclick=e=>{const b=e.target.closest('[data-r]');if(b){C.box_().onclick=null;ramo(R.find(r=>r.id===b.dataset.r))}}}
/* contenuto del punto aperto */
function body(id,o){const m=M[id]||{},v=m.v||{},Lst=m.L||[];let h='';
 if(o.how&&o.how.length)h+=`<div class="mc-how"><b>Come si fa</b><ol>${o.how.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></div>`;
 if(o.msg)h+=`<div class="mc-msg">${esc(o.msg)}</div><button class="mc-chip" data-cp="${id}">📋 Copia il messaggio</button>`;
 if(o.f==='doc')h+=['Dove l’ho messo (cartella, mail…)','Data del documento','Scadenza'].map((c,i)=>`<label class="mc-lab">${c}</label><input class="mc-in" ${i?'type="date"':''} data-v="${id}" data-c="${esc(c)}" value="${esc(v[c]||'')}">`).join('');
 if(o.f==='fields')h+=o.cols.map(c=>`<label class="mc-lab">${esc(c)}</label><input class="mc-in" ${/^Data|Scadenza/.test(c)?'type="date"':''} data-v="${id}" data-c="${esc(c)}" value="${esc(v[c]||'')}">`).join('');
 if(o.f==='person')h+=['Nome','Telefono','Email','Note'].map(c=>`<label class="mc-lab">${c}</label><input class="mc-in" ${c==='Telefono'?'inputmode="tel"':''} data-v="${id}" data-c="${c}" value="${esc(v[c]||'')}">`).join('')+(v.Telefono?`<div>${callBtns(v.Telefono)}</div>`:'');
 if(o.f==='people'||o.f==='visits'){const cols=o.f==='people'?[...PCOLS,...(o.cols||[])]:o.cols;
  h+=Lst.map((x,i)=>`<div class="mc-card">${o.f==='people'?`<b>${esc(x.Nome||'Senza nome')}</b>${x.Ditta?' · '+esc(x.Ditta):''}${x['Voto (1–5)']?' · '+'★'.repeat(Math.max(0,Math.min(5,+x['Voto (1–5)']||0))):''}<div>${x.Telefono?callBtns(x.Telefono):''}</div>
   ${(o.docs||[]).length?`<div style="margin-top:6px"><span class="mc-lab" style="display:inline">Documenti ricevuti:</span><br>${o.docs.map(dn=>`<button class="mc-chip ${x.doc&&x.doc[dn]?'on':''}" data-dk="${id}|${i}|${esc(dn)}">${x.doc&&x.doc[dn]?'✓ ':''}${esc(dn)}</button>`).join('')}</div>`:''}`:`<b>${esc(x[cols[0]]||'—')}</b>`}
   <details><summary style="cursor:pointer;margin-top:6px;font-weight:700">Modifica</summary>${cols.map(c=>`<label class="mc-lab">${esc(c)}</label><input class="mc-in" ${/Telefono/.test(c)?'inputmode="tel"':/^Data/.test(c)?'type="date"':''} data-l="${id}|${i}" data-c="${esc(c)}" value="${esc(x[c]||'')}">`).join('')}<button class="mc-chip" data-rm="${id}|${i}" style="color:#d2452f">Elimina</button></details></div>`).join('')+
  `<button class="mc-chip ok" data-add="${id}">+ Aggiungi ${o.f==='people'?'una persona':'una riga'}</button>`}
 if(/^f(1[6-9]|2[0-3])$/.test(id))h+=`<button class="mc-chip ok" data-ct="1">✍️ Apri “I miei contratti”: è già pronto da compilare</button>`;
 if(/^(c[1-9]|p[1-7])$/.test(id))h+=`<button class="mc-chip ok" data-cl="1">📇 Apri “I miei contatti”</button>`;
 if(o.ask)h+=`<br><button class="mc-chip" data-ask="${id}">+ Aggiungi a “Domande per papà”</button>`;
 h+=`<label class="mc-lab">I tuoi appunti</label><textarea class="mc-in" style="min-height:60px" data-n="${id}" placeholder="Appunti, date, cose da ricordare…">${esc(m.n||'')}</textarea>`;
 return h}
const callBtns=t=>`<a class="mc-chip" href="tel:${esc(String(t).replace(/[^\d+]/g,''))}">📞 ${esc(t)}</a>${wa(t)?`<a class="mc-chip" href="${wa(t)}" target="_blank" rel="noopener">💬 WhatsApp</a>`:''}`;
function ramo(r,openId){const p=all(r);C.prog(done(p)/p.length);const find=id=>p.find(x=>x[0]===id);
 C.put(`<button class="ip-mini" id="mcBack">‹ I miei cantieri</button><div class="ip-lab">${r.e} ${esc(r.w)}</div><h1 class="ip-t">${esc(r.t)}</h1>
 ${r.s.map(s=>`<div class="mc-s">${esc(s.t)} <span style="color:#8a8698;font-weight:600">${done(s.p)}/${s.p.length}</span></div>${s.d?`<p class="mc-d" style="margin:0 0 6px">${s.d}</p>`:''}
  ${s.p.map(([id,t,d,o])=>{const m=M[id]||{},n=(m.L||[]).length,has=o&&(o.how||o.msg||o.f);return `<div class="mc-p" id="mc_${id}"><div class="mc-row"><button class="mc-ck ${m.ok?'on':''}" data-ck="${id}" aria-label="Fatto">${m.ok?'✓':''}</button><button class="mc-tx ${m.ok?'on':''}" data-op="${id}">${esc(t)}${n?` <small>${n} ${o.f==='people'?(n===1?'persona':'persone'):'righe'}</small>`:''}${has?' <small>›</small>':''}</button></div>
   <div class="mc-d" data-dt="${id}" ${openId===id?'':'hidden'}>${d?`<div>${d}</div>`:''}${openId===id?body(id,o||{}):''}</div></div>`}).join('')}`).join('')}`);
 const B=C.box_();B._re=()=>ramo(r);B._id='mc:'+r.id;const re=id=>{const y=B.closest('.ip-body').scrollTop;ramo(r,id);C.box_().closest('.ip-body').scrollTop=y};
 B.querySelector('#mcBack').onclick=home;
 B.onclick=e=>{const g=s=>e.target.closest(s);let b;
  if(b=g('[data-ck]')){const id=b.dataset.ck,m=M[id]=M[id]||{};m.ok=m.ok?0:1;save();b.classList.toggle('on',!!m.ok);b.textContent=m.ok?'✓':'';B.querySelector(`[data-op="${id}"]`).classList.toggle('on',!!m.ok);C.prog(done(p)/p.length);if(m.ok)C.toastI('Fatto ✓');return}
  if(b=g('[data-op]')){const id=b.dataset.op,d=B.querySelector(`[data-dt="${id}"]`);if(!d.hidden){d.hidden=true;return}re(id);return}
  if(b=g('[data-cp]')){const t=find(b.dataset.cp)[3].msg;(async()=>{let ok=false;try{await Promise.race([navigator.clipboard.writeText(t),new Promise((_,j)=>setTimeout(j,1500))]);ok=true}catch(x){}C.toastI(ok?'Messaggio copiato':'Tieni premuto sul testo per copiarlo')})();return}
  if(b=g('[data-add]')){const id=b.dataset.add,m=M[id]=M[id]||{};(m.L=m.L||[]).push({});save();re(id);setTimeout(()=>{const ds=C.box_().querySelectorAll(`[data-dt="${id}"] details`);const last=ds[ds.length-1];if(last){last.open=true;const i=last.querySelector('input');i&&i.focus()}},50);return}
  if(b=g('[data-rm]')){const[id,i]=b.dataset.rm.split('|');if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Tocca di nuovo per eliminare';return}M[id].L.splice(+i,1);save();re(id);return}
  if(b=g('[data-dk]')){const[id,i,dn]=b.dataset.dk.split('|');const x=M[id].L[+i];x.doc=x.doc||{};x.doc[dn]=!x.doc[dn];save();b.classList.toggle('on',!!x.doc[dn]);b.textContent=(x.doc[dn]?'✓ ':'')+dn;return}
  if(b=g('[data-cl]')){if(window.IMPLC)IMPLC.open();return}
  if(b=g('[data-ct]')){if(window.IMPCT)IMPCT.open();return}
  if(b=g('[data-ask]')){const t=find(b.dataset.ask)[1];if(C.addAsk)C.addAsk(t,'I miei cantieri');return}};
 B.addEventListener('input',e=>{const t=e.target;
  if(t.dataset.n){const m=M[t.dataset.n]=M[t.dataset.n]||{};m.n=t.value;save();return}
  if(t.dataset.v){const m=M[t.dataset.v]=M[t.dataset.v]||{};(m.v=m.v||{})[t.dataset.c]=t.value;save();return}
  if(t.dataset.l){const[id,i]=t.dataset.l.split('|');M[id].L[+i][t.dataset.c]=t.value;save();return}});
 if(openId){const el=B.querySelector('#mc_'+openId);el&&el.scrollIntoView({block:'start'})}}
window.IMPQ={ctx:null,open(){C=this.ctx;if(!C)return;M=C.S.get('mc',{})||{};style();C.overlay('I miei cantieri');home()}};
})();
