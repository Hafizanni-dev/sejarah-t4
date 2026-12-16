/* ================= ENJIN SLAID SEJARAH TINGKATAN 4 =================
   Dikongsi oleh slaid/babN.html. Navigasi: ← / → (atau leret), Home/End, F = skrin penuh.
   class="lk" pada mana-mana elemen: tersembunyi dahulu, → atau butang "Langkah" mendedahkannya satu demi satu
   sebelum pergi ke slaid seterusnya.
   <a class="sim" href="../index.html#bab1-sim-b1ciri">🏛️ Galeri Sejarah</a> membuka aktiviti galeri itu terus.
   <div class="qz"><details><summary>Soalan</summary><p>Jawapan</p></details></div>  kuiz klik untuk jawapan */
(function(){
const slides=[...document.querySelectorAll('.slide')],deck=document.getElementById('deck'),stage=document.getElementById('stage');
const pos=document.getElementById('pos'),ttl=document.getElementById('ttl'),prog=document.getElementById('prog'),stp=document.getElementById('step');
slides.forEach((s,i)=>s.dataset.n=(i+1)+' / '+slides.length);
const Q=slides.map(s=>[...s.querySelectorAll('.lk')]),done=slides.map(()=>0);
let cur=0;try{cur=Math.max(0,Math.min(slides.length-1,(+location.hash.slice(1)||1)-1));}catch(e){}
function pending(i){return Q[i].length-done[i];}
function reveal(){const e=Q[cur][done[cur]];if(!e)return false;done[cur]++;e.classList.add('on');paint();return true;}
function resetSlide(i){done[i]=0;Q[i].forEach(e=>e.classList.remove('on'));}
function paint(){const p=pending(cur);if(stp){stp.disabled=!p;stp.textContent=p?'👣 Langkah ('+p+')':'👣 Langkah';}
  let h=slides[cur].querySelector('.hint');if(p&&!h){h=document.createElement('p');h.className='hint';slides[cur].append(h);}if(h)h.innerHTML=p?'Tekan <b>→</b> untuk langkah seterusnya':'';}
function show(i){const prev=cur;cur=Math.max(0,Math.min(slides.length-1,i));if(cur!==prev||!slides[cur].classList.contains('on'))resetSlide(cur);
  slides.forEach((s,j)=>{s.classList.toggle('on',j===cur);s.setAttribute('aria-hidden',j!==cur);});
  pos.textContent=(cur+1)+' / '+slides.length;ttl.textContent=slides[cur].dataset.title||'';prog.style.width=((cur+1)/slides.length*100)+'%';
  history.replaceState(null,'','#'+(cur+1));paint();}
function next(){if(!reveal())show(cur+1);}
function fit(){const r=stage.getBoundingClientRect(),k=Math.min(r.width/1320,r.height/760);deck.style.transform='scale('+k+')';}
addEventListener('resize',fit);fit();show(cur);
window.__SL={slides,next,show,reveal,pending:()=>pending(cur),cur:()=>cur,Q};
document.getElementById('prev').onclick=()=>show(cur-1);document.getElementById('next').onclick=()=>show(cur+1);
if(stp)stp.onclick=()=>reveal();
addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('summary,input,button,a'))return;
  if(['ArrowRight','PageDown',' '].includes(e.key)){e.preventDefault();next();}else if(['ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();show(cur-1);}
  else if(e.key==='Home')show(0);else if(e.key==='End')show(slides.length-1);else if(e.key==='f'||e.key==='F')toggleFs();});
let x0=null;stage.addEventListener('pointerdown',e=>{x0=e.clientX;});
stage.addEventListener('pointerup',e=>{if(x0==null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>60)dx<0?next():show(cur-1);});
function toggleFs(){if(!document.fullscreenElement)document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{});else document.exitFullscreen();}
document.getElementById('fs').onclick=toggleFs;
document.getElementById('print').onclick=()=>{slides.forEach((s,i)=>Q[i].forEach(e=>e.classList.add('on')));setTimeout(()=>print(),100);};
const th=document.getElementById('theme');let t='light';try{t=localStorage.getItem('slaid-sj4-tema')||'light';}catch(e){}
function applyT(){if(t==='auto'){document.documentElement.setAttribute('data-theme',matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');}else document.documentElement.setAttribute('data-theme',t);th.textContent='Tema: '+({auto:'Auto',light:'Cerah',dark:'Gelap'})[t];}
th.onclick=()=>{t=({auto:'light',light:'dark',dark:'auto'})[t];try{localStorage.setItem('slaid-sj4-tema',t);}catch(e){}applyT();};applyT();
})();
