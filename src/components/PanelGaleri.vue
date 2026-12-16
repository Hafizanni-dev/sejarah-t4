<script setup lang="ts">
/* Galeri Sejarah: menguruskan aktiviti 2D semasa, butang bersama, kapsyen dan suara. Isi `root` dilukis oleh src/galeri. */
import { onBeforeUnmount, onMounted, reactive, ref, useTemplateRef, watch } from 'vue'
import { AKTIVITI } from '../galeri/index.ts'
import { binaKit, type Kit } from '../lib/kit.ts'
import { baca, simpan } from '../lib/util.ts'
import type { Aktiviti } from '../types.ts'
import { useKuiz } from '../composables/useKuiz.ts'
import { useSuara } from '../composables/useSuara.ts'
import Ikon from './Ikon.vue'

const { bab, permintaan, paparAktiviti } = useKuiz()
const sim = useTemplateRef<HTMLElement>('sim'), stage = useTemplateRef<HTMLElement>('stage'), root = useTemplateRef<HTMLElement>('root')
const tanya = useTemplateRef<HTMLElement>('tanya'), fx = useTemplateRef<HTMLElement>('fx'), kawalan = useTemplateRef<HTMLElement>('kawalan')
const maskot = useTemplateRef<SVGSVGElement>('maskot'), elBintang = useTemplateRef<HTMLElement>('elBintang')

type Tindakan = 'random' | 'step' | 'reset' | 'challenge'
const TINDAKAN: Tindakan[] = ['random', 'step', 'reset', 'challenge']
const boleh = reactive<Record<Tindakan, boolean>>({ random: false, step: false, reset: false, challenge: false })
const kapsyen = ref(''), labelLangkah = ref('Langkah'), penuh = ref(false)
const LS_BINTANG = 'sj4-bintang'
const bintang = ref(Number(baca(LS_BINTANG)) || 0)

let K: Kit, semasa: Aktiviti | null = null, kunci = ''
const selamat = (fn: () => void) => { try { fn() } catch (e) { console.error(e) } }

const suara = useSuara({
  kapsyen,
  aktiviti: () => kunci,
  tajuk: () => bab.SCENE_NAMES[kunci] ?? '',
  bolehLangkah: () => boleh.step,
  langkah: () => buat('step'),
})

function papar() {
  const { key, opt } = permintaan.value
  K.closeAsk()
  if (semasa && kunci === key) { semasa.setOpt?.(opt); return }
  suara.henti()
  const lama = semasa
  if (lama?.dispose) selamat(() => lama.dispose!())
  K.cancel(); K.root.replaceChildren(); K.ctl.replaceChildren(); K.say(''); K.root.scrollTop = 0
  K.stepLabel()
  kunci = key
  const baharu = semasa = AKTIVITI[key](opt, K)
  TINDAKAN.forEach(t => { boleh[t] = typeof baharu[t] === 'function' })
  baharu.setOpt?.(opt)
}
function buat(t: Tindakan) {
  const a = semasa
  if (!a?.[t]) return
  if (t === 'random' || t === 'reset') { K.cancel(); K.closeAsk() }
  selamat(() => a[t]!())
}

/* Muat-skrin: kecilkan isi (--fit) supaya semuanya kelihatan tanpa skrol (kecuali pada telefon). */
let raf = 0
function muatSkrin() {
  const r = root.value
  if (!r?.clientHeight) return
  const cuba = (v: number) => {
    r.style.setProperty('--fit', String(v))
    return r.scrollHeight <= r.clientHeight + 2 && r.scrollWidth <= r.clientWidth + 2
  }
  if (cuba(1)) return
  if (r.clientWidth < 560) { r.style.setProperty('--fit', '1'); return } // telefon: kekalkan saiz yang boleh dibaca, skrol ke bawah
  let lo = .5, hi = 1
  for (let i = 0; i < 7; i++) { const m = (lo + hi) / 2; if (cuba(m)) lo = m; else hi = m }
  cuba(lo)
}
const nanti = () => { raf ||= requestAnimationFrame(() => { raf = 0; muatSkrin() }) }
const pemerhatiSaiz = new ResizeObserver(nanti), pemerhatiIsi = new MutationObserver(nanti)

const bolehPenuh = !!document.documentElement.requestFullscreen
function tukarPenuh() {
  if (document.fullscreenElement) void document.exitFullscreen()
  else sim.value?.requestFullscreen().catch(() => {})
}
const ikutPenuh = () => { penuh.value = !!sim.value && document.fullscreenElement === sim.value; nanti() }
const kekunci = (e: KeyboardEvent) => { if (e.key === 'Escape') K.closeAsk() }

onMounted(() => {
  K = binaKit(
    {
      root: root.value!, stage: stage.value!, tanya: tanya.value!, fx: fx.value!,
      kawalan: kawalan.value!, maskot: maskot.value!, bintang: elBintang.value!,
    },
    {
      kapsyen: html => { kapsyen.value = html },
      labelLangkah: t => { labelLangkah.value = t },
      tambahBintang: n => { bintang.value += n; simpan(LS_BINTANG, String(bintang.value)) },
    },
  )
  pemerhatiSaiz.observe(root.value!)
  pemerhatiIsi.observe(root.value!, { childList: true, subtree: true })
  document.addEventListener('fullscreenchange', ikutPenuh)
  addEventListener('keydown', kekunci)
  selamat(papar)
})
watch(permintaan, () => selamat(papar))
onBeforeUnmount(() => {
  K.cancel(); semasa?.dispose?.(); cancelAnimationFrame(raf)
  pemerhatiSaiz.disconnect(); pemerhatiIsi.disconnect()
  document.removeEventListener('fullscreenchange', ikutPenuh)
  removeEventListener('keydown', kekunci)
})
</script>

<template>
  <section id="sim" ref="sim" class="sim mk-sim" aria-label="Galeri Sejarah">
    <div class="gal-kepala">
      <label class="scenepick">
        <span class="sr">Aktiviti galeri</span>
        <select class="chsel" title="Pilih aktiviti Galeri Sejarah" :value="permintaan.key" @change="paparAktiviti(($event.target as HTMLSelectElement).value)">
          <option v-for="(nama, key) in bab.SCENE_NAMES" :key="key" :value="key">{{ nama }}</option>
        </select>
      </label>
      <span ref="elBintang" class="mk-stars" title="Bintang yang dikumpul dalam Cuba sendiri">★ {{ bintang }}</span>
      <button v-if="bolehPenuh" id="fsBtn" class="pill ikon-sahaja" :title="penuh ? 'Keluar skrin penuh' : 'Skrin penuh (untuk paparan di projektor)'" aria-label="Skrin penuh" :aria-pressed="penuh" @click="tukarPenuh"><Ikon :nama="penuh ? 'kecil' : 'penuh'" /></button>
    </div>
    <div ref="kawalan" class="gal-mod" role="group" aria-label="Pilihan paparan aktiviti" />
    <div ref="stage" class="stage mk-stage">
      <div ref="root" class="mk-root" />
      <div ref="tanya" class="mk-ask" hidden />
      <div ref="fx" class="mk-fx" aria-hidden="true" />
    </div>
    <div class="mk-talk">
<svg ref="maskot" class="mk-owl" viewBox="0 0 64 64" aria-hidden="true"><rect x="12" y="10" width="40" height="44" rx="4" fill="#F3E1B5" stroke="#8A5A2B" stroke-width="3"/><rect x="6" y="6" width="52" height="10" rx="5" fill="#B5722E"/><rect x="6" y="48" width="52" height="10" rx="5" fill="#B5722E"/><g stroke="#7A3E14" stroke-width="2.6" stroke-linecap="round"><line x1="20" y1="24" x2="44" y2="24"/><line x1="20" y1="31" x2="40" y2="31"/><line x1="20" y1="38" x2="44" y2="38"/></g><circle cx="46" cy="42" r="5" fill="#C0392B"/></svg>
      <p class="mk-say" :class="{ cakap: suara.bercakap.value }" aria-live="polite" v-html="kapsyen" />
    </div>
    <div class="simctl">
      <div class="grp mk-act">
        <button class="pill act rnd" title="Kocok semula / contoh lain" :disabled="!boleh.random" @click="buat('random')"><Ikon nama="kocok" />Kocok</button>
        <button class="pill act stp" title="Tunjuk langkah seterusnya" :disabled="!boleh.step" @click="buat('step')"><Ikon nama="langkah" />{{ labelLangkah }}</button>
        <button class="pill act tay" :class="{ on: suara.main.value }" title="Main aktiviti ini dengan suara" @click="suara.tukarTayang"><Ikon :nama="suara.main.value ? 'henti' : 'tayang'" />{{ suara.main.value ? 'Henti' : 'Tayang' }}</button>
        <button class="pill act ikon-sahaja" title="Suara hidup/mati" aria-label="Suara" :aria-pressed="suara.hidup.value" @click="suara.tukarSuara"><Ikon :nama="suara.hidup.value ? 'bunyi' : 'senyap'" /></button>
        <button class="pill act rst" title="Mula semula aktiviti ini" :disabled="!boleh.reset" @click="buat('reset')"><Ikon nama="ulang" />Ulang</button>
        <button class="pill act try" title="Jawab cabaran sendiri dan kumpul bintang" :disabled="!boleh.challenge" @click="buat('challenge')"><Ikon nama="cuba" />Cuba sendiri</button>
      </div>
    </div>
  </section>
</template>
