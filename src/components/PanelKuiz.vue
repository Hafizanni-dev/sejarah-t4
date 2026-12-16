<script setup lang="ts">
/* Panel kuiz: nombor soalan, tapisan, info modul dan kad soalan semasa. */
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { META } from '../data/meta.ts'
import { useKuiz } from '../composables/useKuiz.ts'
import KadSoalan from './KadSoalan.vue'
import Ikon from './Ikon.vue'
import { ADA_MODUL } from '../lib/util.ts'

defineEmits<{ keputusan: []; modul: [ch: number | string] }>()
const kuiz = useKuiz()
const { bab, S, bukaan, sempit } = kuiz
const meta = META[bab.no]

const panel = ref<HTMLElement>(), pendek = ref(false), navBuka = ref(false), infoBuka = ref(false)
const kumpulanSemasa = computed(() => bab.kumpulan.find(g => S.cur >= g.mula && S.cur < g.mula + g.bil))
const nombor = (g: { mula: number; bil: number }) => Array.from({ length: g.bil }, (_, n) => g.mula + n)
function pilih(i: number) { kuiz.pergi(i); if (sempit.value) navBuka.value = false }

const TP = [
  ['TP1', 'Mengetahui fakta sejarah'], ['TP2', 'Memahami fakta sejarah'], ['TP3', 'Mengaplikasi pengetahuan sejarah'],
  ['TP4', 'Menganalisis maklumat sejarah'], ['TP5', 'Menilai maklumat sejarah'], ['TP6', 'Mencipta / mencadang berdasarkan pengetahuan sejarah'],
].map(([kod, huraian]) => ({ kod, huraian, bil: bab.soalan.filter(q => q.tp === kod).length }))

const TAPISAN = [
  { medan: 'fSub', label: 'Tapis subtopik', pilihan: [['all', 'Semua subtopik'], ...bab.SUBS, ['SPM', 'Gaya SPM']] },
  { medan: 'fLv', label: 'Tapis tahap', pilihan: [['all', 'Semua tahap'], ['S', 'Sederhana'], ['K', 'KBAT']] },
  { medan: 'fTp', label: 'Tapis Tahap Penguasaan', pilihan: [['all', 'Semua TP'], ...TP.map(t => [t.kod, t.kod])] },
] as const

watch(bukaan, () => { if (panel.value) panel.value.scrollTop = 0 })
const bilTapis = computed(() => TAPISAN.filter(t => S[t.medan] !== 'all').length)
const pemerhati = new ResizeObserver(() => { pendek.value = (panel.value?.clientHeight ?? 999) < 620 })
onMounted(() => pemerhati.observe(panel.value!))
onBeforeUnmount(() => pemerhati.disconnect())
</script>

<template>
  <section id="quiz" ref="panel" class="quiz" :class="{ short: pendek }" aria-label="Kuiz drag and drop">
    <div class="qhead">
      <div class="qbar">
        <button id="navToggle" type="button" class="qpos" :aria-expanded="navBuka" aria-controls="navgrid" title="Tunjuk semua soalan" @click="navBuka = !navBuka">
          <span class="qpos-n"><b>Soalan {{ S.cur + 1 }}</b><small> / {{ bab.soalan.length }}{{ kumpulanSemasa ? ' · ' + kumpulanSemasa.label : '' }}</small></span><span class="qpos-c" aria-hidden="true"><Ikon nama="bawah" /></span>
        </button>
        <button type="button" class="tbtn tapis-btn" :class="{ on: bilTapis }" :aria-expanded="navBuka" aria-controls="navgrid" title="Tapis soalan mengikut subtopik, tahap atau TP" @click="navBuka = !navBuka"><Ikon nama="tapis" /><span class="tl">Tapis</span><b v-if="bilTapis">{{ bilTapis }}</b></button>
        <button type="button" class="tbtn info-btn" :aria-expanded="infoBuka" aria-controls="pbd" title="Info Modul &amp; DSKP" @click="infoBuka = !infoBuka"><Ikon nama="info" /><span class="tl">Info</span></button>
      </div>
      <div class="fsels" :hidden="!navBuka">
        <label v-for="t in TAPISAN" :key="t.medan" class="fsel">
          <select :aria-label="t.label" :class="{ on: S[t.medan] !== 'all' }" :value="S[t.medan]" @change="kuiz.tapis(t.medan, ($event.target as HTMLSelectElement).value)">
            <option v-for="[v, l] in t.pilihan" :key="v" :value="v">{{ l }}</option>
          </select>
        </label>
        <button v-if="bilTapis" type="button" class="tbtn" @click="kuiz.tapisSemua()">Buang tapisan</button>
      </div>
      <div id="navgrid" class="navgrid" :class="{ open: navBuka }">
        <template v-for="g in bab.kumpulan" :key="g.mula">
          <div class="gl">{{ g.label }}</div>
          <div class="navrow">
            <button
              v-for="i in nombor(g)" :key="i" class="nc" :data-i="i"
              :class="[kuiz.status(i), { k: bab.soalan[i].lv === 'K', cur: i === S.cur, dim: !kuiz.lulus(i) }]"
              :aria-label="`Soalan ${i + 1}, ${bab.soalan[i].lv === 'K' ? 'KBAT' : 'sederhana'}`" :aria-current="i === S.cur ? 'true' : undefined" @click="pilih(i)"
            >{{ i + 1 }}</button>
          </div>
        </template>
      </div>
      <div id="pbd" class="pbd" :hidden="!infoBuka">
        <p>
          <b>Rujukan:</b> <i>Modul PBD Sejarah Tingkatan 4</i> (KSSM, Pelangi), Bab {{ bab.no }} {{ meta.tajuk }}: halaman {{ meta.halaman?.msModul }}, serta Buku Teks
          Sejarah Tingkatan 4 (KPM) halaman {{ meta.halaman?.msBuku }}. Tema: {{ meta.tema }}.
          <template v-if="ADA_MODUL">
            <button type="button" class="tbtn" @click="$emit('modul', bab.no)">Buka modul Bab {{ bab.no }}</button>{{ ' ' }}
            <button type="button" class="tbtn" @click="$emit('modul', 'BT' + bab.no)">Buka buku teks</button>
          </template>
        </p>
        <p>{{ bab.INFO }}</p>
        <ul><li v-for="t in TP" :key="t.kod"><b>{{ t.kod }}</b>: {{ t.huraian }} <span style="opacity:.7">({{ t.bil }} soalan)</span></li></ul>
        <p style="opacity:.8">Tahap TP mengikut label dalam modul jika ada, selain itu anggaran berdasarkan jenis tugasan. Gaya SPM: Kertas 1 (objektif) dan Kertas 2 (struktur / esei).</p>
      </div>
    </div>
    <KadSoalan :key="bukaan" @keputusan="$emit('keputusan')" />
  </section>
</template>
