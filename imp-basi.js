/* Le basi spiegate semplici, simulazione di sopralluogo e quiz */
{

const IMP_MAT=[
 {g:'Malte e intonaci',items:[
  {n:'Malta',s:'La "colla" dei muratori',d:'Impasto di sabbia, acqua e un legante (cemento, calce o tutti e due). Serve per murare mattoni e blocchi e come base degli intonaci.',use:['<b>Cementizia</b> (sabbia + cemento): dura e resistente, per murature esterne, fondazioni, zone che prendono acqua.','<b>Bastarda</b> (calce + cemento): la più usata per murare e intonacare in casa, perché è un buon compromesso tra resistenza e lavorabilità.','<b>Di calce</b>: morbida e traspirante, per case vecchie in pietra o in mattoni pieni. Il cemento su questi muri trattiene l\'umidità e fa staccare l\'intonaco.'],no:'Mai malta cementizia dura su un muro vecchio in pietra o in ladiri: il muro deve "respirare".',buy:'In sacchi premiscelati da 25 kg (aggiungi solo acqua) o fatta in cantiere in betoniera.'},
  {n:'Intonaco',s:'Il "vestito" del muro',d:'Lo strato di malta che copre il muro grezzo e lo rende piano. Tradizionalmente si fa in tre strati.',use:['<b>Rinzaffo</b>: primo strato, liquido e ruvido, lanciato sul muro per fare presa.','<b>Arriccio</b> (o corpo): lo strato spesso, 1–1,5 cm, tirato con la staggia tra le "fasce" per fare la parete dritta.','<b>Finitura</b> (stabilitura, tonachino o "civile"): strato sottile e fine che dà la superficie liscia o rustica finale.','Oggi in cantiere si usa quasi sempre l\'<b>intonaco premiscelato</b> spruzzato con l\'intonacatrice: è più veloce e uniforme.'],no:'Non fare un intonaco tutto d\'un colpo di 4–5 cm: crepa e si stacca. Oltre i 2 cm si lavora a più mani o con la rete.',buy:'Sacchi da 25–30 kg: "intonaco di fondo" (base) e "rasante/finitura" (lo strato fine).'},
  {n:'Intonaco deumidificante (macroporoso)',s:'Per i muri umidi da risalita',d:'Intonaco pieno di piccoli pori che fa evaporare l\'acqua e trattiene i sali (il salnitro) senza farli arrivare in superficie.',use:['Si usa sulla parte bassa dei muri con <b>umidità che sale da terra</b>: macchie, salnitro, intonaco che si sbriciola nel primo metro.','Prima si toglie il vecchio intonaco fino ad almeno 50 cm sopra la macchia e si lava il muro.'],no:'Sopra non si mette pittura plastica o al quarzo, che chiudono i pori: si usa solo pittura traspirante ai silicati o alla calce.',buy:'Ciclo dello stesso produttore: rinzaffo antisale + intonaco macroporoso + finitura traspirante.'},
  {n:'Rasante (rasatura)',s:'Lo strato sottilissimo che rende liscio',d:'Malta molto fine stesa a pochi millimetri con la spatola americana. Serve a lisciare, uniformare, coprire piccoli difetti o una superficie vecchia.',use:['<b>Rasante cementizio</b>: per esterni, facciate e sopra intonaci cementizi. Sopra il cappotto si usa con la rete.','<b>Rasante a base gesso</b>: solo per interni asciutti, perché viene liscissimo e si carteggia facilmente.','<b>Rasante "civile fine" a calce</b>: per interni e muri che devono traspirare.'],no:'Il gesso non va mai in bagno, in cucina vicino all\'acqua o all\'esterno: con l\'umidità si gonfia e si stacca.',buy:'Sacchi da 20–25 kg. Lo spessore di solito va da 1 a 5 mm: controlla la scheda tecnica.'},
  {n:'Stucco',s:'Per buchi e giunti',d:'Pasta o polvere per riempire buchi, crepette e i giunti del cartongesso. Si carteggia una volta asciutto.',use:['<b>Stucco in pasta</b>: piccoli ritocchi prima della pittura.','<b>Stucco in polvere per cartongesso</b>: si usa con il nastro sui giunti tra le lastre.'],no:'Su crepe che si muovono, lo stucco normale si riapre: lì serve un sigillante elastico o una rete.',buy:'Barattoli o sacchi da 5–25 kg.'},
  {n:'Malta da ripristino (R3–R4) e passivante',s:'Per il cemento armato rovinato',d:'Malte speciali per ricostruire calcestruzzo rotto (frontalini dei balconi, pilastri, travi) dove i ferri arrugginiti hanno spaccato il copriferro.',use:['<b>Passivante</b>: boiacca anticorrosiva pennellata sui ferri dopo averli spazzolati. Blocca la ruggine.','<b>R4</b>: malta strutturale ad alta resistenza, per parti che portano carico (pilastri, travi).','<b>R3</b>: per frontalini, cornicioni e parti non strutturali.'],no:'Mai coprire i ferri arrugginiti con malta normale: la ruggine continua sotto e tra un anno si rompe di nuovo.',buy:'Sacchi da 25 kg; il passivante spesso è bicomponente.'}
 ]},
 {g:'Fondi e pitture',items:[
  {n:'Fissativo / primer / fondo',s:'La preparazione prima della pittura',d:'Prodotti liquidi da dare prima della pittura. Sembrano inutili, ma decidono quanto dura il lavoro.',use:['<b>Fissativo</b>: consolida un intonaco che "spolvera" e uniforma l\'assorbimento. Così la pittura aderisce e non viene a macchie.','<b>Primer</b>: aggrappante per superfici difficili, per esempio vecchie pitture lucide, piastrelle, metallo.','<b>Fondo riempitivo</b>: pittura spessa che copre microcavillature e piccoli difetti.'],no:'Saltare il fissativo per risparmiare 0,30 €/m² vuol dire rifare il lavoro: la pittura si sfoglia o viene a chiazze.',buy:'Secchi concentrati da diluire con acqua (leggi la diluizione).'},
  {n:'Idropittura traspirante',s:'La pittura economica da interni',d:'Pittura all\'acqua che fa passare il vapore. Copre bene, ma non si lava.',use:['Soffitti e stanze dove non serve lavare le pareti (camere, soffitti).'],no:'Non in cucina, nei corridoi o nelle stanze dei bambini: si macchia e non si pulisce.',buy:'Secchi da 14 L. Resa indicativa 8–12 m² per litro per mano.'},
  {n:'Pittura lavabile',s:'Interni che si sporcano',d:'Pittura all\'acqua più resistente, che si pulisce con una spugna.',use:['Cucine, corridoi, scale, uffici.'],no:'È meno traspirante: su pareti con condensa o muffa usa prima la pittura antimuffa.',buy:'Lavabile, superlavabile o smalto murale: più è lavabile, più costa.'},
  {n:'Pittura antimuffa',s:'Contiene biocidi contro le muffe',d:'Pittura che contiene sostanze antimuffa. Si dà dopo aver tolto la muffa con un risanante.',use:['Bagni senza finestra, angoli freddi, pareti a nord.'],no:'Non risolve la causa: se c\'è condensa forte, senza aerare o isolare la muffa torna.',buy:'Ciclo: risanante (lava e uccide la muffa) + pittura antimuffa.'},
  {n:'Pitture da esterno: quarzo, silossanica, silicati, elastomerica',s:'Quale scegliere per la facciata',d:'Le quattro pitture più usate fuori. Scegliere quella giusta vuol dire una facciata che dura 5 anni o 15.',use:['<b>Al quarzo</b> (acrilica): economica, copre bene, ma è poco traspirante. Va bene su intonaci cementizi sani.','<b>Silossanica</b>: respinge l\'acqua ma lascia uscire il vapore. È lo standard di qualità per le facciate oggi.','<b>Ai silicati</b>: si lega chimicamente all\'intonaco minerale. È la scelta giusta per edifici storici e intonaci a calce.','<b>Elastomerica</b>: elastica, copre le microcrepe che si muovono. Va bene su facciate in cemento con cavillature.'],no:'Quarzo o elastomerica su un muro umido o a calce: sotto si forma una "pelle" che si gonfia e si stacca.',buy:'Secchi da 14 L. Silossanica e silicati costano di più, ma durano molto di più: argomento da usare con il cliente.'}
 ]},
 {g:'Piastrelle e massetti',items:[
  {n:'Collante per piastrelle',s:'Cosa vogliono dire C1, C2, T, E, S1',d:'La colla cementizia per posare le piastrelle. Sul sacco trovi una sigla, ed è quella che conta.',use:['<b>C1</b>: collante base, per piastrelle piccole all\'interno su massetto.','<b>C2</b>: migliorato e più forte. Serve per il gres porcellanato, che non assorbe e quindi "attacca" poco.','<b>T</b>: non scivola, quindi è adatto alle pareti verticali (rivestimenti).','<b>E</b>: tempo aperto prolungato, cioè resta lavorabile più a lungo (utile d\'estate).','<b>S1 / S2</b>: deformabile, cioè assorbe i movimenti. Serve per grandi formati, esterni, terrazzi, riscaldamento a pavimento e posa sopra vecchie piastrelle.','In pratica il <b>C2TE S1</b> va bene quasi ovunque.'],no:'Un C1 con il gres grande formato, o all\'esterno, fa staccare le piastrelle dopo un inverno.',buy:'Sacchi da 25 kg. Consumo 3–6 kg/m² a seconda della spatola dentata.'},
  {n:'Fugante (stucco per fughe)',s:'Riempie lo spazio tra le piastrelle',d:'Malta colorata per le fughe.',use:['<b>Cementizio CG2</b>: il più comune, per pavimenti e rivestimenti normali.','<b>Epossidico</b>: impermeabile e antimacchia, per docce, piani cucina e ristoranti. Costa di più ed è più difficile da stendere.'],no:'Non stuccare prima che il collante abbia fatto presa (di solito 24 ore).',buy:'Sacchetti da 2–5 kg, in tanti colori.'},
  {n:'Massetto',s:'Lo strato sotto il pavimento',d:'Lo strato di sabbia e cemento, alto 4–6 cm, che fa da piano per il pavimento e copre i tubi.',use:['<b>Tradizionale sabbia-cemento</b>: il più usato. Ci vuole circa una settimana per centimetro per farlo asciugare prima di posare il parquet.','<b>Autolivellante</b>: liquido, si stende da solo. Si usa per spessori sottili e per fare piani perfetti.','<b>Alleggerito</b> (con polistirolo o argilla espansa): pesa poco. Serve per coprire gli impianti o su solai deboli.','<b>Rapido</b>: si posa dopo 24–48 ore. Costa di più ma fa risparmiare giorni di cantiere.'],no:'Posare su un massetto ancora umido fa gonfiare il parquet e staccare le piastrelle.',buy:'In sacchi premiscelati o fatto con la pompa (macchina per massetti) nei lavori grandi.'},
  {n:'Impermeabilizzante',s:'Bagni, docce, balconi, terrazzi',d:'Prodotti che fermano l\'acqua prima che arrivi sotto le piastrelle.',use:['<b>Guaina liquida o cementizia bicomponente</b>: si stende a pennello o spatola sotto le piastrelle, in due mani.','<b>Bandella</b>: nastro elastico da mettere negli angoli tra parete e pavimento e attorno agli scarichi. È il punto dove l\'acqua passa più spesso.','<b>Guaina bituminosa</b>: per terrazzi e coperture (poi va protetta).'],no:'La doccia senza guaina e bandelle è la causa n. 1 delle infiltrazioni dal vicino di sotto.',buy:'Kit bicomponenti da 20–32 kg, bandelle in rotoli.'}
 ]},
 {g:'Cartongesso e cappotto',items:[
  {n:'Cartongesso',s:'Pareti e controsoffitti a secco',d:'Lastre di gesso rivestite di cartone, avvitate su un telaio di profili metallici. Si lavora veloce e senza acqua.',use:['<b>Lastra standard</b> (bianca/grigia): stanze asciutte.','<b>Idrorepellente</b> (verde): bagni e cucine.','<b>Ignifuga</b> (rosa): dove serve resistenza al fuoco.','Profili: <b>guide</b> (a pavimento e soffitto) e <b>montanti</b> (verticali, ogni 60 cm). Nella parete va anche la lana minerale per l\'isolamento acustico.'],no:'Senza nastro sui giunti, il punto tra due lastre crepa sempre.',buy:'Lastre 120×200/300 cm, spessore 12,5 mm. Viti, nastro in carta o rete, stucco per giunti.'},
  {n:'Cappotto termico',s:'Isolare la casa da fuori',d:'Pannelli isolanti incollati e tassellati sulla facciata, poi rasati con la rete e finiti con un rivestimento. Fa risparmiare sul riscaldamento ed elimina i "ponti termici", cioè i punti freddi dove si forma muffa.',use:['<b>EPS</b> (polistirene bianco) o <b>EPS grafite</b> (grigio, isola di più): i più economici e usati.','<b>Lana di roccia</b>: non brucia, isola anche dal rumore, è traspirante, ma costa di più.','<b>Fibra di legno o sughero</b>: naturali, per case in bioedilizia.','Sequenza: collante-rasante → pannelli → tasselli (circa 6 per m²) → rasatura con rete → seconda rasatura → rivestimento colorato.'],no:'Va posato come sistema certificato (tutti i prodotti della stessa ditta): se mischi le marche, nessuno ti dà garanzia.',buy:'Pannelli da 4 a 16 cm di spessore; lo spessore lo decide il tecnico in base alla legge sul risparmio energetico.'}
 ]}
];

const IMP_LAV=[
 {n:'Tinteggiare una stanza',t:'1 giorno per stanza media (2 mani)',f:['Proteggi pavimenti, mobili e infissi (teli, nastro di carta). È lavoro che il cliente vede e apprezza.','Stucca buchi e crepette, carteggia.','Se l\'intonaco spolvera o è nuovo: <b>fissativo</b>.','Prima mano di pittura: prima il soffitto, poi le pareti, partendo dagli angoli con il pennello.','Aspetta l\'asciugatura (4–6 ore, guarda la scheda), poi seconda mano.','Togli i nastri prima che la pittura sia del tutto secca, così il bordo resta pulito.'],m:'Fissativo, stucco, pittura (traspirante o lavabile)',a:'Rullo, pennelli, scala, teli, nastro, carta abrasiva',e:'Pittura troppo diluita = 3 mani invece di 2. Rullo scarico = segni.'},
 {n:'Rasare una parete',t:'Mezza giornata per 30–40 m² a mano, più asciugatura',f:['Togli le parti che si staccano. Lava o spolvera.','Se la parete è vecchia pittura lavabile o liscia: <b>primer aggrappante</b>.','Impasta il rasante (frusta sul trapano, acqua indicata sul sacco).','Prima mano con la spatola americana, a croce, tirando il materiale sottile.','Quando "tira" (è opaco ma non secco), seconda mano per lisciare.','Il giorno dopo carteggi leggermente, poi fissativo e pittura.','Su pareti con crepe: affoga una <b>rete in fibra di vetro</b> nella prima mano.'],m:'Primer, rasante (gesso per interni asciutti, cementizio o calce per umidi o esterni), rete',a:'Spatola americana, frattazzo, secchio, frusta, carta abrasiva',e:'Rasare sopra la muffa o l\'umidità senza risolverle: torna tutto fuori.'},
 {n:'Intonacare un muro',t:'Un operaio fa circa 15–25 m² al giorno a mano; molti di più con l\'intonacatrice',f:['Bagna il muro (soprattutto d\'estate e su mattoni che assorbono).','Metti i <b>paraspigoli</b> sugli angoli e le <b>fasce</b> (guide verticali di malta o profili) ogni 1,5–2 m: sono loro che fanno la parete dritta.','Rinzaffo: strato liquido lanciato con la cazzuola, ruvido.','Arriccio: riempi tra le fasce e tira con la staggia dal basso verso l\'alto.','Frattazza quando ha fatto un po\' di presa.','Finitura: strato fine con il frattazzo di spugna o liscio.'],m:'Malta bastarda o intonaco premiscelato, paraspigoli, eventuale rete porta-intonaco',a:'Cazzuola, staggia, frattazzi, livella, betoniera o intonacatrice',e:'Nessuna fascia = parete ondulata. Troppo spessore in una mano = crepe.'},
 {n:'Rifare una facciata',t:'Una palazzina di 3 piani: 3–6 settimane con il ponteggio',f:['<b>Pratiche</b>: titolo edilizio, colore (in centro storico o in zona vincolata serve l\'ok del Comune o la paesaggistica), suolo pubblico per il ponteggio.','<b>Ponteggio</b> con PiMUS (il piano di montaggio, uso e smontaggio), reti antipolvere e mantovana per chi passa sotto.','<b>Battitura</b>: si batte tutto l\'intonaco con il martello. Dove "suona vuoto" va tolto.','<b>Demolizione</b> delle parti ammalorate e pulizia (idrolavaggio).','<b>Cemento armato</b> (frontalini, cornicioni): spazzola i ferri → passivante → malta R3/R4.','<b>Ripristino intonaco</b> dove è stato tolto, poi rasatura con la rete se ci sono crepe.','<b>Fissativo</b> e <b>pittura</b> (di solito silossanica) in due mani.','Lattoneria e scossaline, sigillature, poi smontaggio del ponteggio.'],m:'Malte da ripristino, passivante, intonaco, rasante, rete, fissativo, pittura silossanica o ai silicati',a:'Ponteggio, idropulitrice, martello demolitore leggero, betoniera, airless per pittura',e:'Pitturare sopra un intonaco che suona vuoto: dopo un anno cade a pezzi, con la tua firma sopra.'},
 {n:'Sistemare i frontalini dei balconi',t:'1–3 giorni per balcone, a seconda del danno',f:['Togli tutto il calcestruzzo che si stacca, finché trovi il cemento sano.','Pulisci i ferri dalla ruggine (spazzola o sabbiatrice) fino al metallo lucido.','Se il ferro ha perso più del 25–30% di spessore: serve un tecnico, va integrato.','Pennella il passivante sui ferri.','Ricostruisci con la malta R3/R4, a strati, usando eventuali casserature per gli spigoli.','Rasatura, poi pittura protettiva. Controlla anche il gocciolatoio sotto il balcone (il "dente" che fa cadere l\'acqua).'],m:'Passivante, malta R3/R4, rasante cementizio, pittura protettiva',a:'Martello, scalpello, spazzola d\'acciaio, cazzuola, ponteggio o piattaforma',e:'Coprire i ferri arrugginiti senza trattarli.'},
 {n:'Posare le piastrelle',t:'Un posatore fa 10–20 m² al giorno (dipende dal formato)',f:['Controlla il massetto: asciutto, piano (stadia da 2 m), pulito.','Tracciatura: parti dal centro della stanza o dalla parete più vista, così i tagli finiscono nascosti.','Collante giusto (vedi C2TE S1) steso con la spatola dentata giusta per il formato.','Doppia spalmatura (sul massetto e dietro la piastrella) per i formati grandi, oltre 30×60.','Distanziatori o livellanti per fughe regolari.','Dopo 24 ore fuga, poi pulizia con la spugna.','Lascia sempre un giunto di 5 mm sul perimetro, coperto dal battiscopa.'],m:'Collante, fugante, distanziatori, eventuale primer',a:'Spatole dentate, tagliapiastrelle, flex con disco diamantato, livella, martello in gomma',e:'Niente giunto perimetrale = piastrelle che si alzano a "tenda" d\'estate.'},
 {n:'Rifare un bagno completo',t:'2–3 settimane',f:['Demolizione di sanitari, rivestimenti e pavimento, e smaltimento corretto delle macerie.','Tracce per i nuovi impianti, idraulico ed elettricista (spesso in subappalto).','Prova di tenuta degli impianti <b>prima</b> di chiudere le tracce.','Massetto con le pendenze verso la doccia.','<b>Impermeabilizzazione</b>: guaina più bandelle su doccia e angoli.','Rivestimenti, pavimento, fughe.','Montaggio di sanitari, rubinetti, box doccia. Silicone.','Pittura antimuffa sul soffitto.'],m:'Massetto, guaina, bandelle, collante C2TE, fugante, silicone sanitario',a:'Demolitore, flex, livella, tutto l\'occorrente per piastrelle',e:'Chiudere le tracce senza la prova di tenuta: se perde, distruggi il bagno nuovo.'},
 {n:'Parete o controsoffitto in cartongesso',t:'Una parete di 10 m²: 1 giorno di struttura e lastre, più 2–3 giorni di stuccatura',f:['Traccia a terra e a soffitto con il laser.','Fissa le guide, poi i montanti ogni 60 cm.','Passa gli impianti (corrugati elettrici) nei montanti.','Metti la lana minerale nell\'intercapedine.','Avvita le lastre (vite ogni 25 cm circa).','Giunti: stucco → nastro → stucco, poi rasatura e carteggiatura.'],m:'Lastre, guide, montanti, viti, lana minerale, stucco per giunti, nastro',a:'Avvitatore, laser, cutter, pialletto, spatole',e:'Montanti troppo distanti = parete che "balla" e giunti che crepano.'},
 {n:'Posare un cappotto termico',t:'Circa 10–15 m² al giorno a operaio',f:['Il supporto deve essere sano, pulito e piano: battitura e ripristini prima.','Profilo di partenza alla base, ben a livello.','Collante sul pannello: a cordolo perimetrale più punti, o su tutta la superficie.','Pannelli sfalsati come i mattoni, senza fughe in corrispondenza degli angoli delle finestre.','Tasselli quando il collante ha fatto presa.','Rasatura con la rete affogata, sormonto di 10 cm tra le reti, rinforzi in diagonale agli angoli delle finestre.','Seconda rasatura, fondo, rivestimento a spessore.'],m:'Sistema certificato completo dello stesso produttore',a:'Ponteggio, trapano, frattazzi, spatole, taglierina a filo caldo',e:'Niente rinforzi agli angoli delle finestre = crepe a 45° ovunque.'}
];

const IMP_PROB=[
 {n:'Muffa nera negli angoli e sul soffitto',c:'Condensa: l\'aria calda e umida della casa tocca un punto freddo (angolo, trave, parete a nord) e l\'acqua si deposita.',r:'Macchie nere e puntinate, soprattutto d\'inverno, negli angoli in alto, dietro gli armadi, nei bagni senza finestra.',s:['Lava con il risanante antimuffa.','Pittura antimuffa (traspirante).','Se torna sempre: va isolato il punto freddo (cappotto, o pannelli isolanti interni) e la casa va aerata (ventilazione meccanica).'],ok:'Risanante + pittura antimuffa; per la soluzione vera, isolamento termico.',ko:'Pittura lavabile o smalto: chiudono la parete e la muffa peggiora.'},
 {n:'Macchie e salnitro alla base del muro',c:'Umidità di risalita: l\'acqua del terreno sale nel muro come in una spugna e porta con sé i sali.',r:'Fascia umida alta 50–100 cm dal pavimento, polvere bianca (salnitro), intonaco che si sbriciola, battiscopa che si stacca.',s:['Togli l\'intonaco fino a 50 cm sopra la macchia.','Spazzola e lava il muro.','Rinzaffo antisale + intonaco deumidificante macroporoso.','Pittura traspirante (silicati o calce).','Nei casi gravi: barriera chimica (iniezioni alla base del muro) o tecniche specifiche.'],ok:'Intonaco macroporoso e pitture traspiranti.',ko:'Intonaco cementizio o pittura al quarzo: chiudono il muro, l\'umidità sale più in alto.'},
 {n:'Intonaco che "suona vuoto" o si stacca',c:'L\'intonaco ha perso aderenza con il muro: per acqua infiltrata, vecchiaia o un intonaco fatto male.',r:'Battendo con le nocche o con il martello senti un suono sordo, "di vuoto", invece di un suono pieno. A volte si vede una bolla.',s:['Batti tutta la superficie e segna con il gesso le zone vuote.','Demolisci fino a dove suona pieno.','Trova e risolvi la causa (infiltrazione, gronda rotta).','Rifai l\'intonaco con un materiale compatibile con quello vecchio.'],ok:'Intonaco compatibile (calce su calce, cementizio su cementizio).',ko:'Rasarci sopra "per fare prima".'},
 {n:'Crepe nei muri',c:'Dipende: la pittura o l\'intonaco che si ritira (innocue) oppure movimenti della struttura (serie).',r:'<b>Capillari</b> sottilissime e a ragnatela: sono nell\'intonaco. <b>Crepe a 45° vicino alle finestre</b>, crepe passanti o che si allargano: possono essere strutturali.',s:['Capillari: apri leggermente la crepa, stucco elastico o rasatura con la rete, poi pittura (elastomerica fuori).','Crepe larghe, diagonali o che si allargano: <b>non toccarle, chiama un ingegnere</b>. Si può mettere un "vetrino" o un fessurimetro per vedere se si muovono.'],ok:'Rete in fibra di vetro e prodotti elastici per le crepe dell\'intonaco.',ko:'Stuccare una crepa strutturale: nascondi un problema che ti ricadrà addosso.'},
 {n:'Ferri arrugginiti che spaccano il cemento',c:'L\'acqua entra nel calcestruzzo, i ferri arrugginiscono, la ruggine si gonfia e fa saltare il copriferro.',r:'Pezzi di cemento caduti dai frontalini dei balconi, ferri a vista color ruggine, crepe dritte lungo il ferro.',s:['Ciclo ripristino calcestruzzo: demolisci → pulisci i ferri → passivante → malta R3/R4 → protezione.','Se i ferri sono molto consumati: tecnico.'],ok:'Passivante + malte da ripristino.',ko:'Malta normale o stucco sopra la ruggine.'},
 {n:'Pittura che si sfoglia',c:'La pittura non ha aderito: niente fissativo, supporto polveroso o umido, pittura incompatibile.',r:'Squame che si alzano, bolle, pittura che viene via con il nastro adesivo (prova del nastro).',s:['Togli tutte le parti che si staccano (raschietto, idropulitrice fuori).','Se c\'è umidità, trova la causa.','Fissativo, poi la pittura giusta per quel supporto.'],ok:'Fissativo + pittura compatibile.',ko:'Pitturare sopra lo sfoglio.'},
 {n:'Infiltrazioni da balconi e terrazzi',c:'Piastrelle o fughe rotte, guaina vecchia, soglie e scossaline fatte male, scarichi intasati.',r:'Macchie sul soffitto sotto il balcone, intonaco gonfio sotto i frontalini, ferri arrugginiti.',s:['Prima prova: pulisci gli scarichi e controlla le pendenze.','Riparazione: rimozione del pavimento → nuova impermeabilizzazione con bandelle e risvolti sulle pareti → pavimento con collante S1.','Soluzione veloce (provvisoria): resina trasparente impermeabilizzante sopra le piastrelle esistenti.'],ok:'Guaina liquida o cementizia elastica + bandelle + collante deformabile.',ko:'Silicone nelle fughe: dura un\'estate.'},
 {n:'Piastrelle che suonano vuote o si sollevano',c:'Collante sbagliato (C1 sul gres), poca colla, mancanza del giunto perimetrale, massetto debole.',r:'Suono vuoto camminando, piastrelle che si alzano "a tenda", fughe che si rompono.',s:['Se sono poche: togli e riposa con un collante C2 S1 a doppia spalmatura.','Se sono tante o si alzano a tenda: va rifatto il pavimento con il giunto perimetrale.'],ok:'Collante C2TE S1, doppia spalmatura, giunto perimetrale.',ko:'Iniettare colla nelle fughe: non funziona.'}
];

const IMP_PERM=[
 {n:'Che pratica serve? (titoli edilizi)',p:['<b>Edilizia libera</b>, nessuna pratica: manutenzione ordinaria, cioè tinteggiare, rifare intonaci e pavimenti interni, sostituire sanitari senza spostare gli impianti. A Cagliari il Comune ha pubblicato una guida apposta (Linea guida n. 2/2025 "Glossario edilizia libera").','<b>CILA</b> (comunicazione di inizio lavori asseverata da un tecnico): manutenzione straordinaria che non tocca le strutture, per esempio spostare tramezzi, rifare il bagno spostando gli impianti, unire stanze.','<b>SCIA</b>: lavori che toccano parti strutturali (muri portanti, solai) o ristrutturazioni più pesanti. Serve anche il deposito al Genio civile.','<b>Permesso di costruire</b>: nuove costruzioni, ampliamenti, demolizione e ricostruzione con forma diversa.','In Sardegna le regole sono nella <b>L.R. 23/1985</b> (art. 15 per l\'edilizia libera e la CILA) e nel DPR 380/2001. Le pratiche si presentano online tramite il <b>SUAPE</b>.'],t:'La pratica la firma e la presenta un tecnico (geometra, architetto, ingegnere). Ma è l\'impresa a dover controllare che ci sia <b>prima</b> di iniziare: se il cantiere viene fermato, ci rimetti anche tu.'},
 {n:'Facciate: colore e vincoli',p:['Rifare la facciata uguale a com\'era (stessi materiali e colori) di solito è manutenzione ordinaria.','<b>Cambiare il colore</b> o i materiali, o lavorare in <b>centro storico</b> (Castello, Marina, Stampace, Villanova) o in una zona sotto vincolo paesaggistico: servono il parere o il nulla osta del Comune e a volte l\'autorizzazione paesaggistica.','Nei condomini serve la delibera dell\'assemblea.'],t:'Prima di proporre un colore al cliente, chiedi al tecnico se in quella zona c\'è un piano del colore o un vincolo.'},
 {n:'Ponteggio e suolo pubblico',p:['Se il ponteggio, la recinzione o il cassone delle macerie occupano il marciapiede o la strada, serve la <b>concessione di suolo pubblico</b> del Comune di Cagliari e si paga il <b>Canone unico patrimoniale</b> (che ha sostituito la vecchia COSAP/TOSAP).','La domanda va fatta prima di montare. A volte serve anche un\'ordinanza per il traffico (divieto di sosta, restringimento della carreggiata).','Il ponteggio deve avere il <b>PiMUS</b> (piano di montaggio, uso e smontaggio) redatto dall\'impresa. Sopra i 20 metri, o con schemi diversi da quelli del libretto, serve anche il progetto firmato da un ingegnere.','Va montato da personale formato (corso ponteggiatori), con messa a terra, mantovana (la tettoia contro la caduta di oggetti) e segnaletica.'],t:'L\'occupazione si paga a giorni e a m²: chiedila per il tempo giusto e smonta appena puoi.'},
 {n:'Sicurezza: i documenti del cantiere',p:['<b>POS</b> (Piano operativo di sicurezza): lo deve avere <b>ogni impresa</b> in ogni cantiere, anche piccolo.','<b>Notifica preliminare</b> (ad ASL e Ispettorato del lavoro): obbligatoria se in cantiere lavorano <b>più imprese</b>, anche in momenti diversi (per esempio tu più l\'idraulico), oppure se il lavoro supera i <b>200 uomini-giorno</b>. Va affissa in cantiere.','Negli stessi casi il committente deve nominare il <b>coordinatore per la sicurezza</b> (CSP/CSE) e serve il <b>PSC</b>.','<b>DURC</b>: il certificato di regolarità contributiva. Il cliente o il tecnico te lo chiedono sempre.','<b>Patente a crediti</b>: obbligatoria dall\'ottobre 2024 per tutte le imprese e i lavoratori autonomi che lavorano fisicamente nei cantieri. Si parte con 30 crediti; sotto i 15 non puoi più lavorare. Le violazioni (lavoro nero, infortuni) tolgono punti.','Lavoratori: formazione sulla sicurezza, visita medica, DPI (casco, scarpe, imbracature), tessera di riconoscimento con foto.','<b>Cartello di cantiere</b> con titolo edilizio, committente, impresa, tecnici.'],t:'Questi documenti sono il primo "costo fisso" di ogni cantiere: mettili nel preventivo come voce "oneri della sicurezza".'},
 {n:'Macerie e rifiuti',p:['Le macerie di un cantiere sono <b>rifiuti speciali</b> e l\'impresa ne è il produttore.','Puoi tenerle in cantiere in un deposito temporaneo (cassone, big bag), divise per tipo.','Per portarle in discarica <b>con i tuoi mezzi</b> l\'impresa deve essere iscritta all\'<b>Albo Gestori Ambientali</b> per il trasporto in conto proprio, e ogni viaggio deve avere il <b>FIR</b> (formulario).','In alternativa paghi una ditta di trasporto autorizzata, che ti fa il FIR.','Rifiuti pericolosi (per esempio <b>amianto</b>, alcune guaine, vernici): mai toccarli. L\'amianto lo rimuovono solo ditte specializzate con un piano approvato dall\'ASL.'],t:'Lo smaltimento è una voce del preventivo: si calcola a m³ o a tonnellata, più il trasporto. Non regalarla.'},
 {n:'Rumore e orari',p:['I lavori rumorosi (demolitore, flex, betoniera) si fanno negli orari consentiti dal regolamento acustico comunale, di solito nei giorni feriali con la pausa di pranzo.','Per lavorare fuori orario o oltre i limiti di rumore serve una deroga dal Comune.','Nei condomini valgono anche gli orari del regolamento condominiale.'],t:'Controlla sul sito del Comune di Cagliari gli orari aggiornati prima di aprire il cantiere. Avvisare i vicini con un foglio in portineria evita il 90% delle lamentele.'},
 {n:'Fisco, bonus e contratti',p:['<b>IVA 10%</b> sui lavori di manutenzione nelle abitazioni (con regole particolari per i "beni significativi" come infissi e caldaie). <b>22%</b> sugli altri immobili, per esempio negozi e uffici.','<b>Bonus 2026</b>: detrazione del 50% sulla prima casa e del 36% sugli altri immobili, su massimo 96.000 € per unità, in 10 anni. Il cliente deve pagarti con il <b>bonifico parlante</b>; la banca trattiene una ritenuta sul bonifico.','Dal 2027 le aliquote scendono: è un argomento per convincere chi è indeciso a fare i lavori adesso.','<b>Contratto scritto</b> sempre: descrizione dei lavori, prezzi, tempi, acconto, SAL (pagamenti a stato avanzamento lavori), varianti solo per iscritto.','<b>Garanzie per legge</b>: 2 anni per i difetti (il cliente deve segnalarli entro 60 giorni dalla scoperta, art. 1667 c.c.); <b>10 anni</b> per i gravi difetti che compromettono la durata dell\'opera, come infiltrazioni e distacchi (art. 1669 c.c.).'],t:'Ogni lavoro fatto male ti può tornare addosso per 10 anni: è il motivo per cui sui materiali di base non si risparmia.'}
];

const IMP_TRUC=[
 {g:'Dove si guadagna davvero',items:[
  ['Il sopralluogo vale metà del guadagno','Misura tutto, fotografa, batti gli intonaci, apri un\'ispezione se puoi. Le sorprese scoperte dopo le paghi tu. Scrivi sempre nel preventivo: "eventuali opere non visibili al sopralluogo saranno contabilizzate a parte".'],
  ['Preventivo a voci, mai solo "a corpo"','Ogni voce con quantità, unità e prezzo. Se il cliente toglie qualcosa togli solo quella voce, e gli extra si pagano con lo stesso listino. Aggiungi una voce "lavori in economia" a ore (es. 35–40 €/h) per gli imprevisti.'],
  ['Le varianti si firmano prima','"Già che ci sei…" è la frase che fa perdere più soldi. Ogni variante va scritta con il prezzo e firmata (basta un messaggio WhatsApp con l\'ok) prima di farla.'],
  ['Acconto e SAL','Acconto all\'inizio (di solito 20–30%, che copre i materiali), poi pagamenti a stato avanzamento lavori, saldo alla fine. Così non anticipi mai soldi tuoi.'],
  ['Comprare bene','Un fornitore principale con conto aperto e sconto fisso. Ordini raggruppati e consegna in cantiere: ogni viaggio al magazzino è un\'ora di un operaio pagata per guidare.'],
  ['Il ponteggio è un tassametro','Ogni mese di nolo costa. Organizza le lavorazioni in modo da smontare il prima possibile, e calcola il nolo nel preventivo con un mese di margine.'],
  ['Squadre sempre piene','I tempi di asciugatura (massetto, rasatura, intonaco) non sono tempi morti: sposta la squadra su un altro cantiere. Un operaio fermo costa come uno che lavora.'],
  ['Le macchine moltiplicano la resa','Intonacatrice, pompa per massetti, airless per pitturare: con la stessa squadra fai il doppio dei m² al giorno. Si ripagano in pochi cantieri.'],
  ['Subappalti a prezzo chiuso','Idraulico, elettricista, cartongessista: prezzo concordato prima, per tutto il lavoro. Ci aggiungi il tuo ricarico per coordinamento e garanzia (10–15%).'],
  ['Proposte che il cliente apprezza','Silossanica al posto del quarzo, antimuffa, cappotto con il bonus: sono lavori migliori, che si vendono bene e su cui c\'è più margine.'],
  ['Foto prima, durante, dopo','Ti difendono nelle contestazioni ("le crepe c\'erano già") e sono la tua pubblicità migliore.'],
  ['Consuntivo a fine lavoro','Alla fine di ogni cantiere confronta quanto hai speso davvero (ore, materiali) con il preventivo. Così il prossimo preventivo lo fai giusto.']
 ]},
 {g:'Dove puoi "chiudere un occhio" senza rischi',items:[
  ['Non regalare finiture non richieste','Se il contratto dice "civile" non fare la rasatura a specchio gratis. Lavora al livello promesso: ogni miglioria si propone e si fa pagare.'],
  ['Marche: conta la sigla, non il nome','Un collante C2TE S1 di una marca seria ma meno famosa vale come quello di marca. Il risparmio si fa sulla marca, non sulla classe del prodotto.'],
  ['Sfridi calcolati, non a occhio','Ordina il +10% di piastrelle (il +15% per la posa in diagonale), non il +25%. L\'avanzo restituibile ridallo al fornitore.'],
  ['Zone nascoste','Dietro i mobili della cucina su misura o sotto i piatti doccia non serve la finitura estetica, ma serve sempre l\'impermeabilizzazione dove c\'è acqua.']
 ]},
 {g:'Dove non si risparmia mai (costa più caro)',items:[
  ['Impermeabilizzazioni, fissativi, passivanti','Costano pochi euro al m²; se mancano, rifai tutto a tue spese per la garanzia decennale.'],
  ['Tempi di asciugatura','Posare su un massetto umido o pitturare su un intonaco fresco porta a contestazioni sicure.'],
  ['Sicurezza e lavoro in regola','Un infortunio o un controllo con lavoratori in nero vuol dire sospensione del cantiere, punti tolti dalla patente a crediti, multe che si mangiano l\'utile di un anno.'],
  ['Rifiuti','L\'abbandono di macerie è reato: rischi il sequestro del mezzo.']
 ]}
];


/* ---------- archivio locale ---------- */
const KS={get(k,d){try{const v=localStorage.getItem('ipb_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('ipb_'+k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const eur=v=>v.toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
const P=(window.IMPD&&window.IMPD.P)||[];
const papa=id=>{const p=P.find(x=>x.id===id);return p?p:null};
const mo1=papa('mo1'),mo3=papa('mo3');
const ORA=mo1&&mo3?Math.round((mo1.p+mo3.p)/2):30;

/* ---------- stile ---------- */
const css=`
.ib-tools{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.ib-t{background:var(--card);box-shadow:var(--sh);border-radius:22px;padding:14px;text-align:left;min-height:104px}
.ib-t i{display:block;font-style:normal;font-size:26px;line-height:1;margin-bottom:8px}
.ib-t b{display:block;font-weight:900;font-size:16px;line-height:1.2}.ib-t small{color:var(--mut);font-weight:600;font-size:13px}
.ib-row{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:var(--card);border-radius:20px;box-shadow:var(--sh);padding:14px 16px;margin-top:10px}
.ib-row b{display:block;font-weight:800;line-height:1.25}.ib-row small{color:var(--mut);font-weight:600}
.ib-row span{margin-left:auto;color:var(--mut);font-size:22px}
.ib-h2{font-size:20px;margin:22px 0 4px}
.ib-blk{background:var(--card);border-radius:20px;padding:14px 16px;margin-top:10px;box-shadow:var(--sh);font-size:16px;line-height:1.55}
.ib-blk h4{margin:0 0 6px;font-size:13px;font-weight:900;letter-spacing:.4px;color:var(--mut)}
.ib-blk ul,.ib-blk ol{margin:0;padding-left:20px}.ib-blk li{margin:5px 0}
.ib-blk.ok h4{color:var(--sage)}.ib-blk.no{background:#fff4e6}.ib-blk.no h4{color:#c9761c}.ib-blk.pa{background:#fff1da}.ib-blk.pa h4{color:#c9761c}
.ib-vr{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;margin-top:10px}
.ib-vr div{background:var(--card);border-radius:18px;padding:10px 12px;font-size:14px;box-shadow:var(--sh)}
.ib-sub{font-size:17px;color:#5b5868;margin:0 0 6px;line-height:1.5}
.ib-stack{display:flex;border-radius:14px;overflow:hidden;margin:10px 0;font-size:11px;line-height:1.2}
.ib-stack div{padding:8px 6px;color:#5b5868}.ib-stack b{display:block;font-size:12px;color:var(--ink)}
.ib-tip{background:#fff4e6;border-radius:18px;padding:12px 14px;margin-top:12px;font-size:15px;color:#6b4a1c;line-height:1.5}
.ib-seg{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
.ib-seg button{border-radius:999px;padding:8px 12px;font-weight:800;font-size:13px;background:var(--card);box-shadow:var(--sh);color:var(--mut)}
.ib-seg button.on{background:var(--ocra,#e39b2d);color:#fff}
.ib-calc{background:var(--card);border-radius:22px;box-shadow:var(--sh);padding:8px 14px;margin-top:12px}
.ib-calc label{display:grid;grid-template-columns:minmax(0,1fr) auto 44px;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--line)}
.ib-calc label:last-child{border:0}.ib-calc span{font-weight:700;font-size:15px}.ib-calc small{color:var(--mut);font-size:12px}
.ib-n{display:flex;align-items:center;background:var(--bg);border-radius:12px}
.ib-n button{width:36px;height:40px;font-size:20px;color:var(--mut)}
.ib-n input{width:60px;border:0;background:none;text-align:center;font:800 17px Nunito,system-ui;color:var(--ink)}
.ib-res{background:var(--card);border-radius:24px;box-shadow:var(--sh);margin-top:12px;overflow:hidden}
.ib-res .bg{background:var(--ocra,#e39b2d);color:#fff;padding:16px 18px;display:flex;justify-content:space-between;align-items:center;gap:10px}
.ib-res .bg b{font-size:36px;font-weight:900}.ib-res .bg small{font-size:15px;opacity:.85}
.ib-res .rw{padding:8px 18px}
.ib-res .rw div{display:flex;justify-content:space-between;gap:10px;padding:6px 0;font-size:15px}
.ib-res .rw span{color:var(--mut)}.ib-res b{font-weight:800;text-align:right}
.ib-res .sp{border-top:1px solid var(--line);margin-top:4px;padding-top:8px!important}
.ib-res .ft{background:#faf7f3}.ib-res .g b{color:var(--sage)}
.ib-chk{list-style:none;margin:0;padding:0}.ib-chk li{padding:8px 0 8px 32px;position:relative;border-bottom:1px solid var(--line)}.ib-chk li:last-child{border:0}
.ib-chk button{position:absolute;left:0;top:6px;width:24px;height:24px;border-radius:7px;border:2px solid var(--line);font-size:14px;color:#fff}
.ib-chk button.on{background:var(--sage);border-color:var(--sage)}
.ib-back{width:42px;height:42px;border-radius:50%;background:var(--card);box-shadow:var(--sh);font-size:18px;flex:none}
.ib-tt{flex:1;font-weight:900;font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
`;
const st=document.createElement('style');st.textContent=css+`
.ib-t.big{grid-column:1/-1;display:flex;gap:14px;align-items:center;background:linear-gradient(150deg,#2d2b3a,#47415f);color:#fff;min-height:0;padding:16px}
.ib-t.big i{font-size:40px;margin:0}.ib-t.big small{color:rgba(255,255,255,.75)}.ib-t.big em{display:inline-block;margin-top:6px;font-style:normal;font-weight:800;font-size:12px;background:#ffb04a;color:#2d2b3a;border-radius:999px;padding:2px 10px}
.ib-sim{display:flex;align-items:center;gap:14px;width:100%;text-align:left;background:var(--card);border-radius:22px;box-shadow:var(--sh);padding:14px;margin-top:10px}
.ib-sim>i{font-style:normal;font-size:34px;flex:none}.ib-sim b{display:block;font-weight:900;font-size:17px}.ib-sim small{display:block;color:var(--mut);font-weight:600}
.ib-sim em{display:inline-block;margin-top:6px;font-style:normal;font-weight:800;font-size:12px;border-radius:999px;padding:2px 10px;background:#e3f2e9;color:#3f7a5d}.ib-sim em.n{background:#fff1da;color:#c9761c}.ib-sim>span{margin-left:auto;color:var(--mut);font-size:22px}
.ib-step{font-weight:900;font-size:13px;color:var(--ocra,#e39b2d);letter-spacing:.3px;margin-bottom:8px}
.ib-phone{background:#2d2b3a;color:#fff;border-radius:24px;padding:18px;display:flex;gap:12px}.ib-phone i{font-style:normal;font-size:28px}.ib-phone p{margin:0;font-size:17px;line-height:1.5}
.ib-budget{position:sticky;top:0;z-index:2;background:var(--bg);padding:6px 0 10px}.ib-budget b{font-size:28px;font-weight:900}
.ib-bar{height:10px;border-radius:5px;background:var(--line);overflow:hidden;margin-top:6px}.ib-bar i{display:block;height:100%;background:var(--ocra,#e39b2d);transition:width .4s}
.ib-chk2{display:flex;gap:12px;align-items:flex-start;width:100%;text-align:left;background:var(--card);border-radius:20px;box-shadow:var(--sh);padding:14px 16px;margin-top:10px}
.ib-chk2 b{font-weight:800;display:block}.ib-chk2 small{color:var(--mut);font-weight:700}.ib-chk2 p{margin:6px 0 0;font-size:15px;color:#4a4757;line-height:1.5}
.ib-chk2>span{margin-left:auto;flex:none;font-weight:900;color:var(--ocra,#e39b2d)}.ib-chk2.done{background:#f3faf6}.ib-chk2.done>span{color:var(--sage)}.ib-chk2:disabled:not(.done){opacity:.45}
.ib-opts{display:grid;gap:8px;margin-top:10px}
.ib-opt{width:100%;text-align:left;background:var(--bg);border-radius:16px;padding:12px 14px;font-weight:700;border:2px solid transparent;min-height:48px}
.ib-opt.ok{border-color:var(--sage);background:#e9f5ee}.ib-opt.no{border-color:var(--red);background:#ffeee9}
.ib-why{font-size:15px;margin:10px 0 0;line-height:1.5}
.ib-notes{background:#fffbe9;border:1px dashed #e7cf8a;border-radius:18px;padding:12px 14px;margin:12px 0;font-size:14px}.ib-notes ul{margin:6px 0 0;padding-left:18px}.ib-notes small{color:#8a6a1c}
.ib-voce{background:var(--card);border-radius:20px;box-shadow:var(--sh);margin-top:10px;overflow:hidden}.ib-voce.on{outline:2px solid var(--ocra,#e39b2d)}
.ib-vt{display:flex;gap:12px;align-items:center;width:100%;text-align:left;padding:14px}
.ib-vt i{width:26px;height:26px;border-radius:8px;border:2px solid var(--line);flex:none;display:grid;place-items:center;font-style:normal;color:#fff;font-weight:900}.ib-voce.on .ib-vt i{background:var(--ocra,#e39b2d);border-color:var(--ocra,#e39b2d)}
.ib-vt b{display:block;font-weight:800;line-height:1.25}.ib-vt small{color:var(--mut);font-weight:700}
.ib-vq{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) auto;gap:8px;align-items:end;padding:0 14px 14px}
.ib-vq label{font-size:12px;font-weight:800;color:var(--mut)}.ib-vq input{width:100%;margin-top:4px;border:0;background:var(--bg);border-radius:12px;padding:10px;font:800 17px Nunito,system-ui;color:var(--ink)}
.ib-vq b{font-weight:900;padding-bottom:10px;white-space:nowrap}
.ib-paper{background:#fff;border-radius:6px;box-shadow:0 10px 30px rgba(60,40,30,.12);padding:18px;font-family:Georgia,serif;margin-top:6px}
.ib-paper .hd{display:flex;justify-content:space-between;border-bottom:2px solid #2d2b3a;padding-bottom:8px}.ib-paper .hd span{color:#777;font-size:14px}.ib-paper .ob{font-style:italic;color:#555;margin:8px 0}
.ib-paper .ln{display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-bottom:1px dotted #ccc;font-size:15px}.ib-paper .ln small{display:block;color:#888;font-size:13px}.ib-paper .ln b{white-space:nowrap}.ib-paper .tt{font-weight:900;border-bottom:2px solid #2d2b3a}
.ib-tog{display:flex;gap:12px;align-items:flex-start;width:100%;text-align:left;background:var(--card);border-radius:20px;box-shadow:var(--sh);padding:14px;margin-top:10px}
.ib-tog i{width:26px;height:26px;border-radius:8px;border:2px solid var(--line);flex:none;display:grid;place-items:center;font-style:normal;color:#fff;font-weight:900}.ib-tog.on i{background:var(--sage);border-color:var(--sage)}
.ib-tog b{display:block;font-weight:700;font-size:15px;line-height:1.4}.ib-tog small{color:var(--mut);font-weight:700}
.ib-res2{text-align:center;padding:10px 0 4px}.ib-res2 i{font-style:normal;font-size:56px;display:block}.ib-res2 b{font-size:56px;font-weight:900;line-height:1}.ib-res2 b small{font-size:20px;color:var(--mut)}.ib-res2 span{display:block;font-weight:800;color:var(--mut)}
.ib-money{margin-top:10px;background:#fff;border-radius:14px;padding:6px 12px}.ib-money div{display:flex;justify-content:space-between;gap:10px;padding:6px 0;font-size:15px}.ib-money span{color:var(--mut)}.ib-money .g b{color:var(--sage);font-size:18px}.ib-money .r b{color:var(--red);font-size:18px}
.ib-cmp{display:grid;gap:8px;margin-top:6px}.ib-cmp>div{background:var(--card);border-radius:18px;box-shadow:var(--sh);padding:12px 14px;font-size:15px}.ib-cmp p{margin:6px 0}.ib-cmp small{color:var(--mut)}.ib-cmp .mi{outline:2px solid var(--red)}.ib-cmp .tr{opacity:.8;background:#f4f1ec}.ib-cmp .r,.r{color:var(--red);font-weight:800}
.ib-sc div{display:grid;grid-template-columns:minmax(0,1fr) 80px 44px;gap:8px;align-items:center;padding:5px 0;font-size:14px}.ib-sc i{height:8px;border-radius:4px;background:var(--line);overflow:hidden}.ib-sc em{display:block;height:100%;background:var(--ocra,#e39b2d)}.ib-sc b{text-align:right}
.ib-refs{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;align-items:center}.ib-refs small{width:100%;color:var(--mut);font-weight:800}
.ib-ref{background:#e7eef8;color:#3d5f91;border-radius:999px;padding:8px 12px;font-weight:800;font-size:13px;text-align:left}
.ip-go:disabled{pointer-events:none}
`;document.head.appendChild(st);

/* ---------- calcolatore ---------- */
const PRE={
 pitt:{n:'Tinteggiatura interna',mq:100,mat:1.4,resa:10,noli:0.3,pa:'pitt',note:'Pittura lavabile circa 0,2 L/m² per due mani (un secchio da 14 L fa circa 70 m²), più fissativo e nastro. Un imbianchino fa circa 8–12 m²/ora.'},
 into:{n:'Intonaco civile interno',mq:60,mat:4,resa:2.5,noli:0.5,pa:'into',note:'Intonaco premiscelato: circa 13–15 kg/m² per 1 cm di spessore, quindi un sacco da 25 kg fa circa 1,5–2 m². Circa 15–25 m² al giorno per operaio.'},
 posa:{n:'Posa pavimento (solo posa)',mq:50,mat:4,resa:3,noli:0.5,pa:'posap',note:'Collante C2TE circa 4–5 kg/m² (un sacco da 25 kg fa circa 5–6 m²), più fugante e distanziatori. Un posatore esperto fa circa 20–30 m² al giorno.'},
 quarzo:{n:'Pittura facciata al quarzo',mq:300,mat:2.2,resa:6,noli:0.5,pa:'quarzo',note:'Due mani di quarzo circa 0,25 L/m². Fissativo e ponteggio sono voci a parte, come nei preventivi di papà.'},
 ras:{n:'Rasatura pareti',mq:60,mat:2.5,resa:5,noli:0.3,pa:null,note:'Rasante circa 1,2–1,5 kg/m² per ogni mm, più primer. A mano circa 4–6 m²/ora per due mani.'}
};
let C=KS.get('calc',{pre:'pitt',mq:100,mat:1.4,resa:10,noli:0.3,ora:ORA,op:2,sg:15,ut:10});
const calcOut=()=>{const mo=C.ora/C.resa,cd=C.mat+mo+C.noli,sg=cd*C.sg/100,ut=(cd+sg)*C.ut/100,pr=cd+sg+ut,ore=C.mq/C.resa;return{mo,cd,sg,ut,pr,tot:pr*C.mq,iva:pr*C.mq*1.1,ore,gg:ore/8/Math.max(1,C.op),mg:(sg+ut)*C.mq}};

/* ---------- pagine ---------- */
let OV=null,stack=[];
function open(fn){if(!OV){OV=document.createElement('div');OV.className='ip-ov';OV.setAttribute('role','dialog');OV.setAttribute('aria-modal','true');
 OV.innerHTML=`<div class="ip-top"><button class="ib-back" data-ib="back" aria-label="Indietro">←</button><div class="ib-tt" id="ibT"></div><button class="ib-back" data-ib="x" aria-label="Chiudi">✕</button></div><div class="ip-body"><div class="ip-in" id="ibB"></div></div>`;
 document.body.appendChild(OV);const t=document.querySelector('.tabs');if(t)t.style.display='none';OV.addEventListener('click',click);OV.addEventListener('change',change)}
 stack.push(fn);draw()}
function draw(still){const [t,h]=stack[stack.length-1]();OV.querySelector('#ibT').textContent=t;const B=OV.querySelector('#ibB');B.innerHTML=h;if(still){B.style.animation='none';return}B.style.animation='none';void B.offsetWidth;B.style.animation='';OV.querySelector('.ip-body').scrollTop=0}
function close(){if(OV){OV.remove();OV=null}stack=[];const t=document.querySelector('.tabs');if(t)t.style.display='flex'}
const back=()=>{stack.pop();stack.length?draw():close()};
const row=(k,v,b,s)=>`<button class="ib-row" data-${k}="${v}"><div><b>${b}</b><small>${s}</small></div><span>›</span></button>`;

const pgPrezzi=()=>{const o=calcOut(),pr=PRE[C.pre],pp=pr&&pr.pa?papa(pr.pa):null;
 return ['Capire i prezzi al m²',`<h1 class="ip-t">Cosa c'è dentro "8 €/m²"</h1>
 <p class="ib-sub">Nel listino di papà la tinteggiatura interna costa ${pp&&pr.pa==='pitt'?pp.p:8} €/m². Il cliente vede solo quel numero. Tu devi sapere da cosa è fatto, perché è lì che decidi se guadagni o ci rimetti.</p>
 <div class="ib-blk"><h4>OGNI PREZZO È FATTO DI 5 PEZZI</h4>
 <div class="ib-stack"><div style="flex:1.3;background:#e8e2d9"><b>Materiali</b></div><div style="flex:2;background:#ffd9cf"><b>Manodopera</b></div><div style="flex:.5;background:#eee"><b>Noli</b></div><div style="flex:.8;background:#dbe8f6"><b>Spese gen.</b></div><div style="flex:.7;background:#d6efdf"><b>Utile</b></div></div>
 <ol><li><b>Materiali</b>: quanto prodotto serve per coprire 1 m², moltiplicato per il prezzo. Il consumo è scritto sulla scheda tecnica, per esempio "1 litro ogni 10 m²".</li>
 <li><b>Manodopera</b>: costo di un'ora di operaio ÷ m² che fa in un'ora. Un operaio costa all'impresa circa ${mo1?mo1.p:27} €/ora (comune) o ${mo3?mo3.p:33} €/ora (specializzato), contributi compresi. Se fa 10 m² in un'ora, la manodopera costa circa 3 €/m².</li>
 <li><b>Noli e attrezzi</b>: macchine, teli, nastro, dischi, consumo degli attrezzi.</li>
 <li><b>Spese generali</b> (13–15%): furgone, carburante, ufficio, commercialista, assicurazione, ore di sopralluogo e preventivi non pagati.</li>
 <li><b>Utile</b> (circa il 10%): il guadagno vero dell'impresa, quello che resta dopo aver pagato tutto.</li></ol></div>
 <div class="ib-tip">💡 Regola veloce: <b>prezzo ≈ costo vivo × 1,265</b>. Il costo vivo è materiali + manodopera + noli; poi si aggiunge il 15% di spese generali e il 10% di utile.</div>
 <h2 class="ib-h2">Come si misura un lavoro</h2>
 <div class="ib-blk"><ul>
 <li><b>m²</b> (metro quadro) per pareti, soffitti, pavimenti e facciate: base × altezza. Una stanza 4×5 m alta 2,70 m ha <b>48,6 m² di pareti</b> (2×(4+5)×2,70) e <b>20 m² di soffitto</b>.</li>
 <li><b>Porte e finestre</b>: se si tolgono o no lo dice il preventivo. Spesso si misura "<b>vuoto per pieno</b>" senza togliere le aperture piccole, perché i bordi da rifinire costano lavoro. Scrivilo sempre.</li>
 <li><b>m</b> (metro lineare) per battiscopa, frontalini, soglie, davanzali, gronde.</li>
 <li><b>m³</b> (metro cubo) per massetti spessi, demolizioni, macerie da smaltire.</li>
 <li><b>cad.</b> (a pezzo) per sanitari, porte, punti luce, punti acqua.</li>
 <li><b>a corpo</b>: un prezzo unico per tutto il lavoro, come i bagni di papà. Comodo, ma devi scrivere bene cosa comprende e cosa no.</li>
 <li><b>in economia</b>: a ore più i materiali, per i lavori imprevedibili.</li></ul></div>
 <h2 class="ib-h2">Prova il calcolatore</h2>
 <p class="sub">Scegli un lavoro: i numeri di partenza sono ricostruiti per arrivare vicino ai prezzi di papà. Cambiali e guarda come si sposta il prezzo.</p>
 <div class="ib-seg">${Object.entries(PRE).map(([k,p])=>`<button data-pre="${k}" class="${C.pre===k?'on':''}">${p.n}</button>`).join('')}</div>
 <p class="sub" style="margin-top:8px">${pr?pr.note:''}</p>
 <div class="ib-calc">${[['mq','Superficie','m²',5],['mat','Materiali per m²','€/m²',.1],['resa','Resa di un operaio','m²/ora',.5],['ora','Costo orario operaio','€/ora',1],['op','Operai in squadra','n.',1],['noli','Noli e attrezzi','€/m²',.1],['sg','Spese generali','%',1],['ut','Utile','%',1]].map(([k,l,u,s])=>`<label><span>${l}</span><div class="ib-n"><button data-cm="${k}" data-st="-${s}" aria-label="Meno">−</button><input inputmode="decimal" data-ci="${k}" value="${String(C[k]).replace('.',',')}" aria-label="${l}"><button data-cm="${k}" data-st="${s}" aria-label="Più">+</button></div><small>${u}</small></label>`).join('')}</div>
 <div class="ib-res"><div class="bg"><span>Prezzo al cliente</span><b>${eur(o.pr)}<small>/m²</small></b></div>
 <div class="rw"><div><span>Materiali</span><b>${eur(C.mat)}</b></div><div><span>Manodopera (${C.ora} € ÷ ${String(C.resa).replace('.',',')} m²/h)</span><b>${eur(o.mo)}</b></div><div><span>Noli</span><b>${eur(C.noli)}</b></div><div class="sp"><span>Costo vivo</span><b>${eur(o.cd)}</b></div><div><span>+ Spese generali ${C.sg}%</span><b>${eur(o.sg)}</b></div><div><span>+ Utile ${C.ut}%</span><b>${eur(o.ut)}</b></div></div>
 <div class="rw ft"><div><span>Totale (IVA esclusa)</span><b>${eur(o.tot)}</b></div><div><span>Con IVA 10% (casa)</span><b>${eur(o.iva)}</b></div><div><span>Ore di lavoro</span><b>${Math.round(o.ore)} h · ${o.gg.toFixed(1).replace('.',',')} giorni con ${C.op} operai</b></div><div class="g"><span>Spese generali + utile</span><b>${eur(o.mg)}</b></div>
 ${pp?`<div><span>Papà fa pagare (${esc(pp.f)})</span><b>${eur(pp.p)}/m²</b></div>`:''}</div></div>
 ${pp?`<div class="ib-tip">${Math.abs(o.pr-pp.p)/pp.p<0.15?'✅ Il calcolo è vicino al prezzo di papà: adesso sai da cosa è fatto.':o.pr<pp.p?`Papà chiede ${eur(pp.p-o.pr)} in più al m². Di solito è la preparazione (spostare e proteggere, stuccare, pulire), che nel calcolo non c'è. Chiedigli cosa include.`:`Il calcolo supera il prezzo di papà di ${eur(o.pr-pp.p)} al m²: o lui ha una resa più alta (squadra veloce, macchine), o compra i materiali a meno. Chiediglielo.`}</div>`:''}
 <div class="ib-tip">⚠️ Consumi e rese sono indicativi. Il costo orario vero dell'impresa e i prezzi di acquisto dei materiali chiedili a papà.</div>`]};

const pgMatList=()=>['Materiali spiegati',`<h1 class="ip-t">Cos'è, a cosa serve, quando no</h1><p class="ib-sub">Collanti, rasanti, fissativi, malte: tocca un materiale. Per prodotti precisi e quantità c'è il Prontuario.</p>
 ${IMP_MAT.map((g,gi)=>`<h2 class="ib-h2">${g.g}</h2>${g.items.map((m,mi)=>row('mat',gi+'-'+mi,m.n,m.s)).join('')}`).join('')}`];
const pgMat=k=>()=>{const[g,i]=k.split('-').map(Number),m=IMP_MAT[g].items[i];return[m.n,`<div class="ip-lab">${IMP_MAT[g].g}</div><h1 class="ip-t">${m.n}</h1><p class="ib-sub">${m.d}</p>
 <div class="ib-blk ok"><h4>QUANDO E COME SI USA</h4><ul>${m.use.map(x=>`<li>${x}</li>`).join('')}</ul></div>
 <div class="ib-blk no"><h4>⚠ L'ERRORE DA NON FARE</h4>${m.no}</div><div class="ib-blk"><h4>COME SI COMPRA</h4>${m.buy}</div>`]};

const pgLavList=()=>['Come si fa',`<h1 class="ip-t">Le lavorazioni, passo per passo</h1><p class="ib-sub">Fasi, materiali, attrezzi, tempi e l'errore che costa soldi.</p>${IMP_LAV.map((l,i)=>row('lav',i,l.n,'⏱ '+l.t)).join('')}`];
const pgLav=i=>()=>{const l=IMP_LAV[i];return[l.n,`<h1 class="ip-t">${l.n}</h1><p class="sub">⏱ ${l.t}</p>
 <div class="ib-blk"><h4>LE FASI</h4><ol>${l.f.map(x=>`<li>${x}</li>`).join('')}</ol></div>
 <div class="ib-blk ok"><h4>MATERIALI</h4>${l.m}</div><div class="ib-blk"><h4>ATTREZZI</h4>${l.a}</div><div class="ib-blk no"><h4>⚠ L'ERRORE CHE COSTA</h4>${l.e}</div>`]};

const pgProbList=()=>['Sintomo → soluzione',`<h1 class="ip-t">Cosa vedi, perché succede, cosa usi</h1><p class="ib-sub">La versione semplice: capisci il problema in due minuti. Per marche e quantità apri il Prontuario.</p>${IMP_PROB.map((p,i)=>row('pr',i,p.n,p.c.split(':')[0])).join('')}`];
const pgProb=i=>()=>{const p=IMP_PROB[i];return[p.n,`<h1 class="ip-t">${p.n}</h1>
 <div class="ib-blk"><h4>COME LO RICONOSCI</h4>${p.r}</div><div class="ib-blk"><h4>PERCHÉ SUCCEDE</h4>${p.c}</div>
 <div class="ib-blk ok"><h4>COSA FARE</h4><ol>${p.s.map(x=>`<li>${x}</li>`).join('')}</ol></div>
 <div class="ib-vr"><div><b>✅ Materiale giusto</b><br>${p.ok}</div><div><b>❌ Errore classico</b><br>${p.ko}</div></div>`]};

const CHK=['Titolo edilizio presentato, o confermato che è edilizia libera','Contratto firmato e acconto incassato','POS pronto; notifica preliminare se lavorano più imprese','Patente a crediti, DURC e assicurazione in regola','Suolo pubblico e PiMUS se c\'è il ponteggio','Cartello di cantiere esposto','Cassone e smaltimento delle macerie organizzati','Foto dello stato iniziale','Vicini e amministratore avvisati'];
let chk=KS.get('chk',{});
const pgPermList=()=>['Permessi e obblighi',`<h1 class="ip-t">Le regole del cantiere a Cagliari</h1><p class="ib-sub">Pratiche, ponteggio, sicurezza, macerie, fisco. Le norme cambiano: prima di ogni cantiere ricontrolla con il tecnico.</p>${IMP_PERM.map((p,i)=>row('pe',i,p.n,p.p.length+' cose da sapere')).join('')}
 <h2 class="ib-h2">Checklist: prima di aprire un cantiere</h2><div class="ib-blk"><ul class="ib-chk">${CHK.map((x,i)=>`<li><button data-ck="${i}" class="${chk[i]?'on':''}" aria-label="Fatto">${chk[i]?'✓':''}</button>${x}</li>`).join('')}</ul><button class="ip-mini" data-ckr>Azzera per un nuovo cantiere</button></div>`];
const pgPerm=i=>()=>{const p=IMP_PERM[i];return[p.n,`<h1 class="ip-t">${p.n}</h1><div class="ib-blk"><ul>${p.p.map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="ib-blk pa"><h4>DA IMPRESARIO</h4>${p.t}</div>`]};

const pgTruc=()=>['Trucchi del mestiere',`<h1 class="ip-t">Dove si guadagna (e dove no)</h1><p class="ib-sub">Il margine non si fa risparmiando sui materiali che non si vedono: si fa organizzando bene, comprando bene e facendo pagare tutto quello che fai.</p>
 ${IMP_TRUC.map(g=>`<h2 class="ib-h2">${g.g}</h2>${g.items.map(([t,d])=>`<div class="ib-blk"><b>${t}</b><div style="margin-top:4px;color:#5b5868">${d}</div></div>`).join('')}`).join('')}`];

/* ---------- eventi ---------- */
function click(e){const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(simClick(b))return;
 if(d.ib==='back')return back();if(d.ib==='x')return close();
 if(d.mat!==undefined)return open(pgMat(d.mat));if(d.lav!==undefined)return open(pgLav(+d.lav));if(d.pr!==undefined)return open(pgProb(+d.pr));if(d.pe!==undefined)return open(pgPerm(+d.pe));
 if(d.pre){const p=PRE[d.pre];Object.assign(C,{pre:d.pre,mq:p.mq,mat:p.mat,resa:p.resa,noli:p.noli});KS.set('calc',C);return redraw()}
 if(d.cm){const k=d.cm;C[k]=Math.round((C[k]+ +d.st)*10)/10;if(k==='resa')C.resa=Math.max(.5,C.resa);if(k==='op')C.op=Math.max(1,Math.round(C.op));C[k]=Math.max(0,C[k]);KS.set('calc',C);return redraw()}
 if(d.ck!==undefined){chk[d.ck]=!chk[d.ck];KS.set('chk',chk);return redraw()}if(d.ckr!==undefined){chk={};KS.set('chk',chk);return redraw()}}
function change(e){if(simChange(e))return;const i=e.target.closest('[data-ci]');if(!i)return;const v=parseFloat(i.value.replace(',','.'));if(!isNaN(v)&&v>=0){C[i.dataset.ci]=v;if(i.dataset.ci==='resa')C.resa=Math.max(.5,v);KS.set('calc',C)}redraw()}
function redraw(){const y=OV.querySelector('.ip-body').scrollTop;draw(1);OV.querySelector('.ip-body').scrollTop=y}


/* ================= SIMULAZIONE DI SOPRALLUOGO ================= */
const pp=id=>{const p=papa(id);return p?p.p:0};
const SIMS=[
{id:'facciata',ic:'🏢',t:'La facciata del condominio',d:'Calcinacci dai balconi, facciata da rifare. Il lavoro più tipico di papà.',budget:40,
 call:'Chiama l\'amministratore di un condominio a Cagliari: "Dai balconi cadono pezzi di cemento sul marciapiede, i condomini sono preoccupati. Vorremmo rifare tutta la facciata su strada: ci fa un preventivo?" La palazzina ha piano terra più tre piani, con due balconi per piano sulla facciata.',
 base:['Facciata su strada: piano terra + 3 piani, 2 balconi per piano (6 in tutto).','Dalla strada vedi 2 frontalini con il ferro a vista.'],
 checks:[
  {id:'mis',n:'Misura la facciata con il laser',min:5,key:1,r:'Larghezza 14 m, altezza 12 m. Superficie "vuoto per pieno": 14 × 12 = 168 m².',meas:'Facciata: 14 m × 12 m = 168 m² (vuoto per pieno).'},
  {id:'balc',n:'Guarda da vicino tutti i balconi (entri dai condomini)',min:15,key:1,r:'Non sono 2: su 5 balconi su 6 i ferri dei frontalini sono arrugginiti e il calcestruzzo suona vuoto. Solo uno è sano.',meas:'Balconi da ripristinare: 5 su 6.'},
  {id:'batt',n:'Batti l\'intonaco dove arrivi',min:10,key:1,r:'Circa il 15% suona vuoto, soprattutto sotto i balconi. Sono ripristini normali: rientrano nel prezzo della facciata di papà. Se fosse oltre il 30%, servirebbe una voce a parte.',meas:'Intonaco vuoto: circa 15%, ripristini normali.'},
  {id:'marc',n:'Guarda il marciapiede sotto la facciata',min:5,key:1,r:'Il ponteggio occuperà il marciapiede pubblico: serve la concessione di suolo pubblico del Comune e il canone. Va chiesta prima di montare.',meas:'Ponteggio su suolo pubblico: serve la concessione.'},
  {id:'amm',n:'Chiedi all\'amministratore delibera e colore',min:5,key:1,r:'La delibera c\'è. Vogliono lo stesso colore di adesso e la zona non è vincolata: è manutenzione, non serve un permesso particolare.',meas:'Delibera ok, stesso colore, zona non vincolata.'},
  {id:'app',n:'Entra negli appartamenti a guardare i soffitti',min:15,key:0,r:'Nessuna infiltrazione dentro casa. Informazione utile, ma ci hai messo un quarto d\'ora.'},
  {id:'tet',n:'Sali a controllare il tetto',min:10,key:0,r:'Il tetto è in buono stato: non c\'entra con questo lavoro.'},
  {id:'gro',n:'Guarda gronde e pluviali',min:5,key:0,r:'Un pluviale è rotto e bagna la facciata. Lo segnali nel preventivo come lavoro del lattoniere, da fare prima della pittura.'}],
 diag:[
  {q:'Perché cadono pezzi di cemento dai balconi?',o:['I ferri arrugginiscono, si gonfiano e fanno saltare il copriferro','Il gelo spacca il calcestruzzo','Il balcone è sovraccarico'],a:0,w:'La ruggine occupa più spazio del ferro e spacca il calcestruzzo. Si ripara con: demolizione fino al sano → pulizia dei ferri → passivante → malta R4.',ref:['mat','0-5']},
  {q:'L\'intonaco vuoto è circa il 15%. Cosa fai?',o:['Ripristini solo le parti vuote (è compreso nella voce facciata)','Demolisci tutto l’intonaco','Lo consolidi con il fissativo e pitturi'],a:0,w:'Si demolisce solo dove suona vuoto e si ripristina. Pitturare sopra un intonaco vuoto vuol dire che tra un anno cade, con la tua firma sopra.',ref:['prob',2]},
  {q:'Che pratiche servono?',o:['Suolo pubblico per il ponteggio; stesso colore in zona non vincolata = manutenzione','Permesso di costruire','CILA, e niente per il ponteggio'],a:0,w:'Rifare la facciata uguale è manutenzione. Ma il ponteggio sul marciapiede richiede la concessione di suolo pubblico, e il PiMUS.',ref:['perm',2]}],
 voci:[
  {id:'pont',n:'Ponteggio di facciata (montaggio, nolo, smontaggio)',u:'m²',need:1,q:208,p:pp('pont'),how:'Il ponteggio si misura sulla sua superficie: 1 m in più per lato e 1 m sopra il tetto → (14+2) × (12+1) = 208 m².'},
  {id:'facc',n:'Facciata: ripristini + fissativo + quarzo due mani',u:'m²',need:1,q:168,p:pp('facc'),how:'Superficie della facciata vuoto per pieno: 14 × 12 = 168 m².'},
  {id:'balc',n:'Ripristino frontalini e cemento armato di un balcone',u:'balconi',need:1,q:5,p:pp('balc'),how:'Quelli che hai trovato rovinati da vicino: 5. Chi guarda solo dalla strada ne conta 2.',dep:'balc'},
  {id:'sicur',n:'Oneri della sicurezza (POS, recinzioni, segnaletica)',u:'a corpo',need:1,q:1,p:pp('sicur'),how:'Una voce a corpo in ogni cantiere: sono costi veri e vanno pagati.'},
  {id:'capp',n:'Cappotto termico su tutta la facciata',u:'m²',need:0,why:'Nessuno l\'ha chiesto e serve un progetto: proporlo come idea va bene, metterlo nel prezzo no.'},
  {id:'demtot',n:'Demolizione totale dell\'intonaco',u:'m²',need:0,why:'Solo il 15% è vuoto: demolire tutto è lavoro inutile che il cliente non capisce.'},
  {id:'guai',n:'Rifacimento guaina del tetto',u:'m²',need:0,why:'Il tetto è sano e non c\'entra con la facciata.'},
  {id:'pint',n:'Tinteggiatura interna degli appartamenti',u:'m²',need:0,why:'Dentro casa non ci sono danni.'}],
 lessons:['Guardare da vicino vale migliaia di euro: dalla strada i balconi rotti erano 2, in realtà 5.','Il ponteggio si misura sulla sua superficie, non su quella della facciata.','Sul suolo pubblico ci vuole la concessione prima di montare: altrimenti multa e cantiere fermo.'],
 refs:[['lav',3],['lav',4],['perm',2]]},

{id:'lastrico',ic:'🌧️',t:'Piove in casa all\'ultimo piano',d:'Lastrico solare condominiale, guaina vecchia, soffitto macchiato.',budget:40,
 call:'Ti chiama una signora che abita all\'ultimo piano: "Ogni volta che piove mi compare una macchia sul soffitto della camera, e adesso l\'intonaco si sfoglia. Sopra c\'è la terrazza del condominio. L\'amministratore dice di chiamare un\'impresa."',
 base:['Lastrico solare condominiale sopra l\'ultimo piano, accesso dal vano scala.','La guaina è degli anni \'90, grigia e crepata.'],
 checks:[
  {id:'mis',n:'Sali sul lastrico e misuralo',min:10,key:1,r:'20 m × 15 m = 300 m². Perimetro 70 m, con il parapetto alto 1 m.',meas:'Lastrico: 20 × 15 = 300 m²; perimetro 70 m.'},
  {id:'alza',n:'Alza la guaina in un punto',min:5,key:1,r:'Si stacca con le mani, ha bolle ovunque e sotto il massetto è bagnato. Non si può mettere la nuova sopra: va tolta tutta.',meas:'Guaina vecchia staccata: va demolita tutta.'},
  {id:'scar',n:'Controlla gli scarichi (bocchettoni)',min:5,key:1,r:'2 bocchettoni su 4 sono intasati da foglie e terra: l\'acqua ristagna. Con la guaina nuova si mettono bocchettoni nuovi.',meas:'Scarichi: 2 su 4 intasati.'},
  {id:'cam',n:'Entra nella camera della signora',min:10,key:1,r:'Soffitto 4 × 4 = 16 m², macchiato. Circa 6 m² di intonaco si sfogliano e vanno rifatti.',meas:'Camera: soffitto 16 m², intonaco da rifare 6 m².'},
  {id:'sic',n:'Controlla parapetti e lucernari',min:5,key:1,r:'Parapetto ok, ma ci sono 2 lucernari senza protezione: rischio di caduta. Servono protezioni: sono oneri della sicurezza.',meas:'Lucernari da proteggere: oneri della sicurezza.'},
  {id:'fac',n:'Guarda la facciata',min:10,key:0,r:'Qualche crepa, ma non c\'entra con l\'infiltrazione dall\'alto.'},
  {id:'cont',n:'Controlla il contatore dell\'acqua',min:5,key:0,r:'Non gira: non è una perdita di tubi, l\'acqua viene dalla pioggia.'}],
 diag:[
  {q:'Da dove entra l\'acqua?',o:['Guaina vecchia e crepata, con gli scarichi intasati','Condensa nella camera','Un tubo rotto'],a:0,w:'Compare solo quando piove ed è sotto il lastrico: è la copertura. Il contatore fermo esclude un tubo.',ref:['prob',6]},
  {q:'Puoi saldare la guaina nuova sopra la vecchia?',o:['No: se è staccata e sotto è bagnato, va tolta tutta','Sì, basta dare il primer','Sì, se metti una guaina più spessa'],a:0,w:'Sopra una guaina staccata e un massetto bagnato la nuova si gonfia a bolle e dura poco.',ref:['mat','2-3']},
  {q:'Quando ripari il soffitto della signora?',o:['Dopo la guaina, quando il soffitto è asciutto','Subito, così la signora è contenta','Insieme alla guaina, lo stesso giorno'],a:0,w:'Se ripari prima di fermare l\'acqua, rifai tutto. Prima la causa, poi i danni.',ref:['prob',2]}],
 voci:[
  {id:'guainad',n:'Demolizione e smaltimento della vecchia guaina',u:'m²',need:1,q:300,p:pp('guainad'),how:'Tutto il lastrico: 20 × 15 = 300 m².',dep:'alza'},
  {id:'guaina',n:'Guaina 4 mm in poliestere saldata su primer',u:'m²',need:1,q:314,p:pp('guaina'),how:'300 m² più i risvolti sui parapetti: 70 m × 0,20 m = 14 m² → 314 m².'},
  {id:'into',n:'Intonaco civile sul soffitto della camera',u:'m²',need:1,q:6,p:pp('into'),how:'Solo la parte che si sfoglia: 6 m².',dep:'cam'},
  {id:'pitt',n:'Tinteggiatura del soffitto della camera',u:'m²',need:1,q:16,p:pp('pitt'),how:'Tutto il soffitto, così non si vedono le riprese: 4 × 4 = 16 m².',dep:'cam'},
  {id:'sicur',n:'Oneri della sicurezza (protezioni, linea vita provvisoria)',u:'a corpo',need:1,q:1,p:pp('sicur'),how:'Lavoro in quota con lucernari scoperti: le protezioni si pagano.'},
  {id:'pont',n:'Ponteggio di facciata',u:'m²',need:0,why:'Si sale dal vano scala: il ponteggio di facciata non serve.'},
  {id:'muffa',n:'Pittura antimuffa in tutto l\'appartamento',u:'m²',need:0,why:'Non è condensa: la muffa non c\'entra, il problema è l\'acqua dal tetto.'},
  {id:'capp',n:'Cappotto termico',u:'m²',need:0,why:'Non risolve un\'infiltrazione dall\'alto.'}],
 lessons:['Alzare un pezzo di guaina ti dice se puoi sovrapporre o devi demolire: 2.400 € di differenza.','I risvolti sui parapetti sono metri quadri veri di guaina: chi li dimentica li regala.','Prima si ferma l\'acqua, poi si riparano i danni dentro casa.'],
 refs:[['mat','2-3'],['prob',6],['perm',3]]},

{id:'bilocale',ic:'🏠',t:'Rinfrescare un bilocale da affittare',d:'Pittura, pavimento nuovo, piccoli ripristini: il lavoro "facile" dove si sbaglia di più.',budget:30,
 call:'Un proprietario vuole affittare il suo bilocale: "Mi serve rinfrescarlo: pittura dappertutto e pavimento nuovo, le piastrelle le compro io. Lo voglio pronto in due settimane."',
 base:['Bilocale: soggiorno con angolo cottura e una camera. Il bagno non si tocca.','Altezza dei soffitti 2,70 m, 2 porte interne.'],
 checks:[
  {id:'mis',n:'Misura le stanze con il laser',min:10,key:1,r:'Soggiorno 5 × 4 m, camera 4 × 3,5 m, altezza 2,70 m.',meas:'Soggiorno 5 × 4 m; camera 4 × 3,5 m; h 2,70 m.'},
  {id:'pav',n:'Batti il pavimento',min:5,key:1,r:'Molte piastrelle suonano vuote e alcune sono crepate: posare sopra è un rischio. Il vecchio pavimento va tolto. Da una piastrella rotta vedi che il massetto sotto è sano.',meas:'Pavimento vecchio: va rimosso; massetto sano.'},
  {id:'par',n:'Batti le pareti e guarda le crepe',min:5,key:1,r:'Nella camera c\'è una parete con crepe sottili a ragnatela e intonaco vuoto per circa 6 m². Sono crepe dell\'intonaco, non strutturali.',meas:'Camera: 6 m² di intonaco da ripristinare.'},
  {id:'muf',n:'Cerca muffa e umidità',min:5,key:1,r:'Niente muffa e niente umidità: basta pittura normale, non serve l\'antimuffa.',meas:'Niente muffa.'},
  {id:'ele',n:'Apri il quadro elettrico',min:10,key:0,r:'Impianto recente e a norma: non si tocca.'},
  {id:'inf',n:'Guarda gli infissi',min:5,key:0,r:'Vecchi ma funzionanti: non fanno parte del lavoro.'}],
 diag:[
  {q:'Le piastrelle suonano vuote: posi il nuovo pavimento sopra?',o:['No: le tolgo e poso sul massetto sano','Sì, con collante C2','Sì, dopo un primer aggrappante'],a:0,w:'Sopra un pavimento che si stacca, il nuovo si stacca con lui. Rimozione e posa sul massetto sano, con collante C2.',ref:['prob',7]},
  {q:'Crepe sottili a ragnatela: cosa sono?',o:['Crepe dell’intonaco: si ripristina e si rasa con la rete','Crepe strutturali: chiamo l’ingegnere','Crepe da umidità: intonaco deumidificante'],a:0,w:'Le crepe a ragnatela sono nell\'intonaco. Quelle diagonali, larghe o passanti sono quelle che fanno chiamare un tecnico.',ref:['prob',3]},
  {q:'Il cliente compra le piastrelle. Cosa scrivi nel preventivo?',o:['"Posa in opera, fornitura delle piastrelle a carico del committente"','"Fornitura e posa in opera" con le piastrelle a parte','Solo il prezzo al m², il resto a voce'],a:0,w:'Scrivere chi fornisce cosa evita discussioni su sfridi, colori e ritardi di consegna.',ref:['truc',0]}],
 voci:[
  {id:'pitt',n:'Tinteggiatura pareti e soffitti (lavabile)',u:'m²',need:1,q:123,p:pp('pitt'),how:'Pareti soggiorno 2×(5+4)×2,7 = 48,6 + soffitto 20; pareti camera 2×(4+3,5)×2,7 = 40,5 + soffitto 14 → 123 m² (vuoto per pieno).'},
  {id:'rimriv',n:'Rimozione delle piastrelle esistenti',u:'m²',need:1,q:34,p:pp('rimriv'),how:'Pavimento: 5×4 + 4×3,5 = 34 m².',dep:'pav'},
  {id:'posap',n:'Posa del pavimento nuovo con colla (solo posa)',u:'m²',need:1,q:34,p:pp('posap'),how:'34 m².'},
  {id:'batt',n:'Posa del battiscopa',u:'m',need:1,q:31,p:pp('batt'),how:'Perimetri 18 + 15 = 33 m, meno le 2 porte (circa 1,6 m) → 31 m.'},
  {id:'into',n:'Ripristino intonaco sulla parete con le crepe',u:'m²',need:1,q:6,p:pp('into'),how:'Quelli che suonano vuoti: 6 m².',dep:'par'},
  {id:'cart',n:'Controsoffitto in cartongesso',u:'m²',need:0,why:'Nessuno l\'ha chiesto e allunga i tempi.'},
  {id:'mass',n:'Massetto nuovo in tutta la casa',u:'m²',need:0,why:'Il massetto è sano: rifarlo costa e fa perdere una settimana di asciugatura.'},
  {id:'muffa',n:'Trattamento antimuffa',u:'m²',need:0,why:'Non c\'è muffa.'}],
 lessons:['Battere il pavimento decide se è un lavoro da 580 € o da 1.260 €.','Le pareti si contano come perimetro × altezza: è lì che chi sbaglia le misure perde soldi.','"Fornitura a carico del committente": scrivi sempre chi compra cosa.'],
 refs:[['lav',0],['lav',5],['mat','2-0']]}
];
let SB=KS.get('simBest',{}),SIM=null;
const simTotP=s=>s.voci.filter(v=>v.need).reduce((a,v)=>a+v.q*v.p,0);
const ref=(t,i)=>{const L={mat:k=>IMP_MAT[+k.split('-')[0]].items[+k.split('-')[1]].n,prob:k=>IMP_PROB[k].n,lav:k=>IMP_LAV[k].n,perm:k=>IMP_PERM[k].n,truc:k=>'Trucchi del mestiere'};return `<button class="ib-ref" data-ibref="${t}|${i}">📖 ${L[t](i)}</button>`};
function openRef(s){const[t,i]=s.split('|');const P={mat:pgMat,prob:k=>pgProb(+k),lav:k=>pgLav(+k),perm:k=>pgPerm(+k),truc:()=>pgTruc};open(t==='truc'?pgTruc:P[t](i))}

const pgSimList=()=>['Simulazione di sopralluogo',`<h1 class="ip-t">Fai il sopralluogo, scrivi il preventivo</h1>
 <p class="ib-sub">Un cliente ti chiama. Hai poco tempo per controllare, poi devi capire il problema, scegliere le voci, misurare e dare un prezzo. Alla fine confronti il tuo preventivo con quello che avrebbe fatto papà, e scopri se avresti guadagnato o perso soldi.</p>
 ${SIMS.map((s,i)=>`<button class="ib-sim" data-sim="${i}"><i>${s.ic}</i><div><b>${s.t}</b><small>${s.d}</small>${SB[s.id]!=null?`<em>Record: ${SB[s.id]}/100</em>`:'<em class="n">Nuovo</em>'}</div><span>›</span></button>`).join('')}
 <div class="ib-tip">I prezzi di riferimento sono quelli del listino di papà. Le situazioni sono inventate, ma sono costruite come i suoi cantieri.</div>`];

function simStart(i){const s=SIMS[i];SIM={i,s,done:{},used:0,ans:{},sel:{},q:{},p:{},cl:false,acc:true};open(pgSimCall)}
const pgSimCall=()=>{const s=SIM.s;return[s.t,`<div class="ib-step">1 / 5 · La telefonata</div><div class="ib-phone"><i>📞</i><p>${s.call}</p></div>
 <h2 class="ib-h2">Cosa sai già</h2><div class="ib-blk"><ul>${s.base.map(x=>`<li>${x}</li>`).join('')}</ul></div>
 <div class="ib-tip">⏱ Al sopralluogo hai <b>${s.budget} minuti</b>. Ogni controllo costa tempo: scegli quelli che contano davvero.</div>
 <button class="ip-go" data-go="checks">Vai al sopralluogo →</button>`]};
const pgSimChecks=()=>{const s=SIM.s,left=s.budget-SIM.used;return[s.t,`<div class="ib-step">2 / 5 · Il sopralluogo</div>
 <div class="ib-budget"><div><b>${left}</b> minuti rimasti</div><div class="ib-bar"><i style="width:${left/s.budget*100}%"></i></div></div>
 ${s.checks.map(c=>{const d=SIM.done[c.id];return `<button class="ib-chk2 ${d?'done':''}" data-ck2="${c.id}" ${d||c.min>left?'disabled':''}><div><b>${c.n}</b>${d?`<p>${c.r}</p>`:`<small>${c.min>left?'Tempo finito':c.min+' minuti'}</small>`}</div><span>${d?'✓':c.min+'′'}</span></button>`}).join('')}
 <button class="ip-go" data-go="diag">Ho finito il sopralluogo →</button>`]};
const pgSimDiag=()=>{const s=SIM.s;return[s.t,`<div class="ib-step">3 / 5 · Capire il problema</div><h1 class="ip-t">Cosa sta succedendo?</h1>
 ${s.diag.map((d,j)=>{const a=SIM.ans[j];return `<div class="ib-blk"><b>${d.q}</b><div class="ib-opts">${d.o.map((o,k)=>`<button class="ib-opt ${a!=null?(k===d.a?'ok':k===a?'no':''):''}" data-dq="${j}|${k}" ${a!=null?'disabled':''}>${o}</button>`).join('')}</div>${a!=null?`<p class="ib-why">${a===d.a?'✅ Giusto.':'❌ No.'} ${d.w}</p>`:''}</div>`}).join('')}
 ${Object.keys(SIM.ans).length===s.diag.length?'<button class="ip-go" data-go="voci">Scrivi il preventivo →</button>':'<p class="sub" style="text-align:center">Rispondi a tutte le domande per andare avanti.</p>'}`]};
const notes=()=>{const s=SIM.s,m=s.checks.filter(c=>SIM.done[c.id]&&c.meas).map(c=>c.meas);return `<div class="ib-notes"><b>📝 I tuoi appunti del sopralluogo</b><ul>${s.base.map(x=>`<li>${x}</li>`).join('')}${m.map(x=>`<li>${x}</li>`).join('')}</ul>${s.checks.filter(c=>c.key&&!SIM.done[c.id]).length?'<small>Alcune cose non le hai controllate: le misure le devi stimare.</small>':''}</div>`};
const pgSimVoci=()=>{const s=SIM.s;return[s.t,`<div class="ib-step">4 / 5 · Le voci del preventivo</div><h1 class="ip-t">Cosa metti nel preventivo?</h1>
 <p class="ib-sub">Spunta le lavorazioni che servono, poi scrivi quantità e prezzo unitario come faresti col cliente. Il listino di papà lo trovi in "Listino e parole".</p>${notes()}
 ${s.voci.map(v=>{const on=SIM.sel[v.id];return `<div class="ib-voce ${on?'on':''}"><button class="ib-vt" data-vs="${v.id}"><i>${on?'✓':''}</i><span><b>${v.n}</b><small>${v.u}</small></span></button>
 ${on?`<div class="ib-vq"><label>Quantità<input inputmode="decimal" data-vq="${v.id}" value="${SIM.q[v.id]??''}" placeholder="${v.u==='a corpo'?'1':'?'}"></label><label>Prezzo unitario €<input inputmode="decimal" data-vp="${v.id}" value="${SIM.p[v.id]??''}" placeholder="?"></label><b>${eur((+(SIM.q[v.id]||0))*(+(SIM.p[v.id]||0)))}</b></div>`:''}</div>`}).join('')}
 <button class="ip-go" data-go="prev">Vedi il preventivo →</button>`]};
const userTot=()=>SIM.s.voci.filter(v=>SIM.sel[v.id]).reduce((a,v)=>a+(+(SIM.q[v.id]||0))*(+(SIM.p[v.id]||0)),0);
const pgSimPrev=()=>{const s=SIM.s,t=userTot(),miss=s.voci.filter(v=>SIM.sel[v.id]&&(!(+SIM.q[v.id])||!(+SIM.p[v.id])));return[s.t,`<div class="ib-step">5 / 5 · Il preventivo</div>
 <div class="ib-paper"><div class="hd"><b>IMPRESA SOLLA</b><span>Preventivo lavori</span></div><p class="ob">${s.t}</p>
 ${s.voci.filter(v=>SIM.sel[v.id]).map((v,k)=>`<div class="ln"><span>(${k+1}) ${v.n}<small>${SIM.q[v.id]||'?'} ${v.u} × ${SIM.p[v.id]?eur(+SIM.p[v.id]):'?'}</small></span><b>${eur((+(SIM.q[v.id]||0))*(+(SIM.p[v.id]||0)))}</b></div>`).join('')||'<p class="sub">Nessuna voce: torna indietro e scegli le lavorazioni.</p>'}
 <div class="ln tt"><span>Totale lavori</span><b>${eur(t)}</b></div><div class="ln"><span>IVA 10%</span><b>${eur(t*.1)}</b></div><div class="ln tt"><span>Totale con IVA</span><b>${eur(t*1.1)}</b></div></div>
 ${miss.length?`<div class="ib-tip">⚠️ Mancano quantità o prezzi in ${miss.length} voci.</div>`:''}
 <h2 class="ib-h2">Le clausole</h2>
 <button class="ib-tog ${SIM.cl?'on':''}" data-tg="cl"><i>${SIM.cl?'✓':''}</i><span><b>"Le opere non visibili al sopralluogo e le quantità in più saranno contabilizzate a parte, ai prezzi di questo preventivo."</b><small>Ti protegge dalle sorprese in cantiere</small></span></button>
 <button class="ib-tog ${SIM.acc?'on':''}" data-tg="acc"><i>${SIM.acc?'✓':''}</i><span><b>Acconto del 30% all'inizio dei lavori, poi stati di avanzamento</b><small>Così non anticipi i soldi dei materiali</small></span></button>
 <button class="ip-go" data-go="res" ${miss.length||!t?'disabled style="opacity:.5"':''}>Invia al cliente →</button>`]};

function simEval(){const s=SIM.s,P=simTotP(s),cost=P/1.265,need=s.voci.filter(v=>v.need),traps=s.voci.filter(v=>!v.need&&SIM.sel[v.id]);
 const keys=s.checks.filter(c=>c.key),kDone=keys.filter(c=>SIM.done[c.id]).length;
 const dOk=s.diag.filter((d,j)=>SIM.ans[j]===d.a).length;
 let revenue=0,surpr=[],qe=[],pe=[];
 need.forEach(v=>{const sel=SIM.sel[v.id],q=sel?+SIM.q[v.id]||0:0,p=sel?+SIM.p[v.id]||0:0;
  if(sel){qe.push(Math.min(1,Math.abs(q-v.q)/v.q));pe.push(Math.min(1,Math.abs(p-v.p)/v.p))}
  const pr=p||v.p;
  if(q>=v.q)revenue+=q*p;
  else{revenue+=q*p;const miss=v.q-q;
   if(SIM.cl){revenue+=miss*pr;surpr.push({t:`${v.n}: ${sel?'servivano':'non c\'era nel preventivo, ma serviva per'} ${Math.round(miss*10)/10} ${v.u}${sel?' in più':''}.`,ok:1,eur:miss*pr})}
   else surpr.push({t:`${v.n}: ${sel?'servivano':'non c\'era nel preventivo, ma serviva per'} ${Math.round(miss*10)/10} ${v.u}${sel?' in più':''}. Senza clausola li fai gratis.`,ok:0,eur:miss*v.p/1.265})}});
 const offer=userTot(),ratio=offer/P;let outcome,profit;
 if(ratio>1.25){outcome={k:'lost',t:'Il cliente ha scelto un\'altra impresa',d:`Il tuo preventivo era del ${Math.round((ratio-1)*100)}% più caro di quello di papà. ${traps.length?'Le voci inutili hanno gonfiato il prezzo.':'Prezzi troppo alti.'}`};profit=0}
 else{profit=revenue-cost;outcome=profit>=0?{k:'ok',t:'Lavoro preso, e ci guadagni',d:'Il cliente ha accettato e i conti tornano.'}:{k:'loss',t:'Lavoro preso, ma ci rimetti',d:'Il cliente ha accettato, ma il lavoro ti costa più di quanto incassi.'}}
 if(traps.length&&ratio<=1.25)outcome.d+=` Il cliente ha chiesto perché c'erano ${traps.length===1?'una voce che non serviva':traps.length+' voci che non servivano'}: hai perso un po' di fiducia.`;
 const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:1;
 const sc={diag:Math.round(dOk/s.diag.length*30),chk:Math.round(kDone/keys.length*15),voci:Math.max(0,Math.round(need.filter(v=>SIM.sel[v.id]).length/need.length*20-5*traps.length)),qty:Math.round((1-avg(qe))*15),prz:Math.round((1-avg(pe))*10),cla:(SIM.cl?6:0)+(SIM.acc?4:0)};
 let tot=Object.values(sc).reduce((a,b)=>a+b,0);if(outcome.k==='lost')tot=Math.min(tot,60);
 return{P,cost,offer,profit,outcome,surpr,sc,tot,traps,kDone,keys:keys.length,dOk}}
const pgSimRes=()=>{const s=SIM.s,R=simEval();if(SB[s.id]==null||R.tot>SB[s.id]){SB[s.id]=R.tot;KS.set('simBest',SB)}
 const med=R.tot>=85?['🏆','Da impresario']:R.tot>=65?['🥈','Bravo capocantiere']:['🔁','Riprova: si impara così'];
 return[s.t,`<div class="ib-res2 ${R.outcome.k}"><i>${med[0]}</i><b>${R.tot}<small>/100</small></b><span>${med[1]}</span></div>
 <div class="ib-blk ${R.outcome.k==='ok'?'ok':'no'}"><h4>${R.outcome.t.toUpperCase()}</h4>${R.outcome.d}
 <div class="ib-money"><div><span>Il tuo prezzo</span><b>${eur(R.offer)}</b></div><div><span>Prezzo di papà</span><b>${eur(R.P)}</b></div><div><span>Costo vero del lavoro (stima)</span><b>${eur(R.cost)}</b></div><div class="${R.profit>=0?'g':'r'}"><span>Quanto ti resta in tasca</span><b>${R.outcome.k==='lost'?'0 € (lavoro perso)':eur(R.profit)}</b></div></div></div>
 ${R.surpr.length?`<h2 class="ib-h2">Le sorprese in cantiere</h2>${R.surpr.map(x=>`<div class="ib-blk ${x.ok?'':'no'}">${x.ok?'📄 ':'💸 '}${x.t}${x.ok?` La clausola ti fa incassare ${eur(x.eur)}, ma il cliente non è contento della sorpresa.`:` Ci perdi circa ${eur(x.eur)}.`}</div>`).join('')}`:''}
 <h2 class="ib-h2">Il preventivo di papà, voce per voce</h2>
 <div class="ib-cmp">${s.voci.filter(v=>v.need||SIM.sel[v.id]).map(v=>{const sel=SIM.sel[v.id];return `<div class="${!v.need?'tr':!sel?'mi':''}"><b>${v.n}</b>${v.need?`<p>Papà: <b>${v.q} ${v.u} × ${eur(v.p)} = ${eur(v.q*v.p)}</b><br>Tu: ${sel?`${SIM.q[v.id]} × ${eur(+SIM.p[v.id])}`:'<span class="r">non l\'hai messa</span>'}</p><small>📐 ${v.how}</small>`:`<p class="r">Non serviva. ${v.why}</p>`}</div>`}).join('')}</div>
 <h2 class="ib-h2">Il punteggio</h2><div class="ib-blk"><div class="ib-sc">${[['Capire il problema',R.sc.diag,30],['Controlli importanti fatti ('+R.kDone+'/'+R.keys+')',R.sc.chk,15],['Voci giuste',R.sc.voci,20],['Quantità',R.sc.qty,15],['Prezzi',R.sc.prz,10],['Clausole e acconto',R.sc.cla,10]].map(([l,v,m])=>`<div><span>${l}</span><i><em style="width:${v/m*100}%"></em></i><b>${v}/${m}</b></div>`).join('')}</div></div>
 <h2 class="ib-h2">Cosa porti a casa</h2><div class="ib-blk pa"><ul>${s.lessons.map(x=>`<li>${x}</li>`).join('')}</ul></div>
 <div class="ib-refs">${s.refs.map(([t,i])=>ref(t,i)).join('')}</div>
 <button class="ip-go" data-sim="${SIM.i}">Riprova questo sopralluogo</button><button class="ip-go sec" data-go="list" style="margin-top:10px">Altri sopralluoghi</button>`]};

/* ================= QUIZ DELLE BASI ================= */
const QZ=[
 {q:'Cosa vuol dire C2TE S1 su un sacco di collante?',o:['Migliorato, non scivola, tempo aperto lungo, deformabile','Migliorato, presa rapida, per esterni, 1 strato','Cementizio, tixotropico, extra bianco, spessore 1 cm'],a:0,r:['mat','2-0']},
 {q:'Su una parete di camera asciutta vuoi una superficie liscissima. Che rasante usi?',o:['A base gesso','Rasante cementizio per esterni','Stucco in pasta pronto'],a:0,r:['mat','0-3']},
 {q:'A cosa serve il fissativo?',o:['Consolida l’intonaco e fa aderire la pittura in modo uniforme','Impermeabilizza il muro','Copre le macchie di umidità'],a:0,r:['mat','1-0']},
 {q:'Muro di una casa vecchia in pietra con umidità alla base. Quale pittura?',o:['Ai silicati o alla calce, traspirante','Al quarzo','Lavabile acrilica'],a:0,r:['prob',1]},
 {q:'Un operaio ti costa 30 €/ora e fa 10 m² all\'ora. Quanto costa la manodopera al m²?',o:['3 €/m²','2,5 €/m²','4 €/m²'],a:0,r:['truc',0]},
 {q:'Stanza 4 × 5 m alta 2,70 m. Quanti m² di pareti?',o:['48,6 m²','54 m²','68,6 m² (con il soffitto)'],a:0,r:null},
 {q:'Costo vivo 10 €/m². Con spese generali 15% e utile 10%, a quanto lo vendi?',o:['Circa 12,65 €/m²','12,50 €/m²','13,50 €/m²'],a:0,r:null},
 {q:'Ferri arrugginiti in un frontalino. Primo prodotto da mettere sui ferri puliti?',o:['Passivante','Malta R4','Primer per guaina'],a:0,r:['mat','0-5']},
 {q:'Bagno nuovo: cosa va sotto le piastrelle della doccia?',o:['Guaina impermeabilizzante con bandelle negli angoli','Collante C2 a doppia spalmatura','Primer consolidante'],a:0,r:['mat','2-3']},
 {q:'In cantiere lavorate tu e un idraulico (altra ditta). Cosa diventa obbligatorio?',o:['La notifica preliminare e il coordinatore per la sicurezza','Solo il POS di ciascuna impresa','Il DURC del cliente'],a:0,r:['perm',3]},
 {q:'Vuoi portare in discarica le macerie con il tuo furgone. Cosa serve?',o:['Iscrizione all’Albo Gestori Ambientali e il formulario (FIR)','Il formulario (FIR) e basta','La bolla di trasporto e la ricevuta della discarica'],a:0,r:['perm',4]},
 {q:'Quanto dura la garanzia per i gravi difetti, per esempio le infiltrazioni?',o:['10 anni','2 anni','5 anni'],a:0,r:['perm',6]},
 {q:'Il cliente dice "già che ci sei, rifai anche lo sgabuzzino". Cosa fai?',o:['Scrivi la variante con il prezzo e la fai firmare prima','La fai e la metti in fattura alla fine','Gli dai un prezzo a voce e inizi'],a:0,r:['truc',0]},
 {q:'Intonaco vecchio che "spolvera" al tatto. Prima della pittura:',o:['Fissativo consolidante','Una mano di pittura diluita','Rasatura a gesso'],a:0,r:['mat','1-0']},
 {q:'Tramezzo nuovo in casa (non portante). Che pratica serve di solito?',o:['CILA','Nessuna pratica','SCIA'],a:0,r:['perm',0]}
];
let QS=null;
function quizStart(){QS={o:shuffle(QZ.map((_,i)=>i)).slice(0,10),k:0,ok:0,a:null};open(pgQuiz)}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pgQuiz=()=>{if(QS.k>=QS.o.length){const best=KS.get('qzBest',0);if(QS.ok>best)KS.set('qzBest',QS.ok);return['Quiz delle basi',`<div class="ib-res2 ${QS.ok>=8?'ok':'loss'}"><i>${QS.ok>=8?'🏆':'🔁'}</i><b>${QS.ok}<small>/10</small></b><span>${QS.ok>=8?'Le basi le sai':'Ripassa e riprova'}</span></div><button class="ip-go" data-go="qz">Altro giro</button>`]}
 const Q=QZ[QS.o[QS.k]];if(!QS.ord)QS.ord=shuffle(Q.o.map((_,i)=>i));
 return['Quiz delle basi',`<div class="ib-step">Domanda ${QS.k+1} di 10 · ${QS.ok} giuste</div><h1 class="ip-t">${Q.q}</h1><div class="ib-opts">${QS.ord.map(k=>`<button class="ib-opt ${QS.a!=null?(k===Q.a?'ok':k===QS.a?'no':''):''}" data-qa="${k}" ${QS.a!=null?'disabled':''}>${Q.o[k]}</button>`).join('')}</div>
 ${QS.a!=null?`<p class="ib-why">${QS.a===Q.a?'✅ Giusto!':'❌ La risposta giusta è: '+Q.o[Q.a]}</p>${Q.r?`<div class="ib-refs">${ref(Q.r[0],Q.r[1])}</div>`:''}<button class="ip-go" data-go="qn">Avanti →</button>`:''}`]};

/* ---------- collegamenti dalle lezioni ---------- */
const MODREF={1:[['truc',0],['perm',6]],2:[['lav',6],['mat','2-0'],['mat','2-3'],['mat','2-2']],3:[['lav',3],['lav',4],['mat','0-5'],['mat','1-4'],['prob',4]],4:[['mat','2-3'],['prob',6]],5:[['lav',0],['lav',1],['lav',2],['lav',5],['lav',7],['mat','0-3']],6:[['lav',6],['perm',3]],7:[['prob',3],['perm',0]],8:[['perm',0],['perm',3],['perm',6],['truc',0]]};
const chips=m=>{const r=MODREF[m];return r?`<div class="ib-refs" style="margin-top:12px"><small>Approfondisci nelle basi:</small>${r.map(([t,i])=>ref(t,i)).join('')}</div>`:''};
document.addEventListener('click',e=>{const b=e.target.closest('[data-ibref]');if(!b||(OV&&OV.contains(b)))return;e.stopPropagation();stack=[];openRef(b.dataset.ibref)},true);

function simClick(b){const d=b.dataset;
 if(d.ibref){openRef(d.ibref);return true}
 if(d.sim!==undefined){stack=[pgSimList];simStart(+d.sim);return true}
 if(d.go){const g=d.go;if(g==='checks')open(pgSimChecks);else if(g==='diag')open(pgSimDiag);else if(g==='voci')open(pgSimVoci);else if(g==='prev')open(pgSimPrev);else if(g==='res')open(pgSimRes);else if(g==='list'){stack=[];open(pgSimList)}else if(g==='qz'){stack.pop();quizStart()}else if(g==='qn'){QS.k++;QS.a=null;QS.ord=null;redraw();OV.querySelector('.ip-body').scrollTop=0}return true}
 if(d.ck2){const c=SIM.s.checks.find(x=>x.id===d.ck2);if(!SIM.done[c.id]&&SIM.used+c.min<=SIM.s.budget){SIM.done[c.id]=1;SIM.used+=c.min}redraw();return true}
 if(d.dq){const[j,k]=d.dq.split('|').map(Number);if(SIM.ans[j]==null)SIM.ans[j]=k;redraw();return true}
 if(d.vs){const v=SIM.s.voci.find(x=>x.id===d.vs);SIM.sel[v.id]=!SIM.sel[v.id];if(SIM.sel[v.id]&&v.u==='a corpo'&&SIM.q[v.id]==null)SIM.q[v.id]=1;redraw();return true}
 if(d.tg){SIM[d.tg]=!SIM[d.tg];redraw();return true}
 if(d.qa!==undefined){if(QS.a==null){QS.a=+d.qa;if(QS.a===QZ[QS.o[QS.k]].a)QS.ok++}redraw();return true}
 return false}
function simChange(e){const i=e.target.closest('[data-vq],[data-vp]');if(!i)return false;const v=parseFloat(i.value.replace(',','.'));const k=i.dataset.vq||i.dataset.vp;(i.dataset.vq?SIM.q:SIM.p)[k]=isNaN(v)?'':v;redraw();return true}


/* ---------- le basi dentro le lezioni ---------- */
const LMAP={1:[['prz',0],['truc',0],['truc',1],['truc',2]],2:[['lav',6],['mat','2-0'],['mat','2-1'],['mat','2-2'],['mat','2-3'],['lav',5]],3:[['mat','0-5'],['mat','1-4'],['lav',3],['lav',4],['prob',4],['prob',5],['mat','3-1'],['lav',8]],4:[['prob',6]],5:[['mat','0-0'],['mat','0-1'],['mat','0-3'],['mat','0-4'],['mat','1-0'],['mat','1-1'],['mat','1-2'],['lav',0],['lav',1],['lav',2],['lav',7],['mat','3-0'],['prob',7]],7:[['prob',3],['prob',2],['prob',1],['mat','0-2'],['prob',0],['mat','1-3']],8:[['perm',0],['perm',1],['perm',2],['perm',3],['perm',4],['perm',5],['perm',6]]};
function cardOf(t,k){
 if(t==='prz')return{h:'📖 Come nasce un prezzo al m²',b:`Ogni prezzo è fatto di 5 pezzi:<ol><li><b>Materiali</b>: quanto prodotto va su 1 m² (lo dice la scheda tecnica) per il prezzo.</li><li><b>Manodopera</b>: costo di un'ora di operaio ÷ m² fatti in un'ora. A ${ORA} €/ora e 10 m²/ora fa 3 €/m².</li><li><b>Noli e attrezzi</b>.</li><li><b>Spese generali</b> (13–15%): furgone, ufficio, commercialista, assicurazione, sopralluoghi.</li><li><b>Utile</b> (10%): il guadagno vero.</li></ol><p><b>Regola veloce:</b> prezzo ≈ costo vivo × 1,265.</p><p><b>Come si misura:</b> m² per pareti e pavimenti (base × altezza), m per battiscopa e frontalini, m³ per massetti e macerie, cad. per i pezzi, a corpo per un lavoro intero. Una stanza 4×5 alta 2,70 ha 48,6 m² di pareti.</p><p>Prova il calcolatore nelle Basi.</p>`};
 if(t==='mat'){const[g,i]=k.split('-').map(Number),m=IMP_MAT[g].items[i];return{h:'📖 '+m.n,b:`<p style="margin-top:0">${m.d}</p><b>Quando e come si usa</b><ul>${m.use.map(x=>`<li>${x}</li>`).join('')}</ul><p>⚠️ <b>Errore da non fare:</b> ${m.no}</p><p>🛒 ${m.buy}</p>`}}
 if(t==='lav'){const l=IMP_LAV[k];return{h:'📖 Come si fa: '+l.n.toLowerCase(),b:`<p style="margin-top:0">⏱ ${l.t}</p><ol>${l.f.map(x=>`<li>${x}</li>`).join('')}</ol><p><b>Materiali:</b> ${l.m}</p><p><b>Attrezzi:</b> ${l.a}</p><p>⚠️ <b>L'errore che costa:</b> ${l.e}</p>`}}
 if(t==='prob'){const p=IMP_PROB[k];return{h:'📖 '+p.n,b:`<p style="margin-top:0"><b>Come lo riconosci:</b> ${p.r}</p><p><b>Perché succede:</b> ${p.c}</p><b>Cosa fare</b><ol>${p.s.map(x=>`<li>${x}</li>`).join('')}</ol><p>✅ ${p.ok}<br>❌ ${p.ko}</p>`}}
 if(t==='perm'){const p=IMP_PERM[k];return{h:'📖 '+p.n,b:`<ul>${p.p.map(x=>`<li>${x}</li>`).join('')}</ul><p><b>Da impresario:</b> ${p.t}</p>`}}
 if(t==='truc'){const g=IMP_TRUC[k];return{h:'📖 '+g.g,b:g.items.map(([a,d])=>`<p><b>${a}.</b> ${d}</p>`).join('')}}}
function lcards(i){const L=(window.IMPD&&window.IMPD.L)||[],l=L[i];if(!l)return[];const items=LMAP[l.m]||[];
 const idx=L.map((x,j)=>[x,j]).filter(([x])=>x.m===l.m).map(([,j])=>j),pos=idx.indexOf(i),n=idx.length;
 return items.filter((_,q)=>q%n===pos).map(([t,k])=>cardOf(t,k))}

/* ---------- blocco nella pagina Impresa ---------- */
const TOOLS=[['🧑‍🔧','sim','Simulazione di sopralluogo','Il cliente chiama: controlla, misura, fai il prezzo. Poi il confronto con papà',pgSimList,1],['❓','quiz','Quiz delle basi','10 domande veloci',()=>{QS={o:shuffle(QZ.map((_,i)=>i)).slice(0,10),k:0,ok:0,a:null};return pgQuiz()}],['💶','prezzi','Capire i prezzi al m²','Cosa c\'è dentro un prezzo + calcolatore',pgPrezzi],['🧱','mat','Materiali spiegati','Colla, rasante, fissativo, malte…',pgMatList],['🛠️','lav','Come si fa','Rasare, intonacare, piastrelle, facciate',pgLavList],['🔍','prob','Sintomo → soluzione','Umidità, muffa, crepe, ferri',pgProbList],['📋','perm','Permessi e obblighi','Cagliari: pratiche, sicurezza, rifiuti',pgPermList],['💡','truc','Trucchi del mestiere','Dove si guadagna, dove non si risparmia',pgTruc]];
function mount(){const el=document.getElementById('ipBasi');if(!el||el.dataset.m)return;el.dataset.m=1;
 el.innerHTML=`<div class="ib-tools">${TOOLS.map(([i,k,b,s,f,big])=>`<button class="ib-t${big?' big':''}" data-bt="${k}"><i>${i}</i><div><b>${b}</b><small>${s}</small>${k==='sim'?`<em>${Object.keys(SB).length?'Record: '+Object.values(SB).reduce((a,b)=>a+b,0)+'/'+SIMS.length*100:SIMS.length+' cantieri da provare'}</em>`:''}</div></button>`).join('')}</div>`;
 el.addEventListener('click',e=>{const b=e.target.closest('[data-bt]');if(!b)return;const t=TOOLS.find(x=>x[1]===b.dataset.bt);stack=[];open(t[4])})}
const permOf=m=>[...new Set([...(LMAP[m]||[]),...(MODREF[m]||[])].filter(([t])=>t==='perm').map(([,k])=>k))];
window.IMPB={mount,chips,lcards,cardOf,permOf};mount();
}

