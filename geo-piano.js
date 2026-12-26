/* Piano di studio settimana per settimana fino agli scritti di novembre 2027.
   Riferimenti al "Nuovo Gasparrelli – Manuale del geometra", Hoepli, 23ª ed. (gennaio 2007):
   pagina stampata (es. L-197) e pagina del PDF (pdf 2291). Il manuale è del 2007: le parti di norme
   (sicurezza, urbanistica, sismica, energia, appalti, espropri, coefficienti strutturali) sono superate
   e si studiano dall'app e dai testi di legge aggiornati. */
(()=>{const D=window.GEOD;if(!D)return;
const M=(s,a,b,p,q,t)=>({k:'man',t:t,r:`${s}-${a} → ${s}-${b}`,p:`pdf ${p}–${q}`});
const A=t=>({k:'app',t});const T=(id,t)=>({k:'tr',id,t});const X=t=>({k:'adm',t});
D.PIANO={start:'2027-01-04',W:[
/* FASE 0 – partenza */
{f:0,n:`Partenza: chiudi il tirocinio, ripassa la matematica`,h:6,x:[X(`Consegna al Collegio il curriculum di fine tirocinio firmato con l'ingegnere`),X(`Compra il materiale da disegno (vedi «Il kit degli scritti»)`),M('A',37,46,47,56,`Geometria: aree e volumi`),M('A',47,54,57,64,`Trigonometria (in gon!)`),A(`Esercizi: «Da gon a gradi» e «Triangolo» finché vengono giusti`)]},
/* FASE 1 – urbanistica, edilizia, norme della casa (3 settimane) */
{f:1,n:`Le regole della casa: igiene e barriere`,h:8,x:[M('H',327,334,1391,1398,`Norme d'igiene edilizia (il DM 1975 vale ancora)`),M('H',335,352,1399,1416,`Barriere architettoniche (DM 236/89, vale ancora)`),A(`Modulo Urbanistica: schede 1–4 e domande`)]},
{f:1,n:`Titoli edilizi e paesaggio (dall'app, non dal manuale)`,h:8,x:[A(`Modulo Urbanistica: schede 5–6 (il capitolo H-353 del manuale parla ancora di DIA: saltalo)`),X(`Scarica e stampa il DPR 380/2001 aggiornato da Normattiva: è la tua prima «raccolta di leggi non commentata»`),A(`Ripasso domande sbagliate`)]},
{f:1,n:`Come è fatta una casa (prima lettura)`,h:8,x:[M('H',47,95,1111,1159,`Fabbricati civili, prima metà: tipologie, dimensioni dei locali, distribuzione`),A(`Esercizi «Dal lotto al volume» e «Verifica di una stanza»`)]},
/* FASE 2 – topografia (8 settimane) */
{f:2,n:`Topografia 1: basi e rilievo`,h:8,x:[M('L',9,18,2103,2112,`Nozioni introduttive`),M('L',19,51,2113,2145,`Il rilevamento topografico (coordinate, poligonali)`),A(`Modulo Topografia: schede 1–2; esercizio «Distanza e angolo di direzione»`)]},
{f:2,n:`Topografia 2: strumenti e misure`,h:8,x:[M('L',58,66,2152,2160,`Misura degli angoli`),M('L',67,75,2161,2169,`Misura delle distanze`),M('L',76,86,2170,2180,`Misura dei dislivelli`),A(`Esercizio «Livellazione dal mezzo»`)]},
{f:2,n:`Topografia 3: dettaglio e altimetria`,h:8,x:[M('L',87,100,2181,2194,`Rilevamento dei particolari`),M('L',101,114,2195,2208,`Rappresentazioni altimetriche e curve di livello`),A(`Modulo Topografia: schede 3–5`)]},
{f:2,n:`Topografia 4: aree e frazionamenti`,h:8,x:[M('L',197,218,2291,2312,`Agrimensura e spianamenti — capitolo chiave della seconda prova`),A(`Esercizio «Area con la formula di Gauss» (almeno 10 volte)`)]},
{f:2,n:`Prima traccia vera di seconda prova`,h:8,x:[T('15b',`Traccia 2015, seconda prova: falla a tempo (8 ore), poi controlla`),A(`Modulo Topografia: scheda 6`)]},
{f:2,n:`Topografia 5: strade`,h:8,x:[M('L',219,250,2313,2344,`Problemi topografici delle strade: curve, profili, quote rosse`),M('I',379,420,1953,1994,`Costruzioni stradali (prima parte: sezioni, movimenti di terra)`)]},
{f:2,n:`Seconda traccia vera`,h:8,x:[T('17b',`Traccia 2017, seconda prova (frazionamento + stima)`),M('L',287,303,2381,2397,`Applicazioni di topografia (esercizi svolti del manuale)`)]},
{f:2,n:`Catasto e chiusura topografia`,h:8,x:[M('L',276,286,2370,2380,`Catasto numerico`),M('L',170,196,2264,2290,`Cartografia (solo lettura veloce: all'orale c'è «produzione cartografica»)`),T('14b',`Traccia 2014, seconda prova (curve di livello e strada)`)]},
/* FASE 3 – estimo (8 settimane) */
{f:3,n:`Estimo 1: matematica finanziaria`,h:8,x:[M('G',8,16,858,866,`Matematica finanziaria`),M('A',7,36,17,46,`Tabelle (coefficienti finanziari): impara a usarle, all'esame le hai`),A(`Esercizi «Valore attuale», «Annualità», «Capitalizzazione»`)]},
{f:3,n:`Estimo 2: estimo generale`,h:8,x:[M('G',17,25,867,875,`Estimo generale: aspetti economici, procedimenti`),A(`Modulo Estimo generale: tutte le schede e le domande`)]},
{f:3,n:`Estimo 3: stimare case e aree`,h:8,x:[M('G',26,55,876,905,`Estimo civile, prima parte: fabbricati`),A(`Leggi le Linee guida ABI sulla stima (MCA): il manuale del 2007 non ne parla`)]},
{f:3,n:`Estimo 4: aree edificabili, condominio`,h:8,x:[M('G',56,85,906,935,`Estimo civile, seconda parte: aree edificabili, condominio, diritti`),A(`Modulo Estimo applicato: schede 1 e 4`)]},
{f:3,n:`Estimo 5: estimo rurale (solo il necessario)`,h:7,x:[M('G',86,110,936,960,`Estimo rurale: stima del fondo rustico, frutti pendenti, miglioramenti (salta le parti di contabilità agraria)`),T('16b',`Traccia 2016, seconda prova (frazionamento, curva, profilo)`)]},
{f:3,n:`Estimo 6: estimo legale`,h:8,x:[M('G',111,138,961,988,`Estimo legale: servitù, successioni, usufrutto, danni. Sugli espropri le cifre e le regole sono superate: usa l'app e il DPR 327/2001 aggiornato`),A(`Modulo Estimo applicato: schede 2, 3, 5, 6`)]},
{f:3,n:`Estimo 7: catasto`,h:8,x:[M('G',153,197,1003,1047,`Estimo catastale: concetti (categorie, rendita, consistenza). Procedure PREGEO e DOCFA aggiornate sul sito dell'Agenzia delle Entrate`),A(`Modulo Catasto: tutte le schede`),X(`Maggio–giugno: esce l'ordinanza. Domanda al Collegio entro 30 giorni (PEC o raccomandata)`)]},
{f:3,n:`La traccia mista più recente`,h:8,x:[T('25b',`Traccia 2025, seconda prova (acquedotto: topografia + servitù ed esproprio)`),X(`Controlla di aver spedito la domanda d'esame`)]},
/* FASE 4 – strutture (4 settimane) */
{f:4,n:`Strutture 1: statica`,h:8,x:[M('I',9,45,1583,1619,`Statica: reazioni, taglio, momento delle travi`),A(`Modulo Strutture: schede 1–2`)]},
{f:4,n:`Strutture 2: come si costruisce`,h:8,x:[M('H',166,205,1230,1269,`Strutture di fabbrica: fondazioni, murature, solai, coperture, scale`),M('E',33,60,465,492,`Elementi di geotecnica: terreni, spinta, fondazioni (solo le parti su fondazioni e muri)`)]},
{f:4,n:`Strutture 3: il solaio da calcolare`,h:8,x:[M('I',489,519,2063,2093,`Calcolo agli stati limite del c.a.: il metodo. ATTENZIONE: i coefficienti del manuale sono vecchi (1,4); all'esame usa quelli delle NTC 2018 (1,3 · 1,5 · 1,5) che trovi nell'app`),A(`Esercizio «Solaio: carico e momento» (almeno 10 volte)`),X(`Stampa le tabelle dei carichi delle NTC 2018 (cap. 3) da portare agli scritti`)]},
{f:4,n:`Strutture 4: muratura e legno, ripasso`,h:6,x:[M('I',76,101,1650,1675,`Costruzioni in muratura (concetti, non le verifiche vecchie)`),M('I',482,488,2056,2062,`Costruzioni in legno`),A(`Modulo Strutture: schede 3–6 e domande`)]},
/* FASE 5 – progettazione (prima prova), con simulazioni a mano */
{f:5,n:`Disegnare a mano come all'esame`,h:8,x:[M('H',378,414,1442,1478,`Disegno tecnico: scale, linee, quote, simboli (salta la parte CAD: all'esame si disegna a mano)`),A(`Modulo Prima prova: tutte le schede`),X(`Disegna a mano, in scala 1:100, la pianta di casa tua: allena squadre e scalimetro`)]},
{f:5,n:`Come è fatta una casa (seconda lettura, a fondo)`,h:8,x:[M('H',96,141,1160,1205,`Fabbricati civili, seconda metà: scale, coperture, dettagli`),X(`Disegna un nodo in scala 1:20: fondazione, solaio a terra, muro isolato`)]},
{f:5,n:`Prima simulazione di prima prova`,h:9,x:[T('15a',`Traccia 2015, prima prova (villa): 8 ore, tutto a mano`),A(`Rileggi «Le verifiche da scrivere sempre» e correggi il tuo elaborato`)]},
{f:5,n:`Impianti e cantiere`,h:8,x:[M('H',415,450,1479,1514,`Impianti interni: idrico, scarichi, riscaldamento, elettrico (gli schemi da saper disegnare)`),M('H',268,284,1332,1348,`Impianti di cantiere e macchine (per il layout di cantiere)`),A(`Modulo Cantiere: schede 4 e 6`)]},
{f:5,n:`Sicurezza ed energia (dall'app)`,h:8,x:[A(`Modulo Cantiere: schede 1, 2, 5 (il capitolo N-15 del manuale è sul vecchio D.Lgs. 494/96: saltalo)`),X(`Stampa il Titolo IV del D.Lgs. 81/2008 (testo dell'Ispettorato del Lavoro)`)]},
{f:5,n:`Seconda simulazione di prima prova`,h:9,x:[T('17a',`Traccia 2017, prima prova (palazzina con parcheggio interrato)`),M('H',13,46,1077,1110,`Progettazione, direzione e contabilità dei lavori (i concetti; le norme di oggi sono nel D.Lgs. 36/2023)`)]},
{f:5,n:`Computo e prezzi`,h:7,x:[M('H',315,326,1379,1390,`Analisi dei prezzi`),X(`Scarica il Prezzario regionale della Sardegna e fai il computo di un solaio di 50 m²`),A(`Modulo Cantiere: scheda 3`)]},
/* FASE 6 – diritto e professione + estate leggera */
{f:6,n:`Diritto: proprietà e contratti`,h:7,x:[M('M',3,40,2449,2486,`Diritto civile, prima parte: proprietà, diritti reali, possesso`),A(`Modulo Diritto: schede 1–2`)]},
{f:6,n:`Diritto: successioni e professione`,h:7,x:[M('M',41,70,2487,2516,`Diritto civile, seconda parte: obbligazioni, contratti, successioni`),M('M',92,100,2538,2545,`Regolamenti professionali (vecchi: integra con la scheda dell'app)`),A(`Modulo Diritto: schede 3–4`),X(`Luglio: iscriviti al corso di preparazione del Collegio (di solito scade a fine luglio)`)]},
{f:6,n:`Terza simulazione di prima prova`,h:9,x:[T('16a',`Traccia 2016, prima prova (palestra)`),M('M',71,91,2517,2537,`Consulenze e arbitrati: il geometra come CTU (lettura veloce)`)]},
{f:6,n:`Agosto: ripasso leggero`,h:5,x:[A(`Ripasso: solo le domande sbagliate`),A(`Esercizi di calcolo misti, 20 minuti al giorno`)]},
{f:6,n:`Agosto: ripasso leggero`,h:5,x:[A(`Simulazione orale: 5 domande`),T('13b',`Traccia 2013, seconda prova (lotto, progetto e costi col prezzario)`)]},
{f:6,n:`Quarta simulazione di prima prova`,h:9,x:[T('25a',`Traccia 2025, prima prova (4 case vacanza): la più recente, falla benissimo`),A(`Ripasso domande sbagliate`)]},
/* FASE 7 – corso del Collegio e rifinitura (settembre–novembre) */
{f:7,n:`Inizia il corso del Collegio`,h:8,x:[X(`Corso del Collegio: lunedì e giovedì pomeriggio. Porta le tue simulazioni e chiedi ai docenti di correggerle`),A(`Ripasso domande sbagliate`)]},
{f:7,n:`Seconda prova: velocità`,h:8,x:[T('14b',`Rifai la traccia 2014 (strada) cercando di stare in 6 ore`),A(`Esercizi di calcolo: tutti, una volta`)]},
{f:7,n:`Prima prova: una traccia nuova`,h:9,x:[X(`Inventa (o fatti dare al corso) una traccia nuova e falla in 8 ore`),A(`Simulazione orale: 5 domande`)]},
{f:7,n:`Orale: il tuo tirocinio`,h:8,x:[X(`Scrivi e ripeti ad alta voce il racconto del tuo tirocinio con l'ing. (3 minuti): l'orale parte da lì`),A(`Simulazione orale: 2 volte`)]},
{f:7,n:`SIMULAZIONE COMPLETA (due giorni)`,h:16,x:[X(`Due giorni di fila, come all'esame: sabato 8 ore di prima prova, domenica 8 ore di seconda prova, con il kit vero`),T('16b',`Per la seconda prova rifai la 2016 o quella che ti è venuta peggio`)]},
{f:7,n:`Correggere le simulazioni`,h:8,x:[X(`Fai correggere le simulazioni ai docenti del corso o a un geometra`),A(`Ripasso mirato sui punti deboli`)]},
{f:7,n:`Orale: giro completo`,h:8,x:[A(`Simulazione orale ogni giorno (5 domande)`),A(`Tutte le domande non ancora imparate`)]},
{f:7,n:`Ultima simulazione completa`,h:14,x:[X(`Seconda simulazione completa di due giorni`),X(`Prepara il kit e controlla che la calcolatrice non sia programmabile`)]},
{f:7,n:`Settimana degli scritti`,h:4,x:[X(`Solo ripasso leggero e sonno. Controlla sede, orario (8:30) e documento`),X(`Porta: manuale, leggi stampate, calcolatrice, strumenti da disegno, acqua e pranzo (sono 8 ore)`)]}
]};
D.PIANO.fasi=[`Partenza`,`Norme della casa`,`Topografia`,`Estimo`,`Strutture`,`Progettazione (prima prova)`,`Diritto e simulazioni`,`Corso del Collegio e rifinitura`];
D.KIT=[`Documento d'identità valido`,`Il manuale tecnico (anche questo del 2007 va bene: è un «manuale tecnico»)`,`Le leggi stampate, senza note né commenti: DPR 380/2001, DM 1444/1968, DM 5/7/1975, DM 236/1989, NTC 2018 (cap. 2–4), D.Lgs. 81/2008 Titolo IV, DPR 327/2001`,`Calcolatrice scientifica NON programmabile e non grafica (es. una Casio fx-82 o fx-991 normale). Impara a usarla in GRAD`,`Squadre 45° e 30/60°, righello lungo, scalimetro, compasso, curvilinee`,`Portamine 0,3 / 0,5 / 0,7 mm con mine di durezza diversa, gomma, temperamine, pennarelli fini`,`Orologio normale (niente smartwatch, niente telefono)`,`Acqua, pranzo e qualcosa di dolce: sono 8 ore`];
D.MAN={ed:`Nuovo Gasparrelli – Manuale del geometra, Hoepli, 23ª edizione (gennaio 2007)`,
ok:[`Topografia (sezione L): le tecniche non sono cambiate`,`Estimo generale, civile, rurale e la matematica finanziaria (sezione G, rinnovata nel 2007)`,`Statica e strutture di fabbrica (I-9…, H-166…)`,`Fabbricati civili, disegno, impianti (sezione H)`,`Igiene degli alloggi e barriere architettoniche (H-327…H-352): quei decreti valgono ancora`,`Le tabelle (coefficienti finanziari, trigonometria)`],
old:[`Sicurezza nei cantieri (N-15): è sul D.Lgs. 494/96, sostituito dal D.Lgs. 81/2008`,`Urbanistica (H-353): parla di DIA; oggi ci sono CILA, SCIA, permesso di costruire`,`Zona sismica e calcolo strutturale: coefficienti vecchi (oggi NTC 2018)`,`Prevenzione incendi (N-60) ed energia (F-227): norme cambiate (DPR 151/2011, D.Lgs. 192/2005 e decreti 2015)`,`Espropri (dentro G-111): indennità cambiate dopo il 2007`,`Appalti e contabilità pubblica: oggi D.Lgs. 36/2023`],
skip:[`Sezioni B (informatica), C (fisica), D (chimica), F (ambiente)`,`Dalla E (scienze naturali) leggi solo la geotecnica`,`Fotogrammetria, telerilevamento, cartografia tematica, SIT (L-115, L-251, L-304…)`,`Cemento armato precompresso, acciaio, costruzioni idrauliche (solo uno sguardo)`,`Fabbricati per l'industria, contabilità dell'impresa, qualità, impianti termici`,`Estimo ambientale ed entrate tributarie`]};
})();
