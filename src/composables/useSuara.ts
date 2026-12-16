/* ================= SUARA GALERI =================
   Tayang: aktiviti dimainkan sendiri – kapsyen dibaca dan butang Langkah ditekan sehingga habis.
   Suara hidup: setiap kapsyen baharu turut dibaca. Bahasa Melayu diutamakan, kemudian Indonesia
   (terbaik dalam Microsoft Edge: suara "Yasmin / Osman Online (Natural)"). */
import { onBeforeUnmount, ref, watch, type Ref } from 'vue'
import { CERITA } from '../data/index.ts'
import { baca, simpan } from '../lib/util.ts'

interface Sumber {
  kapsyen: Ref<string>
  aktiviti: () => string
  tajuk: () => string
  bolehLangkah: () => boolean
  langkah: () => void
}

const EMO = /[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{FE0F}\u{200D}★☆]/gu
const tunggu = (ms: number) => new Promise<void>(r => setTimeout(r, ms))
function teks(html: string) { const d = document.createElement('div'); d.innerHTML = html; return d.textContent ?? '' }
function bersih(html: string, auto = false) {
  let s = teks(html).replace(EMO, ' ').replace(/[→⇒➜►▶]/g, ', ').replace(/\s+/g, ' ').trim()
  if (auto) s = s.replace(/(^|[.!?]\s*)(Tekan|Klik|Pilih|Seret|Cuba)\b[^.!?]*[.!?]?/g, '$1')
  return s.trim()
}
const potong = (s: string) => (s.match(/[^.!?;:]+(\.\.\.|[.!?;:])*/g) ?? []).map(x => x.trim()).filter(x => x.length > 1)
  .flatMap(x => x.length <= 180 ? [x] : x.split(/,\s*/))

export function useSuara(src: Sumber) {
  const synth: SpeechSynthesis | undefined = window.speechSynthesis
  const hidup = ref(baca('sj4-suara') !== '0'), main = ref(false), bercakap = ref(false)
  let token = 0, akhir = '', suara: SpeechSynthesisVoice[] = []
  const muat = () => { suara = synth?.getVoices() ?? [] }
  muat(); synth?.addEventListener?.('voiceschanged', muat)

  function pilihSuara() {
    const tetap = suara.find(v => v.name === baca('slaid-suara'))
    if (tetap) return tetap
    const r = (v: SpeechSynthesisVoice) => (/^ms/i.test(v.lang) ? 0 : 10) - (/natural/i.test(v.name) ? 30 : /online|google/i.test(v.name) ? 8 : 0)
    return suara.filter(v => /^(ms|id)/i.test(v.lang)).sort((a, b) => r(a) - r(b))[0]
  }
  function sebut(s: string, t: number) {
    return new Promise<void>(res => {
      if (!synth || t !== token || !s) { res(); return }
      const u = new SpeechSynthesisUtterance(s), v = pilihSuara()
      if (v) { u.voice = v; u.lang = v.lang } else u.lang = 'ms-MY'
      u.rate = (Number(baca('slaid-laju')) || .95) * (.97 + Math.random() * .06)
      u.pitch = .98 + Math.random() * .07
      const t0 = Date.now(), min = s.length * 45 / u.rate
      let siap = false
      const tamat = () => {
        if (siap) return
        const baki = min - (Date.now() - t0)
        if (baki > 0) { setTimeout(tamat, baki); return }
        siap = true; res()
      }
      u.onend = u.onerror = tamat
      synth.speak(u); setTimeout(tamat, Math.max(4000, s.length * 130))
    })
  }
  async function cakap(s: string, t: number) {
    bercakap.value = true
    for (const c of potong(s)) {
      if (t !== token) return
      await sebut(c.replace(/\.\.\.$/, ','), t)
      await tunggu(/\.\.\.$/.test(c) ? 420 + Math.random() * 200 : /\?$/.test(c) ? 600 : 220 + Math.random() * 180)
    }
    if (t === token) bercakap.value = false
  }
  function henti() { token++; main.value = false; bercakap.value = false; synth?.cancel() }

  watch(src.kapsyen, html => {
    const s = bersih(html)
    if (!s || s === akhir) return
    akhir = s
    if (hidup.value && !main.value && synth) { synth.cancel(); void cakap(s, ++token) }
  }, { flush: 'post' })

  async function tayang() {
    if (!synth) { alert('Pelayar ini tiada suara. Cuba Chrome atau Microsoft Edge.'); return }
    if (!hidup.value) tukarSuara()
    main.value = true; synth.cancel()
    const t = ++token, C = CERITA[src.aktiviti()], K = src.kapsyen
    if (C) {
      const lama = K.value, buka = '👩‍🏫 ' + C.i
      K.value = buka
      await cakap(C.i, t)
      if (K.value === buka) K.value = lama
    } else await cakap(bersih(src.tajuk()), t)
    const pernah = new Set<string>()
    let s = bersih(K.value, true)
    for (let n = 0; n < 14 && t === token; n++) {
      if (s && !pernah.has(s)) { pernah.add(s); await cakap(s, t) }
      if (t !== token || !src.bolehLangkah()) break
      await tunggu(700)
      if (t !== token) break
      const dulu = K.value
      src.langkah()
      for (let w = 0; w < 20 && K.value === dulu; w++) await tunggu(100)
      s = bersih(K.value, true)
      if (K.value === dulu || pernah.has(s)) break
    }
    if (t === token && C?.e) { K.value = '👩‍🏫 ' + C.e; await cakap(C.e, t) }
    if (t === token) henti()
  }
  function tukarSuara() {
    hidup.value = !hidup.value
    simpan('sj4-suara', hidup.value ? '1' : '0')
    if (!hidup.value) henti()
  }
  const keluar = () => synth?.cancel()
  addEventListener('beforeunload', keluar)
  onBeforeUnmount(() => {
    henti()
    removeEventListener('beforeunload', keluar)
    synth?.removeEventListener?.('voiceschanged', muat)
  })
  return { hidup, main, bercakap, henti, tukarSuara, tukarTayang: () => { if (main.value) henti(); else void tayang() } }
}
