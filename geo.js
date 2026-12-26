/* Sezione "Geometra": preparazione all'esame di Stato. Dati in geo-data.js (window.GEOD). */
(()=>{
const D=window.GEOD,root=document.getElementById('geoRoot');if(!D||!root)return;
const KEY='geo_v1';
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}};
let S=Object.assign({cert:'nonso',year:2027,log:{},read:{},q:{},o:{},todo:{}},load());
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const today=()=>new Date().toISOString().slice(0,10);
const addDays=(d,n)=>{const x=new Date(d+'T12:00:00');x.setDate(x.getDate()+n);return x.toISOString().slice(0,10)};
const fmt=(n,d=2)=>Number(n).toLocaleString('it-IT',{minimumFractionDigits:d,maximumFractionDigits:d});
const R=(a,b,d=2)=>{const p=10**d;return Math.round((a+Math.random()*(b-a))*p)/p};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const MOD=id=>D.M.find(m=>m.id===id);
const TOTH=D.M.reduce((s,m)=>s+m.h,0);

/* ---------- stile ---------- */
const css=document.createElement('style');css.textContent=`
#v-geo .wrap{padding-top:calc(18px + env(safe-area-inset-top))}
.gs-h{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
.gs-h h1{font-size:36px;letter-spacing:-1px}
.gs-chip{display:inline-flex;gap:6px;align-items:center;background:#173f3a;color:#9fe6d6;border-radius:999px;padding:6px 12px;font-weight:800;font-size:14px;white-space:nowrap;box-shadow:0 8px 18px rgba(23,63,58,.25)}
.gs-card{background:#fff;border-radius:26px;box-shadow:0 12px 30px rgba(20,60,55,.09);padding:16px;margin-top:14px}
.gs-hero{background:radial-gradient(120% 100% at 85% 0%,#bdeee2 0%,#e2f6f1 45%,#fbfefd 100%);border-radius:32px;padding:18px;margin-top:16px;box-shadow:0 22px 50px rgba(31,138,122,.20)}
.gs-k{font-weight:900;color:#1f8a7a;font-size:13px;letter-spacing:.3px;text-transform:uppercase}
.gs-hero h2{margin:6px 0 4px;font-size:24px;line-height:1.15}
.gs-go{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:56px;border-radius:999px;background:linear-gradient(140deg,#2bb39d,#1f8a7a);color:#fff;font-weight:900;font-size:17px;margin-top:14px;box-shadow:0 7px 0 #146457,0 16px 30px rgba(31,138,122,.3);transition:transform .12s,box-shadow .12s}
.gs-go:active{transform:translateY(5px);box-shadow:0 2px 0 #146457}
.gs-go.sec{background:#2d2b3a;box-shadow:0 6px 0 #14131c}
.gs-go.lite{background:#fff;color:#1f8a7a;box-shadow:0 4px 0 #cfe9e3;border:2px solid #cfe9e3}
.gs-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:14px}
.gs-tile{position:relative;overflow:hidden;color:#fff;border-radius:24px;min-height:112px;padding:14px;text-align:left;box-shadow:0 12px 26px rgba(20,40,40,.16);transition:transform .2s}
.gs-tile:active{transform:scale(.97)}
.gs-tile b{display:block;font-size:18px;line-height:1.15;margin-top:6px}.gs-tile small{display:block;color:rgba(255,255,255,.85);font-weight:700;font-size:13px;margin-top:4px}
.gs-tile::after{content:"";position:absolute;right:-30px;bottom:-30px;width:100px;height:100px;border-radius:50%;background:rgba(255,255,255,.14)}
.gs-tile em{font-style:normal;font-size:24px}
.gs-mod{display:block;width:100%;text-align:left;background:#fff;border-radius:22px;padding:14px 14px 12px 20px;margin-top:10px;box-shadow:0 10px 24px rgba(20,60,55,.07);position:relative;overflow:hidden}
.gs-mod::before{content:"";position:absolute;left:0;top:0;bottom:0;width:7px;background:var(--c)}
.gs-mod b{font-weight:900}.gs-mod small{display:block;color:var(--mut);font-weight:600;font-size:13px}
.gs-bar{height:9px;border-radius:5px;background:#e8efed;margin-top:8px;overflow:hidden}.gs-bar i{display:block;height:100%;background:var(--c,#1f8a7a);border-radius:5px}
.gs-steps{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:8px}
.gs-steps li{display:flex;gap:10px;align-items:flex-start;background:#f3f8f7;border-radius:16px;padding:10px 12px;font-size:15px;line-height:1.4}
.gs-steps li i{flex:none;width:26px;height:26px;border-radius:50%;background:#d6ece7;color:#1f8a7a;display:grid;place-items:center;font-style:normal;font-weight:900;font-size:13px}
.gs-steps li.ok i{background:#1f8a7a;color:#fff}.gs-steps li.warn{background:#fff1e3}.gs-steps li.warn i{background:#f0a63a;color:#fff}
.gs-steps li small{display:block;color:var(--mut);font-weight:600}
.gs-seg{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.gs-seg button{min-height:40px;padding:0 14px;border-radius:999px;font-weight:800;font-size:14px;background:#eef4f3;color:#2d2b3a}
.gs-seg button[aria-pressed=true]{background:#1f8a7a;color:#fff}
.gs-alert{background:#fff1e3;border-radius:20px;padding:14px;margin-top:12px;font-size:15px;line-height:1.5}.gs-alert b{color:#b35f0c}
.gs-num{display:flex;gap:10px;margin-top:10px}.gs-num div{flex:1;background:#f3f8f7;border-radius:18px;padding:10px 12px}.gs-num b{display:block;font-size:24px;font-weight:900;font-variant-numeric:tabular-nums}.gs-num small{color:var(--mut);font-weight:700;font-size:12px}
.gs-src{font-size:12px;color:var(--mut);margin-top:10px;font-weight:600}
.gs-src a{color:#1f8a7a}
/* overlay */
.gs-ov{position:fixed;inset:0;z-index:36;background:linear-gradient(180deg,#d9f3ec 0,#f3f8f6 300px);display:flex;flex-direction:column}
.gs-top{display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 8px;max-width:640px;width:100%;margin:0 auto}
.gs-x{width:44px;height:44px;border-radius:50%;background:#fff;box-shadow:0 4px 12px rgba(0,0,0,.08);font-size:18px;flex:none}
.gs-pb{flex:1;height:9px;border-radius:5px;background:#dbe9e5;overflow:hidden}.gs-pb i{display:block;height:100%;background:linear-gradient(90deg,#2bb39d,#1f8a7a);transition:width .4s}
.gs-tm{font-weight:800;color:var(--mut);font-size:13px;white-space:nowrap;font-variant-numeric:tabular-nums}
.gs-body{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch}
.gs-in{max-width:640px;margin:0 auto;padding:6px 18px calc(30px + env(safe-area-inset-bottom));animation:fade .3s ease}
.gs-lab{font-weight:900;font-size:13px;color:#1f8a7a;letter-spacing:.3px}
.gs-t{font-size:27px;line-height:1.12;margin:4px 0 12px;text-wrap:balance}
.gs-txt{background:#fff;border-radius:24px;box-shadow:0 10px 24px rgba(20,60,55,.08);padding:18px;font-size:17px;line-height:1.6}
.gs-txt ul,.gs-txt ol{padding-left:22px;margin:8px 0}.gs-txt li{margin:5px 0}.gs-txt p{margin:8px 0}.gs-txt p:first-child{margin-top:0}
.gs-opts{display:grid;gap:10px;margin-top:14px}
.gs-opt{width:100%;text-align:left;background:#fff;box-shadow:0 6px 16px rgba(20,60,55,.07);border-radius:18px;padding:14px 16px;font-weight:700;font-size:16px;min-height:54px;border:2px solid transparent}
.gs-opt.ok{border-color:#2f9e7a;background:#e6f6ef}.gs-opt.no{border-color:#e8322a;background:#ffeee9}
.gs-exp{margin-top:12px;background:#fff8ec;border-radius:18px;padding:12px 14px;font-size:15px;line-height:1.5}
.gs-pair{display:flex;gap:10px;margin-top:12px}.gs-pair button{flex:1;min-height:54px;border-radius:999px;font-weight:900;background:#fff;box-shadow:0 4px 12px rgba(0,0,0,.08);font-size:15px}
.gs-pair .y{background:#2f9e7a;color:#fff}.gs-pair .n{background:#f0a63a;color:#fff}
.gs-f{display:grid;gap:12px;margin-top:14px}.gs-f label{font-weight:800;font-size:14px;color:var(--mut)}
.gs-f input{width:100%;font:inherit;font-size:20px;font-weight:800;padding:12px 14px;border-radius:16px;border:2px solid #d6ece7;background:#fff;color:var(--ink);margin-top:4px;font-variant-numeric:tabular-nums}
.gs-f input.ok{border-color:#2f9e7a;background:#e6f6ef}.gs-f input.no{border-color:#e8322a;background:#ffeee9}
.gs-sol{margin-top:14px;background:#173f3a;color:#fff;border-radius:22px;padding:16px;font-size:15px;line-height:1.6}
.gs-sol b{color:#9fe6d6}
.gs-tab{width:100%;border-collapse:collapse;font-size:14px;margin-top:8px;font-variant-numeric:tabular-nums}.gs-tab td,.gs-tab th{padding:5px 6px;border-bottom:1px solid #e3ecea;text-align:right}.gs-tab th{color:var(--mut);font-weight:800}.gs-tab td:first-child,.gs-tab th:first-child{text-align:left}
.gs-done{text-align:center;padding:30px 0 6px}.gs-done i{display:inline-grid;place-items:center;width:96px;height:96px;border-radius:50%;background:linear-gradient(140deg,#2bb39d,#1f8a7a);color:#fff;font-size:46px;font-style:normal}
.gs-list{display:grid;gap:8px;margin-top:10px}
.gs-li{display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;text-align:left;background:#fff;border-radius:18px;padding:13px 14px;font-weight:800;box-shadow:0 6px 16px rgba(20,60,55,.06)}
.gs-li em{font-style:normal;color:var(--mut);font-weight:800;font-size:13px;white-space:nowrap}.gs-li em.ok{color:#2f9e7a}
.gs-big{font-size:56px;font-weight:900;text-align:center;font-variant-numeric:tabular-nums;color:#1f8a7a;margin:6px 0}
body[data-m=geo]{background:linear-gradient(180deg,#d4f1ea 0,#f1f7f5 340px) fixed}
.tabs button[data-m=geo]{--mc:linear-gradient(140deg,#2bb39d,#1f8a7a)}
`;document.head.appendChild(css);

/* ---------- tempo di studio: conta solo con una schermata di studio aperta e la pagina visibile ---------- */
let tStart=0,tAcc=0;
const tOn=()=>{if(!tStart&&document.visibilityState==='visible')tStart=Date.now()};
const tOff=()=>{if(tStart){tAcc+=Math.min(Date.now()-tStart,20*60000);tStart=0}};
const tFlush=()=>{tOff();const m=tAcc/60000;if(m>=.25){const d=today();S.log[d]=Math.round(((S.log[d]||0)+m)*10)/10;save()}tAcc=0};
document.addEventListener('visibilitychange',()=>{if(!ov)return;document.visibilityState==='visible'?tOn():tOff()});
const minutes=()=>Object.values(S.log).reduce((a,b)=>a+b,0);

/* ---------- date ---------- */
const examDate=()=>S.year+'-11-17'; // stima: le ultime sessioni sono state il 20-21/11/2025 e il 18-19/11/2026
const daysTo=d=>Math.ceil((new Date(d+'T08:30:00')-new Date())/864e5);
const weeksLeft=()=>Math.max(1,daysTo(examDate())/7);

/* ---------- avanzamento ---------- */
const qIdx=m=>D.Q.map((q,i)=>[q,i]).filter(([q])=>q[0]===m).map(([,i])=>i);
const learned=i=>S.q[i]&&S.q[i].st==='ok';
const modProg=m=>{const sc=(D.S[m]||[]),r=sc.filter((_,j)=>S.read[m+j]).length,qs=qIdx(m),l=qs.filter(learned).length;return Math.round(((sc.length?r/sc.length:0)+(qs.length?l/qs.length:0))/2*100)};
const nextScheda=()=>{for(const m of D.M){const sc=D.S[m.id]||[];for(let j=0;j<sc.length;j++)if(!S.read[m.id+j])return{m:m.id,j}}return null};
const dueQ=()=>Object.entries(S.q).filter(([,v])=>v.st==='rev'&&v.due<=today()).map(([i])=>+i);
const dueO=()=>Object.entries(S.o).filter(([,v])=>v.st==='rev'&&v.due<=today()).map(([i])=>+i);

/* ripasso: giusta e sicura al primo colpo = imparata; sbagliata o indovinata torna a 1, 3, 7 giorni */
const GAP=[1,3,7];
function mark(store,i,good){const v=store[i]||{st:'new',k:0};
 if(good){if(v.st==='new'){store[i]={st:'ok'}}else{const k=(v.k||0)+1;store[i]=k>=GAP.length?{st:'ok'}:{st:'rev',k,due:addDays(today(),GAP[k])}}}
 else store[i]={st:'rev',k:0,due:addDays(today(),GAP[0])};save()}

/* ---------- overlay ---------- */
let ov=null,body=null,pb=null,tm=null,tmI=0,onClose=null;
function open(title){close(true);ov=document.createElement('div');ov.className='gs-ov';ov.setAttribute('role','dialog');ov.setAttribute('aria-label',title);
 ov.innerHTML='<div class="gs-top"><button class="gs-x" aria-label="Chiudi">✕</button><div class="gs-pb"><i style="width:0"></i></div><span class="gs-tm"></span></div><div class="gs-body"><div class="gs-in"></div></div>';
 document.body.appendChild(ov);document.body.style.overflow='hidden';body=ov.querySelector('.gs-in');pb=ov.querySelector('.gs-pb i');tm=ov.querySelector('.gs-tm');
 ov.querySelector('.gs-x').onclick=()=>close();tOn();const t0=Date.now();tmI=setInterval(()=>{const s=Math.floor((Date.now()-t0)/1000);tm.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')},1000)}
function close(silent){if(!ov)return;clearInterval(tmI);tFlush();ov.remove();ov=null;document.body.style.overflow='';const f=onClose;onClose=null;if(f)f();if(!silent)render()}
const put=(h,p)=>{body.innerHTML=h;if(p!=null)pb.style.width=Math.round(p*100)+'%';ov.querySelector('.gs-body').scrollTop=0};

/* ---------- domanda a scelta multipla ---------- */
function askQ(i,lab,p,next){const q=D.Q[i],ops=shuffle(q[2].map((t,k)=>({t,ok:k===0})));
 put(`<div class="gs-lab">${esc(lab)}</div><h2 class="gs-t">${esc(q[1])}</h2><div class="gs-opts">${ops.map((o,k)=>`<button class="gs-opt" data-k="${k}">${esc(o.t)}</button>`).join('')}</div><div id="gsAfter"></div>`,p);
 body.querySelectorAll('.gs-opt').forEach(b=>b.onclick=()=>{if(body.dataset.lock)return;body.dataset.lock=1;const o=ops[+b.dataset.k];
  body.querySelectorAll('.gs-opt').forEach((x,k)=>{if(ops[k].ok)x.classList.add('ok')});if(!o.ok)b.classList.add('no');
  try{navigator.vibrate&&navigator.vibrate(o.ok?8:[30,40,30])}catch(e){}
  const af=body.querySelector('#gsAfter');
  if(o.ok){af.innerHTML=`<div class="gs-exp">✅ Giusto. ${esc(q[3])}</div><p class="sub" style="margin-top:12px;font-weight:700">Lo sapevi o hai tirato a indovinare?</p><div class="gs-pair"><button class="y">Lo sapevo</button><button class="n">Ho indovinato</button></div>`;
   af.querySelector('.y').onclick=()=>{delete body.dataset.lock;mark(S.q,i,true);next(true)};af.querySelector('.n').onclick=()=>{delete body.dataset.lock;mark(S.q,i,false);next(false)}}
  else{mark(S.q,i,false);af.innerHTML=`<div class="gs-exp">❌ Era: <b>${esc(q[2][0])}</b>. ${esc(q[3])}<br><small>Te la ripropongo domani.</small></div><button class="gs-go">Avanti</button>`;af.querySelector('.gs-go').onclick=()=>{delete body.dataset.lock;next(false)}}
  af.scrollIntoView({behavior:'smooth',block:'nearest'})})}

/* ---------- sessione di studio: una scheda + domande del modulo ---------- */
function study(m,j){open('Studio');const mod=MOD(m),sc=D.S[m][j];
 const qs=shuffle(qIdx(m).filter(i=>!S.q[i])).slice(0,4).concat(shuffle(dueQ().filter(i=>D.Q[i][0]===m)).slice(0,2));
 const N=1+qs.length;let ok=0;
 put(`<div class="gs-lab">${esc(mod.n)} · scheda ${j+1} di ${D.S[m].length}</div><h2 class="gs-t">${esc(sc.t)}</h2><div class="gs-txt">${sc.b}</div><p class="gs-src">Fonte: ${esc(sc.f)}</p><button class="gs-go">Ho letto: fammi le domande</button>`,0);
 body.querySelector('.gs-go').onclick=()=>{S.read[m+j]=today();save();step(0)};
 function step(k){if(k>=qs.length)return end();askQ(qs[k],`Domanda ${k+1} di ${qs.length}`,(k+1)/N,g=>{if(g)ok++;step(k+1)})}
 function end(){const nx=nextScheda();put(`<div class="gs-done"><i>✓</i><h2 class="gs-t" style="margin-top:14px">Fatto</h2><p class="sub">${qs.length?`${ok} su ${qs.length} sapute davvero. Le altre tornano nel ripasso.`:'Scheda letta.'}</p></div>${nx?`<button class="gs-go" id="gsNx">Scheda successiva</button>`:''}<button class="gs-go lite" id="gsEnd">Basta per oggi</button>`,1);
  if(nx)body.querySelector('#gsNx').onclick=()=>study(nx.m,nx.j);body.querySelector('#gsEnd').onclick=()=>close()}}

/* ---------- ripasso ---------- */
function review(list,title){open(title);let ok=0;const qs=shuffle(list).slice(0,15);
 const go=k=>{if(k>=qs.length)return put(`<div class="gs-done"><i>✓</i><h2 class="gs-t" style="margin-top:14px">Ripasso finito</h2><p class="sub">${ok} su ${qs.length} sapute. Una domanda sparisce quando l'hai saputa con sicurezza per 3 volte di fila (dopo 1, 3 e 7 giorni).</p></div><button class="gs-go">Chiudi</button>`,1),body.querySelector('.gs-go').onclick=()=>close();
  askQ(qs[k],`${title} · ${k+1} di ${qs.length}`,(k+1)/qs.length,g=>{if(g)ok++;go(k+1)})};
 if(!qs.length){put(`<div class="gs-done"><i>✓</i><h2 class="gs-t" style="margin-top:14px">Niente da ripassare</h2><p class="sub">Le domande sbagliate o indovinate tornano qui dopo 1, 3 e 7 giorni.</p></div><button class="gs-go">Chiudi</button>`,1);body.querySelector('.gs-go').onclick=()=>close();return}
 go(0)}

/* ---------- modulo ---------- */
function module(m){open('Modulo');const mod=MOD(m),sc=D.S[m]||[],qs=qIdx(m);
 put(`<div class="gs-lab">Modulo · circa ${mod.h} ore</div><h2 class="gs-t">${esc(mod.n)}</h2><p class="sub" style="margin:0 0 6px">${esc(mod.why)}</p><div class="gs-list">${sc.map((s,j)=>`<button class="gs-li" data-j="${j}"><span>${j+1}. ${esc(s.t)}</span><em class="${S.read[m+j]?'ok':''}">${S.read[m+j]?'✓ letta':'da leggere'}</em></button>`).join('')}</div>
 <div class="gs-card"><b>Domande del modulo</b><div class="gs-bar" style="--c:${mod.c}"><i style="width:${Math.round(qs.filter(learned).length/qs.length*100)}%"></i></div><small class="sub">${qs.filter(learned).length} imparate su ${qs.length}</small><button class="gs-go" id="gsMq">Fammi le domande che non so</button></div>`,modProg(m)/100);
 body.querySelectorAll('.gs-li').forEach(b=>b.onclick=()=>study(m,+b.dataset.j));
 body.querySelector('#gsMq').onclick=()=>review(qs.filter(i=>!learned(i)),mod.n)}

/* ---------- esercizi di calcolo (numeri sempre nuovi) ---------- */
const G2R=g=>g*Math.PI/200,R2G=r=>r*200/Math.PI;
const dirAB=(dx,dy)=>{let a=R2G(Math.atan2(dx,dy));if(a<0)a+=400;return a};
const EX=[
{id:'dist',m:'top',n:'Distanza e angolo di direzione',make(){const A=[R(100,900),R(100,900)],B=[R(100,900),R(100,900)],dx=B[0]-A[0],dy=B[1]-A[1],d=Math.hypot(dx,dy),a=dirAB(dx,dy);
 return{q:`A (X ${fmt(A[0])}; Y ${fmt(A[1])}) e B (X ${fmt(B[0])}; Y ${fmt(B[1])}), in metri. Calcola la distanza AB e l'angolo di direzione (AB).`,f:[['Distanza AB','m',d,.02],['(AB)','gon',a,.005]],
 s:`ΔX = ${fmt(dx)} · ΔY = ${fmt(dy)}<br>AB = √(ΔX² + ΔY²) = <b>${fmt(d)} m</b><br>arctan(|ΔX|/|ΔY|) = ${fmt(R2G(Math.atan(Math.abs(dx)/Math.abs(dy))),4)} gon; ΔX ${dx>=0?'+':'−'}, ΔY ${dy>=0?'+':'−'} → ${dx>=0&&dy>=0?'1° quadrante: resta così':dx>=0?'2° quadrante: 200 − angolo':dy<0?'3° quadrante: 200 + angolo':'4° quadrante: 400 − angolo'}<br>(AB) = <b>${fmt(a,4)} gon</b> &nbsp;·&nbsp; (BA) = ${fmt((a+200)%400,4)} gon`}}},
{id:'gauss',m:'top',n:'Area con la formula di Gauss',make(){const n=pick([4,5]),c=[R(300,700),R(300,700)];let an=shuffle([...Array(n)].map((_,k)=>k*400/n+R(-25,25))).sort((a,b)=>b-a);
 const P=an.map(t=>[Math.round((c[0]+R(40,110)*Math.sin(G2R(t)))*100)/100,Math.round((c[1]+R(40,110)*Math.cos(G2R(t)))*100)/100]);
 let s2=0;const rows=P.map((p,i)=>{const nx=P[(i+1)%n],pv=P[(i-1+n)%n],t=p[0]*(nx[1]-pv[1]);s2+=t;return[i+1,p[0],p[1],nx[1]-pv[1],t]});const S_=Math.abs(s2)/2;
 return{q:`Calcola l'area del terreno con vertici (in metri):<table class="gs-tab"><tr><th>Vertice</th><th>X</th><th>Y</th></tr>${P.map((p,i)=>`<tr><td>${i+1}</td><td>${fmt(p[0])}</td><td>${fmt(p[1])}</td></tr>`).join('')}</table>`,f:[['Area','m²',S_,.5]],
 s:`2S = Σ X<sub>i</sub>·(Y<sub>i+1</sub> − Y<sub>i−1</sub>)<table class="gs-tab" style="color:#fff"><tr><th>i</th><th>X</th><th>Y</th><th>Y<sub>i+1</sub>−Y<sub>i−1</sub></th><th>prodotto</th></tr>${rows.map(r=>`<tr><td>${r[0]}</td><td>${fmt(r[1])}</td><td>${fmt(r[2])}</td><td>${fmt(r[3])}</td><td>${fmt(r[4])}</td></tr>`).join('')}</table>2S = ${fmt(s2)} → S = <b>${fmt(S_)} m²</b> (${fmt(S_/10000,4)} ha)`}}},
{id:'liv',m:'top',n:'Livellazione dal mezzo',make(){const Q=R(5,80,3),st=[...Array(3)].map(()=>[R(.6,3.6,3),R(.6,3.6,3)]);let q=Q;const tr=st.map((s,k)=>{q+=s[0]-s[1];return`Stazione ${k+1}: Δ = ${fmt(s[0],3)} − ${fmt(s[1],3)} = ${fmt(s[0]-s[1],3)} → quota ${fmt(q,3)}`});
 return{q:`Q<sub>A</sub> = ${fmt(Q,3)} m. Tre stazioni dal mezzo (lettura indietro / avanti):<br>${st.map((s,k)=>`${k+1}) ${fmt(s[0],3)} / ${fmt(s[1],3)}`).join('<br>')}<br>Calcola la quota del punto finale.`,f:[['Quota finale','m',q,.0015]],s:tr.join('<br>')+`<br>Quota finale = <b>${fmt(q,3)} m</b>`}}},
{id:'tri',m:'top',n:'Triangolo: Carnot e area',make(){const b=R(40,160),c=R(40,160),al=R(30,170,4),a=Math.sqrt(b*b+c*c-2*b*c*Math.cos(G2R(al))),S_=.5*b*c*Math.sin(G2R(al));
 return{q:`Triangolo con b = ${fmt(b)} m, c = ${fmt(c)} m e angolo compreso α = ${fmt(al,4)} gon. Calcola il lato a e l'area.`,f:[['Lato a','m',a,.02],['Area','m²',S_,.5]],s:`a = √(b² + c² − 2bc·cos α) = <b>${fmt(a)} m</b><br>S = ½·b·c·sin α = <b>${fmt(S_)} m²</b>`}}},
{id:'conv',m:'top',n:'Da gon a gradi',make(){const g=R(1,399,4),d=g*.9;return{q:`Trasforma ${fmt(g,4)} gon in gradi sessagesimali decimali.`,f:[['Angolo','°',d,.0001]],s:`gradi = gon × 0,9 = <b>${fmt(d,4)}°</b> (${Math.floor(d)}° ${Math.floor(d%1*60)}′ ${fmt((d*3600)%60,1)}″)`}}},
{id:'cap',m:'est',n:'Valore di capitalizzazione',make(){const Rl=Math.round(R(6000,18000,0)/100)*100,sp=pick([20,22,25,28,30]),r=pick([3,3.5,4,4.5,5]),Rn=Rl*(1-sp/100),V=Rn/(r/100);
 return{q:`Un appartamento è affittato a ${fmt(Rl,0)} € l'anno. Le spese del proprietario sono il ${sp}% del lordo. Saggio di capitalizzazione ${fmt(r,1)}%. Quanto vale?`,f:[['Valore','€',V,Math.max(5,V*.002)]],s:`Rn = ${fmt(Rl,0)} × (1 − ${sp}%) = ${fmt(Rn)} €<br>V = Rn / r = ${fmt(Rn)} / ${fmt(r/100,3)} = <b>${fmt(V,0)} €</b>`}}},
{id:'att',m:'est',n:'Valore attuale',make(){const C=Math.round(R(5000,90000,0)/100)*100,r=pick([2,2.5,3,4,5]),n=pick([2,3,4,5,6,8,10]),V=C/(1+r/100)**n;
 return{q:`Riceverai ${fmt(C,0)} € tra ${n} anni. Al saggio del ${fmt(r,1)}%, quanto valgono oggi?`,f:[['Valore attuale','€',V,Math.max(2,V*.001)]],s:`C₀ = Cₙ / (1 + r)ⁿ = ${fmt(C,0)} / ${fmt(1+r/100,3)}^${n} = <b>${fmt(V)} €</b>`}}},
{id:'ann',m:'est',n:'Annualità limitate',make(){const a=Math.round(R(1000,12000,0)/50)*50,r=pick([3,4,5]),n=pick([5,8,10,12,15,20]),q=1+r/100,A=a*(q**n-1)/((r/100)*q**n);
 return{q:`Un reddito di ${fmt(a,0)} € a fine anno per ${n} anni, saggio ${r}%. Quanto vale oggi tutto insieme?`,f:[['Valore attuale','€',A,Math.max(3,A*.002)]],s:`A = a·[(1+r)ⁿ − 1] / [r·(1+r)ⁿ]<br>(1+r)ⁿ = ${fmt(q**n,5)}<br>A = <b>${fmt(A)} €</b>`}}},
{id:'cat',m:'cat',n:'Valore catastale',make(){const r=R(250,1400),pc=Math.random()<.5,V=r*1.05*(pc?110:120);return{q:`Abitazione con rendita catastale ${fmt(r)} €, ${pc?'acquistata come prima casa':'non prima casa'}. Valore catastale per l'imposta di registro?`,f:[['Valore','€',V,1]],s:`V = rendita × 1,05 × ${pc?110:120} = <b>${fmt(V)} €</b>`}}},
{id:'trave',m:'str',n:'Solaio: carico e momento',make(){const L=R(3.6,5.4,1),G1=pick([2.6,2.8,3.0,3.2,3.4]),G2=pick([1.6,1.8,2.0,2.2,2.4]),Q=2,i=.5,qd=(1.3*G1+1.5*G2+1.5*Q)*i,M=qd*L*L/8;
 return{q:`Solaio di casa (Q = 2,00 kN/m²), G1 = ${fmt(G1)} kN/m², G2 = ${fmt(G2)} kN/m². Travetti a interasse 0,50 m, appoggiati, luce ${fmt(L,1)} m. Calcola il carico di progetto per travetto (SLU) e il momento massimo.`,f:[['Carico q_d','kN/m',qd,.02],['Momento M_max','kNm',M,.05]],
 s:`Carico al m²: 1,3·${fmt(G1)} + 1,5·${fmt(G2)} + 1,5·2,00 = ${fmt(qd/i,3)} kN/m²<br>Per travetto: × 0,50 = <b>${fmt(qd,3)} kN/m</b><br>M = q·L²/8 = <b>${fmt(M,2)} kNm</b><br>Altezza di predimensionamento (regola pratica L/25, non obbligatoria nelle NTC 2018) ≈ ${fmt(L/25*100,1)} cm`}}},
{id:'dm75',m:'pp',n:'Verifica di una stanza',make(){const a=R(2.8,5.2,2),b=R(2.6,4.6,2),S_=a*b,fin=S_/8,doppia=S_>=14;
 return{q:`Camera ${fmt(a)} × ${fmt(b)} m. Quanta superficie finestrata apribile serve almeno? Può essere una camera doppia?`,f:[['Superficie camera','m²',S_,.02],['Finestra minima','m²',fin,.01]],s:`S = ${fmt(S_)} m² → finestra ≥ S/8 = <b>${fmt(fin)} m²</b><br>${doppia?'≥ 14 m²: può essere doppia.':S_>=9?'Tra 9 e 14 m²: solo singola.':'Sotto 9 m²: non è una camera da letto.'} (DM 5/7/1975)`}}},
{id:'lotto',m:'pp',n:'Dal lotto al volume',make(){const Sl=Math.round(R(600,1800,0)/10)*10,If=pick([.8,1,1.2,1.5,2]),V=Sl*If,P=V/10;
 return{q:`Lotto di ${fmt(Sl,0)} m², indice di fabbricabilità fondiaria ${fmt(If,1)} m³/m². Volume massimo e parcheggio privato minimo?`,f:[['Volume massimo','m³',V,.5],['Parcheggio minimo','m²',P,.1]],s:`V = ${fmt(Sl,0)} × ${fmt(If,1)} = <b>${fmt(V,0)} m³</b><br>Parcheggi (L. 122/89) = V/10 = <b>${fmt(P,1)} m²</b>`}}}
];
const num=s=>{s=String(s).trim().replace(/\s/g,'');if(!s)return NaN;if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');else if(/^\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');return parseFloat(s)};
function exercises(){open('Esercizi');put(`<div class="gs-lab">Esercizi di calcolo</div><h2 class="gs-t">Calcoli da seconda prova</h2><p class="sub" style="margin:0 0 6px">Numeri sempre nuovi. Calcolatrice in mano (in GRAD per i gon), come all'esame.</p><div class="gs-list">${EX.map((e,k)=>`<button class="gs-li" data-k="${k}"><span>${esc(e.n)}</span><em>${esc(MOD(e.m).n.split(' ')[0])}</em></button>`).join('')}</div>`,0);
 body.querySelectorAll('.gs-li').forEach(b=>b.onclick=()=>one(EX[+b.dataset.k]))}
function one(e){const x=e.make();
 put(`<div class="gs-lab">${esc(e.n)}</div><div class="gs-txt" style="margin-top:8px">${x.q}</div><div class="gs-f">${x.f.map((f,k)=>`<div><label for="gsI${k}">${f[0]} (${f[1]})</label><input id="gsI${k}" inputmode="decimal" autocomplete="off"></div>`).join('')}</div><button class="gs-go" id="gsChk">Controlla</button><button class="gs-go lite" id="gsSol">Fammi vedere la soluzione</button><div id="gsOut"></div>`,.5);
 const show=good=>{body.querySelector('#gsOut').innerHTML=`<div class="gs-sol">${good?'✅ <b>Giusto.</b><br>':''}${x.s}</div><button class="gs-go" id="gsAg">Un altro uguale</button><button class="gs-go lite" id="gsBk">Altri esercizi</button>`;
  body.querySelector('#gsAg').onclick=()=>one(e);body.querySelector('#gsBk').onclick=()=>{close(true);exercises()};body.querySelector('#gsOut').scrollIntoView({behavior:'smooth',block:'start'})};
 body.querySelector('#gsChk').onclick=()=>{let all=true;x.f.forEach((f,k)=>{const inp=body.querySelector('#gsI'+k),v=num(inp.value),ok=Math.abs(v-f[2])<=f[3];inp.classList.toggle('ok',ok);inp.classList.toggle('no',!ok);if(!ok)all=false});
  S.ex=S.ex||{};S.ex[e.id]=(S.ex[e.id]||0)+(all?1:0);save();if(all)show(true);else body.querySelector('#gsOut').innerHTML='<div class="gs-exp">Qualcosa non torna (in rosso). Ricontrolla, oppure guarda la soluzione.</div>'};
 body.querySelector('#gsSol').onclick=()=>show(false)}

/* ---------- orale ---------- */
function oral(){open('Orale');const pool=dueO().length?dueO():shuffle(D.O.map((_,i)=>i).filter(i=>!(S.o[i]&&S.o[i].st==='ok')));const list=(pool.length?pool:shuffle(D.O.map((_,i)=>i))).slice(0,5);let k=0;
 const go=()=>{if(k>=list.length){put(`<div class="gs-done"><i>✓</i><h2 class="gs-t" style="margin-top:14px">Orale finito</h2><p class="sub">Le domande dove mancava molto tornano tra qualche giorno.</p></div><button class="gs-go">Chiudi</button>`,1);body.querySelector('.gs-go').onclick=()=>close();return}
  const i=list[k],o=D.O[i];let s=120,iv;
  put(`<div class="gs-lab">Simulazione orale · ${k+1} di ${list.length} · ${esc(MOD(o[0]).n)}</div><h2 class="gs-t">«${esc(o[1])}»</h2><p class="sub">Rispondi ad alta voce, come davanti alla commissione. Hai circa 2 minuti.</p><div class="gs-big" id="gsCl">2:00</div><button class="gs-go" id="gsShow">Ho finito: fammi vedere i punti</button>`,(k+.5)/list.length);
  iv=setInterval(()=>{s--;const c=body.querySelector('#gsCl');if(!c){clearInterval(iv);return}c.textContent=s>=0?Math.floor(s/60)+':'+String(s%60).padStart(2,'0'):'tempo!';if(s<0)clearInterval(iv)},1000);
  body.querySelector('#gsShow').onclick=()=>{clearInterval(iv);body.querySelector('#gsShow').remove();body.querySelector('#gsCl').remove();
   body.insertAdjacentHTML('beforeend',`<div class="gs-txt"><b>I punti da toccare</b><ul>${o[2].map(p=>`<li>${esc(p)}</li>`).join('')}</ul></div><div class="gs-pair"><button class="y">Li ho detti quasi tutti</button><button class="n">Mancava molto</button></div>`);
   body.querySelector('.y').onclick=()=>{mark(S.o,i,true);k++;go()};body.querySelector('.n').onclick=()=>{mark(S.o,i,false);k++;go()}}};
 go()}

/* ---------- piano settimanale col manuale ---------- */
const PL=()=>D.PIANO;
const weekNo=()=>{const P=PL();if(!P)return 0;const d=Math.floor((new Date(today()+'T12:00:00')-new Date(P.start+'T12:00:00'))/864e5);return Math.min(P.W.length,Math.max(1,Math.floor(d/7)+1))};
const wDates=i=>{const a=addDays(PL().start,i*7),b=addDays(a,6),f=x=>new Date(x+'T12:00:00').toLocaleDateString('it-IT',{day:'numeric',month:'short'});return f(a)+' – '+f(b)};
const tKey=(i,j)=>'w'+i+'_'+j;
const wDone=i=>{const w=PL().W[i];return w.x.filter((_,j)=>(S.pl||{})[tKey(i,j)]).length};
const KIND={man:'📖 Manuale',app:'📱 App',tr:'📝 Traccia vera',adm:'✅ Da fare'};
function piano(){open('Piano');const P=PL(),cur=weekNo()-1;S.pl=S.pl||{};
 let h=`<div class="gs-lab">Fino agli scritti di novembre 2027</div><h2 class="gs-t">Il mio piano</h2>
 <div class="gs-txt"><b>Si fa a mano, su carta</b><p>Gli scritti si fanno in un istituto, senza computer: l'unico strumento elettronico ammesso è la calcolatrice non programmabile. Quindi <b>niente AutoCAD: disegni a mano</b>, con squadre e scalimetro. Per questo nel piano ci sono le simulazioni di 8 ore tutte a mano. (I fogli di solito li timbra la commissione: chiedi al Collegio che formato usano.)</p></div>
 <details class="gs-card"><summary style="font-weight:900;cursor:pointer">📖 Il tuo manuale: cosa usare e cosa saltare</summary><p class="sub" style="margin:8px 0 4px">${esc(D.MAN.ed)}</p><b>Va bene così</b><ul>${D.MAN.ok.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><b>Superato: studialo dall'app e dalle leggi di oggi</b><ul>${D.MAN.old.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><b>Salta del tutto</b><ul>${D.MAN.skip.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>
 <details class="gs-card"><summary style="font-weight:900;cursor:pointer">🎒 Il kit degli scritti</summary><ul>${D.KIT.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`;
 let f=-1;P.W.forEach((w,i)=>{if(w.f!==f){f=w.f;h+=`<h3 style="margin:18px 4px 4px;font-size:15px;color:var(--mut)">${esc(P.fasi[f])}</h3>`}
  const dn=wDone(i),all=w.x.length;h+=`<button class="gs-li" data-i="${i}" style="${i===cur?'outline:3px solid #2bb39d':''}"><span>Sett. ${i+1} · <small style="color:var(--mut)">${wDates(i)}</small><br>${esc(w.n)}</span><em class="${dn===all?'ok':''}">${dn===all?'✓':dn+'/'+all}</em></button>`});
 put(h,(cur+1)/P.W.length);
 body.querySelectorAll('.gs-li').forEach(b=>b.onclick=()=>settimana(+b.dataset.i));
 const c=body.querySelector(`.gs-li[data-i="${cur}"]`);if(c)setTimeout(()=>c.scrollIntoView({block:'center'}),50)}
function settimana(i){if(!ov)open('Piano');const P=PL(),w=P.W[i];S.pl=S.pl||{};
 put(`<div class="gs-lab">Settimana ${i+1} di ${P.W.length} · ${wDates(i)} · circa ${w.h} ore</div><h2 class="gs-t">${esc(w.n)}</h2>
 <div class="gs-list">${w.x.map((t,j)=>{const ok=S.pl[tKey(i,j)];return `<button class="gs-li" data-j="${j}" style="align-items:flex-start;${ok?'opacity:.6':''}"><span><small style="color:#1f8a7a;font-weight:900">${KIND[t.k]}</small><br>${esc(t.t)}${t.r?`<br><small style="color:var(--mut)">pag. ${t.r} · ${t.p}</small>`:''}</span><em class="${ok?'ok':''}" style="font-size:22px">${ok?'☑':'☐'}</em></button>`}).join('')}</div>
 <div class="gs-pair"><button id="gsPrev">‹ Settimana prima</button><button id="gsNext">Settimana dopo ›</button></div><button class="gs-go lite" id="gsAllW">Tutto il piano</button>`,(i+1)/P.W.length);
 body.querySelectorAll('.gs-li').forEach(b=>b.onclick=()=>{const j=+b.dataset.j,t=w.x[j],k=tKey(i,j);
  if(t.k==='tr'&&!S.pl[k]){const T=(D.T||[]).find(x=>x.id===t.id);if(T){S.pl[k]=1;save();return traccia(T)}}
  if(S.pl[k])delete S.pl[k];else S.pl[k]=1;save();settimana(i)});
 body.querySelector('#gsPrev').onclick=()=>i>0&&settimana(i-1);body.querySelector('#gsNext').onclick=()=>i<P.W.length-1&&settimana(i+1);body.querySelector('#gsAllW').onclick=piano}

/* ---------- tracce vere ---------- */
const SIM_H=8;
const simLeft=()=>S.sim?S.sim.start+SIM_H*3600e3-Date.now():0;
const hm=ms=>{const m=Math.max(0,Math.round(ms/60000));return Math.floor(m/60)+' h '+String(m%60).padStart(2,'0')+' min'};
function tracce(){open('Tracce');const T=D.T||[];S.tr=S.tr||{};
 put(`<div class="gs-lab">Tracce ufficiali del Ministero</div><h2 class="gs-t">Tracce vere</h2>
 <div class="gs-txt"><b>Cosa si capisce leggendole</b><ul>${(D.INS||[]).map(x=>`<li>${x}</li>`).join('')}</ul></div>
 <p class="sub" style="margin:16px 0 0;font-weight:700">Svolgile su carta, a tempo, con il manuale accanto. Poi controlla i risultati.</p>
 <div class="gs-list">${T.map((t,k)=>`<button class="gs-li" data-k="${k}"><span>${t.y} · ${t.p}ª prova<br><small style="font-weight:700;color:var(--mut)">${esc(t.n)}</small></span><em class="${S.tr[t.id]?'ok':''}">${S.tr[t.id]?'✓ svolta':'da fare'}</em></button>`).join('')}</div>
 <p class="gs-src">Fonti: Consiglio Nazionale Geometri (2025), Collegi di Ravenna e Pordenone (2013-2014), raccolta di F. Martini (2015-2017). Le tracce 2026 non sono ancora pubblicate liberamente.</p>`,0);
 body.querySelectorAll('.gs-li').forEach(b=>b.onclick=()=>traccia(T[+b.dataset.k]))}
function traccia(t){const on=S.sim&&S.sim.id===t.id&&simLeft()>0;
 put(`<div class="gs-lab">Esame ${t.y} · ${t.p===1?'prima prova: progetto':'seconda prova: estimo / topografia'}</div><h2 class="gs-t">${esc(t.n)}</h2>
 <div class="gs-txt">${t.t}<p style="margin-top:12px"><b>Cosa chiedono</b></p><ol>${t.e.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><p style="font-size:14px;color:var(--mut)">Tempo: 8 ore. Manuali tecnici, raccolte di leggi non commentate, calcolatrice non programmabile.</p></div>
 ${on?`<div class="gs-alert">⏱️ Simulazione in corso: restano <b>${hm(simLeft())}</b>.</div><button class="gs-go sec" id="gsSimStop">Ho finito</button>`:`<button class="gs-go" id="gsSim">Inizia la simulazione (8 ore)</button>`}
 <button class="gs-go lite" id="gsHint">Come impostarla</button><div id="gsHintBox"></div>
 <button class="gs-go lite" id="gsChkT">Risultati di controllo</button><div id="gsChkBox"></div>
 <button class="gs-go lite" id="gsDone">${(S.tr||{})[t.id]?'✓ Svolta':'Segna come svolta'}</button>
 <p class="gs-src"><a href="${t.f}" target="_blank" rel="noopener">Traccia originale (PDF)</a></p>`,0);
 const $=s=>body.querySelector(s);
 if($('#gsSim'))$('#gsSim').onclick=()=>{S.sim={id:t.id,start:Date.now()};save();traccia(t)};
 if($('#gsSimStop'))$('#gsSimStop').onclick=()=>{const used=Date.now()-S.sim.start;S.sim=null;S.tr=S.tr||{};S.tr[t.id]=today();const d=today();S.log[d]=(S.log[d]||0)+Math.min(used/60000,480);save();traccia(t)};
 $('#gsHint').onclick=()=>{$('#gsHintBox').innerHTML=`<div class="gs-exp"><ul style="margin:0;padding-left:20px">${t.h.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`};
 $('#gsChkT').onclick=()=>{$('#gsChkBox').innerHTML=`<div class="gs-sol">${t.c.map(x=>esc(x)).join('<br>')}<br><small style="opacity:.8">Calcolati con i dati della traccia: servono per controllare i tuoi conti, non sono la soluzione completa.</small></div>`};
 $('#gsDone').onclick=()=>{S.tr=S.tr||{};if(S.tr[t.id])delete S.tr[t.id];else S.tr[t.id]=today();save();traccia(t)}}

/* ---------- come funziona l'esame ---------- */
function info(){open('Esame');put(`<div class="gs-lab">Dall'ordinanza ufficiale</div><h2 class="gs-t">Com'è fatto l'esame</h2>
<div class="gs-txt"><p><b>Due prove scritte (o scritto-grafiche) e un orale</b>, in un'unica sessione all'anno indetta dal Ministero dell'Istruzione e del Merito.</p>
<ul><li><b>1ª prova</b>: progetto di un edificio con relazione e alcuni temi (strutture, impianti, cantiere, contabilità).</li><li><b>2ª prova</b>: un problema di estimo, oppure rilievo e rappresentazione di un terreno.</li><li><b>Orale</b>: parte dal tuo praticantato e dagli scritti, poi costruzioni, topografia e cartografia, estimo e catasto, diritto, ordinamento della professione.</li></ul>
<p>Si possono usare solo <b>manuali tecnici</b> e una <b>calcolatrice non programmabile</b>. Se manchi a uno scritto sei escluso.</p>
<p><b>Domanda</b>: entro <b>30 giorni</b> dalla pubblicazione dell'ordinanza in Gazzetta (nel 2025 a giugno, nel 2026 a maggio), al <b>Collegio dei geometri</b> della tua provincia, via PEC o raccomandata A/R. Servono: modulo (allegato A) con bollo da 16 €, tassa di 49,58 € con F23 (codice 729T), contributo di 1,55 € all'istituto, curriculum, documento d'identità, elenco dei documenti.</p>
<p><b>Date</b>: 2025 → scritti 20 e 21 novembre; 2026 → 18 e 19 novembre. In Sardegna gli istituti sede d'esame nel 2025 erano a Cagliari (IIS Scano-Bacaredda), Iglesias, Carbonia, Guspini, Sassari e Nuoro.</p>
<p><b>Requisito</b>: diploma da geometra/CAT + 18 mesi completati entro il giorno prima degli scritti: tirocinio presso un professionista, oppure lavoro dipendente con mansioni tecniche da geometra (anche in un'impresa), oppure un misto; fino a 6 mesi possono essere corsi riconosciuti dal Collegio. Una pausa di oltre 3 mesi senza giustificato motivo fa perdere il periodo già fatto. Il certificato di compiuto tirocinio <b>perde efficacia dopo 5 anni</b> se non passi l'esame, e il Collegio ti cancella dal registro dei praticanti.</p></div>
<p class="gs-src">Fonti: <a href="https://padova.istruzioneveneto.gov.it/wp-content/uploads/2025/06/OM-n.-110-4.6.2025-ESAMI-ABILITAZIONE-GEOMETRI.pdf" target="_blank" rel="noopener">OM MIM n. 110 del 4/6/2025</a> (artt. 2, 4-9, Tabella A e B); OM n. 77 del 9/5/2026, G.U. 4ª serie speciale n. 37 del 15/5/2026; <a href="https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.della.repubblica:2012-08-07;137~art6" target="_blank" rel="noopener">DPR 137/2012 art. 6</a>; Direttive del Consiglio Nazionale Geometri sul praticantato (17/9/2014, mod. 12/5/2015).</p>`,1)}

/* ---------- home ---------- */
function render(){
 const nx=nextScheda(),dq=dueQ().length,do_=dueO().length,min=minutes(),hDone=min/60,wl=weeksLeft(),need=Math.max(0,(TOTH-hDone)/wl);
 const days=daysTo(examDate()),todayMin=S.log[today()]||0;
 const C=S.cert;
 const steps=[
  {k:'cert',t:'Chiudi il tirocinio: consegna al Collegio il curriculum di fine pratica',s:'Lo firmi tu e lo firma il professionista presso cui l\'hai fatto: elenca le funzioni svolte (Direttive CNG, art. 11 c. 5). Poi il Consiglio del Collegio rilascia il certificato di compiuto tirocinio, che vale 5 anni dalla data di fine tirocinio (DPR 137/2012, art. 6 c. 12). Senza certificato la domanda d\'esame non passa.',warn:C!=='ok'},
  C==='scad'?{k:'reis',t:'Rifai i 18 mesi (in tutto) in uno di questi modi, anche mescolati',s:'Presso un geometra, ingegnere o architetto iscritto da almeno 5 anni; oppure come dipendente con mansioni tecniche da geometra, anche in un\'impresa (attività tecnica subordinata, senza registro: serve la dichiarazione del datore di lavoro); fino a 6 mesi con corsi riconosciuti dal Collegio (100 ore = 1 mese) e fino a 6 mesi in convenzione presso un ufficio tecnico pubblico. Tra un periodo e l\'altro non più di 3 mesi di pausa. (Direttive CNG sul praticantato, artt. 13, 17, 19, 20, 21)'}:null,
  {k:'om',t:`Maggio–giugno ${S.year}: esce l'ordinanza, hai 30 giorni per la domanda`,s:'Domanda al Collegio via PEC: bollo 16 €, F23 da 49,58 € (codice 729T), 1,55 € all\'istituto.'},
  {k:'scr',t:`Novembre ${S.year}: le due prove scritte`,s:'Porta il manuale del geometra e una calcolatrice non programmabile.'},
  {k:'ora',t:'Dopo gli scritti: l\'orale',s:'Si parte dal tuo praticantato: preparati a raccontarlo.'}
 ].filter(Boolean);
 root.innerHTML=`<div class="gs-h"><h1>Geometra</h1><span class="gs-chip">📐 ${days>0?days+' giorni agli scritti':'sessione passata'}</span></div>
 <p class="sub">Esame di Stato · sessione ${S.year} (data stimata: metà novembre)</p>
 ${C!=='ok'?`<div class="gs-alert">⚠️ <b>Prima di tutto: chiudi il tirocinio.</b> Senza il <b>curriculum di fine pratica</b>, firmato da te e dal professionista, il Collegio non rilascia il certificato, e senza certificato non puoi fare la domanda d'esame. Il certificato vale <b>5 anni dalla data di fine tirocinio</b>: se è passato di più, i 18 mesi vanno rifatti.<div class="gs-seg" role="group" aria-label="Stato del tirocinio"><button data-c="nonso" aria-pressed="${C==='nonso'}">Manca il curriculum</button><button data-c="ok" aria-pressed="${C==='ok'}">Certificato in mano</button><button data-c="scad" aria-pressed="${C==='scad'}">Da rifare</button></div></div>`:''}
 ${D.PIANO?(()=>{const i=weekNo()-1,w=D.PIANO.W[i];return `<button class="gs-card" id="gsWk" style="display:block;width:100%;text-align:left;margin-top:14px;border:2px solid #bfe6dc"><div class="gs-k">📅 Il mio piano · settimana ${i+1} di ${D.PIANO.W.length}</div><b style="font-size:19px;display:block;margin-top:4px">${esc(w.n)}</b><small class="sub">${wDates(i)} · ${wDone(i)}/${w.x.length} fatti · circa ${w.h} ore</small><div class="gs-bar"><i style="width:${Math.round(wDone(i)/w.x.length*100)}%"></i></div></button>`})():''}
 <div class="gs-hero"><div class="gs-k">Studio di oggi${todayMin?` · ${Math.round(todayMin)} min fatti`:''}</div>
  ${nx?`<h2>${esc(D.S[nx.m][nx.j].t)}</h2><p class="sub" style="margin:0">${esc(MOD(nx.m).n)} · scheda ${nx.j+1} di ${D.S[nx.m].length} · poi qualche domanda</p><button class="gs-go" id="gsToday">Inizia</button>`:`<h2>Hai letto tutte le schede</h2><p class="sub" style="margin:0">Ora esercizi, ripasso e orale, ogni sera.</p><button class="gs-go" id="gsEx2">Esercizi di calcolo</button>`}
  ${dq?`<button class="gs-go sec" id="gsRev">Ripasso: ${dq} domand${dq>1?'e':'a'} da rivedere</button>`:''}
 </div>
 <div class="gs-grid">
  <button class="gs-tile" style="background:linear-gradient(150deg,#4a6fa5,#24406e)" id="gsEx"><em>🧮</em><b>Esercizi di calcolo</b><small>Topografia, estimo, solaio, lotto</small></button>
  <button class="gs-tile" style="background:linear-gradient(150deg,#d2452f,#9e2a1a)" id="gsOr"><em>🎙️</em><b>Simulazione orale</b><small>${do_?do_+' da ripetere':'5 domande, 2 minuti l\'una'}</small></button>
  <button class="gs-tile" style="background:linear-gradient(150deg,#2f9e7a,#0f6b52)" id="gsAll"><em>🔁</em><b>Tutte le domande</b><small>${D.Q.filter((_,i)=>learned(i)).length} imparate su ${D.Q.length}</small></button>
  <button class="gs-tile" style="grid-column:1/-1;min-height:0;background:linear-gradient(150deg,#c9701a,#8a4508)" id="gsTr"><em>📝</em><b>Tracce vere dell'esame</b><small>${(D.T||[]).length} tracce ufficiali 2013-2025, cronometro da 8 ore, risultati di controllo${S.sim&&simLeft()>0?' · ⏱️ simulazione in corso: '+hm(simLeft()):''}</small></button>
  <button class="gs-tile" style="background:linear-gradient(150deg,#7a62b8,#4b3a86)" id="gsInfo"><em>📜</em><b>Com'è l'esame</b><small>Prove, domanda, costi, fonti</small></button>
 </div>
 <div class="gs-card"><b>Le ore</b>
  <div class="gs-num"><div><b>${fmt(hDone,1)}</b><small>ore fatte qui</small></div><div><b>${TOTH}</b><small>ore stimate in tutto</small></div><div><b>${fmt(need,1)}</b><small>ore a settimana</small></div></div>
  <div class="gs-bar"><i style="width:${Math.min(100,hDone/TOTH*100)}%"></i></div>
  <p class="sub" style="font-size:14px">${TOTH} ore è una mia stima per chi riparte quasi da zero, non un dato ufficiale. Il tempo si conta da solo mentre studi qui; quello sul libro aggiungilo tu.</p>
  <div class="gs-seg"><button data-add="30">+30 min sul libro</button><button data-add="60">+1 ora</button><button data-add="120">+2 ore (disegno)</button></div>
  <div class="gs-seg" role="group" aria-label="Anno dell'esame" style="margin-top:12px"><span class="sub" style="align-self:center;font-weight:800;font-size:14px">Esame nel</span><button data-y="2027" aria-pressed="${S.year==2027}">2027</button><button data-y="2028" aria-pressed="${S.year==2028}">2028</button></div>
 </div>
 <div class="gs-card"><b>Il percorso fino all'abilitazione</b><ul class="gs-steps">${steps.map((s,k)=>`<li class="${S.todo[s.k]?'ok':s.warn?'warn':''}"><i>${S.todo[s.k]?'✓':k+1}</i><div>${esc(s.t)}<small>${esc(s.s)}</small></div></li>`).join('')}</ul></div>
 <h2>Il programma, in ordine</h2>
 ${D.M.map(m=>`<button class="gs-mod" style="--c:${m.c}" data-m="${m.id}"><b>${esc(m.n)}</b><small>${esc(m.why)} · circa ${m.h} ore</small><div class="gs-bar" style="--c:${m.c}"><i style="width:${modProg(m.id)}%"></i></div></button>`).join('')}
 <p class="gs-src">Programma: Tabella B dell'ordinanza del Ministero dell'Istruzione e del Merito. L'ordine parte da quello che conosci già dal lavoro.</p>`;
 const $=s=>root.querySelector(s);
 root.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{S.cert=b.dataset.c;if(S.cert==='scad')S.year=2028;if(S.cert==='ok')S.todo.cert=1;save();render()});
 root.querySelectorAll('[data-y]').forEach(b=>b.onclick=()=>{S.year=+b.dataset.y;save();render()});
 root.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{const d=today();S.log[d]=(S.log[d]||0)+ +b.dataset.add;save();render()});
 root.querySelectorAll('.gs-mod').forEach(b=>b.onclick=()=>module(b.dataset.m));
 if($('#gsToday'))$('#gsToday').onclick=()=>study(nx.m,nx.j);
 if($('#gsEx2'))$('#gsEx2').onclick=exercises;
 if($('#gsRev'))$('#gsRev').onclick=()=>review(dueQ(),'Ripasso');
 $('#gsEx').onclick=exercises;$('#gsOr').onclick=oral;$('#gsInfo').onclick=info;$('#gsTr').onclick=tracce;if($('#gsWk'))$('#gsWk').onclick=()=>settimana(weekNo()-1);
 $('#gsAll').onclick=()=>review(D.Q.map((_,i)=>i).filter(i=>!learned(i)),'Domande');
}
window.GEO={render,_S:()=>S,_EX:EX};
render();
})();
