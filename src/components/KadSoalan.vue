<script setup lang="ts">
/* Satu soalan seret-dan-letak. Dilukis semula (key) setiap kali soalan dibuka, jadi keadaan sementara sentiasa bersih.
   Cara jawab: seret kad, atau ketik kad kemudian ketik petak, atau papan kekunci (Tab, Enter, Esc). */
import { computed, nextTick, onBeforeUnmount, reactive, ref } from 'vue'
import { kurangGerak } from '../lib/util.ts'
import { useKuiz, type Penilaian } from '../composables/useKuiz.ts'
import Ikon from './Ikon.vue'

const emit = defineEmits<{ keputusan: [] }>()
const kuiz = useKuiz()
const { S, maklum, bab } = kuiz
const i = S.cur, q = bab.soalan[i]
const kad = ref<HTMLElement>(), bank = ref<HTMLElement>()

const kunci = computed(() => S.locked[i])
const siap = computed(() => !!S.done[i])
const adaKunci = computed(() => Object.keys(kunci.value).length > 0)

/* ---------- kedudukan kad ---------- */
const turutan = reactive<Record<string, number>>({}) // susunan dalam petak: kad yang baru diletak di hujung
const tahan = reactive<Record<string, number>>({}) // kad salah kekal di petak sementara animasi goyang
let kira = 0
const di = (id: string) => tahan[id] ?? S.place[i][id]
const dalam = (z: number) => {
  const l = kuiz.susunanKad[i].filter(id => di(id) === z)
  return z < 0 ? l : l.sort((a, b) => (turutan[a] ?? 0) - (turutan[b] ?? 0))
}
const dalamBank = computed(() => dalam(-1))
const petak = computed(() => q.zon.map((z, n) => ({ n, label: z.label, muatan: z.muatan, kad: dalam(n) })))
const bahagian = q.t === 'fill' ? q.text!.split(/(\{\d\})/).filter(Boolean).map(s => /^\{\d\}$/.test(s) ? Number(s[1]) : s) : []
const tempat = q.t === 'fill' ? '   ' : 'Letak di sini'

/* ---------- animasi FLIP: kad meluncur ke tempat baharu ---------- */
const elKad = (id: string) => kad.value?.querySelector<HTMLElement>(`.chip[data-id="${id}"]`)
const rakam = () => new Map([...kad.value!.querySelectorAll<HTMLElement>('.chip')].map(c => [c.dataset.id!, c.getBoundingClientRect()]))
async function luncur(sebelum: Map<string, DOMRect>, kecuali?: string) {
  await nextTick()
  if (kurangGerak) return
  sebelum.forEach((a, id) => {
    const c = id === kecuali ? null : elKad(id)
    if (!c) return
    const b = c.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return
    c.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' })
  })
}

/** Pindahkan kad ke petak z (−1 = bank). Petak penuh: kad terakhir yang belum dikunci bertukar tempat. */
function pindah(id: string, z: number, tanpaLuncur = false) {
  const pl = S.place[i], asal = pl[id]
  if (z === asal) return
  let ganti: string | undefined
  if (z >= 0) {
    const isi = dalam(z).filter(x => x !== id && pl[x] === z)
    if (isi.length >= q.zon[z].muatan) {
      ganti = isi.filter(x => !kunci.value[x]).at(-1)
      if (!ganti) return
    }
  }
  const sebelum = rakam()
  delete tahan[id]
  pl[id] = z; turutan[id] = ++kira
  if (ganti) { pl[ganti] = asal; turutan[ganti] = ++kira }
  if (!siap.value && maklum.value?.kelas === 'part') maklum.value = null
  void luncur(sebelum, tanpaLuncur ? id : undefined).then(() => {
    const e = z >= 0 && kad.value?.querySelector<HTMLElement>(`.slot[data-z="${z}"]`)
    if (e) { e.classList.remove('dock'); void e.offsetWidth; e.classList.add('dock') }
  })
}

/* ---------- ketik / papan kekunci ---------- */
const pilih = ref<string | null>(null)
function tetapPilih(id: string | null) { pilih.value = id; document.body.classList.toggle('has-sel', !!id) }
const petakDari = (e: Element | null) => {
  const t = e?.closest<HTMLElement>('.slot,.bank')
  return t && kad.value?.contains(t) ? t : null
}
const nomborPetak = (e: HTMLElement) => e.classList.contains('slot') ? Number(e.dataset.z) : -1
let abaikanKlik = false
function klik(e: MouseEvent) {
  if (abaikanKlik) { abaikanKlik = false; return }
  const sasaran = e.target as Element, id = sasaran.closest<HTMLElement>('.chip')?.dataset.id, dipilih = pilih.value
  if (id) {
    if (kunci.value[id]) return
    if (dipilih === id) { tetapPilih(null); return }
    if (dipilih && di(id) >= 0 && di(dipilih) !== di(id)) { tetapPilih(null); pindah(dipilih, di(id)); return }
    tetapPilih(id); return
  }
  const t = petakDari(sasaran)
  if (t && dipilih) { tetapPilih(null); pindah(dipilih, nomborPetak(t)) }
}
function kekunci(e: KeyboardEvent) {
  const t = e.target as HTMLElement
  if (e.key === 'Escape') tetapPilih(null)
  else if ((e.key === 'Enter' || e.key === ' ') && t.classList.contains('slot')) {
    e.preventDefault()
    const id = pilih.value
    if (id) { tetapPilih(null); pindah(id, nomborPetak(t)) }
  }
}

/* ---------- seretan penunjuk ---------- */
interface Seret {
  id: string; penunjuk: number; x0: number; y0: number; x: number; y: number; xLama: number; laju: number; condong: number
  bayang?: HTMLElement; r?: DOMRect; atas: HTMLElement | null
}
let D: Seret | null = null
const diseret = ref<string | null>(null)

function tekan(e: PointerEvent) {
  const id = (e.target as Element).closest<HTMLElement>('.chip')?.dataset.id
  if (!id || D || kunci.value[id] || (e.pointerType === 'mouse' && e.button !== 0)) return
  D = { id, penunjuk: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, xLama: e.clientX, laju: 0, condong: 0, atas: null }
  addEventListener('pointermove', gerak, { passive: false })
  addEventListener('pointerup', lepas); addEventListener('pointercancel', lepas)
}
function gerak(e: PointerEvent) {
  if (!D || e.pointerId !== D.penunjuk) return
  if (!D.bayang) {
    if (Math.hypot(e.clientX - D.x0, e.clientY - D.y0) < 6) return
    mulaSeret(D)
  }
  e.preventDefault(); D.x = e.clientX; D.y = e.clientY
}
function mulaSeret(d: Seret) {
  tetapPilih(null)
  const c = elKad(d.id)!, r = c.getBoundingClientRect(), g = c.cloneNode(true) as HTMLElement
  g.classList.add('ghost'); g.classList.remove('sel')
  Object.assign(g.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' })
  document.body.append(g); document.body.classList.add('dragging')
  d.bayang = g; d.r = r; diseret.value = d.id
  requestAnimationFrame(bingkai)
}
function bingkai() {
  if (!D?.bayang) return
  D.laju = D.laju * .8 + (D.x - D.xLama) * .2; D.xLama = D.x
  D.condong += (Math.max(-8, Math.min(8, D.laju * .9)) - D.condong) * .25
  D.bayang.style.transform = `translate3d(${D.x - D.x0}px,${D.y - D.y0}px,0) rotate(${D.condong.toFixed(2)}deg) scale(1.04)`
  const t = petakDari(document.elementFromPoint(D.x, D.y))
  if (t !== D.atas) { D.atas?.classList.remove('hov'); t?.classList.add('hov'); D.atas = t }
  /* skrol automatik berhampiran tepi panel kuiz */
  const panel = kad.value?.closest<HTMLElement>('.quiz'), dok = bank.value?.parentElement
  if (panel && dok) {
    const p = panel.getBoundingClientRect(), b = dok.getBoundingClientRect()
    if (D.y < p.top + 56 && D.y > p.top - 40) panel.scrollTop -= 10
    else if (D.y > b.top - 56 && D.y < b.top + 4) panel.scrollTop += 10
  }
  requestAnimationFrame(bingkai)
}
function hentiSeret() {
  removeEventListener('pointermove', gerak); removeEventListener('pointerup', lepas); removeEventListener('pointercancel', lepas)
  document.body.classList.remove('dragging'); D?.atas?.classList.remove('hov')
  D = null
}
async function lepas(e: PointerEvent) {
  if (!D || e.pointerId !== D.penunjuk) return
  const d = D
  /* guna kedudukan sebenar semasa dilepaskan, walaupun bingkai terakhir belum sempat dilukis */
  const t = e.type === 'pointerup' && d.bayang ? petakDari(document.elementFromPoint(e.clientX, e.clientY)) : null
  hentiSeret()
  if (!d.bayang) return // ketikan biasa: dikendalikan oleh klik()
  abaikanKlik = true; setTimeout(() => { abaikanKlik = false })
  if (t) pindah(d.id, nomborPetak(t), true)
  await nextTick()
  mendarat(d.bayang, d.id, d.r!)
}
function mendarat(g: HTMLElement, id: string, r0: DOMRect) {
  const r = elKad(id)?.getBoundingClientRect()
  const tamat = () => { g.remove(); if (diseret.value === id) diseret.value = null }
  if (kurangGerak || !r) { tamat(); return }
  g.style.width = r.width + 'px'; g.style.height = r.height + 'px'
  g.animate(
    [{ transform: g.style.transform }, { transform: `translate3d(${r.left - r0.left}px,${r.top - r0.top}px,0)`, boxShadow: '0 0 0 0 transparent' }],
    { duration: 300, easing: 'cubic-bezier(.2,.9,.25,1.05)', fill: 'forwards' },
  ).finished.then(tamat, tamat)
}

/* ---------- semak / hantar ---------- */
const salah = ref<string[]>([]), baharu = ref<string[]>([])
const jam: number[] = []
const nanti = (fn: () => void, ms: number) => jam.push(window.setTimeout(fn, ms))

/** Jalankan penilaian, kemudian goyang kad salah di petaknya sebelum dikembalikan ke bank. */
function nilaiDenganAnimasi(fn: () => Penilaian | null) {
  tetapPilih(null)
  const asal = { ...S.place[i] }, r = fn()
  if (!r) return null
  r.salah.forEach(id => { tahan[id] = asal[id] })
  salah.value = r.salah; baharu.value = r.baharu
  nanti(() => { baharu.value = [] }, 520)
  nanti(() => {
    const sebelum = rakam()
    r.salah.forEach(id => { delete tahan[id] })
    void luncur(sebelum)
    nanti(() => { salah.value = [] }, 330)
  }, kurangGerak ? 0 : 460)
  return r
}
function semak() {
  kuiz.maklumkan(nilaiDenganAnimasi(() => kuiz.nilai(i))!)
  if (siap.value && kuiz.bilBetul.value === bab.soalan.length) nanti(() => emit('keputusan'), 700)
}
function hantar() {
  const r = nilaiDenganAnimasi(kuiz.hantarSemua)
  if (r?.diletak) kuiz.maklumkan(r)
  nanti(() => emit('keputusan'), r?.salah.length ? 520 : 0)
}
function kosongkan() {
  tetapPilih(null)
  const sebelum = rakam()
  for (const id in S.place[i]) if (!kunci.value[id]) S.place[i][id] = -1
  maklum.value = null
  void luncur(sebelum)
}
function semula() {
  const sebelum = rakam()
  kuiz.buatSemula(i)
  maklum.value = { kelas: 'info', html: 'Soalan ini telah dikosongkan. Cuba jawab semula.' }
  void luncur(sebelum)
}

onBeforeUnmount(() => {
  jam.forEach(clearTimeout)
  D?.bayang?.remove(); hentiSeret(); tetapPilih(null)
})

const kelasKad = (id: string) => ({
  locked: kunci.value[id], sel: pilih.value === id, placeholder: diseret.value === id,
  wrong: salah.value.includes(id), lockin: baharu.value.includes(id),
})
</script>

<template>
  <article id="qcard" ref="kad" class="qcard" @click="klik" @keydown="kekunci" @pointerdown="tekan">
    <div class="qbody">
      <div class="qmeta">
        <span class="qnum">Soalan {{ i + 1 }}</span>
        <span class="tag">{{ q.k }}</span>
        <span class="tag" :class="{ kbat: q.lv === 'K' }">{{ q.lv === 'K' ? 'KBAT' : 'Sederhana' }}</span>
        <span class="tag tp" title="Tahap Penguasaan (anggaran)">{{ q.tp }}</span>
        <span v-if="q.p" class="tag spm">Gaya SPM {{ q.p === 'K1' ? 'Kertas 1' : 'Kertas 2' }}</span>
        <button class="tosim" type="button" @click="kuiz.paparAktiviti(q.sc, q.so); kuiz.bukaGaleri()"><Ikon nama="galeri" />{{ bab.SCENE_NAMES[q.sc] }}</button>
      </div>
      <h2 class="qtext">{{ q.q }}</h2>
      <div class="zones-wrap" :class="'t-' + q.t">
        <div class="zones">
          <p v-if="q.t === 'fill'" class="fill">
            <template v-for="(b, n) in bahagian" :key="n">
              <template v-if="typeof b === 'string'">{{ b }}</template>
              <span
                v-else class="slot" :class="{ full: petak[b].kad.length >= petak[b].muatan }" :data-z="b" :data-ph="tempat"
                tabindex="0" role="button" :aria-label="`Petak jawapan ${b + 1}`"
              ><button v-for="id in petak[b].kad" :key="id" type="button" class="chip" :class="kelasKad(id)" :data-id="id" :aria-disabled="kunci[id]" :aria-pressed="pilih === id">{{ q.c[id] }}</button></span>
            </template>
          </p>
          <template v-else>
            <div v-for="p in petak" :key="p.n" :class="q.t === 'bucket' ? 'bucket' : 'row'">
              <h3 v-if="q.t === 'bucket'">{{ p.label }}&nbsp; ({{ p.muatan }})</h3>
              <div v-else class="zl"><span v-if="q.t === 'seq'" class="n">{{ p.n + 1 }}</span><span>{{ p.label }}</span></div>
              <div
                class="slot" :class="{ full: p.kad.length >= p.muatan }" :data-z="p.n" :data-ph="q.t === 'bucket' ? `Letak ${p.muatan} jawapan di sini` : tempat"
                tabindex="0" role="button" :aria-label="`Petak jawapan: ${p.label}`"
              ><button v-for="id in p.kad" :key="id" type="button" class="chip" :class="kelasKad(id)" :data-id="id" :aria-disabled="kunci[id]" :aria-pressed="pilih === id">{{ q.c[id] }}</button></div>
            </div>
          </template>
        </div>
      </div>
    </div>
    <div class="dock-bar">
      <div class="banklabel">
        <span>Seret jawapan ke petak, atau ketik jawapan kemudian ketik petak.</span>
        <span>{{ dalamBank.length ? `${dalamBank.length} dalam bank` : '' }}</span>
      </div>
      <div ref="bank" class="bank" aria-label="Bank jawapan"><button v-for="id in dalamBank" :key="id" type="button" class="chip" :class="kelasKad(id)" :data-id="id" :aria-pressed="pilih === id">{{ q.c[id] }}</button></div>
      <div class="fb" :class="maklum ? ['show', maklum.kelas] : ''" role="status" aria-live="polite" v-html="maklum?.html ?? ''" />
      <div class="qact">
        <button id="prevBtn" class="btn" :disabled="!kuiz.adaSebelum.value" aria-label="Soalan sebelum" title="Soalan sebelum" @click="kuiz.langkah(-1)"><Ikon nama="kiri" /></button>
        <button id="nextBtn" class="btn" :disabled="!kuiz.adaSeterusnya.value" aria-label="Soalan seterusnya" title="Soalan seterusnya" @click="kuiz.langkah(1)"><Ikon nama="kanan" /></button>
        <span class="sp" />
        <button id="resetQ" class="btn senyap" :hidden="siap" aria-label="Kosongkan" title="Kosongkan jawapan soalan ini" @click="kosongkan"><Ikon nama="padam" /><span class="tl">Kosongkan</span></button>
        <button id="redoQ" class="btn senyap" :hidden="!adaKunci" aria-label="Buat semula soalan" title="Buat semula soalan ini" @click="semula"><Ikon nama="ulang" /><span class="tl">Buat semula soalan</span></button>
        <button id="checkBtn" class="btn primary" :disabled="siap" @click="semak">Semak</button>
        <button id="submitBtn" class="btn gold" aria-label="Hantar semua" @click="hantar"><span>Hantar<span class="tl"> semua</span></span></button>
      </div>
    </div>
  </article>
</template>
