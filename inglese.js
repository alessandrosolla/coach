/* Sezione Inglese: verso il Cambridge B2 First.
   Idea grafica: una cartolina da Londra di notte che si anima: blu cobalto, rosso cassetta delle lettere, crema.
   Le carte si scorrono in verticale a tutto schermo, come i reel. Stato in localStorage con prefisso eng_. */
{
const E=window.ENGD,root=document.getElementById('engRoot');
if(E&&root){
const css=`
#v-eng,.en-reel,.en-g{--co:#2b3cf0;--co2:#1a237e;--pr:#e8322a;--cr:#fff8ec;--yl:#ffd23f;--gl:rgba(255,255,255,.14)}
#v-eng .wrap{padding-top:calc(10px + env(safe-area-inset-top))}
.en-hero{position:relative;overflow:hidden;border-radius:30px;padding:22px 20px 20px;color:#fff;background:radial-gradient(120% 90% at 100% 0%,#5468ff 0%,#2b3cf0 45%,#1a237e 100%);box-shadow:0 18px 40px rgba(43,60,240,.35)}
.en-hero h1{font-size:40px;letter-spacing:-1px;color:#fff;margin:2px 0 0}
.en-hero .k{display:inline-flex;gap:6px;align-items:center;background:var(--gl);border-radius:999px;padding:5px 12px;font-weight:800;font-size:13px}
.en-hero svg.sky{position:absolute;right:-10px;bottom:-4px;width:230px;height:150px;opacity:.95;pointer-events:none}
@media (max-width:480px){.en-hero svg.sky{width:150px;height:98px;opacity:.55}}
.en-plan{margin-top:12px;background:var(--card);border-radius:22px;padding:14px 16px;box-shadow:var(--sh)}.en-plan h3{margin:0;font-size:17px;font-weight:900}.en-plan ul{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:6px}.en-plan li{display:flex;gap:10px;align-items:center;font-weight:700}.en-plan li i{flex:none;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:14px;background:#eef0ff;color:var(--co)}.en-plan li.ok i{background:#21b36b;color:#fff}.en-plan li.ok span{text-decoration:line-through;opacity:.6}
.en-chips{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap;position:relative}
.en-chips span{background:var(--gl);backdrop-filter:blur(6px);border-radius:16px;padding:8px 12px;font-weight:800;font-size:14px}
.en-chips b{font-size:20px;display:block;line-height:1}
.en-go{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;margin-top:16px;background:var(--yl);color:#1a1a2e;border-radius:22px;padding:16px 18px;font-weight:900;font-size:19px;box-shadow:0 8px 0 #c9a10a;transition:transform .15s}
.en-go:active{transform:translateY(4px);box-shadow:0 4px 0 #c9a10a}
.en-go small{display:block;font-weight:700;font-size:13px;opacity:.75}.en-go>div:first-child{text-align:left}
.en-ring{position:relative;width:58px;height:58px;flex:none}.en-ring svg{width:58px;height:58px;transform:rotate(-90deg)}.en-ring i{position:absolute;inset:0;display:grid;place-items:center;font-style:normal;font-weight:900;font-size:13px}
.en-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:12px}
.en-t{position:relative;overflow:hidden;text-align:left;border-radius:24px;padding:16px;min-height:128px;color:#fff;background:var(--bg2);box-shadow:0 10px 24px rgba(20,20,60,.18);transition:transform .2s}
.en-t:active{transform:scale(.97)}.en-t b{display:block;font-size:18px;font-weight:900;line-height:1.15;margin-top:30px}.en-t small{display:block;font-weight:700;opacity:.85;font-size:13px;margin-top:3px}
.en-t .em{position:absolute;top:12px;left:14px;font-size:26px}.en-t.w{grid-column:1/-1;min-height:0}.en-t.w b{margin-top:0}
.en-t::after{content:"";position:absolute;right:-30px;bottom:-30px;width:110px;height:110px;border-radius:50%;background:rgba(255,255,255,.12)}
.en-sec{font-size:13px;font-weight:900;letter-spacing:.4px;color:var(--mut);margin:22px 4px 0}
.en-exam{display:flex;gap:12px;align-items:center;margin-top:12px;background:var(--card);border-radius:22px;padding:14px 16px;box-shadow:var(--sh)}
.en-exam input{font:inherit;font-size:16px;border:2px solid var(--line);border-radius:12px;padding:8px;min-height:44px;background:#fff}
.en-exam b{font-size:28px;color:var(--co);font-weight:900;line-height:1}
/* reel */
.en-reel{position:fixed;inset:0;z-index:60;background:#0d1240;color:#fff;overflow-y:auto;scroll-snap-type:y mandatory;overscroll-behavior:contain}
.en-top{position:fixed;left:0;right:0;top:0;z-index:62;display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 14px 10px;background:linear-gradient(#0d1240,rgba(13,18,64,0))}
.en-top button{width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;font-size:18px;font-weight:900}
.en-pb{flex:1;height:8px;border-radius:9px;background:rgba(255,255,255,.18);overflow:hidden}.en-pb i{display:block;height:100%;background:var(--yl);border-radius:9px;transition:width .35s}
.en-combo{font-weight:900;color:var(--yl);min-width:52px;text-align:right}
.en-card{height:100dvh;scroll-snap-align:start;scroll-snap-stop:always;display:flex;flex-direction:column;justify-content:center;padding:90px 22px calc(40px + env(safe-area-inset-bottom));position:relative;overflow:hidden}
.en-card .bg{position:absolute;inset:0;background:var(--g);opacity:.95}
.en-card .bl{position:absolute;width:420px;height:420px;border-radius:50%;filter:blur(60px);opacity:.55;background:var(--b);right:-140px;top:-80px;animation:bl 9s ease-in-out infinite alternate}
@keyframes bl{to{transform:translate(-80px,120px) scale(1.2)}}
.en-in{position:relative;max-width:560px;margin:0 auto;width:100%}
.en-n{display:inline-block;background:rgba(255,255,255,.16);border-radius:999px;padding:5px 12px;font-weight:800;font-size:13px}
.en-n.st{background:var(--yl);color:#1a1a2e}.en-n.fx{background:var(--pr)}
.en-w{font-size:clamp(38px,11vw,64px);line-height:1.02;font-weight:900;letter-spacing:-1.2px;margin:16px 0 0;text-wrap:balance}
.en-tap{margin-top:18px;opacity:.7;font-weight:700}
.en-back{margin-top:18px;display:none}.en-card.flip .en-back{display:block;animation:up .35s cubic-bezier(.2,1.2,.4,1)}.en-card.flip .en-tap{display:none}
@keyframes up{from{opacity:0;transform:translateY(14px)}}
.en-it{font-size:clamp(24px,6.5vw,34px);font-weight:900;color:var(--yl);line-height:1.15}
.en-ex{margin-top:12px;font-size:18px;font-style:italic;opacity:.92}.en-nt{margin-top:12px;background:rgba(0,0,0,.22);border-radius:16px;padding:10px 12px;font-size:15px}
.en-act{display:flex;gap:10px;margin-top:22px}
.en-act button{flex:1;min-height:58px;border-radius:20px;font-weight:900;font-size:17px;color:#fff;background:rgba(255,255,255,.16)}
.en-act .k{background:#21b36b}.en-act .r{background:var(--pr)}.en-act .s{flex:none;width:58px;font-size:22px}
.en-hint{position:absolute;bottom:calc(16px + env(safe-area-inset-bottom));left:0;right:0;text-align:center;font-size:13px;font-weight:700;opacity:.55}
.en-done{text-align:center}.en-done h2{font-size:40px;margin:10px 0 0;color:#fff}
.en-burst{position:fixed;inset:0;pointer-events:none;z-index:70}
/* giochi */
.en-g{position:fixed;inset:0;z-index:60;background:#f4f1ff;overflow-y:auto;color:var(--ink)}
.en-gh{position:sticky;top:0;display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 14px 10px;background:#f4f1ff;z-index:2}
.en-gh button.x{width:44px;height:44px;border-radius:50%;background:#fff;box-shadow:var(--sh);font-weight:900}
.en-gh .en-pb{background:#e2ddf7}
.en-gb{max-width:560px;margin:0 auto;padding:10px 18px calc(40px + env(safe-area-inset-bottom))}
.en-q{font-size:clamp(24px,6vw,30px);font-weight:900;line-height:1.2;margin:18px 0 4px;text-wrap:balance}
.en-opt{display:block;width:100%;text-align:left;margin-top:10px;background:#fff;border-radius:18px;padding:16px;font-weight:800;font-size:18px;box-shadow:0 4px 0 #ddd6f3;transition:transform .12s}
.en-opt:active{transform:translateY(3px)}.en-opt.ok{background:#21b36b;color:#fff;box-shadow:0 4px 0 #168a51}.en-opt.no{background:var(--pr);color:#fff;box-shadow:0 4px 0 #a91f19;animation:sh .3s}
@keyframes sh{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.en-timer{font-weight:900;font-size:22px;color:var(--co);min-width:44px;text-align:right}
.en-in2{display:flex;gap:8px;margin-top:14px}.en-in2 input{flex:1;font:inherit;font-size:20px;font-weight:800;border:3px solid #ddd6f3;border-radius:16px;padding:12px 14px;min-height:56px;background:#fff}
.en-in2 input:focus{outline:none;border-color:var(--co)}
.en-btn{display:block;width:100%;margin-top:14px;min-height:56px;border-radius:18px;background:var(--co);color:#fff;font-weight:900;font-size:18px;box-shadow:0 5px 0 var(--co2)}
.en-fb{margin-top:12px;border-radius:16px;padding:12px 14px;font-weight:700}.en-fb.ok{background:#dff6e9;color:#126b40}.en-fb.no{background:#ffe3e1;color:#a91f19}
.en-big{font-size:64px;text-align:center;margin-top:30px}
.en-part{background:#fff;border-radius:20px;padding:14px 16px;margin-top:10px;box-shadow:var(--sh)}.en-part b{color:var(--co)}
.en-row{display:flex;justify-content:space-between;gap:10px;background:#fff;border-radius:16px;padding:12px 14px;margin-top:8px;box-shadow:var(--sh)}
.en-row small{display:block;color:var(--mut);font-weight:600}
.en-search{width:100%;font:inherit;font-size:16px;border:2px solid #ddd6f3;border-radius:14px;padding:12px;min-height:48px;margin-top:10px;background:#fff}
.en-txt{background:#fff;border-radius:20px;padding:16px 18px;box-shadow:var(--sh);font-size:17px;line-height:1.6;margin-top:12px;white-space:pre-line}
.en-txt p{margin:0 0 12px}.en-txt b.gap{display:inline-block;min-width:34px;text-align:center;background:#eef0ff;color:var(--co);border-radius:8px;padding:0 6px}
.en-qb{background:#fff;border-radius:20px;padding:14px 16px;margin-top:12px;box-shadow:var(--sh)}.en-qb h4{margin:0 0 8px;font-size:17px}
.en-ch{display:flex;flex-wrap:wrap;gap:8px}.en-ch button{min-height:44px;padding:8px 14px;border-radius:14px;background:#f1effa;font-weight:800;text-align:left}
.en-ch button.on{background:var(--co);color:#fff}.en-ch button.ok{background:#21b36b;color:#fff}.en-ch button.no{background:var(--pr);color:#fff}
.en-ta{width:100%;min-height:260px;font:inherit;font-size:17px;line-height:1.5;border:3px solid #ddd6f3;border-radius:18px;padding:14px;background:#fff;margin-top:12px}
.en-wc{font-weight:900;margin-top:6px}.en-wc.ok{color:#168a51}.en-wc.no{color:var(--pr)}
.en-fbk{background:#fff;border-radius:20px;padding:16px;margin-top:14px;box-shadow:var(--sh)}.en-fbk .sc{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:10px 0}
.en-fbk .sc div{background:#eef0ff;border-radius:14px;padding:8px;text-align:center;font-size:12px;font-weight:800}.en-fbk .sc b{display:block;font-size:24px;color:var(--co)}
.en-err{border-left:4px solid var(--pr);padding:6px 10px;margin:8px 0;background:#fff6f5;border-radius:0 12px 12px 0;font-size:15px}.en-err s{color:var(--pr)}.en-err b{color:#168a51}
.en-play{display:flex;align-items:center;gap:12px;background:var(--co);color:#fff;border-radius:18px;padding:12px 16px;font-weight:900;width:100%;min-height:56px;margin-top:12px;text-align:left}
.en-sp{font-size:44px;width:96px;height:96px;border-radius:50%;background:var(--co);color:#fff;display:grid;place-items:center;margin:26px auto 0;box-shadow:0 10px 30px rgba(43,60,240,.4)}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- stato ---------- */
const S={get(k,d){try{const v=localStorage.getItem('eng_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem('eng_'+k,JSON.stringify(v))}catch(e){}}};
const pad=n=>String(n).padStart(2,'0'),dk=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate()),today=()=>dk(new Date());
const addD=n=>{const d=new Date();d.setDate(d.getDate()+n);return dk(d)};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const GAP=[0,1,3,7,16,35];
let box=S.get('box',{}),xp=S.get('xp',0),days=S.get('days',[]),mine=S.get('mine',[]),exam=S.get('exam',''),dayLog=S.get('day',{});
const CARDS=()=>[...E.V.map(v=>({id:'v'+v[0],n:v[0],en:v[1],it:v[2],ex:v[3],nt:v[4],star:!!v[5],fix:!!v[6]})),...mine.map((m,i)=>({id:'m'+m.k,n:'+'+(i+1),en:m.en,it:m.it,ex:m.ex||'',nt:'',star:false,fix:false})),...B2C()];
let _b2=null;const B2C=()=>{if(_b2)return _b2;const nb=new Set(E.V.map(v=>String(v[1]).toLowerCase().trim()));_b2=((window.ENGB||{}).V||[]).filter(v=>!nb.has(String(v[1]).toLowerCase().trim())).map(v=>({id:'b'+v[0],n:'B2',en:v[1],it:v[2],ex:v[3],nt:v[4],star:false,fix:false,b2:v[5]}));return _b2};
const KITC=k=>((E.KIT||{})[k]||[]).map((x,i)=>({id:k+i,n:(k==='w'?'W':'S')+(i+1),en:x[0],it:x[1],ex:x[2],nt:x[3]||'',star:false,fix:false,kit:k}));
const due=c=>{const b=box[c.id];return b&&b.d<=today()};const isNew=c=>!box[c.id];
const known=()=>Object.values(box).filter(b=>b.b>=3).length;
const streak=()=>window.ACT?ACT.streak():streak0();const streak0=()=>{let n=0;const d=new Date();if(!days.includes(dk(d)))d.setDate(d.getDate()-1);while(days.includes(dk(d))){n++;d.setDate(d.getDate()-1)}return n};
const gg=n=>n===1?'1 giorno':n+' giorni';
const mark=()=>{if(!days.includes(today())){days.push(today());S.set('days',days)}};
const gain=n=>{xp+=n;S.set('xp',xp);const t=today();dayLog={d:t,n:(dayLog.d===t?dayLog.n:0)+n};S.set('day',dayLog)};
let tdone=S.get('tdone',{});const markT=k=>{if(tdone.d!==today())tdone={d:today()};tdone[k]=1;S.set('tdone',tdone)};const isT=k=>tdone.d===today()&&tdone[k];
let mins=S.get('min',{}),course=S.get('course',0);const addMin=ms=>{const m=Math.min(40,ms/6e4);if(m<.3)return;const t=today();mins[t]=Math.round(((mins[t]||0)+m)*10)/10;S.set('min',mins)};
const weekMin=()=>{const d=new Date();d.setDate(d.getDate()-((d.getDay()+6)%7));const m0=dk(d);return Object.entries(mins).filter(([k])=>k>=m0).reduce((a,[,v])=>a+v,0)};
const totH=()=>Object.values(mins).reduce((a,v)=>a+v,0)/60+course;
const todayXP=()=>dayLog.d===today()?dayLog.n:0,GOAL=120;
const grade=(c,ok,self)=>{if(self&&ok&&!box[c.id]){box[c.id]={b:5,d:addD(120)};S.set('box',box);return}const b=box[c.id]||{b:0};b.b=ok?Math.min(5,b.b+1):0;b.d=addD(ok?GAP[b.b]:0);box[c.id]=b;S.set('box',box)};
const vib=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
let VO=null;const pickV=()=>{try{const v=speechSynthesis.getVoices();VO=v.find(x=>/en-GB/i.test(x.lang)&&/daniel|serena|kate|google uk|arthur|martha/i.test(x.name))||v.find(x=>/en-GB/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null}catch(e){}};
try{pickV();speechSynthesis.addEventListener('voiceschanged',pickV)}catch(e){}
const say=t=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.replace(/\(.*?\)|\/|…/g,' '));u.lang='en-GB';if(VO)u.voice=VO;u.rate=.92;speechSynthesis.speak(u)}catch(e){}};
const GR=['linear-gradient(160deg,#2b3cf0,#1a237e)','linear-gradient(160deg,#e8322a,#7b1020)','linear-gradient(160deg,#0f8a6a,#0b3d4a)','linear-gradient(160deg,#7a3cf0,#2a1572)','linear-gradient(160deg,#ff8a00,#b8321a)','linear-gradient(160deg,#1d1d2f,#3b3b6b)'];
const BL=['#7d8bff','#ff8a7a','#5ff0c2','#c38bff','#ffd23f','#6fb7ff'];

/* ---------- confetti ---------- */
function burst(){const c=document.createElement('canvas');c.className='en-burst';document.body.appendChild(c);const x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
 const P=Array.from({length:120},()=>({x:innerWidth/2,y:innerHeight*.45,vx:(Math.random()-.5)*14,vy:-Math.random()*14-4,r:Math.random()*6+4,c:['#ffd23f','#e8322a','#2b3cf0','#21b36b','#fff'][Math.random()*5|0],a:Math.random()*6}));
 let t=0;const f=()=>{x.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.vy+=.45;p.x+=p.vx;p.y+=p.vy;p.a+=.2;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/2,p.r,p.r*.6);x.restore()});if(++t<110)requestAnimationFrame(f);else c.remove()};
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){c.remove();return}f()}

/* ---------- home ---------- */
function render(){const C=CARDS(),d=C.filter(due).length,nw=Math.min(10,C.filter(isNew).length),k=known(),pct=Math.min(1,todayXP()/GOAL),days2=exam?Math.ceil((new Date(exam)-new Date(today()))/864e5):null;
 root.innerHTML=`<div class="en-hero"><svg class="sky" viewBox="0 0 230 150" aria-hidden="true">
 <g fill="#0d1240" opacity=".9"><rect x="96" y="20" width="22" height="130"/><polygon points="96,20 107,0 118,20"/><rect x="99" y="34" width="16" height="16" rx="8" fill="#ffd23f"/><rect x="20" y="80" width="40" height="70"/><rect x="60" y="98" width="30" height="52"/><rect x="124" y="70" width="34" height="80"/><rect x="158" y="92" width="50" height="58"/><circle cx="185" cy="60" r="26" fill="none" stroke="#0d1240" stroke-width="5"/></g>
 <g fill="#ffd23f" opacity=".85"><rect x="28" y="92" width="6" height="8"/><rect x="44" y="108" width="6" height="8"/><rect x="132" y="84" width="6" height="8"/><rect x="146" y="104" width="6" height="8"/><rect x="170" y="104" width="6" height="8"/><rect x="188" y="118" width="6" height="8"/></g>
 <rect x="0" y="130" width="70" height="20" rx="4" fill="#e8322a"/><circle cx="14" cy="150" r="6" fill="#0d1240"/><circle cx="56" cy="150" r="6" fill="#0d1240"/><rect x="6" y="134" width="12" height="7" fill="#cfe3ff"/><rect x="22" y="134" width="12" height="7" fill="#cfe3ff"/><rect x="38" y="134" width="12" height="7" fill="#cfe3ff"/></svg>
 <span class="k">🎯 Verso il Cambridge B2 First</span><h1>Inglese</h1>
 <div class="en-chips"><span><b>🔥 ${window.ACT?ACT.streak():streak()}</b>giorni di fila</span><span><b>${k}</b>parole sicure</span><span><b>${xp}</b>punti</span></div></div>
 <button class="en-go" id="enReel"><div>Scorri le carte<small>${d?d+' da ripassare · ':''}${nw} nuove · ${C.filter(c=>!c.b2).length} dal quaderno + ${B2C().length} parole B2</small></div><div class="en-ring"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="5"/><circle cx="18" cy="18" r="15" fill="none" stroke="#1a1a2e" stroke-width="5" stroke-linecap="round" stroke-dasharray="${(pct*94.2).toFixed(1)} 94.2"/></svg><i>${Math.round(pct*100)}%</i></div></button>
 <div class="en-plan"><h3>${isT('cards')&&isT('game')&&isT('exam')?'Giornata completa 🔥':'Il piano di oggi · 20 minuti'}</h3><ul><li class="${isT('cards')?'ok':''}" data-g="cards" style="cursor:pointer"><i>${isT('cards')?'✓':'1'}</i><span>Le carte: ripasso + parole nuove (5 min) ›</span></li><li class="${isT('game')?'ok':''}" data-g="${errDue().length?'errs':'sprint'}" style="cursor:pointer"><i>${isT('game')?'✓':'2'}</i><span>${errDue().length?'I tuoi errori da rifare: '+errDue().length:'Sprint 60 secondi'} (3 min) ›</span></li><li class="${isT('exam')?'ok':''}" data-g="${nextStep()[0]}" style="cursor:pointer"><i>${isT('exam')?'✓':'3'}</i><span>Oggi tocca a: <b>${nextStep()[1]}</b> (${nextStep()[0]==='mock'?'75':'10'} min) ›</span></li></ul></div>
 <div class="en-exam"><div style="flex:1"><b style="font-size:16px;color:var(--ink)">${days2!=null&&days2>=0?'Mancano':'Quando fai l’esame?'}</b>${days2!=null&&days2>=0?`<div><b>${days2}</b> giorni al B2</div>`:'<div class="sub" style="margin:0">Metti la data: conto i giorni</div>'}</div><input type="date" id="enDate" value="${esc(exam)}" aria-label="Data dell’esame"></div>
${(()=>{const h=totH(),need=180,left=Math.max(0,need-h),wk=days2!=null&&days2>0?days2/7:null,per=wk?left/wk:null,wm=weekMin();
  return `<div class="en-plan" style="margin-top:12px"><h3>Il tuo percorso verso il B2</h3>
  <p style="margin:4px 0">Questa settimana: <b>${(wm/60).toFixed(1)} ore</b> nell’app${per!=null?` · per arrivare pronto ne servono circa <b>${per.toFixed(1)} a settimana</b>`:''}.</p>
  <p style="margin:4px 0">Totale: <b>${h.toFixed(1)} ore</b> (app${course?' + '+course+' di corso':''}). Da B1 a B2 Cambridge stima <b>150–200 ore</b> di studio guidato: qui ne conto 180.</p>
  <div style="height:10px;border-radius:6px;background:rgba(0,0,0,.08);overflow:hidden;margin:8px 0"><i style="display:block;height:100%;width:${Math.min(100,h/need*100)}%;background:#21b36b"></i></div>
  <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="en-row" id="enC1" style="width:auto;padding:6px 12px">+1 ora di corso</button>${course?'<button class="en-row" id="enC0" style="width:auto;padding:6px 12px">−1</button>':''}</div>
  ${exam?'':`<p class="sub" style="margin:10px 0 4px">Date 2027 del B2 First su carta (calendario Cambridge; il centro conferma giorno dello Speaking e prezzo):</p><div style="display:flex;gap:6px;flex-wrap:wrap">${['2027-05-15','2027-05-29','2027-06-08','2027-06-19','2027-07-29','2027-10-09','2027-11-06','2027-12-11'].map(d=>`<button class="en-row" data-xd="${d}" style="width:auto;padding:6px 10px">${new Date(d).toLocaleDateString('it-IT',{day:'numeric',month:'short'})}</button>`).join('')}</div>`}
  <p class="sub" style="margin:8px 0 0">Iscrizione: cerca il centro a Cagliari su <a href="https://www.cambridgeenglish.org/find-a-centre/" target="_blank" rel="noopener">cambridgeenglish.org</a> e chiedi date e prezzo. Fai una simulazione d’esame ogni 2–3 settimane: il punteggio ti dice se sei in linea.</p></div>`})()}
 <div class="en-sec">GIOCA · 3 MINUTI</div>
 <div class="en-grid">
 <button class="en-t" data-g="sprint" style="--bg2:linear-gradient(150deg,#e8322a,#ff7a45)"><span class="em">⚡</span><b>Sprint 60 secondi</b><small>Più ne indovini di fila, più punti</small></button>
 <button class="en-t" data-g="listen" style="--bg2:linear-gradient(150deg,#0f8a6a,#22c08a)"><span class="em">🎧</span><b>Ascolta e scrivi</b><small>Senti la parola, scrivila giusta</small></button>
 <button class="en-t" data-g="fix" style="--bg2:linear-gradient(150deg,#7a3cf0,#b06bff)"><span class="em">✍️</span><b>Le correzioni</b><small>${E.V.filter(v=>v[6]).length} errori del quaderno</small></button>
 <button class="en-t" data-g="stars" style="--bg2:linear-gradient(150deg,#ff8a00,#ffc23f)"><span class="em">⭐</span><b>Le stelline</b><small>Le ${E.V.filter(v=>v[5]).length} parole che hai segnato</small></button>
 </div>
 <div class="en-sec">SCOPRI E RIPASSA</div>
 <div class="en-grid">
 <button class="en-t" data-g="b2" style="--bg2:linear-gradient(150deg,#21b36b,#0f8a6a)"><span class="em">🆕</span><b>Parole B2</b><small>${B2C().filter(isNew).length} da scoprire, per argomento</small></button>
 <button class="en-t" data-g="errs" style="--bg2:linear-gradient(150deg,#e8322a,#7b1020)"><span class="em">🔁</span><b>I tuoi errori</b><small>${errDue().length?errDue().length+' da rifare oggi':Object.keys(errs).length?'Niente per oggi':'Qui tornano gli spazi sbagliati'}</small></button>
 </div>
 <div class="en-sec">USE OF ENGLISH · COME ALL’ESAME</div>
 <div class="en-grid">
 <button class="en-t" data-g="mc" style="--bg2:linear-gradient(150deg,#2b3cf0,#5468ff)"><span class="em">🅰️</span><b>Part 1</b><small>Un testo, 8 spazi, 4 opzioni</small></button>
 <button class="en-t" data-g="oc" style="--bg2:linear-gradient(150deg,#1a237e,#3949ab)"><span class="em">🕳️</span><b>Part 2</b><small>Un testo, 8 spazi, una parola</small></button>
 <button class="en-t" data-g="wf" style="--bg2:linear-gradient(150deg,#0b3d4a,#1f7a8c)"><span class="em">🧩</span><b>Part 3</b><small>Un testo, 8 parole da trasformare</small></button>
 <button class="en-t" data-g="kt" style="--bg2:linear-gradient(150deg,#7b1020,#e8322a)"><span class="em">🔑</span><b>Part 4</b><small>6 frasi da riscrivere</small></button>
 <button class="en-t w" data-g="quick" style="--bg2:linear-gradient(150deg,#3b3b6b,#5468ff)"><b>⚡ Frasi veloci Part 1–4</b><small>Una frase alla volta, per scaldarti</small></button>
 </div>
 <div class="en-sec">LE ALTRE PROVE DELL’ESAME</div>
 <div class="en-grid">
 <button class="en-t w" data-g="mock" style="--bg2:linear-gradient(150deg,#111a5e,#e8322a)"><b>⏱️ Simulazione d’esame</b><small>Reading & Use of English completo: 7 parti, 75 minuti, punteggio come all’esame${S.get('mock',[]).length?' · ultima: '+(()=>{const m=S.get('mock',[]).at(-1);return Math.round(m.tot/m.max*100)+'%'})():''}</small></button>
 <button class="en-t" data-g="r5" style="--bg2:linear-gradient(150deg,#1a237e,#5468ff)"><span class="em">📖</span><b>Reading 5</b><small>Testo lungo, 6 domande</small></button>
 <button class="en-t" data-g="r6" style="--bg2:linear-gradient(150deg,#0b3d4a,#2b8ca0)"><span class="em">🧱</span><b>Reading 6</b><small>Rimetti le frasi al loro posto</small></button>
 <button class="en-t" data-g="r7" style="--bg2:linear-gradient(150deg,#5a2a86,#9a5ad8)"><span class="em">🔎</span><b>Reading 7</b><small>Chi dice cosa? 4 testi</small></button>
 <button class="en-t" data-g="l1" style="--bg2:linear-gradient(150deg,#0f8a6a,#22c08a)"><span class="em">🎧</span><b>Listening 1</b><small>Brani brevi, scelta multipla</small></button>
 <button class="en-t" data-g="l2" style="--bg2:linear-gradient(150deg,#00796b,#26a69a)"><span class="em">📝</span><b>Listening 2</b><small>Ascolta e completa 10 frasi</small></button>
 <button class="en-t" data-g="l3" style="--bg2:linear-gradient(150deg,#0b5d4a,#22a07a)"><span class="em">👥</span><b>Listening 3</b><small>5 persone, abbina le frasi</small></button>
 <button class="en-t" data-g="l4" style="--bg2:linear-gradient(150deg,#114a3a,#2b8c6a)"><span class="em">🎙️</span><b>Listening 4</b><small>Intervista, 7 domande</small></button>
 <button class="en-t" data-g="wr" style="--bg2:linear-gradient(150deg,#b8321a,#ff8a00)"><span class="em">✍️</span><b>Writing</b><small>Scrivi, Claude corregge</small></button>
 <button class="en-t w" data-g="sp" style="--bg2:linear-gradient(150deg,#e8322a,#ff6b57)"><b>🗣️ Speaking</b><small>Rispondi a voce alle domande d’esame, Claude ti dà un giudizio</small></button>
 <button class="en-t" data-g="kitw" style="--bg2:linear-gradient(150deg,#0f8a6a,#2bb38a)"><span class="em">✍️</span><b>Writing kit</b><small>${KITC('w').length} frasi per essay, email, review</small></button>
 <button class="en-t" data-g="kits" style="--bg2:linear-gradient(150deg,#ff8a00,#e8322a)"><span class="em">🗣️</span><b>Speaking kit</b><small>${KITC('s').length} frasi per descrivere le foto e discutere</small></button>
 <button class="en-t w" data-g="map" style="--bg2:linear-gradient(150deg,#1d1d2f,#3b3b6b)"><b>🗺️ La mappa dell’esame</b><small>4 prove, le parti, i tempi, come si passa</small></button>
 <button class="en-t w" data-g="book" style="--bg2:linear-gradient(150deg,#5a4a3a,#8a6f52)"><b>📒 Il tuo quaderno</b><small>Tutte le parole, cerca e aggiungi quelle nuove del corso</small></button>
 </div>`;
 root.querySelector('#enReel').onclick=()=>reel();
 root.querySelector('#enDate').onchange=e=>{exam=e.target.value;S.set('exam',exam);render()};
 root.querySelectorAll('[data-xd]').forEach(b=>b.onclick=()=>{exam=b.dataset.xd;S.set('exam',exam);render()});
 const c1=root.querySelector('#enC1');if(c1)c1.onclick=()=>{course++;S.set('course',course);mark();render()};const c0=root.querySelector('#enC0');if(c0)c0.onclick=()=>{course=Math.max(0,course-1);S.set('course',course);render()};
 root.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{bump(b.dataset.g);G[b.dataset.g]()})}

/* ---------- reel delle carte ---------- */
function deck(){const C=CARDS();const d=shuffle(C.filter(due)).map(c=>box[c.id]&&box[c.id].b>=2&&Math.random()<.6?Object.assign({},c,{rev:true}):c);const nq=C.filter(c=>isNew(c)&&!c.b2).sort((a,b)=>(b.star-a.star)||(a.n>b.n?1:-1)).slice(0,5),nb=C.filter(c=>isNew(c)&&c.b2).slice(0,10-nq.length);return [...d,...shuffle([...nq,...nb])].slice(0,25)}
function reel(list,title){const L=list||deck();if(!L.length){toastE('Per oggi hai finito tutte le carte! Torna domani.');return}
 const el=document.createElement('div');el.className='en-reel';el.setAttribute('role','dialog');let done=0,combo=0,score=0;
 el.innerHTML=`<div class="en-top"><button aria-label="Chiudi">✕</button><div class="en-pb"><i style="width:0"></i></div><div class="en-combo"></div></div>`+
 L.map((c,i)=>`<section class="en-card" data-i="${i}" style="--g:${GR[i%GR.length]};--b:${BL[i%BL.length]}"><div class="bg"></div><div class="bl"></div><div class="en-in">
  <span class="en-n ${c.fix?'fx':c.star?'st':''}">${c.rev?'🔁 al contrario':c.b2&&!box[c.id]?'🆕 B2 · '+esc(c.b2):c.kit?(c.kit==='w'?'✍️ Writing':'🗣️ Speaking'):c.fix?'✍️ corretta':c.star?'⭐ segnata':'#'+esc(c.n)} · ${i+1}/${L.length}</span>
  <div class="en-w">${esc(c.rev?c.it:c.en)}</div><div class="en-tap">Tocca per girare · ${c.rev?'dillo in inglese, ad alta voce':'come si dice in italiano?'}</div>
  <div class="en-back"><div class="en-it">${esc(c.rev?c.en:c.it)}</div>${c.ex?`<div class="en-ex">“${esc(c.ex)}”</div>`:''}${c.nt?`<div class="en-nt">💡 ${esc(c.nt)}</div>`:''}
  <div class="en-act"><button class="s" data-a="say" aria-label="Ascolta">🔊</button><button class="r" data-a="no">Ripassa</button><button class="k" data-a="ok">Lo so ✓</button></div></div></div>
  ${i===0?'<div class="en-hint">Tocca la carta · poi scorri in su</div>':''}</section>`).join('')+
 `<section class="en-card en-end" style="--g:linear-gradient(160deg,#ffd23f,#ff8a00);--b:#fff"><div class="bg"></div><div class="en-in en-done" style="color:#1a1a2e"><div style="font-size:72px">🏆</div><h2 style="color:#1a1a2e">Fatto!</h2><p id="enRes" style="font-size:20px;font-weight:800"></p><button class="en-btn" style="background:#1a1a2e;box-shadow:none" data-a="close">Torna all’inglese</button></div></section>`;
 document.body.appendChild(el);document.body.style.overflow='hidden';
 const pb=el.querySelector('.en-pb i'),cb=el.querySelector('.en-combo');
 const t0r=Date.now();const close=()=>{addMin(Date.now()-t0r);el.remove();document.body.style.overflow='';try{speechSynthesis.cancel()}catch(e){}render()};
 const finish=()=>{mark();gain(score);markT(title==='Writing kit'||title==='Speaking kit'?'game':'cards');el.querySelector('#enRes').textContent=`+${score} punti · ${known()} parole sicure · 🔥 ${gg(streak())}`;burst();vib([30,40,30])};
 el.querySelector('.en-top button').onclick=close;
 el.addEventListener('click',e=>{const b=e.target.closest('[data-a]'),card=e.target.closest('.en-card');
  if(b&&b.dataset.a==='close'){close();return}
  if(!card||card.classList.contains('en-end'))return;const i=+card.dataset.i,c=L[i];
  if(!b){if(!card.classList.contains('flip')){card.classList.add('flip');say(c.en)}return}
  if(b.dataset.a==='say'){say(c.en+'. '+(c.ex||''));return}
  if(card.dataset.g)return;card.dataset.g=1;const ok=b.dataset.a==='ok';grade(c,ok,true);done++;
  if(ok){combo++;score+=5+Math.min(combo,10);vib(15)}else{combo=0;score+=2;vib([10,30,10])}
  cb.textContent=combo>1?'×'+combo+' 🔥':'';pb.style.width=(done/L.length*100)+'%';
  const nx=card.nextElementSibling;if(nx){setTimeout(()=>nx.scrollIntoView({behavior:'smooth'}),180);if(nx.classList.contains('en-end'))finish()}});
 el.addEventListener('keydown',e=>{if(e.key==='Escape')close()});el.tabIndex=-1;el.focus()}

/* ---------- giochi ---------- */
function shell(title,body){const el=document.createElement('div');el._t=title;el.className='en-g';el.setAttribute('role','dialog');
 el.innerHTML=`<div class="en-gh"><button class="x" aria-label="Chiudi">✕</button><div class="en-pb"><i style="width:0"></i></div><span class="en-timer"></span></div><div class="en-gb"></div>`;
 document.body.appendChild(el);document.body.style.overflow='hidden';const o={t0:Date.now(),el,title,b:el.querySelector('.en-gb'),pb:el.querySelector('.en-pb i'),tm:el.querySelector('.en-timer'),
  close(){clearInterval(o.iv);addMin(Date.now()-o.t0);el.remove();document.body.style.overflow='';try{speechSynthesis.cancel()}catch(e){}render()}};
 el.querySelector('.x').onclick=()=>o.close();return o}
function endG(o,pts,msg){mark();gain(pts);markT(/^Part/.test(o.title||'')?'exam':'game');burst();vib([30,40,30]);o.pb.style.width='100%';o.tm.textContent='';
 o.b.innerHTML=`<div class="en-big">🏆</div><h2 class="en-q" style="text-align:center">${esc(msg)}</h2><p style="text-align:center;font-weight:800;font-size:18px">+${pts} punti · 🔥 ${gg(streak())} di fila</p><button class="en-btn">Torna all’inglese</button>`;o.b.querySelector('.en-btn').onclick=()=>o.close()}
const norm=s=>String(s).toLowerCase().replace(/[’']/g,"'").replace(/\(.*?\)/g,'').replace(/[^a-z0-9' ]/g,' ').replace(/\s+/g,' ').trim();
function choiceGame(title,items,opts={}){const o=shell(title);let k=0,pts=0,combo=0,right=0,t=opts.time||0;
 if(t){o.tm.textContent=t;o.iv=setInterval(()=>{t--;o.tm.textContent=t;if(t<=0){clearInterval(o.iv);endG(o,pts,`${right} giuste in 60 secondi!`)}},1000)}
 const next=()=>{if(k>=items.length){clearInterval(o.iv);endG(o,pts,`${right} su ${items.length}`);return}const q=items[k];const ord=shuffle(q.o.map((x,j)=>j));
  o.b.innerHTML=`<p class="sub" style="font-weight:800">${esc(q.lab||title)}${combo>1?' · combo ×'+combo+' 🔥':''}</p><div class="en-q">${esc(q.q)}</div>${ord.map(j=>`<button class="en-opt" data-j="${j}">${esc(q.o[j])}</button>`).join('')}<div id="enF"></div>`;
  let ans=false;o.b.querySelectorAll('.en-opt').forEach(b=>b.onclick=()=>{if(ans)return;ans=true;const ok=+b.dataset.j===q.a;
   o.b.querySelectorAll('.en-opt').forEach(x=>{if(+x.dataset.j===q.a)x.classList.add('ok')});if(!ok)b.classList.add('no');
   if(ok){right++;combo++;pts+=5+Math.min(combo,10);vib(12)}else{combo=0;vib([10,30,10])}if(q.c)grade(q.c,ok);if(q.cb)q.cb(ok);
   if(q.e&&!ok)o.b.querySelector('#enF').innerHTML=`<div class="en-fb no">${esc(q.e)}</div>`;
   k++;o.pb.style.width=(k/items.length*100)+'%';setTimeout(next,ok?(t?350:700):(q.e?2200:1200))})};next()}
function typeGame(title,items){const o=shell(title);let k=0,pts=0,right=0;
 const next=()=>{if(k>=items.length){endG(o,pts,`${right} su ${items.length}`);return}const q=items[k];
  o.b.innerHTML=`<p class="sub" style="font-weight:800">${esc(q.lab||title)} · ${k+1}/${items.length}</p>${q.audio?`<button class="en-sp" aria-label="Riascolta">🔊</button><p class="sub" style="text-align:center">${esc(q.q)}</p>`:`<div class="en-q">${q.html||esc(q.q)}</div>`}
  <div class="en-in2"><input autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Risposta" placeholder="${esc(q.ph||'Scrivi qui')}"></div><button class="en-btn">Controlla</button><div id="enF"></div>`;
  const inp=o.b.querySelector('input'),bt=o.b.querySelector('.en-btn');if(q.audio){o.b.querySelector('.en-sp').onclick=()=>say(q.audio);setTimeout(()=>say(q.audio),300)}inp.focus();
  let ck=false;const go=()=>{if(ck){k++;o.pb.style.width=(k/items.length*100)+'%';next();return}ck=true;const v=norm(inp.value),ok=q.acc.some(a=>norm(a)===v);
   if(ok){right++;pts+=10;vib(12)}else vib([10,30,10]);if(q.c)grade(q.c,ok);if(q.cb)q.cb(ok);
   o.b.querySelector('#enF').innerHTML=`<div class="en-fb ${ok?'ok':'no'}">${ok?'Giusto! ':'Era: '}<b>${esc(q.show||q.acc[0])}</b>${q.e?'<br>'+esc(q.e):''}</div>`;bt.textContent='Avanti →';inp.disabled=true};
  bt.onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go()}};next()}
const mcFromCards=(cs,n)=>shuffle(cs).slice(0,n).map(c=>{const others=shuffle(CARDS().filter(x=>x.id!==c.id)).slice(0,3).map(x=>x.it);return {q:c.en,o:[c.it,...others],a:0,c,lab:'Che cosa vuol dire?',e:c.ex?'“'+c.ex+'”':''}});

/* ---------- prove d'esame: Reading 5–7, Listening 1–2, Writing, Speaking ---------- */
const X=window.ENGX||{};
const sayLong=(t,rate)=>{try{speechSynthesis.cancel();(t.match(/[^.!?]+[.!?]+["”’]?\s*/g)||[t]).forEach(x=>{const u=new SpeechSynthesisUtterance(x.trim());u.lang='en-GB';if(VO)u.voice=VO;u.rate=rate||.95;speechSynthesis.speak(u)})}catch(e){}};
let SMP,DIC;const useCap=async n=>{try{return window.claude&&claude.use?await claude.use(n):null}catch(e){return null}};
const finBtn=(o,pts,msg)=>{const b=document.createElement('button');b.className='en-btn';b.textContent='Fine →';b.onclick=()=>endG(o,pts,msg);o.b.appendChild(b)};
const chooser=(o,ans,num)=>o.b.addEventListener('click',e=>{const b=e.target.closest('.en-ch button');if(!b||o.done)return;const g=b.parentElement;g.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));ans[g.dataset.q]=num?+b.dataset.j:b.dataset.j});
const markAns=(o,i,right,ans)=>o.b.querySelectorAll(`[data-q="${i}"] button`).forEach(x=>{const v=typeof right==='number'?+x.dataset.j:x.dataset.j;x.classList.remove('on');if(v===right)x.classList.add('ok');else if(ans[i]===v)x.classList.add('no')});
/* ---------- B2: Use of English come all'esame, Listening 3–4, errori da ripassare ---------- */
const B=window.ENGB||{};if(B.W&&X.W&&!X._bw){X.W.push(...B.W);X._bw=1}
const KTP=()=>[...(E.KT||[]),...(B.U4||[])];
const gapHTML=(T,off,stem)=>esc(T.x).replace(/\[(\d)\]/g,(m,n)=>`<b class="gap">${+n+off}</b>`+(stem?` <small style="font-weight:900;color:var(--co)">(${esc(T.w[+n-1])})</small>`:''));
const right1=(T,p,k)=>p===1?T.o[k][T.a[k]]:T.a[k][0];
function sentOf(T,p,i){const x=T.x.replace(/\[(\d)\]/g,(m,n)=>+n-1===i?'@@@':right1(T,p,+n-1));const ss=x.match(/[^.!?]+[.!?”"]*\s*/g)||[x];return(ss.find(s=>s.includes('@@@'))||x).trim().replace('@@@','___')}
let errs=S.get('errs',{});
const errDue=()=>Object.entries(errs).filter(([k,e])=>e.d<=today());
function addErr(key,e){errs[key]=Object.assign(e,{b:0,d:addD(1)});S.set('errs',errs)}
function errDone(key,ok){const e=errs[key];if(!e)return;if(ok){e.b++;if(e.b>=4){delete errs[key]}else e.d=addD([1,3,7,16][e.b])}else{e.b=0;e.d=addD(1)}S.set('errs',errs)}
const pickT=(L,k)=>{const last=S.get('lu_'+k,-1);let i=Math.floor(Math.random()*L.length);if(L.length>1&&i===last)i=(i+1)%L.length;S.set('lu_'+k,i);return[L[i],i]};
const inpH=(id,w)=>`<input data-in="${id}" autocomplete="off" autocapitalize="off" spellcheck="false" style="font:inherit;font-size:17px;font-weight:800;border:2px solid #ddd6f3;border-radius:10px;padding:6px 8px;width:${w||170}px;max-width:100%" aria-label="Risposta">`;
const PNAME={1:'Multiple-choice cloze',2:'Open cloze',3:'Word formation',4:'Key word transformation'};
const PTIP={1:'Leggi tutto il testo prima di scegliere. Guarda la parola dopo lo spazio: spesso decide (a preposizione, a collocazione).',2:'Una parola sola, quasi sempre grammaticale: preposizioni, articoli, pronomi relativi, ausiliari, connettivi.',3:'Capisci che parte del discorso serve (nome, aggettivo, avverbio) e se ci vuole un prefisso negativo o il plurale.',4:'Da 2 a 5 parole, compresa quella data, che non va cambiata. Il significato resta uguale. All’esame vale 2 punti.'};
function uoe(p){const o=shell('Part '+p+' · Use of English');const ans={};
 if(p===4){const Q=shuffle(KTP()).slice(0,6);
  o.b.innerHTML=`<div class="en-q">Part 4 · ${PNAME[4]}</div><p class="sub">${PTIP[4]}</p>`+Q.map((q,i)=>`<div class="en-qb"><h4 style="font-weight:700">${i+1}. ${esc(q[0])}<br><b style="color:var(--pr)">${esc(q[1])}</b><br>${esc(q[2])} ${inpH('k'+i,220)} ${esc(q[3])}</h4></div>`).join('')+`<button class="en-btn" id="enChk">Controlla</button><div id="enF"></div>`;
  o.b.querySelector('#enChk').onclick=function(){let ok=0;Q.forEach((q,i)=>{const el=o.b.querySelector(`[data-in="k${i}"]`),r=q[5].some(a=>norm(a)===norm(el.value));if(r)ok++;else addErr('k|'+norm(q[0]).slice(0,40),{p:4,q});el.disabled=true;el.style.borderColor=r?'#21b36b':'#e8322a';if(!r)el.insertAdjacentHTML('afterend',` <small style="color:#168a51;font-weight:900">${esc(q[4])}</small>`)});
   this.remove();o.pb.style.width='100%';o.b.querySelector('#enF').innerHTML=`<div class="en-fb ${ok>=4?'ok':'no'}">${ok} su 6 · ${ok*2} punti su 12. ${ok<6?'Quelle sbagliate tornano in “I tuoi errori”.':''}</div>`;finBtn(o,ok*8,`${ok} su 6 nella Part 4`)};return}
 const[T,ti]=pickT(B['U'+p]||[],'u'+p);if(!T){o.b.innerHTML='<p class="sub">Nessun testo.</p>';return}
 o.b.innerHTML=`<div class="en-q">Part ${p} · ${PNAME[p]}</div><p class="sub">${PTIP[p]}</p><h3 style="margin:14px 0 6px">${esc(T.t)}</h3><div class="en-txt" style="line-height:1.8">${gapHTML(T,0,p===3)}</div>`+
  T.x.match(/\[\d\]/g).map((_,i)=>`<div class="en-qb"><h4>${i+1}.${p===3?` <b style="color:var(--co)">${esc(T.w[i])}</b>`:''}</h4>${p===1?`<div class="en-ch" data-q="${i}">${shuffle([0,1,2,3]).map((j,k)=>`<button data-j="${j}">${'ABCD'[k]}. ${esc(T.o[i][j])}</button>`).join('')}</div>`:inpH('g'+i)}</div>`).join('')+`<button class="en-btn" id="enChk">Controlla</button><div id="enF"></div>`;
 if(p===1)chooser(o,ans,true);
 o.b.querySelector('#enChk').onclick=function(){if(o.done)return;o.done=1;let ok=0;
  T.a.forEach((a,i)=>{let r;if(p===1){r=ans[i]===a;markAns(o,i,a,ans)}else{const el=o.b.querySelector(`[data-in="g${i}"]`);r=a.some(x=>norm(x)===norm(el.value));el.disabled=true;el.style.borderColor=r?'#21b36b':'#e8322a';if(!r)el.insertAdjacentHTML('afterend',` <small style="color:#168a51;font-weight:900">${esc(a.join(' / '))}</small>`)}
   if(r)ok++;else addErr('u'+p+'|'+ti+'|'+i,{p,s:sentOf(T,p,i),acc:p===1?[T.o[i][a]]:a,o:p===1?T.o[i]:null,w:p===3?T.w[i]:null})});
  this.remove();o.pb.style.width='100%';o.b.querySelector('#enF').innerHTML=`<div class="en-fb ${ok>=6?'ok':'no'}">${ok} su 8. ${ok>=6?'Livello B2.':'Sotto il B2: rileggi le frasi sbagliate.'} ${ok<8?'Gli spazi sbagliati tornano in “I tuoi errori”, da domani.':''}</div>`;finBtn(o,ok*5,`${ok} su 8 nella Part ${p}`)}}
function errReview(){const D=errDue();if(!D.length){toastE('Nessun errore da ripassare oggi 👍');return}
 typeGame('I tuoi errori',shuffle(D).slice(0,12).map(([k,e])=>e.p===4?{html:`${esc(e.q[0])}<div style="margin-top:10px;font-size:20px;color:var(--pr)">${esc(e.q[1])}</div><div style="margin-top:10px;font-size:20px">${esc(e.q[2])} … ${esc(e.q[3])}</div>`,q:e.q[0],acc:e.q[5],show:e.q[4],lab:'Part 4 · da rifare',ph:'2–5 parole',cb:ok=>errDone(k,ok)}
  :{html:esc(e.s).replace('___','<u>&nbsp;?&nbsp;</u>')+(e.w?`<div style="margin-top:10px;font-size:18px;color:var(--co)">${esc(e.w)}</div>`:'')+(e.o?`<div style="margin-top:10px;font-size:16px">${e.o.map(x=>esc(x)).join(' · ')}</div>`:''),q:e.s,acc:e.acc,lab:'Part '+e.p+' · da rifare',ph:e.p===1?'scrivi la parola giusta':'una parola',cb:ok=>errDone(k,ok)}))}
let VO2=null;const pickV2=()=>{try{const v=speechSynthesis.getVoices().filter(x=>/^en/i.test(x.lang));VO2=v.find(x=>x!==VO&&/en-GB/i.test(x.lang))||v.find(x=>x!==VO)||null}catch(e){}};
const sayDialog=lines=>{try{speechSynthesis.cancel();pickV2();lines.forEach(([w,t],i)=>(t.match(/[^.!?]+[.!?]+["”’]?\s*/g)||[t]).forEach(x=>{const u=new SpeechSynthesisUtterance(x.trim());u.lang='en-GB';const alt=w!=='I';if(alt&&VO2)u.voice=VO2;else if(VO)u.voice=VO;u.pitch=alt&&!VO2?.8:1;u.rate=.95;speechSynthesis.speak(u)}))}catch(e){}};
function lisP3(){const[T]=pickT(B.L3||[],'l3'),o=shell('Part 3 · Listening'),ans={},L=Object.keys(T.o);
 o.b.innerHTML=`<div class="en-q">${esc(T.t)}</div><p class="sub">${esc(T.q)} Leggi prima le frasi. All’esame ascolti tutto due volte.</p><div class="en-qb">${L.map(k=>`<p style="margin:6px 0"><b>${k}</b> ${esc(T.o[k])}</p>`).join('')}</div><button class="en-play" id="enAll">▶ Ascolta tutti</button>`+
  T.s.map((s,i)=>`<div class="en-qb"><h4>Speaker ${i+1} <button class="en-row" data-pl="${i}" style="display:inline-block;width:auto;padding:4px 12px;margin-left:8px">▶</button></h4><div class="en-ch" data-q="${i}">${L.map(k=>`<button data-j="${k}">${k}</button>`).join('')}</div></div>`).join('')+`<button class="en-btn" id="enChk">Controlla</button><div id="enF"></div>`;
 chooser(o,ans,false);
 o.b.querySelector('#enAll').onclick=()=>sayLong(T.s.map((s,i)=>'Speaker '+(i+1)+'. '+s).join(' '));
 o.b.addEventListener('click',e=>{const b=e.target.closest('[data-pl]');if(b)sayLong(T.s[+b.dataset.pl])});
 o.b.querySelector('#enChk').onclick=function(){if(o.done)return;o.done=1;let ok=0;T.a.forEach((a,i)=>{markAns(o,i,a,ans);if(ans[i]===a)ok++});try{speechSynthesis.cancel()}catch(e){}
  this.remove();o.pb.style.width='100%';o.b.querySelector('#enF').innerHTML=`<div class="en-fb ${ok>=4?'ok':'no'}">${ok} su 5.</div><details class="en-qb"><summary><b>Leggi i testi</b></summary>${T.s.map((s,i)=>`<p><b>${i+1}.</b> ${esc(s)}</p>`).join('')}</details>`;finBtn(o,ok*8,`${ok} su 5 nel Listening 3`)}}
function lisP4(){const[T]=pickT(B.L4||[],'l4'),o=shell('Part 4 · Listening'),ans={};
 o.b.innerHTML=`<div class="en-q">${esc(T.t)}</div><p class="sub">Un’intervista di qualche minuto. Leggi prima le 7 domande, poi ascolta. All’esame la senti due volte.</p><button class="en-play" id="enAll">▶ Ascolta l’intervista</button>`+
  T.q.map((q,i)=>`<div class="en-qb"><h4>${i+1}. ${esc(q[0])}</h4><div class="en-ch" data-q="${i}">${q[1].map((x,j)=>`<button data-j="${j}">${'ABC'[j]}. ${esc(x)}</button>`).join('')}</div></div>`).join('')+`<button class="en-btn" id="enChk">Controlla</button><div id="enF"></div>`;
 chooser(o,ans,true);let plays=0;
 o.b.querySelector('#enAll').onclick=function(){plays++;sayDialog(T.d);this.textContent=plays>=2?'▶ Ascolta ancora (all’esame finisce qui)':'▶ Ascolta di nuovo'};
 o.b.querySelector('#enChk').onclick=function(){if(o.done)return;o.done=1;let ok=0;T.q.forEach((q,i)=>{markAns(o,i,q[2],ans);if(ans[i]===q[2])ok++});try{speechSynthesis.cancel()}catch(e){}
  this.remove();o.pb.style.width='100%';o.b.querySelector('#enF').innerHTML=`<div class="en-fb ${ok>=5?'ok':'no'}">${ok} su 7.</div><details class="en-qb"><summary><b>Leggi l’intervista</b></summary>${T.d.map(([w,t])=>`<p><b>${w==='I'?'Interviewer':'Guest'}:</b> ${esc(t)}</p>`).join('')}</details>`;finBtn(o,ok*7,`${ok} su 7 nel Listening 4`)}}
/* cosa allenare oggi: la parte d'esame fatta meno volte */
const EXK=[['u1','Part 1 · Use of English'],['u2','Part 2 · Use of English'],['u3','Part 3 · Use of English'],['u4','Part 4 · Use of English'],['r5','Reading 5'],['l3','Listening 3'],['r6','Reading 6'],['l1','Listening 1'],['r7','Reading 7'],['l4','Listening 4'],['l2','Listening 2'],['wr','Writing'],['sp','Speaking']];
let pp=S.get('pp',{});const bump=k=>{if(EXK.some(x=>x[0]===k)){pp[k]=(pp[k]||0)+1;S.set('pp',pp)}};
const nextStep=()=>{const M=S.get('mock',[]);if(!M.length)return['mock','la simulazione d’esame: il tuo punto di partenza'];const[y,m,d]=M.at(-1).d.split('-').map(Number);if((new Date()-new Date(y,m-1,d))/864e5>=14)return['mock','la simulazione d’esame (una ogni 2 settimane)'];return todayPart()};
const todayPart=()=>EXK.slice().sort((a,b)=>(pp[a[0]]||0)-(pp[b[0]]||0))[0];
function readP5(){const T=X.R5[Math.floor(Math.random()*X.R5.length)],o=shell('Part 5 · Reading'),ans={};
 o.b.innerHTML=`<div class="en-q">${esc(T.t)}</div><p class="sub">Leggi il testo e scegli la risposta giusta. All’esame hai circa 18 minuti.</p><div class="en-txt">${T.p.map(x=>`<p>${esc(x)}</p>`).join('')}</div>`+T.q.map((q,i)=>`<div class="en-qb"><h4>${i+1}. ${esc(q[0])}</h4><div class="en-ch" data-q="${i}">${q[1].map((x,j)=>`<button data-j="${j}">${'ABCD'[j]}. ${esc(x)}</button>`).join('')}</div></div>`).join('')+`<button class="en-btn" id="enChk">Controlla</button><div id="enF"></div>`;
 chooser(o,ans,true);
 o.b.querySelector('#enChk').onclick=function(){if(o.done)return;o.done=1;let ok=0;T.q.forEach((q,i)=>{markAns(o,i,q[2],ans);if(ans[i]===q[2])ok++});
  o.pb.style.width='100%';this.remove();o.b.querySelector('#enF').innerHTML=`<div class="en-fb ${ok>=4?'ok':'no'}">${ok} su ${T.q.length}. ${ok>=4?'Ottimo: sei sul livello B2.':'Rileggi il paragrafo della domanda sbagliata: la risposta è sempre detta con altre parole.'}</div>`;finBtn(o,ok*8,`${ok} su ${T.q.length} nel Reading`)}}
function readP6(){const T=X.R6[Math.floor(Math.random()*X.R6.length)],o=shell('Part 6 · Reading'),L=Object.keys(T.s),ans={};
 o.b.innerHTML=`<div class="en-q">${esc(T.t)}</div><p class="sub">Sei frasi sono state tolte dal testo. Scegli quella giusta per ogni spazio: una frase è in più.</p><div class="en-txt">${T.parts.map(x=>/^\[\d\]$/.test(x)?`<b class="gap">${x.slice(1,2)}</b>`:esc(x)).join('')}</div><div class="en-qb">${L.map(k=>`<p style="margin:6px 0"><b>${k}</b> ${esc(T.s[k])}</p>`).join('')}</div>`+T.a.map((_,i)=>`<div class="en-qb"><h4>Spazio ${i+1}</h4><div class="en-ch" data-q="${i}">${L.map(k=>`<button data-j="${k}">${k}</button>`).join('')}</div></div>`).join('')+`<button class="en-btn" id="enChk">Controlla</button><div id="enF"></div>`;
 chooser(o,ans,false);
 o.b.querySelector('#enChk').onclick=function(){if(o.done)return;o.done=1;let ok=0;T.a.forEach((a,i)=>{markAns(o,i,a,ans);if(ans[i]===a)ok++});
  o.pb.style.width='100%';this.remove();o.b.querySelector('#enF').innerHTML=`<div class="en-fb ${ok>=4?'ok':'no'}">${ok} su 6. Trucco: guarda le parole prima e dopo lo spazio (this, then, however, it): sono loro che legano le frasi.</div>`;finBtn(o,ok*8,`${ok} su 6 nel Reading`)}}
function readP7(){const T=X.R7[Math.floor(Math.random()*X.R7.length)],o=shell('Part 7 · Reading'),L=Object.keys(T.x),ans={};
 o.b.innerHTML=`<div class="en-q">${esc(T.t)}</div><p class="sub">Leggi i quattro testi. Per ogni domanda scegli la persona giusta (A–D).</p>`+L.map(k=>`<div class="en-txt"><b>${k}</b> ${esc(T.x[k])}</div>`).join('')+T.q.map((q,i)=>`<div class="en-qb"><h4>${i+1}. Which person ${esc(q[0])}</h4><div class="en-ch" data-q="${i}">${L.map(k=>`<button data-j="${k}">${k}</button>`).join('')}</div></div>`).join('')+`<button class="en-btn" id="enChk">Controlla</button><div id="enF"></div>`;
 chooser(o,ans,false);
 o.b.querySelector('#enChk').onclick=function(){if(o.done)return;o.done=1;let ok=0;T.q.forEach((q,i)=>{markAns(o,i,q[1],ans);if(ans[i]===q[1])ok++});
  o.pb.style.width='100%';this.remove();o.b.querySelector('#enF').innerHTML=`<div class="en-fb ${ok>=7?'ok':'no'}">${ok} su ${T.q.length}. Le parole delle domande non sono mai quelle del testo: cerca lo stesso significato.</div>`;finBtn(o,ok*5,`${ok} su ${T.q.length} nel Reading`)}}
function lisP1(){const o=shell('Part 1 · Listening'),Q=shuffle(X.L1).slice(0,5);let k=0,ok=0;
 const next=()=>{if(k>=Q.length){o.pb.style.width='100%';o.b.innerHTML=`<div class="en-big">🎧</div><div class="en-q" style="text-align:center">${ok} su ${Q.length}</div>`;finBtn(o,ok*8,`${ok} su ${Q.length} nel Listening`);return}const q=Q[k];let ans=false;
  o.b.innerHTML=`<p class="sub" style="font-weight:800">Brano ${k+1} di ${Q.length} · all’esame lo senti due volte</p><button class="en-play">▶ Ascolta</button><div class="en-q">${esc(q.q)}</div>${q.o.map((x,j)=>`<button class="en-opt" data-j="${j}">${'ABC'[j]}. ${esc(x)}</button>`).join('')}<div id="enF"></div>`;
  o.b.querySelector('.en-play').onclick=()=>sayLong(q.s);setTimeout(()=>sayLong(q.s),400);
  o.b.querySelectorAll('.en-opt').forEach(b=>b.onclick=()=>{if(ans)return;ans=true;const r=+b.dataset.j===q.a;if(r)ok++;o.b.querySelectorAll('.en-opt').forEach(x=>{if(+x.dataset.j===q.a)x.classList.add('ok')});if(!r)b.classList.add('no');
   o.b.querySelector('#enF').innerHTML=`<div class="en-fb ${r?'ok':'no'}">Testo: “${esc(q.s)}”</div><button class="en-btn">Avanti →</button>`;o.b.querySelector('#enF .en-btn').onclick=()=>{k++;o.pb.style.width=(k/Q.length*100)+'%';next()}})};next()}
function lisP2(){const T=X.L2[Math.floor(Math.random()*X.L2.length)],o=shell('Part 2 · Listening');
 o.b.innerHTML=`<div class="en-q">${esc(T.t)}</div><p class="sub">Senti una persona che parla. Completa le frasi con una o poche parole. Leggi prima le frasi, poi premi Ascolta (all’esame si sente due volte).</p><button class="en-play">▶ Ascolta</button>`+T.g.map((g,i)=>`<div class="en-qb"><h4 style="font-weight:700">${i+1}. ${esc(g[0])} <input data-i="${i}" style="font:inherit;font-size:17px;font-weight:800;border:2px solid #ddd6f3;border-radius:10px;padding:6px 8px;width:150px;max-width:100%" autocomplete="off" autocapitalize="off" aria-label="Risposta ${i+1}"> ${esc(g[1])}</h4></div>`).join('')+`<button class="en-btn" id="enChk">Controlla</button><div id="enF"></div>`;
 let plays=0;o.b.querySelector('.en-play').onclick=function(){plays++;sayLong(T.s,.95);this.textContent=plays>=2?'▶ Ascolta ancora (all’esame finisce qui)':'▶ Ascolta di nuovo'};
 o.b.querySelector('#enChk').onclick=function(){let ok=0;T.g.forEach((g,i)=>{const inp=o.b.querySelector(`[data-i="${i}"]`),v=norm(inp.value),r=g[2].some(a=>norm(a)===v);if(r)ok++;inp.style.borderColor=r?'#21b36b':'#e8322a';if(!r)inp.insertAdjacentHTML('afterend',` <small style="color:#168a51;font-weight:900">${esc(g[2][0])}</small>`);inp.disabled=true});
  this.remove();o.pb.style.width='100%';try{speechSynthesis.cancel()}catch(e){}o.b.querySelector('#enF').innerHTML=`<div class="en-fb ${ok>=7?'ok':'no'}">${ok} su 10. All’esame anche l’ortografia conta.</div><details class="en-qb"><summary><b>Leggi il testo</b></summary><p>${esc(T.s)}</p></details>`;finBtn(o,ok*5,`${ok} su 10 nel Listening`)}}
const wcount=t=>(t.trim().match(/\S+/g)||[]).length;
const errHTML=a=>(a||[]).map(x=>`<div class="en-err"><s>${esc(x.wrong)}</s> → <b>${esc(x.right)}</b><br>${esc(x.why_it)}</div>`).join('');
function writing(){const o=shell('Writing'),dr=S.get('wr',{});o.pb.style.width='100%';
 o.b.innerHTML=`<div class="en-q">Writing</div><p class="sub">All’esame: la Part 1 è un essay obbligatorio, la Part 2 la scegli tu (email, review, article). 140–190 parole, circa 40 minuti ciascuno. Claude corregge con i 4 criteri Cambridge.</p>`+X.W.map((w,i)=>`<button class="en-row" data-w="${i}" style="width:100%;text-align:left"><div><b>${esc(w.t)}</b><small>${w.k==='essay'?'Part 1 · essay':'Part 2 · '+w.k}${dr[i]?' · bozza: '+wcount(dr[i])+' parole':''}</small></div><div style="font-size:22px">✍️</div></button>`).join('');
 o.b.onclick=e=>{const b=e.target.closest('[data-w]');if(b)writeTask(o,+b.dataset.w)}}
function writeTask(o,i){const w=X.W[i],dr=S.get('wr',{});o.b.onclick=null;
 o.b.innerHTML=`<button class="en-row" id="enBk" style="width:auto">‹ Tutti i compiti</button><div class="en-q" style="font-size:22px">${esc(w.t)}</div><div class="en-txt" style="white-space:normal">${esc(w.d)}<p style="margin:10px 0 0"><b>${esc(w.q)}</b></p>${w.n.length?`<p style="margin:8px 0 0">Notes — write about:</p><ol style="margin:4px 0 0">${w.n.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:''}</div>
 <textarea class="en-ta" placeholder="Write here… (140–190 words)" spellcheck="false" aria-label="Il tuo testo">${esc(dr[i]||'')}</textarea>${(window.ENGB&&ENGB.MOD&&ENGB.MOD[i])?`<details class="en-qb" style="margin-top:10px"><summary><b>📄 Testo modello B2</b> <small>(leggilo dopo aver scritto il tuo)</small></summary><p style="white-space:pre-line;margin:10px 0">${esc(ENGB.MOD[i][0])}</p><p class="sub" style="margin:0"><b>Perché funziona:</b> ${esc(ENGB.MOD[i][1])}</p></details>`:''}<div class="en-wc"></div><button class="en-btn" id="enFix">Correggi con Claude</button><div id="enFb"></div>`;
 const ta=o.b.querySelector('textarea'),wc=o.b.querySelector('.en-wc');const up=()=>{const n=wcount(ta.value);wc.textContent=n+' parole'+(n<140?' · ne servono almeno 140':n>190?' · sei oltre 190: taglia':' · lunghezza giusta');wc.className='en-wc '+(n>=140&&n<=190?'ok':'no');const d=S.get('wr',{});d[i]=ta.value;S.set('wr',d)};ta.oninput=up;up();
 o.b.querySelector('#enBk').onclick=()=>{o.close();writing()};
 o.b.querySelector('#enFix').onclick=async function(){const t=ta.value.trim();if(wcount(t)<60){toastE('Scrivi almeno 60 parole prima della correzione');return}this.disabled=true;this.textContent='Claude sta correggendo…';
  SMP=SMP||await useCap('sample');if(!SMP){this.disabled=false;this.textContent='Correggi con Claude';const pr=`Sei un esaminatore Cambridge B2 First. Correggi questo ${w.k} scritto da uno studente italiano che punta al B2.\nCOMPITO: ${w.d} ${w.q} ${w.n.length?'Note: '+w.n.join('; '):''}\nTESTO:\n${t}\n\nDammi: un voto da 0 a 5 per Content, Communicative Achievement, Organisation e Language (scala ufficiale B2 First), il totale su 20, gli errori uno per uno con la correzione e il perché in italiano semplice, e alla fine una versione migliorata.`;
  o.b.querySelector('#enFb').innerHTML=`<div class="en-fbk">Qui la correzione automatica non c’è (funziona solo dentro l’app su Claude). Fai così: tocca <b>Copia per Claude</b>, apri l’app Claude e incolla nella chat: ti corregge con i criteri Cambridge.<button class="en-btn" id="enCp" style="margin-top:10px">📋 Copia per Claude</button><textarea class="en-ta" style="display:none;min-height:120px"></textarea></div>`;
  const cp=o.b.querySelector('#enCp'),tx=o.b.querySelector('#enFb textarea');cp.onclick=async()=>{let ok=false;try{await Promise.race([navigator.clipboard.writeText(pr),new Promise((_,r)=>setTimeout(r,1500))]);ok=true}catch(e){}if(!ok){tx.style.display='block';tx.value=pr;tx.select();try{ok=document.execCommand('copy')}catch(e){}}cp.textContent=ok?'✅ Copiato: incollalo nella chat di Claude':'Seleziona il testo qui sotto e copialo'};return}
  const prompt=`You are an experienced Cambridge B2 First examiner. Assess this ${w.k} written by an Italian learner aiming at B2.\nTASK: ${w.d} ${w.q} ${w.n.length?'Notes: '+w.n.join('; '):''}\nTEXT:\n<<<\n${t}\n>>>\nUse the official B2 First writing assessment scale: Content, Communicative Achievement, Organisation, Language, each from 0 to 5. Be honest and specific, like a real examiner. Explanations must be in simple Italian.\nReply ONLY with JSON: {"scores":{"content":0,"communicative":0,"organisation":0,"language":0},"summary_it":"2-3 short sentences in Italian","strengths_it":["..."],"errors":[{"wrong":"exact words from the text","right":"corrected words","why_it":"short reason in Italian"}],"better":"an improved version of the whole text, same ideas, natural B2+ English, 140-190 words"}. Max 8 errors, the most important first.`;
  try{const r=await SMP.json(prompt,{modelTier:'default'});const sc=r.scores||{},tot=['content','communicative','organisation','language'].reduce((a,k)=>a+(+sc[k]||0),0);
   o.b.querySelector('#enFb').innerHTML=`<div class="en-fbk"><b style="font-size:20px">${tot}/20</b> <span class="sub">(${tot>=12?'livello B2':'sotto il B2: si può migliorare'})</span><div class="sc">${[['content','Contenuto'],['communicative','Efficacia'],['organisation','Organizzazione'],['language','Lingua']].map(([k,l])=>`<div><b>${+sc[k]||0}</b>${l}</div>`).join('')}</div><p>${esc(r.summary_it||'')}</p>${(r.strengths_it||[]).length?`<p><b>Cosa va bene:</b> ${(r.strengths_it||[]).map(esc).join(' · ')}</p>`:''}${errHTML(r.errors)}<details style="margin-top:10px"><summary><b>La versione migliorata</b></summary><p style="white-space:pre-line">${esc(r.better||'')}</p></details></div>`;
   const h=S.get('wrfb',[]);h.push({d:today(),i,tot});S.set('wrfb',h);markT('exam');mark();gain(15+tot)}
  catch(e){o.b.querySelector('#enFb').innerHTML=`<div class="en-fbk">Non sono riuscito a correggere: ${esc(e.message||e.code||'riprova tra poco')}.</div>`}
  this.disabled=false;this.textContent='Correggi di nuovo'}}
function speaking(){const o=shell('Speaking');o.pb.style.width='100%';useCap('dictation').then(d=>{DIC=d});
 o.b.innerHTML=`<div class="en-q">Speaking</div><p class="sub">La voce ti fa la domanda, tu rispondi a voce (o scrivendo). Poi Claude ti dice cosa migliorare. All’esame si parla in coppia, per 14 minuti.</p>
 <button class="en-row" data-p="p1" style="width:100%;text-align:left"><div><b>Part 1 · Interview</b><small>Domande su di te: rispondi con 2–3 frasi</small></div><div style="font-size:22px">🗣️</div></button>
 <button class="en-row" data-p="p2" style="width:100%;text-align:left"><div><b>Part 2 · Long turn</b><small>Confronta due foto per 1 minuto</small></div><div style="font-size:22px">🖼️</div></button>
 <button class="en-row" data-p="p4" style="width:100%;text-align:left"><div><b>Part 4 · Discussion</b><small>Domande generali: la tua opinione con un esempio</small></div><div style="font-size:22px">💬</div></button>`;
 o.b.onclick=e=>{const b=e.target.closest('[data-p]');if(b){o.b.onclick=null;speakQ(o,b.dataset.p)}}}
function speakQ(o,part){const SP=X.SP;let q,prompt;
 if(part==='p2'){const p=SP.p2[Math.floor(Math.random()*SP.p2.length)];q=p.q;prompt=`Picture 1 shows ${p.a}. Picture 2 shows ${p.b}. ${p.q}`;
  o.b.innerHTML=`<div class="en-q" style="font-size:22px">Part 2 · Long turn</div><div class="en-qb"><p style="margin:0"><b>Foto 1:</b> ${esc(p.a)}</p><p style="margin:6px 0 0"><b>Foto 2:</b> ${esc(p.b)}</p><p class="sub" style="margin:8px 0 0">Parla per circa 1 minuto. Usa: Both pictures show…, whereas…, It looks as if…</p></div>`}
 else{q=SP[part][Math.floor(Math.random()*SP[part].length)];prompt=q;o.b.innerHTML=`<div class="en-q" style="font-size:22px">${part==='p1'?'Part 1 · Interview':'Part 4 · Discussion'}</div>`}
 o.b.insertAdjacentHTML('beforeend',`<button class="en-play" id="enAsk">🔊 ${esc(q)}</button><textarea class="en-ta" style="min-height:150px" placeholder="La tua risposta: parla con il microfono o scrivi" aria-label="La tua risposta"></textarea><button class="en-btn" id="enMic" style="background:#e8322a;box-shadow:0 5px 0 #a91f19">🎙 Rispondi a voce</button><button class="en-btn" id="enEval">Valuta con Claude</button><button class="en-row" id="enOther" style="width:100%;justify-content:center;margin-top:10px"><b>Un’altra domanda</b></button><div id="enFb"></div>`);
 const ta=o.b.querySelector('textarea');o.b.querySelector('#enAsk').onclick=()=>say(q);setTimeout(()=>say(q),300);
 o.b.querySelector('#enOther').onclick=()=>speakQ(o,part);
 const mic=o.b.querySelector('#enMic');
 const SRc=window.SpeechRecognition||window.webkitSpeechRecognition;let t0=0,tiv=null;const tick=on=>{clearInterval(tiv);if(on){t0=Date.now();tiv=setInterval(()=>{const s2=Math.round((Date.now()-t0)/1000);mic.textContent='■ Ho finito · '+s2+' s'+(part==='p2'&&s2>=60?' ✓ 1 minuto':'')},500)}};
 if(!DIC&&SRc){let rec=null,on=false,base='';mic.onclick=()=>{if(on){rec&&rec.stop();return}try{rec=new SRc();rec.lang='en-GB';rec.continuous=true;rec.interimResults=true;base=ta.value?ta.value+' ':'';
   rec.onresult=e=>{let fin='',tmp='';for(let k=e.resultIndex;k<e.results.length;k++){const r=e.results[k];if(r.isFinal)fin+=r[0].transcript+' ';else tmp+=r[0].transcript}base+=fin;ta.value=base+tmp};
   rec.onend=()=>{on=false;tick(false);mic.textContent='🎙 Rispondi a voce'};rec.onerror=e=>{toastE(e.error==='not-allowed'?'Microfono non permesso: scrivi la risposta':'Il microfono si è fermato')};rec.start();on=true;tick(true)}catch(e){toastE('Dettatura non disponibile su questo browser: scrivi la risposta')}}}
 else if(!DIC){mic.style.display='none'}else{let on=false,base='';DIC.onFinal(({text})=>{base+=text+' ';ta.value=base});DIC.onPartial(({text})=>{ta.value=base+text});DIC.onState(({state})=>{on=state==='listening';mic.textContent=on?'■ Ho finito':'🎙 Rispondi a voce'});
  mic.onclick=()=>{if(on){DIC.stop().catch(()=>{});return}base=ta.value?ta.value+' ':'';DIC.start().catch(e=>toastE(e&&e.code==='not_granted'?'Microfono non permesso: scrivi la risposta':'Dettatura non partita'))}}
 o.b.querySelector('#enEval').onclick=async function(){const t=ta.value.trim();if(wcount(t)<8){toastE('Rispondi con almeno una o due frasi');return}this.disabled=true;this.textContent='Claude sta ascoltando…';
  SMP=SMP||await useCap('sample');if(!SMP){this.disabled=false;this.textContent='Valuta con Claude';const pr=`Sei un esaminatore Cambridge B2 First (Speaking). La domanda era: "${prompt}". La mia risposta (trascritta dalla voce): ${t}\n\nDimmi in italiano semplice: il livello stimato (B1, B2 o C1), cosa va bene, fino a 5 errori con la correzione e il perché, e come potrei dirlo meglio in 3-5 frasi naturali di livello B2.`;
  o.b.querySelector('#enFb').innerHTML=`<div class="en-fbk">Qui la valutazione automatica non c’è (funziona solo dentro l’app su Claude). Tocca <b>Copia per Claude</b> e incolla nella chat di Claude.<button class="en-btn" id="enCp2" style="margin-top:10px">📋 Copia per Claude</button><textarea class="en-ta" style="display:none;min-height:100px"></textarea></div>`;
  const cp=o.b.querySelector('#enCp2'),tx=o.b.querySelector('#enFb textarea');cp.onclick=async()=>{let ok=false;try{await Promise.race([navigator.clipboard.writeText(pr),new Promise((_,r)=>setTimeout(r,1500))]);ok=true}catch(e){}if(!ok){tx.style.display='block';tx.value=pr;tx.select();try{ok=document.execCommand('copy')}catch(e){}}cp.textContent=ok?'✅ Copiato: incollalo nella chat di Claude':'Seleziona il testo qui sotto e copialo'};return}
  try{const r=await SMP.json(`You are a Cambridge B2 First speaking examiner. The question was: "${prompt}". The Italian candidate answered (transcribed from speech, ignore punctuation): <<<${t}>>>. Give short, encouraging, honest feedback. Explanations in simple Italian. Reply ONLY with JSON: {"level":"B1, B2 or C1 (estimate)","good_it":["..."],"fix":[{"wrong":"words he said","right":"better words","why_it":"short reason in Italian"}],"better":"a natural B2 answer that uses his ideas, 3-5 sentences","tip_it":"one practical tip in Italian"}. Max 5 fixes.`,{modelTier:'default'});
   o.b.querySelector('#enFb').innerHTML=`<div class="en-fbk"><b style="font-size:20px">Livello stimato: ${esc(r.level||'?')}</b>${(r.good_it||[]).length?`<p><b>Bene:</b> ${(r.good_it||[]).map(esc).join(' · ')}</p>`:''}${errHTML(r.fix)}<p><b>Come potresti dirlo:</b> “${esc(r.better||'')}” <button class="en-row" data-say style="display:inline-flex;margin:0;padding:4px 10px" aria-label="Ascolta">🔊</button></p><p class="sub">💡 ${esc(r.tip_it||'')}</p></div>`;
   o.b.querySelector('[data-say]').onclick=()=>say(r.better||'');markT('exam');mark();gain(15)}
  catch(e){o.b.querySelector('#enFb').innerHTML=`<div class="en-fbk">Non sono riuscito a valutare: ${esc(e.message||e.code||'riprova')}.</div>`}
  this.disabled=false;this.textContent='Valuta di nuovo'}}

/* ---------- simulazione: Reading & Use of English completo, 75 minuti ---------- */
function mockExam(){const o=shell('Part · Simulazione d’esame'),E2=window.ENGD,X2=window.ENGX||{};
 const BB=window.ENGB||{},T1=pickT(BB.U1,'m1')[0],T2=pickT(BB.U2,'m2')[0],T3=pickT(BB.U3,'m3')[0],P4=shuffle(KTP()).slice(0,6),R5=X2.R5[Math.floor(Math.random()*X2.R5.length)],R6=X2.R6[Math.floor(Math.random()*X2.R6.length)],R7=X2.R7[Math.floor(Math.random()*X2.R7.length)],L6=Object.keys(R6.s),L7=Object.keys(R7.x);
 const ans={};let left=75*60;const fmt=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');o.tm.textContent=fmt(left);
 o.iv=setInterval(()=>{left--;o.tm.textContent=fmt(Math.max(0,left));if(left===600)toastE('Mancano 10 minuti');if(left<=0){clearInterval(o.iv);toastE('Tempo scaduto: consegno io');grade()}},1000);
 const ch=(id,opts)=>`<div class="en-ch" data-q="${id}">${opts.map(([v,l])=>`<button data-j="${esc(v)}">${esc(l)}</button>`).join('')}</div>`;
 const inp=id=>`<input data-in="${id}" autocomplete="off" autocapitalize="off" spellcheck="false" style="font:inherit;font-size:17px;font-weight:800;border:2px solid #ddd6f3;border-radius:10px;padding:6px 8px;width:190px;max-width:100%" aria-label="Risposta">`;
 const H=t=>`<h2 style="margin:26px 0 4px">${t}</h2>`;
 o.b.innerHTML=`<div class="en-q">Simulazione: Reading & Use of English</div><p class="sub">7 parti, 75 minuti, come all’esame. Il tempo è in alto a destra. Rispondi a tutto, poi “Consegna”. Puoi saltare e tornare indietro.</p>`+
 H('Part 1 · '+esc(T1.t))+`<div class="en-txt" style="line-height:1.8">${gapHTML(T1,0)}</div>`+T1.o.map((op,i)=>`<div class="en-qb"><h4>${i+1}.</h4>${ch('p1-'+i,shuffle([0,1,2,3]).map((j,k)=>[j,'ABCD'[k]+'. '+op[j]]))}</div>`).join('')+
 H('Part 2 · '+esc(T2.t))+`<div class="en-txt" style="line-height:1.8">${gapHTML(T2,8)}</div>`+T2.a.map((q,i)=>`<div class="en-qb"><h4 style="font-weight:700">${i+9}.</h4>${inp('p2-'+i)}</div>`).join('')+
 H('Part 3 · '+esc(T3.t))+`<div class="en-txt" style="line-height:1.8">${gapHTML(T3,16,true)}</div>`+T3.w.map((w,i)=>`<div class="en-qb"><h4 style="font-weight:700">${i+17}. <b style="color:var(--co)">${esc(w)}</b></h4>${inp('p3-'+i)}</div>`).join('')+
 H('Part 4 · da 2 a 5 parole')+P4.map((q,i)=>`<div class="en-qb"><h4 style="font-weight:700">${i+25}. ${esc(q[0])} <b style="color:var(--pr)">${esc(q[1])}</b><br>${esc(q[2])} … ${esc(q[3])}</h4>${inp('p4-'+i)}</div>`).join('')+
 H('Part 5 · '+esc(R5.t))+`<div class="en-txt">${R5.p.map(x=>`<p>${esc(x)}</p>`).join('')}</div>`+R5.q.map((q,i)=>`<div class="en-qb"><h4>${i+31}. ${esc(q[0])}</h4>${ch('p5-'+i,q[1].map((x,j)=>[j,'ABCD'[j]+'. '+x]))}</div>`).join('')+
 H('Part 6 · '+esc(R6.t))+`<div class="en-txt">${R6.parts.map(x=>/^\[\d\]$/.test(x)?`<b class="gap">${+x.slice(1,2)+36}</b>`:esc(x)).join('')}</div><div class="en-qb">${L6.map(k=>`<p style="margin:6px 0"><b>${k}</b> ${esc(R6.s[k])}</p>`).join('')}</div>`+R6.a.map((_,i)=>`<div class="en-qb"><h4>${i+37}.</h4>${ch('p6-'+i,L6.map(k=>[k,k]))}</div>`).join('')+
 H('Part 7 · '+esc(R7.t))+L7.map(k=>`<div class="en-txt"><b>${k}</b> ${esc(R7.x[k])}</div>`).join('')+R7.q.map((q,i)=>`<div class="en-qb"><h4>${i+43}. Which person ${esc(q[0])}</h4>${ch('p7-'+i,L7.map(k=>[k,k]))}</div>`).join('')+
 `<button class="en-btn" id="enHand">Consegna</button><div id="enF"></div>`;
 o.b.addEventListener('click',e=>{const b=e.target.closest('.en-ch button');if(!b||o.done)return;const g=b.parentElement;g.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));ans[g.dataset.q]=b.dataset.j});
 const val=id=>norm((o.b.querySelector(`[data-in="${id}"]`)||{}).value||'');
 function grade(){if(o.done)return;o.done=1;clearInterval(o.iv);const sc={};const add=(k,m,ok,id,right)=>{sc[k]=sc[k]||[0,0];sc[k][1]+=m;if(ok)sc[k][0]+=m;
   const g=o.b.querySelector(`[data-q="${id}"]`);if(g)g.querySelectorAll('button').forEach(x=>{x.classList.remove('on');if(x.dataset.j===String(right))x.classList.add('ok');else if(ans[id]===x.dataset.j)x.classList.add('no')});
   const i2=o.b.querySelector(`[data-in="${id}"]`);if(i2){i2.disabled=true;i2.style.borderColor=ok?'#21b36b':'#e8322a';if(!ok)i2.insertAdjacentHTML('afterend',` <small style="color:#168a51;font-weight:900">${esc(right)}</small>`)}};
  T1.a.forEach((a,i)=>add(1,1,ans['p1-'+i]===String(a),'p1-'+i,a));
  T2.a.forEach((acc,i)=>add(2,1,acc.some(a=>norm(a)===val('p2-'+i)),'p2-'+i,acc.join(' / ')));
  T3.a.forEach((acc,i)=>add(3,1,acc.some(a=>norm(a)===val('p3-'+i)),'p3-'+i,acc.join(' / ')));
  P4.forEach((q,i)=>add(4,2,q[5].some(a=>norm(a)===val('p4-'+i)),'p4-'+i,q[4]));
  R5.q.forEach((q,i)=>add(5,2,ans['p5-'+i]===String(q[2]),'p5-'+i,q[2]));
  R6.a.forEach((a,i)=>add(6,2,ans['p6-'+i]===a,'p6-'+i,a));
  R7.q.forEach((q,i)=>add(7,1,ans['p7-'+i]===q[1],'p7-'+i,q[1]));
  const tot=Object.values(sc).reduce((a,x)=>a+x[0],0),max=Object.values(sc).reduce((a,x)=>a+x[1],0),pc=Math.round(tot/max*100),used=75*60-Math.max(0,left);
  const H2=S.get('mock',[]);H2.push({d:today(),tot,max,t:used});S.set('mock',H2);
  o.b.querySelector('#enHand')?.remove();o.pb.style.width='100%';o.tm.textContent='';
  o.b.querySelector('#enF').innerHTML=`<div class="en-fbk"><b style="font-size:26px">${tot} su ${max} · ${pc}%</b><p class="sub">Tempo usato: ${fmt(used)} su 75:00</p><div class="sc" style="grid-template-columns:repeat(7,minmax(0,1fr))">${[1,2,3,4,5,6,7].map(k=>`<div><b>${sc[k][0]}</b>P${k}<br><small>su ${sc[k][1]}</small></div>`).join('')}</div>
  <p>${pc>=60?'Sei vicino o sopra la sufficienza del B2.':'Sotto la sufficienza: lavora sulle parti con il punteggio più basso.'} <span class="sub">Indicativo: intorno al 60% delle risposte giuste si è di solito vicino al 160 della scala Cambridge, ma non è il calcolo ufficiale.</span></p>
  ${H2.length>1?`<p class="sub">Le tue simulazioni: ${H2.slice(-6).map(x=>Math.round(x.tot/x.max*100)+'%').join(' → ')}</p>`:''}</div>`;
  o.b.querySelector('#enF').scrollIntoView({behavior:'smooth'});finBtn(o,tot,`Simulazione: ${pc}%`)}
 o.b.querySelector('#enHand').onclick=grade}
const G={
 sprint(){const C=CARDS();choiceGame('Sprint',mcFromCards(C,60),{time:60})},
 listen(){const C=shuffle(CARDS().filter(c=>!/[\/(]/.test(c.en)&&c.en.split(' ').length<=3)).slice(0,10);
  typeGame('Ascolta e scrivi',C.map(c=>({audio:c.en,q:'Scrivi quello che senti · '+c.it,acc:[c.en],c,show:c.en,lab:'Ascolta e scrivi'})))},
 fix(){reel(CARDS().filter(c=>c.fix),'Le correzioni')},
 kitw(){reel(shuffle(KITC('w')),'Writing kit')},
 kits(){reel(shuffle(KITC('s')),'Speaking kit')},
 stars(){reel(CARDS().filter(c=>c.star),'Le stelline')},
 cards(){reel()},errs:errReview,l3:lisP3,l4:lisP4,u1:()=>uoe(1),u2:()=>uoe(2),u3:()=>uoe(3),u4:()=>uoe(4),mc:()=>uoe(1),oc:()=>uoe(2),wf:()=>uoe(3),kt:()=>uoe(4),
 quick(){G[['mcq','ocq','wfq','ktq'][Math.floor(Math.random()*4)]]()},
 b2(){const o=shell('Parole B2'),C=B2C(),T=[...new Set(C.map(c=>c.b2))];o.pb.style.width='100%';
  o.b.innerHTML=`<div class="en-q">Parole B2 per argomento</div><p class="sub">Parole e espressioni che all’esame escono spesso, oltre a quelle del tuo quaderno. Ogni giorno nelle carte ne arrivano alcune nuove; qui puoi scegliere tu l’argomento. Se una la sai già, toccando “Lo so” non torna più.</p>`+T.map(t=>{const L=C.filter(c=>c.b2===t),n=L.filter(isNew).length;return `<button class="en-row" data-t="${esc(t)}" style="width:100%;text-align:left"><div><b>${esc(t)}</b><small>${L.length} parole · ${n?n+' da scoprire':'tutte viste'}${L.filter(due).length?' · '+L.filter(due).length+' da ripassare':''}</small></div><div style="font-size:22px">›</div></button>`}).join('');
  o.b.onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;const L=C.filter(c=>c.b2===b.dataset.t),list=[...L.filter(due),...L.filter(isNew)].slice(0,15);o.close();if(!list.length){toastE('Per ora le hai viste tutte: tornano quando è il momento');return}reel(list,'Parole B2')}},
 mcq(){choiceGame('Part 1 · Multiple-choice cloze',shuffle(E.MC).slice(0,10).map(m=>({q:m[0],o:m[1],a:m[2],lab:'Scegli la parola giusta'})))},
 ocq(){typeGame('Part 2 · Open cloze',shuffle(E.OC).slice(0,10).map(m=>({q:m[0],acc:[].concat(m[1]),lab:'Una parola sola',ph:'una parola'})))},
 wfq(){typeGame('Part 3 · Word formation',shuffle(E.WF).slice(0,8).map(m=>({html:esc(m[0]).replace('___','<u>&nbsp;?&nbsp;</u>')+`<div style="margin-top:10px;font-size:18px;color:var(--co)">${esc(m[1])}</div>`,q:m[0],acc:[m[2]],lab:'Trasforma la parola in blu'})))},
 ktq(){typeGame('Part 4 · Key word transformation',shuffle(KTP()).slice(0,6).map(m=>({html:`${esc(m[0])}<div style="margin-top:10px;font-size:20px;color:var(--pr)">${esc(m[1])}</div><div style="margin-top:10px;font-size:20px">${esc(m[2])} … ${esc(m[3])}</div>`,q:m[0],acc:m[5],show:m[4],lab:'Da 2 a 5 parole, con la parola rossa',ph:'2–5 parole'})))},
 mock:mockExam,r5:readP5,r6:readP6,r7:readP7,l1:lisP1,l2:lisP2,wr:writing,sp:speaking,
 map(){const o=shell('Mappa');o.b.innerHTML=`<div class="en-q">Com’è fatto il B2 First</div><p class="sub">${esc(E.SC)}</p>`+E.EX.map(p=>`<h2 style="margin:22px 0 4px">${esc(p.t)}</h2><p class="sub" style="margin:0">${esc(p.d)}</p>`+p.parts.map(x=>`<div class="en-part"><b>${esc(x[0])} · ${esc(x[1])}</b><div style="margin-top:4px">${esc(x[2])}</div></div>`).join('')).join('')+`<p class="sub" style="margin-top:18px">In questa app alleni tutte e quattro le prove: Use of English (parti 1–4), Reading (parti 5–7), Listening (tutte e 4 le parti, con la voce britannica), Writing corretto da Claude con i criteri Cambridge e Speaking a voce.</p>`;o.pb.style.width='100%'},
 book(){const o=shell('Quaderno');let q='';const draw=()=>{const ql=q.toLowerCase();const L=CARDS().filter(c=>!ql||(c.en+' '+c.it).toLowerCase().includes(ql));
  o.b.querySelector('#enL').innerHTML=L.map(c=>{const b=box[c.id];return `<div class="en-row"><div><b>${esc(c.en)}</b>${c.fix?' ✍️':''}${c.star?' ⭐':''}<small>${esc(c.it)}</small></div><div style="text-align:right;white-space:nowrap">${b?['🌱','🌿','🌿','🌳','🌳','🏆'][b.b]:'·'}<br><button aria-label="Ascolta" data-s="${esc(c.id)}" style="font-size:20px;min-height:36px">🔊</button></div></div>`}).join('')||'<p class="sub">Nessuna parola trovata.</p>'};
  o.b.innerHTML=`<div class="en-q">Il tuo quaderno</div><p class="sub">${CARDS().length} parole · 🌱 nuova, 🌿 la stai imparando, 🌳 sicura, 🏆 fissata</p>
  <details class="en-part"><summary><b>+ Aggiungi una parola nuova del corso</b></summary><input class="en-search" id="nEn" placeholder="In inglese"><input class="en-search" id="nIt" placeholder="In italiano"><input class="en-search" id="nEx" placeholder="Una frase d’esempio (facoltativa)"><button class="en-btn" id="nAdd">Aggiungi</button></details>
  <input class="en-search" type="search" placeholder="Cerca: rip-off, scalo, mutuo…" aria-label="Cerca"><div id="enL"></div>`;o.pb.style.width='100%';
  o.b.querySelector('.en-search[type=search]').oninput=e=>{q=e.target.value;draw()};
  o.b.querySelector('#nAdd').onclick=()=>{const en=o.b.querySelector('#nEn').value.trim(),it=o.b.querySelector('#nIt').value.trim();if(!en||!it){toastE('Scrivi la parola in inglese e in italiano');return}
   mine.push({k:Date.now().toString(36),en,it,ex:o.b.querySelector('#nEx').value.trim()});S.set('mine',mine);['#nEn','#nIt','#nEx'].forEach(s=>o.b.querySelector(s).value='');toastE('Aggiunta: '+en);draw()};
  o.b.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b){const c=CARDS().find(x=>x.id===b.dataset.s);if(c)say(c.en)}});draw()}};
function toastE(t){const el=document.getElementById('toast');if(!el)return;el.textContent=t;el.classList.add('on');clearTimeout(toastE.t);toastE.t=setTimeout(()=>el.classList.remove('on'),2600)}
window.ENG={render};render();
}
}
