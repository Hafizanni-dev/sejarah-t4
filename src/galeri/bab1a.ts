// @ts-nocheck – kod lukisan SVG dipindahkan terus daripada versi asal (JavaScript); belum diberi jenis.
import type { BinaAktiviti } from '../types.ts'

/* ================= GALERI SEJARAH BAB 1 (A): WARISAN NEGARA BANGSA =================
   b1ciri     : Ciri Negara Bangsa (garis masa kerajaan → kad ciri; Melaka: 6 ciri di sekeliling lambang; paparan Warisan)
                so: {kerajaan:'funan'|'champa'|'srivijaya'|'majapahit'|'melaka',
                     ciri:'raja'|'rakyat'|'undang'|'wilayah'|'lambang'|'kerajaan'|'kedaulatan'}
   b1peta     : Peta Empayar Melaka (peta SVG bergaya; lapisan taklukan / naungan; kad maklumat; uji peta buta)
                so: {lapis:'semua'|'taklukan'|'naungan', negeri:'pahang'|'kampar'|'siak'|'inderagiri'|'kedah'|'patani'|'melaka'}
   b1pembesar : Carta Pentadbiran (carta Pembesar Empat Lipatan; susun seret-letak; pentadbiran pusat & jajahan)
                so: {mode:'carta'|'susun'|'jajahan', pilih:'sultan'|'bendahara'|'bendahari'|'temenggung'|'laksamana'|'syahbandar'}
   Sumber fakta: Buku Teks Sejarah Tingkatan 4 (KPM) ms 8–13 dan Modul PBD Bab 1. */
const SC: Record<string, BinaAktiviti> = {}


const cv=c=>`--c:var(--sj-${c});--cs:var(--sj-${c}-s)`;
const strip=s=>String(s).replace(/<[^>]+>/g,'');
const r1=n=>Math.round(n*10)/10;
function pop(e){if(!e)return;e.classList.remove('g1-pop');void e.offsetWidth;e.classList.add('g1-pop');}
/* lengkung licin (Catmull-Rom → Bezier) melalui titik-titik */
function smooth(p,closed){const n=p.length;let d=`M${r1(p[0][0])} ${r1(p[0][1])}`;
  for(let i=0;i<(closed?n:n-1);i++){const a=p[(i-1+n)%n],b=p[i],c=p[(i+1)%n],e=p[(i+2)%n];
    d+=`C${r1(b[0]+(c[0]-a[0])/6)} ${r1(b[1]+(c[1]-a[1])/6)} ${r1(c[0]-(e[0]-b[0])/6)} ${r1(c[1]-(e[1]-b[1])/6)} ${r1(c[0])} ${r1(c[1])}`;}
  return d+(closed?'Z':'');}
function choices(K,ans,pool,n){const o=K.shuffle(pool.filter(x=>x!==ans)).slice(0,(n||4)-1);o.push(ans);return K.shuffle(o);}
/* butang papan kekunci (Enter / ruang) untuk elemen bukan <button> */
function keyAct(e,fn){e.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();fn(ev);}});}

/* =====================================================================
   1) b1ciri : CIRI NEGARA BANGSA
   ===================================================================== */
const KER={
  funan:{n:'Funan',era:'abad ke-1 – ke-6 M',lok:'Lembah Sungai Mekong',ic:'F'},
  champa:{n:'Champa',era:'mulai abad ke-2 M',lok:'Pantai tengah Vietnam',ic:'C'},
  srivijaya:{n:'Srivijaya',era:'abad ke-7 – ke-13 M',lok:'Palembang, Sumatera',ic:'S'},
  majapahit:{n:'Majapahit',era:'abad ke-13 – ke-16 M',lok:'Jawa Timur',ic:'Mj'},
  melaka:{n:'Kesultanan Melayu Melaka',sn:'Melaka',era:'abad ke-15 M',lok:'Selat Melaka',ic:'M'}
};
const KO=['funan','champa','srivijaya','majapahit','melaka'],AM=KO.slice(0,4);
const C4={
  raja:{n:'Raja / Pemerintah',ic:'👑',c:'merah',h:'Tonggak utama kerajaan. Dianggap <b>suci</b> dan sentiasa <b>ditaati</b> oleh rakyat. Kedudukannya diperkukuh dengan sistem pentadbiran yang dibantu oleh pembesar.'},
  rakyat:{n:'Rakyat',ic:'👥',c:'hijau',h:'Penduduk di dalam sesebuah wilayah yang <b>setia</b> kepada raja dan <b>tidak menderhaka</b>.'},
  undang:{n:'Undang-undang',ic:'📜',c:'biru',h:'Panduan dalam <b>pentadbiran</b> kerajaan dan terpakai di seluruh wilayah pengaruh. Dilaksanakan bagi memastikan <b>kesejahteraan</b> kerajaan.'},
  wilayah:{n:'Wilayah pengaruh',ic:'🗺️',c:'emas',h:'Kawasan yang rakyatnya <b>menerima dan memperakui</b> pemerintahan seseorang raja.'}
};
const C4K=['raja','rakyat','undang','wilayah'];
const EX={
  champa:{raja:'Raja Champa dianggap suci dan dikaitkan dengan <b>Dewa Siva</b>.'},
  srivijaya:{rakyat:'Rakyat Srivijaya meminum <b>air sumpah</b> (prasasti Telaga Batu) sebagai bukti kesetiaan kepada raja.'},
  majapahit:{undang:'Majapahit mengamalkan undang-undang <b>Kutara Manawa</b>.'},
  funan:{wilayah:'Wilayah pengaruh Funan meliputi <b>Sungai Mekong, Teluk Cam Ranh, selatan Myanmar dan Segenting Kra</b>.'}
};
const EXB={champa:'Raja ____ dianggap suci dan dikaitkan dengan Dewa Siva.',srivijaya:'Rakyat ____ meminum air sumpah di Telaga Batu sebagai bukti kesetiaan kepada raja.',
  majapahit:'Kerajaan ____ mengamalkan undang-undang Kutara Manawa.',funan:'Wilayah pengaruh ____ meliputi Sungai Mekong, Teluk Cam Ranh, selatan Myanmar dan Segenting Kra.'};
const EXOF={raja:'champa',rakyat:'srivijaya',undang:'majapahit',wilayah:'funan'};
const C6={
  rakyat:{n:'Rakyat',ic:'👥',c:'hijau',s:'Pelbagai golongan, taat setia kepada sultan',h:'Terdiri daripada pelbagai golongan yang <b>taat setia</b> kepada sultan berlandaskan <b>waadat</b>.'},
  lambang:{n:'Lambang kebesaran',ic:'☂️',c:'emas',s:'Alat kebesaran diraja, warna kuning, bahasa istana',h:'Alat kebesaran diraja seperti <b>nobat</b>, gendang, serunai, nafiri, <b>payung</b>, <b>cogan alam</b> dan keris; <b>warna kuning</b> diraja dan <b>bahasa istana</b>. Semuanya melambangkan kedaulatan dan keagungan sultan.'},
  undang:{n:'Undang-undang',ic:'📜',c:'biru',s:'Hukum Kanun Melaka & Undang-Undang Laut Melaka',h:'<b>Hukum Kanun Melaka</b> dan <b>Undang-Undang Laut Melaka</b> menjadi panduan pentadbiran. Kedua-duanya berasaskan hukum syariah dan adat.'},
  wilayah:{n:'Wilayah pengaruh',ic:'🗺️',c:'coklat',s:'Semenanjung Tanah Melayu & pantai timur Sumatera',h:'Meliputi <b>Semenanjung Tanah Melayu</b> dan <b>pantai timur Sumatera</b>: wilayah taklukan (Pahang, Kampar, Siak, Inderagiri) dan wilayah naungan (Kedah, Patani).'},
  kerajaan:{n:'Kerajaan',ic:'👑',c:'merah',s:'Sistem beraja; sultan dibantu Pembesar Empat Lipatan',h:'Sistem <b>pemerintahan beraja</b>. Sultan dibantu oleh <b>Pembesar Empat Lipatan</b> dalam pentadbiran.'},
  kedaulatan:{n:'Kedaulatan',ic:'🛡️',c:'ungu',s:'Bebas memerintah tanpa campur tangan kuasa asing',h:'Melaka <b>bebas memerintah</b> tanpa campur tangan kuasa asing. Hubungan diplomatik dengan <b>China</b> (lawatan Laksamana Cheng Ho) mengukuhkan kedudukan Melaka daripada ancaman Siam.'}
};
const C6K=['rakyat','lambang','undang','wilayah','kerajaan','kedaulatan'];
const AREA={rakyat:'a',lambang:'b',undang:'c',wilayah:'d',kerajaan:'e',kedaulatan:'f'};

function crestSvg(K){const S=K.sv;const s=S('svg',{viewBox:'0 0 120 120','aria-hidden':'true'});
  s.append(S('circle',{cx:60,cy:60,r:57,fill:'#B7832F'}),S('circle',{cx:60,cy:60,r:51,fill:'#9B1B30',stroke:'#F5C33B','stroke-width':2}));
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2-Math.PI/2;s.append(S('circle',{cx:60+54*Math.cos(a),cy:60+54*Math.sin(a),r:2.6,fill:'#FFF3C4'}));}
  /* payung kuning diraja */
  s.append(S('path',{d:'M26 52 Q60 12 94 52 Q88 47 82.5 52 Q77 47 71.5 52 Q66 47 60 52 Q54 47 48.5 52 Q43 47 37.5 52 Q32 47 26 52Z',fill:'#F5C33B',stroke:'#8A5A00','stroke-width':1.6,'stroke-linejoin':'round'}),
    S('path',{d:'M60 22 V52',stroke:'#8A5A00','stroke-width':1.4}),S('circle',{cx:60,cy:20,r:3,fill:'#F5C33B',stroke:'#8A5A00','stroke-width':1.2}));
  /* keris berluk */
  s.append(S('path',{d:'M56 58 h8 l-1 4 h-6z',fill:'#F5C33B'}),S('ellipse',{cx:60,cy:56,rx:5,ry:3.2,fill:'#E9B866',stroke:'#8A5A00','stroke-width':1}),
    S('path',{d:'M60 62 q5 5 0 10 q-5 5 0 10 q5 5 0 10 l0 6',fill:'none',stroke:'#FFF3C4','stroke-width':3.2,'stroke-linecap':'round'}));
  return s;}

SC.b1ciri=function(opt,K){const {el}=K;
  const st={ker:'champa',ciri:null,view:'ciri',rev:-1};
  let items=[];
  const wrap=el('div',{class:'g1'});K.root.append(wrap);
  const tl=el('div',{class:'g1-tl',role:'group','aria-label':'Garis masa kerajaan (anggaran)'});const tlB={};
  KO.forEach(k=>{const d=KER[k];const b=el('button',{type:'button',class:'g1-tlb'+(k==='melaka'?' mel':''),'aria-pressed':'false',title:d.n},
      el('span',{class:'dot',text:d.ic}),el('b',{text:d.sn||d.n}),el('small',{text:d.era}));
    b.onclick=()=>{K.cancel();K.closeAsk();goKer(k,null);};tlB[k]=b;tl.append(b);});
  const body=el('div',{class:'g1',style:{gap:'.55em'}});wrap.append(tl,body);
  const setView=K.seg([['ciri','🏛️ Ciri-ciri'],['warisan','🌱 Warisan negara bangsa']],'ciri',v=>{st.view=v;st.rev=-1;draw(true);intro();});

  function goKer(k,c){st.ker=k;st.view='ciri';setView('ciri');st.rev=-1;st.ciri=c||null;draw(true);if(c)tell(c);else intro();}
  function intro(){if(st.view==='warisan'){K.say('Ciri-ciri negara bangsa kerajaan Alam Melayu <b>diwarisi</b> oleh Kesultanan Melayu Melaka dan menjadi asas negara bangsa Malaysia. Tekan 👣 Langkah.');return;}
    const d=KER[st.ker];
    if(st.ker==='melaka')K.say('<b>Kesultanan Melayu Melaka</b> mempunyai <b>6 ciri</b> negara bangsa. Klik setiap ciri di sekeliling lambang.');
    else K.say(`Kerajaan <b>${d.n}</b> (${d.lok}). Klik kad untuk membaca ciri negara bangsa. Kad bertanda <b>★ Contoh</b> ialah bukti daripada ${d.n}.`);}
  function tell(c){if(st.ker==='melaka'){const C=C6[c];K.say(`<b>${C.n}</b>: ${C.h}`);}
    else{const C=C4[c],ex=(EX[st.ker]||{})[c];K.say(`<b>${C.n}</b>: ${strip(C.h)}${ex?' <b>Contoh:</b> '+ex:''}`);}}
  function selCiri(c,say){st.ciri=c;body.querySelectorAll('.g1-cd').forEach(x=>x.classList.toggle('on',x.dataset.c===c));
    const det=body.querySelector('.g1-detail');if(det)fillDetail(det);if(say!==false)tell(c);}
  function cardEl(c,C,inner){const b=el('div',{class:'g1-cd'+(st.ciri===c?' on':''),role:'button',tabindex:0,style:cv(C.c),'aria-label':C.n});b.dataset.c=c;
    if(AREA[c]&&st.ker==='melaka')b.style.gridArea=AREA[c];
    b.append(...inner);const go=()=>{if(b.classList.contains('hid'))return;selCiri(c);};b.addEventListener('click',go);keyAct(b,go);return b;}
  function alam(){const d=KER[st.ker];const out=[];
    out.push(el('div',{class:'g1-hd'},el('h2',{html:`Kerajaan ${d.n}<small>📍 ${d.lok} · ⏳ ${d.era} · 4 ciri negara bangsa</small>`})));
    const g=el('div',{class:'g1-cards'});
    C4K.forEach(c=>{const C=C4[c],ex=(EX[st.ker]||{})[c];
      const t=el('span',{class:'t'},el('span',{class:'g1-ic',text:C.ic}),C.n,ex?el('span',{class:'g1-tag',text:'★ Contoh'}):null);
      let exEl;
      if(ex)exEl=el('div',{class:'g1-ex',html:'<b>'+d.n+':</b> '+ex});
      else{const o=EXOF[c];const j=el('button',{type:'button',class:'g1-jump',text:KER[o].n+' ➜'});
        j.addEventListener('click',e=>{e.stopPropagation();goKer(o,c);});
        exEl=el('div',{class:'g1-ex gen'},'Contoh dalam buku teks: ',j);}
      const card=cardEl(c,C,[t,el('p',{html:C.h}),exEl]);g.append(card);items.push({el:card,c});});
    out.push(g);return out;}
  function fillDetail(det){const c=st.ciri;
    if(!c||!C6[c]){det.style.cssText='';det.className='g1-box g1-detail';det.innerHTML='<p style="text-align:center;color:var(--paper-muted)">Klik satu ciri untuk membaca huraiannya. Klik lambang untuk ringkasan.</p>';return;}
    const C=C6[c];det.className='g1-box cc g1-detail';det.style.cssText=cv(C.c);
    det.replaceChildren(el('h3',{},el('span',{class:'g1-ic',text:C.ic}),C.n),el('p',{html:C.h}));pop(det);}
  function melaka(){const out=[];
    out.push(el('div',{class:'g1-hd'},el('h2',{html:'Kesultanan Melayu Melaka<small>📍 Selat Melaka · ⏳ abad ke-15 M · 6 ciri negara bangsa</small>'})));
    const ring=el('div',{class:'g1-ring'});
    const crest=el('button',{type:'button',class:'g1-crest','aria-label':'Ringkasan 6 ciri'},crestSvg(K),el('b',{html:'Negara bangsa<br>Melaka'}),el('small',{text:'payung & keris diraja'}));
    crest.onclick=()=>{K.say('6 ciri negara bangsa Melaka: <b>rakyat, lambang kebesaran, undang-undang, wilayah pengaruh, kerajaan</b> dan <b>kedaulatan</b>. Payung kuning dan keris ialah alat kebesaran diraja.');pop(crest);};
    ring.append(crest);
    C6K.forEach(c=>{const C=C6[c];const card=cardEl(c,C,[el('span',{class:'t'},el('span',{class:'g1-ic',text:C.ic}),C.n),el('p',{text:C.s})]);ring.append(card);items.push({el:card,c});});
    const det=el('div',{class:'g1-box g1-detail','aria-live':'polite'});fillDetail(det);
    out.push(ring,det);return out;}
  function warisan(){const out=[];
    out.push(el('div',{class:'g1-hd'},el('h2',{html:'Warisan negara bangsa<small>Dari kerajaan Alam Melayu → Kesultanan Melayu Melaka → Malaysia</small>'})));
    const defs=el('div',{class:'g1-defs'});
    [['Negara','🗺️','biru','Wilayah bersempadan yang mempunyai <b>rakyat</b>, <b>kerajaan</b> dan <b>kedaulatan</b>.'],
     ['Bangsa','👥','hijau','Kelompok manusia yang berkongsi <b>bahasa</b>, <b>budaya</b> dan <b>keturunan</b>.'],
     ['Negara bangsa','🏛️','merah','Negara <b>berdaulat</b> yang rakyatnya <b>bersatu</b> dengan identiti yang sama.']].forEach(([n,ic,c,h])=>{
      const d=el('div',{class:'g1-box cc g1-def',style:cv(c)},el('span',{class:'g1-ic',text:ic}),el('div',{},el('h3',{text:n}),el('p',{html:h})));defs.append(d);items.push({el:d,say:`<b>${n}</b>: ${strip(h)}`});});
    out.push(defs);
    const flow=el('div',{class:'g1-flow'});
    const s1=el('div',{class:'g1-stage',style:cv('coklat')},el('h3',{text:'Kerajaan Alam Melayu'}));
    const ch1=el('div',{class:'g1-chips'});AM.forEach(k=>{const b=el('button',{type:'button',class:'g1-chip',text:KER[k].n});b.onclick=()=>goKer(k,null);ch1.append(b);});
    s1.append(ch1,el('p',{html:'4 ciri: raja, rakyat, undang-undang, wilayah pengaruh'}));
    const a1=el('div',{class:'g1-arw'},el('b',{text:'➜'}),el('small',{text:'diwarisi'}));
    const s2=el('div',{class:'g1-stage',style:cv('merah')},el('h3',{text:'Kesultanan Melayu Melaka'}));
    const b2=el('button',{type:'button',class:'g1-chip',style:cv('merah'),text:'Lihat 6 ciri'});b2.onclick=()=>goKer('melaka',null);
    s2.append(b2,el('p',{html:'+ lambang kebesaran, kerajaan, kedaulatan'}));
    const a2=el('div',{class:'g1-arw'},el('b',{text:'➜'}),el('small',{text:'menjadi asas'}));
    const s3=el('div',{class:'g1-stage',style:cv('hijau')},el('h3',{text:'Negara bangsa Malaysia'}),el('p',{html:'Rakyat bersatu, berdaulat, beraja dan berperlembagaan: warisan sejak zaman kesultanan Melayu.'}));
    flow.append(s1,a1,s2,a2,s3);out.push(flow);
    items.push({el:s1,say:'Kerajaan <b>Alam Melayu</b> seperti Funan, Champa, Srivijaya dan Majapahit sudah memiliki ciri raja, rakyat, undang-undang dan wilayah pengaruh.'},
      {el:a1,say:'Ciri-ciri ini <b>diwarisi</b> oleh Kesultanan Melayu Melaka.'},
      {el:s2,say:'<b>Kesultanan Melayu Melaka</b> memperlihatkan 6 ciri negara bangsa: rakyat, lambang kebesaran, undang-undang, wilayah pengaruh, kerajaan dan kedaulatan.'},
      {el:a2,say:'Ciri-ciri negara bangsa Melaka <b>menjadi asas</b> pembinaan negara bangsa Malaysia.'},
      {el:s3,say:'Hari ini, <b>Malaysia</b> ialah negara bangsa yang berdaulat dan rakyatnya bersatu dengan identiti yang sama.'});
    return out;}
  function applyRev(){items.forEach((it,i)=>it.el.classList.toggle('hid',st.rev>=0&&i>=st.rev));}
  function draw(anim){items=[];K.stepLabel();
    KO.forEach(k=>tlB[k].setAttribute('aria-pressed',String(k===st.ker&&st.view==='ciri')));
    body.replaceChildren(...(st.view==='warisan'?warisan():st.ker==='melaka'?melaka():alam()));
    applyRev();if(anim)pop(body);}
  function show(o){if(o.ker&&o.ker!==st.ker||st.view!=='ciri'){st.ker=o.ker||st.ker;st.view='ciri';setView('ciri');st.rev=-1;st.ciri=o.ciri;draw(true);}else{st.rev=-1;applyRev();}
    if(o.ciri)selCiri(o.ciri,false);}
  const api={
    setOpt(o){o=o||{};K.closeAsk();
      if(KER[o.kerajaan])st.ker=o.kerajaan;
      let c=o.ciri;const only6=['lambang','kerajaan','kedaulatan'];
      if(c&&only6.includes(c)&&!KER[o.kerajaan])st.ker='melaka';
      if(c==='raja'&&st.ker==='melaka')c='kerajaan';
      if(c==='kerajaan'&&st.ker!=='melaka')c='raja';
      if(c&&st.ker!=='melaka'&&!C4[c])c=null;
      if(c&&st.ker==='melaka'&&!C6[c])c=null;
      st.ciri=c||null;st.view='ciri';setView('ciri');st.rev=-1;draw(true);
      if(st.ciri)tell(st.ciri);else intro();},
    random(){const k=K.pick(KO.filter(x=>x!==st.ker));const c=k==='melaka'?K.pick(C6K):K.pick(C4K);goKer(k,c);},
    step(){if(!items.length)return;if(st.rev<0||st.rev>=items.length)st.rev=0;st.rev++;applyRev();
      const it=items[st.rev-1];pop(it.el);if(it.c)selCiri(it.c);else if(it.say)K.say(it.say);
      K.stepLabel(st.rev>=items.length?'👣 Dari awal':'👣 Langkah '+(st.rev+1)+'/'+items.length);},
    reset(){st.rev=-1;st.ciri=null;draw(true);intro();},
    challenge(){const t=K.rand(0,4);let q,ans,ch,hint,reveal,after;
      if(t===0){const c=K.pick(C4K);q=`<div class="g1-q">“${strip(C4[c].h)}”</div>Huraian ini merujuk kepada ciri negara bangsa yang mana?`;
        ans=C4[c].n;ch=C4K.map(x=>C4[x].n);hint='Adakah huraian ini tentang pemerintah, penduduk, peraturan atau kawasan?';reveal=C4[c].n;after={ker:st.ker==='melaka'?EXOF[c]:st.ker,ciri:c};}
      else if(t===1){const k=K.pick(AM),c=Object.keys(EX[k])[0];q=`<div class="g1-q">${EX[k][c]}</div>Contoh ini membuktikan ciri negara bangsa yang mana?`;
        ans=C4[c].n;ch=C4K.map(x=>C4[x].n);hint='Fikirkan siapa atau apa yang diceritakan: raja, rakyat, undang-undang atau kawasan?';reveal=C4[c].n+' ('+KER[k].n+')';after={ker:k,ciri:c};}
      else if(t===2){const k=K.pick(AM),c=Object.keys(EX[k])[0];q=`<div class="g1-q">${EXB[k]}</div>Kerajaan manakah yang sesuai diisi pada tempat kosong?`;
        ans=KER[k].n;ch=AM.map(x=>KER[x].n);hint='Champa = Dewa Siva; Srivijaya = air sumpah; Majapahit = Kutara Manawa; Funan = Sungai Mekong.';reveal=KER[k].n;after={ker:k,ciri:c};}
      else{const c=K.pick(C6K),C=C6[c];q=`<div class="g1-q">${C.h}</div>Ciri negara bangsa Kesultanan Melayu Melaka yang manakah ini?`;
        ans=C.n;ch=choices(K,C.n,C6K.map(x=>C6[x].n),4);hint='Baca kata kunci yang ditebalkan.';reveal=C.n;after={ker:'melaka',ciri:c};}
      K.ask({q,choices:ch,ans,hint,reveal,sayQ:'Pilih jawapan yang betul.',onRight:()=>show(after),onReveal:()=>{show(after);tell(after.ciri);},next:()=>api.challenge()});}
  };
  return api;
};

/* =====================================================================
   2) b1peta : PETA EMPAYAR MELAKA (abad ke-15)
   ===================================================================== */
const P=(lon,lat)=>[(lon-95)*34+8,(7.4-lat)*34+8];
const PEN=[[99.5,8.8],[99.8,7.5],[100.05,6.9],[100.3,6.4],[100.35,5.9],[100.4,5.3],[100.6,4.8],[100.6,4.25],[100.9,3.85],[101.3,3.1],[101.75,2.65],[102.2,2.25],[102.85,1.85],[103.4,1.4],[103.65,1.28],[104.0,1.35],[104.28,1.42],[104.15,1.9],[103.85,2.55],[103.45,3.0],[103.4,3.6],[103.45,4.2],[103.35,4.7],[103.1,5.25],[102.65,5.75],[102.2,6.2],[101.7,6.6],[101.25,6.9],[100.85,7.15],[100.5,7.7],[100.35,8.8]];
const SUM=[[95.25,5.6],[95.6,5.62],[96.3,5.27],[97.0,5.2],[97.6,4.85],[98.2,4.15],[98.7,3.75],[99.4,3.2],[100.0,2.65],[100.5,2.25],[100.9,2.15],[101.4,1.75],[101.85,1.5],[102.4,1.0],[103.0,0.45],[103.4,0.0],[103.75,-0.6],[104.0,-1.0],[104.45,-1.4],[104.7,-1.9],[104.95,-2.35],[105.7,-2.95],[105.95,-3.7],[106.0,-5.0],[105.6,-6.2],[104.4,-6.2],[103.6,-5.2],[102.3,-3.9],[101.2,-2.6],[100.4,-1.0],[99.7,0.1],[99.1,1.0],[98.75,1.75],[98.2,2.3],[97.5,3.0],[97.0,3.65],[96.3,4.4],[95.6,5.0]];
const ISL=[[104.45,1.05,9,5,0],[104.0,1.08,4.5,3.5,0],[104.6,-0.2,8,5,-20],[104.45,-0.5,4,3,0],[106.15,-2.3,11,26,-35],[102.2,1.45,8,3.5,-25],[101.65,1.85,4.5,3,-25],[100.3,5.4,2.6,3.4,0],[99.8,6.35,3.4,3,0],[97.55,1.1,6,14,-30],[96.1,2.6,7,3,-30]];
const PL=[
  {k:'melaka',n:'Melaka',ll:[102.25,2.2],t:'pusat',a:'r'},
  {k:'pahang',n:'Pahang',ll:[103.35,3.55],t:'taklukan',a:'r',w:'pantai timur Semenanjung Tanah Melayu'},
  {k:'kampar',n:'Kampar',ll:[102.75,0.3],t:'taklukan',a:'l',w:'pantai timur Sumatera'},
  {k:'siak',n:'Siak',ll:[102.05,0.8],t:'taklukan',a:'l',w:'pantai timur Sumatera'},
  {k:'inderagiri',n:'Inderagiri',ll:[103.0,-0.4],t:'taklukan',a:'l',w:'pantai timur Sumatera'},
  {k:'kedah',n:'Kedah',ll:[100.37,6.12],t:'naungan',a:'l',w:'utara Semenanjung (pantai barat)'},
  {k:'patani',n:'Patani',ll:[101.25,6.87],t:'naungan',a:'r',w:'utara Semenanjung (pantai timur)'},
  {k:'kelantan',n:'Kelantan',ll:[102.24,6.13],t:'pengaruh',a:'r',w:'Semenanjung Tanah Melayu'},
  {k:'terengganu',n:'Terengganu',ll:[103.14,5.33],t:'pengaruh',a:'r',w:'Semenanjung Tanah Melayu'},
  {k:'perak',n:'Perak',ll:[101.05,4.65],t:'pengaruh',a:'r',w:'Semenanjung Tanah Melayu'},
  {k:'manjung',n:'Manjung',ll:[100.65,4.2],t:'pengaruh',a:'l',w:'Semenanjung Tanah Melayu'},
  {k:'kelang',n:'Kelang',ll:[101.45,3.0],t:'pengaruh',a:'r',w:'Semenanjung Tanah Melayu'},
  {k:'johor',n:'Johor',ll:[103.75,1.6],t:'pengaruh',a:'r',w:'Semenanjung Tanah Melayu'},
  {k:'bentan',n:'Bentan',ll:[104.45,1.05],t:'pengaruh',a:'r',w:'kepulauan di selatan Semenanjung'},
  {k:'riau',n:'Riau',ll:[104.0,0.35],t:'pengaruh',a:'r',w:'kepulauan di selatan Semenanjung'},
  {k:'lingga',n:'Lingga',ll:[104.6,-0.2],t:'pengaruh',a:'r',w:'kepulauan di selatan Semenanjung'},
  {k:'rokan',n:'Rokan',ll:[100.85,2.1],t:'pengaruh',a:'l',w:'pantai timur Sumatera'},
  {k:'jambi',n:'Jambi',ll:[103.6,-1.6],t:'pengaruh',a:'l',w:'pantai timur Sumatera'},
  {k:'palembang',n:'Palembang',ll:[104.75,-2.98],t:'luar',a:'l',w:'selatan Sumatera'},
  {k:'pasai',n:'Pasai',ll:[97.1,5.15],t:'luar',a:'r',w:'utara Sumatera'},
  {k:'pedir',n:'Pedir',ll:[96.0,5.35],t:'luar',a:'t',w:'utara Sumatera'}
];
const PLK={};PL.forEach(p=>{PLK[p.k]=p;const xy=P(p.ll[0],p.ll[1]);p.x=r1(xy[0]);p.y=r1(xy[1]);});
const TY={pusat:{n:'Pusat empayar',c:'merah'},taklukan:{n:'Wilayah taklukan',c:'merah'},naungan:{n:'Wilayah naungan',c:'emas'},pengaruh:{n:'Lingkungan pengaruh',c:'hijau'},luar:{n:'Rujukan peta',c:'coklat'}};
function plInfo(p){
  if(p.t==='pusat')return 'Pusat pemerintahan Kesultanan Melayu Melaka di tepi <b>Selat Melaka</b>. Dari sini sultan mentadbir wilayah pengaruh yang meliputi Semenanjung Tanah Melayu dan pantai timur Sumatera.';
  if(p.t==='taklukan')return `${p.n} (${p.w}) ialah wilayah <b>taklukan</b> Melaka, iaitu kawasan yang dikuasai melalui <b>peperangan atau penaklukan</b>.`;
  if(p.t==='naungan')return `${p.n} (${p.w}) ialah wilayah <b>naungan</b> Melaka: menerima ketuanan Melaka <b>tanpa peperangan</b> dan menghantar <b>ufti</b> sebagai tanda taat setia.`;
  if(p.t==='pengaruh')return `${p.n} terletak di ${p.w}, dalam <b>lingkungan pengaruh</b> Kesultanan Melayu Melaka pada abad ke-15.`;
  return `${p.n} (${p.w}) ditunjukkan pada peta sebagai rujukan. Buku teks tidak menyenaraikannya sebagai wilayah taklukan atau naungan Melaka.`;}
const ADV=[['🌾','hijau','Menguasai <b>hasil bumi</b> wilayah'],['💰','emas','Menerima <b>ufti</b> sebagai sumber pendapatan'],['⚔️','merah','Menambah kekuatan <b>tentera</b>'],['⛵','biru','Mengawal <b>perdagangan</b> di Selat Melaka'],['🕌','ungu','Meluaskan penyebaran <b>agama Islam</b>']];
const GQ=[
  {q:'Klik <b>pusat</b> Kesultanan Melayu Melaka.',ok:['melaka'],h:'Di pantai barat Semenanjung, menghadap Selat Melaka.'},
  {q:'Klik wilayah <b>taklukan</b> di pantai timur Semenanjung.',ok:['pahang'],h:'Di selatan Terengganu.'},
  {q:'Klik sebuah wilayah <b>taklukan</b> di pantai timur Sumatera.',ok:['kampar','siak','inderagiri'],h:'Di seberang Selat Melaka, bertentangan dengan Melaka.'},
  {q:'Klik sebuah wilayah <b>naungan</b> Melaka.',ok:['kedah','patani'],h:'Di bahagian paling utara Semenanjung.'},
  {q:'Di manakah <b>Kedah</b>? Klik pada peta.',ok:['kedah'],h:'Utara Semenanjung, di pantai barat.'},
  {q:'Di manakah <b>Patani</b>? Klik pada peta.',ok:['patani'],h:'Utara Semenanjung, di pantai timur.'},
  {q:'Di manakah <b>Siak</b>? Klik pada peta.',ok:['siak'],h:'Pantai timur Sumatera, hampir bertentangan dengan Melaka.'},
  {q:'Di manakah <b>Kampar</b>? Klik pada peta.',ok:['kampar'],h:'Pantai timur Sumatera, antara Siak dengan Inderagiri.'},
  {q:'Di manakah <b>Inderagiri</b>? Klik pada peta.',ok:['inderagiri'],h:'Pantai timur Sumatera, di selatan Kampar.'},
  {q:'Di manakah <b>Pahang</b>? Klik pada peta.',ok:['pahang'],h:'Pantai timur Semenanjung, di selatan Terengganu.'}
];
const PSTEPS=[
  {sel:'melaka',say:'<b>Melaka</b> ialah pusat empayar. Wilayah pengaruhnya diperluas melalui peperangan dan penerimaan ketuanan.'},
  {sel:'pahang',say:'Wilayah <b>taklukan</b> dikuasai melalui peperangan. Contoh di Semenanjung: <b>Pahang</b>.'},
  {sel:'kampar',say:'Di pantai timur Sumatera, <b>Kampar</b> juga wilayah taklukan Melaka.'},
  {sel:'siak',say:'<b>Siak</b>: wilayah taklukan di pantai timur Sumatera.'},
  {sel:'inderagiri',say:'<b>Inderagiri</b>: wilayah taklukan di pantai timur Sumatera.'},
  {sel:'kedah',say:'Wilayah <b>naungan</b> menerima ketuanan Melaka tanpa peperangan dan menghantar ufti. Contoh: <b>Kedah</b>.'},
  {sel:'patani',say:'<b>Patani</b> juga wilayah naungan yang menghantar ufti kepada Melaka.'},
  {ring:true,say:'Kawasan hijau bergaris putus-putus = lingkungan pengaruh Melaka: <b>Semenanjung Tanah Melayu dan pantai timur Sumatera</b>.'},
  {tab:'kelebihan',say:'Mengapakah wilayah pengaruh yang luas penting? Lihat <b>⭐ Kelebihan</b>: hasil bumi, ufti, tentera, perdagangan dan penyebaran Islam.'}
];

SC.b1peta=function(opt,K){const {el}=K,S=K.sv;
  const st={lapis:'semua',sel:null,tab:'tempat',rev:-1,game:null};
  const wrap=el('div',{class:'g1'});K.root.append(wrap);
  wrap.append(el('div',{class:'g1-hd'},el('h2',{html:'Empayar Kesultanan Melayu Melaka<small>Abad ke-15 · Klik nama tempat pada peta</small>'})));
  const mapBox=el('div',{class:'g1-map'}),side=el('div',{class:'g1-side'});
  wrap.append(el('div',{class:'g1-split'},mapBox,side));
  /* ---- peta SVG ---- */
  const uid='g1m'+Math.random().toString(36).slice(2,7);
  const svg=S('svg',{viewBox:'0 0 410 404',class:'g1-svg',role:'img','aria-label':'Peta empayar Kesultanan Melayu Melaka pada abad ke-15'});
  const ell={cx:256,cy:170,rx:172,ry:82,transform:'rotate(64 256 170)'};
  svg.append(S('defs',{},S('clipPath',{id:uid+'c'},S('ellipse',ell))),S('rect',{class:'sea',x:0,y:0,width:410,height:404}));
  [[30,300],[60,360],[360,250],[350,60],[150,380],[20,180]].forEach(([x,y])=>svg.append(S('path',{class:'wave',d:`M${x} ${y} q6 -5 12 0 t12 0 t12 0`})));
  const land=S('g',{class:'land'});
  land.append(S('path',{d:smooth(PEN.map(a=>P(a[0],a[1])),true)}),S('path',{d:smooth(SUM.map(a=>P(a[0],a[1])),true)}));
  ISL.forEach(([lo,la,rx,ry,rot])=>{const [x,y]=P(lo,la);land.append(S('ellipse',{cx:r1(x),cy:r1(y),rx,ry,transform:`rotate(${rot} ${r1(x)} ${r1(y)})`}));});
  const tint=land.cloneNode(true);tint.setAttribute('class','land tint');tint.setAttribute('clip-path',`url(#${uid}c)`);
  const ring=S('ellipse',Object.assign({class:'ring'},ell));
  svg.append(land,tint,ring);
  svg.append(S('text',{class:'geo',x:0,y:0,transform:'translate(178 150) rotate(-52)','text-anchor':'middle',text:'Selat Melaka'}),
    S('text',{class:'geo',x:362,y:150,'text-anchor':'middle',text:'Laut China'}),S('text',{class:'geo',x:362,y:165,'text-anchor':'middle',text:'Selatan'}),
    S('text',{class:'geo big',x:0,y:0,transform:'translate(150 285) rotate(-52)','text-anchor':'middle',text:'SUMATERA'}),
    S('text',{class:'geo',x:0,y:0,transform:'translate(70 330) rotate(-60)','text-anchor':'middle',text:'Lautan Hindi'}));
  /* kompas */
  svg.append(S('g',{class:'cmp',transform:'translate(388 34)'},S('path',{d:'M0 -16 L6 6 L0 2 L-6 6Z','stroke-width':1}),S('line',{x1:0,y1:2,x2:0,y2:14,'stroke-width':2}),
    S('text',{x:0,y:-20,'text-anchor':'middle','font-size':12,'font-weight':700,stroke:'none',text:'U','font-family':'var(--display)'})));
  const pg=S('g');svg.append(pg);
  const star=(x,y,R,r)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r:R;d+=(i?'L':'M')+r1(x+q*Math.cos(a))+' '+r1(y+q*Math.sin(a));}return d+'Z';};
  PL.forEach(p=>{const g=S('g',{class:'pl t-'+p.t,tabindex:0,role:'button','aria-label':p.n});
    g.append(S('circle',{class:'hit',cx:p.x,cy:p.y,r:14}),S('circle',{class:'halo',cx:p.x,cy:p.y,r:10}));
    g.append(p.t==='pusat'?S('path',{class:'mk',d:star(p.x,p.y,9,4)}):S('circle',{class:'mk',cx:p.x,cy:p.y,r:p.t==='pengaruh'||p.t==='luar'?4:5.5}));
    const L=p.a==='l'?[p.x-9,p.y+4.5,'end']:p.a==='t'?[p.x,p.y-9,'middle']:[p.x+9,p.y+4.5,'start'];
    g.append(S('text',{class:'lb',x:L[0],y:L[1],'text-anchor':L[2],text:p.n}));
    g.addEventListener('click',()=>clickPl(p));keyAct(g,()=>clickPl(p));p.g=g;pg.append(g);});
  const legend=el('div',{class:'g1-legend'},
    el('span',{},el('i',{style:{background:'var(--sj-merah)',borderRadius:'2px',transform:'rotate(45deg)'}}),'Pusat'),
    el('span',{},el('i',{style:{background:'var(--sj-merah)'}}),'Taklukan'),
    el('span',{},el('i',{style:{background:'var(--sj-emas)'}}),'Naungan'),
    el('span',{},el('i',{style:{background:'var(--sj-hijau)'}}),'Lingkungan pengaruh'),
    el('span',{},el('i',{style:{background:'var(--paper)',borderColor:'var(--paper-muted)'}}),'Rujukan'));
  mapBox.append(svg,legend);
  /* ---- panel sisi ---- */
  const tabs=el('div',{class:'g1-tabs',role:'group','aria-label':'Panel maklumat'}),sb=el('div',{class:'g1-sbody','aria-live':'polite'});side.append(tabs,sb);
  const TB={};[['tempat','📍 Tempat'],['maksud','📖 Maksud'],['kelebihan','⭐ Kelebihan']].forEach(([k,l])=>{const b=el('button',{type:'button',class:'g1-tab','aria-pressed':'false',html:l});b.onclick=()=>{st.tab=k;renderSide(true);};TB[k]=b;tabs.append(b);});
  const setLapis=K.seg([['semua','Semua'],['taklukan','<i class="titik"></i>Taklukan'],['naungan','<i class="titik emas"></i>Naungan']],st.lapis,v=>{st.lapis=v;paint();sayLapis();});
  const gameBtn=K.btn('🎯 Uji peta buta',()=>{st.game?gameEnd(true):gameStart();});

  function chipFor(k){const p=PLK[k],T=TY[p.t];const b=el('button',{type:'button',class:'g1-chip'+(st.sel===k?' on':''),style:cv(T.c),text:p.n});b.onclick=()=>selPl(k);return b;}
  function renderSide(anim){Object.keys(TB).forEach(k=>TB[k].setAttribute('aria-pressed',String(!st.game&&st.tab===k)));sb.replaceChildren();
    if(st.game){const g=st.game;sb.append(el('div',{class:'g1-box cc',style:cv('biru')},el('h3',{},'🎯 Peta buta'),
        el('p',{html:'Nama tempat dan warna disembunyikan. Klik titik yang betul pada peta.'}),
        el('div',{class:'g1-score',text:`${Math.min(g.i+1,g.qs.length)} / ${g.qs.length}`}),
        el('p',{html:g.qs[g.i]?g.qs[g.i].q:''}),el('p',{style:{color:'var(--paper-muted)'},html:`Markah: <b>${g.score}</b>`})));return;}
    if(st.tab==='tempat'){
      if(!st.sel){sb.append(el('div',{class:'g1-box'},el('h3',{},'📍 Pilih tempat'),el('p',{html:'Klik mana-mana titik atau nama pada peta untuk melihat statusnya dalam empayar Melaka.'}),
          el('p',{html:'<b>Taklukan:</b>'}),el('div',{class:'g1-chips'},...['pahang','kampar','siak','inderagiri'].map(chipFor)),
          el('p',{html:'<b>Naungan:</b>'}),el('div',{class:'g1-chips'},...['kedah','patani'].map(chipFor))));}
      else{const p=PLK[st.sel],T=TY[p.t];const box=el('div',{class:'g1-box cc',style:cv(T.c)},el('h3',{},p.n,el('span',{class:'g1-tag',text:T.n})),el('p',{html:plInfo(p)}));
        if(p.t==='taklukan'||p.t==='naungan'){const same=PL.filter(x=>x.t===p.t&&x.k!==p.k).map(x=>x.k);box.append(el('p',{html:'<b>Contoh lain:</b>'}),el('div',{class:'g1-chips'},...same.map(chipFor)));}
        if(p.t==='naungan')box.append(el('div',{class:'g1-note',html:'<b>Ufti</b> = persembahan (hadiah atau hasil) yang dihantar kepada kerajaan yang dipertuan sebagai tanda taat setia.'}));
        sb.append(box);}}
    else if(st.tab==='maksud'){
      sb.append(el('div',{class:'g1-box cc',style:cv('hijau')},el('h3',{},'Wilayah pengaruh'),el('p',{html:'Kawasan yang rakyatnya <b>menerima dan memperakui</b> pemerintahan seorang raja. Wilayah pengaruh Melaka meliputi Semenanjung Tanah Melayu dan pantai timur Sumatera.'})),
        el('div',{class:'g1-box cc',style:cv('merah')},el('h3',{},'Wilayah taklukan'),el('p',{html:'Kawasan yang dikuasai melalui <b>peperangan atau penaklukan</b>.'}),el('div',{class:'g1-chips'},...['pahang','kampar','siak','inderagiri'].map(chipFor))),
        el('div',{class:'g1-box cc',style:cv('emas')},el('h3',{},'Wilayah naungan'),el('p',{html:'Kerajaan yang menerima ketuanan Melaka <b>tanpa peperangan</b> dan menghantar <b>ufti</b>.'}),el('div',{class:'g1-chips'},...['kedah','patani'].map(chipFor))));}
    else{const g=el('div',{class:'g1-adv'});ADV.forEach(([ic,c,t])=>g.append(el('span',{class:'g1-ic',style:cv(c),text:ic}),el('span',{html:t})));
      sb.append(el('div',{class:'g1-box'},el('h3',{},'⭐ Kelebihan wilayah pengaruh yang luas'),g));}
    if(anim)pop(sb.firstChild);}
  function paint(){svg.classList.toggle('only-taklukan',st.lapis==='taklukan'&&!st.game);svg.classList.toggle('only-naungan',st.lapis==='naungan'&&!st.game);
    svg.classList.toggle('blind',!!st.game);
    const done=st.rev<0?null:new Set(PSTEPS.slice(0,st.rev).map(s=>s.sel).filter(Boolean));
    PL.forEach(p=>{p.g.classList.toggle('sel',p.k===st.sel&&!st.game);
      p.g.classList.toggle('pend',!!done&&(p.t==='taklukan'||p.t==='naungan'||p.t==='pusat')&&!done.has(p.k));});
    const ringOn=st.rev<0||PSTEPS.slice(0,st.rev).some(s=>s.ring);ring.classList.toggle('pend',!ringOn);tint.classList.toggle('pend',!ringOn);
    ring.classList.toggle('pulse',st.rev>0&&!!PSTEPS[st.rev-1]&&!!PSTEPS[st.rev-1].ring);}
  function sayLapis(){K.say(st.lapis==='taklukan'?'Lapisan <b>taklukan</b> (merah): Pahang, Kampar, Siak dan Inderagiri dikuasai melalui peperangan.':
    st.lapis==='naungan'?'Lapisan <b>naungan</b> (emas): Kedah dan Patani menerima ketuanan Melaka tanpa peperangan dan menghantar ufti.':
    'Merah = taklukan, emas = naungan, hijau = lingkungan pengaruh. Klik nama tempat untuk maklumat lanjut.');}
  function selPl(k,quiet){st.sel=k;st.tab='tempat';paint();renderSide(true);if(!quiet){const p=PLK[k];K.say(`<b>${p.n}</b>: ${strip(plInfo(p))}`);}}
  function clickPl(p){if(st.game){gameClick(p);return;}selPl(p.k);}
  /* ---- uji peta buta ---- */
  function gameStart(){K.closeAsk();st.rev=-1;st.sel=null;K.stepLabel();
    const qs=K.shuffle(GQ).slice(0,5);st.game={qs,i:0,score:0,miss:0,busy:false};PL.forEach(p=>p.g.classList.remove('found','peek'));
    gameBtn.innerHTML='✕ Tamat uji';paint();gameAsk();}
  function gameAsk(){const g=st.game;if(g.i>=g.qs.length){gameEnd(false);return;}g.miss=0;g.busy=false;renderSide(true);K.say(`🎯 Soalan ${g.i+1}/${g.qs.length}: ${g.qs[g.i].q}`);}
  function gameClick(p){const g=st.game;if(g.busy)return;const q=g.qs[g.i];
    if(q.ok.includes(p.k)){p.g.classList.add('found');if(!g.miss)g.score++;g.busy=true;
      K.say(`✅ Betul! <b>${p.n}</b>: ${TY[p.t].n.toLowerCase()}.`,'yes');
      K.run(async()=>{await K.wait(1300);if(st.game!==g)return;g.i++;gameAsk();});}
    else{g.miss++;p.g.classList.remove('no');void p.g.getBoundingClientRect();p.g.classList.add('no','peek');setTimeout(()=>p.g.classList.remove('peek'),1500);
      K.say(`Itu <b>${p.n}</b>. ${g.miss>=2?'<b>Petunjuk:</b> '+q.h:'Cuba lagi.'}`,'no');}}
  function gameEnd(quit){const g=st.game;st.game=null;gameBtn.innerHTML='Uji peta buta';PL.forEach(p=>p.g.classList.remove('found','peek'));paint();renderSide(true);
    if(quit||!g){K.say('Uji peta ditamatkan.');return;}
    if(g.score>=4){K.celebrate();K.star(1);K.say(`<b>${K.pick(K.PRAISE)}</b> Markah ${g.score}/${g.qs.length} pada percubaan pertama. +1 bintang`,'yes');}
    else K.say(`Markah ${g.score}/${g.qs.length} pada percubaan pertama. Kaji peta sekali lagi, kemudian cuba semula 🎯.`,'no');}
  const api={
    setOpt(o){o=o||{};if(st.game)gameEnd(true);
      if(['semua','taklukan','naungan'].includes(o.lapis))st.lapis=o.lapis;setLapis(st.lapis);
      st.rev=-1;K.stepLabel();
      if(PLK[o.negeri]){st.sel=o.negeri;st.tab='tempat';}
      paint();renderSide(true);if(st.sel&&PLK[o.negeri])selPl(st.sel);else sayLapis();},
    random(){if(st.game)gameEnd(true);st.rev=-1;K.stepLabel();const k=K.pick(['pahang','kampar','siak','inderagiri','kedah','patani','melaka'].filter(x=>x!==st.sel));selPl(k);},
    step(){if(st.game)gameEnd(true);if(st.rev<0||st.rev>=PSTEPS.length){st.rev=0;st.lapis='semua';setLapis('semua');st.sel=null;}
      const s=PSTEPS[st.rev];st.rev++;
      if(s.sel){st.sel=s.sel;st.tab='tempat';}else if(s.tab){st.tab=s.tab;st.sel=null;}else{st.sel=null;st.tab='maksud';}
      paint();renderSide(true);K.say(s.say);
      K.stepLabel(st.rev>=PSTEPS.length?'👣 Dari awal':'👣 Langkah '+(st.rev+1)+'/'+PSTEPS.length);},
    reset(){if(st.game)gameEnd(true);st.rev=-1;st.sel=null;st.tab='tempat';K.stepLabel();paint();renderSide(true);sayLapis();},
    challenge(){if(st.game)gameEnd(true);const t=K.rand(0,3);let q,ans,ch,hint,reveal,after=null;
      if(t===0){const p=PLK[K.pick(['pahang','kampar','siak','inderagiri','kedah','patani'])];
        q=`<div class="g1-q"><b>${p.n}</b> (${p.w})</div>Apakah status ${p.n} dalam empayar Melaka?`;ch=['Wilayah taklukan','Wilayah naungan'];ans=TY[p.t].n;
        hint='Taklukan = dikuasai melalui peperangan. Naungan = menerima ketuanan tanpa peperangan dan menghantar ufti.';reveal=ans;after=p.k;}
      else if(t===1){const D=[['Kawasan yang dikuasai melalui peperangan atau penaklukan.','Wilayah taklukan'],['Kerajaan yang menerima ketuanan Melaka tanpa peperangan dan menghantar ufti.','Wilayah naungan'],['Kawasan yang rakyatnya menerima dan memperakui pemerintahan seorang raja.','Wilayah pengaruh']];
        const d=K.pick(D);q=`<div class="g1-q">“${d[0]}”</div>Istilah manakah yang sesuai?`;ch=K.shuffle(['Wilayah taklukan','Wilayah naungan','Wilayah pengaruh','Kawasan pegangan']);ans=d[1];
        hint='Kawasan pegangan ialah kawasan yang dikurniakan sultan kepada pembesar, bukan wilayah kerajaan lain.';reveal=ans;}
      else if(t===2){const want=K.pick(['taklukan','naungan']);const good=PL.filter(p=>p.t===want).map(p=>p.n);const bad=PL.filter(p=>p.t===(want==='taklukan'?'naungan':'taklukan')).map(p=>p.n);
        ans=K.pick(good);ch=K.shuffle([ans,...K.shuffle(bad).slice(0,3)]);q=`Antara berikut, yang manakah wilayah <b>${want}</b> Melaka?`;
        hint=want==='taklukan'?'Wilayah taklukan: Pahang dan tiga tempat di pantai timur Sumatera.':'Wilayah naungan terletak di utara Semenanjung.';reveal=ans;after=PL.find(p=>p.n===ans).k;}
      else{const a=K.pick(ADV);ans=strip(a[2]);ch=K.shuffle([ans,'Melaka bergantung kepada kuasa asing','Rakyat tidak perlu taat kepada sultan','Perdagangan di Selat Melaka merosot']);
        q='Apakah <b>kelebihan</b> Melaka memiliki wilayah pengaruh yang luas?';hint='Fikirkan apa yang Melaka peroleh daripada wilayah-wilayahnya.';reveal=ans;}
      const go=()=>{if(after)selPl(after,true);else if(t===3){st.tab='kelebihan';st.sel=null;paint();renderSide(true);}else{st.tab='maksud';paint();renderSide(true);}};
      K.ask({q,choices:ch,ans,hint,reveal,sayQ:'Pilih jawapan yang betul.',onRight:go,onReveal:go,next:()=>api.challenge()});},
    dispose(){st.game=null;}
  };
  return api;
};

/* =====================================================================
   3) b1pembesar : CARTA PENTADBIRAN (Pembesar Empat Lipatan)
   ===================================================================== */
const PB={
  sultan:{n:'Sultan',ic:'👑',c:'emas',sh:'Ketua pemerintahan',lv:'Ketua kerajaan',hint:'ketua pemerintahan',
    t:['Mengetuai pemerintahan dan berkuasa dalam segala aspek.','Berkuasa dalam pemerintahan, peperangan, hubungan diplomatik dan agama.','Melantik pembesar.']},
  bendahara:{n:'Bendahara',ic:'📜',c:'merah',sh:'Ketua pentadbir',lv:'Pembesar Berempat',hint:'ketua pentadbir & pemangku sultan',
    t:['Ketua pentadbir.','Ketua turus angkatan tentera.','Penasihat sultan dalam pelbagai hal.','Pemangku sultan.'],
    note:'<b>Tun Perak</b> ialah Bendahara paling lama berkhidmat, iaitu untuk empat orang sultan: Sultan Muzaffar Shah, Sultan Mansur Shah, Sultan Alauddin Riayat Shah dan Sultan Mahmud Shah.'},
  bendahari:{n:'Penghulu Bendahari',ic:'💰',c:'hijau',sh:'Perbendaharaan',lv:'Pembesar Berempat',hint:'mengurus perbendaharaan',
    t:['Menguruskan perbendaharaan kerajaan secara teratur.','Hasil perdagangan, cukai dan ufti disimpan dalam perbendaharaan untuk kepentingan kerajaan seperti membeli senjata dan membina istana.']},
  temenggung:{n:'Temenggung',ic:'🛡️',c:'ungu',sh:'Keselamatan kota',lv:'Pembesar Berempat',hint:'menjaga keselamatan kota Melaka',
    t:['Menjaga keselamatan kota Melaka.','Memastikan keamanan negara, teras kemasyhuran Melaka.']},
  laksamana:{n:'Laksamana',ic:'⚓',c:'biru',sh:'Angkatan laut',lv:'Pembesar Berempat',hint:'panglima angkatan laut',
    t:['Panglima angkatan laut Melaka.','Menjaga keamanan di laut.']},
  syahbandar:{n:'Syahbandar',ic:'🚢',c:'coklat',sh:'Pelabuhan',lv:'Pembesar lain',hint:'mengutip cukai di pelabuhan',
    t:['Mengutip cukai di pelabuhan Melaka.','Hasil cukai disalurkan ke perbendaharaan kerajaan.']},
  bentara:{n:'Bentara',ic:'📯',c:'coklat',sh:'Pegawai istana',lv:'Pembesar lain',t:['Pembesar istana yang membantu sultan, contohnya menyampaikan titah dalam majlis istana.']},
  orangkaya:{n:'Orang Kaya',ic:'💎',c:'coklat',sh:'Pembesar bergelar',lv:'Pembesar lain',t:['Pembesar bergelar yang membantu pentadbiran kerajaan.']},
  hulubalang:{n:'Hulubalang',ic:'⚔️',c:'coklat',sh:'Pahlawan',lv:'Pembesar lain',t:['Pahlawan yang membantu menjaga keselamatan dan berjuang untuk kerajaan.']},
  penghulu:{n:'Penghulu',ic:'🏘️',c:'coklat',sh:'Ketua kampung',lv:'Pembesar lain',t:['Membantu pentadbiran di peringkat kampung dan menjaga keamanan kawasan.']}
};
const MAIN=['sultan','bendahara','bendahari','temenggung','laksamana','syahbandar'],LAIN=['syahbandar','bentara','orangkaya','hulubalang','penghulu'];
const TQ=[['Mengetuai pemerintahan dan berkuasa dalam peperangan, hubungan diplomatik dan agama','sultan'],['Melantik pembesar','sultan'],
  ['Ketua pentadbir dan ketua turus angkatan tentera','bendahara'],['Menasihati sultan dan menjadi pemangku sultan','bendahara'],['Jawatan yang disandang oleh Tun Perak untuk empat orang sultan','bendahara'],
  ['Menguruskan perbendaharaan kerajaan','bendahari'],['Menjaga keselamatan kota Melaka','temenggung'],['Panglima angkatan laut Melaka','laksamana'],['Mengutip cukai di pelabuhan','syahbandar']];
const JQ=[['Kawasan yang dikurniakan oleh sultan kepada Pembesar Berempat.','Kawasan pegangan',['Kawasan pegangan','Wilayah naungan','Wilayah taklukan','Peringkat jajahan']],
  ['Pentadbiran yang dilaksanakan oleh Pembesar Berempat di ibu kota.','Pentadbiran pusat',['Pentadbiran pusat','Peringkat jajahan','Kawasan pegangan','Wilayah naungan']],
  ['Pembesar menguruskan pentadbiran di daerah dan kampung.','Peringkat jajahan',['Peringkat jajahan','Pentadbiran pusat','Wilayah taklukan','Pembesar Berempat']],
  ['Siapakah yang melantik pembesar di peringkat jajahan?','Sultan dan Pembesar Berempat',['Sultan dan Pembesar Berempat','Rakyat kampung','Syahbandar','Nakhoda kapal']],
  ['Apakah kesan permuafakatan antara sultan dengan pembesar?','Mengelakkan tindakan sewenang-wenangnya oleh pemerintah',['Mengelakkan tindakan sewenang-wenangnya oleh pemerintah','Sultan tidak perlu melantik pembesar','Pembesar bebas menderhaka','Cukai tidak lagi dikutip']]];

function pegSvg(K,uid){const S=K.sv;const s=S('svg',{viewBox:'0 0 240 158',role:'img','aria-label':'Sultan mengurniakan sungai, pulau dan wilayah kepada Pembesar Berempat'});
  s.append(S('defs',{},S('marker',{id:uid+'a',viewBox:'0 0 10 10',refX:8,refY:5,markerWidth:6,markerHeight:6,orient:'auto-start-reverse'},S('path',{d:'M0 0 L10 5 L0 10z',fill:'var(--sj-emas)'}))));
  /* istana */
  s.append(S('rect',{x:100,y:24,width:40,height:20,rx:2,fill:'var(--sj-merah-s)',stroke:'var(--sj-merah)','stroke-width':2}),
    S('path',{d:'M93 26 L120 6 L147 26Z',fill:'var(--sj-merah)'}),S('rect',{x:115,y:32,width:10,height:12,fill:'var(--sj-merah)'}),
    S('text',{x:120,y:58,'text-anchor':'middle','font-size':11,text:'Sultan'}));
  [[40,104],[120,104],[200,104]].forEach(([x,y])=>s.append(S('path',{class:'flow',d:`M120 64 Q${(120+x)/2} ${x===120?84:70} ${x} ${y-8}`,fill:'none',stroke:'var(--sj-emas)','stroke-width':2.4,'stroke-dasharray':'6 4','marker-end':`url(#${uid}a)`})));
  s.append(S('text',{x:120,y:80,'text-anchor':'middle','font-size':9.5,fill:'var(--sj-coklat)',style:'paint-order:stroke;stroke:var(--card);stroke-width:3px',text:'dikurniakan'}));
  /* sungai */
  s.append(S('path',{d:'M8 116 q8 -7 16 0 t16 0 t16 0 t16 0',fill:'none',stroke:'var(--sj-biru)','stroke-width':5,'stroke-linecap':'round'}),
    S('text',{x:40,y:140,'text-anchor':'middle','font-size':11,text:'Sungai'}));
  /* pulau */
  s.append(S('ellipse',{cx:120,cy:118,rx:34,ry:12,fill:'var(--sj-biru-s)',stroke:'var(--sj-biru)','stroke-width':1.5}),
    S('path',{d:'M100 120 Q108 104 120 108 Q132 102 140 120Z',fill:'var(--sj-hijau)'}),S('text',{x:120,y:144,'text-anchor':'middle','font-size':11,text:'Pulau'}));
  /* wilayah */
  s.append(S('path',{d:'M168 124 L184 104 L196 116 L210 98 L232 124Z',fill:'var(--sj-hijau)',opacity:.85}),S('path',{d:'M168 124 H232',stroke:'var(--sj-coklat)','stroke-width':2}),
    S('text',{x:200,y:140,'text-anchor':'middle','font-size':11,text:'Wilayah'}));
  /* syiling cukai */
  [[62,100],[146,98],[224,92]].forEach(([x,y],i)=>{const g=S('g',{class:'bob',style:`animation-delay:${i*.3}s`});g.append(S('circle',{cx:x,cy:y,r:6,fill:'#F5C33B',stroke:'#8A5A00','stroke-width':1.2}),S('text',{x,y:y+3,'text-anchor':'middle','font-size':7,fill:'#6B4A00',text:'$'}));s.append(g);});
  s.append(S('text',{x:120,y:155,'text-anchor':'middle','font-size':9,fill:'var(--paper-muted)',text:'Pembesar mengutip cukai di kawasan pegangan'}));
  return s;}

SC.b1pembesar=function(opt,K){const {el}=K;
  const st={mode:'carta',sel:null,rev:-1,place:{},ok:{},pick:null,done:false,bank:[]};
  let blocks=[];let ghost=null;
  const uid='g1p'+Math.random().toString(36).slice(2,7);
  const wrap=el('div',{class:'g1'});K.root.append(wrap);
  const setMode=K.seg([['carta','🏛️ Carta'],['susun','🧩 Susun carta'],['jajahan','🏘️ Pusat & jajahan']],st.mode,v=>{st.mode=v;st.rev=-1;draw();intro();});
  const sub=el('span',{style:{display:'contents'}});K.ctl.append(sub);

  const pbBtn=k=>{const p=PB[k];const b=el('button',{type:'button',class:'g1-pb'+(st.sel===k?' on':''),style:cv(p.c),'aria-label':p.n},
      el('span',{class:'g1-ic',text:p.ic}),el('span',{class:'nm'},el('b',{text:p.n}),el('small',{text:p.sh})));b.dataset.k=k;b.onclick=()=>pick(k);return b;};
  function chart(mk){const org=el('div',{class:'g1-org'});
    org.append(el('div',{class:'g1-lv'},mk('sultan')),el('div',{class:'g1-vl'}),el('div',{class:'g1-lv'},mk('bendahara')),el('div',{class:'g1-vl'}));
    const br=el('div',{class:'g1-br'});['bendahari','temenggung','laksamana'].forEach(k=>br.append(el('div',{class:'g1-leg'},mk(k))));org.append(br);return org;}
  function intro(){
    if(st.mode==='carta')K.say('Sistem pentadbiran Melaka <b>tersusun dan berhierarki</b>: Sultan → Bendahara → Penghulu Bendahari, Temenggung, Laksamana. Klik setiap kotak untuk melihat tugasnya.');
    else if(st.mode==='susun')K.say('Seret (atau klik, kemudian klik petak) setiap gelaran ke tempat yang betul dalam carta. Baca petunjuk tugas dalam petak, kemudian tekan ✅ Semak.');
    else K.say('Pentadbiran Melaka mempunyai <b>dua peringkat</b>: pusat dan jajahan. Tekan 👣 Langkah untuk meneroka.');}
  /* ---------- carta ---------- */
  function tugasCard(){const k=st.sel;
    if(!k)return el('div',{class:'g1-box g1-tugas'},el('h3',{},'👆 Pilih pembesar'),el('p',{html:'Klik mana-mana kotak dalam carta untuk melihat <b>tugas</b> pembesar itu.'}),
      el('div',{class:'g1-note',html:'<b>Pembesar Empat Lipatan</b>: sistem pentadbiran yang tersusun ini menjadikan pentadbiran Melaka lancar.'}));
    const p=PB[k];const box=el('div',{class:'g1-box cc g1-tugas',style:cv(p.c)},el('h3',{},el('span',{class:'g1-ic big',text:p.ic}),p.n,el('span',{class:'g1-tag',text:p.lv})),
      el('ul',{},...p.t.map(t=>el('li',{html:t}))));
    if(p.note)box.append(el('div',{class:'g1-note',html:p.note}));return box;}
  function drawCarta(){const c=el('div',{class:'g1-chart'});c.append(chart(pbBtn),el('div',{class:'g1-four',text:'Pembesar Berempat = Bendahara, Penghulu Bendahari, Temenggung, Laksamana'}));
    const lain=el('div',{class:'g1-lain'},el('span',{class:'l',text:'Pembesar lain:'}));
    LAIN.forEach(k=>{const p=PB[k];const b=el('button',{type:'button',class:'g1-chip'+(st.sel===k?' on':''),style:cv(p.c),text:p.ic+' '+p.n});b.dataset.k=k;b.onclick=()=>pick(k);lain.append(b);});
    c.append(lain);
    const tc=tugasCard();
    wrap.append(el('div',{class:'g1-hd'},el('h2',{html:'Sistem Pentadbiran Kesultanan Melayu Melaka<small>Pembesar Empat Lipatan · tersusun dan berhierarki</small>'})),el('div',{class:'g1-split'},c,tc));}
  function pick(k,quiet){st.sel=k;wrap.querySelectorAll('[data-k]').forEach(b=>b.classList.toggle('on',b.dataset.k===k));
    const old=wrap.querySelector('.g1-tugas');if(old){const n=tugasCard();old.replaceWith(n);pop(n);}
    if(!quiet){const p=PB[k];K.say(`<b>${p.n}</b>: ${p.t.map(strip).join(' ')}`);}}
  /* ---------- susun ---------- */
  function newBank(){st.place={};st.ok={};st.pick=null;st.done=false;st.bank=K.shuffle(MAIN);}
  function tileEl(k,inSlot){const p=PB[k];const ok=!!st.ok[k];const t=el('div',{class:'g1-tile'+(ok?' ok':'')+(st.pick===k?' sel':''),role:'button',tabindex:ok?-1:0,style:cv(p.c),'aria-label':p.n},
      el('span',{text:p.ic}),el('span',{text:p.n}));t.dataset.t=k;
    if(!ok){drag(t,k);keyAct(t,()=>selTile(k));}return t;}
  function drawSusun(){wrap.replaceChildren();
    wrap.append(el('div',{class:'g1-hd'},el('h2',{html:'Susun carta pentadbiran<small>Padankan gelaran dengan tugas dalam setiap petak</small>'})));
    const bank=el('div',{class:'g1-bank'});bank.dataset.drop='bank';
    const free=st.bank.filter(k=>!Object.values(st.place).includes(k));
    free.forEach(k=>bank.append(tileEl(k)));
    if(!free.length)bank.append(el('span',{class:'mk-note',text:st.done?'🎉 Carta lengkap! Tekan 🔀 Kocok untuk cuba lagi.':'Semua gelaran sudah diletakkan. Tekan ✅ Semak.'}));
    bank.addEventListener('click',e=>{if(e.target.closest('.g1-tile'))return;if(st.pick)placeT(st.pick,null);});
    const mkSlot=k=>{const s=el('div',{class:'g1-slot'+(st.ok[k]?' ok':''),role:'button',tabindex:0,'aria-label':'Petak: '+PB[k].hint});s.dataset.drop=k;
      const t=st.place[k];if(t)s.append(tileEl(t,true));s.append(el('span',{class:'hint',text:'💡 '+PB[k].hint}));
      const go=e=>{if(e&&e.target.closest&&e.target.closest('.g1-tile'))return;if(st.pick)placeT(st.pick,k);else if(!t)K.say('Pilih satu gelaran dahulu, kemudian klik petak ini.');};
      s.addEventListener('click',go);keyAct(s,go);return s;};
    const c=el('div',{class:'g1-chart',style:{flexBasis:'100%'}});c.append(chart(mkSlot));
    const lain=el('div',{class:'g1-lain'},el('span',{class:'l',text:'Pembesar lain:'}),mkSlot('syahbandar'));
    ['bentara','orangkaya','hulubalang','penghulu'].forEach(k=>lain.append(el('span',{class:'g1-chip st',style:cv('coklat'),text:PB[k].n})));
    c.append(lain);wrap.append(bank,c);
    const T=MAIN.length,n=MAIN.filter(k=>st.ok[k]).length;K.stepLabel(n>=T?'✅ Lengkap':'👣 Bantu '+(n+1)+'/'+T);}
  function selTile(k){if(st.ok[k])return;st.pick=st.pick===k?null:k;drawSusun();if(st.pick)K.say(`<b>${PB[k].n}</b> dipilih. Sekarang klik petak yang sesuai.`);}
  function placeT(k,slot){if(slot&&st.ok[slot]){K.say('Petak itu sudah betul dan dikunci.');return;}
    Object.keys(st.place).forEach(s=>{if(st.place[s]===k)delete st.place[s];});
    if(slot)st.place[slot]=k;st.pick=null;drawSusun();}
  function drag(t,k){let s=null;
    t.addEventListener('pointerdown',e=>{if(e.button>0)return;s={x:e.clientX,y:e.clientY,moved:false,id:e.pointerId};try{t.setPointerCapture(e.pointerId);}catch(_){}});
    t.addEventListener('pointermove',e=>{if(!s)return;const dx=e.clientX-s.x,dy=e.clientY-s.y;
      if(!s.moved&&Math.hypot(dx,dy)>7){s.moved=true;const r=t.getBoundingClientRect();ghost=t.cloneNode(true);ghost.classList.add('drag');ghost.classList.remove('sel');
        ghost.style.width=r.width+'px';ghost.style.fontSize=getComputedStyle(t).fontSize;s.ox=e.clientX-r.left;s.oy=e.clientY-r.top;document.body.append(ghost);t.style.opacity=.3;}
      if(s.moved){ghost.style.left=(e.clientX-s.ox)+'px';ghost.style.top=(e.clientY-s.oy)+'px';const d=target(e);wrap.querySelectorAll('.hot').forEach(x=>{if(x!==d)x.classList.remove('hot');});if(d)d.classList.add('hot');}});
    const up=e=>{if(!s)return;const was=s.moved;s=null;if(ghost){ghost.remove();ghost=null;}t.style.opacity='';wrap.querySelectorAll('.hot').forEach(x=>x.classList.remove('hot'));
      if(!was){if(e.type==='pointerup')selTile(k);return;}const d=target(e);if(d)placeT(k,d.dataset.drop==='bank'?null:d.dataset.drop);};
    t.addEventListener('pointerup',up);t.addEventListener('pointercancel',up);}
  function target(e){const x=document.elementFromPoint(e.clientX,e.clientY);return x&&x.closest?x.closest('[data-drop]'):null;}
  function check(){const filled=Object.keys(st.place).filter(s=>!st.ok[s]);
    if(!filled.length){K.say(MAIN.every(k=>st.ok[k])?'Carta sudah lengkap!':'Letakkan sekurang-kurangnya satu gelaran dalam carta dahulu.');return;}
    let bad=null,good=0;filled.forEach(s=>{const k=st.place[s];if(k===s){st.ok[s]=true;good++;}else{bad=bad||{k,s};delete st.place[s];}});
    drawSusun();
    if(bad){const t=wrap.querySelector(`.g1-bank [data-t="${bad.k}"]`);if(t)t.classList.add('no');
      K.say(`${good?good+' betul. ':''}<b>${PB[bad.k].n}</b> bukan untuk petak “${PB[bad.s].hint}”. Tugas ${PB[bad.k].n}: ${PB[bad.k].hint}.`,'no');}
    else if(MAIN.every(k=>st.ok[k]))finish();else K.say(`Betul! ${good} gelaran di tempat yang tepat. Teruskan.`,'yes');}
  function finish(){if(st.done)return;st.done=true;drawSusun();K.celebrate();K.star(1);K.say(`<b>${K.pick(K.PRAISE)}</b> Carta pentadbiran Melaka lengkap. +1 bintang`,'yes');}
  /* ---------- jajahan ---------- */
  function drawJajahan(){blocks=[];
    wrap.append(el('div',{class:'g1-hd'},el('h2',{html:'Dua peringkat pentadbiran<small>Pentadbiran pusat · peringkat jajahan · kawasan pegangan</small>'})));
    const lv=el('div',{class:'g1-lvls'});
    const pusat=el('div',{class:'g1-box cc g1-blk',style:cv('merah')},el('h3',{},'🏰 Pentadbiran pusat',el('span',{class:'g1-tag',text:'ibu kota Melaka'})),
      el('div',{class:'g1-chips',style:{marginTop:0}},...['sultan','bendahara','bendahari','temenggung','laksamana'].map(k=>{const b=el('button',{type:'button',class:'g1-chip',style:cv(PB[k].c),text:PB[k].ic+' '+PB[k].n});b.onclick=()=>{K.say(`<b>${PB[k].n}</b>: ${PB[k].t.map(strip).join(' ')}`);pop(b);};return b;})),
      el('p',{html:'Dilaksanakan oleh <b>Pembesar Berempat</b>: Bendahara, Penghulu Bendahari, Temenggung dan Laksamana.'}));
    const down=el('div',{class:'g1-down g1-blk'},el('i',{text:'⬇'}),'Sultan dan Pembesar Berempat melantik');
    const jaj=el('div',{class:'g1-box cc g1-blk',style:cv('hijau')},el('h3',{},'🏘️ Peringkat jajahan',el('span',{class:'g1-tag',text:'daerah & kampung'})),
      el('ul',{},el('li',{html:'Pembesar ditugaskan menguruskan pentadbiran di <b>daerah dan kampung</b>.'}),el('li',{html:'Menjaga dan mengekalkan <b>keamanan</b> kawasan pentadbiran.'}),el('li',{html:'Dibenarkan <b>mengutip cukai</b>.'})));
    lv.append(pusat,down,jaj);
    const peg=el('div',{class:'g1-box cc g1-peg g1-blk',style:cv('emas')},el('h3',{},'🎁 Kawasan pegangan'),
      el('p',{html:'Kawasan yang <b>dikurniakan oleh sultan kepada Pembesar Berempat</b>. Sultan memberikan kuasa memerintah atau mentadbir sesuatu wilayah, sungai atau pulau.'}),pegSvg(K,uid));
    const muafakat=el('div',{class:'g1-box cc g1-blk',style:cv('biru')},el('h3',{},'🤝 Permuafakatan sultan dengan pembesar'),
      el('p',{html:'Hubungan dan persefahaman dua hala antara sultan dengan pembesar mewujudkan pentadbiran yang sempurna dan <b>mengelakkan tindakan sewenang-wenangnya</b> oleh pemerintah.'}));
    wrap.append(el('div',{class:'g1-split'},lv,peg),muafakat);
    blocks=[{el:pusat,say:'<b>Pentadbiran pusat</b> di ibu kota dilaksanakan oleh Pembesar Berempat: Bendahara, Penghulu Bendahari, Temenggung dan Laksamana.'},
      {el:down,say:'Pembesar di peringkat jajahan <b>dilantik oleh sultan dan Pembesar Berempat</b>.'},
      {el:jaj,say:'<b>Peringkat jajahan</b>: pembesar mentadbir daerah dan kampung, menjaga keamanan dan dibenarkan mengutip cukai.'},
      {el:peg,say:'<b>Kawasan pegangan</b> ialah kawasan yang dikurniakan oleh sultan kepada Pembesar Berempat. Pembesar mengutip cukai di situ.'},
      {el:muafakat,say:'<b>Permuafakatan</b> sultan dengan pembesar mengelakkan tindakan sewenang-wenangnya oleh pemerintah.'}];
    applyRev();}
  function applyRev(){blocks.forEach((b,i)=>b.el.classList.toggle('hid',st.rev>=0&&i>=st.rev));}
  /* ---------- lukis ikut mod ---------- */
  function draw(){K.cancel();if(ghost){ghost.remove();ghost=null;}wrap.replaceChildren();sub.replaceChildren();K.stepLabel();setMode(st.mode);
    if(st.mode==='carta')drawCarta();
    else if(st.mode==='susun'){K.btn('✅ Semak',check,'act',sub);if(!st.bank.length)newBank();drawSusun();}
    else drawJajahan();
    pop(wrap);}
  const api={
    setOpt(o){o=o||{};K.closeAsk();
      if(['carta','susun','jajahan'].includes(o.mode))st.mode=o.mode;else if(PB[o.pilih])st.mode='carta';
      if(MAIN.includes(o.pilih))st.sel=o.pilih;
      st.rev=-1;if(st.mode==='susun')newBank();draw();
      if(st.mode==='carta'&&st.sel&&MAIN.includes(o.pilih))pick(st.sel);else intro();},
    random(){if(st.mode==='carta'){pick(K.pick(MAIN.filter(k=>k!==st.sel)));}
      else if(st.mode==='susun'){newBank();drawSusun();K.say('Gelaran dikocok semula. Cuba susun carta!');}
      else{st.rev=-1;applyRev();const b=K.pick(blocks);pop(b.el);K.say(b.say);}},
    step(){
      if(st.mode==='carta'){const i=st.sel?MAIN.indexOf(st.sel):-1;const k=MAIN[(i+1)%MAIN.length];pick(k);
        const n=MAIN.indexOf(k);K.stepLabel(n>=MAIN.length-1?'👣 Dari awal':'👣 Langkah '+(n+2)+'/'+MAIN.length);}
      else if(st.mode==='susun'){const k=MAIN.find(x=>!st.ok[x]);if(!k){K.say('Carta sudah lengkap! Tekan 🔀 Kocok untuk cuba lagi.');return;}
        Object.keys(st.place).forEach(s=>{if(st.place[s]===k)delete st.place[s];});
        if(st.place[k]&&!st.ok[k])delete st.place[k];
        st.place[k]=k;st.ok[k]=true;st.pick=null;
        if(MAIN.every(x=>st.ok[x])){st.done=true;drawSusun();K.say(`<b>${PB[k].n}</b>: ${PB[k].hint}. Carta lengkap!`);}else{drawSusun();K.say(`<b>${PB[k].n}</b>: ${PB[k].hint}.`,'yes');}}
      else{if(st.rev<0||st.rev>=blocks.length)st.rev=0;st.rev++;applyRev();const b=blocks[st.rev-1];pop(b.el);K.say(b.say);
        K.stepLabel(st.rev>=blocks.length?'👣 Dari awal':'👣 Langkah '+(st.rev+1)+'/'+blocks.length);}},
    reset(){st.rev=-1;if(st.mode==='susun'){st.place={};st.ok={};st.pick=null;st.done=false;drawSusun();K.say('Semua gelaran dikembalikan. Cuba lagi!');return;}
      if(st.mode==='carta')st.sel=null;draw();intro();},
    challenge(){let q,ans,ch,hint,reveal,go;
      if(st.mode==='jajahan'&&Math.random()<.7){const j=K.pick(JQ);q=`<div class="g1-q">${j[0]}</div>Pilih jawapan yang betul.`;ans=j[1];ch=K.shuffle(j[2]);
        hint='Pusat = ibu kota (Pembesar Berempat); jajahan = daerah & kampung; kawasan pegangan = kurniaan sultan.';reveal=ans;go=()=>{st.rev=-1;applyRev();};}
      else{const tq=K.pick(TQ),k=tq[1];q=`<div class="g1-q">“${tq[0]}”</div>Siapakah pembesar ini?`;ans=PB[k].n;ch=choices(K,ans,MAIN.map(x=>PB[x].n),4);
        hint='Ingat ikon: 👑 Sultan, 📜 Bendahara, 💰 Penghulu Bendahari, 🛡️ Temenggung, ⚓ Laksamana, 🚢 Syahbandar.';reveal=ans;
        go=()=>{if(st.mode==='carta')pick(k,true);};}
      K.ask({q,choices:ch,ans,hint,reveal,sayQ:'Pilih jawapan yang betul.',onRight:go,onReveal:go,next:()=>api.challenge()});},
    dispose(){if(ghost){ghost.remove();ghost=null;}}
  };
  return api;
};
export default SC
