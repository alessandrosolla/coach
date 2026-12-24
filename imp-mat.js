/* Prontuario "problema → materiale" e disegni a strati.
   Fonti: preventivi di papà (tag p), capitolati e computi dell'archivio (tag a), prodotti in commercio (tag m).
   I consumi vengono solo dalle schede tecniche dei produttori e sono indicativi: controlla sempre la scheda
   del prodotto che compri, perché cambiano da una versione all'altra. Dove non c'è un numero verificato, non c'è un numero. */
window.IMPM = {

/* ======================= PRONTUARIO ======================= */
R: [
{id:'ferri',m:3,c:'Cemento armato',t:'Ferri a vista, calcestruzzo che si stacca',dis:'cls',pr:['balc','m_r4'],
 see:'Balconi, frontalini, cornicioni, pilastri o travi con pezzi caduti, ferri marroni e gonfi, strisce di ruggine.',
 why:'L’acqua e l’aria entrano nel calcestruzzo e arrugginiscono i ferri. La ruggine occupa più spazio del ferro e fa saltare il copriferro.',
 mat:[
  {n:'Passivante per ferri (malta cementizia anticorrosiva)',r:'Ferma la ruggine sul ferro pulito.',es:[['Mapefer (Mapei)','p'],['“Additivo della SIKA” sui ferri','p']],cons:'Mapefer: seconda mano dopo 90–120 minuti dalla prima, meglio entro 24 ore; la malta si mette dopo almeno 6 ore.',src:'Scheda Mapei Mapefer'},
  {n:'Malta tixotropica R4 (strutturale, non cola)',r:'Ricostruisce il calcestruzzo, anche in verticale e a soffitto.',es:[['SikaTop 121 o Emaco S88 (MAC)','p'],['Geolite (Kerakoll)','p'],['Mapegrout Tissotropico (Mapei)','a']],cons:'Mapegrout Tissotropico: circa 19 kg per m² e per ogni cm di spessore; da 1 cm a circa 3 cm per strato.',src:'Scheda Mapei Mapegrout Tissotropico'},
  {n:'Fissativo + pittura al quarzo',r:'Chiude e protegge la superficie finita.',es:[['Quarzo CAPAROL, RIMAR o BOERO (Colosard)','p']],cons:'Papà scrive: due o più mani, “a distanza non inferiore alle 24 ore”.',src:'Preventivi di papà'}],
 fasi:['Battitura e demolizione fino al calcestruzzo sano','Spazzolatura dei ferri fino al metallo lucido','Passivante in due mani','Malta R4 a strati','Rasatura e sgocciolatoio','Fissativo e quarzo in due mani'],
 tempi:'Passivante: 2 mani a 1,5–2 ore. Malta dopo almeno 6 ore. Quarzo: almeno 24 ore tra le mani.',
 err:'Rifare il bordo con malta normale o stucco senza pulire i ferri: dopo un inverno la ruggine rispacca tutto.',
 q:{q:'Frontalino con i ferri a vista: dopo aver spazzolato i ferri, cosa compri per ricostruire il bordo?',ok:['Malta tixotropica R4 (SikaTop, Emaco, Mapegrout)','È strutturale e non cola: si attacca anche in verticale e protegge i ferri.'],
  no:[['Stucco in pasta','È per piccoli buchi all’interno: fuori, sotto la pioggia, si stacca.'],['Malta bastarda di calce e cemento','Non è una malta da ripristino strutturale: ritira, si crepa e non protegge i ferri.'],['Gesso o scagliola','Con l’acqua si scioglie: all’esterno non va mai.']]}},

{id:'guaina',m:4,c:'Impermeabilizzazioni',t:'Piove in casa dal tetto piano',dis:'terrazza',pr:['guaina','guainad','m_gua','m_pri'],
 see:'Macchie sul soffitto dell’ultimo piano dopo la pioggia. Sopra c’è un lastrico solare con la guaina vecchia, grigia, crepata o gonfia.',
 why:'La guaina invecchia al sole, si crepa e si stacca ai bordi; i bocchettoni (messicani) si intasano o si staccano.',
 mat:[
  {n:'Primer bituminoso',r:'Pulisce e fa aggrappare la guaina al fondo.',es:[['“Primer con funzione fissativa” di papà','p'],['Indever SP (Sika/Index)','m']],cons:'Indever SP: 150–300 g per m² su cemento; asciutto al tatto in 5–15 minuti.',src:'Scheda Sika Indever SP (2025)'},
  {n:'Guaina bitume-polimero 4 mm armata in poliestere',r:'Lo strato che tiene l’acqua. Saldata a fiamma, coi sormonti.',es:[['IMPER, INDEX o IVEA','p']],cons:'',src:''},
  {n:'Bocchettoni (messicani) nuovi',r:'Portano l’acqua nel pluviale senza passare sotto la guaina.',es:[['“Nuovo messicano” nei preventivi di papà','p']],cons:'',src:''}],
 fasi:['Pulizia e controllo degli scarichi','Demolizione della guaina vecchia se è staccata','Primer su tutta la superficie','Guaina 4 mm saldata a fiamma con i sormonti','Risvolti sui muretti e scossaline','Messicani nuovi e prova con l’acqua'],
 tempi:'Il primer deve essere asciutto prima di saldare. Mai saldare su fondo bagnato.',
 err:'Dimenticare i risvolti sui muretti o lasciare i messicani vecchi: l’acqua entra proprio lì.',
 q:{q:'Lastrico con la guaina vecchia staccata: qual è lo strato che ferma davvero l’acqua?',ok:['Guaina 4 mm armata in poliestere, saldata a fiamma su primer','È il sistema che papà usa da sempre (IMPER, INDEX): resiste al sole e ai movimenti.'],
  no:[['Silicone sulle crepe','Tappa una crepa per qualche mese; l’acqua entra dalla crepa accanto.'],['Pittura al quarzo','È una pittura per facciate: non tiene l’acqua ferma.'],['Cemento liquido sopra la guaina vecchia','Il cemento è rigido: si crepa subito e non si attacca al bitume.']]}},

{id:'balcone',m:4,c:'Impermeabilizzazioni',t:'Balcone che gocciola sotto',dis:'balcone',pr:['balcp','balc'],
 see:'Sotto il balcone ci sono macchie, gocce e calcare bianco; il pavimento sopra ha piastrelle o fughe rotte.',
 why:'Non c’è impermeabilizzazione sotto il pavimento, o è rotta ai bordi; l’acqua attraversa massetto e soletta.',
 mat:[
  {n:'Malta cementizia bicomponente elastica (guaina liquida)',r:'Impermeabilizza sotto il pavimento nuovo, sottile.',es:[['Mapelastic (Mapei)','p'],['Nanoflex (Kerakoll)','a']],cons:'Mapelastic: 1,7 kg per m² per mm, almeno 2 mm (circa 3,4 kg/m²). Nanoflex: 1,15 kg per m² per mm, almeno 2 mm, non più di 1,5 mm per mano.',src:'Schede Mapei Mapelastic e Kerakoll Aquastop Nanoflex'},
  {n:'Rete in fibra di vetro e bandella perimetrale',r:'Rinforzano la guaina liquida e chiudono l’angolo muro-pavimento.',es:[['Rete e banda del sistema Acquastop Kerakoll','a'],['“Rete di adesione” di papà','p']],cons:'',src:''},
  {n:'Colla per esterni C2 (meglio deformabile S1)',r:'Incolla le piastrelle sopra l’impermeabilizzazione.',es:[['“Colla per esterni” di papà','p'],['Keraflex (Mapei, C2TE)','a']],cons:'Keraflex: circa 2,5–3 kg/m² per formati normali, circa 5 kg/m² per esterni e grandi formati.',src:'Scheda Mapei Keraflex'}],
 fasi:['Demolizione di pavimento e massetto','Battitura e ripristino della soletta','Massetto con le pendenze','Guaina (liquida con rete, oppure 4 mm) con i risvolti','Nuovo messicano','Pavimento con colla per esterni, battiscopa e fughe','Fissativo e quarzo su frontalino e sottobalcone'],
 tempi:'Guaina liquida: la seconda mano solo quando la prima è indurita; si posa dopo che la guaina è asciutta (vedi scheda).',
 err:'Impermeabilizzare senza risvolto sul muro e senza bandella negli angoli: l’acqua passa dall’angolo.',
 q:{q:'Balcone da rifare: sotto il pavimento nuovo cosa metti perché non goccioli più?',ok:['Guaina liquida cementizia elastica con rete (Mapelastic, Nanoflex) oppure guaina 4 mm','Sono i due sistemi dei preventivi di papà e dei capitolati: impermeabili ed elastici.'],
  no:[['Silicone sulle fughe','Le fughe si muovono e il silicone si stacca: l’acqua passa lo stesso.'],['Idrorepellente trasparente sulle piastrelle','Serve per mattoni e pietra a vista, non chiude le fughe né le crepe.'],['Solo un massetto più spesso','Il massetto assorbe l’acqua: non è impermeabile.']]}},

{id:'doccia',m:2,c:'Bagni',t:'Doccia che perde verso il piano di sotto',dis:'doccia',pr:['doccia','bagno','m_colla'],
 see:'Macchia sul soffitto del vicino sotto la doccia, fughe nere, silicone staccato, piastrelle che suonano vuote.',
 why:'Sotto le piastrelle della doccia non c’è impermeabilizzazione, o manca negli angoli e attorno al piatto.',
 mat:[
  {n:'Impermeabilizzante liquido cementizio elastico',r:'Va steso a pavimento e a parete nella zona doccia, prima della colla.',es:[['“Guaina nella doccia” di papà (110 € nel bagno 2026)','p'],['Mapelastic (Mapei)','a'],['Nanoflex (Kerakoll)','a']],cons:'Mapelastic: 1,7 kg per m² per mm, almeno 2 mm. Nanoflex: 1,15 kg per m² per mm, almeno 2 mm.',src:'Schede Mapei e Kerakoll'},
  {n:'Bandelle e angolari',r:'Chiudono gli angoli muro-muro e muro-pavimento, dove la guaina si crepa.',es:[['Bandelle e angolari in commercio','m']],cons:'',src:''},
  {n:'Colla C2TE',r:'Incolla il rivestimento sulla guaina.',es:[['Keraflex (Mapei)','a']],cons:'Keraflex: circa 2 kg/m² per formati piccoli, 2,5–3 kg/m² per formati normali.',src:'Scheda Mapei Keraflex'}],
 fasi:['Demolizione del rivestimento e del piatto','Intonaco o rasatura sani e asciutti','Bandelle negli angoli e attorno allo scarico','Guaina liquida in due mani','Colla C2TE e rivestimento','Fughe e silicone solo dove serve'],
 tempi:'Ogni mano di guaina deve indurire prima della successiva: i tempi sono sulla scheda del prodotto.',
 err:'Fidarsi del silicone: il silicone è una finitura, non un’impermeabilizzazione.',
 q:{q:'Rifai la doccia a filo pavimento: cosa va sotto le piastrelle?',ok:['Guaina liquida cementizia in due mani con bandelle negli angoli','È quella che papà mette nella doccia: senza, l’acqua passa dalle fughe.'],
  no:[['Una mano di primer acrilico','Fa aggrappare la colla, ma non è impermeabile.'],['Solo una colla migliore','La colla incolla: non ferma l’acqua.'],['Silicone su tutte le fughe','Si stacca in pochi mesi e non protegge gli angoli.']]}},

{id:'risalita',m:7,c:'Umidità',t:'Muro del piano terra che si sbriciola',dis:'risalita',pr:['m_prem'],
 see:'Intonaco gonfio fino a 50–100 cm da terra, polverina bianca (sali), pittura a bolle; peggiora d’inverno.',
 why:'L’acqua del terreno sale nel muro come in una spugna e porta i sali che fanno esplodere l’intonaco.',
 mat:[
  {n:'Barriera contro la risalita',r:'Ferma l’acqua che sale: taglio del muro o iniezioni chimiche.',es:[['“Taglio del muro” nel lavoro di papà del 2026','p']],cons:'',src:''},
  {n:'Intonaco deumidificante macroporoso',r:'Lascia uscire l’umidità e tiene i sali dentro i suoi pori.',es:[['Intonaco macroporoso Weber (primi 60 cm)','a'],['Mape-Antique (Mapei) a base di calce','a']],cons:'Mape-Antique Rinzaffo: circa 7,5 kg/m² per 5 mm. Mape-Antique MC: almeno 2 cm, circa 15 kg/m² per cm.',src:'Schede Mapei Mape-Antique'},
  {n:'Pittura traspirante (per esempio a calce)',r:'Fa respirare il muro.',es:[['Pitture a calce Weber','a']],cons:'',src:''}],
 fasi:['Togliere l’intonaco fino a circa 50 cm sopra la macchia','Barriera: taglio o iniezioni','Pulizia dei sali e rinzaffo','Intonaco deumidificante','Pittura traspirante'],
 tempi:'L’intonaco deumidificante va lasciato asciugare bene prima della pittura (vedi scheda).',
 err:'Rifare con intonaco cementizio e quarzo o plastica sopra: il muro non respira e la macchia sale più in alto.',
 q:{q:'Risalita al piano terra: quale intonaco compri?',ok:['Intonaco deumidificante macroporoso (Weber, Mape-Antique)','Fa uscire l’umidità e trattiene i sali senza gonfiarsi.'],
  no:[['Intonaco cementizio normale','È compatto: l’acqua resta nel muro e lo spinge fuori.'],['Pittura al quarzo sopra il vecchio intonaco','Sigilla il muro: la macchia sale più in alto.'],['Cartongesso davanti al muro','Nasconde il problema e dietro cresce la muffa.']]}},

{id:'muffa',m:7,c:'Umidità',t:'Muffa negli angoli delle stanze',dis:'',pr:['pitt','pittapp','m_pitt'],
 see:'Puntini neri negli angoli in alto, dietro gli armadi, sulle pareti esterne a nord. D’estate spariscono.',
 why:'Condensa: l’aria calda e umida di casa tocca il muro freddo e lascia l’acqua. Non viene da fuori.',
 mat:[
  {n:'Lavaggio antimuffa (risanante)',r:'Uccide la muffa prima di pitturare.',es:[['Risanante antimuffa in commercio','m']],cons:'',src:''},
  {n:'Fissativo antimuffa',r:'Prepara il muro e frena il ritorno della muffa.',es:[['“Aggrappante con funzione fissativo e antimuffa” di papà','p']],cons:'',src:''},
  {n:'Pittura antimuffa',r:'Pittura lavabile con additivi contro le muffe.',es:[['“Pittura antimuffa” di papà (vani tecnici del terrazzo)','p']],cons:'',src:''}],
 fasi:['Spiegare la causa al cliente: arieggiare, niente panni in casa, riscaldamento','Lavaggio antimuffa','Fissativo antimuffa','Pittura antimuffa in due mani','Se torna: isolamento interno o cappotto'],
 tempi:'Il risanante deve agire e il muro deve essere asciutto prima del fissativo.',
 err:'Dare la guaina o l’intonaco deumidificante: l’acqua non viene dal muro, viene dall’aria di casa.',
 q:{q:'Muffa da condensa in camera: cosa compri?',ok:['Risanante antimuffa, fissativo antimuffa e pittura antimuffa','Tolgono la muffa e ne frenano il ritorno; la causa si risolve arieggiando o isolando.'],
  no:[['Guaina impermeabile sul muro','L’acqua non viene da fuori: la guaina non serve.'],['Pittura lavabile normale, una mano','La muffa ricresce in poche settimane.'],['Intonaco deumidificante','Serve per la risalita dal terreno, non per la condensa.']]}},

{id:'facciata',m:3,c:'Facciate',t:'Facciata scrostata e pittura sbiadita',dis:'facciata',pr:['facc','pont','fiss','quarzo','m_qua'],
 see:'Pittura sbiadita e sfarinata, zone che alla battitura suonano vuote, piccole crepe nell’intonaco.',
 why:'Sole e pioggia consumano la pittura; l’acqua entra nelle crepe e stacca l’intonaco.',
 mat:[
  {n:'Malta cementizia per i rappezzi',r:'Riempie dove l’intonaco è caduto o è stato demolito.',es:[['SikaTop 121 o Emaco S88 “o prodotti similari”','p']],cons:'',src:''},
  {n:'Fissativo / aggrappante',r:'Uniforma l’assorbimento e fa aggrappare la pittura.',es:[['Fissativo di papà (5 €/m²)','p'],['Decorsil Primer (Oikos)','p']],cons:'',src:''},
  {n:'Pittura al quarzo per esterni',r:'La finitura che resiste alla pioggia.',es:[['CAPAROL, RIMAR, BOERO, COLOSARD','p']],cons:'Papà scrive: “due o più mani successive, date a distanza non inferiore alle 24 ore”. La resa al m² è sulla scheda del colore che scegli.',src:'Preventivi di papà'}],
 fasi:['Ponteggio con reti e suolo pubblico','Battitura e demolizione delle parti che suonano vuote','Ferri: spazzolatura e passivante dove ci sono','Rappezzi con malta cementizia','Fissativo','Quarzo in due mani a 24 ore'],
 tempi:'Almeno 24 ore tra le due mani di quarzo; niente pittura con la pioggia in arrivo.',
 err:'Pitturare sopra l’intonaco che suona vuoto: cade un anno dopo, con la pittura nuova attaccata.',
 q:{q:'Facciata in intonaco da ripitturare: che pittura compri?',ok:['Fissativo + pittura al quarzo per esterni (Caparol, Boero, Rimar)','È il ciclo di tutte le facciate di papà, in due mani a 24 ore.'],
  no:[['Pittura lavabile per interni','Fuori si sfarina in un inverno.'],['Smalto a olio','Non traspira: fa bolle e si stacca.'],['Guaina liquida grigia','È un’impermeabilizzazione, non una finitura di facciata.']]}},

{id:'mattoni',m:3,c:'Facciate',t:'Mattoni o pietra a vista che assorbono acqua',dis:'',pr:[],
 see:'Facciata in mattoni o pietra faccia a vista che diventa scura quando piove, con muschio e macchie bianche.',
 why:'Il mattone è poroso e beve l’acqua; con l’acqua entrano lo sporco e i sali.',
 mat:[
  {n:'Idrorepellente trasparente a silani e silossani',r:'Respinge l’acqua senza cambiare l’aspetto e senza chiudere i pori.',es:[['Antipluviol W (Mapei)','a']],cons:'Antipluviol W: da 0,2 a 1 kg/m², secondo quanto assorbe il muro; più mani “bagnato su bagnato”; non con umidità sopra l’85% né con pioggia in arrivo.',src:'Scheda Mapei Antipluviol W'},
  {n:'Malta idrofugata per i giunti',r:'Ripara i giunti rovinati tra mattone e mattone.',es:[['“Malta idrofugata nella massa” dei capitolati','a']],cons:'',src:''}],
 fasi:['Pulizia della facciata','Ripristino dei giunti rovinati','Asciugatura completa','Idrorepellente in più mani'],
 tempi:'Il muro deve essere asciutto; asciugatura in superficie in 1–2 ore (Antipluviol W).',
 err:'Coprire il mattone a vista con quarzo o guaina: cambia l’aspetto e chiude il muro.',
 q:{q:'Mattoni a vista che si bagnano: cosa compri per non cambiarne l’aspetto?',ok:['Idrorepellente trasparente a silani e silossani (Antipluviol W)','È invisibile e lascia respirare il mattone.'],
  no:[['Pittura al quarzo','Copre i mattoni: non sono più a vista.'],['Vernice trasparente lucida','Fa una pellicola che ingiallisce e si stacca.'],['Guaina liquida','È per terrazze e docce, non per facciate a vista.']]}},

{id:'solaio',m:7,c:'Strutture',t:'Pezzi di soffitto caduti (sfondellamento)',dis:'cls',pr:['solai','puntel'],
 see:'Pezzi di intonaco e di laterizio caduti dal soffitto, travetti con ferri arrugginiti visibili.',
 why:'Nei solai vecchi in laterocemento le pignatte si rompono e i travetti arrugginiscono: il fondo delle pignatte cade.',
 mat:[
  {n:'Puntelli in acciaio',r:'Mettono in sicurezza il solaio prima di tutto.',es:[['Puntellamento di papà (3.600 € un appartamento, 2026)','p']],cons:'',src:''},
  {n:'Passivante e malta tixotropica',r:'Curano i ferri e ricostruiscono i travetti.',es:[['Mapefer','p'],['Geolite tixotropica (Kerakoll)','p']],cons:'',src:''},
  {n:'Ricostruzione delle pignatte e rete',r:'Riempiono i vuoti e tengono su l’intonaco nuovo.',es:[['Pannelli in polistirene espanso','a'],['Rete in fibra di vetro','a']],cons:'',src:''}],
 fasi:['Messa in sicurezza e puntelli','Chiamare l’ingegnere','Demolizione delle parti che cadono','Ferri dei travetti: spazzolatura e passivante','Ricostruzione con malta tixotropica','Pignatte, rete, intonaco e pittura'],
 tempi:'Prima la sicurezza, poi il tecnico, poi i lavori.',
 err:'Tappare con gesso e ripitturare: il soffitto continua a cadere, magari sulla testa di qualcuno.',
 q:{q:'Soffitto sfondellato: cosa fai prima di comprare i materiali?',ok:['Puntelli in acciaio e ingegnere','È una struttura: prima la sicurezza, poi il progetto, poi Mapefer e malta.'],
  no:[['Compri gesso e ripitturi','Nasconde il pericolo e non lo toglie.'],['Compri cartongesso e controsoffitti','Il solaio continua a rovinarsi sopra.'],['Compri pittura antimuffa','Non c’entra con i travetti arrugginiti.']]}},

{id:'piastrelle',m:5,c:'Pavimenti',t:'Piastrelle che si alzano “a tenda”',dis:'bagno',pr:['posap','m_colla','m_gres'],
 see:'Piastrelle sollevate al centro della stanza, altre che suonano vuote quando ci cammini.',
 why:'Mancano i giunti di dilatazione e il distacco dai muri; la colla era poca o sbagliata; il massetto si muove.',
 mat:[
  {n:'Colla C2TE (meglio S1 per pavimenti grandi o al sole)',r:'Colla migliorata: tiene il gres e assorbe piccoli movimenti.',es:[['Keraflex (Mapei)','a'],['Keraflex S1 (Mapei)','m']],cons:'Keraflex: circa 2,5–3 kg/m² per formati normali, circa 5 kg/m² per grandi formati ed esterni.',src:'Scheda Mapei Keraflex'},
  {n:'Giunti di dilatazione e fuga perimetrale',r:'Lasciano spazio al pavimento per muoversi con il caldo.',es:[['Profili per giunti','m']],cons:'',src:''}],
 fasi:['Togliere le piastrelle sollevate e controllare il massetto','Ripristinare il massetto se si sbriciola','Lasciare la fuga lungo i muri e i giunti nelle stanze grandi','Colla C2 a doppia spalmatura per le lastre grandi','Fughe e battiscopa che copre il distacco'],
 tempi:'Il massetto deve essere stagionato e asciutto prima della posa (vedi scheda del massetto).',
 err:'Posare “a giunto unito” e attaccato ai muri: con il caldo il pavimento non ha dove andare e si alza.',
 q:{q:'Ripavimenti un salone grande in gres: cosa compri e cosa non dimentichi?',ok:['Colla C2TE (o S1) e i giunti di dilatazione, con la fuga lungo i muri','La colla tiene, i giunti lasciano muovere il pavimento.'],
  no:[['Cemento puro a boiacca, piastrelle attaccate al muro','È il modo per vederle alzarsi la prossima estate.'],['Colla in pasta per rivestimenti interni','Non è fatta per i pavimenti in gres.'],['Silicone al posto della colla','Non è un adesivo per piastrelle.']]}},

{id:'tubo',m:6,c:'Impianti',t:'Tubo dell’acqua che perde nel muro',dis:'',pr:['idrico','tubo','ricerca','m_mult'],
 see:'Macchia che si allarga anche quando non piove; il contatore gira con tutti i rubinetti chiusi.',
 why:'Tubi vecchi in ferro zincato bucati dalla ruggine, o raccordi che non tengono più.',
 mat:[
  {n:'Tubo multistrato con raccordi a pressare',r:'Non arrugginisce, si piega a mano, dura molto.',es:[['“Tubi e raccordi in multistrato” di papà','p']],cons:'',src:''},
  {n:'Collettore (la “centralina” di papà)',r:'Un tubo per ogni punto d’acqua: se uno perde, chiudi solo quello.',es:[['Collettore nei bagni di papà','p']],cons:'',src:''},
  {n:'Tubo in polietilene PE PN16 (all’esterno, interrato)',r:'Per gli allacci e i tratti sotto terra.',es:[['“Polietilene da 25 PN16” di papà','p']],cons:'',src:''}],
 fasi:['Contatore con rubinetti chiusi: perdita in pressione?','Apertura mirata della muratura','Sostituzione del tratto con multistrato','Prova di tenuta prima di chiudere','Chiusura della traccia e ripristino'],
 tempi:'Mai chiudere la traccia prima della prova di tenuta.',
 err:'Riparare con un altro pezzo di ferro zincato: tra poco perde il pezzo accanto.',
 q:{q:'Rifai il tratto di tubo che perdeva nel muro: cosa compri?',ok:['Tubo multistrato e raccordi a pressare','È quello che papà mette in tutti i bagni: non arrugginisce.'],
  no:[['Tubo in ferro zincato','Arrugginisce: è proprio quello che si è bucato.'],['Tubo in PVC per scarichi','Non regge la pressione dell’acqua.'],['Nastro e silicone sul tubo bucato','Tiene per qualche giorno, poi il muro si bagna di nuovo.']]}},

{id:'crepa',m:7,c:'Strutture',t:'Crepa che si allarga',dis:'',pr:['scuci'],
 see:'Crepa obliqua a 45° da un angolo di porta o finestra, più larga col tempo; porte che strisciano.',
 why:'Spesso un cedimento della fondazione o un movimento della struttura: va capito prima di riparare.',
 mat:[
  {n:'Fessurimetri',r:'Misurano se la crepa si muove nel tempo.',es:[['Fessurimetro in commercio','m']],cons:'',src:''},
  {n:'Mattoni pieni e malta per lo scuci-cuci',r:'Ricuciono il muro sostituendo i mattoni rotti.',es:[['Scuci-cuci di papà (45 €/m², 2020)','p']],cons:'',src:''},
  {n:'Malta a base di calce fibrorinforzata con rete in fibra di vetro',r:'Rinforzo dei muri, solo se lo prevede il progetto.',es:[['Planitop HDM con rete Mapegrid (Mapei)','a']],cons:'',src:''}],
 fasi:['Foto e misura della crepa','Fessurimetri','Ingegnere: causa e progetto','Consolidamento progettato','Scuci-cuci, intonaco e pittura'],
 tempi:'I fessurimetri si leggono per settimane: la fretta qui costa cara.',
 err:'Stuccare e pitturare subito: la crepa riappare e il cliente pensa che il lavoro l’hai sbagliato tu.',
 q:{q:'Crepa a 45° che in sei mesi si è allargata: cosa compri per primo?',ok:['Un fessurimetro, e chiami l’ingegnere','Prima si capisce se si muove e perché; i materiali li decide il progetto.'],
  no:[['Stucco e pittura','La crepa torna, più larga.'],['Silicone','Non ferma un muro che si muove.'],['Malta R4','È per il cemento armato, e senza progetto non risolve la causa.']]}},

{id:'tetto',m:4,c:'Tetti',t:'Tetto in coppi con infiltrazioni',dis:'tetto',pr:['coppi','tegole'],
 see:'Coppi rotti o spostati, macchie sui travetti, gocce quando piove di vento.',
 why:'I coppi si rompono o scivolano; sotto non c’è uno strato che fermi l’acqua.',
 mat:[
  {n:'Guaina ardesiata',r:'Sotto i coppi: se un coppo si rompe, l’acqua non entra.',es:[['“Guaina ardesiata” nel tetto di papà del 2025','p']],cons:'',src:''},
  {n:'Coppi fissati a calce',r:'Il manto finale, come da tradizione.',es:[['“Coppi a calce” di papà','p']],cons:'',src:''},
  {n:'Barriera al vapore e isolante (se si isola)',r:'Isolano il tetto senza far condensare l’umidità.',es:[['Barriera al vapore nei computi dell’archivio','a']],cons:'',src:''}],
 fasi:['Ponteggio e parapetti','Smontaggio dei coppi e controllo dei travetti','Eventuale isolante con barriera al vapore','Guaina ardesiata','Coppi a calce, colmi e gronde'],
 tempi:'Lavoro da fare con il bel tempo: il tetto aperto non deve prendere pioggia.',
 err:'Sostituire solo i coppi rotti senza guardare sotto: la causa resta.',
 q:{q:'Rifai un tetto in coppi: cosa va sotto i coppi?',ok:['Guaina ardesiata','È la seconda difesa: papà la mette sempre nei tetti rifatti.'],
  no:[['Niente, bastano i coppi','Basta un coppo rotto e l’acqua entra.'],['Cartongesso','Si bagna e si rovina.'],['Pittura al quarzo','Non è fatta per stare sotto i coppi.']]}},

{id:'cornicione',m:3,c:'Facciate',t:'Cornicione che prende acqua sopra',dis:'',pr:['torrino'],
 see:'La parte alta del cornicione è crepata e sporca; sotto ci sono macchie e ferri arrugginiti.',
 why:'La parte superiore del cornicione è piatta e senza protezione: l’acqua si ferma e entra.',
 mat:[
  {n:'Impermeabilizzazione sopra il cornicione',r:'Guaina liquida elastica o guaina 4 mm, con i bordi chiusi.',es:[['Mapelastic con rete in fibra (papà)','p'],['Guaina 4 mm con bordi in Nanoflex (capitolato)','a']],cons:'Mapelastic: 1,7 kg per m² per mm, almeno 2 mm.',src:'Scheda Mapei Mapelastic'},
  {n:'Passivante e malta R4 sotto',r:'Per i ferri e le parti cadute.',es:[['Mapefer, SikaTop 121, Emaco S88','p']],cons:'',src:''}],
 fasi:['Ponteggio','Battitura e demolizione','Ferri: passivante','Malta R4','Impermeabilizzazione della parte superiore','Fissativo e quarzo sulle parti verticali'],
 tempi:'Come per i ferri: passivante, poi la malta dopo almeno 6 ore.',
 err:'Pitturare il cornicione senza impermeabilizzare sopra: l’acqua continua a entrare da lì.',
 q:{q:'Sopra il cornicione l’acqua ristagna: cosa compri per proteggerlo?',ok:['Guaina liquida elastica con rete (Mapelastic) o guaina 4 mm','È quello che papà mette sui cornicioni.'],
  no:[['Pittura al quarzo','Protegge dalla pioggia che scorre, non dall’acqua ferma.'],['Malta normale','Si crepa e beve acqua.'],['Silicone','Si stacca col sole.']]}}
],

/* ======================= DISEGNI A STRATI ======================= */
/* Schemi FUORI SCALA, senza misure: servono a capire l'ordine degli strati, non le dimensioni.
   Gli strati sono dal basso (o dall'interno) verso l'alto (o l'esterno). pat: tratteggio */
S: {
 balcone:{t:'Il balcone, strato per strato',layers:[
  {n:'Soletta in cemento armato',c:'#c9c4bb',pat:'cls',txt:'La struttura. Se i ferri sono arrugginiti, prima si ripara con passivante e malta R4.'},
  {n:'Massetto con le pendenze',c:'#e2d4b7',pat:'dots',txt:'Sabbia e cemento: dà la pendenza verso il messicano. Non è impermeabile.'},
  {n:'Impermeabilizzazione con rete',c:'#4a6fa5',txt:'Guaina liquida elastica (Mapelastic, Nanoflex) con rete, o guaina 4 mm. Sale sul muro con il risvolto.'},
  {n:'Colla per esterni',c:'#b8b3aa',txt:'C2, meglio deformabile (S1): incolla le piastrelle sulla guaina.'},
  {n:'Pavimento e fughe',c:'#e39b2d',pat:'tiles',txt:'Gres per esterni antiscivolo, fughe, battiscopa; sotto il bordo, lo sgocciolatoio.'}]},
 doccia:{t:'La parete della doccia',layers:[
  {n:'Muro in forati',c:'#d47a5a',pat:'brick',txt:'Il tramezzo. Le tracce degli impianti vanno chiuse bene.'},
  {n:'Intonaco o rasatura',c:'#e2d4b7',txt:'Fondo sano, piano e asciutto.'},
  {n:'Bandelle negli angoli',c:'#2d2b3a',txt:'Chiudono gli angoli e attorno allo scarico, dove la guaina si crepa.'},
  {n:'Guaina liquida in due mani',c:'#4a6fa5',txt:'Impermeabilizzazione della zona doccia: pavimento e pareti.'},
  {n:'Colla C2TE',c:'#b8b3aa',txt:'Incolla il rivestimento sulla guaina.'},
  {n:'Rivestimento (placcaggio)',c:'#9fcdb4',pat:'tiles',txt:'Le piastrelle, con le fughe. Il silicone solo come finitura.'}]},
 bagno:{t:'Il pavimento del bagno',layers:[
  {n:'Solaio',c:'#c9c4bb',pat:'cls',txt:'La struttura del piano.'},
  {n:'Tubi e scarichi',c:'#6aa88a',txt:'Multistrato con collettore e scarichi in PVC pesante, con la pendenza.'},
  {n:'Massetto sabbia-cemento',c:'#e2d4b7',pat:'dots',txt:'Copre i tubi e fa il piano. Deve essere stagionato prima della posa.'},
  {n:'Impermeabilizzazione (zona doccia)',c:'#4a6fa5',txt:'Guaina liquida con bandelle, almeno nella zona doccia.'},
  {n:'Colla C2TE',c:'#b8b3aa',txt:'Spalmata con la spatola dentata giusta per il formato.'},
  {n:'Pavimento',c:'#e39b2d',pat:'tiles',txt:'Gres con fughe; lungo i muri resta un piccolo distacco coperto dal battiscopa.'}]},
 terrazza:{t:'Il lastrico solare con la guaina',layers:[
  {n:'Solaio',c:'#c9c4bb',pat:'cls',txt:'La struttura del tetto piano.'},
  {n:'Massetto delle pendenze',c:'#e2d4b7',pat:'dots',txt:'Porta l’acqua verso i messicani: mai acqua ferma.'},
  {n:'Primer bituminoso',c:'#5b4a3a',txt:'Pulisce il fondo e fa aggrappare la guaina.'},
  {n:'Guaina 4 mm armata in poliestere',c:'#2d2b3a',txt:'Saldata a fiamma, con sormonti e risvolti sui muretti. IMPER, INDEX, IVEA.'},
  {n:'Protezione o pavimento',c:'#8d8a83',pat:'dots',txt:'Guaina ardesiata o vernice protettiva; oppure massetto e pavimento sopra.'}]},
 cls:{t:'Riparare il cemento armato',layers:[
  {n:'Ferro di armatura spazzolato',c:'#9a5b2e',pat:'rust',txt:'Spazzolato fino al metallo lucido: niente ruggine attaccata.'},
  {n:'Passivante in due mani',c:'#ff6b57',txt:'Mapefer o simili: ferma la ruggine. Seconda mano dopo 1,5–2 ore.'},
  {n:'Malta R4 tixotropica',c:'#a9a49a',pat:'cls',txt:'Ricostruisce il calcestruzzo a strati: SikaTop 121, Emaco S88, Mapegrout.'},
  {n:'Rasatura',c:'#d9d2c7',txt:'Rende la superficie liscia e pronta per la pittura.'},
  {n:'Fissativo e quarzo',c:'#e39b2d',txt:'Due mani a 24 ore di distanza: protezione finale.'}]},
 risalita:{t:'Il muro con la risalita, dall’interno verso fuori',layers:[
  {n:'Muro con barriera alla base',c:'#d47a5a',pat:'brick',txt:'Taglio del muro o iniezioni: fermano l’acqua che sale dal terreno.'},
  {n:'Rinzaffo',c:'#cfc6b5',pat:'dots',txt:'Primo strato ruvido che fa aggrappare l’intonaco.'},
  {n:'Intonaco deumidificante macroporoso',c:'#e9dcc6',pat:'dots',txt:'Pieno di pori: fa uscire l’umidità e tiene dentro i sali.'},
  {n:'Pittura traspirante',c:'#9fcdb4',txt:'Per esempio a calce. Mai quarzo o plastica qui.'}]},
 facciata:{t:'La facciata da ripristinare',layers:[
  {n:'Muratura',c:'#d47a5a',pat:'brick',txt:'Il muro portante o di tamponamento.'},
  {n:'Intonaco esistente sano',c:'#e9dcc6',txt:'Resta solo quello che alla battitura suona pieno.'},
  {n:'Rappezzi con malta cementizia',c:'#a9a49a',pat:'dots',txt:'Dove l’intonaco è stato demolito.'},
  {n:'Fissativo',c:'#f2e6c9',txt:'Uniforma l’assorbimento.'},
  {n:'Quarzo, prima mano',c:'#f0b45c',txt:'Pittura al quarzo per esterni.'},
  {n:'Quarzo, seconda mano (dopo 24 ore)',c:'#e39b2d',txt:'Come scrive papà: “a distanza non inferiore alle 24 ore”.'}]},
 tetto:{t:'Il tetto in coppi',layers:[
  {n:'Travi e tavolato (o solaio)',c:'#b07a4a',pat:'wood',txt:'La struttura del tetto: si controlla prima di rifare il manto.'},
  {n:'Barriera al vapore',c:'#6aa88a',txt:'Solo se si mette l’isolante: evita la condensa dentro.'},
  {n:'Isolante',c:'#ffe8a3',pat:'dots',txt:'Facoltativo: pannelli isolanti.'},
  {n:'Guaina ardesiata',c:'#2d2b3a',txt:'La seconda difesa contro l’acqua, sotto i coppi.'},
  {n:'Coppi a calce',c:'#c8643a',pat:'tiles',txt:'Il manto finale, fissato a calce.'}]}
},


/* ======================= DOMANDE PER PAPÀ ======================= */
/* Domande su quello che non c'è scritto nei documenti: come decide, cosa ha imparato sbagliando.
   [domanda, perché chiederla] */
AQ:[
 {t:'Materiali e fornitori',q:[
  ['Da quale rivendita compri e perché proprio lì? Hai un prezzo riservato o paghi a 30/60 giorni?','Il fornitore giusto pesa sul guadagno quanto il prezzo al cliente.'],
  ['Nei preventivi scrivi “SIKA TOP 121 o EMACO S88”: quale usi davvero, e quando preferisci uno all’altro?','Capire le scelte vere dietro le marche scritte.'],
  ['Per il quarzo scegli tra Caparol, Boero e Rimar: cosa cambia tra le tre, in prezzo e in durata?','Scegliere la pittura giusta per il budget del cliente.'],
  ['Quando su un balcone usi la guaina 4 mm e quando la guaina liquida tipo Mapelastic?','È la scelta tecnica più frequente sui balconi.'],
  ['Quale materiale ti ha deluso negli anni, e cosa è successo?','Gli errori degli altri costano meno dei tuoi.'],
  ['Quanto materiale compri in più rispetto al conto, e cosa fai con quello che avanza?','Sfridi e scorte sono soldi fermi.']]},
 {t:'Prezzi e preventivi',q:[
  ['Nel 2025 la guaina costava 20 €/m² sul condominio di 638 m² e 30 €/m² sulle superfici piccole: come decidi quanto alzare il prezzo?','Imparare il ragionamento, non solo il numero.'],
  ['Quando scrivi “a corpo” e quando “a misura”? Ti è mai capitato di perderci con un prezzo a corpo?','A corpo il rischio di sbagliare le quantità è tuo.'],
  ['Come calcoli il tuo guadagno in un preventivo? Quanto deve restare all’impresa, togliendo operai e materiali?','È la domanda più importante per stare in piedi.'],
  ['Hai mai fatto un preventivo troppo basso? Come te ne sei accorto e cosa hai fatto?','Riconoscere in tempo un lavoro in perdita.'],
  ['Nella ricerca della perdita scrivi “escluso il danno reale da quantificare dopo”: quali altre frasi usi per proteggerti?','Le frasi giuste evitano liti con i clienti.'],
  ['Quanto tempo ti serve per fare un preventivo e quanti, su dieci, diventano lavori?','Capire quanto lavoro “gratis” c’è prima del cantiere.']]},
 {t:'Cantiere e squadra',q:[
  ['Come organizzi la settimana dei tre muratori quando hai più cantieri aperti?','Gestire le persone è metà del mestiere.'],
  ['Da cosa capisci che un muratore è bravo? Cosa guardi nella prima settimana?','Serve per le nuove assunzioni.'],
  ['Qual è l’incidente o il quasi-incidente che ti ha insegnato di più sulla sicurezza?','La sicurezza si impara dagli episodi veri.'],
  ['Cosa controlli tu di persona prima di dire che un lavoro è finito?','Il collaudo dell’impresario.'],
  ['Quali lavori non accetti, e perché?','Saper dire di no è una competenza.']]},
 {t:'Clienti e condomini',q:[
  ['Con gli amministratori di condominio come ti fai conoscere e come ti fai richiamare?','I condomini sono i lavori più grandi.'],
  ['Come gestisci un cliente che non paga la rata finale?','Prima o poi capita: meglio sapere cosa fare.'],
  ['Al sopralluogo, quali domande fai sempre al cliente prima di guardare il lavoro?','Il sopralluogo decide il preventivo.'],
  ['Come rispondi al cliente che ti dice “un’altra ditta me lo fa a meno”?','Difendere il prezzo senza perdere il lavoro.']]},
 {t:'Garanzie ed errori',q:[
  ['Ti è mai tornato un cliente per un difetto dopo la fine dei lavori? Cos’era e come l’hai risolto?','Le garanzie del Codice Civile, nella pratica.'],
  ['Qual è l’errore tecnico più comune che vedi nei lavori fatti da altre imprese?','Riconoscerlo al sopralluogo vale oro.'],
  ['Su una crepa, quando decidi da solo e quando chiami subito l’ingegnere?','Il confine tra muratura e struttura.']]},
 {t:'Far crescere l’impresa',q:[
  ['Hai mai partecipato a una gara pubblica? Cosa ti ha frenato, e cosa servirebbe per iniziare?','Il prossimo passo dell’impresa sono gli appalti pubblici.'],
  ['Per avere più muratori: assumere, prendere apprendisti o lavorare con altre ditte in subappalto? Cosa ne pensi?','La scelta più importante per crescere.'],
  ['Quali documenti dell’impresa (DURC, assicurazione, attestati) scadono e chi li tiene aggiornati?','Senza documenti in regola non si lavora, soprattutto nel pubblico.'],
  ['Se tra cinque anni l’impresa la guido io, cosa vorresti che non cambiasse mai?','Il modo di lavorare che ha fatto durare l’impresa.']]}
],
/* lezione (indice) → disegno da mostrare */
LD:{5:'bagno',7:'doccia',10:'cls',11:'facciata',12:'cls',13:'balcone',14:'facciata',15:'terrazza',16:'terrazza',17:'balcone',18:'tetto',23:'bagno',29:'cls',30:'risalita'},
/* caso del cantiere → scheda del prontuario */
CR:{c1:'ferri',c2:'guaina',c3:'tubo',c4:'muffa',c5:'risalita',c6:'crepa',c7:'facciata',c9:'piastrelle',c9b:'solaio',c11:'balcone',c12:'tetto'}
};
