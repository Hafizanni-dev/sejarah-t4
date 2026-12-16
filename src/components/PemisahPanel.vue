<script setup lang="ts">
/* Pemisah boleh seret antara galeri dan kuiz (tetikus, sentuh, anak panah; klik dua kali = sorok galeri). */
import { ref } from 'vue'
import { useKuiz } from '../composables/useKuiz.ts'

const props = defineProps<{ bekas?: HTMLElement }>()
const { S, sempit, tetapSusun } = useKuiz()
const aktif = ref(false)
const lebar = (v: number) => { S.simW = Math.max(26, Math.min(74, v)) }
const tinggi = (v: number, maks: number) => { S.simH = Math.round(Math.max(110, Math.min(maks - 180, v))) }

function mula(e: PointerEvent) {
  aktif.value = true
  ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  document.body.classList.add('resizing')
}
function gerak(e: PointerEvent) {
  if (!aktif.value || !props.bekas) return
  const r = props.bekas.getBoundingClientRect()
  if (sempit.value) tinggi(e.clientY - r.top, r.height)
  else lebar((e.clientX - r.left) / r.width * 100)
}
function tamat() { aktif.value = false; document.body.classList.remove('resizing') }
const ANAK: Record<string, number> = { ArrowLeft: -3, ArrowUp: -3, ArrowRight: 3, ArrowDown: 3 }
function kekunci(e: KeyboardEvent) {
  const d = ANAK[e.key]
  if (!d || !props.bekas) return
  e.preventDefault()
  const h = props.bekas.getBoundingClientRect().height
  if (sempit.value) tinggi((S.simH ?? h * .38) + d * 8, h)
  else lebar(S.simW + d)
}
</script>

<template>
  <div
    class="splitter" :class="{ on: aktif }" role="separator" tabindex="0" aria-label="Laraskan saiz galeri dan kuiz"
    :aria-orientation="sempit ? 'horizontal' : 'vertical'" @pointerdown="mula" @pointermove="gerak" @pointerup="tamat"
    @pointercancel="tamat" @keydown="kekunci" @dblclick="tetapSusun('soalan')"
  />
</template>
