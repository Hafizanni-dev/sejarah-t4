<script setup lang="ts">
/* Ruang kerja satu bab: bar atas, galeri, kuiz, tetingkap keputusan dan paparan modul. */
import { onBeforeUnmount, ref, watchEffect } from 'vue'
import { muatBab } from '../data/index.ts'
import { binaKuiz, sediaKuiz } from '../composables/useKuiz.ts'
import BarAtas from './BarAtas.vue'
import ModalKeputusan from './ModalKeputusan.vue'
import PanelGaleri from './PanelGaleri.vue'
import PanelKuiz from './PanelKuiz.vue'
import PaparanModul from './PaparanModul.vue'
import PemisahPanel from './PemisahPanel.vue'
import Ikon from './Ikon.vue'
import { ADA_MODUL } from '../lib/util.ts'

const props = defineProps<{ no: number }>()
defineEmits<{ tukar: [no: number] }>()

const kuiz = binaKuiz(muatBab(props.no))
sediaKuiz(kuiz)
onBeforeUnmount(kuiz.buang)
const { S, susunAtur, paparan, bilBetul, sempit } = kuiz

const work = ref<HTMLElement>()
const modal = ref<'tutup' | 'keputusan' | 'sahkan'>('tutup')
const modul = ref<InstanceType<typeof PaparanModul>>()

watchEffect(() => {
  const r = document.documentElement
  r.style.setProperty('--fs', S.fs + 'px')
  if (S.theme === 'auto') r.removeAttribute('data-theme')
  else r.dataset.theme = S.theme
})

/* Pautan terus dari slaid: index.html#bab1-sim-<aktiviti> */
const pautan = location.hash.match(/-sim-(\w+)/)?.[1]
if (pautan && kuiz.bab.SCENE_NAMES[pautan]) {
  if (sempit.value) S.view = 'makmal'
  else kuiz.tetapSusun('makmal')
  kuiz.paparAktiviti(pautan)
}
</script>

<template>
  <div class="app">
    <BarAtas @tukar="$emit('tukar', $event)" @modul="modul?.buka(no)" @mula-semula="modal = 'sahkan'" />
    <nav class="viewtabs" role="tablist" aria-label="Pilih paparan">
      <button role="tab" data-view="kuiz" :aria-selected="paparan === 'kuiz'" aria-controls="quiz" @click="S.view = 'kuiz'">
        <Ikon nama="soalan" />Kuiz <span class="vt-badge">{{ bilBetul }}/{{ kuiz.bab.soalan.length }}</span>
      </button>
      <button role="tab" data-view="makmal" :aria-selected="paparan === 'makmal'" aria-controls="sim" @click="S.view = 'makmal'"><Ikon nama="galeri" />Galeri</button>
    </nav>
    <main
      id="work" ref="work" class="work" :data-view="paparan"
      :class="{ 'sim-off': susunAtur === 'soalan', 'quiz-off': susunAtur === 'makmal' }"
      :style="{ '--sim-w': S.simW + '%', '--sim-h': S.simH ? S.simH + 'px' : undefined }"
    >
      <PanelGaleri />
      <PemisahPanel :bekas="work" />
      <PanelKuiz @keputusan="modal = 'keputusan'" @modul="modul?.buka($event)" />
    </main>
  </div>
  <ModalKeputusan v-model="modal" />
  <PaparanModul v-if="ADA_MODUL" ref="modul" />
</template>
