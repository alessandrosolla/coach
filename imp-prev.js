/* Preventivo vero dentro l'app: stessa struttura di papà (come Cantiere), funziona su qualsiasi telefono, anche dal sito.
   Salva sul dispositivo. Frasi: IMPF (imp-frasi.js, ripulite). Prezzi: IMPF e listino IMPD.P. PDF con jsPDF.
   Si apre da IMPV.open(); gli strumenti di impresa.js arrivano in IMPV.ctx. */
(function(){
let C,L,P,step=0;
const OGG=['Preventivo dei lavori di costruzione conservativo da eseguirsi nell’immobile dell’intestato.','Preventivo dei lavori di ristrutturazione da eseguirsi nell’immobile dell’intestato.','Preventivo per i lavori di manutenzione straordinaria dei prospetti.','Preventivo per i lavori di impermeabilizzazione.','Lavori aggiuntivi.'];
const GAR='Garanzie : l’impresa è tenuta alle garanzie per le difformità ed i vizi dell’opera a mente delle norme del Codice Civile in materia d’appalto.';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const e2=v=>Number(v).toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2});
const nIt=v=>{v=String(v??'').trim().replace(/\s|€/g,'');if(!v)return NaN;if(v.includes(','))v=v.replace(/\./g,'').replace(',','.');return parseFloat(v)};
const f2=v=>isFinite(v)?v.toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2}):'–';
const oggi=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const load=()=>{L=C.S.get('pv',[])||[]};const save=()=>{if(!P)return;P.agg=new Date().toISOString();const i=L.findIndex(x=>x.id===P.id);if(i>=0)L[i]=P;else L.unshift(P);C.S.set('pv',L)};
const IMP=()=>Object.assign({nome:'IMPRESA SOLLA SAS',tel:'TEL. 345 4878320'},C.S.get('pvImp',{})||{});
const blank=()=>({id:'v'+Date.now().toString(36),cliente:'',indirizzo:'',oggetto:'',stanze:[],gruppi:[],iva:true,creato:oggi()});
const misOf=r=>{const l=nIt(r.l),w=nIt(r.w),h=nIt(r.h),ap=nIt(r.ap)||0;const pav=l*w,per=2*(l+w),par=isFinite(h)?per*h-ap:NaN;return{pav,per,par,sof:pav}};
const misLine=m=>isFinite(m.pav)?`Pavimento <b>${f2(m.pav)} m²</b> · perimetro ${f2(m.per)} m${isFinite(m.par)?` · pareti <b>${f2(m.par)} m²</b> · soffitto ${f2(m.sof)} m²`:''}`:'Scrivi lunghezza e larghezza';
const misList=()=>{const o=[];(P.stanze||[]).forEach(r=>{const m=misOf(r),n=r.n||'Ambiente';if(isFinite(m.pav))o.push([m.pav,n+' pavimento','m²'],[m.per,n+' perimetro','m']);if(isFinite(m.par))o.push([m.par,n+' pareti','m²'],[m.sof,n+' soffitto','m²'])});return o};
const tg=g=>{const p=nIt(g.prezzo);if(!isFinite(p))return 0;if(g.u==='a corpo')return p;const q=nIt(g.q);return isFinite(q)?p*q:0};
const tot=p=>(p.gruppi||[]).reduce((a,g)=>a+tg(g),0);
function style(){if(document.getElementById('pvStyle'))return;const s=document.createElement('style');s.id='pvStyle';s.textContent=`
.pv-tabs{display:flex;gap:6px;margin:10px 0 14px}.pv-tabs button{flex:1;min-height:44px;border-radius:12px;border:1px solid var(--line,#e5dfd6);background:#fff;font:inherit;font-weight:800;font-size:14px}.pv-tabs button.on{background:#2d2b3a;color:#fff;border-color:#2d2b3a}
.pv-f label{display:block;font-weight:800;font-size:14px;margin:12px 0 4px}.pv-f input,.pv-f select,.pv-f textarea{width:100%;box-sizing:border-box;min-height:46px;font:inherit;font-size:16px;padding:10px 12px;border:1px solid var(--line,#e5dfd6);border-radius:12px;background:#fff}.pv-f textarea{min-height:90px}
.pv-mis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr)) auto;gap:6px;align-items:end;margin-top:12px;padding-top:10px;border-top:1px solid var(--line,#eee)}.pv-mis input{min-height:44px;padding:6px 8px;font-size:16px;width:100%;box-sizing:border-box;border:1px solid var(--line,#e5dfd6);border-radius:10px}.pv-mis input[data-m=n]{grid-column:1/-1;font-weight:800}.pv-mis span{font-size:12px;color:#8a8698}.pv-mis small{grid-column:1/-1;color:#6b6878;font-size:14px}
.pv-g{border-left:6px solid #e39b2d;padding-left:12px;margin-top:18px}.pv-v{display:flex;gap:6px;align-items:flex-start;margin-top:8px}.pv-v b{min-width:28px;padding-top:12px}.pv-v textarea{flex:1;min-height:80px;font:inherit;font-size:15px;padding:8px 10px;border:1px solid var(--line,#e5dfd6);border-radius:10px}
.pv-x{min-height:40px;min-width:40px;border-radius:10px;border:1px solid #f0c8c0;background:#fff;color:#d2452f;font-weight:900}
.pv-p{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:8px}.pv-p input,.pv-p select{min-height:44px;font:inherit;font-size:16px;padding:6px 8px;border:1px solid var(--line,#e5dfd6);border-radius:10px;width:100%;box-sizing:border-box}
.pv-chip{display:inline-block;margin:6px 6px 0 0;min-height:36px;padding:0 10px;border-radius:18px;border:1px solid #e5dfd6;background:#fff;font:inherit;font-size:14px}
.pv-hit{display:block;width:100%;text-align:left;margin-top:8px;padding:10px 12px;border-radius:12px;border:1px solid #e5dfd6;background:#fff;font:inherit;font-size:14px}.pv-hit small{display:block;color:#8a8698;margin-bottom:4px}
/*vecchio*/.pv-sheet{background:#fff;color:#111;font-family:'Times New Roman',Times,serif;font-size:15px;line-height:1.45;padding:22px 18px;border-radius:6px;box-shadow:0 2px 12px rgba(0,0,0,.08)}.pv-sheet .cli{text-align:right}.pv-sheet .imp{font-weight:700;margin-top:16px}.pv-sheet .v{display:flex;gap:10px;margin-top:8px}.pv-sheet .tot{text-align:right;font-weight:700;margin:6px 0 12px}
.pv-todo{color:#d2452f;font-weight:800}
.pv-a4{position:relative;background:#fff;color:#111;font-family:'Times New Roman',Times,serif;border-radius:4px;box-shadow:0 2px 14px rgba(0,0,0,.12);aspect-ratio:210/297;width:100%;max-width:640px;margin:0 auto;font-size:12px;overflow:hidden}.pv-a4.grow{aspect-ratio:auto}
.pv-a4 p,.pv-a4 div,.pv-a4 span{font-size:inherit}.pv-a4 .st{position:absolute;left:10.95%;top:6.73%;width:16.19%;border:1px solid #999}.pv-a4 .cl{position:absolute;left:57.1%;top:9.2%;font-size:1.26em;line-height:1.33}
.pv-a4 .im{position:absolute;left:9.5%;top:21.3%;font-size:.78em;line-height:1.5}.pv-a4 .bd{padding:46.5% 18.6% 12% 10%}.pv-a4 .og{margin:0 0 1.6em}.pv-a4 .tt{margin:0 0 1.7em 1.1em;font-size:.85em}
.pv-a4 .v{display:flex;margin:0 0 1.6em}.pv-a4 .v span:first-child{width:2.4em;flex:none}.pv-a4 .v span:last-child{line-height:1.25}.pv-a4 .tot{text-align:right;margin:.4em -10% 3em 0}.pv-a4 .gar{margin-top:1em}`;document.head.appendChild(s)}
const tabs=()=>`<div class="pv-tabs">${['1 Sopralluogo','2 Voci e prezzi','3 Foglio e PDF'].map((t,i)=>`<button data-st="${i}" class="${i===step?'on':''}">${t}</button>`).join('')}</div>`;
function list(){P=null;load();C.put(`<div class="ip-lab">Impresa</div><h1 class="ip-t">Preventivi</h1><p class="sub">Come li fa papà: oggetto, voci numerate, totali, garanzie. Restano salvati su questo telefono.</p>
 <button class="ip-go" id="pvNew">+ Nuovo preventivo</button><button class="ip-go sec" id="pvEx" style="margin-top:8px">📄 Guarda un esempio già fatto</button>
 ${L.length?L.map(p=>`<button class="ip-pt" data-o="${esc(p.id)}"><b>${esc(p.cliente||'Senza nome')}</b><small>${esc(p.indirizzo||'')} · ${esc((p.agg||'').slice(0,10).split('-').reverse().join('/'))}${tot(p)?' · € '+e2(tot(p)):''}</small></button>`).join(''):'<div class="ip-card" style="font-size:15px">Ancora nessun preventivo. Al prossimo sopralluogo tocca “Nuovo preventivo”.</div>'}
 <details class="ip-card" style="font-size:15px;margin-top:14px"><summary><b>Intestazione</b></summary><div class="pv-f"><label for="pvIn">Nome dell’impresa</label><input id="pvIn" value="${esc(IMP().nome)}"><label for="pvIt">Telefono</label><input id="pvIt" value="${esc(IMP().tel)}"></div><button class="ip-go sec" id="pvImp" style="margin-top:10px">Salva intestazione</button></details>`);
 const B=C.box_();B._re=list;B._id='pv';B.querySelector('#pvNew').onclick=()=>{P=blank();step=0;save();draw()};B.querySelector('#pvEx').onclick=esempio;
 B.querySelector('#pvImp').onclick=()=>{C.S.set('pvImp',{nome:B.querySelector('#pvIn').value,tel:B.querySelector('#pvIt').value});C.toastI('Intestazione salvata')};
 B.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{P=JSON.parse(JSON.stringify(L.find(x=>x.id===b.dataset.o)));step=P.gruppi.length?1:0;draw()})}
function head(){return `<button class="ip-mini" id="pvBack">‹ Preventivi</button><h1 class="ip-t" style="margin-bottom:0">${esc(P.cliente||'Nuovo preventivo')}</h1>${tabs()}`}
function draw(){C.prog((step+1)/3);[sop,voci,foglio][step]();const B=C.box_(),p0=P,s0=step;B._re=()=>{P=p0;step=s0;draw()};B._id='pv:'+(p0&&p0.id);B.querySelector('#pvBack').onclick=list;B.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{step=+b.dataset.st;draw();C.box_().closest('.ip-body').scrollTop=0})}
function sop(){const R=P.stanze;
 C.put(head()+`<div class="ip-card pv-f" style="font-size:16px"><label for="pvC" style="margin-top:0">Cliente</label><input id="pvC" value="${esc(P.cliente)}" placeholder="Sig. … / Condominio …"><label for="pvA">Indirizzo del lavoro</label><input id="pvA" value="${esc(P.indirizzo)}" placeholder="Via …, Cagliari">
 <label for="pvO">Oggetto</label><select id="pvO"><option value="" ${!P.oggetto?'selected':''}>Nessun oggetto (come nei preventivi 2026)</option>${[...new Set([P.oggetto,...OGG])].filter(Boolean).map(o=>`<option ${o===P.oggetto?'selected':''}>${esc(o)}</option>`).join('')}</select></div>
 <div class="ip-card" style="font-size:15px"><b>📏 Misure</b><p class="sub" style="margin:4px 0 0">In metri, con la virgola (2,50). Balcone o terrazza: altezza vuota. Aperture = m² di porte e finestre da togliere dalle pareti.</p>
 ${R.map((r,i)=>`<div class="pv-mis"><input data-r="${i}" data-m="n" placeholder="Bagno" value="${esc(r.n||'')}" aria-label="Nome stanza"><span>lunghezza</span><span>larghezza</span><span>altezza</span><span>aperture</span><span></span>
 ${['l','w','h','ap'].map(k=>`<input data-r="${i}" data-m="${k}" inputmode="decimal" value="${esc(r[k]||'')}" aria-label="${k}">`).join('')}<button class="pv-x" data-del="${i}" aria-label="Togli">✕</button><small id="pvM${i}">${misLine(misOf(r))}</small></div>`).join('')}
 <button class="ip-go sec" id="pvAddR" style="margin-top:12px">+ Stanza o ambiente</button></div>
 <div class="pv-f"><label for="pvN">Appunti del sopralluogo</label><textarea id="pvN" placeholder="Cosa si demolisce, cosa si rifà, cosa compra il cliente, se serve il ponteggio…">${esc(P.note||'')}</textarea></div>
 <button class="ip-go" id="pvGo" style="margin-top:12px">Voci e prezzi →</button>`);
 const B=C.box_(),up=()=>{P.cliente=B.querySelector('#pvC').value;P.indirizzo=B.querySelector('#pvA').value;P.note=B.querySelector('#pvN').value;save()};['#pvC','#pvA','#pvN'].forEach(s=>B.querySelector(s).oninput=up);
 B.querySelector('#pvO').onchange=e=>{P.oggetto=e.target.value;save()};
 B.addEventListener('input',e=>{const t=e.target;if(t.dataset.r==null)return;P.stanze[+t.dataset.r][t.dataset.m]=t.value;save();const el=B.querySelector('#pvM'+t.dataset.r);if(el)el.innerHTML=misLine(misOf(P.stanze[+t.dataset.r]))});
 B.querySelector('#pvAddR').onclick=()=>{P.stanze.push({n:'',l:'',w:'',h:'',ap:''});save();draw()};
 B.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{P.stanze.splice(+b.dataset.del,1);save();draw()});
 B.querySelector('#pvGo').onclick=()=>{step=1;draw();C.box_().closest('.ip-body').scrollTop=0}}
const words=t=>[...new Set(String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').match(/[a-z]{4,}/g)||[])].filter(w=>!['della','delle','dello','degli','sono','come','anche','tutto','tutti','fare','compreso','compresa','messa','opera','fornitura'].includes(w));
function search(q){const ws=words(q);if(!ws.length)return[];const nm=t=>t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
 const F=(window.IMPF||[]).map((f,i)=>{const t=nm(f.v.join(' '));let s=0;ws.forEach(w=>{if(t.includes(w))s+=w.length>5?2:1});return{k:'f',i,s:s?s+(f.a-2019)*.15+(f.p?.5:0):0}});
 const Pl=((window.IMPD||{}).P||[]).map((p,i)=>{const t=nm(p.v);let s=0;ws.forEach(w=>{if(t.includes(w))s+=w.length>5?2:1});return{k:'p',i,s:s?s+.8:0}});
 return [...F,...Pl].filter(x=>x.s).sort((a,b)=>b.s-a.s).slice(0,14)}
/* ---- lavorazione automatica: listino di papà (prezzo più recente) + la sua frase più recente ---- */
const KW={pitt:['tinteggiatura','pittura','lavabile','ritinteggiare','dipingere','imbiancare'],pittapp:['tinteggiatura','appartamento','ripristini'],guaina:['guaina','impermeabilizzazione','terrazza','lastrico'],guainap:['guaina','pensilina','terrazzino','piccola'],guainad:['demolizione','guaina','vecchia'],
 into:['intonaco','interno'],intest:['intonaco','esterno','facciata'],tram:['tramezzo','tramezzi','forati','parete'],demot:['demolizione','tramezzo','tramezzi'],rimriv:['rimozione','rivestimento','piastrelle','ceramica'],cart:['cartongesso','controsoffitto'],
 posap:['posa','pavimento','gres'],batt:['battiscopa'],parq:['parquet'],fiss:['fissativo','aggrappante'],quarzo:['quarzo','esterni'],facc:['facciata','prospetto','quarzo','ripristini'],pont:['ponteggio','facciata'],pont26:['ponteggio','condominio','perimetrale','allarme'],accant:['accantieramento','cantiere','recinzione','bagno chimico'],amianto:['amianto','eternit'],lana:['lana','roccia','isolante','sottotetto'],osb:['osb','impalcato'],vascap:['provvisorio','emergenza','vasca'],rasarm:['rasatura','armata','rete'],silox:['silossanica','tinteggiatura','esterna','facciata'],antenna:['antenna','tv'],sfiati:['sfiati','comignoli','sfiato'],pontc:['ponteggio','piccolo','interno','scala'],
 blocch:['blocchetti','muro','recinzione'],scuci:['lesioni','scuci','crepe'],tubo:['tubazione','idrica','tubo'],canala:['canalina'],terr:['terrazza','pavimento','gres','antiscivolo'],rampa:['rampa','garage'],
 bagno:['bagno','completo'],bagnot:['bagno','completo','piastrelle','sanitari'],idrico:['impianto','idrico'],demob:['demolizioni','bagni','cucina'],tracce:['tracce'],massb:['massetto','massetti'],posab:['posa','rivestimenti','bagni'],
 sanit:['sanitario','sanitari','montaggio','wc'],attacco:['attacco','scarico'],doccia:['doccia','piatto'],punto:['punto','luce','presa'],quadro:['quadro','elettrico'],elettb:['impianto','elettrico','bagni'],marmo:['marmo','gradini'],infissi:['infisso','infissi','rimozione'],
 balc:['frontalini','balcone','cemento'],balcp:['balcone','rifatto'],tegole:['tegole'],coppi:['coppi','tetto'],coverpan:['pannello','coibentato','tetto'],puntel:['puntellamento','puntelli'],solai:['solai','risanamento'],ricerca:['perdita','ricerca'],colonna:['colonna','scarico'],pozz:['pozzetto'],torrino:['torrino'],cancello:['cancello'],sicur:['sicurezza','oneri'],ristr:['ristrutturazione','completa']};
const LAV=()=>((window.IMPD||{}).P||[]).filter(p=>!['Materiali','Manodopera'].includes(p.c));
const anno=f=>{const m=String(f||'').match(/20\d\d/g);return m?Math.max(...m.map(Number)):0};
const unitOf=p=>/\/m²/.test(p.u)?'al m²':/€\/m$/.test(p.u)?'al metro':/a corpo/.test(p.u)?'a corpo':'cad';
const REQ={pitt:[[/tinteggiatur/],[/pareti|soffitt/]],pittapp:[[/tinteggiatur/],[/ripristin/]],guaina:[[/guaina|impermeabilizzazion/]],guainap:[[/guaina|impermeabilizzazion/]],guainad:[[/demoli|rimozi/],[/guaina/]],
 into:[[/intonac/]],intest:[[/intonac/],[/estern|facciat|prospett/]],tram:[[/tramezz/]],demot:[[/demoli/],[/tramezz/]],rimriv:[[/demoli|rimozi/],[/rivestiment/]],
 cart:[[/cartongess/],[/controsoffit|controssofit/]],posap:[[/posa|messa in opera/],[/paviment/],[/gres|ceramic|piastrell|colla/]],batt:[[/battiscopa/]],parq:[[/parquet/]],fiss:[[/fissativ|aggrappant/]],quarzo:[[/quarzo/]],facc:[[/facciat|prospett/],[/quarzo|pittura|tinteggiatur/]],
 pont:[[/ponteggio/]],pontc:[[/ponteggio/]],blocch:[[/blocchett/]],scuci:[[/scuci|lesion/]],tubo:[[/tubazion|tubo/]],canala:[[/canalin/]],terr:[[/terrazz/],[/paviment|gres/]],rampa:[[/rampa/]],
 massb:[[/massett/]],posab:[[/posa|messa in opera/],[/piastrell|ceramic|gres/],[/rivestiment/]],sanit:[[/sanitari/]],doccia:[[/doccia/]],tracce:[[/tracc/]],tegole:[[/tegol/]],colonna:[[/colonna/]],sicur:[[/sicurezza/]],pont26:[[/ponteggio/]],silox:[[/tinteggiatur|pittura/],[/silossan/]],rasarm:[[/rasatur/],[/rete|armat/]],infissi:[[/infiss/],[/rimozi|smontaggi|demoli/]],marmo:[[/marmo/]]};
const PIN={pont26:/per il tempo necessario.*ponteggio occorrente.*e\.?d\.?p/,pont:/per il tempo necessario.*ponteggio occorrente.*e\.?d\.?p/,pontc:/per il tempo necessario.*ponteggio occorrente.*e\.?d\.?p/};
const NOT={intest:/demoli|rimozi/,into:/demoli|rimozi|cornicion|estern|prospett|facciat|pittura/,tram:/demoli|rimozi/,posap:/demoli|rimozi/,pitt:/estern|facciat|prospett|quarzo/,guaina:/demoli|rimozi/,guainap:/demoli|rimozi/,batt:/demoli|rimozi/,cart:/demoli|rimozi/,posab:/cartongess/,massb:/paviment/};
function frasePapa(p){const R=REQ[p.id];if(!R)return null;const nm=t=>t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');let best=null;
 if(PIN[p.id]){(window.IMPF||[]).forEach(f=>f.v.forEach(v=>{if(PIN[p.id].test(nm(v))&&!/€/.test(v)&&(!best||f.a>best.a))best={s:0,v,a:f.a}}));if(best)return best}
 (window.IMPF||[]).forEach(f=>f.v.forEach(v=>{const t=nm(v);const h=t.slice(0,150);if(!R.every(g=>g.some(re=>re.test(h))))return;if(NOT[p.id]&&NOT[p.id].test(t))return;if(v.length<30||v.length>520||/€/.test(v))return;const pos=R.reduce((a,g)=>a+Math.min(...g.map(re=>{const m=h.search(re);return m<0?150:m})),0),s=(f.a-2019)*3-pos/8-Math.abs(v.length-200)/80;if(!best||s>best.s)best={s,v,a:f.a}}));return best}
function parseLav(txt){const t=String(txt||'').toLowerCase();const qm=t.match(/(\d+(?:[.,]\d+)?)/);const q=qm?parseFloat(qm[1].replace(',','.')):NaN;const ws=words(t).concat((t.match(/[a-zà-ù]{3,}/g)||[]));
 const nm=x=>x.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
 const R=LAV().map(p=>{const k=[...(KW[p.id]||[]),...words(p.v)].map(nm);let s=0;ws.forEach(w=>{const W=nm(w);if(W.length<4)return;if(k.some(x=>x.startsWith(W.slice(0,6))||W.startsWith(x.slice(0,6))))s+=1});if(s){const k0=nm((KW[p.id]||[''])[0]);if(ws.some(w=>{const W=nm(w);return W.length>=4&&(k0.startsWith(W.slice(0,6))||W.startsWith(k0.slice(0,6)))}))s+=2;const u=unitOf(p);if(isFinite(q)){if(u==='a corpo')s-=1.5;else s+=1.5}
  if(p.id==='guainap'&&isFinite(q)&&q>=15)s-=1.2;if(p.id==='guaina'&&isFinite(q)&&q<15)s-=1.2}
  return{p,s:s?s+anno(p.f)/1e4:0}}).filter(x=>x.s>0).sort((a,b)=>b.s-a.s).slice(0,4);return{q,R}}
function addLav(p,q){const u=unitOf(p),fr=frasePapa(p),y=anno(p.f),old=y&&y<=2020;
 const pv0=p.v.replace(/\s*\(([^)]*)\)/g,', $1').replace(/\s*—\s*/g,', ').trim(),voce=fr?fr.v:(/^(Demolizione|Rimozione|Posa|Ripristino|Sostituzione|Montaggio|Ricerca|Apertura|Puntellamento|Risanamento|Ristrutturazione|Oneri)/.test(pv0)?pv0:'Fornitura e messa in opera di '+pv0.charAt(0).toLowerCase()+pv0.slice(1))+(/[.]$/.test(pv0)?'':' .');
 const g={tit:p.v.split(/[(,—:]/)[0].trim(),voci:[voce],prezzo:'',u:'a corpo',q:'',fonte:''};
 if(u==='cad'){const n=isFinite(q)&&q>0?q:1;g.prezzo=String(Math.round(p.p*n*100)/100).replace('.',',');g.fonte=`Listino di papà: ${p.p} ${p.u} × ${n} (${p.f})`}
 else{g.u=u;g.prezzo=String(p.p).replace('.',',');if(u!=='a corpo'&&isFinite(q))g.q=String(q).replace('.',',');g.fonte=`Prezzo: listino di papà ${p.p} ${p.u} (${p.f})${p.r?' · di solito '+p.r:''}`}
 g.fonte+=(fr?` · frase da un suo preventivo del ${fr.a}`:' · frase da sistemare: nessun suo preventivo simile')+(old?' · ⚠️ prezzo del '+y+': chiedi a papà se vale ancora':'');
 P.gruppi.push(g);save()}
/* ---- esempio completo, fatto con le stesse funzioni automatiche (prezzi ipotetici dal listino) ---- */
function esempio(){P={id:'esempio',cliente:'ESEMPIO - Sig. Mario Rossi',indirizzo:'Via Roma 1, Cagliari',oggetto:'',stanze:[{n:'Soggiorno',l:'5',w:'4',h:'2,70',ap:'3,5'},{n:'Bagno',l:'2,50',w:'2',h:'2,70',ap:'1,6'}],gruppi:[],iva:true,gar:false,creato:oggi()};
 const m=n=>misOf(P.stanze.find(r=>r.n===n)),L2=id=>LAV().find(x=>x.id===id),r1=v=>Math.round(v*10)/10;
 [['demot',4.2],['rimriv',r1(m('Bagno').par)],['tram',r1(3.5*2.7-0.8*2.1)],['pitt',r1(m('Soggiorno').par+m('Soggiorno').sof)],['batt',r1(m('Soggiorno').per)]].forEach(([id,q])=>{const p=L2(id);if(p)addLav(p,q)});
 const s=L2('sicur');if(s)addLav(s,NaN);step=2;draw();C.toastI('Esempio con prezzi del listino: modificalo come vuoi')}
function voci(){const miss=P.gruppi.filter(g=>!isFinite(nIt(g.prezzo))).length,ML=misList();
 C.put(head()+`${P.gruppi.length?`<div class="ip-card" style="font-size:16px"><b>Totale: € ${e2(tot(P))}</b>${P.iva?' + IVA':''}${miss?` · <span class="pv-todo">${miss} prezz${miss===1?'o':'i'} da decidere con papà</span>`:''}</div>`:''}
 <div class="ip-card" style="font-size:15px;border:2px solid #e39b2d"><b>⚡ Aggiungi una lavorazione</b><p class="sub" style="margin:4px 0 0">Scrivi il lavoro e la quantità, come lo diresti: “tinteggiatura 80”, “guaina 45 m2”, “tramezzo 12”. Frase e prezzo arrivano dai documenti più recenti di papà.</p>
 <div class="pv-f"><input id="pvL" placeholder="es. tinteggiatura 80" autocomplete="off"></div><div id="pvLR"></div>
 <details style="margin-top:10px"><summary><b>Oppure scegli dall’elenco</b></summary><div id="pvLE">${[...new Set(LAV().map(p=>p.c))].map(c=>`<p class="sub" style="margin:10px 0 2px;font-weight:800">${esc(c)}</p>`+LAV().filter(p=>p.c===c).map(p=>`<button class="pv-chip" data-lp="${esc(p.id)}">${esc(p.v.split(/[(,—]/)[0].trim())}</button>`).join('')).join('')}</div></details></div>
 <div class="pv-f"><label for="pvQ">Cerca nelle frasi e nel listino di papà</label><input id="pvQ" type="search" placeholder="es. guaina, piatto doccia, tinteggiatura, massetto…"></div><div id="pvH"></div>
 <div id="pvG">${P.gruppi.map((g,gi)=>{let n0=0;for(let k=0;k<gi;k++)n0+=P.gruppi[k].voci.length;return `<div class="pv-g"><div class="pv-f"><label style="margin-top:0">Titolo della sezione (es. PONTEGGIO INTERNO, RIFACIMENTO DEL TETTO)</label><input data-g="${gi}" data-k="tit" value="${esc(g.tit||'')}" placeholder="es. RIFACIMENTO DEL TETTO"></div>
  ${g.voci.map((v,vi)=>`<div class="pv-v"><b>(${n0+vi+1})</b><textarea data-g="${gi}" data-v="${vi}" aria-label="Voce">${esc(v)}</textarea><button class="pv-x" data-dv="${gi}:${vi}" aria-label="Togli voce">✕</button></div>`).join('')}
  <button class="pv-chip" data-av="${gi}">+ Voce</button>
  <div class="pv-p"><input data-g="${gi}" data-k="prezzo" inputmode="decimal" placeholder="Prezzo €" value="${esc(g.prezzo??'')}" aria-label="Prezzo"><select data-g="${gi}" data-k="u" aria-label="Unità">${['a corpo','al m²','al metro'].map(u=>`<option ${u===g.u?'selected':''}>${u}</option>`).join('')}</select><input data-g="${gi}" data-k="q" inputmode="decimal" placeholder="Quantità" value="${esc(g.q??'')}" ${g.u==='a corpo'?'disabled':''} aria-label="Quantità"></div>
  ${g.u!=='a corpo'&&ML.length?ML.filter(m=>m[2]===(g.u==='al m²'?'m²':'m')).map(m=>`<button class="pv-chip" data-uq="${gi}" data-q="${Math.round(m[0]*100)/100}">${esc(m[1])}: ${f2(m[0])}</button>`).join(''):''}
  <p class="sub" style="margin:6px 0 0">${isFinite(nIt(g.prezzo))?'':'<span class="pv-todo">DA DECIDERE CON PAPÀ</span> · '}${g.fonte?esc(g.fonte):''}${tg(g)?' · Totale gruppo <b>€ '+e2(tg(g))+'</b>':''}</p>
  <button class="pv-chip" data-dg="${gi}" style="color:#d2452f">Togli questo gruppo</button></div>`}).join('')}</div>
 <button class="ip-go sec" id="pvAddG" style="margin-top:14px">+ Gruppo vuoto</button><button class="ip-go" id="pvGo" style="margin-top:10px">Foglio e PDF →</button>`);
 const B=C.box_();
 const hits=q=>{const H=search(q);B.querySelector('#pvH').innerHTML=H.map(h=>{if(h.k==='f'){const f=IMPF[h.i];return `<button class="pv-hit" data-hf="${h.i}"><small>Preventivo di papà ${f.a}${f.p?' · € '+e2(f.p)+' '+f.u:''}</small>${esc(f.v.join(' / ').slice(0,240))}${f.v.join(' ').length>240?'…':''}</button>`}
  const p=IMPD.P[h.i];return `<button class="pv-hit" data-hp="${h.i}"><small>📒 Listino di papà · ${esc(p.f||'')}</small><b>${esc(p.v)}</b> · ${p.r?esc(p.r):'€ '+e2(p.p)} ${esc(p.u||'')}</button>`}).join('')||(q.trim()?'<p class="sub">Niente di simile: scrivi la voce in un gruppo vuoto.</p>':'')};
 B.querySelector('#pvQ').oninput=e=>hits(e.target.value);
 const ML2=misList(),lavBox=(p,q)=>{const u=unitOf(p);return `<div class="ip-card" style="font-size:15px;margin-top:8px"><b>${esc(p.v)}</b><br><span class="sub">${esc(String(p.p).replace('.',','))} ${esc(p.u)} · ${esc(p.f)}</span>
  ${u==='a corpo'?'':`<div class="pv-f"><label>Quantità (${u==='al m²'?'m²':u==='al metro'?'metri':'pezzi'})</label><input id="pvLq" inputmode="decimal" value="${isFinite(q)?String(q).replace('.',','):''}"></div>${ML2.filter(m=>u==='al m²'?m[2]==='m²':u==='al metro'?m[2]==='m':false).map(m=>`<button class="pv-chip" data-lq="${Math.round(m[0]*100)/100}">${esc(m[1])}: ${f2(m[0])}</button>`).join('')}`}
  <button class="ip-go" data-la="${esc(p.id)}" style="margin-top:10px">Aggiungi al preventivo</button></div>`};
 const LR=B.querySelector('#pvLR');
 B.querySelector('#pvL').oninput=e=>{const{q,R}=parseLav(e.target.value);LR.innerHTML=R.length?(R.length===1||R[0].s-R[1].s>=1?lavBox(R[0].p,q):'<p class="sub" style="margin:8px 0 0">Quale intendi?</p>'+R.map(x=>`<button class="pv-chip" data-lp="${esc(x.p.id)}" data-q="${isFinite(q)?q:''}">${esc(x.p.v.split(/[(,—]/)[0].trim())} · ${esc(String(x.p.p).replace('.',','))} ${esc(x.p.u)}</button>`).join('')):(e.target.value.trim().length>3?'<p class="sub" style="margin:8px 0 0">Non lo trovo nel listino: prova con un’altra parola o cerca sotto.</p>':'')};
 const pick=(id,q)=>{const p=LAV().find(x=>x.id===id);if(p){LR.innerHTML=lavBox(p,q);LR.scrollIntoView({block:'nearest'})}};
 B.querySelector('#pvLE').onclick=e=>{const b=e.target.closest('[data-lp]');if(b){B.querySelector('details').open=false;pick(b.dataset.lp,NaN)}};
 LR.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.lp){pick(b.dataset.lp,parseFloat(b.dataset.q));return}
  if(b.dataset.lq){LR.querySelector('#pvLq').value=String(b.dataset.lq).replace('.',',');return}
  if(b.dataset.la){const p=LAV().find(x=>x.id===b.dataset.la),qi=LR.querySelector('#pvLq'),q=qi?nIt(qi.value):NaN;if(qi&&!(q>0)){C.toastI('Scrivi la quantità');return}addLav(p,q);draw();C.toastI('Aggiunto: '+p.v.split(/[(,—]/)[0].trim())}};
 B.querySelector('#pvH').onclick=e=>{const a=e.target.closest('[data-hf]'),b=e.target.closest('[data-hp]');
  if(a){const f=IMPF[+a.dataset.hf];P.gruppi.push({tit:'',voci:f.v.slice(),prezzo:f.p!=null?String(f.p).replace('.',','):'',u:f.u||'a corpo',q:'',fonte:'Da un preventivo di papà del '+f.a+(f.p?': controlla quantità e prezzo':'')});save();draw();C.toastI('Aggiunto in fondo')}
  if(b){const p=IMPD.P[+b.dataset.hp],u=/m²|mq/i.test(p.u||'')?'al m²':/\bm\b|ml|metro/i.test(p.u||'')?'al metro':'a corpo';P.gruppi.push({tit:'',voci:['Fornitura e messa in opera '+p.v.charAt(0).toLowerCase()+p.v.slice(1)+'.'],prezzo:p.r?'':String(p.p).replace('.',','),u,q:'',fonte:'Listino di papà: '+(p.f||'')});save();draw();C.toastI('Aggiunto in fondo')}};
 const G=B.querySelector('#pvG');
 G.addEventListener('input',e=>{const t=e.target,g=P.gruppi[+t.dataset.g];if(!g)return;if(t.dataset.v!=null)g.voci[+t.dataset.v]=t.value;else g[t.dataset.k]=t.value;save()});
 G.addEventListener('change',e=>{if(['u','prezzo','q'].includes(e.target.dataset.k)){const y=C.box_().closest('.ip-body').scrollTop;draw();C.box_().closest('.ip-body').scrollTop=y}});
 G.onclick=e=>{const t=e.target.closest('button');if(!t)return;const y=C.box_().closest('.ip-body').scrollTop,re=()=>{save();draw();C.box_().closest('.ip-body').scrollTop=y};
  if(t.dataset.av!=null){P.gruppi[+t.dataset.av].voci.push('');re()}
  else if(t.dataset.dv){const[a,b]=t.dataset.dv.split(':').map(Number);P.gruppi[a].voci.splice(b,1);if(!P.gruppi[a].voci.length)P.gruppi.splice(a,1);re()}
  else if(t.dataset.dg!=null){P.gruppi.splice(+t.dataset.dg,1);re()}
  else if(t.dataset.uq!=null){P.gruppi[+t.dataset.uq].q=String(t.dataset.q).replace('.',',');re()}};
 B.querySelector('#pvAddG').onclick=()=>{P.gruppi.push({tit:'',voci:[''],prezzo:'',u:'a corpo',q:'',fonte:''});save();draw()};
 B.querySelector('#pvGo').onclick=()=>{step=2;draw();C.box_().closest('.ip-body').scrollTop=0}}
/* ---- foglio e PDF identici a quelli di papà (misure prese dai suoi PDF 2026) ---- */
const nP=v=>(Math.round(v*100)/100).toFixed(2).replace('.',',');
const qP=v=>{const n=nIt(v);return isFinite(n)?String(Math.round(n*100)/100).replace('.',','):'...'};
const riga=g=>{const p=nIt(g.prezzo),iva=P.iva?' +IVA':'';if(!isFinite(p))return 'A CORPO  €  ..........'+iva;if(g.u==='a corpo')return `A CORPO  €  ${nP(p)}${iva}`;
 return `${g.u==='al m²'?'mq.':'ml.'} ${qP(g.q)} x ${nP(p)}   €  ${tg(g)?nP(tg(g)):'..........'}${iva}`};
const cliLines=()=>[P.cliente,...String(P.indirizzo||'').split(',').map(s=>s.trim())].filter(Boolean);
const titP=t=>{t=String(t||'').trim().toUpperCase();return t?(/[.\-]$/.test(t)?t:t+' .'):''};
const testo=()=>{const I=IMP();let n=0;return [...cliLines(),'',I.nome,I.tel,'',...(P.oggetto?['OGGETTO : '+P.oggetto,'']:[]),...P.gruppi.flatMap(g=>[...(g.tit?[titP(g.tit),'']:[]),...g.voci.map(v=>`(${++n})  ${v}`),...(isFinite(nIt(g.prezzo))?['',riga(g)]:[]),'']),...(P.gar?[GAR]:[])].join('\n')};
function foglio(){const I=IMP(),miss=P.gruppi.filter(g=>!isFinite(nIt(g.prezzo))).length;let n=0;
 C.put(head()+`<div class="pv-a4"><img src="stemma.jpg" alt="Stemma" class="st"><div class="cl">${cliLines().map(esc).join('<br>')}</div><div class="im">${esc(I.nome)}<br>${esc(I.tel)}</div>
 <div class="bd">${P.oggetto?`<p class="og">OGGETTO : ${esc(P.oggetto)}</p>`:''}${P.gruppi.map(g=>(g.tit?`<p class="tt">${esc(titP(g.tit))}</p>`:'')+g.voci.map(v=>`<div class="v"><span>(${++n})</span><span>${esc(v)}</span></div>`).join('')+(isFinite(nIt(g.prezzo))?`<p class="tot">${esc(riga(g))}</p>`:'<p style="margin:0 0 1.4em"></p>')).join('')}${P.gar?`<p class="gar">${esc(GAR)}</p>`:''}</div></div>
 <div class="ip-card pv-f" style="font-size:15px"><label style="margin:0;font-weight:600"><input type="checkbox" id="pvIva" ${P.iva?'checked':''} style="width:auto;min-height:0"> Scrivi “+IVA” accanto ai prezzi</label><label style="margin:8px 0 0;font-weight:600"><input type="checkbox" id="pvGar" ${P.gar?'checked':''} style="width:auto;min-height:0"> Aggiungi in fondo la frase sulle garanzie</label>${miss?`<p class="pv-todo" style="margin:8px 0 0">${miss} prezz${miss===1?'o':'i'} senza prezzo: sul foglio non compare il loro totale (come quando papà lo mette nel totale dopo). Se non è così, scrivi il prezzo.</p>`:''}</div>
 <button class="ip-go" id="pvPdf" style="margin-top:12px">Scarica il PDF</button><button class="ip-go sec" id="pvCp" style="margin-top:8px">Copia il testo (WhatsApp, email)</button><textarea id="pvT" class="ip-search" style="display:none;min-height:160px;margin-top:8px"></textarea>
 <button class="ghost" id="pvDel" style="margin-top:16px;color:#d2452f">Elimina questo preventivo</button>`);
 const B=C.box_(),sh=B.querySelector('.pv-a4'),lw=[0],fit=()=>{if(!sh.isConnected||sh.clientWidth===lw[0])return;lw[0]=sh.clientWidth;sh.style.fontSize=(sh.clientWidth*.0226)+'px';sh.classList.toggle('grow',sh.scrollHeight>sh.clientHeight+2)};fit();try{new ResizeObserver(fit).observe(sh)}catch(e){window.addEventListener('resize',fit)}
 B.querySelector('#pvIva').onchange=e=>{P.iva=e.target.checked;save();draw()};B.querySelector('#pvGar').onchange=e=>{P.gar=e.target.checked;save();draw()};
 B.querySelector('#pvCp').onclick=async function(){const t=testo();let ok=false;try{await Promise.race([navigator.clipboard.writeText(t),new Promise((_,r)=>setTimeout(r,1500))]);ok=true}catch(e){}if(!ok){const ta=B.querySelector('#pvT');ta.style.display='block';ta.value=t;ta.select()}this.textContent=ok?'✅ Testo copiato':'Seleziona il testo qui sotto e copialo'};
 B.querySelector('#pvPdf').onclick=pdf;
 B.querySelector('#pvDel').onclick=function(){if(!this.dataset.ok){this.dataset.ok=1;this.textContent='Tocca di nuovo per eliminarlo davvero';return}L=L.filter(x=>x.id!==P.id);C.S.set('pv',L);C.toastI('Preventivo eliminato');list()}}
function jspdf(){return new Promise((res,rej)=>{if(window.jspdf)return res(window.jspdf);const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';s.onload=()=>res(window.jspdf);s.onerror=rej;document.head.appendChild(s)})}
const stemma=()=>fetch('stemma.jpg').then(r=>r.blob()).then(b=>new Promise(res=>{const f=new FileReader();f.onload=()=>res(f.result);f.readAsDataURL(b)})).catch(()=>null);
async function pdf(){let J;try{J=await jspdf()}catch(e){C.toastI('Il PDF non si carica: controlla la connessione');return}
 const I=IMP(),d=new J.jsPDF({unit:'mm',format:'a4'}),X0=21,XT=33,XR=187,W=138,LH=5.95,FS=13.5;let y;
 const img=await stemma();if(img){d.addImage(img,'JPEG',23,20,34,38.6);d.setDrawColor(150);d.setLineWidth(.3);d.rect(23,20,34,38.6)}
 d.setFont('times','normal');d.setFontSize(17);cliLines().forEach((t,i)=>d.text(t,120,37+i*8));
 d.setFontSize(10.5);d.text(I.nome,20,67);d.text(I.tel,20,72.5);
 d.setFontSize(FS);y=105;const ensure=h=>{if(y+h>280){d.addPage();y=25}};
 if(P.oggetto){const og=d.splitTextToSize('OGGETTO : '+P.oggetto,XR-X0);ensure(og.length*LH);d.text(og,X0,y);y+=og.length*LH+8}
 let n=0;for(const g of P.gruppi){if(g.tit){ensure(30);d.setFontSize(11.5);d.text(titP(g.tit),XT,y);d.setFontSize(FS);y+=12}
  g.voci.forEach((v,k)=>{const ls=d.splitTextToSize(v,W),last=k===g.voci.length-1&&isFinite(nIt(g.prezzo));ensure(ls.length*LH+(last?24:4));d.text('('+(++n)+')',X0,y);d.text(ls,XT,y,{lineHeightFactor:1.25});y+=ls.length*LH+11})
  if(isFinite(nIt(g.prezzo))){ensure(16);y+=4;d.text(riga(g),XR,y,{align:'right'});y+=18}else y+=4}
 if(P.gar){const gl=d.splitTextToSize(GAR,XR-X0);ensure(gl.length*LH+6);d.text(gl,X0,y)}
 const name=('Preventivo '+(P.cliente||'cliente')+' '+oggi()).replace(/[\\/:*?"<>|]+/g,' ')+'.pdf';
 try{d.save(name);C.toastI('PDF: '+name+(window.self!==window.top?' · se non parte, apri l’app dal sito':''))}catch(e){C.toastI('Download bloccato qui: apri l’app dal sito (github) o copia il testo')}}
window.IMPV={tot,ctx:null,open(){C=this.ctx;if(!C)return;style();load();C.overlay('Preventivo');list()},
 get(id){C=this.ctx;if(!C)return null;load();return L.find(x=>x.id===id)||null},
 openFor(d,id){C=this.ctx;if(!C)return null;style();load();C.overlay('Preventivo');P=(id&&L.find(x=>x.id===id))||Object.assign(blank(),d||{});step=0;save();draw();return P.id}};
})();
