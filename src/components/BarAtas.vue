<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { babTersedia } from '../data/index.ts'
import { META } from '../data/meta.ts'
import { useKuiz, type SusunAtur, type Tema } from '../composables/useKuiz.ts'
import { ADA_MODUL } from '../lib/util.ts'

const emit = defineEmits<{ tukar: [no: number]; modul: []; mulaSemula: [] }>()
const { bab, S, bilBetul, susunAtur, tetapSusun, permintaan, paparAktiviti, bukaGaleri } = useKuiz()

const SUSUN: [SusunAtur, ikon: string, label: string, tajuk: string][] = [
  ['soalan', '📝', 'Soalan', 'Tunjuk soalan sahaja'],
  ['both', '◧', 'Kedua-dua', 'Tunjuk soalan dan galeri'],
  ['makmal', '🏛️', 'Galeri', 'Tunjuk galeri sahaja'],
]
const TEMA: Record<Tema, [label: string, seterusnya: Tema]> = { auto: ['Auto', 'light'], light: ['Cerah', 'dark'], dark: ['Gelap', 'auto'] }
const nilai = (e: Event) => (e.target as HTMLSelectElement).value
const ada = (no: number | string) => babTersedia.includes(Number(no))
const saiz = (d: number) => { S.fs = Math.max(13, Math.min(21, S.fs + d)) }
function pilihAktiviti(key: string) { paparAktiviti(key); bukaGaleri() }

const menu = ref<HTMLDetailsElement>()
const klikLuar = (e: MouseEvent) => { if (menu.value?.open && !menu.value.contains(e.target as Node)) menu.value.open = false }
function tutupMenu() {
  if (!menu.value) return
  menu.value.open = false
  menu.value.querySelector('summary')?.focus()
}
onMounted(() => document.addEventListener('click', klikLuar))
onBeforeUnmount(() => document.removeEventListener('click', klikLuar))
</script>

<template>
  <header class="top">
    <div class="brand"><h1>Drag <span class="amp">&amp;</span> Drop <span class="mt">Sejarah T4</span></h1></div>
    <div class="unitpick">
      <select class="chsel" aria-label="Pilih bab" :value="bab.no" @change="emit('tukar', Number(nilai($event)))">
        <option v-for="(m, no) in META" :key="no" :value="no" :disabled="!ada(no)">Bab {{ no }}: {{ m.tajuk }}{{ ada(no) ? '' : ' (belum tersedia)' }}</option>
      </select>
    </div>
    <div class="unitpick scenepick">
      <select class="chsel" aria-label="Pilih aktiviti galeri" title="Pilih aktiviti Galeri Sejarah" :value="permintaan.key" @change="pilihAktiviti(nilai($event))">
        <option v-for="(nama, key) in bab.SCENE_NAMES" :key="key" :value="key">🏛️ {{ nama }}</option>
      </select>
    </div>
    <div class="score" aria-live="polite">
      <span class="num">{{ bilBetul }} / {{ bab.soalan.length }} betul</span>
      <div class="bar" aria-hidden="true" :style="{ gridTemplateColumns: `repeat(${bab.soalan.length},1fr)` }">
        <i v-for="(_, i) in bab.soalan" :key="i" :class="{ ok: S.done[i] }" />
      </div>
    </div>
    <div class="tools">
      <button v-if="ADA_MODUL" class="tbtn modul" title="Buka halaman Modul PBD dan buku teks bagi bab ini (dengan jawapan)" aria-haspopup="dialog" @click="emit('modul')">📖 <span class="tl">Modul</span></button>
      <a class="tbtn slaid" :href="`slaid/bab${bab.no}.html`" target="_blank" rel="noopener" :title="`Buka slaid pengajaran Bab ${bab.no}`">🖥️ <span class="tl">Slaid</span></a>
      <div class="laysel wide-only" role="group" aria-label="Susun atur paparan">
        <button v-for="[l, ikon, label, tajuk] in SUSUN" :key="l" class="tbtn" :data-lay="l" :aria-pressed="susunAtur === l" :title="tajuk" :aria-label="label" @click="tetapSusun(l)">{{ ikon }} <span class="tl">{{ label }}</span></button>
      </div>
      <details ref="menu" class="more" @keydown.esc="tutupMenu">
        <summary class="tbtn" title="Tetapan" aria-label="Tetapan">⚙<span class="tl"> Tetapan</span></summary>
        <div class="more-pop" role="group" aria-label="Tetapan">
          <div class="more-row">
            <span>Saiz teks</span>
            <span class="more-grp">
              <button class="tbtn" title="Kecilkan teks" aria-label="Kecilkan teks" @click="saiz(-1)">A−</button>
              <button class="tbtn" title="Besarkan teks" aria-label="Besarkan teks" @click="saiz(1)">A+</button>
            </span>
          </div>
          <div class="more-row"><span>Tema</span><button class="tbtn" title="Tukar tema" @click="S.theme = TEMA[S.theme][1]">{{ TEMA[S.theme][0] }}</button></div>
          <div class="more-row">
            <span>Kemajuan bab</span>
            <button class="tbtn danger" title="Padam semua jawapan bab ini dan mula semula" @click="tutupMenu(); emit('mulaSemula')">Mula semula</button>
          </div>
        </div>
      </details>
    </div>
  </header>
</template>
