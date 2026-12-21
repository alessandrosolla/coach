/* Sezione "Impresa": corso serale, giochi, preventivi e listino. Dati in imp-data.js */
{
const D=window.IMPD;
const CX=window.IMPC;if(CX&&D.L.length===36){CX.L.forEach(l=>D.L.push(l));D.M=CX.M}
D.M.forEach(m=>{if(!m.ls)m.ls=D.L.map((l,j)=>[l,j]).filter(([l])=>l.m===m.id).map(([,j])=>j)});
const ORD=D.M.flatMap(m=>m.ls),posOf=i=>ORD.indexOf(i)+1,modOf=i=>D.M.find(m=>m.ls.includes(i));
const root=document.getElementById('impRoot');
if(D&&root){
/* ---------- stile ---------- */
const css=`
:root{--ocra:#e39b2d;--ocra2:#fff1da;--cem:#8d8a83}
.ip-h{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
.ip-chip{display:inline-flex;gap:6px;align-items:center;background:var(--card);box-shadow:var(--sh);border-radius:999px;padding:6px 12px;font-weight:800;font-size:14px;white-space:nowrap}
.ip-hero{margin-top:16px;border-radius:30px;overflow:hidden;background:var(--card);box-shadow:var(--sh)}
.ip-hero .sc{background:linear-gradient(160deg,var(--ocra2),#fffaf2 70%)}
.ip-hero svg{display:block;width:100%;height:170px}
.ip-hero .tx{padding:4px 20px 20px}
.ip-k{font-weight:800;color:var(--ocra);font-size:14px}
.ip-steps{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:6px}
.ip-steps li{display:flex;justify-content:space-between;gap:10px;background:var(--bg);border-radius:14px;padding:8px 12px;font-weight:700;font-size:15px}
.ip-steps li span{color:var(--mut);white-space:nowrap}
.ip-go{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:58px;border-radius:999px;background:var(--ocra);color:#fff;font-weight:900;font-size:18px;margin-top:14px;box-shadow:0 10px 24px rgba(227,155,45,.35)}
.ip-go:active{transform:scale(.97)}
.ip-go.sec{background:var(--ink);box-shadow:none}
.ip-tools{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.ip-tool{background:var(--card);box-shadow:var(--sh);border-radius:22px;padding:14px;text-align:left;min-height:96px}
.ip-tool b{display:block;font-weight:900;font-size:16px;line-height:1.2}.ip-tool small{color:var(--mut);font-weight:600;font-size:13px}
.ip-tool i{display:block;width:34px;height:34px;border-radius:12px;background:var(--ocra2);margin-bottom:8px;position:relative}
.ip-tool i::after{content:"";position:absolute;inset:9px;border-radius:4px;background:var(--ocra)}
.ip-mod{display:block;width:100%;text-align:left;background:var(--card);box-shadow:var(--sh);border-radius:22px;padding:14px;margin-top:10px}
.ip-mod b{font-weight:900}.ip-mod small{display:block;color:var(--mut);font-weight:600}
.ip-bar{height:8px;border-radius:4px;background:var(--line);margin-top:8px;overflow:hidden}.ip-bar i{display:block;height:100%;background:var(--ocra);border-radius:4px}
.ip-ll{display:flex;justify-content:space-between;gap:10px;align-items:center;width:100%;text-align:left;padding:12px 4px;border-bottom:1px solid var(--line);font-weight:700}
.ip-ll:last-child{border:0}.ip-ll em{font-style:normal;color:var(--mut);font-weight:800;white-space:nowrap}.ip-ll em.ok{color:var(--sage)}
/* player */
.ip-ov{position:fixed;inset:0;z-index:35;background:var(--bg);display:flex;flex-direction:column}
.ip-top{display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 8px;max-width:640px;width:100%;margin:0 auto}
.ip-x{width:42px;height:42px;border-radius:50%;background:var(--card);box-shadow:var(--sh);font-size:18px;flex:none}
.ip-pb{flex:1;height:8px;border-radius:4px;background:var(--line);overflow:hidden}.ip-pb i{display:block;height:100%;background:var(--ocra);transition:width .4s}
.ip-tm{font-weight:800;color:var(--mut);font-size:13px;white-space:nowrap;font-variant-numeric:tabular-nums}
.ip-body{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch}
.ip-in{max-width:640px;margin:0 auto;padding:6px 18px calc(30px + env(safe-area-inset-bottom));animation:fade .3s ease}
.ip-lab{font-weight:900;font-size:13px;color:var(--ocra);letter-spacing:.3px}
.ip-t{font-size:28px;line-height:1.1;margin:4px 0 12px;text-wrap:balance}
.ip-card{background:var(--card);border-radius:24px;box-shadow:var(--sh);padding:18px;font-size:17px;line-height:1.55}
.ip-card ul,.ip-card ol{padding-left:22px;margin:8px 0}.ip-card li{margin:4px 0}.ip-card p{margin:10px 0 0}
.ip-opts{display:grid;gap:10px;margin-top:14px}
.ip-opt{width:100%;text-align:left;background:var(--card);box-shadow:var(--sh);border-radius:18px;padding:14px 16px;font-weight:700;font-size:16px;min-height:52px;border:2px solid transparent}
.ip-opt.ok{border-color:var(--sage);background:#e9f5ee}.ip-opt.no{border-color:var(--red);background:#ffeee9}
.ip-exp{margin-top:12px;background:#fff8ec;border-radius:18px;padding:12px 14px;font-size:15px}
.ip-flash{min-height:220px;display:flex;flex-direction:column;justify-content:center;text-align:center;cursor:pointer}
.ip-flash .big{font-size:40px;font-weight:900;color:var(--ocra);margin-top:10px;font-variant-numeric:tabular-nums}
.ip-pair{display:flex;gap:10px;margin-top:14px}.ip-pair button{flex:1;min-height:54px;border-radius:999px;font-weight:900;background:var(--card);box-shadow:var(--sh)}
.ip-pair .y{background:var(--sage);color:#fff}.ip-pair .n{background:var(--red);color:#fff}
.ip-guess{text-align:center}.ip-guess output{display:block;font-size:46px;font-weight:900;font-variant-numeric:tabular-nums;margin-top:12px}
.ip-guess input[type=range]{width:100%;margin-top:10px;accent-color:var(--ocra);height:36px}
.ip-meter{height:14px;border-radius:7px;background:var(--line);margin-top:12px;overflow:hidden}.ip-meter i{display:block;height:100%;background:var(--sage)}
.ip-see{background:#2d2b3a;color:#fff;border-radius:24px;padding:18px;font-size:17px}
.ip-see b{color:#ffd28a}
.ip-how{margin:10px 0 0;padding-left:22px}
.ip-done{text-align:center;padding:30px 0 10px}.ip-done i{display:inline-grid;place-items:center;width:100px;height:100px;border-radius:50%;background:var(--ocra);color:#fff;font-size:48px;font-style:normal}
/* preventivo */
.ip-f{display:grid;gap:10px}.ip-f label{font-weight:800;font-size:14px;color:var(--mut)}
.ip-f input,.ip-f select,.ip-f textarea{width:100%;font:inherit;font-size:16px;padding:12px 14px;border-radius:14px;border:1px solid var(--line);background:var(--card);color:var(--ink)}
.ip-v{background:var(--card);border-radius:18px;box-shadow:var(--sh);padding:12px;margin-top:10px}
.ip-v p{margin:0 0 8px;font-size:14px;line-height:1.4}
.ip-v .r{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1.2fr) auto;gap:8px;align-items:center}
.ip-v input{width:100%;font:inherit;font-size:16px;padding:8px 10px;border-radius:10px;border:1px solid var(--line);background:var(--bg);color:var(--ink);text-align:right}
.ip-v .u{font-size:12px;color:var(--mut);font-weight:700}.ip-v .imp{font-weight:900;text-align:right;white-space:nowrap}
.ip-v .del{width:36px;height:36px;border-radius:50%;background:var(--bg);color:var(--mut)}
.ip-tot{position:sticky;bottom:0;background:var(--ink);color:#fff;border-radius:22px;padding:14px 16px;margin-top:14px;display:grid;gap:4px}
.ip-tot div{display:flex;justify-content:space-between;gap:10px}.ip-tot b{font-size:22px;white-space:nowrap}
.ip-out{white-space:pre-wrap;font-size:14px;background:var(--card);border-radius:18px;padding:14px;box-shadow:var(--sh);margin-top:12px;max-height:340px;overflow:auto}
/* listino */
.ip-seg{display:inline-flex;background:var(--card);box-shadow:var(--sh);border-radius:999px;padding:4px;margin-top:6px}
.ip-seg button{padding:8px 16px;border-radius:999px;font-weight:800;font-size:14px;color:var(--mut);min-height:40px}.ip-seg button.on{background:var(--ink);color:#fff}
.ip-search{width:100%;font:inherit;font-size:16px;padding:12px 16px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);margin-top:12px}
.ip-row{background:var(--card);border-radius:18px;box-shadow:var(--sh);padding:12px 14px;margin-top:8px;display:flex;justify-content:space-between;gap:12px;align-items:flex-start}
.ip-row small{display:block;color:var(--mut);font-size:12px;font-weight:700;margin-top:2px}
.ip-row .pr{font-weight:900;white-space:nowrap;text-align:right}.ip-row .pr small{font-weight:700}
.ip-cat{font-weight:900;margin:18px 4px 2px;color:var(--mut);font-size:14px}
.ip-seg.w{flex-wrap:wrap;border-radius:22px}
.ip-up{display:inline-block;font-size:12px;font-weight:800;border-radius:999px;padding:2px 8px;margin-top:5px;background:#ffeee9;color:#d2452f}.ip-up.dn{background:#e3f2e9;color:#4f8f70}
.ip-pf{margin-top:6px;font-size:13px;color:var(--mut);font-weight:600;line-height:1.5}.ip-pf b{color:var(--ink)}
.ip-home{display:flex;align-items:center;gap:14px;width:100%;text-align:left;background:var(--ocra2);border-radius:24px;padding:14px;margin-top:14px}
.ip-home b{display:block;font-weight:900;font-size:17px}.ip-home small{color:#8a5a12;font-weight:700}
.ip-home i{flex:none;width:56px;height:56px;border-radius:18px;background:var(--ocra);display:grid;place-items:center;color:#fff;font-style:normal;font-weight:900;font-size:20px}
/* strumenti con icone */
.ip-tool .ic{display:grid;place-items:center;width:40px;height:40px;border-radius:14px;margin-bottom:8px;background:var(--tb,#fff1da)}
.ip-tool .ic svg{width:22px;height:22px;fill:none;stroke:var(--tc,#e39b2d);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.ip-dec{background:var(--card);box-shadow:var(--sh);border-radius:18px;padding:14px;margin-top:8px;width:100%;text-align:left;display:block}.ip-dec b{display:block;font-weight:900}.ip-dec small{color:var(--mut);font-weight:600;font-size:13px}
.ip-dsec{margin-top:12px}.ip-dsec h4{margin:0 0 4px;font-size:14px;font-weight:900;color:var(--mut)}.ip-dsec ul{margin:0;padding-left:20px}
.ip-calc{display:grid;gap:8px;margin-top:8px}.ip-calc label{display:grid;grid-template-columns:minmax(0,1fr) 120px;gap:10px;align-items:center;font-size:15px}
.ip-calc input{font:inherit;font-size:16px;padding:10px;border-radius:12px;border:2px solid #e6e0d6;background:#fff;text-align:right;min-height:44px;width:100%}
.ip-out{margin-top:10px;padding:12px;border-radius:14px;background:#fff1da;font-weight:700}
.ip-doors{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:14px}
.ip-door{background:var(--card);box-shadow:var(--sh);border-radius:22px;padding:14px 12px;text-align:left;min-height:118px}.ip-door b{display:block;font-weight:900;font-size:17px;line-height:1.2}.ip-door small{display:block;color:var(--mut);font-weight:600;font-size:12.5px;margin-top:3px;line-height:1.3}
.ip-door .ic{display:grid;place-items:center;width:40px;height:40px;border-radius:14px;margin-bottom:8px;background:var(--tb)}.ip-door .ic svg{width:22px;height:22px;fill:none;stroke:var(--tc);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.ip-door.wide{grid-column:1/-1;min-height:0}
.ip-tool.big{grid-column:1/-1;display:flex;gap:14px;align-items:center;background:linear-gradient(135deg,#2d2b3a,#4a3f5c);color:#fff;min-height:0}
.ip-tool.big small{color:#d9d2e6}.ip-tool.big .ic{margin:0;flex:none;width:52px;height:52px;background:#e39b2d}.ip-tool.big .ic svg{stroke:#fff}
.ip-rev{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:#ffeee9;border-radius:22px;padding:14px;margin-top:12px}
.ip-rev b{display:block;font-weight:900}.ip-rev small{color:#a2412f;font-weight:700}
.ip-rev i{flex:none;width:46px;height:46px;border-radius:50%;background:var(--red);color:#fff;display:grid;place-items:center;font-style:normal;font-weight:900;font-size:18px}
/* disegni a strati */
.ip-dg{background:#fbf8f4;border-radius:24px;box-shadow:var(--sh);padding:10px;margin-top:6px}
.ip-dg svg{display:block;width:100%;height:auto}
.ip-dg .ly{cursor:pointer}.ip-dg .ly.new{animation:ipdrop .5s cubic-bezier(.2,.9,.3,1.2)}
@keyframes ipdrop{from{transform:translateY(-40px);opacity:0}to{transform:none;opacity:1}}
.ip-dg .fs{font-size:12px;color:var(--mut);font-weight:700;text-align:center;margin-top:4px}
.ip-info{margin-top:10px;background:var(--card);border-radius:18px;box-shadow:var(--sh);padding:12px 14px;font-size:15px;min-height:64px}
.ip-info b{display:block;font-weight:900;margin-bottom:2px}
/* metti in ordine */
.ip-got{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:6px;counter-reset:o}
.ip-got li{counter-increment:o;display:flex;gap:10px;align-items:center;background:#e9f5ee;border-radius:14px;padding:10px 12px;font-weight:700;font-size:15px;animation:fade .3s}
.ip-got li::before{content:counter(o);flex:none;width:26px;height:26px;border-radius:50%;background:var(--sage);color:#fff;display:grid;place-items:center;font-size:13px;font-weight:900}
.ip-pool{display:grid;gap:8px;margin-top:14px}
.ip-pool button{text-align:left;background:var(--card);box-shadow:var(--sh);border-radius:16px;padding:12px 14px;font-weight:700;font-size:15px;border:2px solid transparent;min-height:48px}
.ip-pool button.no{border-color:var(--red);background:#ffeee9;animation:ipshake .35s}
@keyframes ipshake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
/* cosa compri */
.ip-why{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:8px}
.ip-why li{background:var(--card);border-radius:16px;padding:10px 12px;font-size:15px;box-shadow:var(--sh);border-left:5px solid var(--red)}
.ip-why li.ok{border-left-color:var(--sage)}.ip-why b{display:block}
/* prontuario */
.ip-pt{display:block;width:100%;text-align:left;background:var(--card);box-shadow:var(--sh);border-radius:20px;padding:12px 14px;margin-top:8px}
.ip-pt b{font-weight:900;display:block}.ip-pt small{color:var(--mut);font-weight:600;font-size:13px;display:block;margin-top:2px}
.ip-sec{font-weight:900;font-size:13px;letter-spacing:.4px;text-transform:uppercase;color:var(--ocra);margin:18px 0 6px}
.ip-mat{background:var(--card);border-radius:20px;box-shadow:var(--sh);padding:14px;margin-top:10px}
.ip-mat h3{font-size:17px;line-height:1.25}.ip-mat p{margin:6px 0 0;font-size:15px}
.ip-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.ip-tag{display:inline-flex;gap:6px;align-items:center;border-radius:999px;padding:4px 10px;font-size:13px;font-weight:800;background:var(--bg)}
.ip-tag.p{background:#fff1da;color:#8a5a12}.ip-tag.a{background:#e7eef8;color:#2f4d7a}.ip-tag.m{background:#eee;color:#555}
.ip-tag em{font-style:normal;font-weight:700;opacity:.75}
.ip-cons{margin-top:8px;background:#f3f7f4;border-radius:12px;padding:8px 10px;font-size:14px}
.ip-cons small{display:block;color:var(--mut);font-size:12px;margin-top:2px}
.ip-warn{background:#ffeee9;border-radius:18px;padding:12px 14px;margin-top:10px;font-size:15px}
.ip-legend{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
/* domande per papà */
.ip-ask{display:flex;gap:8px;margin-top:10px}.ip-ask input{flex:1;font:inherit;font-size:16px;padding:10px 14px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink)}
.ip-ask button{flex:none;border-radius:999px;background:var(--ink);color:#fff;font-weight:800;padding:0 16px;min-height:44px}
.ip-q{display:flex;gap:12px;align-items:flex-start;background:var(--card);box-shadow:var(--sh);border-radius:18px;padding:12px 14px;margin-top:8px}
.ip-q button.ck{flex:none;width:30px;height:30px;border-radius:50%;border:2px solid var(--line);background:var(--card);font-weight:900;color:#fff}
.ip-q.done button.ck{background:var(--sage);border-color:var(--sage)}.ip-q.done span{color:var(--mut);text-decoration:line-through}
.ip-q small{display:block;color:var(--mut);font-size:12px;font-weight:700}
.ip-q .del{margin-left:auto;flex:none;width:32px;height:32px;border-radius:50%;background:var(--bg);color:var(--mut)}
.ip-mini{display:inline-flex;align-items:center;gap:6px;margin-top:12px;font-weight:800;font-size:14px;color:var(--ocra);padding:8px 0;min-height:40px}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- stato ---------- */
const S={get(k,d){try{const v=localStorage.getItem('imp_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('imp_'+k,JSON.stringify(v))}catch(e){}}};
let done=S.get('done',[]),xp=S.get('xp',0),box=S.get('box',{}),days=S.get('days',[]),drafts=S.get('drafts',{});
const LV=[[0,'Garzone'],[150,'Manovale'],[400,'Muratore'],[800,'Capo squadra'],[1300,'Capocantiere'],[2000,'Preventivista'],[3000,'Imprenditore']];
const lvl=()=>{let i=0;LV.forEach((l,j)=>{if(xp>=l[0])i=j});return{i,n:LV[i][1],nx:LV[i+1]}};
const pad=n=>String(n).padStart(2,'0');
const dk=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>dk(new Date());
const streak=()=>{let n=0;const d=new Date();if(!days.includes(dk(d)))d.setDate(d.getDate()-1);
 while(true){const wd=d.getDay();if(wd===0||wd===6){d.setDate(d.getDate()-1);continue}if(days.includes(dk(d))){n++;d.setDate(d.getDate()-1)}else break}return n};
const eur=(v,dec)=>{const n=Number(v)||0;return '€ '+n.toLocaleString('it-IT',{minimumFractionDigits:dec?2:0,maximumFractionDigits:2})};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const nextL=()=>{for(const i of ORD)if(!done.includes(i))return i;return -1};
const gain=n=>{xp+=n;S.set('xp',xp)};
const mark=()=>{if(!days.includes(today())){days.push(today());S.set('days',days)}};
const learned=()=>{const lim=(done.length+1)*41/36;return D.P.filter(p=>p.l<=lim)};
/* ---------- prontuario, ripasso degli errori, domande per papà ---------- */
const MM=window.IMPM||{R:[],S:{},LD:{},CR:{}};
const A=window.IMPA||{M:[],F:[],X:[],SG:[],K:[],Q:[],N:{}};
const RB=id=>MM.R.find(r=>r.id===id);
let rev=S.get('rev',{}),ask=S.get('ask',[]),mast=S.get('mast',[]);
const addD=n=>{const d=new Date();d.setDate(d.getDate()+n);return dk(d)};
const GAP=[1,3,7,16,35];
/* ripasso distanziato SOLO su quello che non sai: giusta e sicura al primo colpo = imparata, non torna;
   sbagliata o indovinata a caso torna domani, poi dopo 3, 7, 16, 35 giorni finché non la sai */
function res(key,ok,sure=true){if(!key)return;const r=rev[key];
 if(!ok||!sure){rev[key]={s:0,d:addD(GAP[0])}}
 else{if(!r){if(!mast.includes(key)){mast.push(key);S.set('mast',mast)}return}const s=r.s+1;
  if(s>=GAP.length){delete rev[key];if(!mast.includes(key)){mast.push(key);S.set('mast',mast)}}else rev[key]={s,d:addD(GAP[s])}}
 S.set('rev',rev)}
const weakN=()=>Object.keys(rev).filter(k=>rev[k].s===0&&resolve(k)).length;
const strongN=()=>mast.length+Object.values(rev).filter(r=>r.s>=2).length;
const dueKeys=()=>Object.keys(rev).filter(k=>rev[k].d<=today()&&resolve(k));
function resolve(k){const p=k.split('|');
 if(p[0]==='L'){const l=D.L[+p[1]];return l&&l.quiz[+p[2]]?()=>quizStep('Ripasso · Lezione '+posOf(+p[1]),l.quiz[+p[2]],k):null}
 if(p[0]==='C'){const c=D.C[p[1]];if(!c||!c[p[2]])return null;const q=c[p[2]];return()=>quizStep('Ripasso · '+c.t,{q:q.q,o:q.o,a:q.a,e:p[2]==='q3'?c.price:''},k)}
 if(p[0]==='D'){const q=DQ()[+p[1]];return q?()=>quizStep('Ripasso · Documenti e pratiche',docQ(q),k):null}
 if(p[0]==='R'){const r=RB(p[1]);return r?()=>matStep(r,'Ripasso · Cosa compri?',k):null}
 if(p[0]==='H'){const c=D.C[p[1]];return c?()=>orderStep('Ripasso · '+c.t,'Metti in ordine le fasi del lavoro',c.how,k):null}
 if(p[0]==='F'){const r=RB(p[1]);return r?()=>orderStep('Ripasso · '+r.t,'Metti in ordine le fasi',r.fasi,k):null}
 return null}
/* prima le domande più vecchie e più deboli */
function reviewSteps(n){return shuffle(dueKeys().sort((a,b)=>rev[a].d<rev[b].d?-1:rev[a].d>rev[b].d?1:rev[a].s-rev[b].s).slice(0,n)).map(k=>resolve(k)())}
function weakSteps(n){const ks=Object.keys(rev).filter(k=>resolve(k)).sort((a,b)=>rev[a].s-rev[b].s||(rev[a].d<rev[b].d?-1:1));return shuffle(ks.slice(0,n)).map(k=>resolve(k)())}
/* fine risposta: se giusta chiede "lo sapevo / a caso" */
const finHTML=ok=>ok?`<div class="ip-pair"><button data-s="0">Ho tirato a indovinare</button><button class="y" data-s="1">Lo sapevo →</button></div>`:`<button class="ip-go" id="ipN">Avanti →</button>`;
function bindFin(B,ok,key,okP,noP,next,cb){if(ok){B.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const s=!!+b.dataset.s;res(key,true,s);cb&&cb(true,s);next(s?okP:Math.ceil(okP/2))})}
 else{res(key,false);cb&&cb(false,false);B.querySelector('#ipN').onclick=()=>next(noP)}}
/* domande su documenti e pratiche: prima quelle mai viste, legate alla lezione */
const DQ=()=>window.IMPDOC||[];
const docQ=q=>{const c=window.IMPB&&IMPB.cardOf?IMPB.cardOf('perm',q.r):null;return Object.assign({},q,{a:0,more:c?`<b>${c.h}</b>${c.b}`:''})};
function docSteps(m,n,lab){const rel=new Set(m!=null&&window.IMPB&&IMPB.permOf?IMPB.permOf(m):[]);
 const fresh=DQ().map((q,k)=>({q,k})).filter(x=>!rev['D|'+x.k]&&!mast.includes('D|'+x.k));
 const pick=[...shuffle(fresh.filter(x=>rel.has(x.q.r))),...shuffle(fresh.filter(x=>!rel.has(x.q.r)))].slice(0,n);
 return pick.map((x,j)=>quizStep((lab||'Documenti e pratiche')+' · '+(j+1)+'/'+pick.length,docQ(x.q),'D|'+x.k))}
/* passo che decide i suoi sotto-passi al momento */
const seqStep=get=>next=>{const ss=get();let k=0,sc=0;const go=p=>{sc+=p||0;if(k>=ss.length){next(sc);return}ss[k++](go)};go(0)};
function addAsk(t,from){t=String(t||'').trim();if(!t)return false;ask.unshift({t,f:from||'',d:today(),ok:0});S.set('ask',ask);toastI('Domanda salvata per papà');return true}
/* riquadro "domanda per papà" da mettere sotto le schede */
const askHTML=()=>`<button class="ip-mini" data-askopen>+ Domanda per papà</button><div data-askbox hidden><div class="ip-ask"><input placeholder="Cosa vuoi chiedergli?" aria-label="Domanda per papà"><button data-asksave>Salva</button></div></div>`;
function bindAsk(el,from){const o=el.querySelector('[data-askopen]'),b=el.querySelector('[data-askbox]');if(!o||!b)return;
 o.onclick=()=>{b.hidden=!b.hidden;if(!b.hidden)b.querySelector('input').focus()};
 const sv=()=>{const i=b.querySelector('input');if(addAsk(i.value,from)){i.value='';b.hidden=true}};
 b.querySelector('[data-asksave]').onclick=sv;b.querySelector('input').onkeydown=e=>{if(e.key==='Enter')sv()}}
function toastI(t){const el=document.getElementById('toast');if(!el)return;el.textContent=t;el.classList.add('on');clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),2200)}

/* ---------- disegno: il cantiere ---------- */
const scene=`<svg viewBox="0 0 400 170" role="img" aria-label="Un palazzo con il ponteggio">
<rect x="0" y="150" width="400" height="20" fill="#e9dcc6"/>
<rect x="120" y="30" width="160" height="122" rx="4" fill="#f4ead8" stroke="#d9c7a6" stroke-width="2"/>
<g fill="#cfe0ea" stroke="#b9cdd8">${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${138+c*48}" y="${44+r*36}" width="26" height="22" rx="3"/>`).join('')).join('')}</g>
<rect x="114" y="22" width="172" height="10" rx="3" fill="#d9c7a6"/>
<g stroke="#e39b2d" stroke-width="3" stroke-linecap="round">${[100,150,200,250,300].map(x=>`<line x1="${x}" y1="18" x2="${x}" y2="150"/>`).join('')}${[40,76,112,148].map(y=>`<line x1="96" y1="${y}" x2="304" y2="${y}"/>`).join('')}
<line x1="100" y1="148" x2="150" y2="112"/><line x1="200" y1="112" x2="250" y2="76"/></g>
<g fill="#2d2b3a"><circle cx="232" cy="58" r="6"/><path d="M226 66h12l2 10h-16z"/></g><rect x="224" y="52" width="16" height="5" rx="2" fill="#ffd23f"/>
<g transform="translate(40 112)"><rect x="0" y="12" width="44" height="26" rx="4" fill="#8d8a83"/><circle cx="10" cy="40" r="6" fill="#2d2b3a"/><circle cx="34" cy="40" r="6" fill="#2d2b3a"/><path d="M6 12 Q22 -8 38 12" fill="#e39b2d"/></g>
<g transform="translate(330 120)"><path d="M0 30 L14 0 L28 30Z" fill="#ff6b57"/><rect x="5" y="16" width="18" height="4" fill="#fff"/></g></svg>`;

/* ---------- icone degli strumenti ---------- */
const IC={book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21a2 2 0 0 1 2-2h13"/><path d="M9 8h6M9 11h4"/>',
 cart:'<path d="M3 4h2l2.4 10.2a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 1-.8L20 8H6.2"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/>',
 list:'<path d="M10 6h10M10 12h10M10 18h10"/><path d="M4 6h1M4 12h1M4 18h1"/>',
 layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
 search:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
 euro:'<path d="M17 6.5A7 7 0 1 0 17 17.5"/><path d="M4 10h9M4 14h9"/>',
 doc:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
 tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
 target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8"/>',
 chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>'};
const ico=k=>`<span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg></span>`;
const tile=(t,k,b,s,bg,fg)=>`<button class="ip-tool" data-t="${t}" style="--tb:${bg};--tc:${fg}">${ico(k)}<b>${esc(b)}</b><small>${esc(s)}</small></button>`;

/* ---------- home ---------- */
function renderHomeCard(){const h=document.getElementById('impHome');if(!h)return;const d=new Date(),wd=d.getDay();
 const i=nextL();if(wd===0||wd===6||i<0){h.innerHTML='';return}
 const l=D.L[i];h.innerHTML=`<button class="ip-home" id="ipHomeGo"><i>${posOf(i)}</i><div><b>Stasera alle 21:00: Impresa</b><small>Lezione ${posOf(i)} · ${esc(l.t)} · 45 minuti${dueKeys().length?' · '+dueKeys().length+' da ripassare':''}</small></div></button>`;
 document.getElementById('ipHomeGo').onclick=()=>{const t=document.querySelector('.tabs [data-v=imp]');t&&t.click()}}

/* ---------- pagina principale ---------- */
function render(){const lv=lvl(),i=nextL(),l=i>=0?D.L[i]:null,mod=l?modOf(i):null;
 root.innerHTML=`<div class="ip-h"><h1>Impresa</h1><span class="ip-chip">${window.ACT&&ACT.streak()?'🔥 '+ACT.streak()+' · ':''}${lv.n} · ${xp} pt</span></div>
 <p class="sub">Dal lunedì al venerdì, dalle 21:00 alle 21:45. Si impara a fare l’impresario sui conti, i clienti e i lavori veri di papà.</p>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0 6px">
  <button data-t="kit" style="text-align:left;border:0;border-radius:18px;padding:14px;background:linear-gradient(140deg,#2d2b3a,#4a3f2c);color:#fff;font:inherit;box-shadow:0 8px 20px rgba(45,43,58,.25)"><span style="font-size:28px">🧰</span><b style="display:block;font-size:16px;margin-top:6px;line-height:1.2">Pronto per il sopralluogo</b><small style="display:block;color:#f3c776;font-size:12px;margin-top:4px">Strumenti · cosa guardare · cosa chiedere</small></button>
  <button data-t="prz" style="text-align:left;border:0;border-radius:18px;padding:14px;background:linear-gradient(140deg,#f3c776,#e0a442);color:#2d2b3a;font:inherit;box-shadow:0 8px 20px rgba(224,164,66,.3)"><span style="font-size:28px">💶</span><b style="display:block;font-size:16px;margin-top:6px;line-height:1.2">Quanto costa, più o meno</b><small style="display:block;color:#4a3f2c;font-size:12px;margin-top:4px">Prezzi di papà · cosa dire al cliente</small></button>
 </div>
 <button class="ip-go" data-t="pv" style="display:flex;align-items:center;justify-content:center;gap:10px;margin:12px 0 4px;background:#2d2b3a;color:#fff;width:100%">📝 Nuovo preventivo →</button>
 <button class="ip-go sec" data-t="cl" style="display:flex;align-items:center;justify-content:center;gap:10px;margin:8px 0 4px;width:100%">📇 I miei contatti${(()=>{const l=S.get('cl',[])||[],t=new Date().toISOString().slice(0,10),n=l.filter(c=>!c.perso&&(c.fase||0)<5&&c.nxd&&c.nxd<=t).length;return n?' · ⚠️ '+n+' da fare':''})()} →</button>
 <button class="ip-go sec" data-t="pub" style="display:flex;align-items:center;justify-content:center;gap:10px;margin:8px 0 4px;width:100%">📣 La pubblicità, passo per passo →</button>
 <button class="ip-go sec" data-t="mc" style="display:flex;align-items:center;justify-content:center;gap:10px;margin:8px 0 4px;width:100%">🌳 I miei cantieri: il piano${(()=>{const m=S.get('mc',{})||{};const n=Object.values(m).filter(x=>x&&x.ok).length;return n?' · '+n+' fatti':''})()} →</button>
 <button class="ip-go sec" data-t="ct" style="display:flex;align-items:center;justify-content:center;gap:10px;margin:8px 0 4px;width:100%">✍️ I miei contratti →</button>
 <p class="sub" style="margin:0 0 12px;font-size:13px">Come li fa papà: misure, voci con le sue frasi, prezzi del suo listino, PDF. Funziona su qualsiasi telefono. Con un iPhone aggiornato c’è anche <a href="https://claude.ai/artifact/NjALncthg97npCmJAujX8z" rel="noopener">Cantiere</a>, che scrive le voci da solo.</p>
 <div class="ip-hero"><div class="sc">${scene}</div><div class="tx">
 ${l?`<span class="ip-k">Lezione ${posOf(i)} di ${ORD.length} · ${esc(mod.t)}</span><h1 style="font-size:26px;margin-top:4px">${esc(l.t)}</h1>
 <ul class="ip-steps"><li>📞 Ti chiamano: misure, giorni, prezzo<span>5 min</span></li><li>Ripasso del giorno<span>6 min</span></li><li>Cosa sai già? e lezione${MM.LD[i]?' con il disegno':''}<span>20 min</span></li>${l.biz?'<li>Il compito con papà<span>15 min</span></li><li>Documenti e pratiche<span>3 min</span></li></ul>':'<li>Cosa compri?<span>7 min</span></li><li>Sopralluogo<span>10 min</span></li><li>Documenti e pratiche<span>3 min</span></li></ul>'}
 <button class="ip-go" id="ipStart">Inizia la sessione →</button>${curTask()?`<button class="ghost" data-t="tasks" style="margin-top:8px">📋 Compito con papà: ${esc(curTask().t)}</button>`:''}${!done.length&&!xp?`<p class="sub" style="margin-top:10px">Hai già fatto lezioni da un altro indirizzo (il sito o l’altra app)? I progressi restano là: portali qui da Allenamento → Progressi → <b>I tuoi dati</b>.</p>`:''}`:`<span class="ip-k">Percorso completato</span><h1 style="font-size:26px;margin-top:4px">Hai finito tutte le lezioni</h1><p class="sub">Adesso allenati con i giochi e rifai i preventivi veri dell’archivio.</p><button class="ip-go" id="ipFree">Sessione di ripasso →</button>`}
 </div></div>
 ${(()=>{const n=dueKeys().length;return n?`<button class="ip-rev" id="ipRev"><i>${n}</i><div><b>Da ripassare oggi</b><small>${n===1?'Una domanda':n+' domande'} da rinfrescare prima che le dimentichi · tocca per ripassare</small></div></button>`:''})()}
 <div class="ip-doors">
 ${window.IMPK?`<button class="ip-door wide" data-door="k" style="--tb:#fff1da;--tc:#e39b2d">${ico('euro')}<b>Quanto costa un lavoro</b><small>Metri quadri, ore e materiali: dal costo vero al prezzo da chiedere. Ponteggio, tinteggiatura, facciate, pavimenti</small></button>`:''}
 ${window.IMPB?`<button class="ip-door wide" data-door="b" style="--tb:#e7eef8;--tc:#4a6fa5">${ico('book')}<b>Le basi, spiegate semplici</b><small>Simulazione di sopralluogo, quiz, materiali, lavori, permessi, prezzi al m²</small></button>`:''}
 <button class="ip-door" data-door="a" style="--tb:#ffe8df;--tc:#f2543f">${ico('target')}<b>Allenati</b><small>7 giochi${weakN()?' · '+weakN()+' punti deboli':''}</small></button>
 <button class="ip-door" data-door="c" style="--tb:#e3f2e9;--tc:#4f8f70">${ico('book')}<b>Consulta</b><small>Prontuario, magazzino, listino</small></button>
 ${window.IMPG?`<button class="ip-door" data-door="g" style="--tb:#fff1da;--tc:#e39b2d">${ico('euro')}<b>Crescere</b><small>${IMPG.D.length} decisioni: prezzi, guadagno, mezzi, persone</small></button>`:''}
 <button class="ip-door" data-door="p" style="--tb:#efe9f6;--tc:#6b5a8e">${ico('chat')}<b>Papà</b><small>${ask.filter(a=>!a.ok).length?ask.filter(a=>!a.ok).length+' domande da fare':'Domande e preventivi'}</small></button>
 </div>
 <h2>Il percorso</h2>
 ${D.M.map(m=>{const ls=m.ls.map(j=>[D.L[j],j]),n=ls.filter(([,j])=>done.includes(j)).length;
  return `<button class="ip-mod" data-m="${m.id}"><b>${m.id}. ${esc(m.t)}</b><small>${esc(m.d)}</small><div class="ip-bar"><i style="width:${n/ls.length*100}%"></i></div><small style="margin-top:4px">${n} di ${ls.length} lezioni</small></button>`}).join('')}
 <div class="note" style="margin-top:16px">I prezzi delle lavorazioni vengono dai preventivi, dai computi e dalle fatture dell’impresa (IVA esclusa, anno indicato). Nel magazzino di papà i prezzi dei materiali sono quelli pagati davvero, letti dalle sue fatture d’acquisto; nel listino i materiali vengono dalle stesse fatture quando c’è il dato, e solo dove è scritto “indicativo” sono prezzi di mercato 2026 da confermare con il rivenditore. I nomi dei clienti non sono in questa pagina: li trovi nell’archivio sul Mac.</div>`;
 renderHomeCard()}
const DOORS={a:['Allenati','Giochi da 5–10 minuti: scegli quello che ti va.',()=>`${tile('buy','cart','Cosa compri?','Scegli il materiale giusto','#ffe8df','#f2543f')}
 ${tile('order','list','Metti in ordine','Le fasi del cantiere','#e3f2e9','#4f8f70')}
 ${tile('dis','layers','Disegni a strati',Object.keys(MM.S).length+' sezioni da montare','#e7eef8','#4a6fa5')}
 ${tile('case','search','Sopralluogo','Dal problema al prezzo','#fff1da','#e39b2d')}
 ${tile('guess','euro','Indovina il prezzo','Lavori veri di papà','#fff1da','#c9761c')}
 ${A.M.length?tile('paid','cart','Quanto l’ha pagato?','I prezzi delle sue fatture','#e3f2e9','#4f8f70'):''}
 ${tile('weak','target','Punti deboli',weakN()?weakN()+' domande da sistemare':'Per ora nessuno','#ffeee9','#d2452f')}`],
 c:['Consulta','Quando ti serve un’informazione: cosa usare, quanto costa, come si chiama.',()=>`<button class="ip-tool big" data-t="pront">${ico('book')}<div><b>Prontuario: problema → materiale</b><small>${MM.R.length} problemi del cantiere: cosa compri, quanto ne serve, l’errore da evitare</small></div></button>
 ${A.M.length?`<button class="ip-tool big" data-t="acq">${ico('cart')}<div><b>Il magazzino di papà</b><small>${A.M.length} materiali con il prezzo pagato davvero, dalle sue fatture ${A.N.anni}</small></div></button>`:''}
 <button class="ip-tool big" data-t="list">${ico('tag')}<div><b>Listino e parole</b><small>${D.P.length} prezzi dei lavori, ${D.G.length} termini del mestiere</small></div></button>
 <a class="ip-tool big" href="https://claude.ai/artifact/NjALncthg97npCmJAujX8z" rel="noopener" style="text-decoration:none;color:#fff">${ico('doc')}<div><b>Cantiere: i preventivi →</b><small>Dal sopralluogo al PDF, con le frasi e i prezzi di papà (pagina privata)</small></div></a>
 <a class="ip-tool big" href="https://claude.ai/artifact/8gnSrNPrPCmGPkcDDU7z1D" rel="noopener" style="text-decoration:none;color:#fff">${ico('euro')}<div><b>I conti dell’impresa →</b><small>Quanto entra, quanto esce, quanto resta (pagina privata)</small></div></a>`],
 p:['Papà','Quello che si fa insieme a lui.',()=>`${tile('tasks','list','Compiti veri',curTask()?'Questa settimana: '+curTask().t:'Tutti fatti: continua con i prezzi','#e3f2e9','#4f8f70')}
 ${tile('ask','chat','Domande per papà',ask.filter(a=>!a.ok).length?ask.filter(a=>!a.ok).length+' da fare':(window.IMPM.AQ||[]).reduce((n,g)=>n+g.q.length,0)+' domande pronte','#ffeee9','#ff6b57')}
 ${tile('prev','doc','Allenati sul preventivo','Esercizio su modelli pronti. Per quello vero: “Nuovo preventivo” in cima','#efe9f6','#6b5a8e')}`]};
function door(k){const d=DOORS[k];overlay(d[0]);prog(0);put(`<div class="ip-lab">Impresa</div><h1 class="ip-t">${esc(d[0])}</h1><p class="sub">${esc(d[1])}</p><div class="ip-tools" style="margin-top:14px">${d[2]()}</div>`);
 box_().onclick=e=>{const b=e.target.closest('[data-t]');if(b)act(b.dataset.t)}}
root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.id==='ipCpC'){copyT('https://claude.ai/artifact/NjALncthg97npCmJAujX8z','Link di Cantiere copiato');return}
 if(b.id==='ipStart'){session(nextL());return}if(b.id==='ipFree'){session(-1);return}
 if(b.id==='ipRev'){runSteps('Ripasso',reviewSteps(15));return}
 if(b.dataset.door){const d=b.dataset.door;if(d==='g')crescere();else if(d==='b')basi();else if(d==='k')IMPK.open();else door(d);return}
 if(b.dataset.t){act(b.dataset.t);return}
 if(b.dataset.m){modMenu(+b.dataset.m)}});
/* ---------- compiti veri con papà + occhio per i prezzi ---------- */
let tk=S.get('tk',{}),eye=S.get('eye',[]);
const TK=()=>window.IMPT||[];
const curTask=()=>TK().find(x=>!tk[x.id]);
const numIt=v=>{v=String(v||'').trim().replace(/[€\s]/g,'');if(!v)return NaN;if(v.includes(','))v=v.replace(/\./g,'').replace(',','.');else if(/\.\d{3}$/.test(v))v=v.replace(/\./g,'');return parseFloat(v)};
const eyeAll=()=>[...TK().filter(x=>x.eye&&tk[x.id]).map(x=>({d:tk[x.id].d,lav:tk[x.id].v.lav||x.t,mio:numIt(tk[x.id].v.mio),papa:numIt(tk[x.id].v.papa)})),...eye].filter(e=>e.mio>0&&e.papa>0).sort((a,b)=>a.d<b.d?-1:1);
function calcOut(x,v){const n=k=>numIt(v[k]);
 if(x.calc==='ora'){const r=n('anno')/n('ore');return r>0&&isFinite(r)?`Un’ora di operaio costa all’impresa <b>${eur(r,1)}</b>. Ogni prezzo deve coprire questo, più spese generali e utile.`:''}
 if(x.calc==='van'){const r=((n('ass')||0)+(n('bollo')||0)+(n('man')||0))/12+(n('gas')||0);return r>0?`Il furgone costa circa <b>${eur(r)}</b> al mese, anche quando sta fermo.`:''}
 if(x.calc==='cons'){const p=n('prev'),c=n('costo');if(!(p>0&&c>0))return'';const m=p-c;return `Ti è rimasto <b>${eur(m)}</b>, cioè il <b>${Math.round(m/p*100)}%</b> del prezzo. ${m/p<0.1?'Poco: sotto il 10% basta un imprevisto per andare in perdita.':'Bene: confrontalo con il 10% di utile che metti nei prezzi.'}`}
 if(x.calc==='mese'){const e=n('ent'),u=n('usc');return e>0&&u>=0?`Nel mese sono rimasti <b>${eur(e-u)}</b> (prima dei costi che le fatture non dicono).`:''}
 if(x.cmp){const a=n(x.cmp[0]),b=n(x.cmp[1]);if(!(a>0&&b>0))return'';const d=(a-b)/b*100;return `Differenza: <b>${d>0?'+':''}${Math.round(d)}%</b>. ${Math.abs(d)<=5?'Ci sei: il tuo prezzo è quello di papà.':Math.abs(d)<=15?'Vicino: guarda la voce che ha fatto la differenza.':d<0?'Troppo basso: probabilmente manca una voce o le spese generali.':'Troppo alto: rischi di perdere il lavoro.'}`}
 return''}
function eyeCard(){const L=eyeAll();if(!L.length)return `<div class="ip-card" style="font-size:15px"><b>👁️ Il tuo occhio per i prezzi</b><br>Ogni volta che fai un prezzo prima di papà, qui vedi di quanto vi siete allontanati. L’obiettivo: entro il 5%.</div>`;
 const g=L.map(e=>Math.abs((e.mio-e.papa)/e.papa*100)),last=g.slice(-3),avg=last.reduce((a,b)=>a+b,0)/last.length;
 return `<div class="ip-card" style="font-size:15px"><b>👁️ Il tuo occhio per i prezzi</b><br>Ultimi ${last.length}: in media sei a <b>${Math.round(avg)}%</b> da papà. ${avg<=5?'Sei al suo livello.':avg<=15?'Ti stai avvicinando.':'Ancora lontano: è normale all’inizio.'}<div style="margin-top:8px">${L.slice(-8).map(e=>{const d=(e.mio-e.papa)/e.papa*100;return `<div class="ip-row"><div>${esc(e.lav)}<small>${esc(e.d.split('-').reverse().join('/'))}</small></div><div class="pr">${d>0?'+':''}${Math.round(d)}%<small>${eur(e.mio)} / ${eur(e.papa)}</small></div></div>`}).join('')}</div></div>`}
function compiti(open){overlay('Compiti veri');prog(TK().filter(x=>tk[x.id]).length/Math.max(1,TK().length));
 const list=()=>{const cur=curTask();put(`<div class="ip-lab">Papà</div><h1 class="ip-t">Compiti veri</h1><p class="sub">Uno a settimana, nel cantiere vero. I numeri li scrivi tu: l’app li confronta e li tiene.</p>${eyeCard()}
  <button class="ip-go sec" id="ipEye" style="margin:8px 0 14px">+ Ho fatto un altro prezzo prima di papà</button>
  ${TK().map((x,i)=>`<button class="ip-pt" data-k="${x.id}" style="${x===cur?'border:2px solid var(--ocra,#c9761c)':''}"><b>${tk[x.id]?'✅ ':x===cur?'👉 ':''}${i+1}. ${esc(x.t)}</b><small>${tk[x.id]?'Fatto il '+esc(tk[x.id].d.split('-').reverse().join('/')):x===cur?'Il compito di questa settimana':esc(x.w)}</small></button>`).join('')}`);
  const B=box_();B.querySelector('#ipEye').onclick=eyeForm;B.onclick=e=>{const b=e.target.closest('[data-k]');if(b){B.onclick=null;detail(TK().find(x=>x.id===b.dataset.k))}}};
 const eyeForm=()=>{put(`<button class="ip-mini" id="ipBack">‹ Compiti</button><h1 class="ip-t">Un prezzo prima di papà</h1><p class="sub">Scrivi il tuo prezzo prima di sentire il suo. Poi aggiungi il suo.</p>
  <label class="ip-lab" for="e1">Che lavoro</label><input class="ip-search" id="e1"><label class="ip-lab" for="e2">Il tuo prezzo (€)</label><input class="ip-search" id="e2" inputmode="decimal"><label class="ip-lab" for="e3">Il prezzo di papà (€)</label><input class="ip-search" id="e3" inputmode="decimal"><div id="ipR"></div><button class="ip-go" id="ipSv">Salva</button>`);
  const B=box_();B.querySelector('#ipBack').onclick=list;
  B.querySelector('#ipSv').onclick=()=>{const l=B.querySelector('#e1').value.trim(),m=numIt(B.querySelector('#e2').value),p=numIt(B.querySelector('#e3').value);if(!l||!(m>0)||!(p>0)){toastI('Scrivi il lavoro e i due prezzi');return}
   eye.push({d:today(),lav:l,mio:m,papa:p});S.set('eye',eye);gain(15);mark();toastI('Salvato · +15 punti');list()}};
 const detail=x=>{const v=(tk[x.id]&&tk[x.id].v)||S.get('tkd_'+x.id,{});
  put(`<button class="ip-mini" id="ipBack">‹ Compiti</button><div class="ip-lab">Compito vero</div><h1 class="ip-t">${esc(x.t)}</h1><div class="ip-see"><b>Perché.</b> ${esc(x.w)}</div>
  <div class="ip-sec">Cosa fai</div><div class="ip-card" style="font-size:16px"><ol class="ip-how" style="margin:0">${x.s.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></div>
  <div class="ip-sec">Cosa scrivi</div>${x.f.map(([k,l,u])=>`<label class="ip-lab" for="f_${k}" style="display:block;margin-top:10px">${esc(l)}${u?' ('+esc(u)+')':''}</label>${u?`<input class="ip-search" id="f_${k}" data-f="${k}" inputmode="decimal" value="${esc(v[k]||'')}">`:`<textarea class="ip-search" style="border-radius:16px;min-height:80px" id="f_${k}" data-f="${k}">${esc(v[k]||'')}</textarea>`}`).join('')}
  <div id="ipR" style="margin-top:12px"></div>
  ${x.go?`<button class="ip-go sec" id="ipGo" style="margin-top:10px">Apri lo strumento collegato</button>`:''}
  <button class="ip-go" id="ipDone" style="margin-top:10px">${tk[x.id]?'Aggiorna':'Fatto ✓'}</button>`);
  const B=box_(),read=()=>{const o={};B.querySelectorAll('[data-f]').forEach(i=>o[i.dataset.f]=i.value.trim());return o},
   upd=()=>{const o=read();S.set('tkd_'+x.id,o);const r=calcOut(x,o);B.querySelector('#ipR').innerHTML=r?`<div class="ip-exp">${r}</div>`:''};
  B.querySelectorAll('[data-f]').forEach(i=>i.oninput=upd);upd();B.querySelector('#ipBack').onclick=list;
  const g=B.querySelector('#ipGo');if(g)g.onclick=()=>{close();if(x.go==='g')crescere();else if(x.go==='b')basi();else act(x.go)};
  B.querySelector('#ipDone').onclick=()=>{const o=read();if(!Object.values(o).some(Boolean)){toastI('Scrivi almeno una cosa: è il tuo appunto per il futuro');return}
   const first=!tk[x.id];tk[x.id]={d:today(),v:o};S.set('tk',tk);localStorage.removeItem('imp_tkd_'+x.id);if(first){gain(40);mark();toastI('Compito fatto · +40 punti')}list()}};
 if(open)detail(open);else list()}
function act(t){const b={dataset:{t}};
 if(t==='pv'){if(window.IMPV)IMPV.open();return}
 if(t==='mc'){if(window.IMPQ)IMPQ.open();return}
 if(t==='ct'){if(window.IMPCT)IMPCT.open();return}
 if(t==='cl'){if(window.IMPLC)IMPLC.open();return}
 if(t==='pub'){if(window.IMPQ)IMPQ.open('c');return}
 if(t==='kit'){if(window.IMPSO)IMPSO.open();return}
 if(t==='prz'){if(window.IMPPR)IMPPR.open();return}
 if(t==='tasks'){compiti();return}
 if(b.dataset.t==='weak'){const st=weakSteps(10);if(!st.length){toastI('Nessun punto debole: fai qualche lezione o gioco');return}runSteps('Punti deboli',st);return}
 if(b.dataset.t==='guess'){runSteps('Indovina il prezzo',guessSteps(10));return}
 if(b.dataset.t==='acq'){magazzino();return}if(b.dataset.t==='paid'){runSteps('Quanto l’ha pagato?',paidSteps());return}
 if(b.dataset.t==='pront'){prontuario();return}if(b.dataset.t==='dis'){disMenu();return}if(b.dataset.t==='ask'){askMenu();return}
 if(b.dataset.t==='buy'){runSteps('Cosa compri?',shuffle(MM.R).slice(0,6).map(r=>matStep(r,'Cosa compri?','R|'+r.id)));return}
 if(b.dataset.t==='order'){runSteps('Metti in ordine',orderMix(5));return}
 if(b.dataset.t==='case'){caseMenu();return}if(b.dataset.t==='prev'){prevMenu();return}if(b.dataset.t==='list'){listino();return}}

/* ---------- overlay ---------- */
let OV=null,HIST=[],NOPUSH=false;
/* Indietro: ogni schermata nuova mette quella di prima in HIST. Se il modulo ha messo box._re (ridisegna), si usa quello;
   altrimenti si rimettono gli stessi elementi con i loro tasti. Stesso titolo = stessa schermata (non si accumula). */
function snap(){if(!OV)return null;const b=box_();if(!b.firstChild)return null;const t=b.querySelector('.ip-t');
 return {key:b._id||(t?t.textContent.trim():''),nodes:[...b.childNodes],oc:b.onclick,oi:b.oninput,och:b.onchange,re:b._re||null,pg:OV.el.querySelector('.ip-pb i').style.width,sc:OV.el.querySelector('.ip-body').scrollTop}}
function bkShow(){if(OV)OV.el.querySelector('.ip-bk').style.display=HIST.length?'inline-flex':'none'}
function back(){const x=HIST.pop();if(!x||!OV){bkShow();return}const b=box_();
 if(x.re){NOPUSH=true;try{x.re()}finally{NOPUSH=false}}
 else{b.replaceChildren(...x.nodes);b.onclick=x.oc;b.oninput=x.oi;b.onchange=x.och;b._re=x.re;b._id=x.key;OV.el.querySelector('.ip-pb i').style.width=x.pg;OV.el.querySelector('.ip-body').scrollTop=x.sc}
 bkShow()}
function overlay(title){const keep=OV&&!OV.steps?snap():null;close(1);if(keep)HIST.push(keep);OV={el:document.createElement('div'),t0:Date.now()};OV.el.className='ip-ov';OV.el.setAttribute('role','dialog');OV.el.setAttribute('aria-modal','true');
 OV.el.innerHTML=`<div class="ip-top"><button class="ip-x" aria-label="Chiudi">✕</button><button class="ip-x ip-bk" aria-label="Indietro" style="display:none;align-items:center;justify-content:center"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><div class="ip-pb"><i style="width:0"></i></div><span class="ip-tm"></span></div><div class="ip-body"><div class="ip-in"></div></div>`;
 document.body.appendChild(OV.el);OV.el.querySelector('.ip-x').onclick=()=>{close();render()};OV.el.querySelector('.ip-bk').onclick=back;bkShow();
 OV.tick=setInterval(()=>{if(!OV)return;const s=Math.floor((Date.now()-OV.t0)/1000);OV.el.querySelector('.ip-tm').textContent=Math.floor(s/60)+':'+pad(s%60)},1000);
 const tb=document.querySelector('.tabs');if(tb)tb.style.display='none';return OV}
function close(keep){if(!keep)HIST=[];if(OV){clearInterval(OV.tick);OV.el.remove();OV=null}const t=document.querySelector('.tabs');if(t)t.style.display='flex'}
const box_=()=>OV.el.querySelector('.ip-in');
const prog=f=>{OV.el.querySelector('.ip-pb i').style.width=Math.round(f*100)+'%'};
const put=h=>{const b=box_();
 if(!NOPUSH&&!OV.steps&&b.firstChild){const x=snap();const ov=OV;
  queueMicrotask(()=>{if(OV!==ov||!x)return;const t=b.querySelector('.ip-t'),nid=b._id||(t?t.textContent.trim():'');
   if(nid!==x.key){if(HIST.length&&nid&&HIST[HIST.length-1].key===nid)HIST.pop();else HIST.push(x);if(HIST.length>40)HIST.shift()}bkShow()})}
 b._re=null;b._id=null;b.innerHTML=h;b.style.animation='none';void b.offsetWidth;b.style.animation='';OV.el.querySelector('.ip-body').scrollTop=0;bkShow()};

/* ---------- motore a passi ---------- */
function runSteps(title,steps,onEnd,o){o=o||{};overlay(title);OV.steps=1;let k=o.start||0,score=o.score||0;
 const save=()=>{if(o.key&&k>=(o.off||0))S.set('res_'+o.key,{c:k-(o.off||0),score,ctx:o.ctx?o.ctx():null,d:Date.now()})};
 const next=pts=>{score+=pts||0;k++;if(k>=steps.length){if(o.key)localStorage.removeItem('imp_res_'+o.key);prog(1);(onEnd||endScreen)(score);return}save();prog(k/steps.length);steps[k](next)};
 save();prog(k/steps.length);steps[k](next)}
function endScreen(score){gain(score);mark();put(`<div class="ip-done"><i>✓</i></div><h1 class="ip-t" style="text-align:center">Fatto!</h1><p class="sub" style="text-align:center">+${score} punti · ${lvl().n}</p><button class="ip-go" id="ipEnd">Chiudi</button>`);
 box_().querySelector('#ipEnd').onclick=()=>{close();render()}}

/* passo: scheda di lezione */
const cardStep=(lab,l,c,i,n)=>next=>{put(`<div class="ip-lab">${esc(lab)} · ${i+1}/${n}</div><h1 class="ip-t">${esc(c.h)}</h1><div class="ip-card">${c.b}</div>${i===n-1&&window.IMPB&&window.IMPB.chips?window.IMPB.chips(l.m):''}${askHTML()}<button class="ip-go" id="ipN">Avanti →</button>`);
 bindAsk(box_(),l.t);box_().querySelector('#ipN').onclick=()=>next(5)};
/* passo: domanda (key: per rimetterla nel ripasso se sbagliata) */
const quizStep=(lab,q,key,cb)=>next=>{const order=shuffle(q.o.map((t,j)=>j));
 put(`<div class="ip-lab">${esc(lab)}</div><h1 class="ip-t">${esc(q.q)}</h1><div class="ip-opts">${order.map(j=>`<button class="ip-opt" data-j="${j}">${esc(q.o[j])}</button>`).join('')}</div><div id="ipE"></div>`);
 let ans=false;box_().querySelectorAll('.ip-opt').forEach(b=>b.onclick=()=>{if(ans)return;ans=true;const j=+b.dataset.j,ok=j===q.a;
  box_().querySelectorAll('.ip-opt').forEach(x=>{if(+x.dataset.j===q.a)x.classList.add('ok')});if(!ok)b.classList.add('no');
  box_().querySelector('#ipE').innerHTML=`<div class="ip-exp"><b>${ok?'Giusto.':'Non proprio.'}</b> ${esc(q.e||'')}${!ok&&key?'<br><small>Te la ripropongo domani nel ripasso, e poi finché non la sai.</small>':''}</div>${q.more?`<details class="ip-more"${ok?'':' open'} style="margin:12px 0"><summary style="cursor:pointer;font-weight:800;padding:8px 0">📖 ${ok?'Approfondisci':'Rileggi il concetto'}</summary><div class="ip-card" style="font-size:15px">${q.more}</div></details>`:''}${finHTML(ok)}`;
  bindFin(box_(),ok,key,10,2,next,cb)})};
/* passo: flashcard del ripasso */
const flashStep=(p,i,n)=>next=>{put(`<div class="ip-lab">Ripasso dei prezzi · ${i+1}/${n}</div><div class="ip-card ip-flash" id="ipF"><div style="font-weight:800">${esc(p.v)}</div><div class="sub" style="margin-top:8px">Quanto costa? Pensa a un numero, poi tocca.</div></div><div id="ipA"></div>`);
 const f=box_().querySelector('#ipF');f.onclick=()=>{if(f.dataset.o)return;f.dataset.o=1;
  f.insertAdjacentHTML('beforeend',`<div class="big">${p.r?esc(p.r)+' ':eur(p.p,p.p<10)+' '}<small style="font-size:16px">${esc(p.u)}</small></div><div class="sub">${esc(p.f)}</div>`);
  box_().querySelector('#ipA').innerHTML=`<div class="ip-pair"><button class="n" data-k="0">Non lo sapevo</button><button class="y" data-k="1">Lo sapevo</button></div>`;
  box_().querySelectorAll('.ip-pair button').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;box[p.id]=k?Math.min(5,(box[p.id]||0)+1):0;S.set('box',box);next(k?5:1)})}};
function flashSteps(n){const pool=learned();if(!pool.length)return[];
 const pick=shuffle(pool).sort((a,b)=>(box[a.id]||0)-(box[b.id]||0)).slice(0,n);return pick.map((p,i)=>flashStep(p,i,pick.length))}
/* passo: indovina il prezzo */
const guessStep=(p,i,n)=>next=>{const lo=p.p*0.2,hi=p.p*3,toV=x=>lo*Math.pow(hi/lo,x/1000),toX=v=>Math.round(Math.log(v/lo)/Math.log(hi/lo)*1000);
 put(`<div class="ip-lab">Indovina il prezzo · ${i+1}/${n}</div><h1 class="ip-t" style="font-size:22px">${esc(p.v)}</h1><div class="ip-card ip-guess"><div class="sub">Unità: ${esc(p.u)}</div><output id="ipO"></output><input type="range" min="0" max="1000" value="${toX(p.p*(0.5+Math.random()))}" id="ipR" aria-label="Il tuo prezzo"><div id="ipG"></div></div><button class="ip-go" id="ipC">Conferma</button>`);
 const r=box_().querySelector('#ipR'),o=box_().querySelector('#ipO'),nice=v=>v>=1000?Math.round(v/50)*50:v>=100?Math.round(v/5)*5:v>=10?Math.round(v):Math.round(v*10)/10;
 const upd=()=>{o.textContent=eur(nice(toV(+r.value)),nice(toV(+r.value))<10)};r.oninput=upd;upd();
 box_().querySelector('#ipC').onclick=function(){if(this.dataset.d){next(this._pts);return}const g=nice(toV(+r.value)),err=Math.abs(g-p.p)/p.p,pts=err<=.1?20:err<=.25?12:err<=.5?5:1;
  this._pts=pts;this.dataset.d=1;this.textContent='Avanti →';r.disabled=true;
  box_().querySelector('#ipG').innerHTML=`<div class="ip-meter"><i style="width:${Math.max(4,100-err*100)}%"></i></div><p style="margin:10px 0 0"><b>Papà: ${p.r?esc(p.r)+' '+esc(p.u):eur(p.p,p.p<10)+' '+esc(p.u)}</b><br><span class="sub">${esc(p.f)} · hai sbagliato del ${Math.round(err*100)}% · +${pts} punti</span></p>`}};
const guessSteps=n=>{const pick=shuffle(D.P.filter(p=>!p.mk)).slice(0,n);return pick.map((p,i)=>guessStep(p,i,pick.length))};
/* passo: caso dal cantiere */
const caseSteps=id=>{const c=D.C[id];if(!c)return[];
 const head=`<div class="ip-lab">Caso dal cantiere</div><h1 class="ip-t">${esc(c.t)}</h1>`;
 const q=(qq,qk,extra)=>next=>{const order=shuffle(qq.o.map((t,j)=>j));put(`${head}<div class="ip-see"><b>Cosa vedi.</b> ${esc(c.see)}</div><h2 style="margin-top:18px">${esc(qq.q)}</h2><div class="ip-opts">${order.map(j=>`<button class="ip-opt" data-j="${j}">${esc(qq.o[j])}</button>`).join('')}</div><div id="ipE"></div>`);
  let a=false;box_().querySelectorAll('.ip-opt').forEach(b=>b.onclick=()=>{if(a)return;a=true;const ok=+b.dataset.j===qq.a;box_().querySelectorAll('.ip-opt').forEach(x=>{if(+x.dataset.j===qq.a)x.classList.add('ok')});if(!ok)b.classList.add('no');
   box_().querySelector('#ipE').innerHTML=`${extra?extra():''}${finHTML(ok)}`;bindFin(box_(),ok,'C|'+id+'|'+qk,15,3,next)})};
 const r=RB(MM.CR[id]);
 return[q(c.q1,'q1'),q(c.q2,'q2'),orderStep('Sopralluogo · '+c.t,'Come si fa? Metti in ordine le fasi',c.how,'H|'+id),...(r?[matStep(r,'Sopralluogo · '+c.t,'R|'+r.id)]:[]),q(c.q3,'q3',()=>`<div class="ip-exp"><b>Il prezzo vero.</b> ${esc(c.price)}</div>`)]};

/* ---------- passo: ti chiamano per un lavoro (m², giorni, materiale, prezzo) ---------- */
let calls=S.get('calls',[]);
const r5=v=>v>=1000?Math.round(v/50)*50:v>=100?Math.round(v/10)*10:Math.round(v);
const callStep=(sc,lab)=>next=>{const K=window.IMPK;if(!K||!K.calc){next(0);return}
 const job=K.JOBS.find(j=>j.id===sc.job);if(!job){next(0);return}
 const d=sc.gen(),q=Math.round(sc.q(d)*10)/10,G=Object.assign(K.GD(),(S.get('k',{})||{}).g||{}),R=K.calc(job,{q},G,K.PD);
 const hrs=R.q*((R.lab.hs||0)+(R.lab.hc||0)),days=Math.max(.5,Math.round(hrs/16*2)/2),mat=r5(R.mt+R.et),price=R.price;
 const papa=job.papa?D.P.find(p=>p.id===job.papa):null;let pts=0,ph=0,err=0;
 const head=`<div class="ip-lab">${esc(lab||'Ti chiamano per un lavoro')}</div><h1 class="ip-t">📞 ${esc(job.t)}</h1><div class="ip-see"><b>Ti chiama ${esc(sc.who)}.</b> ${esc(sc.say(d))}</div>`;
 const opts=(v,f)=>{const s=[...new Set([v,f(v/2),f(v*2),f(v*1.5)].map(x=>Math.max(f===r5?10:.5,x)))].slice(0,3);return shuffle(s)};
 const choice=(title,vals,right,fmt,expl,P)=>{put(head+`<h2 style="margin-top:16px">${title}</h2><div class="ip-opts">${vals.map(v=>`<button class="ip-opt" data-v="${v}">${fmt(v)}</button>`).join('')}</div><div id="ipE"></div>`);
  let a=false;box_().querySelectorAll('.ip-opt').forEach(b=>b.onclick=()=>{if(a)return;a=true;const ok=+b.dataset.v===right;if(ok)pts+=P;else err++;
   box_().querySelectorAll('.ip-opt').forEach(x=>{if(+x.dataset.v===right)x.classList.add('ok')});if(!ok)b.classList.add('no');
   box_().querySelector('#ipE').innerHTML=`<div class="ip-exp"><b>${ok?'Giusto.':'Non proprio.'}</b> ${expl}</div><button class="ip-go" id="ipN">Avanti →</button>`;box_().querySelector('#ipN').onclick=step})};
 const step=()=>{ph++;
  if(ph===1){put(head+`<h2 style="margin-top:16px">1. Quanti m² sono?</h2><div class="ip-card"><input class="ip-search" id="ipQ" inputmode="decimal" placeholder="m²" style="margin:0"></div><button class="ip-go" id="ipC">Controlla</button><div id="ipE"></div>`);
   const B=box_();B.querySelector('#ipQ').focus();B.querySelector('#ipC').onclick=function(){if(this.dataset.d){step();return}const v=parseFloat(String(B.querySelector('#ipQ').value).replace(',','.'));const ok=isFinite(v)&&Math.abs(v-q)/q<=.05;if(ok)pts+=10;else err++;
    this.dataset.d=1;this.textContent='Avanti →';B.querySelector('#ipE').innerHTML=`<div class="ip-exp"><b>${ok?'Giusto':'Sono '+String(q).replace('.',',')+' m²'}.</b> ${esc(sc.how(d))}</div>`}}
  else if(ph===2)choice('2. Quanti giorni ci mettete, in due (8 ore al giorno)?',shuffle([...new Set([days,days*2,days+.5,days+1].map(x=>Math.round(x*2)/2))].slice(0,3)),days,v=>String(v).replace('.',',')+(v===1?' giorno':' giorni'),
   `Ore stimate: ${String(Math.round(hrs*10)/10).replace('.',',')} (${String(R.lab.hs).replace('.',',')} h/m² specializzato${R.lab.hc?' + '+String(R.lab.hc).replace('.',',')+' h/m² comune':''} × ${String(R.q).replace('.',',')} m²). In due persone fanno 16 ore al giorno. Asciugature e attese sono a parte: nel frattempo la squadra va su un altro lavoro.`,10)
  else if(ph===3)choice('3. Quanto spendi di materiale?',opts(mat,r5),mat,v=>eur(v),
   `<ul style="margin:6px 0 0;padding-left:18px">${R.mats.map(m=>`<li>${esc(m.n)}: ${esc(m.lab)} a ${eur(m.p,m.p<10)}/${esc(m.um)} → ${eur(m.tot)}</li>`).join('')}${R.ex.filter(x=>x.tot>0).map(x=>`<li>${esc(x.n)} → ${eur(x.tot)}</li>`).join('')}</ul>`,10)
  else if(ph===4){const lo=price*.3,hi=price*3,toV=x=>lo*Math.pow(hi/lo,x/1000),toX=v=>Math.round(Math.log(v/lo)/Math.log(hi/lo)*1000);
   put(head+`<h2 style="margin-top:16px">4. Che prezzo dai al cliente?</h2><div class="ip-card ip-guess"><div class="sub">Tutto compreso, IVA esclusa</div><output id="ipO"></output><input type="range" min="0" max="1000" value="${toX(price*(.6+Math.random()*.8))}" id="ipR" aria-label="Il tuo prezzo"><div id="ipG"></div></div><button class="ip-go" id="ipC">Conferma</button>`);
   const B=box_(),rr=B.querySelector('#ipR'),o=B.querySelector('#ipO'),upd=()=>{o.textContent=eur(r5(toV(+rr.value)))};rr.oninput=upd;upd();
   B.querySelector('#ipC').onclick=function(){if(this.dataset.d){calls.push({d:today(),j:job.id,e:Math.round(this._e)});S.set('calls',calls);next(pts);return}
    const g=r5(toV(+rr.value)),e=(g-price)/price*100,ae=Math.abs(e),pp=ae<=10?20:ae<=25?12:ae<=50?5:1;pts+=pp;this._e=e;this.dataset.d=1;this.textContent='Avanti →';rr.disabled=true;
    B.querySelector('#ipG').innerHTML=`<div class="ip-meter"><i style="width:${Math.max(4,100-ae)}%"></i></div><p style="margin:10px 0 0"><b>Prezzo giusto circa ${eur(r5(price))}</b> (${eur(R.unit,1)}/m²) · tu ${e>0?'+':''}${Math.round(e)}%</p>
    <div class="ip-row"><div>Materiali e consumi</div><div class="pr">${eur(R.mt+R.et)}</div></div><div class="ip-row"><div>Manodopera</div><div class="pr">${eur(R.lab.tot)}</div></div><div class="ip-row"><div>Spese generali ${G.sg}%</div><div class="pr">${eur(R.sg)}</div></div><div class="ip-row"><div>Utile ${G.ut}%</div><div class="pr">${eur(R.ut)}</div></div>
    ${papa?`<p class="sub" style="margin:8px 0 0">📒 Nel listino di papà: <b>${papa.r?esc(papa.r):eur(papa.p,papa.p<10)} ${esc(papa.u)}</b> (${esc(papa.f)})${!papa.r&&/m²|mq/i.test(papa.u)?` → per ${String(q).replace('.',',')} m² circa ${eur(r5(papa.p*q))}`:''}.</p>`:''}
    <p class="sub" style="margin:6px 0 0">Ore e consumi sono stime di partenza: correggile con papà in “Quanto costa un lavoro”.</p>`}}};
 step()};
const callFor=m=>{const L=window.IMPCH||[];if(!L.length)return null;const rel={2:['pitt','into','posap'],4:['posap','dem','mass','tram'],7:['facc','ripr','guaina'],9:['guaina'],10:['tram','into','cart','pitt'],11:['ripr','blocch']}[m]||[];
 const pool=L.filter(c=>rel.includes(c.job));return shuffle(pool.length&&Math.random()<.7?pool:L)[0]};

/* passo: metti in ordine (tocca le fasi nell'ordine giusto) */
const orderStep=(lab,title,items,key)=>next=>{const it=items.slice(),pool=shuffle(it.map((t,j)=>j));let k=0,err=0;
 put(`<div class="ip-lab">${esc(lab)}</div><h1 class="ip-t">${esc(title)}</h1><p class="sub">Tocca le fasi nell’ordine in cui si fanno in cantiere.</p><ol class="ip-got"></ol><div class="ip-pool">${pool.map(j=>`<button data-j="${j}">${esc(it[j])}</button>`).join('')}</div><div id="ipE"></div>`);
 const B=box_();B.querySelectorAll('.ip-pool button').forEach(b=>b.onclick=()=>{const j=+b.dataset.j;
  if(j!==k){err++;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');return}
  B.querySelector('.ip-got').insertAdjacentHTML('beforeend',`<li>${esc(it[j])}</li>`);b.remove();k++;
  B.querySelectorAll('.ip-pool button').forEach(x=>x.classList.remove('no'));
  if(k===it.length){const pts=Math.max(3,15-err*3);res(key,err<=1);
   B.querySelector('#ipE').innerHTML=`<div class="ip-exp"><b>${err===0?'Perfetto, nessun errore.':err===1?'Bene: un solo errore.':err+' errori.'}</b> ${err>1?'Te la ripropongo nel ripasso.':'Questo è l’ordine del cantiere.'}</div><button class="ip-go" id="ipN">Avanti →</button>`;
   B.querySelector('#ipN').onclick=()=>next(pts)}})};
function orderMix(n){const a=Object.keys(D.C).map(id=>()=>orderStep('Metti in ordine',D.C[id].t,D.C[id].how,'H|'+id));
 const b=MM.R.map(r=>()=>orderStep('Metti in ordine',r.t,r.fasi,'F|'+r.id));
 const c=Object.entries(MM.S).map(([id,s])=>()=>orderStep('Metti in ordine',s.t,s.layers.map(l=>l.n),null));
 return shuffle([...a,...b,...c]).slice(0,n).map(f=>f())}

/* passo: cosa compri? */
const matStep=(r,lab,key)=>next=>{const opts=shuffle([{t:r.q.ok[0],w:r.q.ok[1],ok:1},...r.q.no.map(x=>({t:x[0],w:x[1],ok:0}))]);
 put(`<div class="ip-lab">${esc(lab)}</div><h1 class="ip-t">${esc(r.q.q)}</h1><div class="ip-see"><b>Il problema.</b> ${esc(r.see)}</div><div class="ip-opts">${opts.map((o,j)=>`<button class="ip-opt" data-j="${j}">${esc(o.t)}</button>`).join('')}</div><div id="ipE"></div>`);
 let a=false;const B=box_();B.querySelectorAll('.ip-opt').forEach(b=>b.onclick=()=>{if(a)return;a=true;const o=opts[+b.dataset.j],ok=!!o.ok;
  B.querySelectorAll('.ip-opt').forEach(x=>{if(opts[+x.dataset.j].ok)x.classList.add('ok')});if(!ok)b.classList.add('no');
  B.querySelector('#ipE').innerHTML=`<h2 style="margin-top:18px">${ok?'Giusto. Ecco perché':'Non proprio. Ecco perché'}</h2><ul class="ip-why">${opts.map(o=>`<li class="${o.ok?'ok':''}"><b>${esc(o.t)}</b>${esc(o.w)}</li>`).join('')}</ul>
  <div class="ip-warn"><b>L’errore da evitare.</b> ${esc(r.err)}</div>${finHTML(ok)}`;
  bindFin(B,ok,key,15,3,next)})};

/* ---------- disegni a strati ---------- */
const lum=h=>{const n=parseInt(h.slice(1),16);return(0.299*(n>>16)+0.587*(n>>8&255)+0.114*(n&255))/255};
const PATS=`<defs>
<pattern id="pcls" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M4 6l4-2 1 4zM14 14l5-1-2 4z" fill="#0002"/><circle cx="16" cy="5" r="1.6" fill="#0002"/><circle cx="6" cy="17" r="1.2" fill="#0002"/></pattern>
<pattern id="pdots" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#0002"/><circle cx="7" cy="7" r=".8" fill="#0002"/></pattern>
<pattern id="ptiles" width="34" height="40" patternUnits="userSpaceOnUse"><path d="M33 0v40" stroke="#fff8" stroke-width="2"/></pattern>
<pattern id="pbrick" width="30" height="16" patternUnits="userSpaceOnUse"><path d="M0 8h30M0 16h30M15 0v8M0 8v8M30 8v8" stroke="#fff6" stroke-width="1.5"/></pattern>
<pattern id="prust" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v8" stroke="#0003" stroke-width="3"/></pattern>
<pattern id="pwood" width="40" height="8" patternUnits="userSpaceOnUse"><path d="M0 4q10-3 20 0t20 0" stroke="#0002" fill="none"/></pattern></defs>`;
function dgSVG(d,n,sel,fresh){const L=d.layers,H=38,W=340,top=6,h=L.length*H+top*2;
 let g='';for(let k=0;k<n;k++){const l=L[k],y=top+(L.length-1-k)*H,dark=lum(l.c)<.55;
  g+=`<g class="ly${k===fresh?' new':''}" data-k="${k}" role="button" tabindex="0" aria-label="${esc(l.n)}"><rect x="6" y="${y}" width="${W-12}" height="${H-2}" rx="6" fill="${l.c}" ${k===sel?'stroke="#2d2b3a" stroke-width="3"':''}/>${l.pat?`<rect x="6" y="${y}" width="${W-12}" height="${H-2}" rx="6" fill="url(#p${l.pat})"/>`:''}
  <text x="18" y="${y+H/2+4}" font-family="Nunito,system-ui,sans-serif" font-weight="800" font-size="14" fill="${dark?'#fff':'#2d2b3a'}">${k+1}. ${esc(l.n)}</text></g>`}
 return `<svg viewBox="0 0 ${W} ${h}" role="img" aria-label="${esc(d.t)}: schema a strati">${PATS}${g}</svg>`}
/* passo: monta il disegno strato per strato */
const diagStep=(id,lab)=>next=>{const d=MM.S[id];if(!d){next(0);return}let n=0,sel=-1;
 const draw=fresh=>{put(`<div class="ip-lab">${esc(lab)}</div><h1 class="ip-t">${esc(d.t)}</h1><div class="ip-dg">${dgSVG(d,n,sel,fresh)}<div class="fs">Schema fuori scala, senza misure: conta l’ordine degli strati</div></div>
  <div class="ip-info">${sel>=0?`<b>${esc(d.layers[sel].n)}</b>${esc(d.layers[sel].txt)}`:n?'<span class="sub">Tocca uno strato per leggere a cosa serve.</span>':'<span class="sub">Si parte dal basso. Tocca “Metti il primo strato”.</span>'}</div>
  ${n<d.layers.length?`<button class="ip-go" id="ipAdd">${n?'Metti lo strato successivo':'Metti il primo strato'} (${n+1}/${d.layers.length})</button>`:`<button class="ip-go" id="ipN">Avanti →</button>`}`);
  const B=box_();B.querySelectorAll('.ly').forEach(g=>{const f=()=>{sel=+g.dataset.k;draw()};g.onclick=f;g.onkeydown=e=>{if(e.key==='Enter')f()}});
  const a=B.querySelector('#ipAdd');if(a)a.onclick=()=>{sel=n;n++;draw(sel)};const nx=B.querySelector('#ipN');if(nx)nx.onclick=()=>next(8)};
 draw()};
function disMenu(){overlay('Disegni');prog(0);
 put(`<div class="ip-lab">Disegni a strati</div><h1 class="ip-t">Com’è fatto, dentro</h1><p class="sub">Monta ogni sezione strato per strato, poi prova a rimetterla in ordine da solo.</p>${Object.entries(MM.S).map(([id,s])=>`<button class="ip-pt" data-d="${id}"><b>${esc(s.t)}</b><small>${s.layers.length} strati</small></button>`).join('')}`);
 box_().onclick=e=>{const b=e.target.closest('[data-d]');if(!b)return;box_().onclick=null;const id=b.dataset.d,s=MM.S[id];
  runSteps('Disegni',[diagStep(id,'Disegni a strati'),orderStep('Disegni a strati','Ora rimetti in ordine gli strati, dal basso',s.layers.map(l=>l.n),null)])}}

/* ---------- prontuario ---------- */
const TAG={p:'nei preventivi di papà',a:'nei capitolati dell’archivio',m:'in commercio'};
function prontuario(){overlay('Prontuario');prog(0);let q='';
 const list=()=>{const ql=q.toLowerCase(),rs=MM.R.filter(r=>!ql||(r.t+' '+r.c+' '+r.see+' '+r.mat.map(m=>m.n+' '+m.es.map(e=>e[0]).join(' ')).join(' ')).toLowerCase().includes(ql)),cats=[...new Set(rs.map(r=>r.c))];
  box_().querySelector('#ipList').innerHTML=cats.map(c=>`<div class="ip-cat">${esc(c)}</div>`+rs.filter(r=>r.c===c).map(r=>`<button class="ip-pt" data-r="${r.id}"><b>${esc(r.t)}</b><small>${esc(r.mat.map(m=>m.n.split(' (')[0]).join(' · '))}</small></button>`).join('')).join('')||'<p class="sub">Nessun problema trovato.</p>'};
 const home=()=>{put(`<div class="ip-lab">Prontuario</div><h1 class="ip-t">Che problema hai davanti?</h1><p class="sub">Per ogni problema: perché succede, cosa compri, quanto ne serve, in che ordine e l’errore da evitare.</p>
  <input class="ip-search" type="search" placeholder="Cerca: balcone, muffa, Mapelastic…" aria-label="Cerca nel prontuario" value="${esc(q)}"><div id="ipList"></div>`);
  const B=box_();B.querySelector('.ip-search').oninput=e=>{q=e.target.value;list()};list();
  B.onclick=e=>{const b=e.target.closest('[data-r]');if(b){B.onclick=null;detail(RB(b.dataset.r))}}};
 const detail=r=>{const price=r.pr.map(id=>D.P.find(p=>p.id===id)).filter(Boolean);
  put(`<button class="ip-mini" id="ipBack">‹ Tutti i problemi</button><div class="ip-lab">${esc(r.c)}</div><h1 class="ip-t">${esc(r.t)}</h1>
  <div class="ip-see"><b>Come lo riconosci.</b> ${esc(r.see)}${window.IMPS?`<div>${IMPS.fotoLink(r.t+' edilizia','Vedi foto del problema')}</div>`:''}</div>
  <div class="ip-sec">Perché succede</div><div class="ip-card" style="font-size:16px">${esc(r.why)}</div>
  <div class="ip-sec">Cosa compri</div>
  ${r.mat.map(m=>`<div class="ip-mat"><h3>${(window.IMPS?IMPS.link(m.n):esc(m.n))}</h3><p>${esc(m.r)}</p><div>${window.IMPS?IMPS.fotoLink(m.n.split(" (")[0]+" edilizia",'Vedi foto'):''}</div><div class="ip-tags">${m.es.map(e=>`<span class="ip-tag ${e[1]}">${esc(e[0])} <em>· ${TAG[e[1]]}</em></span>`).join('')}</div>${m.cons?`<div class="ip-cons"><b>Quanto ne serve:</b> ${esc(m.cons)}<small>Fonte: ${esc(m.src)}. Indicativo: controlla la scheda del prodotto che compri.</small></div>`:''}</div>`).join('')}
  ${r.dis&&MM.S[r.dis]?`<div class="ip-sec">Il disegno</div><div class="ip-dg">${dgSVG(MM.S[r.dis],MM.S[r.dis].layers.length,-1)}<div class="fs">Schema fuori scala, senza misure</div></div><div class="ip-info" id="ipInf"><span class="sub">Tocca uno strato.</span></div>`:''}
  <div class="ip-sec">In che ordine</div><div class="ip-card" style="font-size:16px"><ol class="ip-how" style="margin:0">${r.fasi.map(f=>`<li>${esc(f)}</li>`).join('')}</ol></div>
  <div class="ip-sec">Tempi</div><div class="ip-card" style="font-size:16px">${esc(r.tempi)}</div>
  <div class="ip-warn"><b>L’errore da evitare.</b> ${esc(r.err)}</div>
  ${price.length?`<div class="ip-sec">I prezzi di papà</div>${price.map(p=>`<div class="ip-row"><div>${esc(p.v)}<small>${esc(p.f)}</small></div><div class="pr">${p.r?esc(p.r):eur(p.p,p.p<10)}<small>${esc(p.u)}</small></div></div>`).join('')}`:''}
  ${askHTML()}
  <button class="ip-go" id="ipTry">Mettiti alla prova →</button>`);
  const B=box_();bindAsk(B,r.t);B.querySelector('#ipBack').onclick=home;
  B.querySelectorAll('.ly').forEach(g=>g.onclick=()=>{const l=MM.S[r.dis].layers[+g.dataset.k];B.querySelector('#ipInf').innerHTML=`<b>${esc(l.n)}</b>${esc(l.txt)}`});
  B.querySelector('#ipTry').onclick=()=>runSteps('Prontuario',[matStep(r,'Cosa compri?','R|'+r.id),orderStep(r.t,'Metti in ordine le fasi',r.fasi,'F|'+r.id)])};
 home()}

/* ---------- domande per papà ---------- */
function askMenu(){overlay('Domande');prog(0);let tab=ask.length?'mie':'sugg',open=-1;
 const has=t=>ask.some(a=>a.t===t);
 const draw=()=>{const da=ask.filter(a=>!a.ok).length;
  put(`<div class="ip-lab">Domande per papà</div><h1 class="ip-t">Quello che non è scritto da nessuna parte</h1><p class="sub">Fai le domande in cantiere o a cena, e scrivi la sua risposta: resta qui, per sempre. Ogni risposta scritta vale 10 punti.</p>
  <div class="ip-seg"><button data-tab="mie" class="${tab==='mie'?'on':''}">Le mie (${da} da fare)</button><button data-tab="sugg" class="${tab==='sugg'?'on':''}">Suggerite</button></div>
  ${tab==='sugg'?(window.IMPM.AQ||[]).map(g=>`<div class="ip-cat">${esc(g.t)}</div>${g.q.map(([q,w])=>`<div class="ip-q${has(q)?' done':''}"><div style="flex:1"><span style="text-decoration:none;color:var(--ink)">${esc(q)}</span><small>${esc(w)}</small></div><button class="ck add" data-add="${esc(q)}" data-g="${esc(g.t)}" aria-label="${has(q)?'Già aggiunta':'Aggiungi'}" style="${has(q)?'':'background:var(--ocra);border-color:var(--ocra)'}">${has(q)?'✓':'+'}</button></div>`).join('')}`).join(''):
  `<div class="ip-ask"><input id="ipNew" placeholder="Scrivi una domanda tua" aria-label="Nuova domanda"><button id="ipSave">Salva</button></div>
  ${ask.length?ask.map((a,i)=>`<div class="ip-q${a.ok?' done':''}" style="flex-wrap:wrap"><button class="ck" data-ck="${i}" aria-label="Scrivi la risposta">${a.ok?'✓':''}</button><div style="flex:1" data-op="${i}"><span style="${a.ok?'text-decoration:none;color:var(--ink)':''}">${esc(a.t)}</span><small>${a.f?esc(a.f)+' · ':''}${esc(a.d.split('-').reverse().join('/'))}${a.r?'':' · tocca per scrivere la risposta'}</small>${a.r&&open!==i?`<div class="ip-cons" style="margin-top:6px"><b>Papà:</b> ${esc(a.r)}</div>`:''}</div><button class="del" data-del="${i}" aria-label="Elimina">✕</button>
   ${open===i?`<div style="flex-basis:100%"><textarea class="ip-search" style="border-radius:16px;min-height:96px" data-ans="${i}" placeholder="Cosa ti ha risposto papà?">${esc(a.r||'')}</textarea><button class="ip-go" data-sv="${i}" style="margin-top:8px">Salva la risposta</button></div>`:''}</div>`).join(''):'<p class="sub" style="margin-top:14px">Nessuna domanda: guarda le “Suggerite”.</p>'}
  ${da?'<button class="ip-go sec" id="ipCp">Copia le domande da fare</button>':''}${ask.some(a=>a.r)?'<button class="ghost" id="ipCpR">Copia domande e risposte</button>':''}`}`);
  const B=box_();
  B.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;open=-1;draw()});
  B.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{if(has(b.dataset.add))return;addAsk(b.dataset.add,b.dataset.g);draw()});
  const nw=B.querySelector('#ipNew');if(nw){const sv=()=>{if(addAsk(nw.value,''))draw()};B.querySelector('#ipSave').onclick=sv;nw.onkeydown=e=>{if(e.key==='Enter')sv()}}
  B.querySelectorAll('[data-ck],[data-op]').forEach(b=>b.onclick=()=>{const i=+(b.dataset.ck??b.dataset.op);open=open===i?-1:i;draw();const t=B.querySelector('[data-ans]');t&&t.focus()});
  B.querySelectorAll('[data-sv]').forEach(b=>b.onclick=()=>{const i=+b.dataset.sv,a=ask[i],v=B.querySelector('[data-ans]').value.trim();const was=a.ok;a.r=v;a.ok=v?1:0;if(v&&!was){gain(10);mark();toastI('Risposta salvata · +10 punti')}S.set('ask',ask);open=-1;draw()});
  B.querySelectorAll('[data-del]').forEach(b=>b.onclick=e=>{e.stopPropagation();ask.splice(+b.dataset.del,1);S.set('ask',ask);open=-1;draw()});
  const cp=B.querySelector('#ipCp');if(cp)cp.onclick=()=>copyT('Domande per papà:\n'+ask.filter(a=>!a.ok).map(a=>'- '+a.t).join('\n'),'Domande copiate');
  const cr=B.querySelector('#ipCpR');if(cr)cr.onclick=()=>copyT(ask.filter(a=>a.r).map(a=>'D: '+a.t+'\nPapà: '+a.r).join('\n\n'),'Risposte copiate')};
 draw()}
async function copyT(t,m){try{await navigator.clipboard.writeText(t);toastI(m)}catch(e){toastI('Copia non riuscita')}}

/* ---------- sessione serale ---------- */
function session(i){if(i<0){runSteps('Ripasso',[...reviewSteps(10),...[callFor(),callFor()].filter(Boolean).map(c=>callStep(c,'Ripasso · Ti chiamano per un lavoro')),...docSteps(null,3),...flashSteps(6),...shuffle(MM.R).slice(0,3).map(r=>matStep(r,'Cosa compri?','R|'+r.id)),...guessSteps(3),...caseSteps(shuffle(Object.keys(D.C))[0])]);return}
 const l=D.L[i],lab=`Lezione ${posOf(i)}`;
 const mats=shuffle(MM.R.filter(r=>r.m===l.m)),pick=(mats.length?mats:shuffle(MM.R)).slice(0,2);
 const ctx={ok:[],skip:false},nq=l.quiz.length;
 const intro=next=>{put(`<div class="ip-lab">${esc(lab)}</div><h1 class="ip-t">${esc(l.t)}</h1><div class="ip-card">Prima di leggere, rispondi a ${nq} domande.<p>Se le sai già tutte, e ne sei sicuro, puoi <b>saltare la teoria</b> e passare ai materiali e al cantiere. Se no, leggi le schede e dopo rifai solo quelle sbagliate.</p></div><button class="ip-go" id="ipN">Vediamo cosa so →</button>`);box_().querySelector('#ipN').onclick=()=>next(0)};
 const pre=l.quiz.map((q,j)=>quizStep(lab+' · Cosa sai già? '+(j+1)+'/'+nq,q,'L|'+i+'|'+j,(ok,s)=>{ctx.ok[j]=ok&&s}));
 const decide=next=>{const n=ctx.ok.filter(Boolean).length;if(n<nq){next(0);return}
  put(`<div class="ip-done"><i>★</i></div><h1 class="ip-t" style="text-align:center">Questa la sai già</h1><p class="sub" style="text-align:center">${nq} su ${nq}, e sicuro. Puoi saltare la teoria e risparmiare circa 15 minuti.</p><button class="ip-go" id="ipSk">Salta la teoria →</button><button class="ghost" id="ipRd">Leggila comunque</button>`);
  box_().querySelector('#ipSk').onclick=()=>{ctx.skip=true;next(20)};box_().querySelector('#ipRd').onclick=()=>next(0)};
 const extra=(window.IMPB&&window.IMPB.lcards)?window.IMPB.lcards(i):[],allc=[...l.cards,...(window.IMPS&&IMPS[i]?[{h:'💶 Dove sono i soldi',b:IMPS[i]}]:[]),...extra],nb=l.cards.length;
 const theory=[...allc.map((c,j)=>next=>{if(ctx.skip&&j<nb){next(0);return}cardStep(lab,l,c,j,allc.length)(next)}),...(MM.LD[i]?[next=>{if(ctx.skip){next(0);return}diagStep(MM.LD[i],lab+' · il disegno')(next)}]:[])];
 const again=l.quiz.map((q,j)=>next=>{if(ctx.ok[j]){next(0);return}quizStep(lab+' · ora che hai letto',q,'L|'+i+'|'+j)(next)});
 const core=[intro,...pre,decide,...theory,...again,...(l.biz?[]:[...pick.map(r=>matStep(r,lab+' · Cosa compri?','R|'+r.id)),...caseSteps(l.cs)]),seqStep(()=>docSteps(l.m,3,lab+' · Documenti e pratiche'))];
 const saved=S.get('res_L'+i,null);
 if(saved&&!session._go){overlay(lab);prog(saved.c/core.length);put(`<div class="ip-lab">${esc(lab)}</div><h1 class="ip-t">Riprendi da dove eri?</h1><div class="ip-card">Avevi fatto <b>${saved.c} passi su ${core.length}</b> di “${esc(l.t)}”. Riparti esattamente da lì, senza rifare quello che hai già fatto.</div><button class="ip-go" id="ipRes">Riprendi →</button><button class="ghost" id="ipNew">Ricomincia da capo</button>`);
  box_().querySelector('#ipRes').onclick=()=>{if(saved.ctx){ctx.ok=saved.ctx.ok||[];ctx.skip=!!saved.ctx.skip}run(core,{start:Math.min(saved.c,core.length-1),score:saved.score||0,off:0})};
  box_().querySelector('#ipNew').onclick=()=>{localStorage.removeItem('imp_res_L'+i);session._go=1;session(i);session._go=0};return}
 const cs=callFor(l.m),head=[...reviewSteps(6),...(cs?[callStep(cs,lab+' · Ti chiamano per un lavoro')]:[]),...shuffle(A.M.filter(m=>m.n>=3)).slice(0,2).map((m,k)=>guessStep(paidP(m),k,2)),...flashSteps(3)];
 run([...head,...core],{off:head.length});
 function run(steps,o){runSteps(lab,steps,endL,Object.assign({key:'L'+i,ctx:()=>({ok:ctx.ok,skip:ctx.skip})},o))}
 function endL(score){
if(!done.includes(i)){done.push(i);S.set('done',done)}const before=lvl().i;gain(score+20);mark();const lv=lvl();
  put(`<div class="ip-done"><i>✓</i></div><h1 class="ip-t" style="text-align:center">Lezione ${posOf(i)} completata</h1><p class="sub" style="text-align:center">+${score+20} punti${lv.i>before?' · Promosso a '+lv.n+'!':''}</p>
  <div class="card" style="margin-top:14px"><b>Compito per domani</b><p class="sub" style="margin:6px 0 0">Racconta a papà cosa hai imparato su “${esc(l.t)}” e chiedigli un esempio di un suo cantiere.</p>${askHTML()}</div>
  ${Object.keys(rev).length?`<p class="sub" style="text-align:center;margin-top:12px">Nel ripasso ci sono ${Object.keys(rev).length} domande: tornano nei prossimi giorni.</p>`:''}<button class="ip-go" id="ipEnd">Chiudi</button>`);
  bindAsk(box_(),l.t);box_().querySelector('#ipEnd').onclick=()=>{close();render();if(lv.i>before)toastI('Promosso a '+lv.n+'!')}}}

/* ---------- menu modulo ---------- */
function modMenu(id){const m=D.M.find(x=>x.id===id);overlay(m.t);prog(0);
 put(`<div class="ip-lab">Modulo ${m.id}</div><h1 class="ip-t">${esc(m.t)}</h1><p class="sub">${esc(m.d)}</p><div class="card" style="margin-top:12px">${m.ls.map(j=>[D.L[j],j]).map(([l,j])=>`<button class="ip-ll" data-l="${j}"><span>${posOf(j)}. ${esc(l.t)}</span><em class="${done.includes(j)?'ok':''}">${done.includes(j)?'fatta ✓':'apri ›'}</em></button>`).join('')}</div>`);
 box_().onclick=e=>{const b=e.target.closest('[data-l]');if(b){box_().onclick=null;session(+b.dataset.l)}}}
function caseMenu(){overlay('Sopralluogo');prog(0);put(`<div class="ip-lab">Sopralluogo</div><h1 class="ip-t">Dal problema che vedi all’intervento e al prezzo</h1><div class="card">${Object.entries(D.C).map(([k,c])=>`<button class="ip-ll" data-c="${k}"><span>${esc(c.t)}</span><em>›</em></button>`).join('')}</div>`);
 box_().onclick=e=>{const b=e.target.closest('[data-c]');if(b){box_().onclick=null;runSteps('Sopralluogo',caseSteps(b.dataset.c))}}}

/* ---------- preventivo ---------- */
function prevMenu(){overlay('Preventivo');prog(0);
 put(`<div class="ip-lab">Fai un preventivo</div><h1 class="ip-t">Scegli un modello</h1><button class="ip-go" id="pvFromPrev" style="background:#2d2b3a;color:#fff;margin:6px 0 10px;width:100%">📝 Per un cliente vero: Nuovo preventivo →</button><p class="sub">Qui ti alleni: le voci sono scritte come le scrive papà, con prezzi di partenza ricavati dai suoi lavori. Cambia quantità e prezzi, poi copia il testo.</p>
 <div class="card" style="margin-top:12px">${D.T.map(t=>`<button class="ip-ll" data-p="${t.id}"><span>${esc(t.n)}</span><em>${drafts[t.id]?'bozza salvata ›':'›'}</em></button>`).join('')}</div>`);
 box_().onclick=e=>{if(e.target.closest('#pvFromPrev')){close();act('pv');return}const b=e.target.closest('[data-p]');if(b){box_().onclick=null;editor(b.dataset.p)}}}
function editor(id){const T=D.T.find(t=>t.id===id);let P=drafts[id]||{cli:'',ind:'',iva:10,acc:30,v:T.v.map(x=>({...x}))};
 const save=()=>{drafts[id]=P;S.set('drafts',drafts)};
 const tot=()=>P.v.reduce((a,x)=>a+(+x.q||0)*(+x.p||0),0);
 const text=()=>{const t=tot(),iva=t*P.iva/100,d=new Date();
  return `${P.cli||'Sig. …'}\n${P.ind||'Via …'}\n\nIMPRESA SOLLA SAS\n\nOggetto: ${T.ogg}\n\n`+P.v.map((x,i)=>`(${i+1}) ${x.t}\n     ${x.u==='a corpo'?'A CORPO':(String(x.q).replace('.',',')+' '+x.u+' × '+eur(x.p,1))} = ${eur((+x.q||0)*(+x.p||0),1)}`).join('\n\n')+
  `\n\nI LAVORI SONO STATI QUANTIFICATI A CORPO ${eur(t,1)} + IVA ${P.iva}% (${eur(iva,1)}) = TOTALE ${eur(t+iva,1)}\n\nI lavori sono compresi di materiale, manodopera e attrezzatura per eseguirli a regola d’arte.\nPagamenti: ${P.acc}% all’inizio dei lavori, ${100-P.acc-30}% a metà lavori, 30% a fine lavori.\nSono escluse le pratiche comunali e quanto non indicato nelle voci.\nValidità del preventivo: 30 giorni dal ${d.toLocaleDateString('it-IT')}.\n\nGARANZIE\nL’impresa è tenuta alle garanzie per le difformità e i vizi dell’opera a mente delle norme del Codice Civile in materia d’appalto.\n\nFirma per accettazione ______________________`};
 const draw=()=>{const t=tot(),iva=t*P.iva/100;
  put(`<div class="ip-lab">Preventivo · ${esc(T.n)}</div><h1 class="ip-t">Le voci</h1>
  <div class="ip-f"><label for="ipCli">Cliente</label><input id="ipCli" value="${esc(P.cli)}" placeholder="Sig. Mario Rossi"><label for="ipInd">Indirizzo del cantiere</label><input id="ipInd" value="${esc(P.ind)}" placeholder="Via Roma 1, Cagliari"></div>
  ${P.v.map((x,i)=>`<div class="ip-v"><p>(${i+1}) ${esc(x.t)}</p><div class="r"><div><input inputmode="decimal" data-i="${i}" data-k="q" value="${x.q}" aria-label="Quantità"><div class="u">${esc(x.u)}</div></div><div><input inputmode="decimal" data-i="${i}" data-k="p" value="${x.p}" aria-label="Prezzo unitario"><div class="u">€ unitario</div></div><div class="imp" data-o="${i}">${eur((+x.q||0)*(+x.p||0))}</div><button class="del" data-del="${i}" aria-label="Togli voce">✕</button></div></div>`).join('')}
  <div class="ip-f" style="margin-top:12px"><label for="ipAdd">Aggiungi una voce</label><textarea id="ipAdd" rows="2" placeholder="Fornitura e messa in opera di …"></textarea><button class="ip-go sec" id="ipAddB" style="margin-top:0">+ Aggiungi voce</button>
  <label for="ipIva">IVA</label><select id="ipIva"><option value="10" ${P.iva==10?'selected':''}>10% — lavori su abitazioni</option><option value="22" ${P.iva==22?'selected':''}>22% — negozi, uffici, altri casi</option><option value="4" ${P.iva==4?'selected':''}>4% — costruzione prima casa</option></select></div>
  <div class="ip-tot"><div><span>Imponibile</span><b id="ipT">${eur(t)}</b></div><div><span>IVA ${P.iva}%</span><span id="ipI">${eur(iva)}</span></div><div><span>Totale</span><span id="ipTT">${eur(t+iva)}</span></div><div><span>Acconto ${P.acc}%</span><span id="ipAc">${eur((t+iva)*P.acc/100)}</span></div></div>
  <button class="ip-go" id="ipCopy">Copia il testo del preventivo</button><button class="ghost" id="ipShow">Mostra il testo</button><div id="ipOut"></div>
  <button class="ghost" id="ipReset">Ricomincia dal modello</button>`);
  const B=box_();
  B.querySelectorAll('.ip-v input').forEach(inp=>inp.oninput=()=>{const i=+inp.dataset.i;P.v[i][inp.dataset.k]=parseFloat(inp.value.replace(',','.'))||0;save();
   B.querySelector(`[data-o="${i}"]`).textContent=eur((+P.v[i].q||0)*(+P.v[i].p||0));const t=tot(),iva=t*P.iva/100;
   B.querySelector('#ipT').textContent=eur(t);B.querySelector('#ipI').textContent=eur(iva);B.querySelector('#ipTT').textContent=eur(t+iva);B.querySelector('#ipAc').textContent=eur((t+iva)*P.acc/100)});
  B.querySelector('#ipCli').oninput=e=>{P.cli=e.target.value;save()};B.querySelector('#ipInd').oninput=e=>{P.ind=e.target.value;save()};
  B.querySelector('#ipIva').onchange=e=>{P.iva=+e.target.value;save();draw()};
  B.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{P.v.splice(+b.dataset.del,1);save();draw()});
  B.querySelector('#ipAddB').onclick=()=>{const v=B.querySelector('#ipAdd').value.trim();if(!v)return;P.v.push({t:v,u:'a corpo',q:1,p:0});save();draw()};
  B.querySelector('#ipShow').onclick=()=>{B.querySelector('#ipOut').innerHTML=`<div class="ip-out">${esc(text())}</div>`};
  B.querySelector('#ipCopy').onclick=async()=>{try{await navigator.clipboard.writeText(text());toastI('Preventivo copiato')}catch(e){B.querySelector('#ipOut').innerHTML=`<div class="ip-out">${esc(text())}</div>`;toastI('Selezionalo e copialo a mano')}gain(15)};
  B.querySelector('#ipReset').onclick=()=>{P={cli:P.cli,ind:P.ind,iva:10,acc:30,v:T.v.map(x=>({...x}))};save();draw()}};
 draw()}

/* ---------- listino e glossario ---------- */
function listino(){overlay('Listino');prog(0);let tab='p',q='';
 const draw=()=>{const ql=q.toLowerCase();let body='';
  if(tab==='p'){const rows=D.P.filter(p=>!ql||(p.v+' '+p.c+' '+p.f).toLowerCase().includes(ql));const cats=[...new Set(rows.map(p=>p.c))];
   const old=p=>{const y=(String(p.f).match(/20\d\d/g)||[]).map(Number);return y.length&&Math.max(...y)<2022?Math.max(...y):0};
   body=`<p class="sub" style="margin-top:10px">⚠️ = prezzo fermo a prima del 2022: dalle fatture, dal 2023 la malta è salita del 16% e la sabbia fine di circa un quarto. Prima di usarlo in un preventivo, aggiornalo con papà.</p>`+cats.map(c=>`<div class="ip-cat">${esc(c)}</div>`+rows.filter(p=>p.c===c).map(p=>`<div class="ip-row"><div>${esc(p.v)}<small>${old(p)?'⚠️ ':''}${esc(p.f)}</small></div><div class="pr">${p.r?esc(p.r):eur(p.p,p.p<10)}<small>${esc(p.u)}</small></div></div>`).join('')).join('')||'<p class="sub">Nessun prezzo trovato.</p>'}
  else body=D.G.filter(g=>!ql||(g[0]+' '+g[1]).toLowerCase().includes(ql)).map(g=>`<div class="ip-row"><div><b>${esc(g[0])}</b><small style="font-size:14px;color:var(--ink);font-weight:500;margin-top:4px">${esc(g[1])}</small></div></div>`).join('')||'<p class="sub">Nessuna parola trovata.</p>';
  box_().querySelector('#ipList').innerHTML=body};
 put(`<div class="ip-lab">Listino e parole</div><h1 class="ip-t">Quanto costa, come si chiama</h1><div class="ip-seg"><button class="on" data-tab="p">Prezzi</button><button data-tab="g">Parole</button></div><input class="ip-search" type="search" placeholder="Cerca: guaina, bagno, massetto…" aria-label="Cerca"><div id="ipList"></div>`);
 const B=box_();B.querySelector('.ip-search').oninput=e=>{q=e.target.value;draw()};
 B.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;B.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('on',x===b));draw()});draw()}

function basi(){overlay('Le basi');prog(0);put(`<div class="ip-lab">Impresa</div><h1 class="ip-t">Le basi, spiegate semplici</h1><p class="sub">Prova un sopralluogo simulato, fai il quiz, ripassa materiali, lavori e permessi.</p><div id="ipBasi" style="margin-top:14px"></div>`);window.IMPB&&window.IMPB.mount()}
/* ---------- far crescere l'impresa ---------- */
let calcV=S.get('calc',{});
const CALC={rent:(c,v)=>{const f=k=>parseFloat(String(v[k]??'').replace(',','.'))||0;const own=f('a')?f('p')/f('a')+f('s'):0,rent=f('r')*f('n');
  if(!own||!f('r'))return 'Riempi le caselle per vedere il conto.';const be=own/f('r');
  return `Possederlo costa circa <b>${eur(own)} l’anno</b>. ${c.n}: ${f('n')||0} → a giornata o a viaggio spendi <b>${eur(rent)}</b>.<br>Pareggio a <b>${Math.ceil(be)}</b> ${c.k==='rent'&&/[Vv]iagg/.test(c.n)?'viaggi':'giorni'} l’anno: ${f('n')>be?'<b>conviene comprare</b>.':'<b>conviene continuare così</b>.'}`},
 hours:(c,v)=>{const f=k=>parseFloat(String(v[k]??'').replace(',','.'))||0;const save=f('h')*f('w')*f('c'),own=f('a')?f('p')/f('a')+f('s'):0;
  if(!save||!own)return 'Riempi le caselle per vedere il conto.';return `Ore risparmiate in un anno: <b>${eur(save)}</b>. Il mezzo costa <b>${eur(own)} l’anno</b>. ${save>own?'<b>Conviene</b>: ripaga se stesso.':'<b>Per ora no</b>: le ore risparmiate valgono meno di quanto costa.'}`},
 price:(c,v)=>{const f=k=>parseFloat(String(v[k]??'').replace(',','.'))||0;const m=f('m'),a=f('a'),F=f('F');if(!m||!a)return 'Riempi margine e aumento per vedere il conto.';const lose=a/(m+a)*100;
  return `Con un guadagno del ${m}% e un aumento del ${a}%, puoi perdere fino a <b>${Math.floor(lose)} lavori su 100</b> e guadagnare comunque come prima.${F?` Se non perdi nessun cliente, su ${eur(F)} di lavori l’anno sono <b>${eur(F*a/100)} in più</b>.`:''}`},
 cons:(c,v)=>{const f=k=>parseFloat(String(v[k]??'').replace(',','.'))||0;const P=f('p'),C=f('mat')+f('h')*f('ch')+f('fu')+f('al');if(!P||!C)return 'Riempi prezzo e costi per vedere il conto.';const g=P-C,pc=g/P*100;
  return `Costi veri: <b>${eur(C)}</b>. Ti è rimasto <b>${eur(g)}</b>, cioè il <b>${pc.toFixed(1).replace('.',',')}%</b> del prezzo. ${pc<0?'<b>Ci hai rimesso</b>: capisci dove, prima del prossimo preventivo.':pc<10?'<b>Troppo poco</b>: con le spese generali e le tasse rischi di lavorare gratis.':'Buono: segna questo numero e confrontalo con i prossimi lavori.'}`},
 delegate:(c,v)=>{const f=k=>parseFloat(String(v[k]??'').replace(',','.'))||0;const mine=f('h')*f('v'),cost=f('m');
  if(!mine||!cost)return 'Riempi le caselle per vedere il conto.';return `Farlo da te vale <b>${eur(mine)} al mese</b> del tuo tempo; farlo fare costa <b>${eur(cost)}</b>. ${mine>cost?'<b>Fallo fare</b> e usa quelle ore per lavorare o cercare clienti.':'Puoi farlo da te, <b>se lo sai fare bene</b>: un errore costa più del risparmio.'}`}};
const FIELDS={rent:c=>[['p','Prezzo d’acquisto (€)'],['a','Anni in cui lo userai'],['s','Spese l’anno: assicurazione, manutenzione, verifiche (€)'],['r',c.u+' (€)'],['n',c.n]],
 hours:()=>[['h','Ore risparmiate a settimana (tutte le persone)'],['w','Settimane di lavoro in un anno'],['c','Costo orario per l’impresa (€)'],['p','Prezzo d’acquisto (€)'],['a','Anni in cui lo userai'],['s','Spese l’anno (€)']],
 price:()=>[['m','Quanto ti resta oggi su 100 € di lavoro (%)'],['a','Di quanto alzi i prezzi (%)'],['F','Lavori fatti in un anno (€, facoltativo)']],
 cons:()=>[['p','Prezzo del preventivo (€)'],['mat','Materiali comprati per questo cantiere (€)'],['h','Ore lavorate da tutti'],['ch','Costo orario per l’impresa (€)'],['fu','Lavori dati fuori, noleggi (€)'],['al','Altri costi: smaltimento, trasporti, pratiche (€)']],
 delegate:()=>[['h','Ore al mese che ti prenderebbe'],['v','Quanto vale una tua ora di cantiere (€)'],['m','Quanto costa farlo fare, al mese (€)']]};
function crescere(){overlay('Crescere');prog(0);const G=window.IMPG.D,gs=[...new Set(G.map(d=>d.g))];
 put(`<div class="ip-lab">Far crescere l’impresa</div><h1 class="ip-t">Le decisioni da impresario</h1><p class="sub">Per ognuna: com’è oggi, pro e contro, quando è il momento, il conto da fare e cosa chiedere a papà. I numeri veri vengono dalle fatture; gli altri li metti tu.</p>`+
  gs.map(g=>`<div class="ip-cat">${esc(g)}</div>`+G.filter(d=>d.g===g).map(d=>`<button class="ip-dec" data-d="${d.id}"><b>${esc(d.t)}</b><small>${esc(d.oggi)}</small></button>`).join('')).join(''));
 box_().onclick=e=>{const b=e.target.closest('[data-d]');if(b)decisione(b.dataset.d)}}
function decisione(id){const d=IMPG.D.find(x=>x.id===id),c=d.calc,v=Object.assign({},c.def||{},calcV[id]||{});const li=a=>`<ul>${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
 const calcH=c.k!=='none'?`<div class="ip-card" style="margin-top:12px"><b>Il conto da fare</b><div class="ip-calc">${FIELDS[c.k](c).map(([k,l])=>`<label>${esc(l)}<input inputmode="decimal" data-c="${k}" value="${esc(v[k]??'')}" placeholder="?"></label>`).join('')}</div><div class="ip-out" id="ipOut"></div></div>`:'';
 put(`<button class="ghost" id="ipBack" style="margin:0">‹ Tutte le decisioni</button><div class="ip-lab" style="margin-top:8px">${esc(d.g)}</div><h1 class="ip-t">${esc(d.t)}</h1>
 <div class="ip-card"><b>Oggi</b><div style="margin-top:4px">${esc(d.oggi)}</div></div>
 <div class="ip-dsec"><h4>A favore</h4>${li(d.pro)}</div><div class="ip-dsec"><h4>Contro</h4>${li(d.contro)}</div><div class="ip-dsec"><h4>È il momento se…</h4>${li(d.segnali)}</div>
 ${calcH}${id==='consuntivo'?`<div class="ip-card" style="margin-top:12px"><b>Il registro dei cantieri</b><p class="sub" style="margin:4px 0 8px">Salva ogni consuntivo: dopo qualche cantiere vedi quali lavori ti fanno guadagnare di più. Resta solo su questo telefono.</p><div class="ip-calc"><label>Nome del cantiere<input data-cn placeholder="es. bagno via Roma, 2026" style="text-align:left"></label></div><button class="ip-go" id="ipSaveC" style="margin-top:10px">Salva nel registro</button><div id="ipReg"></div></div>`:''}<div class="ip-dsec"><h4>Da chiedere a papà</h4>${li(d.papa)}</div>${askHTML()}`);
 const B=box_();B.querySelector('#ipBack').onclick=()=>crescere();bindAsk(B,d.t);
 const out=()=>{const o=B.querySelector('#ipOut');if(o)o.innerHTML=CALC[c.k](c,v)};out();
 B.oninput=e=>{const k=e.target.dataset.c;if(!k)return;v[k]=e.target.value;calcV[id]=v;S.set('calc',calcV);out()};
 if(id==='consuntivo'){const reg=()=>{const L=S.get('cons',[]);if(!L.length){B.querySelector('#ipReg').innerHTML='<p class="sub" style="margin:10px 0 0">Ancora nessun cantiere salvato.</p>';return}const avg=L.reduce((a,x)=>a+x.pc,0)/L.length,tot=L.reduce((a,x)=>a+x.g,0);
  B.querySelector('#ipReg').innerHTML=`<p style="margin:12px 0 6px"><b>${L.length} cantieri · in media ti resta il ${avg.toFixed(1).replace('.',',')}% · in tutto ${eur(tot)}</b></p>`+L.slice().sort((a,b)=>b.pc-a.pc).map(x=>`<div class="ip-row" style="margin-top:6px"><div>${esc(x.n)}<small>${esc(x.d.split('-').reverse().join('/'))} · prezzo ${eur(x.p)}</small></div><div class="pr" style="color:${x.pc<10?'#d2452f':'#4f8f70'}">${x.pc.toFixed(1).replace('.',',')}%<small>${eur(x.g)}</small></div></div>`).join('')+`<p class="sub" style="margin:8px 0 0">In cima i lavori che rendono di più: sono quelli da cercare.</p>`};
  reg();B.querySelector('#ipSaveC').onclick=()=>{const f=k=>parseFloat(String(v[k]??'').replace(',','.'))||0;const P=f('p'),C=f('mat')+f('h')*f('ch')+f('fu')+f('al'),n=B.querySelector('[data-cn]').value.trim();
   if(!P||!C||!n){toastI('Scrivi il nome del cantiere, il prezzo e i costi');return}const L=S.get('cons',[]);L.push({n,d:today(),p:P,g:P-C,pc:(P-C)/P*100});S.set('cons',L);B.querySelector('[data-cn]').value='';reg();toastI('Cantiere salvato nel registro')}}}

/* ---------- il magazzino di papà: fatture d'acquisto ---------- */
const num2=v=>Number(v).toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2});
const money=v=>Number(v)%1||Number(v)<10?'€ '+num2(v):eur(v);
const paidP=m=>({id:'A|'+m.id,v:m.v,u:m.u,p:m.p,f:`Pagato da papà nel ${Object.keys(m.y).pop()}, valore centrale delle sue fatture`});
function paidSteps(){const pick=shuffle(A.M.filter(m=>m.n>=3)).slice(0,6),qs=shuffle(A.Q).slice(0,3),st=[];
 pick.forEach((m,i)=>{st.push(guessStep(paidP(m),i,pick.length));if(i%2===1&&qs.length){const q=qs.shift();st.push(quizStep('Dalle fatture di papà',q,null))}});
 return st}
function magazzino(){overlay('Il magazzino di papà');prog(0);let tab='m',q='';
 const draw=()=>{const ql=q.toLowerCase(),has=t=>!ql||t.toLowerCase().includes(ql);let body='';
  if(tab==='m'){const rows=A.M.filter(m=>has(m.v+' '+m.c+' '+m.f.join(' ')));const cats=[...new Set(rows.map(m=>m.c))];
   body=cats.map(c=>`<div class="ip-cat">${esc(c)}</div>`+rows.filter(m=>m.c===c).map(m=>{const ys=Object.keys(m.y),last=ys[ys.length-1];
    const pf=m.pf?`<div class="ip-pf">Nel ${last}: ${Object.entries(m.pf).map(([k,v])=>`${esc(k)} <b>${money(v)}</b>`).join(' · ')}</div>`:'';
    const tr=m.t!=null&&m.t!==0?`<span class="ip-up${m.t<0?' dn':''}">${m.t>0?'+':''}${m.t}% dal ${m.t0} (${money(m.y[m.t0])})</span>`:'';
    return `<div class="ip-row"><div>${esc(m.v)}<small>${esc(m.f.join(', '))} · ${m.n} ${m.n===1?'acquisto':'acquisti'}</small>${tr}${pf}</div><div class="pr">${money(m.p)}<small>${esc(m.u)} · ${last}</small></div></div>`}).join('')).join('')||'<p class="sub">Nessun materiale trovato.</p>'}
  else if(tab==='f')body=A.F.filter(f=>has(f.n+' '+f.t+' '+f.c)).map(f=>`<div class="ip-row"><div><b>${esc(f.n)}</b><small>${esc(f.t)} · ${f.k} ${f.k===1?'fattura':'fatture'} · ${esc(f.y.join(', '))}</small><div class="ip-pf" style="color:var(--ink)">${esc(f.c)}</div></div></div>`).join('')||'<p class="sub">Nessun fornitore trovato.</p>';
  else if(tab==='x'){const rows=A.X.filter(x=>has(x.v+' '+x.c));const cats=[...new Set(rows.map(x=>x.c))];
   body=`<p class="sub" style="margin-top:10px">Lavori, noleggi e servizi che papà compra da altri e mette dentro il suo prezzo.</p>`+cats.map(c=>`<div class="ip-cat">${esc(c)}</div>`+rows.filter(x=>x.c===c).map(x=>`<div class="ip-row"><div>${esc(x.v)}<small>${esc(x.f)}</small></div><div class="pr">${money(x.p)}<small>${esc(x.u)}</small></div></div>`).join('')).join('')+
    `<div class="ip-cat">Spese generali</div>`+A.SG.filter(g=>has(g.v)).map(g=>`<div class="ip-row"><div>${esc(g.v)}<small>${esc(g.f)}</small></div><div class="pr">${eur(g.p)}<small>${esc(g.u)}</small></div></div>`).join('')}
  else body=A.K.filter(k=>has(k.h+' '+k.b)).map(k=>`<div class="ip-card" style="margin-top:10px"><b style="font-size:17px">${esc(k.h)}</b><div style="margin-top:6px">${k.b}</div></div>`).join('')+`<button class="ip-go" id="ipPaid" style="margin-top:14px">Mettiti alla prova: quanto l’ha pagato? →</button>`;
  const L=box_().querySelector('#ipList');L.innerHTML=body;const pb=L.querySelector('#ipPaid');if(pb)pb.onclick=()=>runSteps('Quanto l’ha pagato?',paidSteps())};
 put(`<div class="ip-lab">Dalle fatture d’acquisto · ${esc(A.N.anni||'')}</div><h1 class="ip-t">Il magazzino di papà</h1><p class="sub">${A.N.fatture} fatture e ${A.N.righe} righe lette da Qui Fattura. Prezzi pagati, IVA esclusa: per ogni anno il valore centrale.</p><div class="ip-seg w"><button class="on" data-tab="m">Materiali</button><button data-tab="f">Fornitori</button><button data-tab="x">Dati fuori</button><button data-tab="k">Cosa insegnano</button></div><input class="ip-search" type="search" placeholder="Cerca: cemento, sabbia, guaina…" aria-label="Cerca"><div id="ipList"></div>`);
 const B=box_();B.querySelector('.ip-search').oninput=e=>{q=e.target.value;draw()};
 B.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;B.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('on',x===b));draw()});draw()}

if(window.IMPK)IMPK.ctx={overlay,put,box_,prog,esc,eur,S,toastI,addAsk,render,close};
if(window.IMPV)IMPV.ctx={overlay,put,box_,prog,esc,eur,S,toastI,render,close};
if(window.IMPQ)IMPQ.ctx={overlay,put,box_,prog,esc,S,toastI,addAsk,render,close};
if(window.IMPCT)IMPCT.ctx={overlay,put,box_,prog,esc,S,toastI,render,close};
if(window.IMPLC)IMPLC.ctx={overlay,put,box_,prog,esc,S,toastI,render,close};
if(window.IMPSO)IMPSO.ctx={overlay,put,box_,prog,esc,S,toastI,render,close};
if(window.IMPPR)IMPPR.ctx={overlay,put,box_,prog,esc,S,toastI,render,close};
render();
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')renderHomeCard()});
}
}
