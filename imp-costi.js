/* "Quanto costa un lavoro": dal costo vero al prezzo da chiedere.
   Prezzi di materiali e manodopera: dal listino di papà (imp-data.js, fatture e computi) e da tabelle ANCE.
   Ore per m² e consumi: STIME DI PARTENZA, tutte modificabili. Vanno corrette con i consuntivi di papà.
   Ponteggio: mercato 2026 (studiomadera.it, prezzario FVG 2025, idealista) e prezzi di papà 2018–2019.
   L'interfaccia usa gli strumenti di impresa.js (ctx) e si apre da IMPK.open(). */
(function(){
const D=window.IMPD;if(!D||!D.P)return;
const PR=id=>D.P.find(p=>p.id===id);
const pv=(id,d)=>{const p=PR(id);return p?Number(p.p):d};
const pf=id=>{const p=PR(id);return p?p.f:'stima'};
const num=x=>{const n=parseFloat(String(x==null?'':x).replace(',','.'));return isFinite(n)?n:0};
const val=(x,v)=>typeof x==='function'?x(v):x;
const GD=()=>({oc:pv('mo1',27),os:pv('mo3',33),sg:15,ut:10});
const PD={first:22,extra:4,h:.25,tr:1,us:1};

/* ---------- i lavori ----------
   mats: r = m² (o m) coperti da una unità di materiale · c = unità di materiale per m² · p = prezzo di una unità
   ore: s = ore operaio specializzato per unità · c = ore operaio comune per unità
   ex: costi a parte, a = € per unità di lavoro */
const JOBS=[
{id:'pitt',g:'Interni',t:'Tinteggiatura interna',u:'m²',q:100,qd:'m² di pareti e soffitti da dipingere (non il pavimento)',papa:'pitt',
 pars:[{k:'st',l:'Stato delle pareti',sel:['Buone: basta la pittura','Da stuccare e carteggiare','Molto rovinate: rasatura']}],
 mats:[{n:'Pittura lavabile, 2 mani',um:'secchio da 14 L',r:70,p:()=>pv('m_pitt',65),f:()=>'Prezzo: '+pf('m_pitt')+'. Un secchio copre circa 70 m² con due mani (stima).'}],
 ore:{s:v=>[.17,.32,.50][v.st],c:0},
 ex:[{n:'Teli, nastro, rulli, pennelli',a:.3,f:'Stima'},{n:'Stucco, fissativo, rasante',a:v=>[0,.8,2.2][v.st],f:'Stima, dipende dallo stato delle pareti'}],
 nota:'Il prezzo lo decide la preparazione, non la pittura: con pareti rovinate le ore quasi triplicano e il materiale pesa poco.'},
{id:'into',g:'Interni',t:'Intonaco civile per interni',u:'m²',q:60,qd:'m² di parete da intonacare',papa:'into',
 mats:[{n:'Intonaco premiscelato (circa 2 cm)',um:'sacco da 25 kg',c:.6,p:()=>pv('m_prem',3.2),f:()=>'Prezzo: '+pf('m_prem')+'. Circa 15 kg al m² (stima).'}],
 ore:{s:.3,c:.25},ex:[{n:'Rasante di finitura, paraspigoli, guide',a:.8,f:'Stima'}],
 nota:'Il tempo non è nello stendere ma nel preparare: guide, spigoli, pulizia. Su stanze piccole le ore al m² salgono.'},
{id:'tram',g:'Interni',t:'Tramezzo in forati da 8 cm',u:'m²',q:12,qd:'m² di muro (altezza × lunghezza, tolte le porte)',papa:'tram',
 mats:[{n:'Mattone forato 8×15×30',um:'pezzo',c:22.2,p:()=>pv('m_for',.61),f:()=>'Prezzo: '+pf('m_for')+'. Circa 22 pezzi al m².'},
  {n:'Malta premiscelata',um:'sacco da 25 kg',c:.3,p:()=>pv('m_prem',3.2),f:()=>'Prezzo: '+pf('m_prem')}],
 ore:{s:.55,c:.3},ex:[{n:'Trasporto e sfridi',a:.6,f:'Stima'}],
 nota:'Il materiale è solo un terzo del costo: il resto è il muratore. Per questo i prezzi a giornata contano più dei prezzi dei mattoni.'},
{id:'posap',g:'Interni',t:'Posa pavimento in gres (sola posa)',u:'m²',q:40,qd:'m² di pavimento',papa:'posap',
 pars:[{k:'gres',l:'Piastrelle comprate da te (€/m², 0 se le compra il cliente)',d:0}],
 mats:[{n:'Colla per piastrelle',um:'sacco da 25 kg',c:.2,p:()=>pv('m_colla',11),f:()=>'Prezzo: '+pf('m_colla')+'. Circa 5 kg al m² (stima).'}],
 ore:{s:.45,c:.1},ex:[{n:'Fuga, distanziatori, taglio',a:.7,f:'Stima'},{n:'Piastrelle (con il 10% di sfrido)',a:v=>v.gres*1.1,f:'Se le compri tu, lo scarto si paga'}],
 nota:'La posa è lavoro specializzato, a ore. I formati grandi (60×120) si posano più lentamente: chiedi un prezzo maggiore.'},
{id:'mass',g:'Interni',t:'Massetto sabbia-cemento (5 cm)',u:'m²',q:50,qd:'m² di pavimento',
 mats:[{n:'Cemento 32.5',um:'sacco da 25 kg',c:.6,p:()=>pv('m_cem',5.42),f:()=>'Prezzo: '+pf('m_cem')+'. Circa 300 kg di cemento a m³ di massetto.'},
  {n:'Sabbia',um:'tonnellata',c:.08,p:35,f:'Stima di mercato: chiedi il prezzo alla rivendita'}],
 ore:{s:.2,c:.3},ex:[{n:'Trasporto e rete, se serve',a:.5,f:'Stima'}],
 nota:'Se il massetto va a quota (con pendenze, in un bagno) le ore salgono parecchio.'},
{id:'dem',g:'Interni',t:'Demolizione pavimento e smaltimento',u:'m²',q:30,qd:'m² di pavimento o rivestimento da togliere',papa:'rimriv',
 ore:{s:0,c:.35},
 ex:[{n:'Smaltimento macerie (cassone)',a:()=>pv('m_cass',350)/5*.05,f:()=>'Un cassone da 5 m³ costa circa '+pv('m_cass',350)+' €; si stima 0,05 m³ di macerie al m².'},{n:'Sacchi, nolo martello, usura',a:.8,f:'Stima'}],
 nota:'Lo smaltimento si dimentica: sono quasi 4 € al m² che il cliente deve pagare.'},
{id:'cart',g:'Interni',t:'Controsoffitto in cartongesso',u:'m²',q:20,qd:'m² di soffitto',papa:'cart',
 mats:[{n:'Lastra 120×200 da 12,5 mm',um:'lastra',c:.46,p:()=>pv('m_cart',8.5),f:()=>'Prezzo: '+pf('m_cart')+'. Con il 10% di sfrido.'}],
 ore:{s:.8,c:.3},ex:[{n:'Profili, pendini, viti, stucco, nastro',a:6,f:'Stima'}],
 nota:'Il controsoffitto è soprattutto ore: due persone, in alto, con la quota da rispettare.'},
{id:'facc',g:'Facciate',t:'Facciata: ripristini, fissativo e quarzo',u:'m²',q:200,qd:'m² di facciata da dipingere',papa:'facc',pont:true,
 pars:[{k:'rip',l:'Parte della facciata da ripristinare (%)',d:5}],
 mats:[{n:'Pittura al quarzo, 2 mani',um:'secchio da 25 kg',r:33,p:()=>pv('m_qua',52),f:()=>'Prezzo: '+pf('m_qua')+'. Circa 0,75 kg al m² con due mani (stima).'},
  {n:'Fissativo',um:'secchio da 10 L',r:80,p:40,f:'Stima di mercato'},
  {n:'Malta R4 per i ripristini',um:'sacco da 25 kg',c:v=>v.rip/100*1.5,p:()=>pv('m_r4',35),f:()=>'Prezzo: '+pf('m_r4')+'. Circa 1,5 sacchi per ogni m² ripristinato.',lock:1}],
 ore:{s:v=>v.rip/100*1.6,c:.18},
 ex:[{n:'Passivante per i ferri, tasselli, primer',a:v=>v.rip/100*8,f:'Stima, per ogni m² ripristinato'},{n:'Idropulitrice e attrezzatura',a:.2,f:'Stima'}],
 nota:'La percentuale di ripristini è l’incognita più grande: 5% o 15% cambiano il prezzo di un terzo. Si misura battendo la facciata con il martello al sopralluogo.'},
{id:'ripr',g:'Facciate',t:'Ripristino di cemento armato (frontalini, solette)',u:'m²',q:12,qd:'m² di cemento da ripristinare',pont:true,
 mats:[{n:'Malta R4 per cemento armato',um:'sacco da 25 kg',c:1.5,p:()=>pv('m_r4',35),f:()=>'Prezzo: '+pf('m_r4')+'. Circa 1,5 sacchi per m² (spessore 2–3 cm).'}],
 ore:{s:1.6,c:.4},ex:[{n:'Passivante ferri, primer, tasselli',a:8,f:'Stima'},{n:'Smaltimento del calcinaccio',a:3,f:'Stima'}],
 nota:'Il ripristino è lavoro a mano e a ore: è la voce dove si perde di più se si prezza a corpo senza aver battuto la parte ammalorata. Papà ha chiesto 2.240 € per un balcone condominiale (2024): quanti m² erano?'},
{id:'blocch',g:'Facciate',t:'Muro in blocchetti di cemento (recinzione)',u:'m²',q:20,qd:'m² di muro',papa:'blocch',
 mats:[{n:'Blocchetto 40×20×25',um:'pezzo',c:10,p:()=>pv('m_blo',1.47),f:()=>'Prezzo: '+pf('m_blo')+'. Dieci pezzi al m².'},
  {n:'Malta premiscelata',um:'sacco da 25 kg',c:.5,p:()=>pv('m_prem',3.2),f:()=>'Prezzo: '+pf('m_prem')}],
 ore:{s:.8,c:.5},ex:[{n:'Ferro, calcestruzzo di riempimento',a:6,f:'Stima'}],
 nota:'Il blocchetto è pesante: il montacarichi e il trasporto in cantiere cambiano le ore.'},
{id:'guaina',g:'Impermeabilizzazioni',t:'Guaina 4 mm su terrazza',u:'m²',q:60,qd:'m² di terrazza (compresi i risvolti)',papa:'guaina',
 mats:[{n:'Guaina bituminosa 4 mm',um:'rotolo',r:8.5,p:()=>pv('m_gua',46),f:()=>'Prezzo: '+pf('m_gua')+'. Un rotolo da 10 m² ne copre circa 8,5 con i sormonti.'},
  {n:'Primer bituminoso',um:'latta da 20 L',r:80,p:()=>pv('m_pri',80),f:()=>'Prezzo: '+pf('m_pri')+'. Circa 0,25 L al m².'}],
 ore:{s:.25,c:.1},ex:[{n:'Gas, fiamma, bombole',a:.4,f:'Stima'}],
 nota:'Sulle piccole superfici (terrazzini, pensiline) il prezzo al m² sale: papà chiede 30 € invece di 20, perché il tempo di preparazione resta lo stesso.'}
];

/* ---------- calcoli ---------- */
function pontCost(area,mesi,P,G){
 const nol={first:area*P.first,extra:Math.max(0,mesi-1)*area*P.extra};
 const own={sq:area*P.h*G.oc,tr:area*P.tr,us:area*mesi*P.us};
 return{nol:nol,own:own,tn:nol.first+nol.extra,to:own.sq+own.tr+own.us,area:area,mesi:mesi};
}
function calc(job,st,G,P){
 st=st||{};const v={};(job.pars||[]).forEach(p=>{v[p.k]=num(st.pars&&st.pars[p.k]!=null?st.pars[p.k]:(p.sel?0:p.d))});
 const q=num(st.q!=null?st.q:job.q),ov=st.ov||{};
 const pick=(k,d)=>ov[k]!=null&&ov[k]!==''?num(ov[k]):d;
 const mats=(job.mats||[]).map((m,i)=>{let per,lab;
  if(m.r!==undefined){const R=pick('r'+i,val(m.r,v));per=R>0?1/R:0;lab='1 '+m.um+' ogni '+fm(R)+' '+job.u}
  else{const C=pick('c'+i,val(m.c,v));per=C;lab=fm(C)+' '+m.um+' per '+job.u}
  const p=pick('p'+i,val(m.p,v));return{n:m.n,per:per,p:p,um:m.um,tot:q*per*p,lab:lab,i:i,m:m}});
 const ex=(job.ex||[]).map((e,i)=>{const a=pick('a'+i,val(e.a,v));return{n:e.n,a:a,tot:q*a,i:i,e:e}});
 const hs=pick('hs',val(job.ore.s,v)),hc=pick('hc',val(job.ore.c,v));
 const lab={hs:hs,hc:hc,ts:q*hs*G.os,tc:q*hc*G.oc};lab.tot=lab.ts+lab.tc;
 let pont=null;if(job.pont&&st.pont){const area=num(st.pa!=null&&st.pa!==''?st.pa:q),mesi=num(st.mesi!=null?st.mesi:2)||1;pont=pontCost(area,mesi,P,G);pont.mode=st.mode==='own'?'own':'nol';pont.tot=(pont.mode==='own'?pont.to:pont.tn)+num(st.suolo)}
 const mt=mats.reduce((a,x)=>a+x.tot,0),et=ex.reduce((a,x)=>a+x.tot,0);
 const direct=mt+et+lab.tot+(pont?pont.tot:0);
 const sg=direct*G.sg/100,ut=(direct+sg)*G.ut/100,price=direct+sg+ut;
 return{q:q,v:v,mats:mats,ex:ex,lab:lab,pont:pont,mt:mt,et:et,direct:direct,sg:sg,ut:ut,price:price,unit:q?price/q:0,du:q?direct/q:0};
}
const nf=(n,d)=>Number(n).toLocaleString('it-IT',{minimumFractionDigits:d,maximumFractionDigits:d});
function fm(n){n=Number(n)||0;return Math.abs(n)>=100||n%1===0?nf(n,0):Math.abs(n)>=10?nf(n,1):nf(n,2)}
const e0=n=>'€ '+nf(Math.round(n),0),e2=n=>'€ '+nf(n,2);

/* ---------- interfaccia ---------- */
let C=null,K=null,B=null;
const esc=s=>C.esc(s);
function load(){K=C.S.get('k',{})||{};K.g=Object.assign(GD(),K.g||{});K.p=Object.assign({},PD,K.p||{});K.j=K.j||{};K.rooms=K.rooms||[];K.pn=Object.assign({L:20,H:9,mesi:2,suolo:0},K.pn||{});K.room=Object.assign({l:4,w:3.5,h:2.7,d:1,f:1,s:1},K.room||{})}
const save=()=>C.S.set('k',K);
const css=`.ik-top{margin-top:12px;border-radius:24px;padding:16px 18px;background:linear-gradient(140deg,#2d2b3a,#4a3f5c);color:#fff}
.ik-top small{display:block;color:#d9d2e6;font-weight:700;font-size:13px}.ik-top b{display:block;font-size:34px;font-weight:900;line-height:1.1;margin:2px 0}
.ik-top span{font-weight:800;color:#ffd58a}
.ik-f{display:grid;grid-template-columns:minmax(0,1fr) 104px;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid var(--line)}
.ik-f:last-child{border:0}.ik-f span{font-size:15px;font-weight:700;line-height:1.25}.ik-f small{display:block;color:var(--mut);font-weight:600;font-size:12px;margin-top:2px}
.ik-f input,.ik-f select{font:inherit;font-size:16px;padding:10px;border-radius:12px;border:2px solid #e6e0d6;background:#fff;text-align:right;min-height:44px;width:100%;color:var(--ink)}
.ik-f.sel{grid-template-columns:1fr}.ik-f.sel select{text-align:left}
.ik-f input.ch{border-color:var(--ocra)}
.ik-t{width:100%;border-collapse:collapse;font-size:15px}.ik-t td{padding:6px 0;border-bottom:1px solid var(--line);vertical-align:top}.ik-t td:last-child{text-align:right;font-weight:800;white-space:nowrap;padding-left:10px}
.ik-t tr.sub td{font-weight:900;border-bottom:2px solid var(--ink)}.ik-t tr.big td{font-size:18px;font-weight:900;color:var(--ocra);border:0}
.ik-t small{display:block;color:var(--mut);font-weight:600;font-size:12px}
.ik-job{display:flex;justify-content:space-between;gap:10px;align-items:center;width:100%;text-align:left;background:var(--card);box-shadow:var(--sh);border-radius:18px;padding:12px 14px;margin-top:8px;min-height:60px}
.ik-job b{display:block;font-weight:900}.ik-job small{color:var(--mut);font-weight:600;font-size:12.5px}.ik-job em{font-style:normal;font-weight:900;text-align:right;white-space:nowrap}
.ik-job em small{display:block}
.ik-cmp{display:flex;justify-content:space-between;gap:10px;align-items:flex-start;padding:10px 0;border-bottom:1px solid var(--line);font-size:14px}
.ik-cmp:last-child{border:0}.ik-cmp b{font-weight:800}.ik-cmp small{display:block;color:var(--mut);font-weight:600}
.ik-tag{display:inline-block;border-radius:999px;padding:2px 10px;font-weight:800;font-size:12px;white-space:nowrap}
.ik-lo{background:#ffeee9;color:#d2452f}.ik-ok{background:#e9f5ee;color:#3f7a5d}.ik-eq{background:#fff1da;color:#a86a12}
.ik-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:10px}
.ik-2>div{background:var(--card);box-shadow:var(--sh);border-radius:20px;padding:14px}
.ik-2 h4{margin:0 0 6px;font-weight:900}.ik-2 b.big{display:block;font-size:24px;font-weight:900;color:var(--ocra)}
.ik-seg{display:flex;gap:6px;margin-top:6px}.ik-seg button{flex:1;min-height:44px;border-radius:14px;background:var(--bg);font-weight:800;font-size:14px;color:var(--mut)}.ik-seg button.on{background:var(--ink);color:#fff}
.ik-step{display:flex;gap:12px;align-items:flex-start;margin-top:10px}.ik-step i{flex:none;width:28px;height:28px;border-radius:50%;background:var(--ocra);color:#fff;font-style:normal;font-weight:900;display:grid;place-items:center;font-size:14px}
.ik-step div{font-size:15px}.ik-step b{display:block}.ik-step small{display:block;color:var(--mut);font-weight:600}
@media (max-width:400px){.ik-2{grid-template-columns:1fr}}`;
function style(){if(document.getElementById('ikStyle'))return;const s=document.createElement('style');s.id='ikStyle';s.textContent=css;document.head.appendChild(s)}
const back=(to)=>`<button class="ghost" id="ikBack" style="margin:0">‹ ${to||'Indietro'}</button>`;
const field=(l,f,v,h,cls)=>`<label class="ik-f"><span>${esc(l)}${h?`<small>${esc(h)}</small>`:''}</span><input inputmode="decimal" data-f="${f}" value="${esc(v)}" class="${cls||''}"></label>`;

/* --- home --- */
function home(){
 const G=K.g,ex=JOBS.find(j=>j.id==='facc'),r=calc(ex,{q:200,pont:true,pa:200,mesi:2,mode:'nol'},G,K.p);
 const old=p=>{const y=(String(p.f).match(/20\d\d/g)||[]).map(Number);return y.length&&Math.max(...y)<2022};
 const groups=[...new Set(JOBS.map(j=>j.g))];
 const rows=JOBS.filter(j=>j.papa).map(j=>{const c=calc(j,K.j[j.id],G,K.p),p=PR(j.papa),pu=Number(p.p),d=(c.unit-pu)/pu;
  const tag=d>.1?`<span class="ik-tag ik-lo">papà sotto del ${Math.round(d/(1+d)*100)}%</span>`:d<-.1?`<span class="ik-tag ik-ok">papà sopra del ${Math.round(-d*100)}%</span>`:`<span class="ik-tag ik-eq">in linea</span>`;
  return `<div class="ik-cmp"><div><b>${esc(j.t)}</b><small>Papà ${eur0(pu)}/${j.u} · ${esc(p.f)}${old(p)?' ⚠️':''}</small></div><div style="text-align:right;white-space:nowrap"><b>${e2(c.unit)}/${j.u}</b><br>${tag}</div></div>`}).join('');
 C.put(`<div class="ip-lab">Impresa</div><h1 class="ip-t">Quanto costa un lavoro</h1>
 <p class="sub">Per fare l’impresario devi saper rispondere a una domanda: “quanto mi costa davvero questo lavoro, e quanto chiedo?”. Qui parti da m², ore e materiali e arrivi al prezzo.</p>
 <div class="ip-card" style="margin-top:12px"><b>Come si costruisce un prezzo</b>
  <div class="ik-step"><i>1</i><div><b>Misuri</b><small>m² di muro, di facciata, di pavimento. Senza misura non c’è prezzo.</small></div></div>
  <div class="ik-step"><i>2</i><div><b>Materiali</b><small>Quanto ne serve × quanto costa (le tue fatture).</small></div></div>
  <div class="ik-step"><i>3</i><div><b>Ore di lavoro</b><small>Ore per m² × costo orario dell’impresa (non quello della busta paga).</small></div></div>
  <div class="ik-step"><i>4</i><div><b>Costi a parte</b><small>Ponteggio, smaltimento, noleggi, trasporti, sicurezza.</small></div></div>
  <div class="ik-step"><i>5</i><div><b>Spese generali e utile</b><small>Furgone, ufficio, commercialista, assicurazioni, giorni senza lavoro: di solito il ${G.sg}%. Poi l’utile: il ${G.ut}%.</small></div></div>
  <div class="ik-step"><i>6</i><div><b>IVA</b><small>10% sulle abitazioni, 22% sul resto. Non è tua.</small></div></div></div>
 <div class="ip-card" style="margin-top:12px"><b>Esempio: facciata di 200 m² con ponteggio per 2 mesi</b>
  <table class="ik-t" style="margin-top:8px"><tr><td>Materiali<small>quarzo, fissativo, malta R4</small></td><td>${e0(r.mt)}</td></tr><tr><td>Manodopera<small>${nf(r.lab.hs+r.lab.hc,2)} ore per m²</small></td><td>${e0(r.lab.tot)}</td></tr><tr><td>Costi a parte</td><td>${e0(r.et)}</td></tr><tr><td>Ponteggio a noleggio</td><td>${e0(r.pont.tot)}</td></tr>
  <tr class="sub"><td>Costo vero</td><td>${e0(r.direct)}</td></tr><tr><td>Spese generali ${G.sg}%</td><td>${e0(r.sg)}</td></tr><tr><td>Utile ${G.ut}%</td><td>${e0(r.ut)}</td></tr><tr class="big"><td>Prezzo (IVA esclusa)</td><td>${e0(r.price)}</td></tr></table>
  <p class="sub" style="margin:8px 0 0">Il ponteggio pesa il ${Math.round(r.pont.tot/r.direct*100)}% del costo: è la voce da non dimenticare.</p></div>
 <button class="ip-go" id="ikPont">Ponteggio: quanto costa</button>
 <button class="ip-go sec" id="ikMis">Quanti m² ho da dipingere?</button>
 <button class="ip-go sec" id="ikDim">Le voci che si dimenticano</button>
 <h2 style="margin-top:22px">Calcola un lavoro</h2>
 ${groups.map(g=>`<div class="ip-cat">${esc(g)}</div>`+JOBS.filter(j=>j.g===g).map(j=>{const c=calc(j,K.j[j.id],G,K.p);return `<button class="ik-job" data-job="${j.id}"><div><b>${esc(j.t)}</b><small>${esc(j.qd)}</small></div><em>${e2(c.unit)}<small>al ${j.u}, IVA esclusa</small></em></button>`}).join('')).join('')}
 <h2 style="margin-top:22px">Il tuo calcolo contro i prezzi di papà</h2>
 <p class="sub" style="margin-top:0">Stesso lavoro, due strade: il costo che esce dai numeri qui sotto e il prezzo che papà ha scritto nei suoi preventivi. Se sono lontani, o le ore di partenza sono sbagliate, o il prezzo di papà è vecchio. Ognuno dei due è una domanda per lui.</p>
 <div class="ip-card" style="padding:6px 16px">${rows}</div>
 <h2 style="margin-top:22px">I numeri dell’impresa</h2>
 <div class="ip-card"><p class="sub" style="margin:0 0 4px">Valgono per tutti i calcoli. Il costo orario è quello pagato dall’impresa (contributi, Cassa Edile, ferie), non la paga in busta.</p>
  ${field('Operaio comune (€/ora)','g.oc',G.oc,'ANCE, maggio 2026')}${field('Operaio specializzato (€/ora)','g.os',G.os,'ANCE, maggio 2026')}
  ${field('Spese generali (%)','g.sg',G.sg,'Nei computi pubblici il 13–17%')}${field('Utile (%)','g.ut',G.ut,'Nei computi pubblici il 10%')}
  <button class="ghost" id="ikRes0" style="margin:6px 0 0;padding:6px 0;min-height:40px">Rimetti i valori di partenza</button></div>
 <p class="sub" style="margin:14px 0 0">Ore e consumi sono stime di partenza: ogni numero si corregge dentro il lavoro. Il modo giusto per migliorarli è il consuntivo di papà (Crescere → Quanto guadagni davvero).</p>`);
 B=C.box_();
 B.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.job)return job(b.dataset.job);
  if(b.id==='ikPont')return pont();if(b.id==='ikMis')return misure();if(b.id==='ikDim')return dimentichi();
  if(b.id==='ikRes0'){K.g=GD();save();home()}};
 B.oninput=e=>{const f=e.target.dataset.f;if(!f||f.indexOf('g.')!==0)return;K.g[f.slice(2)]=num(e.target.value);save()};
}
const eur0=n=>'€ '+(n%1?nf(n,2):nf(n,0));

/* --- un lavoro --- */
function job(id){
 const j=JOBS.find(x=>x.id===id);if(!j)return home();const st=K.j[id]=K.j[id]||{};st.ov=st.ov||{};st.pars=st.pars||{};
 const G=K.g,c0=calc(j,st,G,K.p),qv=st.q!=null?st.q:j.q;
 const ov=(k,d)=>st.ov[k]!=null&&st.ov[k]!==''?st.ov[k]:d;
 const parsH=(j.pars||[]).map(p=>p.sel?`<label class="ik-f sel"><span>${esc(p.l)}</span><select data-par="${p.k}">${p.sel.map((o,i)=>`<option value="${i}"${num(st.pars[p.k]||0)===i?' selected':''}>${esc(o)}</option>`).join('')}</select></label>`:field(p.l,'par.'+p.k,st.pars[p.k]!=null?st.pars[p.k]:p.d)).join('');
 const matsH=c0.mats.map(m=>{const jm=j.mats[m.i];const unit=jm.r!==undefined;
  const a=jm.lock?'':field(unit?'Un '+m.um+' copre (m²)':'Quanti '+m.um+' per '+j.u,(unit?'r':'c')+m.i,fm(ov((unit?'r':'c')+m.i,unit?val(jm.r,c0.v):val(jm.c,c0.v))),null,st.ov[(unit?'r':'c')+m.i]!=null?'ch':'');
  return `<div style="margin-top:10px"><b>${(window.IMPS?IMPS.link(m.n):esc(m.n))}</b><small style="display:block;color:var(--mut);font-weight:600;font-size:12px">${esc(val(jm.f,c0.v))}</small>${a}${field('Prezzo di un '+m.um+' (€)','p'+m.i,fm(ov('p'+m.i,val(jm.p,c0.v))),null,st.ov['p'+m.i]!=null?'ch':'')}</div>`}).join('');
 const exH=c0.ex.map(x=>field(x.n+' (€ al '+j.u+')','a'+x.i,fm(ov('a'+x.i,val(x.e.a,c0.v))),val(x.e.f,c0.v),st.ov['a'+x.i]!=null?'ch':'')).join('');
 const pontH=j.pont?`<div class="ip-cat">Ponteggio</div><div class="ip-card" style="padding:12px 16px"><label class="ik-f" style="grid-template-columns:minmax(0,1fr) 60px;border:0"><span>Aggiungi il ponteggio al lavoro<small>Vedi “Ponteggio: quanto costa” per il dettaglio</small></span><input type="checkbox" data-pt style="min-height:30px"${st.pont?' checked':''}></label>
  ${st.pont?`${field('m² di ponteggio','pa',st.pa!=null?st.pa:qv,'Di solito come la facciata, più qualcosa per le sporgenze')}${field('Mesi di cantiere','mesi',st.mesi!=null?st.mesi:2)}${field('Suolo pubblico, pratica e PiMUS (€)','suolo',st.suolo||0,'Papà nel 2024: 190 € il geometra + 266 € Cosap e bolli')}
  <div class="ik-seg"><button data-mode="nol"${st.mode!=='own'?' class="on"':''}>Noleggio</button><button data-mode="own"${st.mode==='own'?' class="on"':''}>Il ponteggio di papà</button></div>`:''}</div>`:'';
 C.put(`${back('Quanto costa un lavoro')}<div class="ip-lab" style="margin-top:8px">${esc(j.g)}</div><h1 class="ip-t">${esc(j.t)}</h1>
 <div class="ik-top" id="ikTop"></div>
 <div class="ip-cat">Misura</div><div class="ip-card" style="padding:6px 16px">${field(j.qd,'q',qv)}${parsH}</div>
 ${matsH?`<div class="ip-cat">Materiali</div><div class="ip-card" style="padding:6px 16px">${matsH}</div>`:''}
 <div class="ip-cat">Manodopera</div><div class="ip-card" style="padding:6px 16px">${field('Ore dell’operaio specializzato per '+j.u,'hs',fm(ov('hs',val(j.ore.s,c0.v))),'Costa '+e2(G.os)+' l’ora',st.ov.hs!=null?'ch':'')}${field('Ore dell’operaio comune per '+j.u,'hc',fm(ov('hc',val(j.ore.c,c0.v))),'Costa '+e2(G.oc)+' l’ora',st.ov.hc!=null?'ch':'')}<p class="sub" style="margin:6px 0 2px">Stima di partenza. Se lavori tu in cantiere, conta anche le tue ore.</p></div>
 ${exH?`<div class="ip-cat">Costi a parte</div><div class="ip-card" style="padding:6px 16px">${exH}</div>`:''}
 ${pontH}
 <div class="ip-cat">Il conto</div><div class="ip-card" id="ikRes"></div>
 <div class="ip-card" style="margin-top:12px"><b>Da ricordare</b><p style="margin:6px 0 0">${esc(j.nota)}</p></div>
 <button class="ip-go sec" id="ikAsk">Chiedi a papà le ore e i consumi veri</button>
 <button class="ghost" id="ikReset">Rimetti i valori di partenza</button>`);
 B=C.box_();paint(j);
 B.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.id==='ikBack')return home();
  if(b.id==='ikReset'){delete K.j[id];save();return job(id)}
  if(b.id==='ikAsk'){C.addAsk('Per “'+j.t+'”: quante ore ci vogliono davvero per '+j.u+', e quanto materiale si consuma? Che prezzo abbiamo chiesto l’ultima volta?','Quanto costa un lavoro');return}
  if(b.dataset.mode){st.mode=b.dataset.mode;save();job(id)}};
 B.onchange=e=>{if(e.target.dataset.pt!==undefined){st.pont=e.target.checked;save();return job(id)}
  if(e.target.dataset.par){st.pars[e.target.dataset.par]=num(e.target.value);save();job(id)}};
 B.oninput=e=>{const f=e.target.dataset.f;if(!f)return;const v=e.target.value;
  if(f==='q'||f==='pa'||f==='mesi'||f==='suolo')st[f]=v;
  else if(f.indexOf('par.')===0)st.pars[f.slice(4)]=v;
  else if(v==='')delete st.ov[f];else st.ov[f]=v;
  save();paint(j)};
}
function paint(j){
 const st=K.j[j.id]||{},G=K.g,r=calc(j,st,G,K.p),top=B.querySelector('#ikTop'),res=B.querySelector('#ikRes');if(!top||!res)return;
 const pa=j.papa?PR(j.papa):null,need=(1-1/((1+G.sg/100)*(1+G.ut/100)))*100;
 top.innerHTML=`<small>Prezzo da chiedere, IVA esclusa</small><b>${e0(r.price)}</b><span>${e2(r.unit)} al ${j.u}</span> · <small style="display:inline">costo vero ${e2(r.du)} al ${j.u}</small>`;
 let cmp='';if(pa){const pu=Number(pa.p),rev=pu*r.q,left=rev-r.direct,pc=rev?left/rev*100:0,ok=pc>=need,mid=!ok&&pc>=need/2;
  cmp=`<div style="margin-top:12px;padding:12px;border-radius:14px;background:${ok?'#e9f5ee':mid?'#fff1da':'#ffeee9'}"><b>Se chiedi il prezzo di papà</b> (${eur0(pu)} al ${j.u}, ${esc(pa.f)})<br>Incassi ${e0(rev)}, i costi veri sono ${e0(r.direct)}: ti restano <b>${e0(left)}</b>, il ${nf(pc,0)}% del prezzo.<br><small style="color:var(--mut);font-weight:600">Per pagare spese generali e utile con i tuoi numeri servirebbe almeno il ${nf(need,0)}%. ${ok?'Ci sei.':mid?'Copri i costi, ma l’utile è magro: il prezzo è da rivedere.':'Troppo poco: con queste ore il prezzo non regge. Controlla ore e prezzo con papà.'}</small></div>`}
 const L=(a,b,s)=>`<tr><td>${a}${s?`<small>${s}</small>`:''}</td><td>${b}</td></tr>`;
 res.innerHTML=`<table class="ik-t">`+
  r.mats.map(m=>L((window.IMPS?IMPS.link(m.n):esc(m.n)),e0(m.tot),m.lab+' × '+e2(m.p))).join('')+
  L('Manodopera',e0(r.lab.tot),nf(r.lab.hs,2)+' h × '+e2(G.os)+' + '+nf(r.lab.hc,2)+' h × '+e2(G.oc)+' per '+j.u)+
  r.ex.map(x=>L(esc(x.n),e0(x.tot))).join('')+
  (r.pont?L('Ponteggio, '+(r.pont.mode==='own'?'quello di papà':'a noleggio'),e0(r.pont.tot),nf(r.pont.area,0)+' m² per '+nf(r.pont.mesi,0)+' '+(r.pont.mesi===1?'mese':'mesi')):'')+
  `<tr class="sub"><td>Costo vero</td><td>${e0(r.direct)}</td></tr>`+L('Spese generali '+G.sg+'%',e0(r.sg))+L('Utile '+G.ut+'%',e0(r.ut))+`<tr class="big"><td>Prezzo, IVA esclusa</td><td>${e0(r.price)}</td></tr>`+
  L('IVA 10% (abitazioni)',e0(r.price*.1))+`<tr class="sub"><td>Il cliente paga</td><td>${e0(r.price*1.1)}</td></tr></table>`+cmp;
}

/* --- ponteggio --- */
function pont(){
 const n=K.pn,P=K.p,G=K.g;
 C.put(`${back('Quanto costa un lavoro')}<div class="ip-lab" style="margin-top:8px">Ponteggio</div><h1 class="ip-t">Quanto costa il ponteggio</h1>
 <p class="sub">Si paga a m² di facciata, non a pezzi. Quello che lo fa salire è la durata, l’altezza e se occupi il marciapiede.</p>
 <div class="ik-top" id="ikTop"></div>
 <div class="ip-cat">Misura</div><div class="ip-card" style="padding:6px 16px">${field('Lunghezza della facciata (m)','L',n.L,'Se hai più lati, sommali')}${field('Altezza da terra alla gronda (m)','H',n.H,'Aggiungi circa 1 m sopra l’ultimo piano di lavoro')}${field('Mesi di cantiere','mesi',n.mesi)}${field('Suolo pubblico, pratica e PiMUS (€)','suolo',n.suolo,'Papà nel 2024: 190 € il geometra + 266 € Cosap e bolli')}</div>
 <div class="ip-cat">Il conto</div><div id="ikRes"></div>
 <div class="ip-cat">I prezzi che usa il calcolo</div><div class="ip-card" style="padding:6px 16px">
 ${field('Noleggio con montaggio e smontaggio, primo mese (€/m²)','p.first',P.first,'Mercato: 16–28. Papà 2018–2019: 16. Prezzario Friuli 2025: 16–21. Studio tecnico 2026: circa 27 (montaggio e smontaggio separati)')}
 ${field('Ogni mese in più (€/m² al mese)','p.extra',P.extra,'Mercato: 3–5')}
 ${field('Ore per montare e smontare il tuo ponteggio (h/m²)','p.h',P.h,'Stima: una squadra di tre fa 150–200 m² al giorno. Chiedi a papà')}
 ${field('Trasporto del tuo ponteggio (€/m²)','p.tr',P.tr,'Stima: furgone e carburante')}
 ${field('Usura del ponteggio di papà (€/m² al mese)','p.us',P.us,'Stima: quanto l’ha pagato e in quanti anni lo ripaga?')}</div>
 <div class="ip-card" style="margin-top:12px"><b>Da sapere</b><ul style="margin:6px 0 0;padding-left:20px"><li>Se hai il ponteggio e lo noleggi al cliente (dentro il prezzo del lavoro) incassi il noleggio e ti paghi l’ammortamento: è una delle fonti di guadagno più sicure dell’impresa.</li><li>Il PiMUS (piano di montaggio) lo scrive l’impresa, anche con un ponteggio a noleggio. Sopra i 20 m serve il progetto di un ingegnere.</li><li>Sul tetto in coppi di papà (2025) il ponteggio era 4.000 € in più del lavoro. Un ponteggio piccolo o interno lo prezza a corpo: circa 800 € (2026).</li><li>Se resta montato più del previsto, ogni mese costa area × prezzo del mese: scrivilo nel preventivo.</li></ul>
 <p class="sub" style="margin:8px 0 0">Fonti dei prezzi di mercato: studiomadera.it (2026), prezzario Regione Friuli-Venezia Giulia 2025, idealista (2025). In Sardegna il riferimento ufficiale è il Prezzario regionale dei lavori pubblici 2026, che si consulta online.</p></div>`);
 B=C.box_();
 const paintP=()=>{const area=num(n.L)*num(n.H),mesi=num(n.mesi)||1,r=pontCost(area,mesi,P,G),su=num(n.suolo),tn=r.tn+su,to=r.to+su,top=B.querySelector('#ikTop'),res=B.querySelector('#ikRes');
  top.innerHTML=`<small>Ponteggio di ${nf(area,0)} m² per ${nf(mesi,0)} ${mesi===1?'mese':'mesi'}</small><b>${e0(tn)}</b><span>a noleggio · ${e2(area?tn/area:0)} al m²</span>`;
  const L=(a,b,s)=>`<tr><td>${a}${s?`<small>${s}</small>`:''}</td><td>${b}</td></tr>`;
  res.innerHTML=`<div class="ik-2"><div><h4>A noleggio</h4><b class="big">${e0(tn)}</b><table class="ik-t" style="margin-top:6px">${L('Montaggio, smontaggio, 1° mese',e0(r.nol.first))}${L('Mesi in più',e0(r.nol.extra))}${su?L('Suolo pubblico',e0(su)):''}</table></div>
  <div><h4>Il ponteggio di papà</h4><b class="big">${e0(to)}</b><table class="ik-t" style="margin-top:6px">${L('Squadra',e0(r.own.sq),nf(P.h,2)+' h × '+e2(G.oc)+' per m²')}${L('Trasporto',e0(r.own.tr))}${L('Usura',e0(r.own.us))}${su?L('Suolo pubblico',e0(su)):''}</table></div></div>
  <div class="ip-out" style="margin-top:10px">Con il tuo ponteggio, in questo cantiere, risparmi circa <b>${e0(tn-to)}</b> rispetto al noleggio (stime del costo proprio: da verificare con papà).</div>`};
 paintP();
 B.onclick=e=>{const b=e.target.closest('button');if(b&&b.id==='ikBack')home()};
 B.oninput=e=>{const f=e.target.dataset.f;if(!f)return;if(f.indexOf('p.')===0)K.p[f.slice(2)]=num(e.target.value);else K.pn[f]=num(e.target.value);save();paintP()};
}

/* --- misure --- */
function misure(){
 const R=K.room,rooms=K.rooms;
 C.put(`${back('Quanto costa un lavoro')}<div class="ip-lab" style="margin-top:8px">Misure</div><h1 class="ip-t">Quanti m² ho da dipingere?</h1>
 <p class="sub">Si dipinge la superficie dei muri, non quella del pavimento. Una stanza di 14 m² ha circa 40 m² di pareti, più il soffitto.</p>
 <div class="ik-top" id="ikTop"></div>
 <div class="ip-cat">Una stanza</div><div class="ip-card" style="padding:6px 16px">${field('Lunghezza (m)','l',R.l)}${field('Larghezza (m)','w',R.w)}${field('Altezza (m)','h',R.h)}${field('Porte','d',R.d,'Tolgo 2 m² per porta')}${field('Finestre','f',R.f,'Tolgo 1,8 m² per finestra')}
 <label class="ik-f" style="grid-template-columns:minmax(0,1fr) 60px;border:0"><span>Dipingo anche il soffitto</span><input type="checkbox" data-s style="min-height:30px"${R.s?' checked':''}></label></div>
 <div class="ik-top" id="ikOne" style="background:var(--card);color:var(--ink);box-shadow:var(--sh)"></div>
 <button class="ip-go sec" id="ikAdd">Aggiungi la stanza all’appartamento</button>
 <div id="ikList"></div>
 <div class="ip-card" style="margin-top:14px"><b>Formule da sapere</b><ul style="margin:6px 0 0;padding-left:20px"><li>Pareti: perimetro × altezza, meno porte e finestre.</li><li>Facciata: lunghezza × altezza fino alla gronda. I balconi e le cornici si misurano a parte.</li><li>Soffitto e pavimento: lunghezza × larghezza.</li><li>Massetto: m² × spessore in metri = m³ (5 cm = 0,05).</li><li>Misura sempre due volte e scrivi le misure: sono la base del preventivo e della discussione con il cliente.</li></ul></div>`);
 B=C.box_();
 const one=()=>{const per=2*(num(R.l)+num(R.w)),pa=Math.max(0,per*num(R.h)-num(R.d)*2-num(R.f)*1.8),so=R.s?num(R.l)*num(R.w):0;return{pa:pa,so:so,t:pa+so}};
 const paintM=()=>{const o=one(),tot=rooms.reduce((a,x)=>a+x.t,0);
  B.querySelector('#ikOne').innerHTML=`<small style="color:var(--mut)">Questa stanza</small><b style="color:var(--ink);font-size:26px">${nf(o.t,1)} m²</b><span style="color:var(--mut);font-weight:700">pareti ${nf(o.pa,1)} + soffitto ${nf(o.so,1)}</span>`;
  B.querySelector('#ikTop').innerHTML=`<small>Appartamento: ${rooms.length} ${rooms.length===1?'stanza':'stanze'}</small><b>${nf(tot,1)} m²</b><span>da dipingere</span>`;
  B.querySelector('#ikList').innerHTML=(rooms.length?rooms.map((x,i)=>`<div class="ip-row"><div>Stanza ${i+1}<small>${nf(x.l,1)} × ${nf(x.w,1)} m, alta ${nf(x.h,1)}</small></div><div class="pr">${nf(x.t,1)} m²<small><button data-del="${i}" style="color:var(--red);font-weight:800;min-height:32px">togli</button></small></div></div>`).join('')+`<button class="ip-go" id="ikUse">Usa ${nf(tot,0)} m² per la tinteggiatura →</button>`:'')};
 paintM();
 B.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.id==='ikBack')return home();
  if(b.id==='ikAdd'){const o=one();rooms.push({l:num(R.l),w:num(R.w),h:num(R.h),t:o.t});save();return paintM()}
  if(b.dataset.del!==undefined){rooms.splice(+b.dataset.del,1);save();return paintM()}
  if(b.id==='ikUse'){const t=Math.round(rooms.reduce((a,x)=>a+x.t,0));(K.j.pitt=K.j.pitt||{}).q=t;save();job('pitt')}};
 B.onchange=e=>{if(e.target.dataset.s!==undefined){R.s=e.target.checked?1:0;save();paintM()}};
 B.oninput=e=>{const f=e.target.dataset.f;if(!f)return;R[f]=num(e.target.value);save();paintM()};
}

/* --- le voci che si dimenticano --- */
const FORGOT=[
['Il ponteggio e le pratiche','Montaggio, mesi in più, suolo pubblico, PiMUS. È spesso il 20–30% del costo di una facciata.'],
['Lo smaltimento','Cassoni, discarica, amianto. Si calcola a m³ e va scritto: non è un regalo al cliente.'],
['La sicurezza','POS, DURC, formazione, DPI, patente a crediti. Sono costi fissi di ogni cantiere, anche piccolo (circa 1.750 € per un appartamento).'],
['I trasporti','Furgone, gasolio, andata e ritorno ogni giorno, consegne della rivendita.'],
['I materiali piccoli','Nastro, teli, rulli, viti, sacchi, dischi: ogni lavoro ne consuma e nessuno li conta.'],
['Gli imprevisti','Muri peggiori del previsto, pioggia, giorni persi. Un 5–10% in più sui lavori di ripristino non è furbizia, è prudenza.'],
['Il tuo tempo','Sopralluogo, preventivo, telefonate, contabilità, rapporti con i tecnici. Sta nelle spese generali.'],
['I pagamenti','Il cliente paga a 30, 60, 90 giorni: nel frattempo anticipi tu il materiale e le paghe. Chiedi un acconto e i SAL.'],
['La garanzia','2 anni per i difetti normali, 10 per i gravi. Un lavoro fatto con il materiale sbagliato ti torna indietro.']];
function dimentichi(){
 C.put(`${back('Quanto costa un lavoro')}<div class="ip-lab" style="margin-top:8px">Preventivi</div><h1 class="ip-t">Le voci che si dimenticano</h1>
 <p class="sub">Un preventivo sbagliato quasi mai manca di materiale o ore: manca di queste. Prima di consegnarne uno, controllale.</p>
 ${FORGOT.map((x,i)=>`<div class="ip-card" style="margin-top:10px;padding:14px 16px"><b>${i+1}. ${esc(x[0])}</b><p style="margin:4px 0 0;font-size:15px">${esc(x[1])}</p></div>`).join('')}
 <div class="ip-card" style="margin-top:14px"><b>La regola più importante</b><p style="margin:6px 0 0">Il prezzo non è “quello che chiede il mercato” e basta: parti dal costo vero, poi guardi il mercato. Se il mercato è sotto il tuo costo, quel lavoro non lo fai, oppure trovi il modo di farlo con meno ore.</p></div>
 <button class="ip-go" id="ikAskAll">Salva le domande per papà</button>`);
 B=C.box_();
 B.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='ikBack')return home();
  if(b.id==='ikAskAll'){['Quanto ci costa in un anno il furgone, tutto compreso?','Quanti mesi in più resta montato di solito il ponteggio rispetto al preventivo?','Quanto ci costano le spese fisse (assicurazioni, commercialista, Cassa Edile) ogni mese?','Che percentuale di imprevisti mettiamo nei ripristini?'].forEach(t=>C.addAsk(t,'Quanto costa un lavoro'))}};
}

window.IMPK={ctx:null,open(){C=this.ctx;if(!C)return;style();load();C.overlay('Quanto costa');C.prog(0);home()},JOBS:JOBS,calc:calc,pontCost:pontCost,GD:GD,PD:PD};
})();
