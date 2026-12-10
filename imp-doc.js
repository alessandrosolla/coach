/* Domande su documenti, pratiche e obblighi.
   Tutto viene dalle schede "Permessi e obblighi" (IMP_PERM in imp-basi.js): r = indice della scheda.
   La risposta giusta è sempre la prima (a:0): l'ordine viene mescolato a video. */
window.IMPDOC=[
 /* 0 · titoli edilizi */
 {r:0,q:'Tinteggiare e rifare i pavimenti interni, senza toccare gli impianti. Che pratica serve?',o:['Nessuna: è edilizia libera','CILA','SCIA'],e:'È manutenzione ordinaria: edilizia libera, nessuna pratica.'},
 {r:0,q:'Rifare il bagno spostando gli impianti. Che pratica serve di solito?',o:['CILA, asseverata da un tecnico','Nessuna pratica','Permesso di costruire'],e:'Manutenzione straordinaria che non tocca le strutture: CILA.'},
 {r:0,q:'Il lavoro tocca un muro portante. Cosa serve?',o:['SCIA e deposito al Genio civile','CILA','Basta il POS'],e:'Le parti strutturali (muri portanti, solai) vogliono la SCIA e il deposito al Genio civile.'},
 {r:0,q:'Il cliente vuole ampliare la casa. Che titolo serve?',o:['Permesso di costruire','SCIA','CILA'],e:'Nuove costruzioni e ampliamenti: permesso di costruire.'},
 {r:0,q:'Chi firma e presenta la CILA o la SCIA?',o:['Un tecnico: geometra, architetto o ingegnere','L’impresa','Il cliente da solo, senza tecnico'],e:'La firma e la presenta il tecnico. L’impresa controlla che ci sia prima di iniziare.'},
 {r:0,q:'In Sardegna, dove si presentano le pratiche edilizie?',o:['Online, tramite il SUAPE','All’ASL','Alla Camera di commercio'],e:'Le pratiche passano dallo sportello online SUAPE.'},
 {r:0,q:'La pratica manca e il cantiere viene fermato. Chi ci rimette?',o:['Anche l’impresa: va controllata prima di iniziare','Solo il tecnico','Solo il cliente'],e:'È l’impresa a dover controllare che la pratica ci sia prima di iniziare.'},
 /* 1 · facciate */
 {r:1,q:'Facciata in centro storico (Castello, Marina…) con un colore nuovo. Cosa serve?',o:['Parere o nulla osta del Comune, a volte l’autorizzazione paesaggistica','Niente: è manutenzione','Basta che il cliente sia d’accordo'],e:'Cambiare colore o lavorare in centro storico o zona vincolata richiede il parere del Comune.'},
 {r:1,q:'Facciata di un condominio. Cosa serve prima di iniziare?',o:['La delibera dell’assemblea','Un ok a voce dell’amministratore','Niente, decide l’impresa'],e:'Nei condomini serve la delibera dell’assemblea.'},
 /* 2 · ponteggio e suolo pubblico */
 {r:2,q:'Il ponteggio occupa il marciapiede. Cosa serve?',o:['Concessione di suolo pubblico e canone unico','Niente, se dura poco','Basta avvisare i vigili'],e:'Marciapiede o strada occupati: concessione del Comune e Canone unico patrimoniale.'},
 {r:2,q:'Quando si chiede il suolo pubblico?',o:['Prima di montare','Entro una settimana dal montaggio','A fine lavori'],e:'La domanda va fatta prima di montare.'},
 {r:2,q:'Quale documento deve avere ogni ponteggio?',o:['Il PiMUS, scritto dall’impresa','Il PSC','Il DURC'],e:'PiMUS: piano di montaggio, uso e smontaggio. Lo redige l’impresa.'},
 {r:2,q:'Ponteggio alto più di 20 metri. Cosa serve in più?',o:['Il progetto firmato da un ingegnere','Niente, basta il PiMUS','Una SCIA'],e:'Sopra i 20 m, o con schemi diversi dal libretto, serve il progetto di un ingegnere.'},
 {r:2,q:'Come si paga l’occupazione del suolo pubblico?',o:['A giorni e a m²','Una cifra fissa all’anno','In base al numero di operai'],e:'Si paga a giorni e a m²: chiedila per il tempo giusto e smonta appena puoi.'},
 /* 3 · sicurezza */
 {r:3,q:'Chi deve avere il POS?',o:['Ogni impresa, in ogni cantiere, anche piccolo','Solo i cantieri grandi','Il cliente'],e:'Il Piano operativo di sicurezza lo ha ogni impresa, in ogni cantiere.'},
 {r:3,q:'Quando è obbligatoria la notifica preliminare?',o:['Con più imprese in cantiere, anche in momenti diversi, o oltre 200 uomini-giorno','Sempre, in ogni cantiere','Solo sopra 50.000 € di lavori'],e:'Più imprese (anche tu più l’idraulico) o più di 200 uomini-giorno.'},
 {r:3,q:'A chi va la notifica preliminare?',o:['ASL e Ispettorato del lavoro, e va affissa in cantiere','Al Comune','All’Agenzia delle entrate'],e:'Va ad ASL e Ispettorato del lavoro, e una copia si appende in cantiere.'},
 {r:3,q:'Con più imprese in cantiere, chi nomina il coordinatore per la sicurezza?',o:['Il committente','L’impresa principale','L’ASL'],e:'Lo nomina il committente, e serve anche il PSC.'},
 {r:3,q:'Cos’è il DURC?',o:['Il certificato di regolarità contributiva','Il piano di montaggio del ponteggio','Il permesso per le macerie'],e:'Dice che l’impresa è in regola con i contributi. Te lo chiedono sempre.'},
 {r:3,q:'Patente a crediti: con quanti crediti si parte, e sotto quanti non lavori più?',o:['Si parte con 30, sotto 15 ti fermi','Si parte con 20, sotto 10 ti fermi','Si parte con 100, sotto 50 ti fermi'],e:'30 crediti di partenza; sotto i 15 non puoi più lavorare in cantiere.'},
 {r:3,q:'La patente a crediti per chi è obbligatoria?',o:['Per tutte le imprese e gli autonomi che lavorano in cantiere, dall’ottobre 2024','Solo per gli appalti pubblici','Solo per le imprese con dipendenti'],e:'Dall’ottobre 2024, per tutti quelli che lavorano fisicamente nei cantieri.'},
 {r:3,q:'Il costo di POS, DURC e documenti di sicurezza: dove va nel preventivo?',o:['In una voce “oneri della sicurezza”','Non si mette, è un costo dell’impresa','Si nasconde dentro il prezzo al m²'],e:'Sono il primo costo fisso di ogni cantiere: voce “oneri della sicurezza”.'},
 {r:3,q:'Cosa deve avere ogni lavoratore in cantiere?',o:['Formazione, visita medica, DPI e tessera con foto','Solo il casco','Basta il contratto di lavoro'],e:'Formazione sulla sicurezza, visita medica, DPI e tessera di riconoscimento.'},
 {r:3,q:'Cosa c’è scritto sul cartello di cantiere?',o:['Titolo edilizio, committente, impresa e tecnici','Solo il nome dell’impresa','Nei lavori privati non serve'],e:'Titolo edilizio, committente, impresa e tecnici.'},
 /* 4 · macerie e rifiuti */
 {r:4,q:'Le macerie del cantiere cosa sono, e di chi?',o:['Rifiuti speciali: il produttore è l’impresa','Rifiuti urbani del cliente','Materiale libero, nessun obbligo'],e:'Sono rifiuti speciali e l’impresa ne è il produttore.'},
 {r:4,q:'Vuoi portare le macerie in discarica con il tuo furgone. Cosa serve?',o:['Iscrizione all’Albo Gestori Ambientali e un FIR per ogni viaggio','Basta la ricevuta della discarica','Niente, se sono poche'],e:'Trasporto in conto proprio: Albo Gestori Ambientali e formulario (FIR) a ogni viaggio.'},
 {r:4,q:'Trovi dell’amianto. Cosa fai?',o:['Non lo tocchi: lo rimuove una ditta specializzata con un piano approvato dall’ASL','Lo bagni e lo togli con attenzione','Lo metti in sacchi e lo porti in discarica'],e:'Rifiuto pericoloso: solo ditte specializzate, con piano approvato dall’ASL.'},
 {r:4,q:'Lo smaltimento delle macerie nel preventivo:',o:['È una voce a m³ o a tonnellata, più il trasporto','Si regala al cliente','Non si mette mai'],e:'Si calcola a m³ o a tonnellata, più il trasporto. Non regalarla.'},
 /* 5 · rumore e orari */
 {r:5,q:'Devi usare il demolitore fuori dagli orari consentiti. Cosa serve?',o:['Una deroga dal Comune','Basta avvisare i vicini','Niente, nei lavori privati non ci sono orari'],e:'Fuori orario o oltre i limiti di rumore serve la deroga del Comune.'},
 /* 6 · fisco, bonus e contratti */
 {r:6,q:'Manutenzione in un’abitazione: che IVA metti di solito?',o:['10%','22%','4%'],e:'IVA al 10% sulla manutenzione delle abitazioni (con regole speciali per infissi e caldaie).'},
 {r:6,q:'Lavori in un negozio o un ufficio: che IVA?',o:['22%','10%','4%'],e:'Sugli immobili che non sono abitazioni l’IVA è al 22%.'},
 {r:6,q:'Bonus 2026 sulla prima casa: quanto si detrae?',o:['Il 50%, su massimo 96.000 €, in 10 anni','Il 110% in 4 anni','Il 65% in 5 anni'],e:'50% sulla prima casa (36% sugli altri immobili), massimo 96.000 € per unità, in 10 anni.'},
 {r:6,q:'Con il bonus, come ti deve pagare il cliente?',o:['Con il bonifico parlante','In contanti con fattura','Con un assegno'],e:'Solo con il bonifico parlante. La banca trattiene una ritenuta.'},
 {r:6,q:'Cosa deve esserci sempre nel contratto scritto?',o:['Lavori, prezzi, tempi, acconto, SAL e varianti per iscritto','Solo il prezzo totale','Basta un accordo a voce'],e:'Descrizione, prezzi, tempi, acconto, SAL. Le varianti solo per iscritto.'},
 {r:6,q:'Cosa vuol dire SAL?',o:['Stato avanzamento lavori: pagamenti a tappe','Sicurezza, ambiente, lavoro','Saldo a lavori finiti'],e:'Il cliente paga a tappe, man mano che il lavoro avanza.'},
 {r:6,q:'Difetti normali di un lavoro: quanto dura la garanzia?',o:['2 anni, e il cliente li segnala entro 60 giorni','1 anno','5 anni'],e:'2 anni (art. 1667 c.c.), con la segnalazione entro 60 giorni dalla scoperta.'},
 {r:6,q:'Infiltrazioni e distacchi (gravi difetti): per quanto ne rispondi?',o:['10 anni','2 anni','5 anni'],e:'10 anni (art. 1669 c.c.): per questo sui materiali di base non si risparmia.'}
];
