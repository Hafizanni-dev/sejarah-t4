// @ts-nocheck – kod lukisan SVG dipindahkan terus daripada versi asal (JavaScript); belum diberi jenis.
import type { BinaAktiviti } from '../types.ts'

/* ================= GALERI SEJARAH BAB 1 (B): KEWANGAN, UNDANG-UNDANG, WAADAT =================
   b1kewangan : Aliran Perbendaharaan – sumber (urusan perdagangan, cukai pelabuhan oleh Syahbandar, cukai kawasan pegangan
                oleh pembesar, ufti wilayah taklukan & naungan) → Perbendaharaan (Penghulu Bendahari) → kegunaan.
                so: {sumber:'semua'|'perdagangan'|'cukai'|'ufti'}
   b1undang   : Undang-undang Melaka – teroka dua kitab (Hukum Kanun Melaka / Undang-Undang Laut Melaka) atau isih kad fasal.
                so: {kod:'hkm'|'ulm', aspek:'jenayah'|'peranan'|'keluarga'|'ekonomi'|'nakhoda'|'pelayaran'|'percukaian', mode:'teroka'|'isih'}
   b1waadat   : Waadat & Peranan – dialog waadat + neraca timbal balik, peta dakap peranan, pohon (raja) & akar (rakyat).
                so: {mode:'waadat'|'peranan'|'pohon', pihak:'sultan'|'pembesar'|'rakyat'}
   Sumber fakta: Buku Teks Sejarah T4 ms 9–13 (pdf/halaman p002–p006). */
const SC: Record<string, BinaAktiviti> = {}



/* ---------------- pembantu umum ---------------- */
function T(K,x,y,arr,o){o=o||{};const sz=o.size||16;
  const t=K.sv('text',Object.assign({x,y,'text-anchor':o.anchor||'middle','font-size':sz,'font-weight':o.w||600},o.fill?{fill:o.fill}:{},o.cls?{class:o.cls}:{}));
  [].concat(arr).forEach((s,i)=>t.append(K.sv('tspan',{x,dy:i?(o.lh||1.18)*sz:0,text:s})));return t;}
function nodeBtn(g,label,fn){g.setAttribute('tabindex','0');g.setAttribute('role','button');g.setAttribute('aria-label',label);
  g.addEventListener('click',fn);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn();}});}
function pulse(e,cls){if(!e)return;cls=cls||'gb-pulse';e.classList.remove(cls);void e.getBoundingClientRect();e.classList.add(cls);setTimeout(()=>e.classList.remove(cls),600);}
function brace(K,cls){const s=K.sv('svg',{class:'gb-br '+(cls||''),viewBox:'0 0 20 100',preserveAspectRatio:'none','aria-hidden':'true'});
  s.append(K.sv('path',{d:'M18 2 Q10 2 10 10 L10 42 Q10 50 2 50 Q10 50 10 58 L10 90 Q10 98 18 98'}));return s;}
function quiz(K,o){K.ask(Object.assign({sayQ:'Pilih jawapan yang betul.'},o));}

/* ---------------- ikon SVG (berpusat di 0,0) ---------------- */
const IC={
  kapal(K){const g=K.sv('g');g.append(
    K.sv('path',{d:'M-34 4 H34 L24 20 H-24Z',fill:'var(--sj-coklat)'}),
    K.sv('line',{x1:0,y1:-32,x2:0,y2:4,stroke:'var(--sj-coklat)','stroke-width':3}),
    K.sv('path',{d:'M3 -28 L3 0 L28 0Z',fill:'#FFF8E7',stroke:'var(--sj-coklat)','stroke-width':1.5}),
    K.sv('path',{d:'M-3 -24 L-3 0 L-24 0Z',fill:'#FFF8E7',stroke:'var(--sj-coklat)','stroke-width':1.5}),
    K.sv('path',{d:'M0 -32 L13 -28 L0 -24Z',fill:'var(--sj-merah)'}),
    K.sv('path',{d:'M-40 25 q6 -5 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0',fill:'none',stroke:'var(--sj-biru)','stroke-width':2.5,'stroke-linecap':'round'}));return g;},
  dagang(K){const g=K.sv('g');g.append(
    K.sv('path',{d:'M-32 20 Q-40 4 -30 -6 L-30 -12 H-18 L-18 -6 Q-8 4 -16 20Z',fill:'var(--sj-coklat)'}),
    K.sv('path',{d:'M-8 20 Q-14 0 -4 -12 L2 -17 L8 -12 Q18 0 12 20Z',fill:'#D8B27A',stroke:'var(--sj-coklat)','stroke-width':1.5}),
    K.sv('path',{d:'M-3 -12 L7 -12',stroke:'var(--sj-coklat)','stroke-width':2}),
    K.sv('rect',{x:16,y:4,width:24,height:16,rx:4,fill:'var(--sj-merah)'}),
    K.sv('rect',{x:18,y:-12,width:20,height:16,rx:4,fill:'var(--sj-biru)'}),
    K.sv('circle',{cx:28,cy:-20,r:6,fill:'#E9B949',stroke:'#A8741A','stroke-width':1.5}));return g;},
  kampung(K){const g=K.sv('g');g.append(
    K.sv('path',{d:'M-14 12 V22 M14 12 V22 M0 12 V22',stroke:'var(--sj-coklat)','stroke-width':3}),
    K.sv('rect',{x:-20,y:-6,width:40,height:19,fill:'#D8B27A',stroke:'var(--sj-coklat)','stroke-width':1.5}),
    K.sv('rect',{x:-5,y:0,width:10,height:13,fill:'var(--sj-coklat)'}),
    K.sv('path',{d:'M-28 -5 L0 -27 L28 -5Z',fill:'var(--sj-coklat)'}),
    K.sv('path',{d:'M26 22 q2 -14 -4 -22 M32 22 q0 -14 6 -22 M38 22 q2 -10 -2 -18',fill:'none',stroke:'var(--sj-hijau)','stroke-width':2.5,'stroke-linecap':'round'}),
    K.sv('path',{d:'M-40 22 H44',stroke:'var(--sj-hijau)','stroke-width':2.5,'stroke-linecap':'round'}));return g;},
  ufti(K){const g=K.sv('g');g.append(
    K.sv('line',{x1:-24,y1:-30,x2:-24,y2:22,stroke:'var(--sj-coklat)','stroke-width':3,'stroke-linecap':'round'}),
    K.sv('path',{d:'M-24 -30 L4 -23 L-24 -15Z',fill:'var(--sj-hijau)'}),
    K.sv('rect',{x:-10,y:2,width:40,height:20,rx:3,fill:'var(--sj-emas)',stroke:'var(--sj-coklat)','stroke-width':1.5}),
    K.sv('rect',{x:-12,y:-5,width:44,height:9,rx:3,fill:'var(--sj-coklat)'}),
    K.sv('path',{d:'M10 -5 V22',stroke:'var(--sj-merah)','stroke-width':3}),
    K.sv('circle',{cx:-2,cy:-12,r:5,fill:'#E9B949',stroke:'#A8741A','stroke-width':1.3}),
    K.sv('circle',{cx:20,cy:-13,r:5,fill:'#E9B949',stroke:'#A8741A','stroke-width':1.3}));return g;},
  senjata(K){const g=K.sv('g');g.append(
    K.sv('line',{x1:-22,y1:22,x2:20,y2:-20,stroke:'var(--sj-coklat)','stroke-width':3.5,'stroke-linecap':'round'}),
    K.sv('path',{d:'M20 -20 L15 -9 L31 -31 L9 -15Z',fill:'#9AA3AD',stroke:'#5f6770','stroke-width':1}),
    K.sv('path',{d:'M18 22 q-7 -5 -3 -11 q4 -6 -3 -11 q-7 -5 -3 -11 q3 -5 -2 -9',fill:'none',stroke:'#9AA3AD','stroke-width':4.5,'stroke-linecap':'round'}),
    K.sv('rect',{x:12,y:20,width:14,height:5,rx:2,fill:'var(--sj-emas)'}),
    K.sv('path',{d:'M19 25 q-4 6 0 10',fill:'none',stroke:'var(--sj-coklat)','stroke-width':5,'stroke-linecap':'round'}));return g;},
  istana(K){const g=K.sv('g');g.append(
    K.sv('path',{d:'M-24 20 V26 M24 20 V26 M0 20 V26',stroke:'var(--sj-coklat)','stroke-width':3}),
    K.sv('rect',{x:-30,y:4,width:60,height:17,fill:'#D8B27A',stroke:'var(--sj-coklat)','stroke-width':1.5}),
    K.sv('path',{d:'M-12 8 h8 v13 h-8z M4 8 h8 v13 h-8z',fill:'var(--sj-coklat)'}),
    K.sv('path',{d:'M-40 6 L-25 -8 H25 L40 6Z',fill:'var(--sj-coklat)'}),
    K.sv('path',{d:'M-27 -8 L-14 -20 H14 L27 -8Z',fill:'var(--sj-merah)'}),
    K.sv('path',{d:'M-15 -20 L0 -32 L15 -20Z',fill:'var(--sj-coklat)'}),
    K.sv('circle',{cx:0,cy:-34,r:3,fill:'var(--sj-emas)'}));return g;},
  payung(K){const g=K.sv('g');g.append(
    K.sv('line',{x1:0,y1:-6,x2:0,y2:26,stroke:'var(--sj-coklat)','stroke-width':3,'stroke-linecap':'round'}),
    K.sv('path',{d:'M-30 -4 Q-30 -30 0 -30 Q30 -30 30 -4 Q22.5 -11 15 -4 Q7.5 -11 0 -4 Q-7.5 -11 -15 -4 Q-22.5 -11 -30 -4Z',fill:'#E8B73A',stroke:'#A8741A','stroke-width':1.5}),
    K.sv('circle',{cx:0,cy:-32,r:3.5,fill:'#A8741A'}));return g;},
  peti(K){const g=K.sv('g');g.append(
    K.sv('rect',{x:-72,y:-10,width:144,height:72,rx:8,fill:'#8B5A2B',stroke:'#4E3014','stroke-width':2.5}),
    K.sv('path',{d:'M-76 -8 Q-76 -48 0 -48 Q76 -48 76 -8Z',fill:'#A86B32',stroke:'#4E3014','stroke-width':2.5}),
    K.sv('path',{d:'M-46 -44 V62 M46 -44 V62',stroke:'#E1B04A','stroke-width':7}),
    K.sv('path',{d:'M-76 -8 H76',stroke:'#E1B04A','stroke-width':5}),
    K.sv('rect',{x:-11,y:-16,width:22,height:26,rx:4,fill:'#E1B04A',stroke:'#8A5E12','stroke-width':1.5}),
    K.sv('circle',{cx:0,cy:-6,r:3.5,fill:'#4E3014'}),K.sv('rect',{x:-1.5,y:-5,width:3,height:9,fill:'#4E3014'}));return g;},
  orang(K,col){const g=K.sv('g');g.append(
    K.sv('path',{d:'M-16 16 Q-16 2 0 2 Q16 2 16 16Z',fill:col}),
    K.sv('circle',{cx:0,cy:-7,r:9,fill:'#E3B086'}),
    K.sv('path',{d:'M-10 -11 Q-10 -18 0 -19 L9 -25 L7 -17 Q10 -15 10 -11Z',fill:col}));return g;},
  koin(K){const g=K.sv('g',{class:'gb-coin'});g.append(K.sv('circle',{r:8.5,fill:'#EBBE4D',stroke:'#9A6A12','stroke-width':2}),K.sv('circle',{r:4,fill:'none',stroke:'#9A6A12','stroke-width':1.4}));return g;},
  kitab(K,col){const s=K.sv('svg',{viewBox:'-22 -22 44 44',class:'ic','aria-hidden':'true'});s.append(
    K.sv('path',{d:'M-18 -14 Q-9 -19 0 -14 Q9 -19 18 -14 V16 Q9 11 0 16 Q-9 11 -18 16Z',fill:'var(--card)',stroke:col,'stroke-width':2.5,'stroke-linejoin':'round'}),
    K.sv('path',{d:'M0 -14 V16',stroke:col,'stroke-width':2}),
    K.sv('path',{d:'M-13 -6 H-5 M-13 0 H-5 M-13 6 H-5 M5 -6 H13 M5 0 H13 M5 6 H13',stroke:col,'stroke-width':1.6,'stroke-linecap':'round',opacity:.7}));return s;}
};

/* =====================================================================================
   1. b1kewangan – ALIRAN PERBENDAHARAAN
   ===================================================================================== */
SC.b1kewangan=function(opt,K){
  const SRC=[
    {id:'perd',cat:'perdagangan',col:'biru',x:95,icon:'dagang',name:['Urusan','perdagangan'],coll:['Hasil','perdagangan'],person:false,
      t:'Urusan perdagangan',ic:'⚖️',d:'Melaka ialah pelabuhan yang sibuk. Hasil daripada <b>urusan perdagangan</b> menjadi sumber pendapatan kerajaan.',
      chips:[['Sumber','urusan perdagangan'],['Ke mana','perbendaharaan']]},
    {id:'pel',cat:'cukai',col:'emas',x:275,icon:'kapal',name:['Kapal dagang','di pelabuhan'],coll:['Syahbandar','cukai pelabuhan'],person:'var(--sj-biru)',
      t:'Cukai di pelabuhan',ic:'⛵',d:'<b>Syahbandar</b> dipertanggungjawabkan untuk <b>mengutip cukai di pelabuhan</b> daripada kapal dagang yang singgah di Melaka.',
      chips:[['Pengutip','Syahbandar'],['Sumber','cukai'],['Ke mana','perbendaharaan']]},
    {id:'peg',cat:'cukai',col:'emas',x:455,icon:'kampung',name:['Kawasan','pegangan'],coll:['Pembesar','cukai kaw. pegangan'],person:'var(--sj-emas)',
      t:'Cukai di kawasan pegangan',ic:'🏡',d:'<b>Pembesar</b> mengutip cukai di <b>kawasan pegangan</b>, iaitu kawasan yang dikurniakan oleh sultan kepada Pembesar Berempat.',
      chips:[['Pengutip','pembesar'],['Sumber','cukai'],['Ke mana','perbendaharaan']]},
    {id:'ufti',cat:'ufti',col:'hijau',x:635,icon:'ufti',name:['Wilayah taklukan','& naungan'],coll:['Ufti','dihantar ke Melaka'],person:false,
      t:'Ufti',ic:'🚩',d:'<b>Wilayah taklukan</b> (dikuasai melalui peperangan) dan <b>wilayah naungan</b> (menerima ketuanan Melaka tanpa peperangan) menghantar <b>ufti</b> kepada Melaka.',
      chips:[['Sumber','ufti'],['Daripada','wilayah taklukan & naungan'],['Ke mana','perbendaharaan']]}];
  const USE=[{id:'senjata',x:130,icon:'senjata',name:['Membeli','senjata']},{id:'istana',x:360,icon:'istana',name:['Membina','istana']},{id:'kerajaan',x:590,icon:'payung',name:['Kepentingan','kerajaan']}];
  const INFO={
    intro:{c:'merah',ic:'💰',t:'Sistem kewangan yang teratur',d:'Sumber pendapatan Kesultanan Melayu Melaka: <b>urusan perdagangan</b>, <b>segala jenis cukai</b> dan <b>ufti</b> daripada wilayah taklukan serta naungan. Ketik mana-mana bahagian rajah.'},
    bend:{c:'merah',ic:'🗝️',t:'Perbendaharaan',d:'Semua hasil dikumpulkan dalam perbendaharaan. <b>Penghulu Bendahari</b> dilantik untuk <b>mengurus perbendaharaan</b> secara teratur.',chips:[['Pengurus','Penghulu Bendahari']]},
    guna:{c:'ungu',ic:'🏰',t:'Kegunaan hasil perbendaharaan',d:'Hasil perbendaharaan disalurkan untuk <b>kepentingan kerajaan</b> seperti <b>membeli senjata</b> dan <b>membina istana</b>.'},
    akhir:{c:'hijau',ic:'🌟',t:'Maju dan makmur',d:'<b>Kebijaksanaan pemerintah mengawal perbendaharaan</b> menjadikan Kesultanan Melayu Melaka semakin maju dan makmur.'}};
  const st={sumber:'semua',k:0,sel:null,stock:6,paused:false,quest:null,raf:0,alive:true};
  const N=7;

  const wrap=K.el('div',{class:'gb-wrap'});
  const quest=K.el('div',{class:'gb-quest',hidden:true});
  const svg=K.sv('svg',{class:'gb-svg',viewBox:'0 0 720 560',role:'img','aria-label':'Rajah aliran perbendaharaan Melaka',style:'max-width:36em;margin:0 auto'});
  const info=K.el('div',{class:'gb-info'});
  wrap.append(quest,svg,info);K.root.append(wrap);

  const gRoute=K.sv('g'),gNode=K.sv('g'),gCoin=K.sv('g',{style:'pointer-events:none'});svg.append(gRoute,gNode,gCoin);
  const nodes={},routes={};
  /* laluan masuk + nod sumber + nod pengutip */
  SRC.forEach(s=>{
    const d=`M${s.x} 122 L${s.x} 200 C${s.x} 262 360 236 360 282`;
    const p=K.sv('path',{class:'gb-route',d,stroke:`var(--sj-${s.col})`});gRoute.append(p);routes[s.id]=p;
    const g=K.sv('g',{class:'gb-node c-'+s.col});
    g.append(K.sv('rect',{class:'gb-box',x:s.x-84,y:6,width:168,height:114,rx:16,fill:`var(--sj-${s.col}-s)`,stroke:`var(--sj-${s.col})`,'stroke-width':2.5}));
    const ic=IC[s.icon](K);ic.setAttribute('transform',`translate(${s.x} 44)`);g.append(ic);
    g.append(T(K,s.x,90,s.name,{size:16,w:700}));
    nodeBtn(g,s.name.join(' '),()=>hit(s.id));gNode.append(g);nodes[s.id]=g;
    const c=K.sv('g',{class:'gb-node c-'+s.col});
    c.append(K.sv('rect',{class:'gb-box',x:s.x-80,y:150,width:160,height:50,rx:25,fill:'var(--card)',stroke:`var(--sj-${s.col})`,'stroke-width':2.5}));
    if(s.person){const o=IC.orang(K,s.person);o.setAttribute('transform',`translate(${s.x-54} 176)`);c.append(o);}
    else{const o=IC.koin(K);o.setAttribute('transform',`translate(${s.x-56} 175) scale(1.25)`);c.append(o);}
    c.append(T(K,s.x-36,170,s.coll[0],{size:15,w:700,anchor:'start'}),T(K,s.x-36,188,s.coll[1],{size:11.5,w:500,anchor:'start',cls:'mut'}));
    nodeBtn(c,s.coll.join(' '),()=>hit(s.id+'C'));gNode.append(c);nodes[s.id+'C']=c;});
  /* perbendaharaan + kegunaan */
  USE.forEach(u=>{const p=K.sv('path',{class:'gb-route',d:`M360 432 C360 452 ${u.x} 440 ${u.x} 470`,stroke:'var(--sj-ungu)'});gRoute.append(p);routes[u.id]=p;});
  const bend=K.sv('g',{class:'gb-node c-merah'});
  bend.append(K.sv('rect',{class:'gb-box',x:200,y:268,width:320,height:166,rx:20,fill:'var(--sj-merah-s)',stroke:'var(--sj-merah)','stroke-width':2.5}));
  const peti=IC.peti(K);peti.setAttribute('transform','translate(360 338) scale(.78)');bend.append(peti);
  const pile=K.sv('g');bend.append(pile);
  const pb=IC.orang(K,'var(--sj-merah)');pb.setAttribute('transform','translate(472 318) scale(1.25)');bend.append(pb);
  bend.append(T(K,472,352,['Penghulu','Bendahari'],{size:12.5,w:700}));
  const stockT=T(K,248,352,'0',{size:22,w:700});bend.append(T(K,248,316,'Hasil',{size:12,w:600,cls:'mut'}),stockT);
  const sc=IC.koin(K);sc.setAttribute('transform','translate(248 372)');bend.append(sc);
  bend.append(T(K,360,404,'PERBENDAHARAAN',{size:19,w:700,fill:'var(--sj-merah)'}),T(K,360,423,'diurus oleh Penghulu Bendahari',{size:12.5,w:500,cls:'mut'}));
  nodeBtn(bend,'Perbendaharaan, diurus oleh Penghulu Bendahari',()=>hit('bend'));gNode.append(bend);nodes.bend=bend;
  USE.forEach(u=>{const g=K.sv('g',{class:'gb-node c-ungu'});
    g.append(K.sv('rect',{class:'gb-box',x:u.x-100,y:472,width:200,height:80,rx:16,fill:'var(--sj-ungu-s)',stroke:'var(--sj-ungu)','stroke-width':2.5}));
    const ic=IC[u.icon](K);ic.setAttribute('transform',`translate(${u.x-52} 512) scale(.95)`);g.append(ic);
    g.append(T(K,u.x+28,506,u.name,{size:16,w:700}));
    nodeBtn(g,u.name.join(' '),()=>hit(u.id));gNode.append(g);nodes[u.id]=g;});

  function paintStock(){stockT.firstChild.textContent=st.stock;pile.replaceChildren();
    const n=Math.min(12,st.stock);for(let i=0;i<n;i++){const col=i%3,row=Math.floor(i/3);
      pile.append(K.sv('ellipse',{cx:322+col*26,cy:296-row*5,rx:11,ry:4.5,fill:'#EBBE4D',stroke:'#9A6A12','stroke-width':1.3}));}}
  function setInfo(o){info.className='gb-info c-'+(o.c||'merah');info.replaceChildren(K.el('span',{class:'ic',text:o.ic||'💰'}),
    K.el('div',null,K.el('h4',{html:o.t}),K.el('p',{html:o.d}),o.chips?K.el('div',{class:'gb-chips'},o.chips.map(c=>K.el('span',{class:'gb-chip',html:`${c[0]}: <b>${c[1]}</b>`}))):null));
    pulse(info,'gb-pop');}
  const srcInfo=s=>({c:s.col,ic:s.ic,t:s.t,d:s.d,chips:s.chips});
  const useInfo=u=>Object.assign({},INFO.guna,{t:u.name.join(' ')});

  /* ---------- keterlihatan: sumber (sorotan) dan langkah ---------- */
  const stageOf=id=>({perd:1,perdC:1,pel:2,pelC:2,peg:3,pegC:3,ufti:4,uftiC:4,bend:5,senjata:6,istana:6,kerajaan:6})[id];
  const catOf=id=>{const s=SRC.find(x=>x.id===id||x.id+'C'===id);return s?s.cat:null;};
  function paint(){
    Object.keys(nodes).forEach(id=>{const g=nodes[id],cat=catOf(id);
      g.classList.toggle('gb-hid',st.k>0&&stageOf(id)>st.k);
      g.classList.toggle('gb-dim',st.k===0&&st.sumber!=='semua'&&!!cat&&cat!==st.sumber);
      g.classList.toggle('gb-sel',st.sel===id||st.sel+'C'===id);});
    Object.keys(routes).forEach(id=>{const p=routes[id],cat=catOf(id),stg=stageOf(id);
      p.classList.toggle('gb-hid',st.k>0&&stg>st.k);
      p.classList.toggle('gb-dim',st.k===0&&st.sumber!=='semua'&&!!cat&&cat!==st.sumber);
      p.classList.toggle('on',(st.sumber!=='semua'&&cat===st.sumber)||st.sel===id);});
    paintStock();}
  function activeIn(){return SRC.filter(s=>(st.k===0?(st.sumber==='semua'||s.cat===st.sumber):stageOf(s.id)<=st.k)).map(s=>s.id);}
  function outOK(){return st.k===0||st.k>=6;}

  /* ---------- duit syiling bergerak ---------- */
  const coins=[];
  function coin(pathId,dur,onEnd){const p=routes[pathId];if(!p||K.reduce){onEnd&&onEnd();return;}
    const g=IC.koin(K);gCoin.append(g);coins.push({g,p,len:p.getTotalLength(),t0:performance.now(),dur:dur||1500,onEnd});}
  function sendIn(id,n){for(let i=0;i<(n||1);i++)setTimeout(()=>{if(!st.alive)return;coin(id,1500+Math.random()*300,()=>{st.stock++;paintStock();pulse(bend);});},i*220);}
  function sendOut(id,n){n=n||1;for(let i=0;i<n;i++)setTimeout(()=>{if(!st.alive)return;if(st.stock<=0)return;st.stock--;paintStock();coin(id,1200,()=>pulse(nodes[id]));},i*240);}
  let lastIn=0,lastOut=0;
  function loop(now){if(!st.alive)return;if(!svg.isConnected){st.alive=false;return;}
    for(let i=coins.length-1;i>=0;i--){const c=coins[i],x=Math.min(1,(now-c.t0)/c.dur),e=x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
      const pt=c.p.getPointAtLength(c.len*e);c.g.setAttribute('transform',`translate(${pt.x} ${pt.y})`);
      if(x>=1){c.g.remove();coins.splice(i,1);c.onEnd&&c.onEnd();}}
    if(!st.paused&&!K.reduce&&!st.quest){
      if(now-lastIn>900){lastIn=now;const a=activeIn();if(a.length)sendIn(K.pick(a));}
      if(now-lastOut>1700){lastOut=now;if(outOK()&&st.stock>3)sendOut(K.pick(USE).id);}}
    st.raf=requestAnimationFrame(loop);}
  st.raf=requestAnimationFrame(loop);

  /* ---------- klik nod ---------- */
  function hit(id){
    if(st.quest){checkQuest(id);return;}
    pulse(nodes[id]);
    const s=SRC.find(x=>x.id===id||x.id+'C'===id);
    if(s){st.sel=s.id;setInfo(srcInfo(s));sendIn(s.id,3);
      K.say(s.person?`<b>${s.coll[0]}</b> mengutip cukai ${s.id==='pel'?'di pelabuhan':'di kawasan pegangan'}.`:`Sumber pendapatan: <b>${s.t}</b>.`);}
    else if(id==='bend'){st.sel='bend';setInfo(INFO.bend);K.say('<b>Penghulu Bendahari</b> mengurus perbendaharaan.');}
    else{const u=USE.find(x=>x.id===id);st.sel=id;setInfo(useInfo(u));
      if(st.stock>=2){sendOut(id,3);K.say(`Hasil perbendaharaan digunakan untuk <b>${u.name.join(' ').toLowerCase()}</b>.`);}
      else K.say('Perbendaharaan hampir kosong. Tunggu hasil masuk dahulu!','no');}
    paint();}

  /* ---------- langkah ---------- */
  const STEPS=[null,
    ()=>[srcInfo(SRC[0]),'Langkah 1: <b>urusan perdagangan</b> menjadi sumber pendapatan.'],
    ()=>[srcInfo(SRC[1]),'Langkah 2: <b>Syahbandar</b> mengutip cukai di pelabuhan.'],
    ()=>[srcInfo(SRC[2]),'Langkah 3: <b>pembesar</b> mengutip cukai di kawasan pegangan.'],
    ()=>[srcInfo(SRC[3]),'Langkah 4: <b>ufti</b> daripada wilayah taklukan dan naungan.'],
    ()=>[INFO.bend,'Langkah 5: semua hasil masuk ke <b>perbendaharaan</b> yang diurus oleh Penghulu Bendahari.'],
    ()=>[INFO.guna,'Langkah 6: hasil digunakan untuk <b>membeli senjata</b>, <b>membina istana</b> dan kepentingan kerajaan.'],
    ()=>[INFO.akhir,'Langkah 7: pengurusan kewangan yang bijak menjadikan Melaka <b>maju dan makmur</b>.']];
  function step(){closeQuest();
    if(st.k>=N){st.k=0;st.sel=null;K.stepLabel();setInfo(INFO.intro);K.say('Semua peringkat dipaparkan. Tekan <b>👣 Langkah</b> untuk bermula semula.');paint();return;}
    st.k++;if(st.k===1)st.stock=0;
    const [inf,txt]=STEPS[st.k]();st.sel=null;setInfo(inf);K.say(txt,'yes');
    if(st.k<=4)sendIn(SRC[st.k-1].id,4);
    if(st.k===5)pulse(bend);
    if(st.k===6){st.stock=Math.max(st.stock,6);paintStock();USE.forEach((u,i)=>setTimeout(()=>st.alive&&sendOut(u.id,2),i*300));}
    if(st.k===7)K.celebrate();
    K.stepLabel(st.k>=N?'✅ Selesai':'👣 Langkah '+(st.k+1)+'/'+N);paint();}

  /* ---------- cuba sendiri ---------- */
  const TAPQ=[
    {q:'Siapakah yang <b>mengutip cukai di pelabuhan</b>?',ok:['pelC'],why:'Syahbandar mengutip cukai di pelabuhan.'},
    {q:'Siapakah yang <b>mengutip cukai di kawasan pegangan</b>?',ok:['pegC'],why:'Pembesar mengutip cukai di kawasan pegangan.'},
    {q:'Di manakah semua hasil dikumpulkan dan <b>siapa yang mengurusnya</b>?',ok:['bend'],why:'Perbendaharaan, diurus oleh Penghulu Bendahari.'},
    {q:'Dari manakah <b>ufti</b> diperoleh?',ok:['ufti','uftiC'],why:'Ufti dihantar oleh wilayah taklukan dan naungan.'},
    {q:'Ketik <b>satu kegunaan</b> hasil perbendaharaan.',ok:['senjata','istana','kerajaan'],why:'Membeli senjata, membina istana dan kepentingan kerajaan.'},
    {q:'Kapal dagang singgah di pelabuhan Melaka. Ketik <b>sumber pendapatan</b> ini.',ok:['pel'],why:'Kapal dagang di pelabuhan dikenakan cukai.'}];
  const CHQ=[
    {q:'Cukai di pelabuhan Melaka dikutip oleh …',c:['Syahbandar','Temenggung','Laksamana','Bentara'],a:'Syahbandar',h:'Pegawai ini bertugas di pelabuhan.'},
    {q:'Pembesar yang <b>mengurus perbendaharaan</b> Melaka ialah …',c:['Penghulu Bendahari','Bendahara','Temenggung','Laksamana'],a:'Penghulu Bendahari',h:'Namanya hampir sama dengan "perbendaharaan".'},
    {q:'<b>Kawasan pegangan</b> ialah kawasan yang …',c:['dikurniakan oleh sultan kepada Pembesar Berempat','ditakluki melalui peperangan','menghantar ufti kepada Melaka','diuruskan oleh Syahbandar'],a:'dikurniakan oleh sultan kepada Pembesar Berempat',h:'Pembesar mengutip cukai di kawasan ini.'},
    {q:'<b>Ufti</b> diterima oleh Melaka daripada …',c:['wilayah taklukan dan naungan','kapal dagang di pelabuhan','Penghulu Bendahari','rakyat di kawasan pegangan'],a:'wilayah taklukan dan naungan',h:'Wilayah yang menerima ketuanan Melaka.'},
    {q:'Hasil perbendaharaan disalurkan untuk …',c:['membeli senjata dan membina istana','dibahagikan kepada pedagang asing','disimpan oleh Syahbandar di kapal','membayar cukai kepada pembesar'],a:'membeli senjata dan membina istana',h:'Kepentingan kerajaan.'},
    {q:'Antara berikut, yang manakah <b>bukan</b> sumber pendapatan Melaka menurut buku teks?',c:['Hasil jualan istana','Urusan perdagangan','Segala jenis cukai','Ufti'],a:'Hasil jualan istana',h:'Tiga sumber: perdagangan, cukai, ufti.'}];
  let qi=-1;
  function closeQuest(){st.quest=null;quest.hidden=true;quest.className='gb-quest';}
  function questDone(html){quest.replaceChildren(K.el('span',{html}),K.el('button',{class:'gb-b c-hijau',type:'button',text:'Soalan lain ➜',on:{click:challenge}}),K.el('button',{class:'x',type:'button','aria-label':'Tutup',text:'✕',on:{click:closeQuest}}));}
  function checkQuest(id){const q=st.quest;if(!q||q.done)return;
    if(q.ok.includes(id)){q.done=true;pulse(nodes[id]);quest.className='gb-quest ok';questDone('🌟 <b>Tepat!</b> '+q.why);
      K.star(1);K.celebrate();K.say('<b>'+K.pick(K.PRAISE)+'</b> '+q.why,'yes');
      const s=SRC.find(x=>x.id===id||x.id+'C'===id);if(s)sendIn(s.id,3);}
    else{q.tries++;const n=nodes[id];n&&pulse(n,'gb-shake');
      if(q.tries>=2){q.done=true;q.ok.forEach(o=>pulse(nodes[o]));st.sel=q.ok[0].replace('C','');paint();
        questDone('💡 Jawapannya: '+q.why);K.say('Tidak mengapa. Lihat bahagian yang bersinar.','no');}
      else K.say('Belum tepat. Cuba ketik bahagian lain dalam rajah.','no');}}
  function challenge(){K.closeAsk();closeQuest();if(st.k){st.k=0;K.stepLabel();}st.sel=null;paint();
    qi=(qi+1)%2;
    if(qi===0){const q=K.pick(TAPQ);st.quest={ok:q.ok,why:q.why,tries:0,done:false};quest.hidden=false;quest.className='gb-quest';
      quest.replaceChildren(K.el('span',{html:'🎯 <b>Ketik dalam rajah:</b> '+q.q}),K.el('button',{class:'x',type:'button','aria-label':'Tutup',text:'✕',on:{click:closeQuest}}));
      K.say('Ketik jawapan anda terus pada rajah.','yes');}
    else{const q=K.pick(CHQ);quiz(K,{q:q.q,choices:K.shuffle(q.c),ans:q.a,hint:q.h,reveal:q.a,next:challenge});}}

  function setOpt(o){o=o||{};st.sumber=['semua','perdagangan','cukai','ufti'].includes(o.sumber)?o.sumber:'semua';
    segS(st.sumber);st.k=0;st.sel=null;K.stepLabel();closeQuest();
    if(st.sumber==='semua'){setInfo(INFO.intro);K.say('Perhatikan duit syiling mengalir daripada <b>sumber</b> ke <b>perbendaharaan</b>, kemudian kepada <b>kegunaannya</b>.');}
    else{const s=SRC.filter(x=>x.cat===st.sumber);setInfo(srcInfo(s[0]));s.forEach(x=>sendIn(x.id,3));
      K.say(st.sumber==='cukai'?'Cukai dikutip oleh <b>Syahbandar</b> (pelabuhan) dan <b>pembesar</b> (kawasan pegangan).':st.sumber==='ufti'?'<b>Ufti</b> dihantar oleh wilayah taklukan dan naungan.':'Hasil <b>urusan perdagangan</b> masuk ke perbendaharaan.');}
    paint();}
  const segS=K.seg([['semua','Semua'],['perdagangan','Perdagangan'],['cukai','Cukai'],['ufti','Ufti']],'semua',v=>setOpt({sumber:v}));
  const pz=K.toggle('⏸ Jeda',false,v=>{st.paused=v;pz.textContent=v?'▶ Main':'⏸ Jeda';});
  paintStock();setInfo(INFO.intro);
  return {setOpt,step,challenge,
    random(){closeQuest();if(st.k){st.k=0;K.stepLabel();}hit(K.pick(Object.keys(nodes)));},
    reset(){closeQuest();st.stock=6;st.paused=false;pz.setAttribute('aria-pressed','false');pz.textContent='⏸ Jeda';setOpt({sumber:'semua'});},
    dispose(){st.alive=false;cancelAnimationFrame(st.raf);}};
};

/* =====================================================================================
   2. b1undang – UNDANG-UNDANG MELAKA
   ===================================================================================== */
const KOD={
  hkm:{nm:'Hukum Kanun Melaka',col:'merah',sub:'44 fasal',
    head:'<b>44 fasal</b> tentang jenayah, bidang kuasa sultan dan pembesar, kekeluargaan dan hal berkaitan ekonomi.',
    aspek:['jenayah','peranan','keluarga','ekonomi']},
  ulm:{nm:'Undang-Undang Laut Melaka',col:'biru',sub:'undang-undang pelayaran',
    head:'Diusahakan oleh <b>Nakhoda Jenal, Nakhoda Diri</b> dan <b>Nakhoda Sahak</b>; diperkenan oleh <b>Sultan Mahmud Shah</b>.',
    aspek:['nakhoda','pelayaran','jenayah','percukaian']}};
const ASP={
  hkm:{
    jenayah:{nm:'Jenayah',em:'⚔️',fs:'Fasal 5.1, 4',d:'Perbuatan jenayah menggugat ketenteraman dan keharmonian Kesultanan Melayu Melaka. Hukuman setimpal dikenakan terhadap jenayah seperti membunuh, menikam dan mencuri.',
      f:[['Fasal 5.1','Sesiapa yang membunuh orang lain tanpa pengetahuan raja atau pembesar akan dihukum bunuh.'],['Fasal 4','Hukuman bunuh dikenakan kepada sesiapa yang ingkar arahan dan memalsukan titah sultan.']],
      kp:'Menjaga ketenteraman dan keharmonian negeri.'},
    peranan:{nm:'Peranan Sultan & Pembesar',em:'👑',fs:'Fasal 1',d:'Setiap pembesar mempunyai peranan dalam pentadbiran dan perlu arif tentang pelaksanaan undang-undang.',
      f:[['Fasal 1','Menjelaskan tugas sultan, Bendahara, Temenggung dan Penghulu Bendahari.'],['Fasal 1','Sultan bertanggungjawab melantik pembesar, contohnya Bendahara dan Temenggung.']],
      kp:'Pentadbiran berjalan dengan teratur kerana setiap pihak tahu tugasnya.'},
    keluarga:{nm:'Kekeluargaan',em:'👪',fs:'Fasal 26',d:'Undang-undang keluarga bertujuan mewujudkan keharmonian dalam keluarga dan menyelesaikan masalah keluarga atau perkahwinan.',
      f:[['Fasal 26','Pernikahan memerlukan empat orang saksi; jika tidak cukup, memadai dua orang sahaja.'],['Fasal 26','Hamba abdi dan wanita tidak boleh menjadi saksi dalam pernikahan.']],
      kp:'Mewujudkan keharmonian dalam keluarga.'},
    ekonomi:{nm:'Ekonomi',em:'⚖️',fs:'Fasal 30',d:'Peraturan urus niaga yang jelas mengawal perdagangan di Melaka agar tidak berlaku kesalahan yang bertentangan dengan ajaran Islam.',
      f:[['Fasal 30','Amalan riba diharamkan dalam urusan perniagaan.'],['Fasal 30','Orang yang berniaga hendaklah akil baligh, siuman dan melafazkan niat jual beli.']],
      kp:'Perdagangan terkawal, adil dan selaras dengan ajaran Islam.'}},
  ulm:{
    nakhoda:{nm:'Peranan Nakhoda',em:'🧭',fs:'Fasal 13.1, 13.3',d:'Nakhoda berkuasa penuh dan diibaratkan sebagai raja dalam pelayaran. Semua pihak harus mematuhi arahan dan perintah nakhoda.',
      f:[['Fasal 13.1','Nakhoda perlu diberikan keutamaan untuk berniaga selama empat hari.'],['Fasal 13.3','Jika nakhoda hendak singgah di tempat yang tiada dalam senarai persinggahan, dia perlu bermesyuarat dengan semua orang di dalam kapal untuk mendapatkan persetujuan.']],
      kp:'Pelayaran tersusun kerana semua pihak mematuhi nakhoda.'},
    pelayaran:{nm:'Pelayaran',em:'🌊',fs:'Fasal 9',d:'Peranan pegawai selain nakhoda seperti jurumudi, malim dan jurubatu dijelaskan supaya pelayaran selamat dan lancar.',
      f:[['Fasal 9','Malim harus arif tentang ilmu pelayaran: keadaan ombak, arus serta kedudukan bulan dan bintang.'],['Fasal 9','Jika malim lalai sehingga kapal berlanggar dan rosak, dia akan dijatuhi hukuman bunuh.']],
      kp:'Pelayaran selamat dan lancar.'},
    jenayah:{nm:'Jenayah di atas Kapal',em:'⚔️',fs:'Fasal 5',d:'Perbuatan jenayah di atas kapal seperti mencuri, membunuh dan memberontak menggugat ketenteraman dan keselamatan isi kapal.',
      f:[['Fasal 5','Seseorang yang berkelakuan jahat dan membunuh orang di atas kapal akan dikenakan hukuman mati.']],
      kp:'Menjamin ketenteraman dan keselamatan isi kapal.'},
    percukaian:{nm:'Percukaian',em:'💰',fs:'Fasal 6.3',d:'Percukaian yang sistematik dan adil: pelbagai cukai dikenakan dalam urusan pelayaran, contohnya cukai perjalanan dan hasil perniagaan.',
      f:[['Fasal 6.3','Nakhoda menentukan cukai penumpang: satu persepuluh daripada hasilnya jika penumpang turun sebelum sampai janjinya (tiga tahun, tiga bulan atau tiga hari).']],
      kp:'Percukaian yang sistematik dan adil.'}}};
const KAD=[
  {k:'hkm',a:'jenayah',f:'Fasal 5.1',t:'Membunuh tanpa pengetahuan raja atau pembesar → dihukum bunuh'},
  {k:'hkm',a:'jenayah',f:'Fasal 4',t:'Ingkar arahan dan memalsukan titah sultan → dihukum bunuh'},
  {k:'hkm',a:'peranan',f:'Fasal 1',t:'Tugas sultan, Bendahara, Temenggung dan Penghulu Bendahari'},
  {k:'hkm',a:'peranan',f:'Fasal 1',t:'Sultan melantik pembesar seperti Bendahara dan Temenggung'},
  {k:'hkm',a:'keluarga',f:'Fasal 26',t:'Pernikahan memerlukan empat saksi; jika tidak cukup, memadai dua'},
  {k:'hkm',a:'keluarga',f:'Fasal 26',t:'Hamba abdi dan wanita tidak boleh menjadi saksi pernikahan'},
  {k:'hkm',a:'ekonomi',f:'Fasal 30',t:'Amalan riba diharamkan dalam urusan perniagaan'},
  {k:'hkm',a:'ekonomi',f:'Fasal 30',t:'Peniaga mesti akil baligh, siuman dan melafazkan niat jual beli'},
  {k:'hkm',a:null,f:'Larangan',t:'Perkataan titah, murka, kurnia dan anugerah hanya boleh digunakan oleh raja'},
  {k:'ulm',a:'nakhoda',f:'Fasal 13.1',t:'Nakhoda diberi keutamaan berniaga selama empat hari'},
  {k:'ulm',a:'nakhoda',f:'Fasal 13.3',t:'Nakhoda bermesyuarat dengan semua orang di kapal sebelum singgah di tempat luar senarai'},
  {k:'ulm',a:'nakhoda',f:'Nakhoda',t:'Nakhoda berkuasa penuh, diibaratkan raja dalam pelayaran'},
  {k:'ulm',a:'pelayaran',f:'Fasal 9',t:'Malim mesti arif tentang ombak, arus serta kedudukan bulan dan bintang'},
  {k:'ulm',a:'pelayaran',f:'Fasal 9',t:'Malim lalai hingga kapal berlanggar dan rosak → dihukum bunuh'},
  {k:'ulm',a:'pelayaran',f:'Pegawai',t:'Peranan jurumudi, malim dan jurubatu supaya pelayaran selamat'},
  {k:'ulm',a:'jenayah',f:'Fasal 5',t:'Membunuh orang di atas kapal → dikenakan hukuman mati'},
  {k:'ulm',a:'jenayah',f:'Jenayah',t:'Hukuman bagi perbuatan mencuri, membunuh dan memberontak di atas kapal'},
  {k:'ulm',a:'percukaian',f:'Fasal 6.3',t:'Penumpang yang turun sebelum janji dikenakan cukai satu persepuluh daripada hasilnya'},
  {k:'ulm',a:'percukaian',f:'Cukai',t:'Cukai perjalanan dan cukai hasil perniagaan dalam pelayaran'}];

SC.b1undang=function(opt,K){
  const st={kod:'hkm',aspek:'jenayah',mode:'teroka',k:0,deck:[],placed:{hkm:[],ulm:[]},right:0,wrong:0,sel:null,ghost:null};
  const wrap=K.el('div',{class:'gb-wrap'});K.root.append(wrap);
  const NS=5;

  /* ---------------- TEROKA ---------------- */
  function teroka(){wrap.replaceChildren();
    const kitabs=K.el('div',{class:'gb-kitabs',role:'group','aria-label':'Pilih kitab undang-undang'});
    ['hkm','ulm'].forEach(k=>{const D=KOD[k];
      const b=K.el('button',{type:'button',class:'gb-kitab c-'+D.col,'aria-pressed':String(st.kod===k)},IC.kitab(K,`var(--sj-${D.col})`),K.el('span',null,D.nm,K.el('small',{text:D.sub})));
      b.onclick=()=>{if(st.kod===k)return;st.kod=k;st.aspek=KOD[k].aspek[0];st.k=0;K.stepLabel();teroka();
        K.say(`Kitab <b>${D.nm}</b>. Pilih satu aspek untuk melihat contoh fasal.`);};kitabs.append(b);});
    const D=KOD[st.kod],A=ASP[st.kod];
    const asas=K.el('div',{class:'gb-asas',html:'Kedua-dua undang-undang berasaskan <b>syariah (hukum Islam)</b> + <b>hukum adat</b>'});
    const head=K.el('div',{class:'gb-head c-'+D.col},
      st.kod==='hkm'?K.el('div',{class:'big',html:'44<small>fasal</small>'}):K.el('div',{class:'big',html:'⚓<small>laut</small>'}),
      K.el('div',{html:D.head}));
    const grid=K.el('div',{class:'gb-aspek',role:'group','aria-label':'Aspek undang-undang'});
    D.aspek.forEach((a,i)=>{const x=A[a],locked=st.k>0&&i+1>st.k;
      const b=K.el('button',{type:'button',class:'gb-at c-'+D.col+(locked?' lock':''),'aria-pressed':String(st.aspek===a&&st.k<NS)},
        K.el('span',{class:'n',text:i+1}),K.el('span',{class:'em',text:locked?'🔒':x.em}),K.el('span',{text:x.nm}),K.el('span',{class:'fs',text:x.fs}));
      b.onclick=()=>{st.aspek=a;if(st.k>=NS){st.k=0;K.stepLabel();}teroka();K.say(`<b>${x.nm}</b> (${D.nm}): ${x.fs}.`);};grid.append(b);});
    wrap.append(kitabs,asas,head,grid,sheet());
    if(st.kod==='hkm')wrap.append(K.el('div',{class:'gb-strip'},K.el('span',{text:'🚫 Perkataan yang hanya boleh digunakan oleh raja:'}),['titah','murka','kurnia','anugerah'].map(w=>K.el('span',{class:'gb-word',text:w}))));
    else wrap.append(K.el('div',{class:'gb-strip'},K.el('span',{text:'👥 Pegawai kapal:'}),['nakhoda','jurumudi','malim','jurubatu'].map(w=>K.el('span',{class:'gb-word',style:{color:'var(--sj-biru)',background:'var(--sj-biru-s)'},text:w}))));}
  function sheet(){const D=KOD[st.kod];
    if(st.k>=NS)return K.el('div',{class:'gb-sheet gb-pop c-hijau'},K.el('h4',{text:'🌟 Kepentingan undang-undang Melaka'}),
      K.el('p',{html:'Kedua-dua undang-undang diperkenalkan untuk melaksanakan pentadbiran dan <b>menjamin kemakmuran dan kesejahteraan</b> Kesultanan Melayu Melaka.'}),
      K.el('div',{class:'gb-chips'},['Pentadbiran lancar dan teratur','Rakyat patuh, negara aman','Perdagangan terkawal','Keselamatan kesultanan terjamin'].map(t=>K.el('span',{class:'gb-chip',text:'✔ '+t}))));
    const x=ASP[st.kod][st.aspek];
    return K.el('div',{class:'gb-sheet gb-pop c-'+D.col},K.el('h4',{text:x.em+' '+x.nm}),K.el('p',{text:x.d}),
      x.f.map(f=>K.el('div',{class:'gb-fasal'},K.el('span',{class:'gb-fb',text:f[0]}),K.el('span',{text:f[1]}))),
      K.el('div',{class:'gb-kp',html:'<b>Kepentingan:</b> '+x.kp}));}

  /* ---------------- ISIH ---------------- */
  function newDeck(){const h=K.shuffle(KAD.filter(c=>c.k==='hkm')).slice(0,4),u=K.shuffle(KAD.filter(c=>c.k==='ulm')).slice(0,4);
    st.deck=K.shuffle(h.concat(u)).map(c=>Object.assign({},c));st.placed={hkm:[],ulm:[]};st.right=0;st.wrong=0;st.sel=null;}
  let deckEl,bks={},scoreEl;
  function isih(){wrap.replaceChildren();
    scoreEl=K.el('div',{class:'gb-score'});
    deckEl=K.el('div',{class:'gb-deck'});
    const baskets=K.el('div',{class:'gb-baskets'});
    ['hkm','ulm'].forEach(k=>{const D=KOD[k];const b=K.el('button',{type:'button',class:'gb-bk c-'+D.col,'aria-label':'Masukkan ke '+D.nm},
      K.el('span',{class:'hd'},IC.kitab(K,`var(--sj-${D.col})`),D.nm),K.el('span',{class:'ls'}));
      b.onclick=()=>{if(st.sel!=null)place(st.sel,k);else K.say('Pilih satu kad fasal dahulu, kemudian ketik kitab.');};bks[k]=b;baskets.append(b);});
    wrap.append(K.el('p',{class:'gb-ttl',html:'Isih kad fasal ke dalam kitab yang betul<small>Seret kad ke kitab, atau ketik kad kemudian ketik kitab.</small>'}),scoreEl,deckEl,baskets);
    paintIsih();}
  function paintIsih(){const left=st.deck.filter(c=>!c.done).length;
    scoreEl.replaceChildren(K.el('span',{html:'✅ Betul: <b>'+st.right+'</b>'}),K.el('span',{html:'❌ Salah: <b>'+st.wrong+'</b>'}),K.el('span',{html:'🃏 Baki: <b>'+left+'</b>'}));
    deckEl.replaceChildren();
    st.deck.forEach((c,i)=>{if(c.done)return;const e=K.el('div',{class:'gb-card'+(st.sel===i?' sel':''),tabindex:'0',role:'button','aria-label':c.f+': '+c.t},K.el('span',{class:'fb',text:c.f}),K.el('span',{text:c.t}));
      e.dataset.i=i;drag(e,i);deckEl.append(e);});
    ['hkm','ulm'].forEach(k=>{const ls=bks[k].querySelector('.ls');ls.replaceChildren(...st.placed[k].map(c=>K.el('span',{class:'it',text:c.f+(c.a?' · '+ASP[k][c.a].nm.replace(/ (di atas Kapal|Sultan & Pembesar)$/,''):'')})));
      bks[k].classList.toggle('ready',st.sel!=null);});
    if(!left){deckEl.append(K.el('div',{class:'gb-info c-hijau',style:{gridColumn:'1/-1'}},K.el('span',{class:'ic',text:'🏆'}),K.el('div',null,K.el('h4',{text:'Semua kad telah diisih!'}),
      K.el('p',{html:`Betul ${st.right}, salah ${st.wrong}. Tekan <b>🔀 Kocok</b> untuk set kad baharu.`}))));}}
  function place(i,k){const c=st.deck[i];if(!c||c.done)return;
    if(c.k===k){c.done=true;st.placed[k].push(c);st.right++;st.sel=null;paintIsih();pulse(bks[k],'ok');
      const asp=c.a?ASP[k][c.a].nm:'perkataan larangan';
      K.say(`<b>Betul!</b> ${c.f} → <b>${KOD[k].nm}</b> (${asp}).`,'yes');
      if(st.deck.every(x=>x.done)){K.celebrate();K.star(1);K.say(`<b>Syabas!</b> Semua kad diisih. Betul ${st.right}, salah ${st.wrong}. +1 bintang`,'yes');}}
    else{st.wrong++;st.sel=null;paintIsih();const e=deckEl.querySelector(`.gb-card[data-i="${i}"]`);if(e){e.classList.add('no');setTimeout(()=>e.classList.remove('no'),500);}
      K.say(c.k==='ulm'?'Belum tepat. Perhatikan kata kunci seperti <b>kapal, nakhoda, malim, penumpang</b>: ini urusan di laut.':'Belum tepat. Fasal ini berkaitan urusan di darat: <b>jenayah, pembesar, keluarga, perniagaan atau raja</b>.','no');}}
  function drag(e,i){let sx=0,sy=0,on=false,moved=false;
    const over=(x,y)=>{let hitK=null;['hkm','ulm'].forEach(k=>{const r=bks[k].getBoundingClientRect();const inn=x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;bks[k].classList.toggle('over',inn);if(inn)hitK=k;});return hitK;};
    e.addEventListener('pointerdown',ev=>{if(ev.button>0)return;on=true;moved=false;sx=ev.clientX;sy=ev.clientY;try{e.setPointerCapture(ev.pointerId);}catch(x){}});
    e.addEventListener('pointermove',ev=>{if(!on)return;
      if(!moved&&Math.hypot(ev.clientX-sx,ev.clientY-sy)>7){moved=true;e.classList.add('drag');
        const g=e.cloneNode(true);g.classList.remove('drag','sel');g.classList.add('gb-ghost');g.style.width=e.offsetWidth+'px';g.style.fontSize=getComputedStyle(e).fontSize;document.body.append(g);st.ghost=g;}
      if(moved&&st.ghost){st.ghost.style.left=ev.clientX+'px';st.ghost.style.top=ev.clientY+'px';over(ev.clientX,ev.clientY);}});
    const end=ev=>{if(!on)return;on=false;
      if(moved){const k=over(ev.clientX,ev.clientY);if(st.ghost){st.ghost.remove();st.ghost=null;}e.classList.remove('drag');['hkm','ulm'].forEach(x=>bks[x].classList.remove('over'));
        if(k&&ev.type==='pointerup')place(i,k);}
      else if(ev.type==='pointerup'){st.sel=st.sel===i?null:i;paintIsih();if(st.sel!=null)K.say('Kad dipilih. Sekarang ketik <b>kitab</b> yang betul.');}};
    e.addEventListener('pointerup',end);e.addEventListener('pointercancel',end);
    e.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();st.sel=st.sel===i?null:i;paintIsih();K.say('Kad dipilih. Tekan Tab ke kitab dan tekan Enter.');}});}

  /* ---------------- umum ---------------- */
  function render(){if(st.ghost){st.ghost.remove();st.ghost=null;}
    if(st.mode==='isih'){if(!st.deck.length)newDeck();isih();}else teroka();}
  function setOpt(o){o=o||{};
    st.mode=o.mode==='isih'?'isih':'teroka';
    if(o.kod==='hkm'||o.kod==='ulm')st.kod=o.kod;
    if(o.aspek){const inH=KOD.hkm.aspek.includes(o.aspek),inU=KOD.ulm.aspek.includes(o.aspek);
      if(!(o.kod==='hkm'||o.kod==='ulm')){if(inU&&!inH)st.kod='ulm';else if(inH&&!inU)st.kod='hkm';}
      st.aspek=KOD[st.kod].aspek.includes(o.aspek)?o.aspek:KOD[st.kod].aspek[0];}
    else st.aspek=KOD[st.kod].aspek[0];
    st.k=0;K.stepLabel();segM(st.mode);if(st.mode==='isih')newDeck();render();
    if(st.mode==='isih')K.say('Seret setiap kad fasal ke kitab yang betul: <b>Hukum Kanun Melaka</b> atau <b>Undang-Undang Laut Melaka</b>.');
    else{const x=ASP[st.kod][st.aspek];K.say(`<b>${KOD[st.kod].nm}</b> – aspek <b>${x.nm}</b>. Ketik kitab atau aspek lain untuk meneroka.`);}}
  function step(){
    if(st.mode==='isih'){const i=st.deck.findIndex(c=>!c.done);if(i<0){K.say('Semua kad sudah diisih. Tekan 🔀 Kocok untuk set baharu.');return;}
      const c=st.deck[i];st.sel=i;paintIsih();K.say(`Petunjuk: kad <b>${c.f}</b> milik <b>${KOD[c.k].nm}</b>. Ketik kitab itu.`);return;}
    if(st.k>=NS){st.k=0;K.stepLabel();teroka();K.say('Semua aspek dipaparkan. Tekan <b>👣 Langkah</b> untuk bermula semula.');return;}
    st.k++;const D=KOD[st.kod];
    if(st.k<NS){st.aspek=D.aspek[st.k-1];const x=ASP[st.kod][st.aspek];K.say(`Aspek ${st.k}: <b>${x.nm}</b> – ${x.fs}.`,'yes');}
    else K.say('Undang-undang yang sistematik menjamin <b>kemakmuran dan kesejahteraan</b> Melaka.','yes');
    K.stepLabel(st.k>=NS?'✅ Selesai':'👣 Langkah '+(st.k+1)+'/'+NS);teroka();}
  function challenge(){const c=K.pick(KAD.filter(x=>x.a));
    const card=`<span class="gb-fb c-coklat">${c.f}</span><br>${c.t}`;
    if(Math.random()<.5){quiz(K,{q:`${card}<br><small>Fasal ini terdapat dalam …</small>`,
      choices:['Hukum Kanun Melaka','Undang-Undang Laut Melaka'],ans:KOD[c.k].nm,hint:'Adakah fasal ini tentang urusan di laut (kapal, nakhoda, malim, penumpang)?',reveal:KOD[c.k].nm,next:challenge});}
    else{const opts=KOD[c.k].aspek.map(a=>ASP[c.k][a].nm);
      quiz(K,{q:`<small>${KOD[c.k].nm}</small><br>${card}<br><small>Fasal ini termasuk dalam aspek …</small>`,
        choices:K.shuffle(opts),ans:ASP[c.k][c.a].nm,hint:'Fikirkan tujuan fasal ini.',reveal:ASP[c.k][c.a].nm,next:challenge});}}
  const segM=K.seg([['teroka','📖 Teroka'],['isih','🧺 Isih fasal']],'teroka',v=>setOpt({mode:v,kod:st.kod}));
  return {setOpt,step,challenge,
    random(){if(st.mode==='isih'){newDeck();isih();K.say('Set kad baharu! Isih ke dalam kitab yang betul.');return;}
      st.kod=K.pick(['hkm','ulm']);st.aspek=K.pick(KOD[st.kod].aspek);st.k=0;K.stepLabel();teroka();const x=ASP[st.kod][st.aspek];K.say(`<b>${KOD[st.kod].nm}</b> – ${x.nm} (${x.fs}).`);},
    reset(){if(st.mode==='isih'){newDeck();isih();K.say('Permainan dimulakan semula.');return;}st.k=0;st.aspek=KOD[st.kod].aspek[0];K.stepLabel();teroka();K.say('Paparan dimulakan semula.');},
    dispose(){if(st.ghost)st.ghost.remove();}};
};

/* =====================================================================================
   3. b1waadat – WAADAT & PERANAN
   ===================================================================================== */
const PIHAK={
  sultan:{nm:'Sultan',em:'👑',col:'merah',roles:['Menaungi dan menjaga keselamatan rakyat negeri baginda','Mewujudkan perpaduan rakyat','Bertanggungjawab terhadap kemakmuran serta kestabilan kerajaan','Memperkenalkan undang-undang untuk mengawal rakyat']},
  pembesar:{nm:'Pembesar',em:'🎖️',col:'emas',roles:['Memelihara keamanan dan kebajikan rakyat di kawasan pegangan','Menjadi perantara antara sultan dengan rakyat','Mengutip hasil melalui {serah}','Membekalkan tenaga tentera melalui {kerah}']},
  rakyat:{nm:'Rakyat',em:'🌾',col:'hijau',roles:['Menunjukkan taat setia kepada pemerintah','Mematuhi arahan dan tidak menderhaka kerana takut ditimpa {tulah}','Menjadi tentera','Menghadiri majlis umum seperti gotong-royong','Menjadi pengayuh atau pendayung kapal perang','Menyumbang tenaga melalui {kerah} seperti membina istana atau jalan']}};
const ISTILAH={
  serah:['sistem serah','Sistem serah: rakyat menyerahkan sebahagian hasil kepada pembesar.'],
  kerah:['sistem kerah','Sistem kerah: rakyat dikerah menyumbang tenaga, contohnya menjadi tentera atau membina istana dan jalan.'],
  tulah:['tulah','Tulah: kecelakaan yang menimpa seseorang kerana melanggar larangan atau titah raja dan menderhaka kepada raja.']};
const GLOS={waadat:['Waadat','perjanjian. Waadat antara Demang Lebar Daun (mewakili golongan diperintah) dengan Sang Sapurba (mewakili golongan pemerintah).'],
  derhaka:['Derhaka','tidak taat setia, melawan atau mengingkari titah raja.'],
  tulah:['Tulah','kecelakaan yang menimpa seseorang kerana melanggar larangan atau titah raja dan menderhaka kepada raja.'],
  timbal:['Timbal balik','hubungan dua hala yang saling memerlukan: rakyat taat setia, raja memerintah dengan adil.']};
const roleTxt=r=>r.replace(/\{(\w+)\}/g,(m,k)=>ISTILAH[k][0]);

function figure(K,o){const g=K.sv('g'),d=o.dir||1,skin='#E3B086';
  g.append(K.sv('rect',{x:-18,y:-26,width:36,height:26,rx:4,fill:o.seluar}),
    K.sv('path',{d:'M-29 -106 Q-36 -62 -40 -24 H40 Q36 -62 29 -106 Q0 -116 -29 -106Z',fill:o.baju}),
    K.sv('path',{d:'M-37 -58 H37 L40 -24 H-40Z',fill:o.sampin}),
    K.sv('path',{d:'M-37 -58 H37',stroke:'rgba(0,0,0,.18)','stroke-width':2}),
    K.sv('path',{d:'M-9 -109 L0 -95 L9 -109',stroke:'rgba(0,0,0,.25)','stroke-width':2,fill:'none'}),
    K.sv('path',{d:`M${-d*26} -100 Q${-d*34} -76 ${-d*30} -56`,stroke:o.baju,'stroke-width':13,'stroke-linecap':'round',fill:'none'}),
    K.sv('path',{d:`M${d*26} -100 Q${d*44} -88 ${d*54} -74`,stroke:o.baju,'stroke-width':13,'stroke-linecap':'round',fill:'none'}),
    K.sv('circle',{cx:d*55,cy:-76,r:7,fill:skin}),
    K.sv('rect',{x:-7,y:-118,width:14,height:12,fill:skin}),
    K.sv('circle',{cx:0,cy:-132,r:22,fill:skin}),
    K.sv('circle',{cx:d*4-6,cy:-134,r:2.4,fill:'#3a2a1a'}),K.sv('circle',{cx:d*4+6,cy:-134,r:2.4,fill:'#3a2a1a'}),
    K.sv('path',{d:`M${d*4-6} -123 Q${d*4} -119 ${d*4+6} -123`,stroke:'#7a4a30','stroke-width':2,fill:'none','stroke-linecap':'round'}));
  if(o.beard)g.append(K.sv('path',{d:'M-13 -121 Q0 -100 13 -121 Q7 -112 0 -112 Q-7 -112 -13 -121Z',fill:'#E4E4E4'}));
  if(o.hat==='mahkota')g.append(K.sv('path',{d:'M-21 -147 L-21 -166 L-10.5 -156 L0 -172 L10.5 -156 L21 -166 L21 -147Z',fill:'#E8B73A',stroke:'#A8741A','stroke-width':2,'stroke-linejoin':'round'}),
    K.sv('circle',{cx:0,cy:-154,r:3.5,fill:'#C0392B'}));
  else g.append(K.sv('path',{d:`M-23 -144 Q-24 -160 0 -161 L${d*20} -174 L${d*14} -157 Q23 -154 23 -144Z`,fill:o.tanjak,stroke:'rgba(0,0,0,.2)','stroke-width':1.5}));
  return g;}

SC.b1waadat=function(opt,K){
  const st={mode:'waadat',pihak:null,k:0,tilt:0,roots:6,fall:false};
  const wrap=K.el('div',{class:'gb-wrap'});K.root.append(wrap);
  const api={};

  /* ================= WAADAT ================= */
  function waadat(){wrap.replaceChildren();st.k=0;st.tilt=0;
    const svg=K.sv('svg',{class:'gb-svg',viewBox:'0 0 720 322',role:'img','aria-label':'Waadat antara Demang Lebar Daun dengan Sang Sapurba',style:'max-width:34em;margin:0 auto'});
    svg.append(K.sv('rect',{x:0,y:296,width:720,height:26,rx:8,fill:'var(--sj-coklat-s)'}));
    const pay=IC.payung(K);pay.setAttribute('transform','translate(652 66) scale(1.5)');svg.append(pay);
    svg.append(K.sv('rect',{x:560,y:276,width:120,height:20,rx:4,fill:'var(--sj-emas)',stroke:'var(--sj-coklat)','stroke-width':2}));
    const dem=figure(K,{baju:'#2E7D4F',sampin:'#7A4E2D',seluar:'#2C3E50',tanjak:'#9B1B30',dir:1,beard:true});dem.setAttribute('transform','translate(110 296)');
    const sap=figure(K,{baju:'#E2AE2E',sampin:'#9B1B30',seluar:'#7A4E2D',hat:'mahkota',dir:-1});sap.setAttribute('transform','translate(620 276)');
    svg.append(dem,sap);
    svg.append(T(K,110,316,'Demang Lebar Daun',{size:14,w:700,fill:'var(--sj-hijau)'}),T(K,620,316,'Sang Sapurba',{size:14,w:700,fill:'var(--sj-merah)'}));
    const tagL=T(K,110,112,['mewakili golongan','diperintah (rakyat)'],{size:12,w:600,cls:'mut'}),tagR=T(K,560,40,['mewakili golongan','pemerintah'],{size:12,w:600,cls:'mut'});
    svg.append(tagL,tagR);
    /* neraca */
    const PX=360,PY=96,L=108;
    svg.append(K.sv('path',{d:`M${PX-46} 296 L${PX-20} 276 H${PX+20} L${PX+46} 296Z`,fill:'var(--sj-coklat)'}),
      K.sv('rect',{x:PX-5,y:PY,width:10,height:182,rx:4,fill:'var(--sj-coklat)'}));
    svg.append(T(K,PX,26,'TIMBAL BALIK',{size:17,w:700,fill:'var(--sj-coklat)'}));
    const beam=K.sv('g');beam.append(K.sv('rect',{x:PX-L-6,y:PY-5,width:2*L+12,height:10,rx:5,fill:'var(--sj-coklat)'}));
    svg.append(beam);
    const pans={};
    function mkPan(side,col,lines){const g=K.sv('g');
      g.append(K.sv('path',{d:'M0 -78 L-54 0 M0 -78 L54 0',stroke:'var(--paper-muted)','stroke-width':2}),
        K.sv('path',{d:'M-58 0 Q0 30 58 0Z',fill:`var(--sj-${col})`,stroke:'rgba(0,0,0,.2)','stroke-width':1.5}));
      const w=K.sv('g',{style:'transition:opacity .4s'});w.append(K.sv('rect',{x:-50,y:-42,width:100,height:40,rx:9,fill:`var(--sj-${col}-s)`,stroke:`var(--sj-${col})`,'stroke-width':2.5}),T(K,0,-26,lines,{size:12.5,w:700,lh:1.1}));
      g.append(w);g.w=w;svg.append(g);pans[side]=g;}
    mkPan('L','hijau',['Rakyat','taat setia']);mkPan('R','merah',['Raja adil,','tidak zalim']);
    svg.append(K.sv('circle',{cx:PX,cy:PY,r:9,fill:'var(--sj-emas)',stroke:'var(--sj-coklat)','stroke-width':2.5}));
    const hand=K.sv('text',{x:PX,y:70,'text-anchor':'middle','font-size':32,text:'🤝',style:'transition:opacity .4s'});svg.append(hand);
    function setTilt(a){st.tilt=a;const r=a*Math.PI/180,c=Math.cos(r),s=Math.sin(r);
      beam.setAttribute('transform',`rotate(${a} ${PX} ${PY})`);
      pans.L.setAttribute('transform',`translate(${PX-L*c} ${PY-L*s+80})`);pans.R.setAttribute('transform',`translate(${PX+L*c} ${PY+L*s+80})`);}
    function tiltTo(a){const a0=st.tilt;if(a0===a)return;K.run(()=>K.tween(800,x=>setTilt(a0+(a-a0)*x),x=>{const s=2.2;return 1+(s+1)*Math.pow(x-1,3)+s*Math.pow(x-1,2);}));}
    setTilt(0);
    /* butang akibat */
    const out=K.el('div',{class:'gb-out c-hijau'});
    const bs=K.el('div',{class:'gb-btns',role:'group','aria-label':'Apa akan berlaku?'});
    const B=[['patuh','⚖️ Waadat dipatuhi','hijau'],['derhaka','✊ Rakyat derhaka','emas'],['zalim','👑 Raja zalim','merah']];
    const bEls=B.map(([v,lab,c])=>{const b=K.el('button',{type:'button',class:'gb-b c-'+c,'aria-pressed':String(v==='patuh'),text:lab});b.onclick=()=>{akibat(v);sayAk(v);};bs.append(b);return b;});
    function akibat(v){bEls.forEach((b,i)=>b.setAttribute('aria-pressed',B[i][0]===v));
      pans.L.w.style.opacity=v==='derhaka'?.25:1;pans.R.w.style.opacity=v==='zalim'?.25:1;
      if(v==='patuh'){tiltTo(0);hand.style.opacity=1;out.className='gb-out c-hijau';out.innerHTML='⚖️ <b>Waadat dipatuhi:</b> rakyat taat setia dan raja memerintah dengan adil, maka negeri aman dan makmur.';}
      else if(v==='derhaka'){tiltTo(16);hand.style.opacity=0;out.className='gb-out c-emas';out.innerHTML='✊ <b>Rakyat derhaka:</b> melanggar waadat dan ditimpa <b>tulah</b>. Menurut waadat, rumah orang yang derhaka akan "dibalikkan bumbungannya ke bawah". Negeri menjadi huru-hara.';}
      else{tiltTo(-16);hand.style.opacity=0;out.className='gb-out c-merah';out.innerHTML='👑 <b>Raja zalim:</b> jika raja menzalimi dan memalukan rakyat, rakyat juga akan berubah. Menurut waadat, negeri dan takhta raja yang mungkir janji akan "dibinasakan".';}}
    function sayAk(v){K.say(v==='patuh'?'Hubungan <b>timbal balik</b> yang seimbang.':v==='derhaka'?'Rakyat yang <b>derhaka</b> akan ditimpa <b>tulah</b>.':'Raja yang mungkir janji akan kehilangan negeri dan takhtanya.',v==='patuh'?'yes':'no');}
    akibat('patuh');
    /* dialog */
    const chat=K.el('div',{class:'gb-chat','aria-live':'polite'});
    const who={D:['🧔','hijau','Demang Lebar Daun',''],S:['👑','merah','Sang Sapurba','r'],N:['📜','coklat','','nar']};
    const LINES=[
      ['N','<b>Waadat</b> ialah perjanjian antara <b>Demang Lebar Daun</b> (mewakili rakyat) dengan <b>Sang Sapurba</b> (mewakili pemerintah).'],
      ['S','"Walau apa pun kesalahan raja, janganlah rakyat <b>derhaka</b> kepada raja."'],
      ['D','"Baiklah, tuanku. Tetapi raja janganlah <b>menzalimi</b> dan <b>memalukan</b> rakyat. Jika raja mengubah janji, rakyat pun berubah."'],
      ['S','"Beta bersetuju. Kabullah waad itu!" 🤝'],
      ['N','Sumpah waadat: rakyat yang derhaka akan ditimpa bencana; raja yang mungkir janji, negeri dan takhtanya akan binasa.'],
      ['N','<b>Hubungan timbal balik:</b> rakyat taat setia ↔ raja adil. Hubungan ini mengukuhkan pemerintahan dan membawa kegemilangan Melaka.']];
    const msgs=LINES.map(([w,t])=>{const W=who[w];const m=K.el('div',{class:'gb-msg c-'+W[1]+(W[3]?' '+W[3]:'')},w==='N'?null:K.el('span',{class:'who',text:W[0]}),K.el('div',{class:'bb'},W[2]?K.el('b',{class:'nm',text:W[2]}):null,K.el('span',{html:t})));chat.append(m);return m;});
    /* glosari */
    const def=K.el('div',{class:'gb-def',html:'Ketik satu istilah untuk melihat maksudnya.'});
    const gb=K.el('div',{class:'gb-btns',role:'group','aria-label':'Istilah'});
    const gEls=Object.keys(GLOS).map(k=>{const b=K.el('button',{type:'button',class:'gb-b c-coklat','aria-pressed':'false',text:'📖 '+GLOS[k][0]});
      b.onclick=()=>{gEls.forEach(x=>x.setAttribute('aria-pressed',x===b));def.innerHTML=`<b>${GLOS[k][0]}</b>: ${GLOS[k][1]}`;pulse(def,'gb-pop');K.say(`<b>${GLOS[k][0]}</b>: ${GLOS[k][1]}`);};gb.append(b);return b;});
    wrap.append(svg,bs,out,chat,gb,def);
    function paintStep(){const k=st.k;msgs.forEach((m,i)=>{m.classList.toggle('off',k>0&&i>=k);m.classList.toggle('now',k>0&&i===k-1);});
      if(k===0){tagL.style.opacity=tagR.style.opacity=1;return;}
      pans.L.w.style.opacity=k>=2?1:0;pans.R.w.style.opacity=k>=3?1:0;
      hand.style.opacity=k>=4?1:0;tiltTo(k===2?-14:0);}
    api.step=()=>{if(st.k>=LINES.length){st.k=0;K.stepLabel();akibat('patuh');paintStep();K.say('Seluruh waadat dipaparkan. Tekan <b>👣 Langkah</b> untuk bermula semula.');return;}
      if(st.k===0)akibat('patuh');
      st.k++;paintStep();
      const SAY=['Dua tokoh bertemu untuk membuat <b>waadat</b> (perjanjian).','Sang Sapurba meminta rakyat <b>tidak derhaka</b>. Neraca condong!','Demang Lebar Daun meletakkan syarat: raja <b>tidak zalim</b>. Neraca seimbang.','Perjanjian dimeterai. 🤝','Sesiapa yang mungkir janji akan menerima balasan.','Inilah asas hubungan <b>timbal balik</b> pemerintah dan rakyat.'];
      K.say(SAY[st.k-1],'yes');if(st.k===LINES.length)K.celebrate();
      K.stepLabel(st.k>=LINES.length?'✅ Selesai':'👣 Langkah '+(st.k+1)+'/'+LINES.length);};
    api.random=()=>{const v=K.pick(['patuh','derhaka','zalim']);akibat(v);sayAk(v);};
    paintStep();}

  /* ================= PERANAN (peta dakap) ================= */
  function peranan(){wrap.replaceChildren();st.k=0;
    const bm=K.el('div',{class:'gb-bm'});
    bm.append(K.el('div',{class:'gb-bm-whole',html:'Peranan Pemerintah dan Rakyat<small>Kesultanan Melayu Melaka</small>'}),brace(K,'c-coklat'));
    const parts=K.el('div',{class:'gb-bm-parts'});const P={};
    Object.keys(PIHAK).forEach(k=>{const X=PIHAK[k];
      const part=K.el('div',{class:'gb-bm-part c-'+X.col});
      const head=K.el('button',{type:'button',class:'gb-bm-head','aria-pressed':'false'},K.el('span',{class:'e',text:X.em}),X.nm);
      head.onclick=()=>{st.pihak=st.pihak===k?null:k;focus();K.say(st.pihak?`Peranan <b>${X.nm}</b>: ${X.roles.length} peranan.`:'Semua pihak dipaparkan.');};
      const ul=K.el('ul',{class:'gb-bm-roles'});
      X.roles.forEach(r=>{const li=K.el('li');r.split(/(\{\w+\})/).forEach(p=>{const m=/^\{(\w+)\}$/.exec(p);
          if(m){const I=ISTILAH[m[1]];li.append(K.el('button',{type:'button',class:'gb-term',text:I[0],on:{click:()=>K.say(I[1])}}));}else if(p)li.append(p);});
        ul.append(li);});
      part.append(head,brace(K),ul);parts.append(part);P[k]={part,head,ul};});
    bm.append(parts);
    const gol=K.el('div',{class:'gb-gol'},
      K.el('div',{class:'c-merah'},K.el('h5',{text:'Golongan pemerintah'}),K.el('span',{text:'Sultan, pembesar, kerabat raja dan ulama.'})),
      K.el('div',{class:'c-hijau'},K.el('h5',{text:'Golongan diperintah'}),K.el('span',{text:'Rakyat (peniaga, petani, tukang, nelayan) dan hamba (hamba raja, hamba berhutang, hamba biasa).'})));
    wrap.append(K.el('p',{class:'gb-ttl',html:'Peta Dakap: Peranan Pemerintah dan Rakyat<small>Ketik Sultan / Pembesar / Rakyat untuk fokus. Ketik istilah bergaris untuk maksudnya.</small>'}),bm,gol);
    function focus(){Object.keys(P).forEach(k=>{P[k].part.classList.toggle('dim',!!st.pihak&&st.pihak!==k);P[k].head.setAttribute('aria-pressed',String(st.pihak===k));});}
    const order=['sultan','pembesar','rakyat'];
    function paintStep(){const k=st.k;order.forEach((p,i)=>{[...P[p].ul.children].forEach((li,j)=>{const off=k>0&&i>=k;li.classList.toggle('off',off);
        li.classList.toggle('new',k>0&&i===k-1);li.style.animationDelay=k>0&&i===k-1?(j*.12)+'s':'';});});
      gol.classList.toggle('off',k>0&&k<4);}
    api.step=()=>{if(st.k>=4){st.k=0;K.stepLabel();paintStep();K.say('Semua peranan dipaparkan. Tekan <b>👣 Langkah</b> untuk bermula semula.');return;}
      st.k++;if(st.k<=3){st.pihak=order[st.k-1];focus();K.say(`Peranan <b>${PIHAK[st.pihak].nm}</b>.`,'yes');}else{st.pihak=null;focus();K.say('Masyarakat Melaka terbahagi kepada golongan <b>pemerintah</b> dan <b>diperintah</b>.','yes');}
      paintStep();K.stepLabel(st.k>=4?'✅ Selesai':'👣 Langkah '+(st.k+1)+'/4');};
    api.random=()=>{st.pihak=K.pick(order);focus();const X=PIHAK[st.pihak];K.say(`<b>${X.nm}</b>: ${roleTxt(K.pick(X.roles))}.`);};
    api.focus=focus;focus();paintStep();}

  /* ================= POHON ================= */
  function pohon(){wrap.replaceChildren();st.k=0;st.fall=false;st.roots=6;
    const svg=K.sv('svg',{class:'gb-svg',viewBox:'0 0 640 432',role:'img','aria-label':'Raja umpama pohon, rakyat umpama akar',style:'max-width:32em;margin:0 auto'});
    svg.append(K.sv('rect',{x:0,y:250,width:640,height:182,rx:14,fill:'var(--sj-coklat-s)'}),K.sv('path',{d:'M0 250 H640',stroke:'var(--sj-hijau)','stroke-width':6,'stroke-linecap':'round'}));
    const ROOTS=[['Taat setia',95,316],['Patuh, tidak derhaka',540,316],['Menjadi tentera',160,370],['Pendayung kapal perang',478,370],['Gotong-royong',252,412],['Sistem kerah',392,412]];
    const rootEls=ROOTS.map(([t,x,y],i)=>{const g=K.sv('g',{class:'gb-root'});
      const mx=(320+x)/2,my=250+(y-250)*.35;
      g.append(K.sv('path',{d:`M${320+(x<320?-8:8)} 252 Q${mx} ${my} ${x} ${y-8}`,fill:'none',stroke:'#8B5A2B','stroke-width':9-i*.6,'stroke-linecap':'round'}));
      const w=t.length*7.4+22;g.append(K.sv('rect',{x:x-w/2,y:y-13,width:w,height:26,rx:13,fill:'var(--sj-hijau-s)',stroke:'var(--sj-hijau)','stroke-width':2}),T(K,x,y+5,t,{size:13.5,w:700}));
      nodeBtn(g,'Akar: '+t,()=>{pulse(g);K.say(`Akar <b>${t}</b>: peranan rakyat yang menguatkan raja dan kerajaan.`);});svg.append(g);return g;});
    const tree=K.sv('g',{class:'gb-tree',style:'transform-origin:320px 250px'});
    const grow=K.sv('g',{style:'transform-origin:320px 250px;transition:transform .6s cubic-bezier(.3,1.5,.6,1)'});
    grow.append(K.sv('path',{d:'M304 252 L310 150 Q320 130 330 150 L336 252Z',fill:'#8B5A2B'}),
      K.sv('path',{d:'M318 170 Q290 150 270 128 M322 160 Q350 140 372 120',stroke:'#8B5A2B','stroke-width':8,'stroke-linecap':'round',fill:'none'}));
    [[320,90,72],[255,118,52],[385,118,52],[280,66,46],[362,64,46],[320,135,46]].forEach(([cx,cy,r],i)=>grow.append(K.sv('circle',{cx,cy,r,fill:i%2?'#2E7D4F':'#3C9A62'})));
    grow.append(K.sv('path',{d:'M296 26 L296 4 L308 15 L320 -4 L332 15 L344 4 L344 26Z',fill:'#E8B73A',stroke:'#A8741A','stroke-width':2.5,'stroke-linejoin':'round'}),K.sv('circle',{cx:320,cy:14,r:4,fill:'#C0392B'}));
    tree.append(grow);svg.append(tree);
    const lbR=K.sv('g');lbR.append(K.sv('path',{d:'M450 88 L405 92',stroke:'var(--sj-merah)','stroke-width':2.5,'stroke-dasharray':'4 4'}),
      K.sv('rect',{x:450,y:60,width:150,height:56,rx:14,fill:'var(--sj-merah-s)',stroke:'var(--sj-merah)','stroke-width':2.5}),T(K,525,83,['RAJA','= pohon'],{size:15,w:700,fill:'var(--sj-merah)'}));
    const lbA=K.sv('g');lbA.append(K.sv('rect',{x:24,y:262,width:164,height:30,rx:12,fill:'var(--card)',stroke:'var(--sj-hijau)','stroke-width':2.5}),T(K,106,282,'RAKYAT = akar',{size:15,w:700,fill:'var(--sj-hijau)'}));
    svg.append(lbR,lbA);
    const boom=T(K,520,200,'Pohon tumbang!',{size:22,w:700,fill:'var(--sj-merah)'});boom.style.opacity=0;boom.style.transition='opacity .4s';svg.append(boom);
    const quote=K.el('div',{class:'gb-quote'},K.el('q',{text:'… rakyat itu umpama akar, yang raja itu umpama pohon; jikalau tiada akar nescaya pohon tiada akan dapat berdiri, demikian lagi raja itu dengan segala rakyatnya.'}),
      K.el('cite',{text:'– Sejarah Melayu (W.G. Shellabear)'}));
    const mak=K.el('div',{class:'gb-out c-hijau',html:'💡 <b>Maksudnya:</b> raja memerlukan sokongan rakyat yang taat setia. Tanpa rakyat, kerajaan tidak dapat bertahan; rakyat pula memerlukan raja yang menaungi mereka.'});
    const bs=K.el('div',{class:'gb-btns'});
    const tb=K.el('button',{type:'button',class:'gb-b c-merah','aria-pressed':'false',text:'🪓 Cabut akar (tanpa rakyat)'});
    tb.textContent='✂️ Cabut akar (tanpa rakyat)';
    tb.onclick=()=>setFall(!st.fall);bs.append(tb);
    wrap.append(svg,bs,quote,mak);
    function paintRoots(){rootEls.forEach((g,i)=>g.classList.toggle('off',st.fall||i>=st.roots));grow.style.transform=`scale(${.55+.45*st.roots/6})`;}
    function setFall(v){st.fall=v;tb.setAttribute('aria-pressed',v);tb.textContent=v?'🌳 Tanam semula akar':'✂️ Cabut akar (tanpa rakyat)';paintRoots();
      if(v){setTimeout(()=>{if(st.fall&&tree.isConnected){tree.classList.add('fall');boom.style.opacity=1;quote.classList.add('hl');}},K.reduce?0:450);
        K.say('Tanpa akar, <b>pohon tidak dapat berdiri</b>. Begitulah raja tanpa rakyat.','no');}
      else{tree.classList.remove('fall');boom.style.opacity=0;quote.classList.remove('hl');K.say('Akar yang kukuh membolehkan pohon berdiri teguh.','yes');}}
    api.step=()=>{if(st.fall){st.fall=false;tree.classList.remove('fall');boom.style.opacity=0;tb.setAttribute('aria-pressed','false');tb.textContent='✂️ Cabut akar (tanpa rakyat)';}
      if(st.k>=7){st.k=0;st.roots=6;paintRoots();quote.classList.remove('hl');K.stepLabel();K.say('Pohon lengkap. Tekan <b>👣 Langkah</b> untuk menanam semula akar satu demi satu.');return;}
      st.k++;quote.classList.remove('hl');
      if(st.k<=6){st.roots=st.k;paintRoots();pulse(rootEls[st.k-1]);K.say(`Akar ${st.k}: <b>${ROOTS[st.k-1][0]}</b>. Pohon semakin teguh!`,'yes');}
      else{quote.classList.add('hl');K.say('Petikan Sejarah Melayu: rakyat ialah <b>akar</b>, raja ialah <b>pohon</b>.','yes');K.celebrate();}
      K.stepLabel(st.k>=7?'✅ Selesai':'👣 Langkah '+(st.k+1)+'/7');};
    api.random=()=>{if(st.fall)setFall(false);const i=K.rand(0,5);pulse(rootEls[i]);K.say(`Akar <b>${ROOTS[i][0]}</b>: peranan rakyat yang menyokong raja.`);};
    paintRoots();}

  /* ================= umum ================= */
  function render(){K.cancel();K.stepLabel();api.focus=null;
    if(st.mode==='peranan')peranan();else if(st.mode==='pohon')pohon();else waadat();}
  function intro(){if(st.mode==='waadat')K.say('Waadat: perjanjian <b>Demang Lebar Daun</b> dengan <b>Sang Sapurba</b>. Tekan <b>👣 Langkah</b> untuk mengikuti dialog.');
    else if(st.mode==='peranan')K.say(st.pihak?`Fokus: peranan <b>${PIHAK[st.pihak].nm}</b>.`:'Peta dakap peranan <b>Sultan</b>, <b>Pembesar</b> dan <b>Rakyat</b>.');
    else K.say('Rakyat umpama <b>akar</b>, raja umpama <b>pohon</b>. Cuba cabut akarnya!');}
  function setOpt(o){o=o||{};st.mode=['waadat','peranan','pohon'].includes(o.mode)?o.mode:'waadat';
    st.pihak=['sultan','pembesar','rakyat'].includes(o.pihak)?o.pihak:null;
    if(st.pihak&&!o.mode)st.mode='peranan';
    segM(st.mode);render();intro();}
  const ROLEQ=[];Object.keys(PIHAK).forEach(k=>PIHAK[k].roles.forEach(r=>ROLEQ.push([roleTxt(r),k])));
  const TERMQ=[
    {q:'Kecelakaan yang menimpa seseorang kerana melanggar larangan atau titah raja dan menderhaka dikenali sebagai …',c:['Tulah','Waadat','Ufti','Daulat'],a:'Tulah'},
    {q:'<b>Waadat</b> bermaksud …',c:['perjanjian','undang-undang laut','cukai pelabuhan','alat kebesaran'],a:'perjanjian'},
    {q:'Dalam waadat, siapakah yang mewakili <b>golongan diperintah</b> (rakyat)?',c:['Demang Lebar Daun','Sang Sapurba','Tun Perak','Nakhoda Jenal'],a:'Demang Lebar Daun'},
    {q:'Dalam waadat, siapakah yang mewakili <b>golongan pemerintah</b>?',c:['Sang Sapurba','Demang Lebar Daun','Laksamana','Syahbandar'],a:'Sang Sapurba'},
    {q:'Menurut waadat, rakyat berjanji untuk …',c:['tidak menderhaka kepada raja','mengutip cukai di pelabuhan','menjadi nakhoda','melantik pembesar'],a:'tidak menderhaka kepada raja'},
    {q:'Menurut waadat, raja berjanji untuk …',c:['tidak menzalimi dan memalukan rakyat','tidak mengutip cukai','tinggal di kapal','menyerahkan takhta kepada rakyat'],a:'tidak menzalimi dan memalukan rakyat'},
    {q:'Dalam petikan Sejarah Melayu, <b>rakyat</b> diumpamakan sebagai …',c:['akar','pohon','buah','daun'],a:'akar'},
    {q:'Dalam petikan Sejarah Melayu, <b>raja</b> diumpamakan sebagai …',c:['pohon','akar','tanah','air'],a:'pohon'},
    {q:'Golongan <b>pemerintah</b> terdiri daripada …',c:['sultan, pembesar, kerabat raja dan ulama','peniaga, petani, tukang dan nelayan','hamba raja dan hamba berhutang','nakhoda, malim dan jurubatu'],a:'sultan, pembesar, kerabat raja dan ulama'}];
  function challenge(){const useRole=st.mode==='peranan'?Math.random()<.8:st.mode==='pohon'?Math.random()<.5:Math.random()<.3;
    if(useRole){const [r,k]=K.pick(ROLEQ);const ch=['sultan','pembesar','rakyat'].map(p=>PIHAK[p].em+' '+PIHAK[p].nm);
      quiz(K,{q:`<small>Peranan ini milik siapa?</small><br>"${r}"`,choices:ch,ans:PIHAK[k].em+' '+PIHAK[k].nm,hint:k==='pembesar'?'Pihak ini menjadi perantara dan menjaga kawasan pegangan.':k==='sultan'?'Pihak ini ketua pemerintahan.':'Pihak ini golongan yang diperintah.',
        reveal:PIHAK[k].nm,next:challenge,onRight(){if(st.mode==='peranan'&&api.focus){st.pihak=k;api.focus();}}});}
    else{const q=K.pick(TERMQ);quiz(K,{q:q.q,choices:K.shuffle(q.c),ans:q.a,reveal:q.a,hint:'Ingat semula waadat dan petikan Sejarah Melayu.',next:challenge});}}
  const segM=K.seg([['waadat','🤝 Waadat'],['peranan','🗂️ Peranan'],['pohon','🌳 Pohon']],'waadat',v=>setOpt({mode:v}));
  return {setOpt,challenge,
    step(){api.step&&api.step();},
    random(){api.random&&api.random();},
    reset(){st.pihak=null;render();intro();}};
};
export default SC
