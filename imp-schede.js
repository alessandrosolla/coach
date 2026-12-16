/* Schede materiale con un tocco: cos'è, che prodotto usa papà, quanto costa, quanto ne serve, foto.
   Prezzi e prodotti di papà: dal listino (IMPD.P, fatture d'acquisto). Le spiegazioni generali e i consumi
   sono indicativi: controlla sempre la scheda tecnica del prodotto che compri.
   Le foto vere non possono stare dentro la pagina (le immagini esterne sono bloccate): il tasto "Vedi foto"
   apre la ricerca immagini, con il nome esatto del prodotto. Il disegno è uno schema, non una foto. */
(function(){
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const eur=n=>Number(n).toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2});
const foto=q=>'https://www.google.com/search?tbm=isch&q='+encodeURIComponent(q);

/* ---------- disegni semplici dell'oggetto ---------- */
const SV={
sacco:'<path d="M38 18h44l6 10v52a6 6 0 0 1-6 6H38a6 6 0 0 1-6-6V28z" fill="#e9d8b8" stroke="#8a6d3b" stroke-width="2.5"/><path d="M38 18l-6 10h56l-6-10" fill="#d6bf92" stroke="#8a6d3b" stroke-width="2.5"/><rect x="42" y="40" width="36" height="24" rx="4" fill="#fff" stroke="#8a6d3b" stroke-width="2"/><text x="60" y="57" text-anchor="middle" font-size="12" font-weight="800" fill="#8a6d3b">25 kg</text>',
secchio:'<path d="M30 30h60l-6 52a6 6 0 0 1-6 5H42a6 6 0 0 1-6-5z" fill="#f3f3ef" stroke="#555" stroke-width="2.5"/><ellipse cx="60" cy="30" rx="30" ry="7" fill="#e3e3dc" stroke="#555" stroke-width="2.5"/><path d="M32 28c6-24 50-24 56 0" fill="none" stroke="#555" stroke-width="2.5"/><rect x="40" y="46" width="40" height="22" rx="4" fill="#fff" stroke="#999" stroke-width="2"/>',
latta:'<rect x="34" y="22" width="52" height="64" rx="5" fill="#34383f" stroke="#1b1d21" stroke-width="2.5"/><ellipse cx="60" cy="22" rx="26" ry="6" fill="#4a4f58" stroke="#1b1d21" stroke-width="2.5"/><path d="M42 18c6-12 30-12 36 0" fill="none" stroke="#1b1d21" stroke-width="2.5"/><rect x="42" y="42" width="36" height="22" rx="3" fill="#f2b705"/>',
rotolo:'<rect x="22" y="38" width="76" height="34" rx="3" fill="#2f3237" stroke="#16181b" stroke-width="2.5"/><ellipse cx="22" cy="55" rx="9" ry="17" fill="#46494f" stroke="#16181b" stroke-width="2.5"/><ellipse cx="22" cy="55" rx="3" ry="6" fill="#fff"/><path d="M98 38c10 0 14 17 0 34" fill="#2f3237"/>',
mattone:'<rect x="14" y="26" width="92" height="46" rx="3" fill="#c46a3e" stroke="#7a3b1c" stroke-width="2.5"/><g fill="#8e4a27"><rect x="26" y="34" width="18" height="30" rx="2"/><rect x="51" y="34" width="18" height="30" rx="2"/><rect x="76" y="34" width="18" height="30" rx="2"/></g>',
blocco:'<rect x="16" y="24" width="88" height="52" rx="3" fill="#bcbcb6" stroke="#6b6b66" stroke-width="2.5"/><g fill="#8e8e88"><rect x="28" y="34" width="26" height="32" rx="2"/><rect x="66" y="34" width="26" height="32" rx="2"/></g>',
lastra:'<rect x="26" y="12" width="68" height="78" rx="2" fill="#f1efe9" stroke="#9c988c" stroke-width="2.5"/><path d="M26 30h68M26 48h68M26 66h68" stroke="#d5d1c4" stroke-width="1.5"/><text x="60" y="56" text-anchor="middle" font-size="11" font-weight="800" fill="#9c988c">12,5 mm</text>',
tubo:'<path d="M18 70c0-30 20-40 40-40s44 8 44-14" fill="none" stroke="#cfd3d8" stroke-width="12" stroke-linecap="round"/><path d="M18 70c0-30 20-40 40-40s44 8 44-14" fill="none" stroke="#e8654a" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 9"/>',
tondini:'<g stroke="#6b5a4a" stroke-width="6" stroke-linecap="round"><path d="M16 36h88"/><path d="M16 50h88"/><path d="M16 64h88"/></g><g stroke="#a58b72" stroke-width="2" stroke-dasharray="3 5"><path d="M16 36h88M16 50h88M16 64h88"/></g>',
cassone:'<path d="M12 34h96l-10 46H22z" fill="#e4912a" stroke="#8a5412" stroke-width="2.5"/><path d="M12 34h96" stroke="#8a5412" stroke-width="5"/><path d="M26 50h68M30 64h60" stroke="#b86f12" stroke-width="2"/>',
betoniera:'<path d="M34 22h34l14 34H48z" fill="#e8b23a" stroke="#8a6410" stroke-width="2.5"/><path d="M48 56h34l-6 18H54z" fill="#d1d1cb" stroke="#6b6b66" stroke-width="2.5"/><circle cx="46" cy="84" r="6" fill="#333"/><circle cx="82" cy="84" r="6" fill="#333"/>',
piastrella:'<g stroke="#8d8a82" stroke-width="2"><rect x="20" y="16" width="38" height="38" fill="#d9d5ca"/><rect x="62" y="16" width="38" height="38" fill="#e7e3d8"/><rect x="20" y="58" width="38" height="38" fill="#e7e3d8"/><rect x="62" y="58" width="38" height="38" fill="#d9d5ca"/></g>',
sabbia:'<path d="M8 84c14-30 30-52 52-52s38 22 52 52z" fill="#e2c98a" stroke="#a68a45" stroke-width="2.5"/><g fill="#c8ac66"><circle cx="48" cy="66" r="2"/><circle cx="70" cy="56" r="2"/><circle cx="60" cy="74" r="2"/><circle cx="82" cy="70" r="2"/></g>'};
const svg=k=>`<svg viewBox="0 0 120 100" style="width:120px;height:100px;flex:none" aria-hidden="true">${SV[k]||SV.sacco}</svg>`;

/* ---------- le schede ----------
   id = id del listino di papà (IMPD.P). Se non c'è, il prezzo non è nei dati di papà. */
const M=[
{id:'m_colla',n:'Colla per piastrelle',k:'sacco',q:'sacco colla per piastrelle gres 25 kg C2',
 che:'Polvere a base di cemento e resine: si mescola con acqua e si stende con la spatola dentata sotto la piastrella.',
 serve:'Fa aderire pavimenti e rivestimenti al sottofondo. È il materiale più importante di una posa: una colla sbagliata fa staccare le piastrelle.',
 papa:'Weber.col, Progres, Mapei P9 (sacco da 25 kg). Sono i prodotti delle fatture di papà.',
 cons:'Circa 5 kg al m² (stima): un sacco copre circa 5 m². Più grande è la piastrella, più colla serve.',
 scegli:'Per il gres porcellanato in casa si usa di norma una colla di classe C2 (migliorata). Per grandi formati, esterni o pavimenti con riscaldamento serve una S1 (deformabile). Controlla la classe scritta sul sacco.',
 att:'Non va stesa più di quanto si posa in 15–20 minuti. Il fondo deve essere pulito, asciutto e planare.'},
{id:'m_prem',n:'Malta / intonaco premiscelato',k:'sacco',q:'sacco intonaco premiscelato 25 kg malta',
 che:'Sabbia, cemento e additivi già mescolati in fabbrica: in cantiere basta aggiungere acqua.',
 serve:'Intonaci di pareti, murature di tramezzi e blocchi, riempimenti. Dà sempre lo stesso risultato, senza dosare a occhio.',
 papa:'Linee MX 130, NX 120, FX 60, IP 610 (sacco da 25 kg), come nelle fatture di papà.',
 cons:'Intonaco di circa 2 cm: circa 15 kg al m² (stima), cioè 0,6 sacchi al m².',
 att:'Cambia il tipo a seconda dell\'uso: muratura, intonaco, finitura. Controlla il codice sul sacco.'},
{id:'m_cem',n:'Cemento 32.5',k:'sacco',q:'sacco cemento 32.5 25 kg',
 che:'Il legante di malte e calcestruzzi. 32.5 indica la resistenza che raggiunge, in megapascal.',
 serve:'Massetti, malte fatte in cantiere, piccole gettate. Da solo non si usa: si mescola con sabbia, ghiaia e acqua.',
 papa:'Cemento 32.5 in sacco da 25 kg, fatture di papà 2026.',
 cons:'Circa 300 kg di cemento per m³ di massetto (stima).',
 att:'Si indurisce con l\'umidità: tieni i sacchi coperti e all\'asciutto.'},
{id:'m_cls',n:'Calcestruzzo preconfezionato',k:'betoniera',q:'autobetoniera calcestruzzo preconfezionato getto',
 che:'Calcestruzzo già pronto, portato dall\'autobetoniera. Rck 30 indica la resistenza: 30 N/mm².',
 serve:'Fondazioni, solette, pilastri, cordoli, gettate grandi.',
 papa:'Rck 30, consegnato. Pompa e chiamata sono a parte (fatture di papà 2026).',
 cons:'Si ordina a m³. Conta anche lo spreco: ordina un po\' di più del volume calcolato.',
 att:'Una volta arrivato non aspetta: la gettata va organizzata prima.'},
{id:'m_for',n:'Mattone forato',k:'mattone',q:'mattone forato 8x15x30 tramezzo laterizio',
 che:'Mattone di laterizio con fori dentro: leggero e isolante.',
 serve:'Tramezzi interni (muri che dividono le stanze e non portano peso).',
 papa:'Forato 8×15×30/33, fatture di papà 2026.',
 cons:'Circa 22 pezzi al m² di muro da 8 cm.',
 att:'Non è strutturale: non porta carichi.'},
{id:'m_blo',n:'Blocco di cemento',k:'blocco',q:'blocco cemento 20x25x40 muratura',
 che:'Blocco di calcestruzzo, spesso con camere vuote.',
 serve:'Muretti, recinzioni, murature esterne e di cantina.',
 papa:'Blocco 20×25×40, fatture di papà 2026.',
 cons:'Circa 10 pezzi al m² (stima).',
 att:'Pesa: attenzione a trasporto e schiena.'},
{id:'m_gua',n:'Guaina bituminosa',k:'rotolo',q:'rotolo guaina bituminosa 4 mm impermeabilizzazione terrazzo',
 che:'Rotolo di bitume armato che si salda con la fiamma. 4 mm è lo spessore.',
 serve:'Impermeabilizza terrazzi, coperture e balconi, prima della pavimentazione.',
 papa:'Rotolo 4 mm, fatture di papà 2026.',
 cons:'Un rotolo da 10 m² copre circa 8,5 m² con i sormonti.',
 att:'Si posa con il cannello: lavoro da fare con esperienza. I sormonti e gli angoli sono i punti dove perde.'},
{id:'m_pri',n:'Primer bituminoso',k:'latta',q:'primer bituminoso latta 20 litri',
 che:'Vernice nera liquida che si stende prima della guaina.',
 serve:'Fa attaccare bene la guaina al sottofondo.',
 papa:'Non è nelle fatture di papà: il prezzo è di mercato 2026, indicativo.',
 cons:'Circa 80 m² per latta (stima).',
 att:'Aspetta che sia asciutto prima di saldare la guaina.'},
{id:'m_r4',n:'Malta R4 per cemento armato',k:'sacco',q:'malta tixotropica R4 ripristino cemento armato sacco',
 che:'Malta speciale per ricostruire calcestruzzo rovinato. R4 è la classe strutturale più alta. Tixotropica vuol dire che non cola, anche a soffitto.',
 serve:'Balconi, frontalini e pilastri con il copriferro caduto e i ferri a vista.',
 papa:'Nei preventivi di papà: SikaTop 121, Emaco S88, Geolite. Prezzo di mercato 2026.',
 cons:'Circa 1,5 sacchi al m² con 2–3 cm di spessore (stima).',
 att:'Prima si pulisce il ferro dalla ruggine e si mette il passivante. Senza, la ruggine torna.'},
{id:'m_pitt',n:'Pittura lavabile per interni',k:'secchio',q:'pittura lavabile interni secchio 14 litri',
 che:'Pittura murale per interni che si lava con una spugna umida.',
 serve:'Pareti e soffitti di case e uffici.',
 papa:'Non c\'è una marca fissa nelle fatture: prezzo di mercato 2026, indicativo.',
 cons:'Un secchio da 14 L copre circa 70 m² con due mani (stima).',
 att:'La preparazione (stucco, carteggiatura) conta più della pittura.'},
{id:'m_qua',n:'Pittura al quarzo',k:'secchio',q:'pittura al quarzo Boero Super Quarz 25 kg facciata',
 che:'Pittura con granuli di quarzo, ruvida e resistente. Si usa fuori.',
 serve:'Facciate esterne: protegge dalla pioggia e resiste all\'usura.',
 papa:'Boero Super Quarz, 25 kg, fatture di papà 2024–2026.',
 cons:'Circa 0,75 kg al m² con due mani (stima).',
 att:'Prima del quarzo va dato il fissativo.'},
{id:'m_gres',n:'Gres porcellanato',k:'piastrella',q:'piastrelle gres porcellanato pavimento',
 che:'Piastrella di ceramica cotta ad altissima temperatura: poco porosa, durissima.',
 serve:'Pavimenti e rivestimenti di interni ed esterni.',
 papa:'Non è nelle fatture di papà: prezzo di mercato 2026 per un gres economico, indicativo.',
 cons:'Si ordina a m². Aggiungi il 10% per tagli e scarti.',
 att:'Tieni qualche scatola in più: lo stesso lotto, nel tempo, può cambiare tonalità.'},
{id:'m_mult',n:'Tubo multistrato',k:'tubo',q:'tubo multistrato 16 20 idraulica rotolo',
 che:'Tubo di plastica con uno strato di alluminio dentro: si piega e non arrugginisce.',
 serve:'Impianti idrici e di riscaldamento.',
 papa:'Tubo nudo Ø16–20, fatture di papà 2023–2025.',
 cons:'Si calcola a metri di percorso.',
 att:'Il prezzo è del tubo nudo: raccordi e guaina sono a parte.'},
{id:'m_ferro',n:'Tondino per cemento armato',k:'tondini',q:'tondino ferro per cemento armato B450C',
 che:'Barra d\'acciaio con le nervature: dà al calcestruzzo la resistenza a trazione.',
 serve:'Armatura di fondazioni, travi, pilastri, solette.',
 papa:'Non è nelle fatture di papà: prezzo di mercato 2026, indicativo.',
 cons:'Si calcola a kg dal progetto del calcolatore strutturale.',
 att:'B450C indica il tipo di acciaio: serve la marcatura sulla barra.'},
{id:'m_cart',n:'Lastra di cartongesso',k:'lastra',q:'lastra cartongesso 120x200 12,5 mm',
 che:'Pannello di gesso rivestito di cartone, si fissa su una struttura metallica.',
 serve:'Pareti divisorie leggere, controsoffitti, rivestimenti.',
 papa:'Non è nelle fatture di papà: prezzo di mercato 2026, indicativo.',
 cons:'Circa 0,46 lastre al m², con il 10% di sfrido.',
 att:'Il cartongesso verde è per i luoghi umidi; non è un impermeabilizzante.'},
{id:'m_cass',n:'Cassone macerie',k:'cassone',q:'cassone scarrabile macerie cantiere noleggio',
 che:'Contenitore noleggiato, portato e ritirato dalla ditta di smaltimento.',
 serve:'Raccogliere le macerie dei lavori e smaltirle a norma.',
 papa:'Non è nelle fatture di papà: prezzo di mercato 2026 (noleggio e smaltimento).',
 cons:'Dipende dal volume delle demolizioni.',
 att:'Non si può riempire con materiali diversi dagli inerti: costa di più.'},
{id:'sabbia',n:'Sabbia',k:'sabbia',q:'sabbia per edilizia mucchio cantiere',
 che:'Inerte fine per malte e massetti.',serve:'Si mescola con cemento e acqua.',
 papa:'Non è nelle fatture di papà: il prezzo è una stima. Chiedilo alla rivendita.',cons:'Circa 0,08 tonnellate al m² per un massetto (stima).',att:'Deve essere pulita: terra e argilla indeboliscono la malta.'},
{id:'fissativo',n:'Fissativo',k:'secchio',q:'fissativo per muri secchio',
 che:'Liquido che si stende sul muro prima della pittura.',serve:'Consolida il fondo e uniforma l\'assorbimento.',
 papa:'Non è nelle fatture di papà: il prezzo è una stima.',cons:'Circa 80 m² per secchio da 10 L (stima).',att:'Va tutto diluito come dice il produttore.'}
];
const RX=[[/^colla/i,'m_colla'],[/^malta r4|^malta tixotrop|r4 per/i,'m_r4'],[/^(intonaco(?! deumid)|malta prem)/i,'m_prem'],[/^cemento 32|^cemento$/i,'m_cem'],[/^calcestruzzo/i,'m_cls'],[/forat|^mattone/i,'m_for'],[/^blocchett|^blocco di cem/i,'m_blo'],[/^guaina bitum/i,'m_gua'],[/^primer bitum/i,'m_pri'],[/^pittura lavabile/i,'m_pitt'],[/^pittura al quarzo/i,'m_qua'],[/^gres/i,'m_gres'],[/^tubo multistrato/i,'m_mult'],[/^tondino/i,'m_ferro'],[/^lastra|^cartongesso/i,'m_cart'],[/^cassone/i,'m_cass'],[/^sabbia/i,'sabbia'],[/^fissativo$/i,'fissativo']];
const find=n=>{const s=String(n||'');const r=RX.find(x=>x[0].test(s));return r?r[1]:null};
const byId=id=>M.find(m=>m.id===id);
const price=id=>{const D=window.IMPD;return D&&D.P?D.P.find(p=>p.id===id):null};

/* ---------- la scheda ---------- */
let box=null;
function ensure(){if(box)return box;
 const st=document.createElement('style');st.textContent=`
 .imS{position:fixed;inset:0;z-index:99990;background:rgba(20,20,20,.45);display:none;align-items:flex-end;justify-content:center}
 .imS.on{display:flex}.imS>div{background:var(--bg,#fff);color:var(--ink,#222);width:100%;max-width:560px;max-height:88vh;overflow:auto;border-radius:22px 22px 0 0;padding:18px 18px 28px;box-sizing:border-box}
 .imS h2{margin:0 0 4px;font-size:22px}.imS .hd{display:flex;gap:14px;align-items:center}.imS .x{margin-left:auto;border:0;background:#0001;border-radius:99px;width:40px;height:40px;font-size:20px;flex:none}
 .imS .bx{border:1px solid var(--line,#ddd);border-radius:14px;padding:12px 14px;margin-top:10px;font-size:15px;line-height:1.45}.imS .bx b.t{display:block;font-size:12px;letter-spacing:.5px;text-transform:uppercase;color:var(--mut,#777);margin-bottom:3px}
 .imS .pa{background:#fff4e0;border-color:#f0c070}.imS .pr{font-size:26px;font-weight:800}.imS .pr small{font-size:14px;font-weight:600;color:var(--mut,#777)}
 .imS a.ft{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:12px;min-height:48px;border-radius:14px;background:#2a6bd8;color:#fff;font-weight:800;text-decoration:none}
 .mx{border-bottom:2px dotted #2a6bd8;cursor:pointer}.mx:after{content:' ⓘ';color:#2a6bd8;font-size:.8em}
 a.ftl{display:inline-block;margin-top:6px;font-size:13px;font-weight:800;color:#2a6bd8;text-decoration:none;border:1px solid #2a6bd855;border-radius:99px;padding:4px 10px}`;
 document.head.appendChild(st);
 box=document.createElement('div');box.className='imS';box.innerHTML='<div role="dialog" aria-modal="true"></div>';document.body.appendChild(box);
 box.addEventListener('click',e=>{if(e.target===box||e.target.closest('.x'))box.classList.remove('on')});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')box.classList.remove('on')});
 return box}
function open(ref){const id=byId(ref)?ref:find(ref);const m=byId(id);if(!m)return false;
 const b=ensure(),p=price(m.id);
 const pr=p?`<div class="bx"><b class="t">Quanto costa (prezzo di papà)</b><span class="pr">${eur(p.p)} <small>${esc(p.u||'')}</small></span>${p.r?`<div>Nelle fatture: da ${esc(p.r)}</div>`:''}<div style="color:var(--mut,#777);font-size:13px">Fonte: ${esc(p.f||'')}</div></div>`:`<div class="bx"><b class="t">Prezzo</b>Non c\'è nei dati di papà. Chiedi il prezzo alla rivendita e segnalo qui.</div>`;
 b.firstChild.innerHTML=`<div class="hd">${svg(m.k)}<div style="flex:1"><h2>${esc(m.n)}</h2><div style="color:var(--mut,#777);font-size:13px">Disegno schematico, non una foto</div></div><button class="x" aria-label="Chiudi">✕</button></div>
 <div class="bx pa"><b class="t">Quale usa papà</b>${esc(m.papa)}</div>${pr}
 <div class="bx"><b class="t">Cos'è</b>${esc(m.che)}</div>
 <div class="bx"><b class="t">A cosa serve</b>${esc(m.serve)}</div>
 <div class="bx"><b class="t">Quanto ne serve</b>${esc(m.cons)}</div>
 ${m.scegli?`<div class="bx"><b class="t">Quale scegliere</b>${esc(m.scegli)}</div>`:''}
 <div class="bx"><b class="t">Attenzione</b>${esc(m.att)}</div>
 <a class="ft" href="${foto(m.q)}" target="_blank" rel="noopener">📷 Vedi foto del prodotto</a>
 <div style="font-size:12px;color:var(--mut,#777);margin-top:8px">Consumi e spiegazioni generali sono indicativi: la scheda tecnica del prodotto che compri vale più. La foto si apre fuori dalla pagina.</div>`;
 b.classList.add('on');b.firstChild.scrollTop=0;return true}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-mat]');if(!t)return;if(open(t.dataset.mat)){e.preventDefault();e.stopPropagation()}},true);
window.IMPS={open,find,foto,M,link:(n,label)=>find(n)?`<span class="mx" data-mat="${esc(find(n))}">${esc(label||n)}</span>`:esc(label||n),
 fotoLink:(q,t)=>`<a class="ftl" href="${foto(q)}" target="_blank" rel="noopener">📷 ${esc(t||'Vedi foto')}</a>`};
})();
