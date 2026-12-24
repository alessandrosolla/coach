/* Dati del corso "Impresa" — ricavati dai preventivi, computi e fatture dell'Impresa Solla (2018–2026)
   e, dove indicato, da prezzi di mercato indicativi 2026. Prezzi IVA esclusa. */
window.IMPD = {

/* ======================= PREZZI ======================= */
/* c: categoria · f: fonte · l: lezione da cui la voce entra nel ripasso */
P: [
 {id:'pont',c:'Facciate',v:`Ponteggio di facciata (montaggio, noleggio per la durata dei lavori, smontaggio)`,u:'€/m²',p:16,r:'14–17',f:'Papà 2018–2019',l:12},
 {id:'pont26',c:'Facciate',v:`Ponteggio perimetrale condominiale con PiMUS, mantovana, reti e allarme antintrusione, per 6 mesi`,u:'€/m²',p:15,f:'Papà 2026, gara di un condominio (computo metrico)',l:12},
 {id:'accant',c:'Gestione',v:`Accantieramento: recinzione, bagno chimico, argano elettrico, quadro e messa a terra, cartelli, estintori`,u:'€/mese',p:300,f:'Papà 2026, gara di un condominio (computo metrico): 1.800 € per 6 mesi',l:38},
 {id:'amianto',c:'Gestione',v:`Rimozione e smaltimento di manufatti in cemento-amianto (canne, serbatoi) tramite ditta specializzata`,u:'€ a corpo',p:2000,f:'Papà 2026, gara di un condominio (computo metrico)',l:38},
 {id:'lana',c:'Tetti',v:`Rimozione e smaltimento di isolante in lana di roccia nel sottotetto`,u:'€/m²',p:8,f:'Papà 2026, gara di un condominio (computo metrico)',l:20},
 {id:'osb',c:'Tetti',v:`Impalcato di ripartizione dei carichi in pannelli OSB-3 da 25 mm nel sottotetto`,u:'€/m²',p:15,f:'Papà 2026, gara di un condominio (computo metrico)',l:20},
 {id:'vascap',c:'Tetti',v:`Manto impermeabile provvisorio di emergenza ("vasca antipioggia") durante il rifacimento del tetto`,u:'€/m²',p:20,f:'Papà 2026, gara di un condominio (computo metrico)',l:20},
 {id:'rasarm',c:'Facciate',v:`Rasatura armata con rete in fibra di vetro su facciata`,u:'€/m²',p:34,f:'Papà 2026, gara di un condominio (computo metrico)',l:14},
 {id:'silox',c:'Facciate',v:`Tinteggiatura esterna con pittura silossanica, due mani su fondo fissativo`,u:'€/m²',p:15,r:'12–15',f:'Papà 2026, gara di un condominio (computo metrico): 12 € sulla fascia sottogronda',l:14},
 {id:'antenna',c:'Impianti',v:`Impianto d'antenna TV/SAT centralizzato con dorsale nel vano scala (6 appartamenti)`,u:'€ a corpo',p:4800,f:'Papà 2026, gara di un condominio (computo metrico)',l:38},
 {id:'sfiati',c:'Tetti',v:`Nuovi terminali di sfiato e comignoli per cucine, bagni e camini attraverso il tetto`,u:'€ a corpo',p:3800,f:'Papà 2026, gara di un condominio (computo metrico)',l:20},
 {id:'pontc',c:'Facciate',v:`Ponteggio piccolo o interno (androne, scala) a corpo`,u:'€ a corpo',p:800,f:'Papà 2026',l:12},
 {id:'fiss',c:'Facciate',v:`Fissativo / aggrappante su facciata`,u:'€/m²',p:5,r:'5–6',f:'Prezzo fissato da Alessandro, dicembre 2026 (papà 2019: 3–5 €)',l:13},
 {id:'quarzo',c:'Facciate',v:`Pittura al quarzo per esterni, due mani`,u:'€/m²',p:12,r:'12–15',f:'Prezzo fissato da Alessandro, dicembre 2026 (papà 2019: 8–12 €)',l:13},
 {id:'facc',c:'Facciate',v:`Facciata: ripristini + fissativo + quarzo (ponteggio a parte)`,u:'€/m²',p:16,f:'Papà 2024',l:14},
 {id:'balc',c:'Balconi',v:`Ripristino frontalini e cemento armato di un balcone condominiale`,u:'€/balcone',p:2240,f:'Papà 2024',l:15},
 {id:'balcp',c:'Balconi',v:`Balcone rifatto: demolizione pavimento, guaina, massetto, pavimento, battiscopa`,u:'€ a corpo',p:2750,f:'Papà 2025',l:16},
 {id:'guaina',c:'Impermeabilizzazioni',v:`Guaina 4 mm in poliestere saldata a fiamma su primer (grandi superfici)`,u:'€/m²',p:20,f:'Papà 2025',l:18},
 {id:'guainap',c:'Impermeabilizzazioni',v:`Guaina 4 mm su piccole superfici (pensiline, terrazzini)`,u:'€/m²',p:30,f:'Papà 2025–2026',l:18},
 {id:'guainad',c:'Impermeabilizzazioni',v:`Demolizione e smaltimento della vecchia guaina`,u:'€/m²',p:8,f:'Papà 2025',l:18},
 {id:'terr',c:'Impermeabilizzazioni',v:`Terrazza: demolizione pavimento, primer e livellante, gres antiscivolo, battiscopa`,u:'€/m²',p:92,f:'Papà 2025 (80 m² = 7.380 €)',l:19},
 {id:'rampa',c:'Impermeabilizzazioni',v:`Rampa garage: demolizione, guaina, massetto armato con rete`,u:'€/m²',p:145,f:'Papà 2025',l:19},
 {id:'coppi',c:'Tetti',v:`Tetto in coppi rifatto: smontaggio, guaina ardesiata, coppi a calce (casa singola)`,u:'€ a corpo',p:16200,f:'Papà 2025 (+4.000 € ponteggio)',l:20},
 {id:'tegole',c:'Tetti',v:`Sostituzione tegole rotte con smaltimento (piccolo intervento)`,u:'€ a corpo',p:1480,f:'Papà 2026',l:20},
 {id:'coverpan',c:'Tetti',v:`Tetto in pannello coibentato (travi, pendenze, pannello 3–4 cm)`,u:'€ a corpo',p:12300,f:'Papà 2026',l:20},
 {id:'bagno',c:'Bagni',v:`Bagno completo (tramezzi, impianti, intonaci, posa, sanitari, pittura) — piastrelle e sanitari esclusi`,u:'€ a corpo',p:8600,f:'Papà 2025',l:6},
 {id:'bagnot',c:'Bagni',v:`Bagno completo con piastrelle e sanitari compresi`,u:'€ a corpo',p:10900,f:'Papà 2025',l:6},
 {id:'idrico',c:'Bagni',v:`Impianto idrico multistrato con collettore: 2 bagni + cucina + lavatoio`,u:'€ a corpo',p:6200,r:'5.700–6.700',f:'Papà 2025–2026',l:7},
 {id:'demob',c:'Bagni',v:`Demolizioni di 2 bagni + cucina con trasporto in discarica`,u:'€ a corpo',p:790,r:'740–840',f:'Papà 2025–2026',l:7},
 {id:'tracce',c:'Bagni',v:`Apertura e chiusura tracce impianti (2 bagni + cucina)`,u:'€ a corpo',p:800,f:'Papà 2025–2026',l:7},
 {id:'massb',c:'Bagni',v:`Massetti sabbia-cemento di 2 bagni e lavatoio`,u:'€ a corpo',p:1880,f:'Papà 2025',l:8},
 {id:'posab',c:'Bagni',v:`Posa pavimenti e rivestimenti di 2 bagni e lavatoio`,u:'€ a corpo',p:3650,r:'3.500–3.800',f:'Papà 2025–2026',l:8},
 {id:'sanit',c:'Bagni',v:`Montaggio di un sanitario (wc, bidet, lavabo) — sola posa`,u:'€/pezzo',p:60,f:'Computo papà 2020',l:9},
 {id:'attacco',c:'Impianti',v:`Attacco idrico + scarico per un sanitario`,u:'€/attacco',p:160,f:'Computo papà 2020',l:9},
 {id:'doccia',c:'Bagni',v:`Piatto doccia a filo pavimento con impermeabilizzazione`,u:'€/cad',p:300,f:'Computo papà 2020',l:9},
 {id:'punto',c:'Impianti',v:`Punto luce o presa elettrica completo`,u:'€/punto',p:40,r:'35–60',f:'Papà 2020–2026',l:28},
 {id:'quadro',c:'Impianti',v:`Quadro elettrico d'appartamento`,u:'€/cad',p:500,f:'Computo papà 2020',l:28},
 {id:'elettb',c:'Impianti',v:`Impianto elettrico di bagni e antibagno`,u:'€ a corpo',p:1600,r:'1.400–1.800',f:'Papà 2025–2026',l:28},
 {id:'tram',c:'Interni',v:`Tramezzo in mattoni forati 8 cm (malta compresa)`,u:'€/m²',p:48,f:'Computo papà 2020',l:23},
 {id:'demot',c:'Interni',v:`Demolizione di tramezzi in forati`,u:'€/m²',p:20,f:'Computo papà 2020',l:22},
 {id:'rimriv',c:'Interni',v:`Rimozione rivestimenti in ceramica`,u:'€/m²',p:20,f:'Computo papà 2020',l:22},
 {id:'into',c:'Interni',v:`Intonaco civile liscio per interni`,u:'€/m²',p:20,f:'Computo papà 2020',l:24},
 {id:'pitt',c:'Interni',v:`Tinteggiatura interna con pittura lavabile`,u:'€/m²',p:8,f:'Computo papà 2020',l:25},
 {id:'pittapp',c:'Interni',v:`Ripristini + tinteggiatura di un intero appartamento`,u:'€ a corpo',p:2400,f:'Papà 2025',l:25},
 {id:'cart',c:'Interni',v:`Controsoffitto in cartongesso`,u:'€/m²',p:65,f:'Computo papà 2020',l:24},
 {id:'posap',c:'Interni',v:`Posa pavimento interno con colla (solo posa)`,u:'€/m²',p:17,f:'Papà 2019',l:26},
 {id:'batt',c:'Interni',v:`Posa battiscopa`,u:'€/m',p:8,f:'Papà 2019–2020',l:26},
 {id:'parq',c:'Interni',v:`Posa parquet prefinito a spina`,u:'€/m²',p:40,f:'Computo papà 2020',l:26},
 {id:'marmo',c:'Interni',v:`Rivestimento gradini in marmo 3 cm (fornito e posato)`,u:'€/m²',p:200,f:'Lavoro 2020',l:26},
 {id:'infissi',c:'Interni',v:`Rimozione di un infisso esterno`,u:'€/cad',p:55,r:'50–60',f:'Computo papà 2020',l:22},
 {id:'scuci',c:'Strutture',v:`Ripristino lesioni con scuci-cuci`,u:'€/m²',p:45,f:'Lavoro 2020',l:32},
 {id:'blocch',c:'Strutture',v:`Muro in blocchetti di cemento 40×20×25 (recinzione)`,u:'€/m²',p:74,r:'70–77',f:'Papà 2026',l:31},
 {id:'intest',c:'Facciate',v:`Intonaco esterno calce e sabbia frattazzato fine`,u:'€/m²',p:25,f:'Papà 2026',l:24},
 {id:'puntel',c:'Strutture',v:`Puntellamento dei solai di un appartamento con puntelli in acciaio`,u:'€ a corpo',p:3600,f:'Papà 2026',l:33},
 {id:'solai',c:'Strutture',v:`Risanamento dei solai di una casa (ferri, malte, rete, intonaco, pittura)`,u:'€ a corpo',p:18600,f:'Papà 2025',l:33},
 {id:'ricerca',c:'Impianti',v:`Ricerca di una perdita sul prospetto (apertura muratura, ponteggio escluso)`,u:'€ a corpo',p:650,f:'Papà 2025',l:29},
 {id:'tubo',c:'Impianti',v:`Sostituzione tubazione idrica condominiale multistrato Ø20 con opere murarie`,u:'€/m',p:28,f:'Papà 2025',l:29},
 {id:'colonna',c:'Impianti',v:`Colonna di scarico Ø100 rifatta per un piano (murature, rivestimento, pittura)`,u:'€ a corpo',p:1800,f:'Papà 2025 (+300 € amianto)',l:30},
 {id:'pozz',c:'Impianti',v:`Pozzetto con sifone a collo d'oca e ripristino marciapiede`,u:'€ a corpo',p:3290,f:'Papà 2026 (+500 € ingegnere)',l:30},
 {id:'canala',c:'Impianti',v:`Canalina carrabile in PVC con scasso del pavimento`,u:'€/m',p:120,f:'Papà 2026',l:30},
 {id:'torrino',c:'Facciate',v:`Ripristino di un torrino condominiale (cemento, quarzo, guaina)`,u:'€ a corpo',p:3900,f:'Papà 2025–2026',l:15},
 {id:'cancello',c:'Facciate',v:`Ripristino e pittura di un cancello`,u:'€/cad',p:600,f:'Papà 2025',l:15},
 {id:'ristr',c:'Ristrutturazioni',v:`Ristrutturazione completa di un locale con bagni (circa 100 m²)`,u:'€ a corpo',p:36000,r:'34.000–38.000',f:'Papà 2025',l:36},
 {id:'sicur',c:'Gestione',v:`Oneri della sicurezza di un cantiere d'appartamento`,u:'€ a corpo',p:1750,r:'1.500–2.000',f:'Computo papà 2020',l:38},
 {id:'retecls',c:'Interni',v:`Rete elettrosaldata con strato di calcestruzzo sotto il pavimento (fornitura e posa)`,u:'€/m²',p:40,f:'Prezzo fissato da Alessandro, dicembre 2026',l:26},
 {id:'massint',c:'Interni',v:`Massetto interno, battuto e spianato a livello (fornitura e posa)`,u:'€/m²',p:30,f:'Prezzo fissato da Alessandro, dicembre 2026',l:26},
 {id:'pavint',c:'Interni',v:`Pavimento interno con colla, piastrelle comprese (fornitura e posa)`,u:'€/m²',p:50,f:'Prezzo fissato da Alessandro, dicembre 2026',l:26},
 {id:'battf',c:'Interni',v:`Battiscopa interno, fornitura e posa`,u:'€/m',p:20,f:'Prezzo fissato da Alessandro, dicembre 2026',l:26},
 {id:'parfrigo',c:'Interni',v:`Piccola parete per incasso del frigorifero, finita`,u:'€ a corpo',p:800,f:'Prezzo fissato da Alessandro, dicembre 2026',l:23},
 {id:'demfac',c:'Facciate',v:`Demolizione delle parti pericolanti delle facciate di una casa singola (circa 170 m²)`,u:'€ a corpo',p:1785,f:'Prezzo fissato da Alessandro, dicembre 2026',l:14},
 {id:'rapfac',c:'Facciate',v:`Rappezzi di intonaco sulle facciate di una casa singola (circa 170 m²)`,u:'€ a corpo',p:2290,f:'Prezzo fissato da Alessandro, dicembre 2026',l:14},
 /* manodopera */
 {id:'mo1',c:'Manodopera',v:`Costo orario per l'impresa: operaio comune`,u:'€/ora',p:27,f:'Tabelle ANCE, maggio 2026',l:4},
 {id:'mo3',c:'Manodopera',v:`Costo orario per l'impresa: operaio specializzato`,u:'€/ora',p:33,f:'Tabelle ANCE, maggio 2026',l:4},
 /* materiali — mercato */
 {id:'m_cem',c:'Materiali',v:`Cemento 32.5 in sacco da 25 kg`,u:'€/sacco',p:5.42,r:'5,16–6,11',f:'Fatture d’acquisto di papà 2026',l:3,mk:1},
 {id:'m_cls',c:'Materiali',v:`Calcestruzzo preconfezionato Rck 30 consegnato (pompa e chiamata a parte)`,u:'€/m³',p:138,f:'Fatture d’acquisto di papà 2026',l:31,mk:1},
 {id:'m_for',c:'Materiali',v:`Mattone forato 8×15×30/33`,u:'€/pezzo',p:0.61,r:'0,57–0,70',f:'Fatture d’acquisto di papà 2026',l:23,mk:1},
 {id:'m_blo',c:'Materiali',v:`Blocco di cemento 20×25×40`,u:'€/pezzo',p:1.47,r:'1,47–1,90',f:'Fatture d’acquisto di papà 2026',l:31,mk:1},
 {id:'m_prem',c:'Materiali',v:`Malte e intonaci premiscelati in sacco da 25 kg (MX 130, NX 120, FX 60, IP 610)`,u:'€/sacco',p:3.2,r:'3,03–4,18',f:'Fatture d’acquisto di papà 2026',l:24,mk:1},
 {id:'m_colla',c:'Materiali',v:`Colla per piastrelle, sacco da 25 kg (Weber.col, Progres, Mapei P9)`,u:'€/sacco',p:11,r:'9–16',f:'Fatture d’acquisto di papà 2026',l:8,mk:1},
 {id:'m_gua',c:'Materiali',v:`Guaina bituminosa 4 mm (rotolo)`,u:'€/rotolo',p:46,r:'46–49',f:'Fatture d’acquisto di papà 2026',l:18,mk:1},
 {id:'m_pri',c:'Materiali',v:`Primer bituminoso, latta da 20 L`,u:'€/latta',p:80,r:'60–100',f:'Mercato 2026, indicativo',l:18,mk:1},
 {id:'m_r4',c:'Materiali',v:`Malta tixotropica R4 per cemento armato (tipo SikaTop / Emaco), 25 kg`,u:'€/sacco',p:35,r:'25–45',f:'Mercato 2026, indicativo',l:14,mk:1},
 {id:'m_pitt',c:'Materiali',v:`Pittura lavabile interni, secchio 14 L`,u:'€/secchio',p:65,r:'45–90',f:'Mercato 2026, indicativo',l:25,mk:1},
 {id:'m_qua',c:'Materiali',v:`Pittura al quarzo Boero Super Quarz, 25 kg`,u:'€/secchio',p:52,r:'48–57',f:'Fatture d’acquisto di papà 2024–2026',l:13,mk:1},
 {id:'m_gres',c:'Materiali',v:`Gres porcellanato economico`,u:'€/m²',p:22,r:'15–30',f:'Mercato 2026, indicativo',l:26,mk:1},
 {id:'m_mult',c:'Materiali',v:`Tubo multistrato Ø16–20 (nudo)`,u:'€/m',p:1,r:'0,86–1,45',f:'Fatture d’acquisto di papà 2023–2025',l:7,mk:1},
 {id:'m_ferro',c:'Materiali',v:`Tondino per cemento armato B450C`,u:'€/kg',p:1.15,r:'1,00–1,30',f:'Mercato 2026, indicativo',l:31,mk:1},
 {id:'m_cart',c:'Materiali',v:`Lastra di cartongesso 120×200 cm, 12,5 mm`,u:'€/lastra',p:8.5,r:'7–10',f:'Mercato 2026, indicativo',l:24,mk:1},
 {id:'m_cass',c:'Materiali',v:`Cassone macerie 4–6 m³ (noleggio + smaltimento inerti)`,u:'€/cassone',p:350,r:'250–450',f:'Mercato 2026, indicativo',l:5,mk:1}
],

/* ======================= GLOSSARIO ======================= */
G: [
 ['A corpo','Prezzo unico per un lavoro intero, qualunque sia la quantità reale. Papà lo usa quasi sempre: protegge il cliente dalle sorprese, ma se sbagli le quantità perdi tu.'],
 ['A misura','Prezzo unitario × quantità misurata a fine lavori (€/m², €/m, €/pezzo). Tipico dei condomini e dei computi dei tecnici.'],
 ['Computo metrico','Elenco di tutte le voci di lavoro con le misure. Se ha anche i prezzi è un "computo estimativo". Lo prepara di solito il tecnico; l’impresa ci mette i prezzi.'],
 ['SAL','Stato Avanzamento Lavori: si misura quanto è stato fatto e si fattura quella parte. Nei condomini si paga a SAL.'],
 ['Vuoto per pieno','Si misura la parete intera senza togliere porte e finestre piccole: il lavoro attorno alle aperture compensa.'],
 ['Massetto','Strato di sabbia e cemento (5–6 cm) che livella il solaio e accoglie il pavimento. Dosaggio tipico 250–300 kg di cemento per m³ di sabbia.'],
 ['Placcaggio','Parola sarda di cantiere per il rivestimento delle pareti con piastrelle (bagno, cucina).'],
 ['Tracce','Solchi aperti nei muri o nel pavimento per far passare tubi e cavi, poi richiusi con malta.'],
 ['Multistrato','Tubo per l’acqua fatto di plastica e alluminio. Si piega a mano e non arrugginisce: è lo standard di oggi.'],
 ['Collettore (centralina)','Scatola da cui parte un tubo per ogni punto d’acqua. Se c’è una perdita chiudi solo quel ramo.'],
 ['Scarichi in PVC pesante','Tubi grigi o arancioni per le acque nere. Papà indica la marca (Nicoll) e il tipo pesante: più spessi e meno rumorosi.'],
 ['Intonaco','Rivestimento dei muri in più strati: rinzaffo (aggrappa), arriccio (dà lo spessore), finitura (liscia o frattazzata).'],
 ['Rinzaffo','Primo strato di malta, liquido e buttato con forza, che fa da aggrappo.'],
 ['Frattazzato','Finitura dell’intonaco passata con il frattazzo: ruvida e fine. Tipica degli esterni.'],
 ['Rasatura','Strato sottilissimo di rasante per avere una parete liscia prima della pittura.'],
 ['Fissativo / sottofondo','Liquido che consolida la parete e la fa assorbire in modo uniforme prima della pittura.'],
 ['Aggrappante','Prodotto che fa attaccare intonaco o pittura su superfici lisce o vecchie.'],
 ['Pittura al quarzo','Pittura per esterni con granuli di quarzo: resiste ad acqua e sole. Papà la dà sempre in due mani a 24 ore di distanza.'],
 ['Guaina','Membrana bituminosa impermeabile (di solito 4 mm, armata in poliestere) saldata a caldo con il cannello.'],
 ['Ardesiata','Guaina con scagliette minerali in superficie: resiste al sole e si lascia a vista.'],
 ['Primer','Vernice bituminosa data prima della guaina, per farla aderire al fondo.'],
 ['Risvolto','Parte di guaina che sale sul muro (almeno 15–20 cm) per non far entrare acqua nell’angolo.'],
 ['Messicano','Nome di cantiere del bocchettone di scarico che porta l’acqua dalla terrazza al pluviale.'],
 ['Sgocciolatoio','Scanalatura o profilo sotto il bordo del balcone che fa cadere l’acqua invece di farla scorrere sotto.'],
 ['Frontalino','La faccia esterna del bordo del balcone. È il primo pezzo che si sbriciola quando i ferri arrugginiscono.'],
 ['Copriferro','Spessore di calcestruzzo che protegge i ferri. Se è sottile, l’acqua arriva ai ferri, che si gonfiano e spaccano tutto.'],
 ['Passivante','Malta o vernice da dare sui ferri puliti per fermare la ruggine (ad esempio Mapefer, SikaTop Armatec).'],
 ['Malta tixotropica R4','Malta strutturale che non cola e si attacca anche in verticale e a soffitto. Serve a ricostruire il calcestruzzo (SikaTop 121, Emaco S88).'],
 ['Battitura','Si batte l’intonaco con un martello: dove suona vuoto è staccato e va demolito.'],
 ['Cornicione','La sporgenza in cima alla facciata, sotto il tetto. Spesso è in cemento armato e si rovina.'],
 ['Torrino','Il volume sul tetto del condominio dove arrivano la scala e l’ascensore.'],
 ['Lastrico solare','Tetto piano calpestabile di un edificio. Se è di uso comune paga il condominio.'],
 ['Pignatta','Blocco di laterizio forato del solaio, posato tra i travetti. Quando il fondo si stacca si parla di sfondellamento.'],
 ['Travetto','Piccola trave in cemento armato del solaio, dove poggiano le pignatte.'],
 ['Puntello','Asta d’acciaio regolabile che sostiene un solaio o una trave mentre si lavora o in emergenza.'],
 ['Scuci-cuci','Si tolgono a pezzi i mattoni rotti di una crepa e si rimettono nuovi, ammorsati. Ricuce il muro.'],
 ['Ponteggio','Struttura metallica per lavorare in altezza. Va montato da personale formato e con il PiMUS.'],
 ['PiMUS','Piano di montaggio, uso e smontaggio del ponteggio. È obbligatorio.'],
 ['POS','Piano Operativo di Sicurezza: ogni impresa lo scrive per ogni cantiere.'],
 ['PSC','Piano di Sicurezza e Coordinamento, del coordinatore della sicurezza, quando in cantiere ci sono più imprese.'],
 ['DURC','Documento che dice che l’impresa è in regola con INPS, INAIL e Cassa Edile. Senza DURC non lavori per i condomini né con i bonus.'],
 ['CILA','Comunicazione al Comune firmata da un tecnico per la manutenzione straordinaria che non tocca le strutture (per esempio rifare un bagno spostando i tramezzi).'],
 ['SCIA','Segnalazione al Comune per interventi più importanti, ad esempio quelli sulle strutture.'],
 ['Occupazione suolo pubblico','Permesso e canone da pagare al Comune se il ponteggio o il cassone stanno sulla strada.'],
 ['Coverpan','Nome commerciale usato in cantiere per i pannelli coibentati in lamiera con l’isolante dentro.'],
 ['Coppi','Tegole curve di laterizio della tradizione sarda, posate a canale e coppo.'],
 ['Scrigno','Controtelaio da murare per le porte scorrevoli a scomparsa nel muro.'],
 ['Controcassa','Telaio in legno murato dove poi si monta la porta.'],
 ['Bonifico parlante','Bonifico per i bonus casa: indica la legge e il codice fiscale. La banca trattiene all’impresa l’11% come acconto delle tasse (dal 1° marzo 2024; prima era l’8%).']
],

/* ======================= MODULI ======================= */
M: [
 {id:1,t:'Le basi del mestiere',d:'Com’è fatto un preventivo di papà, le parole, le misure, i soldi.'},
 {id:2,t:'Il bagno',d:'Il lavoro più richiesto: le fasi in ordine, gli impianti, i prezzi.'},
 {id:3,t:'Facciate e balconi',d:'Cemento armato che si sbriciola: il ciclo di ripristino di papà.'},
 {id:4,t:'Terrazze, guaine e tetti',d:'Quando piove in casa: impermeabilizzare bene.'},
 {id:5,t:'Interni',d:'Tramezzi, intonaci, cartongesso, pavimenti e pittura.'},
 {id:6,t:'Impianti e scarichi',d:'Acqua, elettricità, colonne, pozzetti: cosa fa l’impresa edile.'},
 {id:7,t:'Strutture e sicurezza',d:'Crepe, solai e muri: quando fermarsi e chiamare l’ingegnere.'},
 {id:8,t:'Fare l’imprenditore',d:'Sopralluogo, preventivo, contratto, pagamenti, documenti, clienti.'}
],

/* ======================= LEZIONI ======================= */
/* cs: caso del cantiere collegato */
L: [
/* ---------- MODULO 1 ---------- */
{m:1,t:'Anatomia di un preventivo di papà',cs:'c7',cards:[
 {h:'Lo stesso schema da vent’anni',b:`Tutti i preventivi di papà, dal 2003 al 2026, hanno la stessa struttura:
<ol><li><b>Intestazione</b>: cliente o condominio, indirizzo, poi "IMPRESA SOLLA SAS" e il telefono.</li>
<li><b>Oggetto</b>: "Preventivo dei lavori di … da eseguirsi nell’immobile dell’intestato".</li>
<li><b>Voci numerate</b> (1), (2), (3)… nell’ordine in cui si fanno davvero in cantiere.</li>
<li><b>Prezzo</b>: "A CORPO € … + IVA" per gruppo di voci o per tutto il lavoro.</li>
<li><b>Garanzie</b>: "L’impresa è tenuta alle garanzie per le difformità e i vizi dell’opera a mente delle norme del Codice Civile in materia d’appalto".</li></ol>`},
 {h:'Le due formule magiche',b:`Ogni voce inizia con una di due formule e non è un caso:
<ul><li><b>"Fornitura e messa in opera"</b>: l’impresa compra il materiale <i>e</i> lo posa. Nel prezzo ci sono tutti e due.</li>
<li><b>"Messa in opera"</b> da sola: solo il lavoro, il materiale lo compra il cliente. Esempio vero (bagno, 2025): "Messa in opera dei pavimenti in piastrelle…": le piastrelle le sceglie e le paga il cliente.</li></ul>
Quando leggi un preventivo, la prima domanda è sempre: <b>chi compra il materiale?</b>`},
 {h:'Perché l’ordine delle voci conta',b:`Papà scrive le voci nell’ordine del cantiere. In una facciata: (1) ponteggio, (2) demolizione dell’intonaco cadente, (3) ripristino dei ferri, (4) ripristino degli intonaci, (5) fissativo, (6) pittura al quarzo, (7) trasporto delle macerie in discarica.
<p>Così il cliente capisce cosa succederà, e tu non dimentichi niente: se manca un passaggio, manca anche nel prezzo.</p>`},
 {h:'Il dettaglio che vende',b:`Papà nomina spesso le marche: "SIKA TOP 121 o EMACO S88 della MAC", "pittura al quarzo COLOSARD BOERO", "scarichi in PVC NICOLL", "guaina INDEX o IMPER da 4 mm". Fa due cose insieme: rassicura il cliente sulla qualità e fissa cosa sta comprando, così il prezzo è difendibile se qualcuno lo confronta con un concorrente più basso.`}],
quiz:[
 {q:'"Messa in opera dei placcaggi del bagno" senza "fornitura" vuol dire che…',o:['Le piastrelle le compra il cliente','Le piastrelle sono comprese nel prezzo','Il prezzo si calcola a misura a fine lavoro'],a:0,e:'Senza "fornitura" il materiale è escluso: nel bagno del 2025 papà fa due prezzi, 8.600 € senza piastrelle e sanitari e 10.900 € con.'},
 {q:'In che ordine papà elenca le voci?',o:['Nell’ordine in cui si fanno in cantiere','Dalla più cara alla più economica','Prima i materiali, poi la manodopera'],a:0,e:'Ponteggio, demolizioni, ripristini, finiture, smaltimento: l’ordine del cantiere.'},
 {q:'A cosa serve scrivere le marche dei materiali?',o:['A fissare la qualità e difendere il prezzo','È obbligatorio per legge in ogni preventivo','Serve al fornitore per applicare lo sconto'],a:0,e:'Il cliente capisce cosa paga, e un concorrente che usa materiali scadenti non è più confrontabile.'}]},

{m:1,t:'Le parole del cantiere',cs:'c8',cards:[
 {h:'Il bagno a parole',b:`<b>Tramezzo</b>: muro sottile che divide le stanze (forati da 8 cm). <b>Tracce</b>: solchi per tubi e cavi. <b>Massetto</b>: strato di sabbia e cemento sotto il pavimento. <b>Placcaggio</b>: il rivestimento di piastrelle sulle pareti. <b>Collettore</b> (papà dice "centralina"): la scatola da cui parte un tubo per ogni punto d’acqua.`},
 {h:'Il muro a parole',b:`L’<b>intonaco</b> si fa in tre strati: <b>rinzaffo</b> (malta liquida buttata con forza, fa aggrappare), <b>arriccio</b> (lo spessore) e <b>finitura</b> (liscia o <b>frattazzata</b>). Poi <b>fissativo</b> e <b>pittura</b>. La <b>battitura</b> è il controllo col martello: dove suona vuoto, l’intonaco è staccato.`},
 {h:'Il fuori a parole',b:`<b>Frontalino</b>: il bordo esterno del balcone. <b>Sgocciolatoio</b>: il taglio sotto il bordo che fa cadere l’acqua. <b>Cornicione</b>: la sporgenza in cima alla facciata. <b>Torrino</b>: il "cubo" sul tetto dove arriva la scala. <b>Lastrico solare</b>: il tetto piano. <b>Messicano</b>: il bocchettone che porta l’acqua della terrazza nel pluviale.`},
 {h:'Usa il glossario',b:`Nella sezione <b>Listino → Parole</b> trovi più di 45 termini spiegati semplici. Quando senti tuo padre dire una parola che non conosci, cercala lì. Se non c’è, scrivila e chiedigliela: è il modo più veloce per imparare la lingua del cantiere.`}],
quiz:[
 {q:'Cos’è il "placcaggio"?',o:['Il rivestimento in piastrelle delle pareti','Il pavimento in piastrelle','Lo strato di colla sotto le piastrelle'],a:0,e:'È la parola usata in Sardegna (e da papà) per il rivestimento delle pareti di bagno e cucina.'},
 {q:'Il "messicano" è…',o:['Il bocchettone di scarico della terrazza','Il pluviale che scende lungo la facciata','Il pozzetto di raccolta a piano terra'],a:0,e:'Porta l’acqua della terrazza nel pluviale. Quando si rifà la guaina spesso si sostituisce.'},
 {q:'A cosa serve la battitura?',o:['A trovare l’intonaco staccato','A compattare il massetto fresco','A togliere la pittura vecchia prima di rasare'],a:0,e:'Si batte col martello: il suono "vuoto" indica le parti che vanno demolite.'}]},

{m:1,t:'Misurare: metri quadri, metri, a corpo',cs:'c11',cards:[
 {h:'Le quattro unità',b:`<ul><li><b>m²</b> (metro quadro): superfici, cioè pavimenti, pareti, guaine, pittura, facciate, ponteggio.</li>
<li><b>m</b> (metro lineare): battiscopa, tubi, canaline, gronde.</li>
<li><b>cad</b> (cadauno): pezzi come sanitari, punti luce, porte, balconi.</li>
<li><b>a corpo</b>: un prezzo unico per tutto un lavoro.</li></ul>Per i getti di calcestruzzo si usa il <b>m³</b>.`},
 {h:'Misurare un bagno',b:`Bagno di 2 × 2,5 m, alto 2,7 m:
<ul><li>Pavimento: 2 × 2,5 = <b>5 m²</b></li>
<li>Perimetro: (2 + 2,5) × 2 = 9 m</li>
<li>Rivestimento alto 2,2 m: 9 × 2,2 = <b>19,8 m²</b> (vuoto per pieno: la porta non si toglie)</li>
<li>Pittura sopra il rivestimento + soffitto: 9 × 0,5 + 5 = <b>9,5 m²</b></li></ul>
Al materiale aggiungi lo <b>sfrido</b>: +10% per le piastrelle (+15% se posate in diagonale).`},
 {h:'Misurare una facciata',b:`Facciata larga 12 m e alta 15 m = <b>180 m²</b>, vuoto per pieno. Il ponteggio si misura sulla stessa superficie, ma un po’ più grande: sporge in alto per proteggere chi lavora sul cornicione.
<p>Con i prezzi di papà del 2019: ponteggio 17 €/m² + aggrappante 5 €/m² + pittura 12 €/m² = 34 €/m² × 180 = <b>6.120 €</b>, più i ripristini a corpo.</p>`},
 {h:'A corpo o a misura?',b:`Papà usa quasi sempre <b>a corpo</b> con i privati: il cliente sa subito quanto spende. Con i condomini e le guaine usa spesso la misura: "MQ 638 × 20,00 = € 12.760".
<p>La regola: <b>a corpo, il rischio di sbagliare le quantità è tuo</b>. Per questo, anche se scrivi "a corpo", fai sempre il conto a misura sul tuo quaderno.</p>`}],
quiz:[
 {q:'Battiscopa per una stanza di 4 × 5 m: quanti metri?',o:['18 m (perimetro)','20 m (superficie)','36 m'],a:0,e:'Il perimetro è (4+5) × 2 = 18 m. Togli la larghezza della porta se vuoi essere preciso: circa 17 m.'},
 {q:'Piastrelle per 20 m² di pavimento posato dritto: quanti m² ordini?',o:['22','20','25'],a:0,e:'+10% di sfrido per tagli e rotture: 22 m².'},
 {q:'Con un lavoro "a corpo", chi rischia se le quantità sono più grandi del previsto?',o:['L’impresa','Il cliente','Si divide a metà tra impresa e cliente'],a:0,e:'Il prezzo non cambia: se hai misurato male, ci rimetti tu.'}]},

{m:1,t:'Quanto costa un’ora di lavoro',cs:'c4',cards:[
 {h:'Paga ≠ costo',b:`Un operaio specializzato in busta paga prende circa 12–13 € lordi l’ora. Ma all’impresa costa molto di più: contributi INPS e INAIL, Cassa Edile, ferie, tredicesima, TFR.
<p>Le tabelle ANCE di maggio 2026 dicono che il <b>costo orario per l’impresa</b> è circa <b>27 €</b> per un operaio comune e <b>33 €</b> per uno specializzato. In Sardegna i valori sono simili.</p>`},
 {h:'Una giornata di squadra',b:`Squadra tipo: 1 specializzato + 1 comune, 8 ore.
<p>(33 + 27) × 8 = <b>480 € al giorno di solo costo</b>, prima di materiali, furgone, gasolio, attrezzi, assicurazione e commercialista.</p>
<p>Quindi un lavoro che tiene la squadra impegnata 10 giorni costa 4.800 € di sola manodopera.</p>`},
 {h:'Le rese: quanto si fa in un giorno',b:`Le <b>rese</b> sono il segreto per fare i prezzi. Valori indicativi per un muratore bravo:
<ul><li>Pittura interna, 2 mani: 60–80 m²/giorno</li><li>Posa di piastrelle medie: 12–20 m²/giorno</li><li>Tramezzo in forati: 12–15 m²/giorno</li><li>Massetto: 30–50 m²/giorno (in due)</li><li>Guaina saldata: 40–60 m²/giorno (in due)</li></ul>
Chiedi a papà le sue rese: sono il suo vero listino segreto.`},
 {h:'Prova: quanto costa dipingere 1 m²?',b:`Manodopera: 33 € × 8 h = 264 € per 70 m² ≈ <b>3,8 €/m²</b>.<br>
Materiale: un secchio da 14 L (circa 65 €) fa circa 55 m² a due mani ≈ <b>1,2 €/m²</b>, più il fissativo ≈ 0,3 €.<br>
Costo totale ≈ <b>5,3 €/m²</b>. Nel computo del 2020 papà la metteva a <b>8 €/m²</b>: la differenza copre spese generali e utile, come vedi nella prossima lezione.`}],
quiz:[
 {q:'Costo orario per l’impresa di uno specializzato (2026)?',o:['Circa 33 €','Circa 22 €','Circa 45 €'],a:0,e:'Circa 33 €: la paga più contributi, Cassa Edile, ferie e TFR.'},
 {q:'Costo di 5 giorni di una squadra di 2 (specializzato + comune)?',o:['2.400 €','1.600 €','3.200 €'],a:0,e:'480 € × 5 = 2.400 €, solo di manodopera.'},
 {q:'Cosa sono le "rese"?',o:['Le quantità lavorate in un giorno','Gli sconti dei fornitori','Il materiale che avanza a fine cantiere'],a:0,e:'Le rese trasformano il costo orario in costo al m²: è la base di ogni prezzo.'}]},

{m:1,t:'Dal costo al prezzo, e l’IVA',cs:'c1',cards:[
 {h:'La formula',b:`<b>Prezzo = costo diretto × (1 + spese generali) × (1 + utile)</b>
<ul><li><b>Costo diretto</b>: manodopera + materiali + noli (ponteggio, cassone) + smaltimento.</li>
<li><b>Spese generali</b>: 13–17% (furgone, ufficio, assicurazioni, commercialista, giorni persi).</li>
<li><b>Utile</b>: circa 10%, il guadagno dell’impresa.</li></ul>
Con 15% + 10%: costo × 1,265. Pittura: 5,3 × 1,265 ≈ <b>6,7 €/m²</b>. Papà sta a 8: un margine buono, in linea con la sua zona.`},
 {h:'L’IVA nelle fatture di papà',b:`Nelle fatture del 2026 trovi sempre <b>IVA 10% — aliquota ridotta</b>: è quella delle manutenzioni e ristrutturazioni su case di abitazione.
<ul><li><b>10%</b>: lavori su abitazioni (attenzione ai "beni significativi" come infissi e caldaie: chiedi al commercialista).</li>
<li><b>22%</b>: negozi, uffici, capannoni e casi esclusi.</li>
<li><b>4%</b>: costruzione della prima casa.</li></ul>
Nei preventivi papà scrive sempre "+ IVA": il prezzo è imponibile.`},
 {h:'Acconto, SAL, saldo',b:`Le fatture del 2026 raccontano come si incassa: "acc. lavori di messa in sicurezza tetto" (acconto), poi il "saldo lavori di ristrutturazione rampa e solai".
<p>Uno schema comune: <b>30% all’inizio</b>, <b>40% a metà</b> (o a SAL), <b>30% alla fine</b>. Mai lavorare a lungo con i soldi tuoi: i materiali si pagano subito.</p>`},
 {h:'Lo smaltimento costa',b:`Ogni preventivo di papà scrive "compreso il carico e il trasporto in discarica autorizzata". Il cassone e la discarica si pagano (circa 250–450 € per 4–6 m³ di macerie) e servono i formulari dei rifiuti. Se lo dimentichi, lo paghi tu.`}],
quiz:[
 {q:'Costo diretto 1.000 €, spese generali 15%, utile 10%: il prezzo è circa…',o:['1.265 €','1.250 €','1.150 €'],a:0,e:'1.000 × 1,15 × 1,10 = 1.265 €.'},
 {q:'Aliquota IVA per rifare il bagno di una casa?',o:['10%','22%','4%'],a:0,e:'10%, come nelle fatture di papà. Per beni significativi e casi particolari, conferma col commercialista.'},
 {q:'Fattura imponibile 7.800 € con IVA 10%: totale?',o:['8.580 €','9.516 €','8.190 €'],a:0,e:'7.800 + 780 = 8.580 €: è la fattura vera del saldo della rampa di un garage, giugno 2026.'}]},

/* ---------- MODULO 2: BAGNO ---------- */
{m:2,t:'Il bagno: le 10 fasi in ordine',cs:'c3',cards:[
 {h:'La sequenza di papà',b:`Dal preventivo del bagno del 2025:
<ol><li>Demolizione di pavimento, placcaggio e sanitari, con trasporto in discarica</li><li>Tramezzi in mattoni 8-15-30 (se si cambia la pianta)</li><li>Apertura delle tracce</li><li>Impianto idrico in multistrato con collettore, scarichi in PVC pesante</li><li>Impianto elettrico</li><li>Intonaci</li><li>Massetto</li><li>Pavimento e placcaggio con colla</li><li>Montaggio dei sanitari</li><li>Pittura lavabile e controcasse delle porte</li></ol>`},
 {h:'Perché proprio così',b:`Ogni fase copre la precedente. Gli impianti vanno <b>prima</b> degli intonaci, perché stanno nei muri. Il massetto va <b>dopo</b> gli scarichi, perché li copre. Le piastrelle vanno <b>dopo</b> il massetto asciutto (circa 1 settimana per centimetro di spessore, o meno con i massetti rapidi).
<p>Prima di chiudere le tracce si fa la <b>prova di tenuta</b> dell’impianto in pressione: una perdita trovata dopo costa dieci volte tanto.</p>`},
 {h:'Il prezzo vero (2025)',b:`Papà, bagno completo di un privato:
<ul><li><b>8.600 €</b> + IVA senza piastrelle e sanitari</li><li><b>10.900 €</b> + IVA con piastrelle e sanitari compresi</li></ul>
La differenza, 2.300 €, è quello che papà conta per materiali di fascia media. Se il cliente sceglie piastrelle da 60 €/m², il secondo prezzo salta: per questo è meglio far scegliere al cliente e mettere solo la posa.`},
 {h:'Quanto dura',b:`Un bagno completo richiede circa <b>3–4 settimane</b>: 1–2 giorni di demolizione, 3–4 di impianti, 2–3 di intonaci e massetto, poi l’asciugatura, 4–5 giorni di posa, 1–2 di sanitari e pittura. Dillo al cliente prima: la famiglia resta senza bagno.`}],
quiz:[
 {q:'Cosa viene prima?',o:['Impianto idrico e scarichi','Massetto','Impermeabilizzazione della doccia'],a:0,e:'Gli scarichi stanno sotto il massetto: si fanno prima.'},
 {q:'Bagno di papà 2025 con piastrelle e sanitari compresi?',o:['10.900 €','7.900 €','14.500 €'],a:0,e:'10.900 € + IVA. Senza piastrelle e sanitari: 8.600 €.'},
 {q:'Quando si fa la prova di tenuta dell’impianto?',o:['Prima di chiudere le tracce','Dopo aver posato le piastrelle','Dopo aver montato i sanitari'],a:0,e:'Prima di chiudere: dopo, ogni perdita vuol dire rompere le piastrelle.'}]},

{m:2,t:'Gli impianti del bagno',cs:'c3',cards:[
 {h:'Acqua: multistrato e collettore',b:`Papà scrive: "impianto idrico realizzato con tubi e raccordi in multistrato suddivisi da una centralina che separa ogni punto d’acqua".
<p>Dal <b>collettore</b> parte un tubo per ogni utenza, acqua fredda e calda. Vantaggi: nessuna giunzione nel muro e la possibilità di chiudere un solo rubinetto. Tubi Ø16 per i sanitari, Ø20 per le dorsali.</p>`},
 {h:'Scarichi: pendenza e diametri',b:`Gli scarichi sono in PVC (papà indica la marca: Nicoll, tipo pesante). Regole d’oro:
<ul><li>Pendenza almeno <b>1–2%</b> (1–2 cm per metro) verso la colonna.</li><li>WC in Ø100–110, doccia e lavabo in Ø40–50.</li><li>Il WC il più vicino possibile alla colonna.</li><li>Ogni scarico con il suo sifone, contro i cattivi odori.</li></ul>`},
 {h:'Elettricità in bagno',b:`L’impresa edile apre le tracce e mura scatole e corrugati. L’impianto vero lo fa e lo <b>certifica</b> l’elettricista: serve la dichiarazione di conformità (DM 37/08). Nel bagno contano le zone di sicurezza vicino alla doccia e il differenziale.
<p>Prezzi di papà: impianto elettrico di bagni e antibagno 1.400–1.800 € a corpo (2025–2026).</p>`},
 {h:'I prezzi di una ristrutturazione vera',b:`Due bagni, cucina e lavatoio (2025): demolizioni 740 €, tracce 800 €, idrico 5.700 €, elettrico 1.400 €, massetti 1.880 €, intonaci 1.580 €, posa 3.500 €, sanitari 500 €, pittura 700 €, tubo in polietilene 200 € = <b>17.000 € + IVA</b>.
<p>L’impianto idrico è la voce più grossa: un terzo del totale.</p>`}],
quiz:[
 {q:'Perché si usa il collettore?',o:['Un tubo per ogni punto, senza giunzioni nel muro','Costa meno dell’impianto tradizionale','Aumenta la pressione ai rubinetti'],a:0,e:'Meno giunzioni nascoste vuol dire meno perdite, e puoi chiudere un solo ramo.'},
 {q:'Pendenza minima degli scarichi?',o:['1–2%','0,5%','5%'],a:0,e:'1–2 cm ogni metro verso la colonna.'},
 {q:'Chi rilascia la dichiarazione di conformità dell’impianto elettrico?',o:['L’elettricista abilitato','Il direttore dei lavori','Il titolare dell’impresa edile'],a:0,e:'L’installatore abilitato secondo il DM 37/08.'}]},

{m:2,t:'Massetto, impermeabilizzazione e piastrelle',cs:'c9',cards:[
 {h:'Il massetto',b:`"Massetto dosato con sabbia e cemento, battuto e spianato a livello". Dosaggio tipico: <b>250–300 kg di cemento per m³ di sabbia</b>, spessore 5–6 cm. Prima dei pavimenti deve essere asciutto: si controlla con l’igrometro (umidità sotto il 2% per i pavimenti incollati).
<p>Prezzo di papà (2025): massetti di 2 bagni e lavatoio 1.880 € a corpo.</p>`},
 {h:'La doccia va impermeabilizzata',b:`Nel bagno del 2026 papà aggiunge "guaina nella doccia, 110 €" e scrive "compresa la guaina della doccia". Sotto le piastrelle della doccia si stende una <b>guaina liquida cementizia</b> (2 mani con una bandella negli angoli), che sale per almeno 2 m sulle pareti della doccia. Se manca, l’acqua passa dalle fughe e finisce in testa al vicino.`},
 {h:'Posa delle piastrelle',b:`"Posati con basi di colla, compresi tagli, sfridi, stuccature". Regole:
<ul><li>Colla <b>C2TE</b> per il gres; per lastre grandi, doppia spalmatura (sul fondo e sulla piastrella).</li><li>Fuga minima 2–3 mm, mai "a giunto unito".</li><li>Giunti di dilatazione sul perimetro (il battiscopa li copre).</li></ul>
Prezzi: posa 17 €/m² (papà 2019); oggi da 20 a 35 €/m² a seconda del formato.`},
 {h:'Materiale per un bagno',b:`Per il bagno di 5 m² + 20 m² di rivestimento: piastrelle 25 m² + 10% = 27,5 m²; colla circa 4–5 kg/m², cioè 5 sacchi da 25 kg (16 € l’uno); stucco 2–3 kg; sanitari sospesi di fascia media 600–1.000 €; miscelatori 150–300 €.`}],
quiz:[
 {q:'Dosaggio tipico del massetto sabbia-cemento?',o:['250–300 kg/m³','100–150 kg/m³','400–450 kg/m³'],a:0,e:'250–300 kg di cemento per m³ di sabbia.'},
 {q:'Cosa va sotto le piastrelle della doccia?',o:['Impermeabilizzazione (guaina liquida + bandelle)','Un doppio strato di colla C2','Un primer acrilico'],a:0,e:'Senza impermeabilizzazione l’acqua passa dalle fughe.'},
 {q:'Colla giusta per il gres porcellanato?',o:['C2TE','C1 normale','Colla in pasta per rivestimenti'],a:0,e:'C2 è la colla migliorata, T vuol dire che non scivola, E che ha un tempo aperto lungo.'}]},

{m:2,t:'Sanitari, finiture e prezzi a pezzo',cs:'c10',cards:[
 {h:'Montaggio sanitari',b:`Nel computo del 2020 papà metteva <b>60 € a pezzo</b> la sola posa di wc, bidet o lavabo, e <b>160 €</b> per ogni attacco (acqua + scarico). Nel 2025 un blocco "montaggio sanitari di 2–3 bagni" è a 500 € a corpo.
<p>Il WC sospeso vuole la <b>cassetta da incasso</b> murata nella parete o in una contro-parete: va montata con l’idrico, non alla fine.</p>`},
 {h:'Doccia a filo pavimento',b:`Molto richiesta oggi. Serve abbassare lo scarico o alzare il pavimento, e una piletta specifica. Papà nel 2020: <b>300 € a corpo</b> per realizzazione e impermeabilizzazione (piatto escluso). Pendenza verso la piletta 1–2%.`},
 {h:'Le cose che si dimenticano',b:`Le voci "extra" che trovi nei preventivi di papà:
<ul><li>Controcasse delle porte (o lo <b>Scrigno</b> per le porte scorrevoli)</li><li>Smontaggio e rimontaggio dei termosifoni (140 €)</li><li>Punto d’acqua e scarico per la lavastoviglie (220 €)</li><li>Gradino e massetto del bagno (380 €)</li><li>Battiscopa (220 €)</li></ul>
Ogni volta che il cliente dice "già che ci siete…", scrivi una voce nuova con il suo prezzo.`},
 {h:'Il preventivo aggiuntivo',b:`Il bagno del 2026 ha una sezione "LAVORI AGGIUNTIVI LAVORI INTERNI" con voci da 110 a 820 €, per un totale di 3.060 €. È il modo pulito di gestire le richieste in corso d’opera: <b>scritte, prezzate e firmate prima di farle</b>. Mai lavori extra "a voce".`}],
quiz:[
 {q:'Sola posa di un lavabo (computo papà 2020)?',o:['60 €','35 €','120 €'],a:0,e:'60 € a pezzo, senza fornitura.'},
 {q:'Il cliente chiede in corso d’opera di spostare una presa. Cosa fai?',o:['La scrivi tra i lavori aggiuntivi con il prezzo e la fai approvare','La sposti e la aggiungi in fattura a fine lavori','La sposti: è un lavoretto, rientra nel prezzo'],a:0,e:'Ogni extra va scritto e approvato: sono soldi e tempo.'},
 {q:'Quando si monta la cassetta del WC sospeso?',o:['Insieme all’impianto idrico, prima degli intonaci','Dopo le piastrelle, insieme ai sanitari','Dopo il massetto, prima delle piastrelle'],a:0,e:'Va murata nella parete: si fa con l’idrico.'}]},

{m:2,t:'Prova: fai il preventivo di un bagno',cs:'c3',cards:[
 {h:'Il cliente',b:`La signora Rossi ha un bagno di 2 × 2,5 m, alto 2,7 m. Vuole rifare tutto senza spostare i muri: piastrelle e sanitari li compra lei. Ci sono un wc, un bidet, un lavabo e una doccia.`},
 {h:'Le voci',b:`<ol><li>Demolizione di pavimento, placcaggio e sanitari + discarica</li><li>Tracce</li><li>Impianto idrico multistrato con collettore + scarichi PVC</li><li>Elettrico del bagno</li><li>Ripristino intonaci</li><li>Massetto</li><li>Impermeabilizzazione doccia</li><li>Posa pavimento (5 m²) e placcaggio (19,8 m²)</li><li>Montaggio sanitari</li><li>Pittura lavabile</li></ol>`},
 {h:'Il prezzo',b:`Il riferimento di papà è <b>8.600 € a corpo</b> (2025) per un bagno con un tramezzo nuovo e le controcasse. Qui non ci sono tramezzi: un prezzo ragionevole è <b>7.500–8.000 € + IVA 10%</b>.
<p>Apri <b>Strumenti → Fai un preventivo → Bagno completo</b>, metti le misure e guarda come si arriva al totale voce per voce.</p>`}],
quiz:[
 {q:'Rivestimento alto 2,2 m in un bagno con perimetro di 9 m: quanti m²?',o:['19,8','18','22'],a:0,e:'9 × 2,2 = 19,8 m² (vuoto per pieno).'},
 {q:'Il cliente compra piastrelle e sanitari: come scrivi la voce?',o:['"Messa in opera…"','"Fornitura e messa in opera…"','"Fornitura…" con la posa a parte'],a:0,e:'Solo "messa in opera": il materiale è suo.'},
 {q:'Aliquota IVA per la signora Rossi?',o:['10%','22%','4%'],a:0,e:'Manutenzione di un’abitazione: 10%.'}]},

/* ---------- MODULO 3: FACCIATE E BALCONI ---------- */
{m:3,t:'Perché il cemento armato si sbriciola',cs:'c1',cards:[
 {h:'Ferro + acqua = ruggine che spacca',b:`Nel cemento armato i ferri sono protetti dal <b>copriferro</b>, lo strato di calcestruzzo che li ricopre. Col tempo l’acqua e l’anidride carbonica entrano (la carbonatazione) e i ferri arrugginiscono. La ruggine occupa <b>fino a 6 volte</b> il volume del ferro: gonfia e fa saltare il calcestruzzo.
<p>Al mare, come a Cagliari, il sale accelera tutto. Per questo papà ha tanti lavori su balconi e cornicioni.</p>`},
 {h:'Come si riconosce',b:`<ul><li>Strisce di ruggine sull’intonaco</li><li>Crepe dritte che seguono la linea dei ferri</li><li>Pezzi di frontalino caduti, ferri a vista</li><li>Intonaco che "suona vuoto" alla battitura</li></ul>
Se cadono calcinacci sulla strada è <b>urgente</b>: si fa subito una "messa in sicurezza", cioè si tolgono le parti pericolanti e si transenna. Papà ne ha fatte tante (nell’archivio ce ne sono diverse, anche nel 2026).`},
 {h:'Il responsabile',b:`Se un pezzo di balcone cade e ferisce qualcuno, risponde il proprietario; per le parti comuni, il condominio e l’amministratore. Per questo i condomini chiamano l’impresa in fretta: la messa in sicurezza è un lavoro urgente e frequente, e spesso apre la strada al lavoro grande (la facciata intera).`}],
quiz:[
 {q:'Perché il calcestruzzo salta via?',o:['Il ferro arrugginito si gonfia','Il gelo spacca il calcestruzzo','Il calcestruzzo era troppo magro, con poco cemento'],a:0,e:'La ruggine aumenta di volume e spacca il copriferro.'},
 {q:'Cadono calcinacci da un balcone sulla strada. Primo intervento?',o:['Messa in sicurezza: rimuovere le parti pericolanti e transennare','Fare subito il preventivo per il ripristino','Avvisare l’amministratore e aspettare l’assemblea'],a:0,e:'Prima la sicurezza, poi il preventivo per il lavoro completo.'},
 {q:'Cos’è il copriferro?',o:['Lo spessore di calcestruzzo che protegge i ferri','La vernice antiruggine sui ferri','La rete che si mette sopra i ferri prima del getto'],a:0,e:'Se è troppo sottile, i ferri arrugginiscono presto.'}]},

{m:3,t:'Il ponteggio e il cantiere in facciata',cs:'c7',cards:[
 {h:'La prima voce di ogni facciata',b:`"Fornitura e posa in opera, per il tempo necessario all’esecuzione dei lavori, del ponteggio occorrente, montato secondo normative, completo delle reti di protezione, tavole da ponte, ancoraggi…": è la voce (1) di quasi tutti i preventivi esterni di papà.
<p>Prezzo: <b>14–17 €/m²</b> di facciata (2018–2019), compresi montaggio, noleggio e smontaggio. Oggi è più caro: verifica col fornitore di ponteggi.</p>`},
 {h:'Le regole',b:`<ul><li>Lo monta personale formato, con il <b>PiMUS</b> (piano di montaggio, uso e smontaggio).</li><li>Sopra i 20 m di altezza, o fuori dagli schemi del libretto, serve il progetto di un ingegnere.</li><li>Se sta sulla strada serve il permesso di <b>occupazione di suolo pubblico</b> (nell’archivio di papà c’è un COSAP).</li><li>Reti e mantovane proteggono chi passa sotto.</li></ul>`},
 {h:'Montacarichi e alternative',b:`Per i lavori interni ai piani alti si usa un montacarichi o un’autogru per le macerie. Nel computo del 2020 papà aveva previsto il nolo di un montacarichi per 5 giorni: 3.800 €.
<p>Per lavori piccoli (un torrino, un cornicione) a volte basta un ponteggio piccolo a corpo: 800 € nel 2026.</p>`}],
quiz:[
 {q:'Ponteggio di papà nel 2019?',o:['14–17 €/m²','8–10 €/m²','25–30 €/m²'],a:0,e:'14–17 €/m², compresi montaggio, noleggio e smontaggio.'},
 {q:'Cos’è il PiMUS?',o:['Il piano di montaggio, uso e smontaggio del ponteggio','Il piano di sicurezza dell’impresa per il cantiere','L’autorizzazione del Comune per il ponteggio'],a:0,e:'È obbligatorio per ogni ponteggio.'},
 {q:'Il ponteggio sta sul marciapiede comunale. Cosa serve?',o:['Il permesso di occupazione di suolo pubblico','Basta il PiMUS','La CILA del tecnico'],a:0,e:'Si chiede al Comune e si paga un canone.'}]},

{m:3,t:'Il ciclo di ripristino di papà',cs:'c1',cards:[
 {h:'Le 7 fasi (sempre le stesse)',b:`<ol><li><b>Demolizione fino al vivo</b> delle parti cadenti, con la battitura per trovare le lesioni nascoste</li><li><b>Pulizia dei ferri</b>: spazzolatura e lavaggio</li><li><b>Passivante</b> sui ferri (additivo Sika)</li><li><b>Ricostruzione</b> con malta tixotropica R4 (SikaTop 121, Emaco S88)</li><li><b>Fissativo</b> (appretto isolante)</li><li><b>Pittura al quarzo</b>, 2 mani a 24 ore di distanza</li><li><b>Carico e trasporto</b> delle macerie in discarica</li></ol>`},
 {h:'Perché ogni passaggio',b:`Se non togli tutto il calcestruzzo marcio, la malta nuova si stacca. Se non pulisci i ferri fino al metallo lucido, la ruggine continua sotto. Il passivante crea una pellicola che blocca la ruggine. La malta R4 è <b>strutturale</b> e tixotropica: non cola, e si mette anche a soffitto in strati di 2–4 cm.
<p>Se un ferro ha perso più di un terzo della sezione, si aggiunge un ferro nuovo: chiedi al tecnico.</p>`},
 {h:'Materiali e quantità',b:`<ul><li>Malta R4: circa <b>18–19 kg per m² e per cm</b> di spessore. Un sacco da 25 kg (25–45 €) ripara circa 1,3 m² a 1 cm.</li><li>Passivante: 100–200 g per metro di ferro.</li><li>Quarzo: 0,2–0,3 L/m² per due mani. Un secchio da 14 L fa circa 50 m².</li></ul>`},
 {h:'Il prezzo',b:`Facciata condominiale (2024): <b>16 €/m²</b> per ripristini, fissativo e quarzo, con il ponteggio a parte. Una facciata del 2019: ponteggio 14 €/m², fissativo 3 €/m², quarzo 8 €/m², demolizioni e ripristini a corpo. Torrino completo: 3.800–3.900 €.`}],
quiz:[
 {q:'Dopo aver pulito i ferri cosa dai?',o:['Passivante','Malta R4, direttamente','Fissativo'],a:0,e:'Il passivante blocca la ruggine, poi viene la malta R4.'},
 {q:'Perché la malta "tixotropica"?',o:['Non cola e si mette anche in verticale e a soffitto','Fa presa in pochi minuti','Non serve bagnare il fondo'],a:0,e:'È pensata per ricostruire il calcestruzzo in verticale.'},
 {q:'Quanto aspetti tra le due mani di quarzo, secondo papà?',o:['Almeno 24 ore','2–3 ore','Almeno 3 giorni'],a:0,e:'"Applicata a due o più mani successive, date a distanza non inferiore alle 24 ore".'}]},

{m:3,t:'I balconi',cs:'c11',cards:[
 {h:'Due problemi diversi',b:`<b>Sotto e sul bordo</b>: frontalino sbriciolato e ferri a vista. Si fa il ciclo di ripristino (2.240 € a balcone in un condominio, 2024).
<p><b>Sopra</b>: l’acqua entra dal pavimento rotto, fa le stalattiti bianche sotto e arrugginisce tutto. Si rifà il pavimento con la guaina: 2.750 € a corpo per un balcone medio (2025).</p>`},
 {h:'Il balcone rifatto da sopra',b:`Dal preventivo 2025:
<ol><li>Demolizione totale di pavimento e massetto, con battitura</li><li>Guaina (Imper da 4 mm) con il nuovo messicano</li><li>Nuovo massetto con le pendenze (almeno 1,5% verso l’esterno o lo scarico)</li><li>Pavimento per esterni con colla da esterno, stuccatura</li><li>Battiscopa</li><li>Carico e trasporto in discarica</li></ol>`},
 {h:'I dettagli che fanno la differenza',b:`<ul><li><b>Sgocciolatoio</b> sotto il frontalino: senza, l’acqua torna sotto il balcone.</li><li>Il <b>risvolto</b> della guaina sotto la soglia della porta-finestra.</li><li>Le <b>ringhiere</b>: spesso i fissaggi arrugginiti spaccano il frontalino. Papà (2025) le smonta, monta staffe nuove con tasselli chimici e le ripittura.</li></ul>
Un balcone grande, tutto compreso, lo ha fatto 7.950 €; otto balconi uguali, 6.100 € l’uno: il prezzo scende con la quantità.`}],
quiz:[
 {q:'Stalattiti bianche sotto il balcone indicano…',o:['Acqua che passa dal pavimento','Ferri arrugginiti sotto il frontalino','Condensa sotto la soletta'],a:0,e:'L’acqua attraversa il massetto e porta fuori il calcare: la guaina non c’è o è rotta.'},
 {q:'Pendenza minima del massetto di un balcone?',o:['1,5%','0,5%','5%'],a:0,e:'Almeno 1,5%, verso l’esterno o verso lo scarico.'},
 {q:'Perché un balcone costa meno se ne fai otto?',o:['Ponteggio, cantiere e trasferte si dividono','Il fornitore fa lo sconto sui materiali','Gli operai lavorano più veloci'],a:0,e:'I costi fissi si spalmano su più pezzi: 7.950 € per uno, 6.100 € a balcone su otto.'}]},

{m:3,t:'Leggere una facciata al sopralluogo',cs:'c2',cards:[
 {h:'Cosa guardi dal marciapiede',b:`<ul><li>Strisce di ruggine e crepe dritte: ferri che arrugginiscono</li><li>Intonaco "a carta geografica" e macchie: distacchi e umidità</li><li>Muffe verdi o nere vicino ai pluviali: perdite dei pluviali</li><li>Sali bianchi alla base: umidità di risalita</li><li>Cornicione con pezzi mancanti: pericolo di caduta</li></ul>Fai foto da lontano e da vicino, e numera i prospetti (strada, cortile, laterali).`},
 {h:'Le misure da prendere',b:`Larghezza di ogni prospetto × altezza alla gronda (contando i piani: circa 3 m a piano). Conta balconi, finestre e cornicioni. Annota se il ponteggio può stare sul suolo pubblico e se servono le mantovane sopra l’ingresso.`},
 {h:'Il prezzo che sale e scende',b:`Fanno salire il prezzo: altezza, accessi difficili, molti balconi, cornicioni elaborati, umidità da risolvere. Lo fanno scendere: facciate grandi e lisce e cantieri ripetitivi.
<p>Nell’archivio confronta una facciata del 2018 (14 €/m²) con una del 2024 (16 €/m²).</p>`}],
quiz:[
 {q:'Sali bianchi alla base del muro indicano…',o:['Umidità di risalita','Condensa','Infiltrazione dal tetto'],a:0,e:'L’acqua sale dal terreno e lascia i sali sulla superficie.'},
 {q:'Per calcolare l’altezza di un palazzo di 5 piani…',o:['Circa 15 m','Circa 10 m','Circa 20 m'],a:0,e:'Circa 3 m a piano: 15 m più il cornicione.'},
 {q:'Cosa rende più cara una facciata al m²?',o:['Tanti balconi e cornicioni elaborati','Facciata grande e liscia','Intonaco liscio invece che frattazzato'],a:0,e:'Dettagli e pezzi lavorati richiedono molte più ore.'}]},

/* ---------- MODULO 4: GUAINE E TETTI ---------- */
{m:4,t:'Perché piove in casa',cs:'c2',cards:[
 {h:'I tre colpevoli',b:`Quando c’è una macchia sul soffitto dell’ultimo piano dopo la pioggia, le cause sono quasi sempre:
<ol><li><b>Guaina vecchia o rotta</b> (dopo 15–20 anni si secca e si crepa)</li><li><b>Scarichi intasati</b> o messicani staccati: l’acqua ristagna e passa dai risvolti</li><li><b>Risvolti</b> fatti male, dove la terrazza incontra i muri e il torrino</li></ol>`},
 {h:'Macchia dopo la pioggia o sempre?',b:`È la prima domanda da fare. <b>Solo dopo la pioggia</b>: infiltrazione dal tetto o dalla terrazza. <b>Sempre</b>, anche col bel tempo: perdita di un tubo (vedi Impianti). <b>Solo d’inverno, negli angoli freddi</b>: condensa.
<p>Una domanda giusta ti fa risparmiare un sopralluogo inutile e ti fa sembrare esperto.</p>`},
 {h:'Il lastrico solare in condominio',b:`Il lastrico solare comune lo paga il condominio. Se è di uso esclusivo di un condòmino, la spesa si divide: per regola 1/3 a lui e 2/3 agli altri (art. 1126 del Codice Civile). Saperlo ti aiuta a parlare con l’amministratore.`}],
quiz:[
 {q:'Macchia sul soffitto anche con il bel tempo: causa probabile?',o:['Perdita di un tubo','Guaina rotta','Condensa'],a:0,e:'Se non dipende dalla pioggia, è un impianto.'},
 {q:'Dopo quanti anni una guaina comincia a cedere?',o:['15–20','5–8','30–40'],a:0,e:'Con il sole sardo spesso anche prima, se non è protetta.'},
 {q:'Il lastrico solare comune lo paga…',o:['Il condominio','L’ultimo piano','L’amministratore, con il fondo cassa'],a:0,e:'Se è di uso esclusivo, 1/3 al condòmino e 2/3 al condominio.'}]},

{m:4,t:'La guaina, passo per passo',cs:'c2',cards:[
 {h:'Il ciclo di papà (2025)',b:`<ol><li>Demolizione e asportazione della vecchia guaina, con trasporto in discarica autorizzata (se è troppo rovinata)</li><li>Una mano di <b>primer</b> con funzione fissativa</li><li>Guaina armata (poliestere o fibra di vetro) da <b>4 mm</b>, marca Index, Imper o Polyglass, <b>saldata a caldo con il cannello</b></li><li><b>Risvolti</b> e rifiniture</li><li>Ripristino degli scarichi, con i messicani nuovi</li></ol>`},
 {h:'Regole di posa',b:`<ul><li>Sormonti tra i teli: <b>10 cm</b> in lunghezza, <b>15 cm</b> in testa.</li><li>Risvolti sui muri di almeno <b>15–20 cm</b>, fermati in alto con una scossalina o un profilo.</li><li>Si posa sul fondo asciutto e pulito, mai con la pioggia.</li><li>Se resta a vista: <b>ardesiata</b>, oppure pittura protettiva riflettente.</li></ul>`},
 {h:'I prezzi',b:`<ul><li>Guaina su grande superficie (condominio di 638 m², 2025): <b>20 €/m²</b> + demolizione della vecchia <b>8 €/m²</b> + montaggio dei parapetti 1.200 €</li><li>Su superfici piccole (pensilina di 66 m², 2026): <b>30 €/m²</b></li><li>Parcheggio interno, sopra la guaina esistente (192 m²): 30 €/m²</li></ul>
Materiale: un rotolo da 10 m² (80–120 €) copre circa 8,5 m² netti con i sormonti.`}],
quiz:[
 {q:'Sormonto laterale tra due teli di guaina?',o:['10 cm','5 cm','20 cm'],a:0,e:'10 cm, e 15 cm in testa.'},
 {q:'Prezzo di papà per guaina su 638 m² (2025)?',o:['20 €/m²','13 €/m²','30 €/m²'],a:0,e:'20 €/m², più 8 €/m² per togliere la vecchia.'},
 {q:'Quanti rotoli da 10 m² per una terrazza di 85 m²?',o:['10–11','8–9','13–14'],a:0,e:'Con i sormonti un rotolo copre circa 8,5 m²: 85 / 8,5 = 10, più i risvolti, quindi 11.'}]},

{m:4,t:'Terrazze pavimentate e rampe',cs:'c11',cards:[
 {h:'Terrazza: rifare tutto',b:`Terrazza di 80 m² (2025): demolizione di pavimento e battiscopa, primer, livellante per migliorare le pendenze, gres antiscivolo di prima scelta con colla per esterni, battiscopa. <b>7.380 € + IVA</b>, circa <b>92 €/m²</b>.
<p>Se la guaina sotto è rotta, si aggiungono la demolizione del massetto, la guaina e un massetto nuovo: il prezzo sale molto.</p>`},
 {h:'Le guaine liquide',b:`Oggi esistono anche impermeabilizzanti <b>sotto-piastrella</b> (cementizi bicomponenti o liquidi) che si stendono sul massetto: si evita di demolirlo se è sano. È il sistema Saint-Gobain/Weber che papà ha posato nel 2026 in un parcheggio, "rigorosamente identico alla relazione tecnica".`},
 {h:'Rampe dei garage',b:`Rampa di un garage condominiale (2025): demolizione dello strato di cemento con la rete, primer, guaina, massetto nuovo in calcestruzzo con rete elettrosaldata: <b>145 €/m²</b> (92 m² = 13.340 €). Il saldo è stato fatturato a giugno 2026: 7.800 € + IVA 10%.`}],
quiz:[
 {q:'Terrazza di papà 2025, al m²?',o:['92 €','60 €','130 €'],a:0,e:'7.380 € per 80 m² = circa 92 €/m².'},
 {q:'Massetto sano ma piastrelle da cambiare su una terrazza: cosa puoi usare?',o:['Impermeabilizzante liquido sotto le piastrelle','Una guaina bituminosa a vista','Solo fughe nuove sigillanti'],a:0,e:'I sistemi sotto-piastrella evitano di demolire il massetto.'},
 {q:'Rampa garage, prezzo di papà?',o:['145 €/m²','95 €/m²','210 €/m²'],a:0,e:'145 €/m², con guaina e massetto armato.'}]},

{m:4,t:'I tetti a falde',cs:'c12',cards:[
 {h:'Tre tetti, tre prezzi (papà)',b:`<ul><li><b>Sostituzione di tegole rotte</b> lungo il cornicione (2026): 1.480 € a corpo</li><li><b>Tetto in coppi rifatto</b> (2025): smontaggio dei coppi, demolizione del manto di calce, guaina ardesiata saldata, coppi nuovi a calce: <b>16.200 €</b> + ponteggio 4.000 €</li><li><b>Tetto in pannello coibentato</b> (coverpan da 3–4 cm, 2026): travi nuove per le pendenze, canali e pannello: <b>12.300 €</b></li></ul>`},
 {h:'Coppi o pannello?',b:`I <b>coppi</b> sono belli, tradizionali, spesso imposti nei centri storici e nelle zone vincolate, ma lenti da posare (circa 25–30 coppi a m²) e delicati. Il <b>pannello</b> è veloce, isola dal caldo e costa meno, ma è meno bello. Al cliente servono tutte e due le opzioni, con i prezzi.`},
 {h:'Sicurezza sul tetto',b:`Il tetto è il posto più pericoloso del cantiere. Servono il ponteggio o le linee vita, le imbracature e la formazione sui lavori in quota. Molti tetti vecchi contengono <b>amianto</b> (lastre ondulate grigie): in quel caso lavora solo una ditta autorizzata, con un piano di lavoro presentato alla ASL.`}],
quiz:[
 {q:'Quanti coppi servono circa al m²?',o:['25–30','12–15','40–45'],a:0,e:'Circa 25–30 coppi a m² con la posa a canale e coppo.'},
 {q:'Lastre ondulate grigie su un tetto vecchio: attenzione a…',o:['Amianto','Piombo','Lana di roccia'],a:0,e:'Le toglie solo una ditta autorizzata, con un piano di lavoro presentato alla ASL.'},
 {q:'Tetto in coppi rifatto da papà (2025), senza ponteggio?',o:['16.200 €','9.800 €','24.500 €'],a:0,e:'16.200 € più 4.000 € di ponteggio.'}]},

/* ---------- MODULO 5: INTERNI ---------- */
{m:5,t:'Demolizioni e smaltimento',cs:'c8',cards:[
 {h:'Prima di demolire',b:`<ul><li>Verifica che il muro <b>non sia portante</b>: spessore, posizione, disegni. Nel dubbio, chiedi il tecnico.</li><li>Stacca acqua, luce e gas.</li><li>Proteggi i pavimenti che restano: papà mette "tessuto per coprire il pavimento".</li><li>Organizza il cassone e la discarica.</li></ul>`},
 {h:'Prezzi di demolizione (computo papà 2020)',b:`<ul><li>Tramezzi in forati: 20 €/m²</li><li>Rivestimenti in ceramica: 20 €/m²</li><li>Battiscopa: 10 €/m</li><li>Porte interne: 20 € l’una; infissi esterni: 50–60 € l’uno</li><li>Sanitari: 45 € l’uno; vasca: 120 €</li></ul>
Questi prezzi comprendono già il trasporto delle macerie.`},
 {h:'I rifiuti',b:`Le macerie sono "rifiuti da costruzione e demolizione" (codice CER 17). Vanno in impianti autorizzati con il <b>formulario</b> (FIR). L’amianto (vecchie colonne, canne fumarie, lastre) lo gestisce solo una ditta autorizzata: papà nel 2025 ha messo 300 € a parte per "gomiti d’amianto, da eseguirsi con azienda autorizzata".`}],
quiz:[
 {q:'Prima di abbattere un muro devi…',o:['Verificare che non sia portante','Bagnarlo per non fare polvere','Togliere prima l’intonaco per vedere com’è fatto'],a:0,e:'Abbattere un muro portante è pericoloso e illegale senza progetto.'},
 {q:'Demolizione di tramezzi, computo papà 2020?',o:['20 €/m²','10 €/m²','35 €/m²'],a:0,e:'20 €/m² con il trasporto delle macerie.'},
 {q:'Che documento accompagna le macerie alla discarica?',o:['Il formulario dei rifiuti (FIR)','Il DURC','La bolla di consegna del fornitore'],a:0,e:'Il FIR traccia il rifiuto fino all’impianto.'}]},

{m:5,t:'Tramezzi: mattoni e misure',cs:'c8',cards:[
 {h:'Il mattone di papà: 8-15-30',b:`"Tramezzi in mattoni 8-15-30": forato da 8 cm di spessore, 15 di altezza e 30 di lunghezza. A m² ne servono circa <b>20–22</b> con la malta. Il muro finito, intonacato, è spesso circa 11 cm.
<p>Prezzo: 48 €/m² nel computo del 2020; chiusura di un disimpegno con intonaco: 940 € a corpo (2025).</p>`},
 {h:'Le regole',b:`<ul><li>Malta cementizia dosata a 400 kg di cemento (scrive papà)</li><li>I mattoni si sfalsano di mezzo pezzo</li><li>Si lasciano 2–3 cm sotto il solaio, poi si chiude con malta o schiuma: il solaio si muove</li><li>Sopra le porte serve un architrave</li></ul>`},
 {h:'Materiali per 10 m² di tramezzo',b:`<ul><li>Forati: 10 × 21 = 210, cioè 220 pezzi a 0,40–0,60 € = circa 110 €</li><li>Malta: circa 0,25 m³ (1–2 sacchi di cemento più la sabbia)</li><li>Tempo: circa 1 giornata per un muratore con l’aiutante</li></ul>
Costo diretto circa 110 € + 60 € di malta + 480 € di squadra = 650 € → con spese e utile circa 820 €, cioè <b>82 €/m² intonaco compreso</b>.`}],
quiz:[
 {q:'Quanti forati 8-15-30 servono per m²?',o:['20–22','12–13','30–32'],a:0,e:'Circa 21 a m², contando i giunti.'},
 {q:'Perché si lascia un piccolo spazio sotto il solaio?',o:['Perché il solaio si muove e il tramezzo non deve caricarsi','Per far passare i cavi elettrici','Per far respirare il muro'],a:0,e:'Il solaio si flette: il tramezzo non deve diventare portante, o si crepa.'},
 {q:'Cosa serve sopra il vano di una porta?',o:['Un architrave','Un cordolo in cemento armato','Una rete porta-intonaco'],a:0,e:'L’architrave regge i mattoni sopra l’apertura.'}]},

{m:5,t:'Intonaci e cartongesso',cs:'c5',cards:[
 {h:'Intonaci',b:`<ul><li><b>Tradizionale</b> a calce e sabbia, rinzaffo, arriccio e finitura: papà lo scrive spesso ("con finitura frattazzata fine"); all’esterno, 80 m² per 2.000 € (2026), circa 25 €/m².</li><li><b>Premiscelato</b> a macchina: veloce e uniforme, 1,5 cm. Un sacco da 25 kg fa circa 1,2 m².</li><li><b>Civile liscio interno</b>: 20 €/m² (computo 2020).</li><li><b>Deumidificante</b> macroporoso: per i muri con umidità di risalita.</li></ul>`},
 {h:'Cartongesso',b:`Struttura in profili metallici e lastre di gesso rivestito (12,5 mm), con le stuccature dei giunti con nastro e la rasatura.
<ul><li>Controsoffitto: 65 €/m² (2020); androne di condominio a corpo 3.200 € (2026)</li><li>Contropareti e rivestimenti di tubi: 2.050 € a corpo (2025)</li><li>Lastre verdi idrorepellenti per i bagni; per l’esterno servono lastre apposite</li></ul>`},
 {h:'Quando scegliere cosa',b:`Cartongesso: veloce, leggero, nasconde tubi e luci, si fa senza acqua. Muratura: più robusta e isola meglio dai rumori senza accorgimenti speciali. Molti clienti chiedono il cartongesso per il controsoffitto con i faretti.`}],
quiz:[
 {q:'Intonaco esterno frattazzato, papà 2026?',o:['Circa 25 €/m²','Circa 15 €/m²','Circa 40 €/m²'],a:0,e:'80 m² per 2.000 € = 25 €/m².'},
 {q:'Che lastre di cartongesso usi in bagno?',o:['Idrorepellenti (verdi)','Ignifughe (rosa)','Normali, poi pitturate con antimuffa'],a:0,e:'Le lastre verdi resistono all’umidità.'},
 {q:'Controsoffitto in cartongesso, computo 2020?',o:['65 €/m²','35 €/m²','95 €/m²'],a:0,e:'65 €/m².'}]},

{m:5,t:'Pittura: ciclo e prezzi',cs:'c4',cards:[
 {h:'Il ciclo giusto',b:`"Applicazione preventiva di una mano di fondo con funzione isolante e fissativa" e poi "pittura lavabile applicata a due o più mani". Prima: stuccare i buchi, carteggiare, togliere le parti che si sfogliano. Sulla muffa: lavaggio con un prodotto antimuffa e poi pittura antimuffa.`},
 {h:'Prezzi',b:`<ul><li>Pittura lavabile interna: 8 €/m² (computo 2020); 12 €/m² per la pittura di una casa intera (papà 2019, più aggrappante a 5 €/m²)</li><li>Appartamento intero con ripristini: 2.400 € a corpo (2025)</li><li>Smalto idrorepellente: 15 €/m²</li><li>Muretto esterno al quarzo: circa 12,5 €/m² (2026)</li></ul>`},
 {h:'Calcolare il materiale',b:`Stanza di 4 × 4 m, alta 2,7 m: pareti 16 × 2,7 = 43 m², soffitto 16 m², totale <b>59 m²</b>. Con due mani da 0,12 L/m² servono circa 14 L: un secchio. Il fissativo, diluito, fa molti più m² a litro.`}],
quiz:[
 {q:'Superficie da pitturare in una stanza 4 × 4 alta 2,7 m (pareti + soffitto)?',o:['59 m²','43 m²','75 m²'],a:0,e:'Pareti 43,2 + soffitto 16 = circa 59 m².'},
 {q:'Cosa dai prima della pittura su un muro nuovo o assorbente?',o:['Fissativo','Una mano di pittura diluita al 50%','Stucco su tutta la parete'],a:0,e:'Il fissativo uniforma l’assorbimento.'},
 {q:'Ripristini + pittura di un appartamento (papà 2025)?',o:['2.400 €','1.500 €','3.800 €'],a:0,e:'2.400 € a corpo.'}]},

{m:5,t:'Pavimenti, battiscopa, marmi',cs:'c9',cards:[
 {h:'Pavimenti interni',b:`<ul><li>Posa con colla: 17 €/m² (papà 2019); oggi da 20 a 35 €/m² secondo il formato (le lastre grandi costano di più)</li><li>Pavimenti di un intero appartamento: 3.600 € a corpo (2025)</li><li>Parquet prefinito a spina, sola posa: 40 €/m² (2020)</li><li>Materiale: gres economico 15–30 €/m², medio 30–60</li></ul>`},
 {h:'Battiscopa e soglie',b:`Battiscopa: 8 €/m di posa (2019–2020); in un appartamento intero 1.000 € a corpo (2025). Soglie in pietra delle finestre: 80 € l’una. Gradini in marmo da 3 cm, forniti e posati: 200 €/m² (2020), o a pezzo: pedate 20 € e alzate 12 € di sola posa (2019).`},
 {h:'Pavimento sopra pavimento?',b:`Si può posare sopra il vecchio pavimento se è ben attaccato (battitura!), con una colla adatta: si risparmiano demolizione e massetto. Però le porte vanno tagliate e le soglie rialzate di circa 1 cm. Proponilo al cliente quando il budget è stretto.`}],
quiz:[
 {q:'Posa del parquet a spina, computo 2020?',o:['40 €/m²','25 €/m²','60 €/m²'],a:0,e:'40 €/m², sola posa.'},
 {q:'Si può posare il pavimento sopra il vecchio?',o:['Sì, se il vecchio è ben attaccato','No, va sempre demolito','Sì, sempre, con una colla più forte'],a:0,e:'Battitura prima, colla adatta, porte da tagliare.'},
 {q:'Pedata di un gradino in marmo, sola posa (2019)?',o:['20 €','12 €','35 €'],a:0,e:'20 € la pedata, 12 € l’alzata.'}]},

/* ---------- MODULO 6: IMPIANTI ---------- */
{m:6,t:'Impianto elettrico: cosa fa il muratore',cs:'c10',cards:[
 {h:'Le opere murarie',b:`L’impresa edile apre e chiude le tracce, mura le scatole e posa i corrugati: papà scrive "predisposizione di 12 punti corrente comprese le tracce e la muratura di scatole e corrugati: 420 €" (2026), cioè 35 € a punto.
<p>Se fa anche l’impianto completo (con un elettricista abilitato): punto luce o presa 40–60 €, quadro 500 €, citofono 100 € (computo 2020).</p>`},
 {h:'La cucina',b:`Per la cucina (2025): tracce 480 €, impianto completo con la linea del condizionatore e del piano a induzione, interruttori e placche nuove: 780 €. Il piano a induzione chiede una linea dedicata con un cavo più grosso: chiedi sempre se il cliente vuole passare all’induzione.`},
 {h:'Le certificazioni',b:`Alla fine l’installatore rilascia la dichiarazione di conformità (DM 37/08), necessaria per l’agibilità e chiesta di solito quando si vende o si affitta casa. Se l’impresa non ha l’abilitazione, l’elettrico si dà in subappalto.`}],
quiz:[
 {q:'12 punti predisposti a 420 €: quanto a punto?',o:['35 €','42 €','30 €'],a:0,e:'420 / 12 = 35 €.'},
 {q:'Il piano a induzione richiede…',o:['Una linea dedicata','Una presa schuko normale','Un contatore separato'],a:0,e:'Assorbe molta potenza: serve una linea con il cavo adeguato.'},
 {q:'Senza abilitazione elettrica, l’impresa edile…',o:['Dà l’elettrico in subappalto a un abilitato','Fa l’impianto e lo fa firmare a un abilitato','Può farlo se la potenza è sotto i 3 kW'],a:0,e:'Le opere murarie sì, l’impianto lo fa e lo certifica l’abilitato.'}]},

{m:6,t:'Perdite d’acqua: trovarle e ripararle',cs:'c3',cards:[
 {h:'Il metodo',b:`<ol><li>Chiudi tutti i rubinetti e guarda il contatore: se gira, c’è una perdita in pressione.</li><li>Se non gira, il problema è uno scarico (si bagna solo quando si usa la doccia o il wc).</li><li>Usa le tecniche (termocamera, gas tracciante, geofono) o apri un saggio mirato.</li></ol>
Papà nel 2025: "Demolizione della muratura sino ad arrivare alle tubazioni di scarico per la verifica delle perdite": 650 € a corpo, "escluso il costo del danno reale che verrà quantificato dopo averlo visionato".`},
 {h:'Una frase da imparare',b:`"<i>Escluso il costo del danno reale che verrà quantificato dopo averlo visionato</i>". Quando non puoi vedere il problema, fai il prezzo solo della ricerca e lasciati libero sulla riparazione. È il modo per non regalare lavoro.`},
 {h:'Rifare le tubazioni condominiali',b:`Sostituzione della tubazione idrica di 6 appartamenti (2025) in multistrato Ø20 con raccordi in acciaio inox, opere murarie e prolungamento del ponteggio: <b>28 €/m</b> (17 m = 476 €, 25 m = 700 €). Preventivo fatto appartamento per appartamento.`}],
quiz:[
 {q:'Rubinetti chiusi ma il contatore gira: cosa significa?',o:['Perdita sull’impianto in pressione','Perdita dagli scarichi','Contatore difettoso, da far cambiare'],a:0,e:'Gli scarichi non sono in pressione: se il contatore gira, perde un tubo dell’acqua.'},
 {q:'Come scrive papà il prezzo quando il danno non si vede?',o:['Solo la ricerca, "escluso il costo del danno reale…"','Un prezzo a corpo con ricerca e riparazione','Un prezzo a ore, da contare alla fine'],a:0,e:'Si fa pagare la ricerca, e la riparazione la quantifica dopo.'},
 {q:'Tubazione condominiale, prezzo al metro (2025)?',o:['28 €','18 €','45 €'],a:0,e:'28 €/m con le opere murarie.'}]},

{m:6,t:'Colonne di scarico, pozzetti, fognature',cs:'c10',cards:[
 {h:'Colonne condominiali',b:`Le vecchie colonne in ghisa o in fibrocemento (spesso con <b>amianto</b>) si rompono e perdono. Papà (2025): demolizione del rivestimento, nuova colonna in PVC Ø100 tipo pesante con i gomiti e le zanche, muratura, intonaco, placcaggio, pittura, montaggio del wc: <b>1.800 €</b> + 300 € per smaltire l’amianto con una ditta autorizzata.`},
 {h:'Pozzetti e allaccio in fogna',b:`Castiadas (2026): scavo di circa 40 × 40 × 25 cm, sifone in PVC Ø140 a doppia ispezione dentro un pozzetto prefabbricato in cemento con chiusini in ghisa, rinterro, ripristino del marciapiede con le mattonelle uguali: <b>3.290 €</b> + 500 € per l’ingegnere e le pratiche con Comune e Abbanoa.
<p><b>Abbanoa</b> è il gestore dell’acqua e della fogna in Sardegna: per gli allacci servono le sue autorizzazioni.</p>`},
 {h:'Canaline e acque piovane',b:`Canalina carrabile in PVC con scasso del pavimento, collegata allo scarico esistente: 15 m per 1.800 € (2026), cioè circa <b>120 €/m</b>. Si usa davanti ai garage, nei cortili e sulle rampe.`}],
quiz:[
 {q:'Vecchia colonna in fibrocemento: attenzione a…',o:['Amianto','Piombo','Radon'],a:0,e:'Si smaltisce solo con una ditta autorizzata.'},
 {q:'Chi gestisce la fogna in Sardegna?',o:['Abbanoa','Il Comune di Cagliari','Il Consorzio di bonifica'],a:0,e:'Per allacci e scarichi servono le pratiche con Abbanoa.'},
 {q:'Sifone a collo d’oca nel pozzetto serve a…',o:['Bloccare i cattivi odori della fogna','Trattenere sabbia e detriti','Rallentare l’acqua nei temporali'],a:0,e:'Il sifone fa da tappo d’acqua contro i gas della fogna.'}]},

/* ---------- MODULO 7: STRUTTURE ---------- */
{m:7,t:'Fondazioni, pilastri e muri in blocchetti',cs:'c6',cards:[
 {h:'Un lavoro vero (2026)',b:`Muro di recinzione e casetta degli attrezzi, Castiadas:
<ol><li>Scavo di circa 50 × 50 cm, con la gabbia in ferro e i ferri di ancoraggio per i pilastri</li><li>Calcestruzzo dosato a 300 kg di cemento: 1.800–2.100 €</li><li>Muro in blocchetti di cemento 40 × 25 × 20 cm con malta a 400 kg, 55 m²: 3.850–4.250 €</li><li>Intonaco a calce frattazzato, 80 m²: 2.000 €</li><li>Fissativo e quarzo: 1.000 €</li><li>Casetta in blocchetti con solaio in legno, guaina, tegole, massetto, pavimento e pittura: 4.280–4.480 €</li></ol>`},
 {h:'Il calcestruzzo',b:`Oggi si ordina per <b>classe di resistenza</b> (C25/30 vuol dire 25–30 MPa), non solo per dosaggio. Il preconfezionato costa circa 120–150 €/m³ consegnato. In cantiere: va vibrato, bagnato nei primi giorni (stagionatura) e non si disarma prima del tempo.`},
 {h:'Quanti blocchetti',b:`Blocchetto 20 × 20 × 40: circa <b>12,5 a m²</b>. Per 55 m²: circa 700 pezzi a 1,3–2 € = 900–1.400 € di soli blocchi. Il resto del prezzo sono malta, ferri, ore di lavoro e utile.`}],
quiz:[
 {q:'Blocchetti 20 × 40 per m²?',o:['12,5','10','20–22'],a:0,e:'1 / (0,2 × 0,4) = 12,5.'},
 {q:'C25/30 indica…',o:['La classe di resistenza del calcestruzzo','Il dosaggio di cemento in kg per m³','La dimensione massima degli inerti'],a:0,e:'È la resistenza a compressione: 25 MPa su cilindro, 30 su cubo.'},
 {q:'Muro in blocchetti, papà 2026, al m²?',o:['70–77 €','45–50 €','110–120 €'],a:0,e:'3.850–4.250 € per 55 m².'}]},

{m:7,t:'Le crepe: quando preoccuparsi',cs:'c6',cards:[
 {h:'Crepe innocue',b:`Ragnatele sottili nell’intonaco, crepe dritte tra il tramezzo e il soffitto, fessure di pochi decimi di millimetro che non cambiano: di solito sono ritiro o assestamento. Si riparano con la rete e la rasatura.`},
 {h:'Crepe pericolose',b:`<ul><li>Crepe <b>a 45°</b> agli angoli di porte e finestre</li><li>Crepe che <b>si allargano</b> nel tempo</li><li>Porte che non chiudono più, pavimenti che si inclinano</li><li>Crepe passanti, che si vedono da tutti e due i lati del muro</li></ul>
Possono indicare un <b>cedimento delle fondazioni</b> o un problema strutturale. Non si stuccano: si chiama l’ingegnere e si mettono i <b>fessurimetri</b> per misurare se si muovono.`},
 {h:'Lo scuci-cuci',b:`Quando un muro di mattoni o pietra è lesionato, si tolgono i pezzi rotti a tratti alterni e si rimettono nuovi, ammorsati, con una buona malta. Prezzo in un lavoro del 2020: <b>45 €/m²</b>. Si fa dopo aver eliminato la causa del movimento.`}],
quiz:[
 {q:'Crepa a 45° sopra una finestra che si allarga: cosa fai?',o:['Chiami il tecnico e metti un fessurimetro','La apri, la riempi con malta e rete, e pitturi','La sigilli con stucco elastico e tieni d’occhio'],a:0,e:'Può essere un cedimento: prima la diagnosi, poi l’intervento.'},
 {q:'A cosa serve un fessurimetro?',o:['A misurare se la crepa si muove','A misurare quanto è profonda la crepa','A capire se c’è umidità nella crepa'],a:0,e:'Si legge nel tempo per capire se la crepa è "viva".'},
 {q:'Scuci-cuci, prezzo in un lavoro del 2020?',o:['45 €/m²','25 €/m²','80 €/m²'],a:0,e:'45 €/m².'}]},

{m:7,t:'Solai vecchi e sfondellamento',cs:'c9b',cards:[
 {h:'Cos’è lo sfondellamento',b:`Nei solai in laterocemento degli anni ’50–’70 il fondo delle pignatte può staccarsi e cadere all’improvviso: questo è lo <b>sfondellamento</b>. Segnali: intonaco del soffitto rigonfio o crepato lungo i travetti, macchie di ruggine, pezzi caduti.`},
 {h:'L’emergenza: puntellare',b:`Papà nel 2026 (condominio di Cagliari): tessuto per proteggere il pavimento, ponteggio, <b>puntelli in acciaio</b> con tavole e travi di legno "così come indicato dallo schema fornito dall’ingegnere": <b>3.600 €</b>. Si puntella subito, poi si progetta il lavoro.`},
 {h:'La riparazione',b:`Torre delle Stelle (2025), solai di tutta la casa: battitura e demolizione delle parti cadenti, pulizia dei ferri dei travetti con la spazzola d’acciaio, sostituzione dei ferri consumati, passivante (Mapefer), ricostruzione con malta tixotropica (Geolite), polistirolo nelle pignatte mancanti, <b>rete porta-intonaco</b> fissata con colle speciali, intonaco nuovo, aggrappante e due mani di pittura: <b>18.600 €</b>.`}],
quiz:[
 {q:'Primo intervento su un solaio con pezzi che cadono?',o:['Puntellare','Togliere i pezzi che si staccano e reintonacare','Mettere una rete sotto il soffitto'],a:0,e:'Prima la sicurezza: si puntella, poi si progetta.'},
 {q:'Chi decide dove mettere i puntelli in un caso serio?',o:['L’ingegnere','Il capocantiere, con l’esperienza','L’amministratore di condominio'],a:0,e:'Papà li monta "così come indicato dallo schema fornito dall’ingegnere".'},
 {q:'A cosa serve la rete porta-intonaco?',o:['A tenere l’intonaco nuovo anche se il fondo è debole','A fermare le crepe strutturali','A isolare dall’umidità'],a:0,e:'Fa da armatura all’intonaco sotto i solai rovinati.'}]},

{m:7,t:'Umidità, muffa e condensa',cs:'c5',cards:[
 {h:'Tre umidità diverse',b:`<ul><li><b>Risalita</b>: dal terreno, alla base dei muri del piano terra, con i sali bianchi. Si risolve con barriere chimiche o meccaniche e con intonaci deumidificanti.</li><li><b>Infiltrazione</b>: acqua dall’esterno, da guaine, facciate o tubi. Si trova il punto e lo si ripara.</li><li><b>Condensa</b>: muffa negli angoli freddi, d’inverno, nelle stanze poco aerate. Si risolve aerando, con pittura antimuffa e, nei casi seri, isolando (cappotto).</li></ul>`},
 {h:'Il lavoro di papà sull’umidità',b:`Giardino (2026): ponteggio, "taglio del muro per il risanamento dell’umidità", guaina, intonaco nuovo, ripristini, aggrappante e due mani di pittura: <b>2.800 €</b> a corpo. Il "taglio" è una barriera meccanica: si inserisce una lamina che blocca la risalita dell’acqua.`},
 {h:'Il cappotto',b:`Isola la casa dall’esterno con pannelli (EPS, lana di roccia) incollati e tassellati, poi rasati con la rete e finiti. Nel 2020 papà aveva un’offerta Weber per il solo materiale a 13–15 €/m². Oggi un cappotto finito costa in genere 90–150 €/m², ponteggio compreso: chiedi le offerte dei fornitori.`}],
quiz:[
 {q:'Muffa nera negli angoli in alto, solo d’inverno, in una stanza a nord: causa?',o:['Condensa','Risalita','Perdita di un tubo'],a:0,e:'Muro freddo più umidità interna uguale condensa.'},
 {q:'Sali bianchi alla base dei muri del piano terra?',o:['Risalita capillare','Condensa','Infiltrazione dalla facciata'],a:0,e:'L’acqua del terreno sale e lascia i sali.'},
 {q:'Il "taglio del muro" serve a…',o:['Inserire una barriera contro la risalita','Creare un giunto contro le crepe','Far passare un nuovo scarico'],a:0,e:'È una barriera meccanica contro l’umidità che sale.'}]},

/* ---------- MODULO 8: IMPRENDITORE ---------- */
{m:8,t:'Il sopralluogo perfetto',cs:'c2',cards:[
 {h:'Prima di andare',b:`Chiedi al telefono: cosa vede il cliente, da quanto tempo, se peggiora quando piove, l’indirizzo e il piano, se è condominio (e chi è l’amministratore), le foto. Porta metro laser, metro, martello per la battitura, torcia, igrometro, il telefono per le foto e il quaderno.`},
 {h:'Sul posto',b:`<ol><li>Ascolta il problema senza interrompere.</li><li>Guarda la causa, non solo il sintomo (la macchia è sotto: guarda sopra).</li><li>Misura tutto, anche quello che "non serve".</li><li>Fotografa ogni zona, da lontano e da vicino.</li><li>Valuta l’accesso: scale, ascensore, dove mettere cassone e ponteggio.</li><li>Chiedi il budget e i tempi del cliente.</li></ol>`},
 {h:'Dopo',b:`Fai il preventivo entro 2–3 giorni, quando ricordi tutto. Usa le voci di papà come modello: ormai le conosci. Se non sai il prezzo di una voce, chiedi al fornitore o a papà, non inventarlo. Poi richiama il cliente: il preventivo non si manda e basta, si <b>spiega</b>.`}],
quiz:[
 {q:'Macchia sul soffitto di un appartamento: dove guardi?',o:['Sopra: terrazza, bagno del vicino, tubi','Solo il soffitto, battendolo','Le pareti della stanza, con l’igrometro'],a:0,e:'La causa è quasi sempre sopra o di fianco.'},
 {q:'Dopo quanto mandi il preventivo?',o:['2–3 giorni','Lo stesso giorno, sul posto','Dopo 2–3 settimane'],a:0,e:'Presto, finché ricordi tutto e il cliente è interessato.'},
 {q:'Cosa porti al sopralluogo?',o:['Metro laser, martello, torcia, igrometro, telefono, quaderno','Metro e telefono','Metro laser, livella e campionario di piastrelle'],a:0,e:'Con questi strumenti puoi fare una diagnosi seria.'}]},

{m:8,t:'Scrivere il preventivo come papà',cs:'c7',cards:[
 {h:'Il modello',b:`<i>Sig. … — Via … — Città</i><br><b>IMPRESA SOLLA SAS</b> — tel.<br>
<b>Oggetto</b>: Preventivo dei lavori di … da eseguirsi nell’immobile dell’intestato.<br>
(1) Fornitura e posa in opera, per il tempo necessario all’esecuzione dei lavori, del ponteggio occorrente…<br>
(2) Messa in opera della demolizione… compreso il carico e il trasporto in discarica autorizzata.<br>
…<br><b>I LAVORI SONO STATI QUANTIFICATI A CORPO € … + IVA</b><br>
<b>GARANZIE</b>: L’impresa è tenuta alle garanzie per le difformità e i vizi dell’opera a mente delle norme del Codice Civile in materia d’appalto.`},
 {h:'Cosa aggiungerei io',b:`I preventivi di papà sono chiari, ma conviene aggiungere:
<ul><li><b>Data e validità</b> (per esempio 30 giorni: i prezzi dei materiali cambiano)</li><li><b>Tempi</b> indicativi di inizio e durata</li><li><b>Pagamenti</b> (30% / 40% / 30%)</li><li><b>Esclusioni</b>: pratiche comunali, materiali di finitura, oneri condominiali</li><li>Spazio per la <b>firma per accettazione</b></li></ul>
Lo strumento "Fai un preventivo" le inserisce da solo.`},
 {h:'A corpo per gruppi',b:`Papà spesso divide un lavoro grande in gruppi con un prezzo ciascuno: "LAVORI BAGNI E CUCINA € 18.880", "LAVORI DELLE PARETI E PITTURA € 4.600", "TOTALE € 23.480". Così il cliente può scegliere di fare solo una parte, e tu non perdi tutto il lavoro.`}],
quiz:[
 {q:'Perché mettere una validità al preventivo?',o:['I prezzi dei materiali cambiano','È obbligatoria per legge','Serve per il bonus fiscale'],a:0,e:'Un preventivo vecchio di un anno ti costringe a lavorare con prezzi superati.'},
 {q:'Perché dividere un lavoro grande in gruppi?',o:['Il cliente può scegliere una parte senza rinunciare a tutto','Sui gruppi piccoli si paga meno IVA','Il tecnico lo chiede per la CILA'],a:0,e:'Aumenta le probabilità di prendere almeno una parte del lavoro.'},
 {q:'Cosa va scritto tra le esclusioni?',o:['Pratiche, materiali scelti dal cliente, oneri non compresi','Ponteggio e smaltimento, sempre','Solo l’IVA'],a:0,e:'Le esclusioni chiare evitano le liti a fine lavori.'}]},

{m:8,t:'Contratti, acconti e bonus',cs:'c1',cards:[
 {h:'Il contratto d’appalto',b:`Per i lavori grandi (nell’archivio trovi le bozze di contratto con i condomini) si scrivono: l’oggetto con il computo allegato, il prezzo, i tempi, le penali per il ritardo, i SAL e la ritenuta a garanzia (spesso il 5–10% trattenuto fino al collaudo), le varianti e le garanzie (Codice Civile: 2 anni per i difetti, 10 anni per i gravi difetti, art. 1669).`},
 {h:'Bonus casa e bonifico parlante',b:`Quando il cliente usa le detrazioni fiscali (bonus ristrutturazioni), paga con <b>bonifico parlante</b>. La banca trattiene all’impresa l’<b>11%</b> come acconto delle tasse (dal 1° marzo 2024; prima era l’8%): su 10.000 € ne ricevi 8.900, e i 1.100 € li recuperi solo con la dichiarazione dei redditi, mesi dopo. Tienine conto nella cassa: è come un prestito che fai allo Stato.`},
 {h:'Le aliquote dei bonus cambiano',b:`Le percentuali e le regole dei bonus edilizi cambiano quasi ogni anno con la legge di bilancio. Non promettere mai al cliente un bonus: rimandalo al suo commercialista o al tecnico. Il tuo compito è fare fatture corrette e un lavoro documentato (foto prima, durante e dopo).`}],
quiz:[
 {q:'Bonifico parlante di 10.000 €: quanto arriva all’impresa?',o:['8.900 €','10.000 €','9.200 €'],a:0,e:'Dal 1° marzo 2024 la banca trattiene l’11% (1.100 €), che recuperi nella dichiarazione. 9.200 € era con la vecchia trattenuta dell’8%.'},
 {q:'Garanzia per i gravi difetti dell’opera?',o:['10 anni (art. 1669 c.c.)','2 anni','5 anni'],a:0,e:'Per i gravi difetti l’appaltatore risponde per 10 anni.'},
 {q:'Il cliente ti chiede: "Posso avere il bonus?". Rispondi…',o:['"Lo verifichi col suo commercialista o tecnico, io le preparo le fatture corrette"','"Sì, per i lavori in casa c’è sempre"','"No, per i bagni non c’è più"'],a:0,e:'Le regole cambiano: non prometterlo mai.'}]},

{m:8,t:'Sicurezza e documenti dell’impresa',cs:'c9b',cards:[
 {h:'I documenti che servono sempre',b:`<ul><li><b>DURC</b>: la regolarità contributiva (senza, niente condomini né bonus)</li><li><b>POS</b>: piano operativo di sicurezza per ogni cantiere</li><li><b>Notifica preliminare</b> alla ASL e all’Ispettorato quando ci sono più imprese o il cantiere è grande (oltre 200 uomini-giorno). Nell’archivio ce n’è una del 2020.</li><li><b>Formazione</b> degli operai, visite mediche, DPI</li><li>Iscrizione alla <b>Cassa Edile</b></li></ul>`},
 {h:'Quando servono le pratiche al Comune',b:`<ul><li><b>Edilizia libera</b>: pittura, pavimenti, sostituzione di sanitari</li><li><b>CILA</b> (firmata dal tecnico): manutenzione straordinaria senza toccare le strutture, come spostare tramezzi o rifare un bagno cambiando la pianta</li><li><b>SCIA</b> o permesso: strutture, cambi d’uso, aumenti di volume</li></ul>
In zone vincolate (centri storici, coste) servono anche le autorizzazioni paesaggistiche.`},
 {h:'Gli oneri della sicurezza',b:`Nei computi c’è sempre una voce per gli "oneri della sicurezza" (1.500–2.000 € in un appartamento, computo 2020): protezioni, DPI, segnaletica, recinzioni. Non si scontano: sono il costo per lavorare senza farsi male.`}],
quiz:[
 {q:'Senza DURC regolare…',o:['Non puoi lavorare per i condomini né con i bonus','Paghi una multa ma puoi lavorare per tutti','Non puoi comprare dai fornitori edili'],a:0,e:'È richiesto da committenti e banche.'},
 {q:'Rifare un bagno spostando i tramezzi richiede…',o:['CILA firmata dal tecnico','Nessuna pratica: è manutenzione','Permesso di costruire'],a:0,e:'È manutenzione straordinaria non strutturale.'},
 {q:'Il POS lo scrive…',o:['Ogni impresa per ogni cantiere','Il coordinatore per la sicurezza','Il committente'],a:0,e:'È obbligatorio per ogni impresa esecutrice.'}]},

{m:8,t:'Clienti, condomini e fornitori',cs:'c7',cards:[
 {h:'Il condominio',b:`Molti lavori di papà sono condomini. Si lavora con l’<b>amministratore</b>: il preventivo va in <b>assemblea</b>, che delibera e spesso confronta 3 offerte. Servono un preventivo chiaro con le voci confrontabili, DURC, assicurazione e referenze. I pagamenti seguono le rate dei condòmini: mettilo in conto nei tempi di incasso.`},
 {h:'I fornitori',b:`Nell’archivio ci sono offerte di fornitori di ferro (2020: profili zincati a 1,13 €/kg), di infissi, di ascensori, di Weber per il cappotto. Regole:
<ul><li>Chiedi sempre almeno 2 offerte.</li><li>Conta la consegna in cantiere e i tempi.</li><li>Paga puntuale: un fornitore che si fida ti fa credito e prezzi migliori.</li></ul>`},
 {h:'Il tuo piano di studio',b:`Il metodo, da qui in avanti:
<ul><li>Ogni settimana apri <b>2 preventivi veri</b> dall’archivio sul Mac e rifalli con lo strumento.</li><li>Vai in cantiere con papà almeno una volta a settimana e annota le rese vere.</li><li>Gioca a "Indovina il prezzo" finché sbagli meno del 15%.</li><li>Fai tu il prossimo sopralluogo, con papà accanto.</li></ul>`}],
quiz:[
 {q:'Chi approva un lavoro condominiale importante?',o:['L’assemblea dei condòmini','L’amministratore da solo','Il consigliere di condominio'],a:0,e:'L’amministratore porta i preventivi in assemblea, che delibera.'},
 {q:'Quante offerte chiedi ai fornitori?',o:['Almeno due','Una, dal fornitore di fiducia','Almeno cinque'],a:0,e:'Il confronto ti fa capire il prezzo giusto.'},
 {q:'Il modo migliore per imparare le rese vere?',o:['Annotarle in cantiere con papà','Prenderle dai prezzari regionali','Chiederle ai fornitori'],a:0,e:'Le rese vere della tua squadra sono il tuo listino segreto.'}]}
],

/* ======================= CASI DAL CANTIERE ======================= */
C: {
 c1:{t:'Calcinacci dal balcone',see:`Un condomino chiama: dal frontalino del balcone del terzo piano sono caduti pezzi di cemento sul marciapiede. Si vedono ferri marroni e gonfi, e strisce di ruggine sull’intonaco.`,
  q1:{q:'Qual è la causa?',o:['I ferri arrugginiti hanno gonfiato e spaccato il copriferro','Il gelo ha spaccato il calcestruzzo','Il balcone è sovraccarico'],a:0},
  q2:{q:'Cosa fai per prima cosa?',o:['Messa in sicurezza: togli le parti pericolanti e transenni','Fai subito il preventivo per il ripristino','Chiami l’amministratore e aspetti l’assemblea'],a:0},
  how:['Messa in sicurezza immediata e transenne','Ponteggio o piattaforma','Demolizione fino al vivo con battitura','Spazzolatura dei ferri e passivante','Ricostruzione con malta R4','Sgocciolatoio, fissativo e quarzo in due mani'],
  q3:{q:'Quanto costa il ripristino di un balcone (papà 2024)?',o:['Circa 2.240 €','Circa 1.200 €','Circa 4.500 €'],a:0},price:'2.240 € a balcone (condominio, 2024). Un balcone grande, completo di guaina e pavimento: 7.950 €.'},
 c2:{t:'Piove in casa all’ultimo piano',see:`Dopo ogni temporale compare una macchia scura sul soffitto della camera all’ultimo piano. Sopra c’è il lastrico solare del condominio, con la guaina degli anni ’90 ormai grigia e crepata.`,
  q1:{q:'Qual è la causa probabile?',o:['Guaina vecchia e crepata, o scarichi intasati','Condensa','Una perdita del bagno del vicino'],a:0},
  q2:{q:'Che intervento proponi?',o:['Rifacimento della guaina: primer, guaina 4 mm saldata, risvolti, messicani nuovi','Guaina nuova saldata sopra la vecchia','Guaina liquida a pennello sopra le piastrelle'],a:0},
  how:['Controllo e pulizia degli scarichi','Demolizione della vecchia guaina se è rovinata (8 €/m²)','Primer bituminoso','Guaina 4 mm armata in poliestere, saldata a fiamma','Risvolti di 20 cm con la scossalina','Messicani nuovi e prova con l’acqua'],
  q3:{q:'Prezzo della guaina nuova su 600 m² (papà 2025)?',o:['20 €/m² + 8 €/m² per la demolizione','13 €/m² demolizione compresa','35 €/m² + 8 €/m² per la demolizione'],a:0},price:'20 €/m² più 8 €/m² per la demolizione (condominio di 638 m², 2025). Su piccole superfici: 30 €/m².'},
 c3:{t:'La macchia che si allarga sempre',see:`Il vicino del piano di sotto ha una macchia d’acqua sul soffitto, proprio sotto il bagno del cliente. Si allarga anche quando non piove da settimane.`,
  q1:{q:'Causa probabile?',o:['Perdita dall’impianto idrico o dallo scarico del bagno','Guaina del tetto','Condensa'],a:0},
  q2:{q:'Come procedi?',o:['Controlli il contatore a rubinetti chiusi e fai un saggio mirato','Apri subito il pavimento del bagno di sopra','Rifai la guaina della terrazza'],a:0},
  how:['Rubinetti chiusi: il contatore gira? (perdita in pressione)','Prova con l’acqua di doccia e wc (perdita di scarico)','Apertura mirata della muratura','Riparazione o sostituzione del tratto in multistrato','Prova di tenuta e chiusura','Ripristino delle piastrelle e del soffitto del vicino'],
  q3:{q:'Come scrive papà il prezzo della ricerca (2025)?',o:['650 € a corpo, escluso il danno reale da quantificare dopo','650 € a corpo, riparazione compresa','A ore, da contare a fine lavoro'],a:0},price:'650 € a corpo per la ricerca, "escluso il costo del danno reale che verrà quantificato dopo averlo visionato".'},
 c4:{t:'Muffa negli angoli della camera',see:`Camera esposta a nord: d’inverno compaiono puntini neri negli angoli in alto e dietro l’armadio. D’estate sparisce. La famiglia asciuga i panni in casa.`,
  q1:{q:'Causa?',o:['Condensa sui muri freddi (ponte termico)','Infiltrazione dal tetto','Risalita dal terreno'],a:0},
  q2:{q:'Cosa proponi?',o:['Lavaggio antimuffa, pittura antimuffa e consigli per arieggiare; nei casi seri, isolamento','Intonaco deumidificante','Guaina liquida sulla parete interna'],a:0},
  how:['Spiegare la causa al cliente (aria, panni, riscaldamento)','Lavaggio con un prodotto antimuffa','Fissativo','Pittura antimuffa in due mani','Se torna: isolamento interno o cappotto'],
  q3:{q:'Pittura lavabile al m² nel computo di papà del 2020?',o:['8 €/m²','5 €/m²','14 €/m²'],a:0},price:'Pittura lavabile 8 €/m² (2020); un appartamento intero con ripristini 2.400 € (2025).'},
 c5:{t:'Muro del piano terra che si sbriciola',see:`Casa a piano terra: la parte bassa dei muri, fino a circa 60 cm, ha l’intonaco gonfio che si sbriciola, con una polverina bianca. La pittura si stacca a bolle.`,
  q1:{q:'Causa?',o:['Umidità di risalita dal terreno','Condensa','Perdita dal tetto'],a:0},
  q2:{q:'Intervento giusto?',o:['Togliere l’intonaco, fare una barriera contro la risalita, intonaco deumidificante','Pittura traspirante ai silicati sopra l’intonaco esistente','Guaina liquida alla base del muro e nuovo intonaco cementizio'],a:0},
  how:['Demolizione dell’intonaco fino a circa 50 cm sopra la macchia','Barriera: taglio del muro o iniezioni chimiche','Guaina o protezione alla base','Intonaco deumidificante macroporoso','Pittura traspirante (mai al quarzo o plastica sopra)'],
  q3:{q:'Lavoro di risanamento di un muro di giardino (papà 2026)?',o:['2.800 €','1.600 €','4.900 €'],a:0},price:'2.800 € a corpo per ponteggio, taglio del muro, guaina, intonaco e pittura (2026).'},
 c6:{t:'Crepa a 45° sopra la porta',see:`In una casa singola è comparsa una crepa obliqua che parte dall’angolo della porta e sale a 45°. In sei mesi si è allargata e la porta adesso striscia sul pavimento.`,
  q1:{q:'Cosa può essere?',o:['Un cedimento della fondazione','Ritiro dell’intonaco','Dilatazione termica'],a:0},
  q2:{q:'Cosa fai?',o:['Chiami un ingegnere, metti i fessurimetri e non stucchi','Apri la crepa, metti rete e malta e ripitturi','Inietti resina nella crepa'],a:0},
  how:['Foto e misura della crepa','Fessurimetri da leggere nel tempo','Indagine dell’ingegnere (fondazioni, terreno, perdite d’acqua)','Consolidamento progettato','Poi lo scuci-cuci e la finitura'],
  q3:{q:'Scuci-cuci, prezzo al m² (2020)?',o:['45 €','25 €','80 €'],a:0},price:'Scuci-cuci 45 €/m² (2020). Il consolidamento delle fondazioni si prezza solo dopo il progetto.'},
 c7:{t:'Facciata scrostata in condominio',see:`L’amministratore chiede un preventivo: la facciata del palazzo di 5 piani ha la pittura sbiadita, zone in cui l’intonaco "suona vuoto" e due cornicioni con i ferri a vista.`,
  q1:{q:'Prima voce del preventivo?',o:['Ponteggio','Battitura dell’intonaco','Lavaggio della facciata'],a:0},
  q2:{q:'Ciclo corretto?',o:['Battitura e demolizione, ferri puliti e passivati, malta R4, fissativo, quarzo in 2 mani','Battitura, malta R4 sui ferri, quarzo in 2 mani','Lavaggio, fissativo, quarzo in 2 mani e ritocchi'],a:0},
  how:['Ponteggio con reti, mantovane e permesso di suolo pubblico','Battitura e demolizione fino al vivo','Trattamento dei ferri e malte R4','Ripristino degli intonaci','Fissativo e quarzo in 2 mani a 24 ore di distanza','Macerie in discarica autorizzata'],
  q3:{q:'Prezzo di papà (2024) al m² per ripristini e pittura, ponteggio escluso?',o:['16 €/m²','9 €/m²','28 €/m²'],a:0},price:'16 €/m² (2024). Il ponteggio a parte: 14–17 €/m² (2018–2019).'},
 c8:{t:'Il cliente vuole unire cucina e salotto',see:`In un appartamento degli anni ’70 il cliente vuole togliere il muro tra cucina e salotto. Il muro è spesso circa 10 cm e non sta sotto una trave del piano di sopra.`,
  q1:{q:'Prima di demolire cosa verifichi?',o:['Che non sia portante, con il tecnico','Lo spessore del muro, col metro','Che il vicino sia d’accordo'],a:0},
  q2:{q:'Che pratica serve?',o:['CILA firmata da un tecnico','Nessuna: è manutenzione ordinaria','Permesso di costruire'],a:0},
  how:['Verifica tecnica: muro non portante','CILA','Protezione dei pavimenti','Demolizione e discarica','Ripristino di pavimento e intonaci dove c’era il muro','Spostamento dell’impianto elettrico e pittura'],
  q3:{q:'Lavoro simile di papà (2025): demolizione della parete e dei placcaggi della cucina?',o:['1.580 €','950 €','2.900 €'],a:0},price:'1.580 € per demolire la parete e il placcaggio della cucina (2025); il lavoro intero della cucina 7.570 €.'},
 c9:{t:'Piastrelle che si gonfiano',see:`In un salone alcune piastrelle si sono alzate "a tenda" al centro della stanza, e altre suonano vuote quando ci cammini sopra.`,
  q1:{q:'Causa probabile?',o:['Mancano i giunti di dilatazione, colla insufficiente o massetto debole','Umidità di risalita','Piastrelle di qualità scadente'],a:0},
  q2:{q:'Riparazione?',o:['Togliere le piastrelle staccate, controllare il massetto, riposare con C2 a doppia spalmatura e lasciare i giunti','Iniettare colla sotto le piastrelle sollevate','Riposare le stesse piastrelle con malta cementizia'],a:0},
  how:['Battitura per mappare le zone vuote','Rimozione delle piastrelle staccate','Verifica del massetto (durezza, umidità)','Riposa con colla C2 e doppia spalmatura','Giunti perimetrali e di frazionamento','Stuccatura'],
  q3:{q:'Posa al m² (papà 2019)?',o:['17 €','11 €','28 €'],a:0},price:'Posa 17 €/m² (2019); oggi 20–35 €/m² a seconda del formato.'},
 c9b:{t:'Pezzi di soffitto caduti',see:`In un condominio degli anni ’60 è caduto un pezzo di intonaco dal soffitto della cucina. Si vedono il fondo rotto delle pignatte e un travetto con i ferri arrugginiti.`,
  q1:{q:'Che fenomeno è?',o:['Sfondellamento del solaio in laterocemento','Infiltrazione dal piano di sopra','Distacco dell’intonaco per umidità'],a:0},
  q2:{q:'Cosa fai subito?',o:['Puntelli il solaio secondo le indicazioni dell’ingegnere','Togli le parti che pendono e intonachi con la rete','Metti un controsoffitto in cartongesso'],a:0},
  how:['Puntellamento con puntelli in acciaio, tavole e travi','Battitura di tutto il solaio','Pulizia dei ferri, sostituzione di quelli consumati, passivante','Ricostruzione dei travetti con malta tixotropica','Rete porta-intonaco fissata','Intonaco, aggrappante e pittura'],
  q3:{q:'Puntellamento dei solai di un appartamento (papà 2026)?',o:['3.600 €','1.800 €','6.500 €'],a:0},price:'Puntellamento 3.600 € (2026); il risanamento dei solai di una casa intera 18.600 € (2025).'},
 c10:{t:'Il wc che rigurgita',see:`Al primo piano di un vecchio condominio il wc scarica lento e c’è cattivo odore. Dietro il rivestimento la colonna di scarico è antica, con i gomiti in fibrocemento.`,
  q1:{q:'Cosa sospetti?',o:['Colonna vecchia, incrostata o rotta, probabilmente con amianto','Il sifone del wc è otturato','Lo scarico del wc ha poca pendenza'],a:0},
  q2:{q:'Intervento?',o:['Nuovo tratto di colonna in PVC pesante Ø100, amianto smaltito da una ditta autorizzata','Spurgo con la sonda e basta','Nuovo tratto in PVC e la colonna vecchia nel cassone con le macerie'],a:0},
  how:['Smontaggio del wc e demolizione del rivestimento','Rimozione dei pezzi in amianto da parte di una ditta autorizzata','Nuova colonna in PVC Ø100 tipo pesante, con gomiti e zanche','Muratura, intonaco, placcaggio e pittura','Rimontaggio del wc'],
  q3:{q:'Prezzo di papà (2025)?',o:['1.800 € + 300 € di amianto','1.100 € + 300 € di amianto','1.800 €, amianto compreso'],a:0},price:'1.800 € + 300 € per lo smaltimento dell’amianto = 2.100 € + IVA (2025).'},
 c11:{t:'Il balcone che gocciola',see:`Sotto un balcone ci sono stalattiti bianche e macchie d’acqua. Sopra, il pavimento ha le fughe aperte e l’acqua ristagna vicino alla porta-finestra.`,
  q1:{q:'Causa?',o:['Guaina assente o rotta e pendenze sbagliate','Condensa','Ferri arrugginiti nel frontalino'],a:0},
  q2:{q:'Intervento?',o:['Rifare il pavimento con guaina, massetto in pendenza e nuovo pavimento','Rifare solo le fughe con stucco epossidico','Guaina liquida trasparente sopra le piastrelle'],a:0},
  how:['Demolizione di pavimento e massetto con battitura','Guaina (o impermeabilizzante liquido) con risvolti e messicano nuovo','Massetto con pendenza ≥1,5%','Pavimento per esterni con colla da esterno','Battiscopa e sgocciolatoio','Macerie in discarica'],
  q3:{q:'Balcone rifatto (papà 2025)?',o:['2.750 €','1.700 €','4.200 €'],a:0},price:'2.750 € a corpo (2025).'},
 c12:{t:'Tegole rotte sul cornicione',see:`Casa al mare: le prime file di tegole sul cornicione sono rotte e spostate, e l’intonaco del cornicione si stacca. In camera, d’inverno, entra un po’ d’acqua vicino al muro esterno.`,
  q1:{q:'Causa?',o:['Tegole rotte e cornicione degradato: l’acqua entra dal bordo del tetto','Condensa','Risalita'],a:0},
  q2:{q:'Intervento?',o:['Ponteggio, ripristino del cornicione e sostituzione delle prime file di tegole','Rifare tutto il tetto','Guaina liquida sul cornicione, senza ponteggio'],a:0},
  how:['Ponteggio','Demolizione delle parti cadenti del cornicione','Trattamento dei ferri con prodotti Sika','Intonaco del cornicione','Smontaggio e rimontaggio delle prime due file di tegole, con le nuove','Fissativo e pittura al quarzo'],
  q3:{q:'Prezzo di papà (2026) per il cornicione con le tegole?',o:['2.450 €','1.500 €','4.800 €'],a:0},price:'2.450 € a corpo (2026, Torre delle Stelle).'}
},

/* ======================= MODELLI DI PREVENTIVO ======================= */
T: [
 {id:'bagno',n:'Bagno completo',ogg:'Preventivo dei lavori di rifacimento del bagno da eseguirsi nell’immobile dell’intestato.',v:[
  {t:'Messa in opera della demolizione di pavimento, placcaggio e sanitari, compreso il carico e il trasporto delle macerie in discarica autorizzata.',u:'a corpo',q:1,p:450},
  {t:'Messa in opera dell’apertura e chiusura di tracce per la realizzazione degli impianti idraulici ed elettrici.',u:'a corpo',q:1,p:400},
  {t:'Fornitura e messa in opera dell’impianto idrico del bagno realizzato con tubi e raccordi in multistrato suddivisi da una centralina che separa ogni punto d’acqua. Scarichi in P.V.C. del tipo pesante.',u:'a corpo',q:1,p:2400},
  {t:'Fornitura e messa in opera dell’impianto elettrico del bagno secondo le normative vigenti.',u:'a corpo',q:1,p:700},
  {t:'Fornitura e messa in opera del ripristino degli intonaci con malte premiscelate.',u:'m²',q:20,p:20},
  {t:'Realizzazione del massetto dosato con sabbia e cemento, battuto e spianato a livello.',u:'m²',q:5,p:45},
  {t:'Fornitura e messa in opera dell’impermeabilizzazione della zona doccia con guaina liquida e bandelle.',u:'a corpo',q:1,p:150},
  {t:'Messa in opera del pavimento in piastrelle di ceramica posato con basi di colla, compresi tagli, sfridi e stuccature.',u:'m²',q:5,p:28},
  {t:'Messa in opera del placcaggio del bagno con piastrelle di ceramica, comprese tutte le rifiniture.',u:'m²',q:20,p:28},
  {t:'Messa in opera del montaggio dei sanitari (wc, bidet, lavabo, doccia) e della rubinetteria con miscelatori.',u:'pezzi',q:4,p:70},
  {t:'Fornitura e messa in opera di una mano di sottofondo fissativo e della tinteggiatura di pareti e soffitto con pittura lavabile.',u:'m²',q:10,p:9}]},
 {id:'guaina',n:'Guaina di una terrazza o lastrico',ogg:'Preventivo dei lavori di rifacimento dell’impermeabilizzazione da eseguirsi nell’immobile dell’intestato Condominio.',v:[
  {t:'Messa in opera della demolizione e asportazione della guaina esistente, compreso il carico e il trasporto in discarica controllata e autorizzata.',u:'m²',q:100,p:8},
  {t:'Fornitura e messa in opera di una mano di primer al fondo esistente con funzione fissativa per la posa della guaina nuova.',u:'m²',q:100,p:3},
  {t:'Fornitura e messa in opera di uno strato di guaina armata in poliestere da 4 mm (marca INDEX o IMPER) saldata a caldo con appositi cannelli, comprese tutte le rifiniture e i risvolti.',u:'m²',q:100,p:20},
  {t:'Messa in opera del ripristino di tutti gli scarichi con la sostituzione dei messicani.',u:'pezzi',q:3,p:90},
  {t:'Montaggio dei parapetti di sicurezza per la durata dei lavori.',u:'a corpo',q:1,p:600}]},
 {id:'balcone',n:'Balcone rifatto',ogg:'Preventivo dei lavori di rifacimento del balcone da eseguirsi nell’immobile dell’intestato.',v:[
  {t:'Demolizione totale del pavimento e del massetto, controllo statico mediante accurata battitura per individuare lesioni allo stato attuale occulte.',u:'m²',q:8,p:35},
  {t:'Ripristino dei ferri di armatura mediante spazzolatura e applicazione di passivante (SIKA), e ripristino del calcestruzzo con malta tixotropica (SIKA TOP 121 o EMACO S88).',u:'a corpo',q:1,p:650},
  {t:'Fornitura e messa in opera della guaina da 4 mm (IMPER) compresa la rete di adesione e il nuovo messicano.',u:'m²',q:8,p:30},
  {t:'Fornitura e messa in opera del massetto con le pendenze e del nuovo pavimento posato con basi di colla per esterni, comprese rifiniture e stuccatura.',u:'m²',q:8,p:95},
  {t:'Fornitura e messa in opera del battiscopa.',u:'m',q:10,p:15},
  {t:'Fornitura e messa in opera di fissativo e pittura al quarzo del frontalino e del sottobalcone, in due mani.',u:'m²',q:6,p:14},
  {t:'Messa in opera del carico dei detriti compreso il trasporto in discarica autorizzata.',u:'a corpo',q:1,p:150}]},
 {id:'facciata',n:'Facciata (ripristino e quarzo)',ogg:'Preventivo dei lavori di restauro conservativo dei prospetti da eseguirsi nell’immobile dell’intestato Condominio.',v:[
  {t:'Fornitura e posa in opera, per il tempo necessario all’esecuzione dei lavori, del ponteggio occorrente, montato secondo normative, completo delle reti di protezione, tavole da ponte, ancoraggi e supporti di sicurezza.',u:'m²',q:300,p:16},
  {t:'Demolizione da eseguirsi fino al vivo della muratura di tutte le parti di intonaco fatiscenti o cadenti, controllo statico mediante accurata battitura.',u:'a corpo',q:1,p:1800},
  {t:'Ripristino dei ferri mediante spazzolatura, accurato lavaggio e applicazione di un additivo passivante (SIKA).',u:'a corpo',q:1,p:900},
  {t:'Ripristino degli intonaci demoliti con malta cementizia ad alto dosaggio additivata (SIKA TOP 121 o EMACO S88), con finitura frattazzata fine.',u:'a corpo',q:1,p:2500},
  {t:'Applicazione preventiva su tutte le superfici da tinteggiare di una mano di fondo di appretto sigillante con funzione isolante e fissativa.',u:'m²',q:300,p:4},
  {t:'Fornitura e messa in opera della tinteggiatura dei prospetti, cornicioni, travi e spallette con pittura plastica al quarzo (COLOSARD BOERO), applicata in due mani a distanza non inferiore alle 24 ore.',u:'m²',q:300,p:10},
  {t:'Abbassamenti, carichi, trasporti e scarichi a rifiuto dei materiali di risulta delle demolizioni.',u:'a corpo',q:1,p:500}]},
 {id:'pittura',n:'Tinteggiatura appartamento',ogg:'Preventivo dei lavori di ripristino e tinteggiatura interna da eseguirsi nell’immobile dell’intestato.',v:[
  {t:'Protezione dei pavimenti e degli arredi per tutta la durata dei lavori.',u:'a corpo',q:1,p:150},
  {t:'Fornitura e messa in opera dei ripristini delle pareti e dei soffitti, con stuccature e rasature.',u:'a corpo',q:1,p:600},
  {t:'Fornitura e messa in opera di una mano di sottofondo con funzione fissativa a tutte le pareti e i soffitti.',u:'m²',q:280,p:2},
  {t:'Fornitura e messa in opera della tinteggiatura di tutte le pareti e soffitti con pittura lavabile in due mani.',u:'m²',q:280,p:7}]},
 {id:'interni',n:'Tramezzi e cartongesso',ogg:'Preventivo dei lavori di modifica degli spazi interni da eseguirsi nell’immobile dell’intestato.',v:[
  {t:'Messa in opera della demolizione dei tramezzi, compreso il carico e il trasporto in discarica autorizzata.',u:'m²',q:10,p:20},
  {t:'Fornitura e messa in opera di tramezzi in mattoni 8-15-30 con malta cementizia dosata a 400 kg.',u:'m²',q:12,p:48},
  {t:'Fornitura e messa in opera degli intonaci con finitura liscia.',u:'m²',q:24,p:20},
  {t:'Fornitura e messa in opera del controsoffitto in cartongesso, comprese le stuccature dei giunti con la rete e la rasatura liscia.',u:'m²',q:15,p:65},
  {t:'Fornitura e messa in opera della controcassa per porta scorrevole a scomparsa (SCRIGNO) comprese le murature.',u:'pezzi',q:1,p:450}]}
]
};

