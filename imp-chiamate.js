/* "Ti chiamano per un lavoro": situazioni concrete per allenare in pochi minuti misure, tempi, materiale e prezzo.
   Le misure cambiano ogni volta; i conti li fa IMPK.calc (imp-costi.js) con i prezzi del listino di papà
   e le ore/consumi stimati (modificabili in "Quanto costa un lavoro"). Nessun cliente vero: nomi di fantasia. */
(function(){
const r=(a,b,st)=>{st=st||.1;return Math.round((a+Math.random()*(b-a))/st)*st};
const f=n=>String(Math.round(n*100)/100).replace('.',',');
window.IMPCH=[
 {job:'pitt',who:'la signora Laura',gen:()=>({l:r(3.5,6,.5),w:r(3,4.5,.5),h:2.7}),
  say:d=>`“Buongiorno, devo ridipingere il soggiorno: è ${f(d.l)} per ${f(d.w)}, alto ${f(d.h)}. Pareti e soffitto, sono in buono stato. Quanto mi costa e quanto ci mettete?”`,
  q:d=>2*(d.l+d.w)*d.h+d.l*d.w,how:d=>`Pareti: perimetro ${f(2*(d.l+d.w))} m × altezza ${f(d.h)} = ${f(2*(d.l+d.w)*d.h)} m², più il soffitto ${f(d.l)} × ${f(d.w)} = ${f(d.l*d.w)} m². Porte e finestre piccole di solito non si tolgono.`},
 {job:'into',who:'il signor Paolo',gen:()=>({l:r(4,8,.5),h:2.7}),
  say:d=>`“Ho tolto una vecchia boiserie e il muro sotto è al grezzo: è una parete lunga ${f(d.l)} metri, alta ${f(d.h)}. Mi fate l’intonaco?”`,
  q:d=>d.l*d.h,how:d=>`Una parete: ${f(d.l)} × ${f(d.h)}.`},
 {job:'tram',who:'una coppia giovane',gen:()=>({l:r(3,5,.5),h:2.7}),
  say:d=>`“Vogliamo dividere la camera grande in due: serve un tramezzo lungo ${f(d.l)} metri, alto ${f(d.h)}, con una porta da 80 × 210.”`,
  q:d=>d.l*d.h-0.8*2.1,how:d=>`${f(d.l)} × ${f(d.h)} = ${f(d.l*d.h)} m², meno la porta 0,80 × 2,10 = 1,68 m².`},
 {job:'posap',who:'la signora Anna',gen:()=>({l:r(3,5,.5),w:r(2.5,4,.5)}),
  say:d=>`“In cucina ho già comprato il gres, mi serve solo la posa. La cucina è ${f(d.l)} per ${f(d.w)}, il pavimento vecchio l’ho già fatto togliere.”`,
  q:d=>d.l*d.w,how:d=>`${f(d.l)} × ${f(d.w)}. Il materiale lo compra lei: tu metti solo posa e collante.`},
 {job:'mass',who:'il signor Marco',gen:()=>({l:r(3,5,.5),w:r(3,4.5,.5)}),
  say:d=>`“Ho una camera ${f(d.l)} per ${f(d.w)} senza pavimento: prima di posare serve il massetto. Me lo fate voi?”`,
  q:d=>d.l*d.w,how:d=>`${f(d.l)} × ${f(d.w)}.`},
 {job:'dem',who:'un cliente che ristruttura',gen:()=>({l:r(3,6,.5),w:r(3,4.5,.5)}),
  say:d=>`“Devo togliere il pavimento vecchio della sala, ${f(d.l)} per ${f(d.w)}, e portare via tutto. Il resto lo faccio fare dopo.”`,
  q:d=>d.l*d.w,how:d=>`${f(d.l)} × ${f(d.w)}. Ricorda: oltre alla demolizione c’è lo smaltimento.`},
 {job:'cart',who:'la signora Giulia',gen:()=>({l:r(4,8,.5),w:r(1.1,1.5,.1)}),
  say:d=>`“Nel corridoio vorrei abbassare il soffitto con il cartongesso, per far passare i tubi del condizionatore. È lungo ${f(d.l)} e largo ${f(d.w)}.”`,
  q:d=>d.l*d.w,how:d=>`${f(d.l)} × ${f(d.w)}. I lavori piccoli e stretti richiedono più ore al m²: tienilo a mente.`},
 {job:'facc',who:'l’amministratore di un condominio',gen:()=>({l:r(10,16,1),h:r(9,13,1)}),
  say:d=>`“La facciata sulla strada è da sistemare: ci sono intonaci che si staccano e va ridipinta al quarzo. È larga circa ${f(d.l)} metri e alta ${f(d.h)}.”`,
  q:d=>d.l*d.h,how:d=>`${f(d.l)} × ${f(d.h)}. Le finestre di solito non si tolgono nelle facciate: compensano spallette e cornici. Il ponteggio è a parte.`},
 {job:'ripr',who:'un condomino del secondo piano',gen:()=>({l:r(6,12,.5),w:.3}),
  say:d=>`“Dal mio balcone cadono pezzi di cemento e si vedono i ferri arrugginiti. Il frontalino è lungo ${f(d.l)} metri, alto più o meno 30 centimetri.”`,
  q:d=>d.l*d.w,how:d=>`${f(d.l)} × 0,30 = ${f(d.l*.3)} m². Pochi m², ma tanto lavoro: passivante, malta, rasatura.`},
 {job:'blocch',who:'un signore con un terreno',gen:()=>({l:r(10,25,1),h:r(1,1.6,.2)}),
  say:d=>`“Mi serve un muretto di recinzione in blocchetti, lungo ${f(d.l)} metri e alto ${f(d.h)}. La fondazione c’è già.”`,
  q:d=>d.l*d.h,how:d=>`${f(d.l)} × ${f(d.h)}.`},
 {job:'guaina',who:'la signora Rita, ultimo piano',gen:()=>({l:r(6,12,.5),w:r(4,8,.5)}),
  say:d=>`“Quando piove mi entra l’acqua dal soffitto. Sopra c’è la terrazza, ${f(d.l)} per ${f(d.w)}. Mi hanno detto che va rifatta la guaina.”`,
  q:d=>d.l*d.w,how:d=>`${f(d.l)} × ${f(d.w)}. Più i risvolti sui muretti, che qui non contiamo.`}
];
})();
