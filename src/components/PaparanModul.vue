<script setup lang="ts">
/* Paparan halaman Modul PBD dan buku teks (imej public/pdf/halaman/pNNN.jpg) dengan jawapan merah.
   Mod jawapan: off (sembunyi) · all (semua) · one (satu-satu, untuk mengajar; kekunci J = jawapan seterusnya). */
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, shallowRef } from 'vue'
import { META } from '../data/meta.ts'
import { baca, simpan } from '../lib/util.ts'
import Ikon from './Ikon.vue'
import LapisanJawapan from './LapisanJawapan.vue'

interface Dokumen { id: string; cip: string; tajuk: string; nota: string; halaman: number[] }
const julat = ([a, z]: [number, number]) => Array.from({ length: z - a + 1 }, (_, i) => a + i)
const adaHalaman = Object.entries(META).filter(([, m]) => m.halaman)
const DOK: Dokumen[] = [
  ...adaHalaman.map(([n, m]) => ({ id: n, cip: 'Bab ' + n, tajuk: `Bab ${n}: ${m.tajuk}`, nota: `Modul PBD Sejarah Tingkatan 4 · halaman ${m.halaman!.msModul}`, halaman: julat(m.halaman!.modul) })),
  ...adaHalaman.map(([n, m]) => ({ id: 'BT' + n, cip: 'Buku Teks', tajuk: `Buku Teks Bab ${n}`, nota: `Buku Teks Sejarah Tingkatan 4 (KPM) · halaman ${m.halaman!.msBuku}`, halaman: julat(m.halaman!.buku) })),
]
const PDF = 'pdf/sejarah-t4.pdf', ZUM = [.6, .8, 1, 1.25, 1.5, 2]
const imej = (p: number) => `pdf/halaman/p${String(p).padStart(3, '0')}.jpg`
const labelHalaman = (p: number) => p <= 6 ? `Buku Teks ms ${p + 7}` : `Modul PBD ms ${p - 6}`

const terbuka = ref(false), dok = shallowRef<Dokumen>(DOK[0]), zum = ref(2), idx = ref(0), lebarBadan = ref(0), tiadaImej = ref(false), habis = ref(false)
const badan = ref<HTMLElement>(), tutupBtn = ref<HTMLElement>(), rajah = ref<HTMLElement[]>([]), lapisan = ref<InstanceType<typeof LapisanJawapan>[]>([])
const nisbah = reactive<Record<number, number>>({})
const lebar = computed(() => Math.round(Math.min(lebarBadan.value - 32, 860) * ZUM[zum.value]))
const bil = computed(() => tiadaImej.value ? 0 : dok.value.halaman.length)

type Mod = 'off' | 'all' | 'one'
const LS = 'dragdrop-sejarah-t4-pbd-jawapan', KOD: Record<string, Mod> = { 0: 'off', 1: 'all', 2: 'one' }
const mod = ref<Mod>(KOD[baca(LS) ?? ''] ?? 'all')
const sembunyiSemua = () => { lapisan.value.forEach(l => l.sembunyi()); habis.value = false }
function tetapMod(m: Mod) {
  mod.value = m
  if (m === 'one') sembunyiSemua()
  simpan(LS, { off: '0', all: '1', one: '2' }[m])
}

let fokusLama: HTMLElement | null = null
const keHalaman = (i: number, licin = false) => rajah.value[i]?.scrollIntoView({ block: 'start', behavior: licin ? 'smooth' : 'auto' })
function papar(id: string) {
  dok.value = DOK.find(d => d.id === id) ?? DOK[0]
  idx.value = 0; habis.value = false; tiadaImej.value = false
  if (badan.value) badan.value.scrollTop = 0
}
async function buka(id: number | string) {
  fokusLama = document.activeElement as HTMLElement | null
  if (dok.value.id !== String(id)) papar(String(id))
  terbuka.value = true
  await nextTick()
  lebarBadan.value = badan.value!.clientWidth
  tutupBtn.value?.focus()
}
function tutup() { terbuka.value = false; fokusLama?.focus() }
function pergi(d: number) { if (rajah.value[idx.value + d]) { idx.value += d; keHalaman(idx.value, true) } }
async function tetapZum(d: number) {
  zum.value = Math.max(0, Math.min(ZUM.length - 1, zum.value + d))
  await nextTick(); keHalaman(idx.value)
}
/** Jawapan tersembunyi pertama pada halaman semasa, kemudian halaman berikutnya. */
function jawapanSeterusnya() {
  if (mod.value !== 'one') return
  for (let k = idx.value; k < lapisan.value.length; k++) {
    const b = lapisan.value[k].seterusnya()
    if (b) { idx.value = k; b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return }
  }
  habis.value = true
}

let raf = 0
const jejak = () => {
  raf ||= requestAnimationFrame(() => {
    raf = 0
    const b = badan.value, R = rajah.value
    if (!b || !R.length) return
    const y = b.scrollTop + b.clientHeight * .3
    let i = 0
    while (i < R.length - 1 && R[i].offsetTop + R[i].offsetHeight < y) i++
    if (i !== idx.value) { idx.value = i; habis.value = false }
  })
}
async function saizBerubah() {
  if (!terbuka.value) return
  lebarBadan.value = badan.value!.clientWidth
  await nextTick(); keHalaman(idx.value)
}
function kekunci(e: KeyboardEvent) {
  if (e.key === 'Escape') { e.stopPropagation(); tutup() }
  else if (mod.value === 'one' && e.key.toLowerCase() === 'j') { e.preventDefault(); jawapanSeterusnya() }
  else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); pergi(e.key === 'ArrowRight' ? 1 : -1) }
}
onMounted(() => addEventListener('resize', saizBerubah))
onBeforeUnmount(() => { removeEventListener('resize', saizBerubah); cancelAnimationFrame(raf) })
defineExpose({ buka })
</script>

<template>
  <div id="pdfv" class="pdfv" :class="{ 'show-ans': mod === 'all', 'one-ans': mod === 'one' }" role="dialog" aria-modal="true" aria-labelledby="pdfTitle" :hidden="!terbuka" @keydown="kekunci">
    <div class="pdfv-bar">
      <h2 id="pdfTitle">{{ dok.tajuk }}<small>{{ dok.nota }}</small></h2>
      <div class="pdfv-chips" role="group" aria-label="Pilih bab">
        <button v-for="d in DOK" :key="d.id" type="button" class="tbtn" :aria-pressed="d === dok" :title="`${d.tajuk} · ${d.nota}`" @click="papar(d.id)">{{ d.cip }}</button>
      </div>
      <div class="pdfv-ctl">
        <button class="tbtn" aria-label="Halaman sebelum" :disabled="idx <= 0" @click="pergi(-1)">‹</button>
        <span class="pdfv-pg" aria-live="polite">{{ habis ? 'Semua jawapan ditunjuk' : bil ? `${idx + 1} / ${bil}` : '–' }}</span>
        <button class="tbtn" aria-label="Halaman seterusnya" :disabled="idx >= bil - 1" @click="pergi(1)">›</button>
        <button class="tbtn" aria-label="Zum keluar" :disabled="!bil || zum <= 0" @click="tetapZum(-1)">−</button>
        <button class="tbtn" title="Klik untuk muat lebar" @click="tetapZum(2 - zum)">{{ ZUM[zum] * 100 }}%</button>
        <button class="tbtn" aria-label="Zum masuk" :disabled="!bil || zum >= ZUM.length - 1" @click="tetapZum(1)">+</button>
        <button id="pdfAns" class="tbtn ans-btn" :aria-pressed="mod === 'all'" title="Tunjuk atau sembunyi SEMUA jawapan (merah) pada ruang kosong" @click="tetapMod(mod === 'all' ? 'off' : 'all')"><Ikon nama="jawapan" />Jawapan</button>
        <button id="pdfOne" class="tbtn" :aria-pressed="mod === 'one'" title="Mod mengajar: hover soalan dan klik untuk tunjuk jawapan satu demi satu" @click="tetapMod(mod === 'one' ? 'off' : 'one')"><Ikon nama="tunjuk" />Satu-satu</button>
        <button class="tbtn one-only" title="Tunjuk jawapan seterusnya (kekunci J)" @click="jawapanSeterusnya"><Ikon nama="langkah" />Seterusnya</button>
        <button class="tbtn one-only" title="Sembunyi semula semua jawapan" aria-label="Sembunyi semula semua jawapan" @click="sembunyiSemua"><Ikon nama="ulang" /></button>
        <a class="tbtn" target="_blank" rel="noopener" :href="`${PDF}#page=${dok.halaman[0]}`" title="Buka PDF dalam tab baharu">Tab baharu</a>
        <button id="pdfClose" ref="tutupBtn" class="tbtn" aria-label="Tutup" @click="tutup"><span class="pdfv-lbl">Tutup</span><Ikon nama="tutup" /></button>
      </div>
    </div>
    <div ref="badan" class="pdfv-body" @scroll.passive="jejak">
      <template v-if="terbuka && tiadaImej">
        <p class="pdfv-note">Imej halaman tiada dalam folder <b>pdf/halaman</b>. Modul dibuka pada PDF halaman {{ dok.halaman[0] }}.</p>
        <iframe :src="`${PDF}#page=${dok.halaman[0]}`" title="Modul" />
      </template>
      <template v-else-if="lebarBadan">
        <figure v-for="(p, k) in dok.halaman" :key="p" ref="rajah" class="pdfv-page" :style="{ width: lebar + 'px' }">
          <div class="sheet" :style="{ '--pw': lebar + 'px', '--ar': nisbah[p] }">
            <img
              :src="imej(p)" :alt="`Sejarah Tingkatan 4, ${labelHalaman(p)}`" decoding="async" :loading="k > 1 ? 'lazy' : 'eager'"
              @load="nisbah[p] = ($event.target as HTMLImageElement).naturalWidth / ($event.target as HTMLImageElement).naturalHeight" @error="tiadaImej = true"
            >
            <LapisanJawapan ref="lapisan" :halaman="p" />
          </div>
          <figcaption>{{ labelHalaman(p) }} · {{ k + 1 }} daripada {{ dok.halaman.length }} · PDF {{ p }}</figcaption>
        </figure>
      </template>
    </div>
  </div>
</template>
