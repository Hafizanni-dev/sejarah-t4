/* ================= MOD TAYANG: PENCERITA BERSUARA (slaid) =================
   Butang "🎬 Tayang" (atau P): slaid dipersembahkan seperti video. Pencerita menerangkan topik mengikut skrip
   window.__CERITA (slaid/cerita-babN.js), dan setiap kad / langkah / rajah "pop" satu demi satu tepat
   ketika ia diceritakan, dengan sari kata di bawah. Slaid tanpa skrip: teks slaid dibaca (sandaran).
   Suara: Bahasa Melayu (ms) diutamakan, kemudian Bahasa Indonesia. Terbaik: Microsoft Edge
   ("Microsoft Yasmin/Osman Online (Natural) - Malay (Malaysia)"). Esc = henti. Pautan ?tayang = main terus. */
(function(){
const SL=window.__SL;if(!SL)return;
const synth=window.speechSynthesis,CER=window.__CERITA||[];
const css=document.createElement('style');css.textContent=`
#tayang.main{background:var(--sj-merah,#8b1e2d);color:#fff}
#sarikata{position:fixed;left:50%;bottom:66px;transform:translate(-50%,10px);max-width:min(94vw,1120px);z-index:50;display:flex;gap:.6em;align-items:center;
 background:rgba(24,14,10,.9);color:#fff;font-size:clamp(15px,2vw,24px);line-height:1.4;padding:.45em .95em .45em .5em;border-radius:14px;
 pointer-events:none;opacity:0;transition:opacity .3s,transform .3s;box-shadow:0 6px 24px rgba(0,0,0,.3)}
#sarikata.on{opacity:1;transform:translate(-50%,0)}
#sarikata .av{flex:none;width:1.9em;height:1.9em;border-radius:50%;background:#e0a526;display:grid;place-items:center;font-size:1.05em}
#sarikata.cakap .av{animation:tpTalk .5s ease-in-out infinite alternate}
@keyframes tpTalk{to{transform:scale(1.12)}}
.tp-x{opacity:0!important;transform:translateY(18px) scale(.94)!important;transition:none!important}
.tp-pop{animation:tpPop .6s cubic-bezier(.2,1.4,.4,1) both}
@keyframes tpPop{from{opacity:0;transform:translateY(22px) scale(.9)}to{opacity:1;transform:none}}
.tp-fokus{box-shadow:0 0 0 4px #e0a526,0 10px 30px rgba(224,165,38,.35)!important;border-radius:12px;transition:box-shadow .3s}
svg .tp-fokus,g.tp-fokus{outline:3px solid #e0a526;outline-offset:3px}
#suarabar{position:fixed;right:12px;bottom:66px;z-index:51;display:none;gap:6px;align-items:center;background:rgba(255,255,255,.96);
 color:#222;padding:6px 10px;border-radius:10px;font-size:13px;box-shadow:0 2px 10px rgba(0,0,0,.25)}
#suarabar.on{display:flex}#suarabar select{max-width:220px}
.tayang-on .hint{display:none}
@media (prefers-reduced-motion:reduce){.tp-pop,#sarikata.cakap .av{animation:none}}`;
document.head.append(css);
const nav=document.getElementById('step')||document.getElementById('next');
const btn=document.createElement('button');btn.className='b';btn.id='tayang';btn.title='Persembahan bersuara (P)';btn.textContent='🎬 Tayang';
nav.after(btn);
const cfg=document.createElement('button');cfg.className='b';cfg.title='Tetapan suara';cfg.textContent='🔊';btn.after(cfg);
const sub=document.createElement('div');sub.id='sarikata';sub.innerHTML='<span class="av" aria-hidden="true">👩‍🏫</span><span class="tx"></span>';document.body.append(sub);
const subT=sub.querySelector('.tx');
const bar=document.createElement('div');bar.id='suarabar';
bar.innerHTML='Suara <select id="sv"></select> Laju <select id="sr"><option value=".85">Perlahan</option><option value=".95" selected>Biasa</option><option value="1.08">Cepat</option></select> <span id="sw" style="color:#a33;max-width:260px"></span>';
document.body.append(bar);cfg.onclick=()=>bar.classList.toggle('on');
const sv=bar.querySelector('#sv'),sr=bar.querySelector('#sr');
let voices=[];
function load(){voices=synth?synth.getVoices():[];
  const rank=v=>(/^ms/i.test(v.lang)?0:/^id/i.test(v.lang)?10:50)-(/natural/i.test(v.name)?30:/online|google/i.test(v.name)?8:0);
  const list=voices.filter(v=>/^(ms|id)/i.test(v.lang)).sort((a,b)=>rank(a)-rank(b));
  let keep='';try{keep=localStorage.getItem('slaid-suara')||'';}catch(e){}
  sv.innerHTML=(list.length?list:voices).map(v=>`<option${v.name===keep?' selected':''}>${v.name}</option>`).join('')||'<option>(tiada suara)</option>';}
if(synth){load();synth.onvoiceschanged=load;}
function warn(){const v=voices.find(v=>v.name===sv.value);const w=document.getElementById('sw');if(w)w.textContent=v&&/natural/i.test(v.name)?'':'Suara ini kedengaran robotik. Buka dalam Microsoft Edge untuk suara Natural yang lebih semula jadi.';}
sv.addEventListener('change',warn);setTimeout(warn,1200);
sv.onchange=()=>{try{localStorage.setItem('slaid-suara',sv.value);}catch(e){}};
try{sr.value=localStorage.getItem('slaid-laju')||'.95';}catch(e){}if(!sr.value)sr.value='.95';
sr.onchange=()=>{try{localStorage.setItem('slaid-laju',sr.value);}catch(e){}};

const EMO=/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}️‍]/gu;
function clean(s){return (s||'').replace(/(^|[.!?]\s*)(Tekan|Klik)\b[^.!?]*[.!?]?/g,'$1').replace(EMO,' ').replace(/[→⇒➜►▶▸]/g,', ')
  .replace(/\s*\.\s*(\.\s*)+/g,'. ').replace(/\s+/g,' ').replace(/^[\s.,]+|[\s.,]+$/g,'').trim();}
function txt(el){const c=el.cloneNode(true);c.querySelectorAll('.lk,.qz,.hint,script,style,a.sim').forEach(x=>x.remove());
  c.querySelectorAll('br,li,p,div,h1,h2,h3,td,th').forEach(x=>x.append(' . '));return clean(c.textContent);}
function chunks(s){return (s.match(/[^.!?]+(\.\.\.|[.!?])*/g)||[]).map(x=>x.trim()).filter(x=>x.length>1).flatMap(x=>x.length<=200?[x]:x.split(/,\s*/));}

let run=0,paused=false;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function hold(tok){while(paused&&tok===run)await wait(150);}
function say(s,tok){return new Promise(res=>{
  if(tok!==run||!s){res();return;}
  subT.textContent=s;sub.classList.add('on','cakap');
  if(!synth){setTimeout(res,s.length*60);return;}
  const u=new SpeechSynthesisUtterance(s),v=voices.find(v=>v.name===sv.value);
  if(v){u.voice=v;u.lang=v.lang;}else u.lang='ms-MY';u.rate=(+sr.value||.95)*(.97+Math.random()*.06);u.pitch=.98+Math.random()*.07;
  const t0=Date.now(),min=s.length*45/(u.rate||1);
  let done=false;const fin=()=>{if(done)return;const left=min-(Date.now()-t0);if(left>0){setTimeout(fin,left);return;}done=true;sub.classList.remove('cakap');res();};
  u.onend=fin;u.onerror=fin;synth.speak(u);
  const guard=()=>{if(done)return;if(paused||synth.speaking)setTimeout(guard,500);else fin();};setTimeout(guard,Math.max(3000,s.length*90/(u.rate||1)));});}
async function speak(s,tok){for(const c of chunks(s)){if(tok!==run)return;await hold(tok);await say(c.replace(/\.\.\.$/,','),tok);
  await wait(/\.\.\.$/.test(c)?420+Math.random()*200:/\?$/.test(c)?600:220+Math.random()*180);}}

function pick(slide,q,n){if(!q)return null;try{return slide.querySelectorAll(q)[n||0]||null;}catch(e){return null;}}
function fokus(el){document.querySelectorAll('.tp-fokus').forEach(e=>e.classList.remove('tp-fokus'));if(el)el.classList.add('tp-fokus');}
function pop(el){if(!el)return;el.classList.remove('tp-x');el.classList.remove('tp-pop');void el.getBoundingClientRect();el.classList.add('tp-pop');}
function unhideAll(){document.querySelectorAll('.tp-x').forEach(e=>e.classList.remove('tp-x'));fokus(null);}

async function playSlide(i,tok){
  const s=SL.slides[i],c=CER.some(x=>x.t)?CER.find(x=>x.t===s.dataset.title):CER[i];
  if(!c){await speak(txt(s),tok);
    while(tok===run&&SL.pending()>0){const el=SL.Q[i][SL.Q[i].length-SL.pending()];SL.reveal();if(el){fokus(el);await wait(300);await speak(txt(el),tok);}}
    fokus(null);return;}
  // sembunyikan semua sasaran pop dahulu, kemudian dedah satu demi satu
  const items=(c.p||[]).map(b=>b[0]==='@'?{lk:1,s:b[1]}:{el:pick(s,b[0],b[1]),s:b[b.length-1]});
  items.forEach(o=>o.el&&o.el.classList.add('tp-x'));
  await wait(400);
  await speak(c.i,tok);
  for(const o of items){if(tok!==run)return;await hold(tok);
    let el=o.el;
    if(o.lk){el=SL.Q[i][SL.Q[i].length-SL.pending()];if(SL.pending()>0)SL.reveal();if(el)pop(el);}
    else pop(el);
    fokus(el);await wait(250);await speak(o.s,tok);}
  while(tok===run&&SL.pending()>0)SL.reveal();
  fokus(null);
  if(c.quiz)for(const q of s.querySelectorAll('.qz details')){if(tok!==run)return;
    const sm=q.querySelector('summary');fokus(q);await speak('Soalan. '+clean(sm.textContent),tok);
    subT.textContent='🤔 Fikir sekejap…';await wait(4000);if(tok!==run)return;await hold(tok);
    q.open=true;const a=q.cloneNode(true);a.querySelector('summary').remove();await speak('Jawapannya, '+clean(a.textContent),tok);}
  fokus(null);
  if(c.e)await speak(c.e,tok);
}
async function play(){const tok=++run;paused=false;document.body.classList.add('tayang-on');btn.classList.add('main');btn.textContent='⏸ Jeda';
  SL.show(SL.cur());
  while(tok===run){const i=SL.cur();
    await playSlide(i,tok);
    if(tok!==run)break;
    if(i>=SL.slides.length-1){stop();break;}
    await wait(1100);await hold(tok);if(tok!==run)break;SL.show(i+1);await wait(300);}
}
function stop(){run++;paused=false;synth&&synth.cancel();sub.classList.remove('on','cakap');document.body.classList.remove('tayang-on');
  btn.classList.remove('main');btn.textContent='🎬 Tayang';unhideAll();}
function toggle(){
  if(!document.body.classList.contains('tayang-on')){
    if(!synth)alert('Pelayar ini tiada suara. Sari kata sahaja akan dipaparkan. Cuba Microsoft Edge atau Chrome.');
    play();return;}
  paused=!paused;if(paused){synth&&synth.pause();btn.textContent='▶ Sambung';}else{synth&&synth.resume();btn.textContent='⏸ Jeda';}}
btn.onclick=toggle;
// guru menukar slaid sendiri semasa tayangan: sambung dari slaid itu
['prev','next'].forEach(id=>{const b=document.getElementById(id);b&&b.addEventListener('click',()=>{if(document.body.classList.contains('tayang-on')){stop();setTimeout(play,200);}});});
addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input,select,textarea'))return;
  if(e.key==='p'||e.key==='P')toggle();else if(e.key==='Escape')stop();},true);
addEventListener('beforeunload',()=>synth&&synth.cancel());
if(/[?&]tayang\b/.test(location.search))setTimeout(()=>btn.click(),800);
})();
