<script setup lang="ts">
/* Tetingkap keputusan penghantaran dan pengesahan "mula semula". */
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { Soalan } from '../types.ts'
import { useKuiz } from '../composables/useKuiz.ts'

const modal = defineModel<'tutup' | 'keputusan' | 'sahkan'>({ required: true })
const kuiz = useKuiz()
const { bab, S, bilBetul } = kuiz
const Q = bab.soalan, kotak = ref<HTMLElement>()

const baris = computed(() => {
  const kira = (label: string, f: (q: Soalan) => boolean) =>
    ({ label, betul: Q.filter((q, i) => f(q) && S.done[i]).length, jumlah: Q.filter(f).length })
  return [
    ...bab.SUBS.map(([v, l]) => kira(l, q => q.s === v)),
    kira('Gaya SPM', q => q.s === 'SPM'),
    ...['TP1', 'TP2', 'TP3', 'TP4', 'TP5', 'TP6'].map(t => kira(t, q => q.tp === t)),
    kira('Sederhana', q => q.lv === 'S'),
    kira('KBAT', q => q.lv === 'K'),
  ].filter(b => b.jumlah)
})
const belum = computed(() => Q.map((_, i) => i).filter(i => !S.done[i]))

const tutup = () => { modal.value = 'tutup' }
function pergi(i: number) { tutup(); kuiz.tapisSemua(); kuiz.pergi(i) }
function semula() { tutup(); kuiz.mulaSemula() }

watch(modal, async m => {
  if (m === 'tutup') return
  await nextTick()
  kotak.value?.querySelector<HTMLElement>('[data-fokus]')?.focus({ preventScroll: true })
  if (kotak.value) kotak.value.scrollTop = 0
})
const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') tutup() }
onMounted(() => addEventListener('keydown', esc))
onBeforeUnmount(() => removeEventListener('keydown', esc))
</script>

<template>
  <div class="modal" :class="{ show: modal !== 'tutup' }" role="dialog" aria-modal="true" aria-labelledby="mTitle" @click.self="tutup">
    <div ref="kotak" class="mbox">
      <template v-if="modal === 'sahkan'">
        <h2 id="mTitle">Mula semula semua soalan?</h2>
        <p style="color:var(--muted)">Semua {{ Q.length }} jawapan, termasuk yang betul, akan dikosongkan. Tetapan saiz teks, tema dan susun atur tidak berubah.</p>
        <div class="mact">
          <button class="btn" data-fokus @click="tutup">Batal</button>
          <button class="btn primary" @click="semula">Mula semula</button>
        </div>
      </template>
      <template v-else-if="modal === 'keputusan'">
        <h2 id="mTitle">{{ belum.length ? 'Keputusan penghantaran' : 'Tahniah, semua betul!' }}</h2>
        <p style="margin:0;color:var(--muted)">Penghantaran ke-{{ S.subs || 1 }}. Jawapan betul kekal dikunci, jawapan salah telah dikembalikan ke bank.</p>
        <div class="mbig">{{ bilBetul }}<small> / {{ Q.length }} betul</small></div>
        <div class="songket" aria-hidden="true"><i v-for="(_, i) in Q" :key="i" :class="{ ok: S.done[i] }" /></div>
        <div class="mgrid"><div v-for="b in baris" :key="b.label"><span>{{ b.label }}</span><b>{{ b.betul }} / {{ b.jumlah }}</b><i aria-hidden="true"><u :style="{ width: 100 * b.betul / b.jumlah + '%' }" /></i></div></div>
        <template v-if="belum.length">
          <div style="font-size:.9rem">Soalan yang perlu dibuat semula:</div>
          <div class="mlist"><button v-for="i in belum" :key="i" @click="pergi(i)">{{ i + 1 }}</button></div>
        </template>
        <div class="mact">
          <button class="btn" @click="modal = 'sahkan'">Mula semula semua</button>
          <button class="btn" :data-fokus="belum.length ? undefined : ''" @click="tutup">Tutup</button>
          <button v-if="belum.length" class="btn primary" data-fokus @click="pergi(belum[0])">Buat semula yang salah</button>
        </div>
      </template>
    </div>
  </div>
</template>
