<script setup lang="ts">
/* Jawapan merah di atas satu halaman modul. Setiap kumpulan = satu soalan, dengan kawasan klik bernombor (mod Satu-satu). */
import { ref, type CSSProperties } from 'vue'
import { JAWAPAN } from '../data/jawapan.ts'
import { kumpul } from '../lib/jawapan.ts'
import type { ItemJawapan } from '../types.ts'

const props = defineProps<{ halaman: number }>()
const kumpulan = kumpul(JAWAPAN[props.halaman] ?? [])
const tunjuk = ref(new Set<number>())
const butang = ref<HTMLElement[]>([])

const pc = (v: number) => v * 100 + '%'
const garis = (item: ItemJawapan[]) => item.filter(it => it[3]?.l)
const lain = (item: ItemJawapan[]) => item.filter(it => !it[3]?.l)
function gaya([x, y, , o = {}]: ItemJawapan): CSSProperties {
  const g: CSSProperties & { '--s'?: number } = { left: pc(x), top: pc(y) }
  if (o.o) g.width = pc(o.o)
  else if (o.u) { g.width = pc(o.u); if (o.r) g.transform = `rotate(${o.r}deg)` }
  else {
    if (o.w) { g.width = pc(o.w); g.whiteSpace = 'normal' }
    if (o.s) g['--s'] = o.s
    if (o.a) g.textAlign = o.a === 'c' ? 'center' : 'right'
    g.transform = `translate(${o.a === 'c' ? '-50%' : o.a === 'r' ? '-100%' : '0'},-100%)` + (o.r ? ` rotate(${o.r}deg)` : '')
  }
  return g
}
const kelas = ([, , , o = {}]: ItemJawapan) => o.o ? 'ans-o' : o.u ? 'ans-u' : 'ans-t'
function tukar(n: number) { if (!tunjuk.value.delete(n)) tunjuk.value.add(n) }

defineExpose({
  /** Tunjuk kumpulan tersembunyi yang pertama; pulangkan butangnya, atau null jika semua sudah ditunjuk. */
  seterusnya(): HTMLElement | null {
    const n = kumpulan.findIndex((_, k) => !tunjuk.value.has(k))
    if (n < 0) return null
    tunjuk.value.add(n)
    return butang.value[n]
  },
  sembunyi() { tunjuk.value.clear() },
})
</script>

<template>
  <div class="ans">
    <template v-for="(g, n) in kumpulan" :key="n">
      <div class="ans-g" :class="{ on: tunjuk.has(n) }">
        <svg v-if="garis(g.item).length" class="ans-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
          <line v-for="([x, y, , o], k) in garis(g.item)" :key="k" :x1="x * 100" :y1="y * 100" :x2="o!.l![0] * 100" :y2="o!.l![1] * 100" vector-effect="non-scaling-stroke" />
        </svg>
        <span v-for="(it, k) in lain(g.item)" :key="k" :class="kelas(it)" :style="gaya(it)">{{ kelas(it) === 'ans-t' ? it[2] : '' }}</span>
      </div>
      <button
        ref="butang" type="button" class="ans-hit" :class="{ on: tunjuk.has(n) }" title="Klik untuk tunjuk / sembunyi jawapan" :aria-label="`Jawapan ${n + 1}`" :aria-pressed="tunjuk.has(n)"
        :style="{ left: pc(g.klik[0]), top: pc(g.klik[1]), width: pc(g.klik[2] - g.klik[0]), height: pc(g.klik[3] - g.klik[1]) }" @click.stop="tukar(n)"
      ><span class="ans-no">{{ n + 1 }}</span></button>
    </template>
  </div>
</template>
