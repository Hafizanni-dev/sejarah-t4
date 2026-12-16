<script setup lang="ts">
import { ref, watchEffect } from 'vue'
import RuangBab from './components/RuangBab.vue'
import { babTersedia } from './data/index.ts'
import { META } from './data/meta.ts'
import { baca, simpan } from './lib/util.ts'

const LS = 'dragdrop-sejarah-t4-bab'
const calon = [Number(location.hash.match(/bab(\d+)/)?.[1]), Number(baca(LS)), babTersedia[0]]
const bab = ref(calon.find(n => babTersedia.includes(n))!)

function tukar(no: number) {
  history.replaceState(null, '', '#bab' + no)
  bab.value = no
}
watchEffect(() => {
  simpan(LS, String(bab.value))
  document.title = `Drag & Drop – Sejarah Tingkatan 4 Bab ${bab.value} ${META[bab.value].tajuk}`
})
</script>

<template>
  <RuangBab :key="bab" :no="bab" @tukar="tukar" />
</template>
