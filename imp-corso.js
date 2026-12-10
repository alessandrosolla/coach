/* Percorso "prima l'impresa" (dicembre 2026).
   L: lezioni nuove, aggiunte in coda a IMPD.L (indici 36 e seguenti: non cambiarli, il ripasso li usa).
   M: i moduli nell'ordine in cui si studiano; ls = indici delle lezioni in IMPD.L.
   Nessuna cifra dei conti dell'impresa: quelle stanno nella pagina privata "I conti dell'impresa".
   I prezzi citati vengono dalle fatture d'acquisto (vedi imp-acq.js); i numeri marcati "di esempio" non sono veri. */
window.IMPC = {
L: [
/* 36 */ {m:8,biz:1,t:'Come gira un’impresa: soldi che entrano, soldi che escono',cards:[
 {h:'Fatturato non vuol dire guadagno',b:`Il <b>fatturato</b> è la somma delle fatture fatte ai clienti. Da lì escono:
<ul><li>i <b>materiali</b> e il calcestruzzo;</li><li>i <b>lavori dati fuori</b>: fabbro, serramentista, noleggi, pratiche;</li><li>i <b>mezzi</b>: furgone, montacarichi, attrezzi;</li><li>le <b>persone</b>: operai e chi lavora in impresa;</li><li>l’<b>ufficio</b>: commercialista, assicurazioni, programmi;</li><li>le <b>tasse</b>.</li></ul>
Quello che resta alla fine è il guadagno. Un impresario guarda sempre quella riga in fondo, non il fatturato.`},
 {h:'Fatturato non vuol dire incassato',b:`Una fattura è una promessa di pagamento. I soldi arrivano dopo: a volte settimane, a volte mesi, soprattutto con i condomini che aspettano le rate dei condòmini.
Intanto i fornitori e gli operai vanno pagati lo stesso. Restare senza soldi in cassa mentre si lavora tanto è uno dei modi più comuni in cui un’impresa va in difficoltà. Per questo esistono gli <b>acconti</b>.`},
 {h:'Costi fissi e costi variabili',b:`<b>Variabili</b>: crescono con il lavoro. Più cantieri, più sacchi di cemento.
<b>Fissi</b>: li paghi anche se stai fermo un mese. L’assicurazione del furgone, il commercialista, il programma delle fatture.
Più costi fissi hai, più lavoro ti serve ogni mese solo per andare in pari. Prima di comprare un mezzo nuovo, chiediti: <i>quanti lavori in più mi servono per pagarlo?</i>`},
 {h:'I conti veri della tua impresa',b:`Nella pagina privata <b>“I conti dell’impresa”</b> trovi, anno per anno, quanto ha fatturato l’impresa e quanto ha speso in fatture d’acquisto, letto da Qui Fattura.
Mancano i costi che le fatture non dicono: il furgone, il montacarichi, le persone. <b>Compito:</b> riempi quelle caselle con papà, anche a cifre tonde, e guarda quanto resta davvero.`}],
quiz:[
 {q:'Il fatturato di un anno è…',o:['Quello che l’impresa ha guadagnato','La somma delle fatture fatte ai clienti','I soldi che ci sono in banca'],a:1,e:'Dal fatturato vanno tolti materiali, mezzi, persone, ufficio e tasse. E una fattura non è ancora un incasso.'},
 {q:'Quale di questi è un costo fisso?',o:['Il cemento di un cantiere','L’assicurazione del furgone','Il noleggio della piattaforma per un lavoro'],a:1,e:'L’assicurazione la paghi anche nei mesi senza lavoro.'},
 {q:'Perché un’impresa con tanto lavoro può restare senza soldi?',o:['Perché i clienti pagano dopo, mentre fornitori e operai vanno pagati subito','Perché il fatturato è troppo alto','Non può succedere'],a:0,e:'È un problema di cassa: per questo si chiedono acconti e si tiene d’occhio chi deve pagare.'}]},

/* 37 */ {m:8,biz:1,t:'Da dove arrivano i clienti',cards:[
 {h:'I clienti di papà',b:`Nelle fatture di papà il cliente più frequente è il <b>condominio</b>: facciate, balconi, guaine, terrazze. Poi i privati, per bagni e ristrutturazioni.
Un condominio porta lavori grandi, ma decide in assemblea e paga a rate. Un privato decide in fretta, ma i lavori sono più piccoli. Un’impresa sana ha tutti e due.`},
 {h:'Chi ti porta lavoro',b:`<ul><li><b>Amministratori di condominio</b>: uno contento ti chiama per tutti i suoi palazzi.</li><li><b>Tecnici</b>: geometri, architetti, ingegneri che seguono i lavori e cercano un’impresa seria.</li><li><b>Clienti contenti</b>: il passaparola è ancora il canale più forte.</li><li><b>I vicini del cantiere</b>: vedono come lavori ogni giorno.</li><li><b>Gli enti pubblici</b>, con le gare d’appalto.</li></ul>
Chiedi a papà da dove sono arrivati i suoi ultimi cinque lavori: è la mappa di dove cercare.`},
 {h:'Farsi trovare',b:`<ul><li>Il <b>cartello di cantiere</b> in ordine, con nome e telefono leggibili.</li><li>Il <b>furgone</b> pulito, con il nome dell’impresa: è una pubblicità che gira tutto il giorno.</li><li>Una <b>scheda su Google</b> con foto dei lavori prima e dopo, e qualche recensione di clienti veri.</li><li><b>Rispondere sempre</b>, o richiamare in giornata: chi non risponde perde il lavoro prima ancora del preventivo.</li></ul>`},
 {h:'Il quaderno dei contatti',b:`Ogni richiesta va scritta: <b>chi</b> ha chiamato, <b>chi ce l’ha mandato</b>, <b>cosa vuole</b>, <b>quando richiamare</b>. Basta un foglio o una nota sul telefono.
Dopo un anno saprai quali canali portano lavoro vero e quali solo telefonate.`}],
quiz:[
 {q:'Un amministratore di condominio è un contatto prezioso perché…',o:['Paga sempre in anticipo','Gestisce più palazzi e può chiamarti per tutti','Non chiede mai preventivi'],a:1,e:'Un amministratore soddisfatto vale molti clienti.'},
 {q:'Ti chiama un cliente mentre sei in cantiere e non puoi rispondere. Cosa fai?',o:['Aspetti che richiami lui','Lo richiami in giornata','Lo richiami quando hai finito il cantiere'],a:1,e:'Chi richiama per primo spesso prende il lavoro.'},
 {q:'A cosa serve scrivere chi ti ha mandato ogni cliente?',o:['A niente','A capire quali canali portano lavoro','A fare pubblicità'],a:1,e:'Così sai dove vale la pena investire tempo.'}]},

/* 38 */ {m:8,biz:1,t:'Parlare con il cliente: dalla telefonata al sì',cards:[
 {h:'La prima telefonata',b:`Cinque cose da chiedere: <b>dove</b> (indirizzo e piano), <b>cosa</b> vede o vuole fare, <b>quanto è urgente</b>, <b>come ci ha trovato</b>, e un <b>giorno per il sopralluogo</b>.
Non dare prezzi al telefono: senza vedere, un prezzo è un azzardo, e il cliente ricorda solo il numero.`},
 {h:'Al sopralluogo',b:`Ascolta prima di parlare: il cliente ti dice cosa gli interessa davvero (tempi, sporco, prezzo, qualità). Misura, fai foto, guarda gli accessi: scale, ascensore, dove metti il materiale, se serve il ponteggio o il suolo pubblico.
Prima di andar via di’ quando arriverà il preventivo, e rispetta quella data.`},
 {h:'Dopo il preventivo',b:`Dopo qualche giorno <b>richiama</b>: “Ha visto il preventivo? Ha domande?”. Molti lavori si perdono solo perché nessuno ha richiamato.
Se il cliente dice di no, chiedi gentilmente <b>perché</b>: prezzo, tempi, fiducia? È l’informazione più utile che puoi avere.`},
 {h:'Quando il cliente tratta sul prezzo',b:`Non abbassare il prezzo e basta: togli qualcosa. “Posso arrivare a quella cifra se le piastrelle le compra lei” oppure “se rinunciamo alla seconda mano di pittura”.
Se abbassi senza togliere niente, il cliente capisce che il primo prezzo era gonfiato.`}],
quiz:[
 {q:'Al telefono il cliente chiede “quanto costa rifare il bagno?”. Rispondi…',o:['Con una cifra a occhio','Che vieni a vedere e fai il preventivo','Che dipende e riattacchi'],a:1,e:'Senza sopralluogo il prezzo è un azzardo, e il cliente ricorda solo il numero.'},
 {q:'Il cliente trova il prezzo alto. La mossa migliore?',o:['Fare subito lo sconto','Proporre cosa togliere o cambiare per arrivare alla sua cifra','Insistere che è giusto e chiudere'],a:1,e:'Il prezzo resta credibile e il cliente sceglie.'},
 {q:'Hai mandato il preventivo una settimana fa e il cliente tace. Cosa fai?',o:['Aspetti','Lo richiami per sapere se ha domande','Mandi un preventivo più basso'],a:1,e:'Richiamare è parte del lavoro.'}]},

/* 39 */ {m:8,biz:1,t:'Incassare: acconto, avanzamento, saldo',cards:[
 {h:'Lo schema di papà',b:`Nelle fatture di papà ricorrono le stesse parole: <b>“acconto per lavori”</b> e <b>“saldo lavori”</b>. Sui lavori lunghi ci sono più acconti, uno per ogni parte finita.
È lo schema giusto: il cliente paga man mano che vede il lavoro, e l’impresa non anticipa tutto di tasca sua.`},
 {h:'Anche i fornitori fanno così',b:`Dalle fatture d’acquisto: il fabbro delle ringhiere ha chiesto <b>3.500 € di acconto</b> a inizio lavori su 7.500 €, e il resto alla fine. Le telecamere di cantiere: metà all’ordine, metà a lavoro fatto.
Chi anticipa i soldi rischia: l’acconto divide il rischio a metà.`},
 {h:'Lo stato di avanzamento (SAL)',b:`Nei lavori grandi si fa il <b>SAL</b>: a una data fissata si misura quanto lavoro è stato fatto e si fattura quella parte. Va scritto nel contratto: ogni quanto, e entro quanti giorni si paga.
Con i condomini serve ancora di più, perché l’amministratore deve raccogliere le rate dai condòmini.`},
 {h:'Chi deve ancora pagare?',b:`In Qui Fattura quasi tutte le fatture di papà risultano “non saldate”: gli incassi non vengono segnati lì. Per sapere chi deve pagare si guarda la banca.
Tieni un elenco semplice: <b>fattura, cliente, importo, scadenza, pagato sì/no</b>. Quando una scadenza passa: prima una telefonata gentile, poi un messaggio scritto. Mai lasciar correre mesi.`}],
quiz:[
 {q:'Perché si chiede l’acconto a inizio lavori?',o:['Per guadagnare di più','Per non anticipare tutto di tasca propria e dividere il rischio','Perché lo vuole la legge'],a:1,e:'L’impresa compra materiali e paga operai prima di finire il lavoro.'},
 {q:'Cos’è un SAL?',o:['Un tipo di malta','Lo stato di avanzamento: si misura e si fattura il lavoro fatto fino a una data','Il saldo finale'],a:1,e:'Si usa nei lavori lunghi e va scritto nel contratto.'},
 {q:'Una fattura scade e il cliente non paga. Prima mossa?',o:['Fermare il cantiere senza dire niente','Una telefonata gentile, poi un messaggio scritto','Aspettare qualche mese'],a:1,e:'Prima con garbo, poi per iscritto. Mai lasciar correre.'}]},

/* 40 */ {m:8,biz:1,t:'Comprare bene: fornitori e prezzi',cards:[
 {h:'Da chi compra papà',b:`Dalle 600 fatture d’acquisto: una <b>rivendita edile</b> per tutti i giorni, una seconda rivendita, un <b>grande magazzino</b> per porte, finestre e impianti, un <b>colorificio</b> per le facciate, e l’<b>impianto di calcestruzzo</b> che arriva con l’autobetoniera. Pochi fornitori, sempre gli stessi.
Li trovi tutti in <b>Consulta → Il magazzino di papà</b>.`},
 {h:'Lo stesso sacco, prezzi diversi',b:`Nel 2026 il cemento 32,5 da 25 kg è costato a papà da 5,33 € a 5,98 € a seconda del rivenditore. Su 200 sacchi sono 130 €.
Ma il prezzo non è tutto: conta chi ha il materiale subito, chi consegna in cantiere, chi ti fa pagare a fine mese.`},
 {h:'I prezzi salgono',b:`La malta MX 130 è passata da 2,61 € (2023) a 3,03 € al sacco (2026): +16%. La sabbia fine lavata da circa 29 € a 37 € al m³ in due anni.
Un preventivo fatto con i prezzi di due anni fa ti fa perdere soldi. Prima di dare un prezzo, guarda l’ultima fattura del materiale.`},
 {h:'Leggere una fattura d’acquisto',b:`Controlla sempre: <b>quantità</b> e <b>unità</b> (sacchi, quintali, m³), <b>prezzo unitario</b>, <b>sconto</b>, il <b>DDT</b> di consegna collegato. Il cemento a quintali: 1 quintale = 4 sacchi da 25 kg.
Confronta con quello che è arrivato davvero in cantiere: gli errori capitano, e li paghi tu.`}],
quiz:[
 {q:'In fattura: “2,5 QL di cemento a 20,66 €”. Quanti sacchi da 25 kg sono?',o:['2,5','10','25'],a:1,e:'1 quintale = 4 sacchi: 2,5 × 4 = 10 sacchi, a 5,16 € l’uno.'},
 {q:'Il preventivo per un cliente si fa con…',o:['I prezzi dei materiali di due anni fa','L’ultima fattura del materiale','Il prezzo più basso trovato su internet'],a:1,e:'I prezzi cambiano: la malta è salita del 16% in tre anni.'},
 {q:'Cosa controlli quando arriva una fattura d’acquisto?',o:['Solo il totale','Quantità, unità, prezzo, sconto e il DDT di consegna','Niente, ci pensa il commercialista'],a:1,e:'Gli errori capitano, e li paghi tu.'}]},

/* 41 */ {m:8,biz:1,t:'Fare o far fare: subappalti, noleggi, pratiche',cards:[
 {h:'Quello che papà fa fare agli altri',b:`Dalle fatture: ringhiere, cancelli e parapetti dal <b>fabbro</b>, porte in alluminio dal <b>serramentista</b>, pompe di calore e telecamere da un <b>impiantista</b>, a volte una tinteggiatura esterna da un’altra impresa, la <b>piattaforma aerea</b> a noleggio, la <b>pompa</b> del calcestruzzo, la <b>pratica</b> del suolo pubblico da un geometra.
L’impresa li compra e li rivende dentro il suo prezzo. Elenco completo in <b>Consulta → Il magazzino di papà → Dati fuori</b>.`},
 {h:'Prima il preventivo dell’altro, poi il tuo',b:`Ringhiera zincata del fabbro (2024): <b>1.250 € al metro</b>. Se dai il prezzo al cliente prima di sentire il fabbro, rischi di lavorare gratis.
Regola: chiedi il preventivo scritto a chi farà il lavoro, aggiungi il tuo margine e il tuo coordinamento, poi rispondi al cliente.`},
 {h:'Il calcestruzzo non è solo il metro cubo',b:`Nel 2026: Rck 30 a 138 €/m³, più la <b>chiamata della pompa</b> (70 €), il <b>pompaggio</b> (7 €/m³) e il <b>carico parziale</b> (15,40 € per ogni m³ che manca a riempire l’autobetoniera).
Ordina la quantità giusta: un camion mezzo vuoto lo paghi lo stesso.`},
 {h:'Fare o far fare?',b:`Fai tu quello che sai fare bene e fai spesso. Fai fare quello che richiede attrezzi o abilità che non hai, o che capita raramente.
Ma chi lavora per te sul tuo cantiere è una tua responsabilità: per la sicurezza e per il risultato davanti al cliente.`}],
quiz:[
 {q:'Il cliente vuole una ringhiera in ferro. Prima di dargli il prezzo…',o:['Metti una cifra a occhio','Chiedi il preventivo al fabbro e ci aggiungi il tuo margine','Gli dici di chiamare un fabbro'],a:1,e:'Altrimenti rischi di pagare la differenza di tasca tua.'},
 {q:'Ordini 5 m³ di calcestruzzo ma l’autobetoniera ne porta di più. Cosa paghi in più?',o:['Niente','Il carico parziale sui m³ mancanti','Il doppio del calcestruzzo'],a:1,e:'Nel 2026: 15,40 € per ogni m³ mancante, più pompa e chiamata.'},
 {q:'Il fabbro che lavora sul tuo cantiere si fa male. Di chi è la responsabilità?',o:['Solo sua','Anche dell’impresa che gestisce il cantiere','Del cliente'],a:1,e:'Chi gestisce il cantiere risponde della sicurezza di tutti quelli che ci lavorano.'}]},

/* 42 */ {m:8,biz:1,t:'I mezzi: il furgone e il montacarichi',cards:[
 {h:'Oggi: un furgone e un montacarichi a mano',b:`L’impresa ha <b>un solo furgone</b> per portare il materiale e un <b>montacarichi non elettrico</b>. Vuol dire: un viaggio alla volta, e materiale sollevato a forza di braccia.
Quando i cantieri sono due nello stesso giorno, o il materiale è tanto, i mezzi diventano il collo di bottiglia: si aspetta il furgone, si fatica sul montacarichi.`},
 {h:'Quanto costa davvero il furgone',b:`Non solo il gasolio. In un anno: <b>assicurazione</b>, <b>bollo</b>, <b>gasolio</b>, <b>manutenzione</b> e gomme, e la quota del <b>prezzo d’acquisto</b>: prezzo diviso per gli anni in cui lo usi.
Numeri di esempio, non veri: un furgone da 24.000 € usato 8 anni pesa 3.000 € l’anno, prima ancora di metterci il gasolio. Quelli veri li scrivi con papà nella pagina privata dei conti.`},
 {h:'Il montacarichi elettrico: quando conviene',b:`Fai il conto delle <b>ore</b>: quante ore di due persone si perdono a tirare su a mano sacchi, secchi e mattoni in un anno? Moltiplica per il costo orario.
Se quelle ore costano più di quanto costa all’anno il montacarichi elettrico (quota d’acquisto, manutenzione, corrente), conviene. Conta anche la schiena di chi tira su: meno fatica, meno infortuni.
Un apparecchio di sollevamento ha regole di sicurezza: per quelli con portata sopra i 200 kg la legge chiede verifiche periodiche. Chiedi al tecnico della sicurezza prima di comprare.`},
 {h:'Il secondo furgone',b:`Domande da farsi prima: quante volte nell’ultimo mese il furgone serviva in due posti? Chi lo guiderebbe? Quanto costa in un anno (vedi sopra)?
A volte basta farsi <b>consegnare</b> dalla rivendita: un trasporto con scarico a gru è costato 200 € (2025). Se servono due o tre consegne al mese, il secondo furgone può aspettare.`}],
quiz:[
 {q:'Il costo vero del furgone in un anno comprende…',o:['Solo il gasolio','Gasolio e assicurazione','Assicurazione, bollo, gasolio, manutenzione e quota del prezzo d’acquisto'],a:2,e:'La quota del prezzo d’acquisto è il costo che si dimentica più spesso.'},
 {q:'Come capisci se ti conviene il montacarichi elettrico?',o:['Se ce l’hanno gli altri','Confrontando le ore risparmiate (per il costo orario) con quanto costa all’anno','Se è in offerta'],a:1,e:'Si confrontano due numeri all’anno: ore risparmiate in euro, contro costo del mezzo.'},
 {q:'Il furgone serve in due cantieri due volte al mese. Prima di comprarne un altro…',o:['Lo compri subito','Valuti le consegne della rivendita e quanto costerebbe il secondo in un anno','Fai aspettare un cantiere'],a:1,e:'Un costo fisso nuovo va giustificato da quanto lo userai.'}]},

/* 43 */ {m:8,biz:1,t:'Comprare o noleggiare?',cards:[
 {h:'La regola dei giorni',b:`Un mezzo che possiedi costa ogni anno la sua quota d’acquisto più le spese. Uno a noleggio costa solo i giorni che lo usi.
<b>Giorni di pareggio = costo annuo del mezzo ÷ noleggio al giorno.</b> Se lo usi più giorni di così, conviene comprarlo. Se meno, noleggialo.`},
 {h:'L’esempio della piattaforma',b:`Dalle fatture 2025: piattaforma aerea a <b>170 € al giorno</b> senza operatore; una più grande con operatore a <b>800 € al giorno</b>. Papà l’ha noleggiata due volte in un anno.
Numeri di esempio, non veri: se possederne una costasse 3.400 € l’anno, il pareggio sarebbe a 3.400 ÷ 170 = 20 giorni. Con 2 giorni l’anno, il noleggio vince largo.`},
 {h:'Quello che il conto non dice',b:`A favore del comprare: ce l’hai quando serve, senza aspettare.
A favore del noleggio: niente manutenzione, niente verifiche, niente spazio in magazzino, e prendi sempre il mezzo giusto per quel lavoro.
Prima i numeri, poi queste considerazioni. Mai il contrario.`}],
quiz:[
 {q:'Un mezzo costa 2.000 € l’anno a possederlo e 100 € al giorno a noleggio. Lo usi 8 giorni l’anno. Conviene…',o:['Comprarlo','Noleggiarlo','È uguale'],a:1,e:'Pareggio a 2.000 ÷ 100 = 20 giorni. Con 8 giorni il noleggio costa 800 €.'},
 {q:'La formula dei giorni di pareggio è…',o:['Prezzo d’acquisto × giorni','Costo annuo del mezzo ÷ noleggio al giorno','Noleggio al giorno ÷ 365'],a:1,e:'Sopra quei giorni conviene comprare.'},
 {q:'Un vantaggio del noleggio che il conto non mostra?',o:['Il mezzo è tuo','Niente manutenzione e verifiche, e il mezzo giusto per ogni lavoro','Costa sempre meno'],a:1,e:'Non costa sempre meno: dipende da quanto lo usi.'}]},

/* 44 */ {m:8,biz:1,t:'Crescere: persone e lavori più grandi',cards:[
 {h:'Il primo operaio in più',b:`Un operaio costa all’impresa molto più della paga che riceve: contributi, <b>Cassa Edile</b>, ferie, tredicesima, sicurezza e formazione. Il costo orario vero lo calcola il consulente del lavoro: chiedilo prima di decidere.
Prima di assumere, guarda il quaderno dei contatti e i lavori in arrivo: serve lavoro continuo per i prossimi mesi, non un picco di due settimane.`},
 {h:'Lavori più grandi: le gare pubbliche',b:`Comuni, Regione e altri enti danno lavori con le <b>gare d’appalto</b>. Per i lavori pubblici dai <b>150.000 €</b> in su serve l’<b>attestazione SOA</b>, che dimostra cosa sa fare l’impresa e quanto ha fatturato in quel tipo di lavori.
Per arrivarci servono anni di fatture e lavori documentati bene: è un motivo in più per tenere tutto in ordine da oggi.`},
 {h:'Crescere un passo alla volta',b:`L’ordine giusto: <b>prima i conti chiari</b> (quanto resta davvero), poi <b>più clienti</b> (il quaderno dei contatti), poi <b>i mezzi che servono</b> (comprare o noleggiare?), poi <b>le persone</b>.
Ogni passo aggiunge costi fissi. Fallo solo quando il passo prima regge.`},
 {h:'Il tuo piano',b:`Scrivi su un foglio, con papà: dove vuoi che sia l’impresa tra tre anni (quanti cantieri, quanti operai, che lavori), e qual è il prossimo passo concreto. Rileggilo ogni tre mesi.`}],
quiz:[
 {q:'Il costo di un operaio per l’impresa è…',o:['Uguale alla paga che riceve','Molto più della paga: contributi, Cassa Edile, ferie, tredicesima','Meno della paga'],a:1,e:'Il costo orario vero lo calcola il consulente del lavoro.'},
 {q:'Per i lavori pubblici dai 150.000 € in su serve…',o:['Solo la partita IVA','L’attestazione SOA','Un amico in Comune'],a:1,e:'La SOA dimostra cosa sa fare l’impresa: servono lavori e fatture documentati.'},
 {q:'Qual è il primo passo per far crescere l’impresa?',o:['Comprare un secondo furgone','Avere i conti chiari','Assumere subito due operai'],a:1,e:'Senza sapere quanto resta davvero, ogni passo è al buio.'}]},
/* 45 */ {m:6,t:'Chi può fare gli impianti: la regola del DM 37/08',cs:'c10',cards:[
 {h:'Non tutti possono fare tutto',b:`Gli impianti dentro gli edifici li può installare solo un’<b>impresa abilitata</b> (DM 37/2008). L’abilitazione è divisa in lettere:
<ul><li><b>a</b> elettrici</li><li><b>b</b> antenne, citofoni, impianti elettronici</li><li><b>c</b> riscaldamento e climatizzazione</li><li><b>d</b> idrici e sanitari</li><li><b>e</b> gas</li><li><b>f</b> ascensori e montacarichi</li><li><b>g</b> antincendio</li></ul>
Per averla, l’impresa deve avere un <b>responsabile tecnico</b> con il titolo di studio o l’esperienza richiesti.`},
 {h:'La dichiarazione di conformità',b:`A lavoro finito l’impresa abilitata firma la <b>dichiarazione di conformità</b>: dice che l’impianto è fatto a regola d’arte, con lo schema e l’elenco dei materiali. Serve per l’agibilità, e di solito la chiedono quando si vende o si affitta casa.
Per gli impianti più grandi serve anche il <b>progetto</b> di un professionista. Chi firma risponde dell’impianto: non è una formalità.`},
 {h:'Cosa vuol dire per l’impresa',b:`Se l’impresa <b>non è abilitata</b> per una lettera, quell’impianto lo dà a un impiantista abilitato e fa le <b>assistenze murarie</b>: tracce, scatole, fori, chiusure. Il guadagno sull’impianto, però, va in buona parte all’altro.
Se è abilitata, può farlo e certificarlo lei. È una scelta da impresario: un’abilitazione in più vuol dire lavori interi invece che a metà.`},
 {h:'Da chiedere a papà',b:`La nostra impresa ha abilitazioni DM 37/08? Per quali lettere? Chi sono gli elettricisti e gli idraulici di fiducia, e come vi dividete il lavoro e il prezzo?
Nelle fatture d’acquisto ci sono anche <b>tubi multistrato per il gas</b> (2024): chi ha fatto quell’impianto e chi l’ha certificato?`}],
quiz:[
 {q:'Chi può installare un impianto elettrico in un appartamento?',o:['Qualunque impresa edile','Un’impresa abilitata per la lettera a del DM 37/08','Il proprietario di casa'],a:1,e:'Ogni tipo di impianto ha la sua lettera di abilitazione.'},
 {q:'L’impresa non è abilitata per l’idraulica. Come fa un bagno completo?',o:['Non può farlo','Dà l’impianto a un idraulico abilitato e fa le assistenze murarie','Lo fa lo stesso senza dichiarazione'],a:1,e:'Coordina l’impiantista e fa tracce, scatole e chiusure.'},
 {q:'A cosa serve la dichiarazione di conformità?',o:['A niente','Attesta che l’impianto è a regola d’arte: serve per l’agibilità','È la fattura dell’impianto'],a:1,e:'Chi la firma risponde dell’impianto.'}]},

/* 46 */ {m:6,t:'L’impianto elettrico di una casa: com’è fatto',cs:'c10',cards:[
 {h:'Dal contatore alle prese',b:`<ol><li>Il <b>contatore</b> del distributore.</li><li>Il <b>quadro</b> di casa: un interruttore generale e i <b>differenziali</b> (i “salvavita”), che staccano la corrente se c’è una dispersione.</li><li>Le <b>linee</b> separate: luci, prese, cucina, condizionatori. Se salta una, le altre restano accese.</li><li>Dentro i muri: i <b>corrugati</b> (i tubi flessibili) con i cavi, fino alle <b>scatole</b>.</li><li>I <b>frutti</b> (prese, interruttori) e le <b>placche</b>.</li></ul>
E l’<b>impianto di terra</b>, che porta via le dispersioni: senza, il differenziale non può proteggere bene.`},
 {h:'Quanti punti in ogni stanza',b:`La norma CEI 64-8 stabilisce una <b>dotazione minima</b> di prese e punti luce per ogni stanza, su tre livelli (1, 2, 3): più alto il livello, più punti e più comodità.
Al sopralluogo conta i punti che il cliente vuole, stanza per stanza: è da lì che nasce il prezzo.`},
 {h:'Cosa compra l’impresa',b:`Dalle fatture di papà: scatola da incasso 503 a 0,47 €, tubo corrugato Ø25 a 0,57 € al metro, placca Vimar Plana 3 moduli a 1,80 € (2025–2026).
I materiali delle opere murarie costano poco: il prezzo di un punto è quasi tutto <b>manodopera</b>. Papà: predisposizione di un punto con tracce, scatola e corrugato 35 € (2026); punto completo 40–60 €.`},
 {h:'Prima di chiudere le tracce',b:`Fai le <b>foto</b> di tutte le tracce aperte, con un metro appoggiato: tra dieci anni sapere dove passano i tubi evita di bucarne uno con il trapano.
Le foto vanno al cliente insieme alla dichiarazione di conformità.`}],
quiz:[
 {q:'Cosa fa il differenziale (salvavita)?',o:['Misura i consumi','Stacca la corrente se c’è una dispersione','Accende le luci'],a:1,e:'Protegge le persone dalle scosse, insieme all’impianto di terra.'},
 {q:'Perché si fanno linee separate per luci, prese e cucina?',o:['Per spendere di più','Se ne salta una, le altre restano accese','Lo chiede il Comune'],a:1,e:'E la cucina, con forno e induzione, ha bisogno di una linea sua.'},
 {q:'Cosa fai prima di chiudere le tracce?',o:['Niente','Le foto con il metro appoggiato','Pitturi'],a:1,e:'Così si sa sempre dove passano i tubi.'}]},

/* 47 */ {m:6,t:'Riscaldamento, climatizzazione e acqua calda',cs:'c10',cards:[
 {h:'Le scelte di casa',b:`<ul><li><b>Caldaia a gas</b>: scalda l’acqua dei termosifoni e quella sanitaria. È un impianto gas (lettera e) e termico (lettera c): solo imprese abilitate.</li><li><b>Pompa di calore</b>: usa l’elettricità per scaldare o raffreddare. Può fare il riscaldamento, il raffrescamento e anche l’acqua calda.</li><li><b>Condizionatori split</b>: un’unità esterna e una o più interne, collegate da tubi in rame e cavi.</li><li><b>Scaldabagno elettrico</b> per l’acqua calda.</li></ul>`},
 {h:'Il lavoro dell’impresa edile',b:`Anche quando l’impianto lo monta un altro, l’impresa prepara: le <b>tracce</b> per i tubi del gas refrigerante e per lo <b>scarico della condensa</b> (l’acqua che il condizionatore produce va portata in uno scarico), la <b>linea elettrica</b> dedicata, i <b>fori</b> nel muro esterno, la mensola o il basamento dell’unità esterna.
In condominio l’unità esterna sulla facciata può richiedere il permesso dell’assemblea o del Comune: chiedi sempre.`},
 {h:'Chi può installare i climatizzatori',b:`Oltre all’abilitazione DM 37/08 (lettera c), chi lavora sui circuiti con i <b>gas refrigeranti</b> dei condizionatori e delle pompe di calore deve avere la <b>certificazione F-gas</b>. Per questo spesso si dà in subappalto.
Dalle fatture: installazione di <b>3 pompe di calore</b> fatta fare a un’altra ditta, 840 € in tutto (2025).`},
 {h:'Da chiedere a papà',b:`Quanti clienti chiedono di togliere la caldaia a gas per la pompa di calore? Chi fa questi lavori per noi? Quanto prendiamo noi sulle opere murarie e quanto l’impiantista?`}],
quiz:[
 {q:'Il condizionatore produce acqua. Dove va?',o:['Si evapora da sola','In uno scarico, con il tubo della condensa','Sul balcone del vicino'],a:1,e:'Lo scarico della condensa si prepara con le tracce, prima di chiudere.'},
 {q:'Per lavorare sui circuiti dei gas refrigeranti serve…',o:['Niente di speciale','La certificazione F-gas','Solo la partita IVA'],a:1,e:'Oltre all’abilitazione lettera c del DM 37/08.'},
 {q:'L’unità esterna del condizionatore va sulla facciata di un condominio. Cosa fai?',o:['La monti e basta','Chiedi se serve il permesso dell’assemblea o del Comune','La nascondi'],a:1,e:'La facciata è di tutti: meglio chiedere prima.'}]},

/* 48 */ {m:6,t:'Coordinare gli impiantisti in cantiere',cs:'c10',cards:[
 {h:'L’ordine giusto',b:`<ol><li>Demolizioni</li><li><b>Tracciatura</b>: si segnano sul muro i percorsi e le altezze, con il cliente e gli impiantisti.</li><li>Tracce</li><li>Impianti: idraulico, elettricista, climatizzazione</li><li><b>Prova di tenuta</b> dell’impianto idrico, in pressione, prima di chiudere</li><li>Foto delle tracce aperte</li><li>Chiusura delle tracce, massetti, intonaci</li><li>Pavimenti e rivestimenti</li><li>Frutti, placche, sanitari, rubinetti</li><li>Collaudo e dichiarazioni di conformità</li></ol>`},
 {h:'Dove si perdono i soldi',b:`<ul><li>L’elettricista arriva quando le tracce sono già chiuse: si riapre il muro.</li><li>La prova di tenuta non si fa: la perdita salta fuori sotto le piastrelle nuove.</li><li>Nessuno ha deciso chi fa le tracce del condizionatore: si litiga a lavoro finito.</li></ul>
Regola: scrivi prima, in una riga per impiantista, <b>cosa fa lui e cosa fa l’impresa</b>, e chi paga i materiali.`},
 {h:'Quanto pesano gli impianti nel prezzo',b:`Ristrutturazione di due bagni, cucina e lavatoio (papà, 2025): idrico 5.700 €, elettrico 1.400 €, tracce 800 €, su 17.000 € in tutto. Quasi la metà del lavoro gira intorno agli impianti.
Chi sa coordinare bene gli impiantisti finisce prima, rifà meno e guadagna di più.`},
 {h:'Cosa compra l’impresa per l’idraulica',b:`Dalle fatture: tubo multistrato Ø16 a circa 1 € al metro, raccordi a stringere da 1,60 a 4 € l’uno, cassetta del wc da incasso 272 €, curve e tubi in polipropilene per gli scarichi da meno di un euro a pochi euro (2024–2025).
Il tubo costa poco: il prezzo dell’idrico è nella manodopera e nei raccordi.`}],
quiz:[
 {q:'Quando si fa la prova di tenuta dell’impianto idrico?',o:['Dopo aver posato le piastrelle','Prima di chiudere le tracce','Mai'],a:1,e:'Una perdita trovata dopo costa il pavimento nuovo.'},
 {q:'Il modo migliore per evitare liti con gli impiantisti?',o:['Decidere a fine lavoro','Scrivere prima chi fa cosa e chi paga i materiali','Fare tutto da soli'],a:1,e:'Una riga per impiantista, prima di cominciare.'},
 {q:'Nel prezzo dell’impianto idrico pesa di più…',o:['Il tubo','La manodopera e i raccordi','Il trasporto'],a:1,e:'Il multistrato costa circa 1 € al metro.'}]}
],
M: [
 {id:1,t:'Come gira un’impresa',d:'Soldi che entrano e che escono, quanto costa un’ora, dal costo al prezzo.',ls:[36,3,4]},
 {id:2,t:'Il preventivo',d:'Com’è fatto, le parole, le misure, il sopralluogo, scriverlo come papà.',ls:[0,1,2,31,32]},
 {id:3,t:'I clienti',d:'Trovarli, parlarci, i contratti, incassare.',ls:[37,38,33,39,35]},
 {id:4,t:'Il lavoro più richiesto: il bagno',d:'Le fasi, gli impianti, i prezzi, e un preventivo vero.',ls:[5,6,7,8,9]},
 {id:5,t:'Gli impianti',d:'Chi può farli, elettrico, acqua e scarichi, caldo e freddo, coordinare gli impiantisti.',ls:[45,46,24,25,26,47,48]},
 {id:6,t:'Comprare e far fare',d:'Fornitori, prezzi che salgono, subappalti, noleggi e pratiche.',ls:[40,41]},
 {id:7,t:'Il lavoro dei condomini: facciate e balconi',d:'Il ciclo di ripristino di papà, il ponteggio, leggere una facciata.',ls:[10,11,12,13,14]},
 {id:8,t:'Mezzi, persone, crescere',d:'Furgone e montacarichi, comprare o noleggiare, il primo operaio, le gare, la sicurezza.',ls:[42,43,44,34]},
 {id:9,t:'Il mestiere: terrazze, guaine e tetti',d:'Quando piove in casa: impermeabilizzare bene.',ls:[15,16,17,18]},
 {id:10,t:'Il mestiere: interni',d:'Tramezzi, intonaci, cartongesso, pavimenti e pittura.',ls:[19,20,21,22,23]},
 {id:11,t:'Il mestiere: strutture',d:'Crepe, solai e muri: quando fermarsi e chiamare l’ingegnere.',ls:[27,28,29,30]}
]};
