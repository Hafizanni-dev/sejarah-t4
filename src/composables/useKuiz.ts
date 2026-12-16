/* ================= KEADAAN KUIZ =================
   Satu sumber kebenaran bagi kuiz satu bab: jawapan, markah, tapisan, susun atur. Disimpan automatik dalam
   localStorage dengan kunci dan bentuk yang sama seperti versi asal. Komponen hanya membaca dan memanggil fungsi di sini. */
import { computed, inject, provide, reactive, ref, shallowRef, watch, type InjectionKey } from 'vue'
import type { Bab } from '../data/index.ts'
import type { PilihanAktiviti } from '../types.ts'
import { baca, kocokTetap, simpan } from '../lib/util.ts'

export type SusunAtur = 'soalan' | 'both' | 'makmal'
export type Paparan = 'kuiz' | 'makmal'
export type Tema = 'auto' | 'light' | 'dark'

interface Keadaan {
  v: 1; cur: number; subs: number
  place: Record<number, Record<string, number>> // kad → petak (−1 = bank)
  locked: Record<number, Record<string, boolean>>
  att: Record<number, number>
  done: Record<number, boolean>
  fs: number; theme: Tema; tm2?: 1
  simW: number; simH: number | null; simOn: boolean; lay?: SusunAtur; view?: Paparan
  fSub: string; fLv: string; fTp: string
}
export interface Penilaian { diletak: number; betul: number; salah: string[]; baharu: string[] }
export interface MaklumBalas { kelas: 'ok' | 'part' | 'info'; html: string }

const baharu = (): Keadaan => ({
  v: 1, cur: 0, subs: 0, place: {}, locked: {}, att: {}, done: {}, fs: 16, theme: 'light', tm2: 1,
  simW: 54, simH: null, simOn: true, fSub: 'all', fLv: 'all', fTp: 'all',
})

export function binaKuiz(bab: Bab) {
  const KUNCI = `dragdrop-sejarah-t4-bab${bab.no}-v1`
  const Q = bab.soalan

  function muat(): Keadaan {
    let s: Keadaan | null = null
    try { s = JSON.parse(baca(KUNCI) ?? 'null') } catch { /* data rosak: mula baharu */ }
    if (!s || s.v !== 1) s = baharu()
    if (!s.tm2) { if (s.theme === 'auto') s.theme = 'light'; s.tm2 = 1 }
    return s
  }
  const S = reactive(muat())
  /* Pastikan setiap soalan ada rekod, dan buang kunci lama jika kad soalan telah berubah. */
  function sediakan() {
    Q.forEach((q, i) => {
      const lama = S.place[i] ?? {}, kunci = S.locked[i] ?? {}
      S.place[i] = Object.fromEntries(Object.keys(q.c).map(id => [id, lama[id] ?? -1]))
      S.locked[i] = Object.fromEntries(Object.keys(q.c).filter(id => kunci[id]).map(id => [id, true]))
    })
    if (!(S.cur >= 0 && S.cur < Q.length)) S.cur = 0
  }
  sediakan()
  watch(S, () => simpan(KUNCI, JSON.stringify(S)), { deep: true })

  const susunanKad = Q.map((q, i) => {
    const asal = Object.keys(q.c), o = kocokTetap(asal, i * 7919 + 31)
    return o.join() === asal.join() ? [...o.slice(1), o[0]] : o
  })

  /* ---------- soalan semasa & tapisan ---------- */
  const semasa = computed(() => Q[S.cur])
  const lulus = (i: number) =>
    (S.fSub === 'all' || Q[i].s === S.fSub) && (S.fLv === 'all' || Q[i].lv === S.fLv) && (S.fTp === 'all' || Q[i].tp === S.fTp)
  const senarai = computed(() => Q.map((_, i) => i).filter(lulus))
  const bilBetul = computed(() => Q.filter((_, i) => S.done[i]).length)
  const status = (i: number) => S.done[i] ? 'ok' : Object.keys(S.locked[i]).length ? 'part' : ''
  const pos = computed(() => senarai.value.indexOf(S.cur))
  const adaSebelum = computed(() => pos.value !== 0)
  const adaSeterusnya = computed(() => !senarai.value.length || pos.value !== senarai.value.length - 1)

  const maklum = shallowRef<MaklumBalas | null>(null)
  /** Bertambah setiap kali soalan dibuka, supaya kad dilukis semula dan animasinya bermula semula. */
  const bukaan = ref(0)

  /* ---------- galeri ---------- */
  const permintaan = shallowRef<{ key: string; opt: PilihanAktiviti }>({ key: Q[S.cur].sc, opt: Q[S.cur].so ?? {} })
  const paparAktiviti = (key: string, opt: PilihanAktiviti = {}) => { permintaan.value = { key, opt } }

  function maklumAwal() {
    const i = S.cur, q = Q[i]
    maklum.value = S.done[i] ? { kelas: 'ok', html: '<b>Tepat!</b> ' + q.ex }
      : (S.att[i] ?? 0) >= 2 ? { kelas: 'info', html: '<b>Petunjuk:</b> ' + q.h } : null
  }
  maklumAwal()
  function pergi(i: number) {
    S.cur = Math.max(0, Math.min(Q.length - 1, i))
    bukaan.value++
    maklumAwal()
    paparAktiviti(Q[S.cur].sc, Q[S.cur].so)
  }
  function langkah(arah: 1 | -1) {
    const l = senarai.value, p = pos.value
    if (p < 0) { if (l.length) pergi(l[0]) } else if (l[p + arah] !== undefined) pergi(l[p + arah])
  }
  function tapis(medan: 'fSub' | 'fLv' | 'fTp', nilai: string) {
    S[medan] = nilai
    if (!lulus(S.cur) && senarai.value.length) pergi(senarai.value[0])
  }
  function tapisSemua() { S.fSub = S.fLv = S.fTp = 'all' }

  /* ---------- semakan ---------- */
  function nilai(i: number): Penilaian {
    const q = Q[i], pl = S.place[i], kunci = S.locked[i], r: Penilaian = { diletak: 0, betul: 0, salah: [], baharu: [] }
    for (const id in pl) {
      if (pl[id] < 0) continue
      r.diletak++
      if (q.zon[pl[id]].betul.includes(id)) {
        r.betul++
        if (!kunci[id]) { kunci[id] = true; r.baharu.push(id) }
      } else r.salah.push(id)
    }
    r.salah.forEach(id => { pl[id] = -1 })
    if (r.diletak && !S.done[i]) S.att[i] = (S.att[i] ?? 0) + 1
    if (q.zon.every((z, zi) => Object.keys(kunci).filter(id => pl[id] === zi).length === z.muatan)) S.done[i] = true
    return r
  }
  function maklumkan(r: Penilaian) {
    const i = S.cur, q = Q[i]
    if (S.done[i]) {
      maklum.value = { kelas: 'ok', html: `<b>Tepat!</b> ${q.ex}<br><span style="color:var(--muted)">Tekan Buat semula soalan untuk mencuba sekali lagi.</span>` }
      return
    }
    if (!r.diletak) {
      maklum.value = { kelas: 'info', html: 'Seret sekurang-kurangnya satu jawapan ke petak, kemudian tekan Semak.' }
      return
    }
    const kosong = q.zon.reduce((a, z) => a + z.muatan, 0) - Object.keys(S.locked[i]).length
    maklum.value = {
      kelas: 'part',
      html: `<b>${r.betul} betul</b> dan dikunci. `
        + (r.salah.length ? `<b>${r.salah.length} salah</b> dikembalikan ke bank, cuba lagi. ` : '')
        + `Masih ${kosong} petak perlu diisi.`
        + ((S.att[i] ?? 0) >= 2 ? `<br><b>Petunjuk:</b> ${q.h}` : ''),
    }
  }
  /** Nilai semua soalan yang belum siap; pulangkan keputusan soalan semasa (jika dinilai). */
  function hantarSemua(): Penilaian | null {
    let r: Penilaian | null = null
    for (let i = 0; i < Q.length; i++) {
      if (S.done[i]) continue
      const x = nilai(i)
      if (i === S.cur) r = x
    }
    S.subs++
    return r
  }
  function buatSemula(i: number) {
    for (const id in S.place[i]) S.place[i][id] = -1
    S.locked[i] = {}; S.att[i] = 0; delete S.done[i]
  }
  function mulaSemula() {
    const { fs, theme, simW, simH, simOn, lay, view, fSub, fLv, fTp } = S
    Object.assign(S, baharu(), { fs, theme, simW, simH, simOn, lay, view, fSub, fLv, fTp })
    sediakan(); pergi(0)
  }

  /* ---------- susun atur ---------- */
  const mq = matchMedia('(max-width: 1000px)')
  const sempit = ref(mq.matches)
  const ikutLebar = () => { sempit.value = mq.matches }
  mq.addEventListener('change', ikutLebar)
  const susunAtur = computed<SusunAtur>(() => S.lay ?? (S.simOn === false ? 'soalan' : 'both'))
  const paparan = computed<Paparan>(() => S.view === 'makmal' ? 'makmal' : 'kuiz')
  function tetapSusun(l: SusunAtur) { S.lay = l; S.simOn = l !== 'soalan' }
  /** Pastikan panel galeri kelihatan: tab Galeri pada skrin sempit, kedua-dua panel pada skrin lebar. */
  function bukaGaleri() { if (sempit.value) S.view = 'makmal'; else if (susunAtur.value === 'soalan') tetapSusun('both') }

  return {
    bab, S, semasa, susunanKad, senarai, lulus, bilBetul, status, adaSebelum, adaSeterusnya, maklum, bukaan,
    permintaan, paparAktiviti, pergi, langkah, tapis, tapisSemua, nilai, maklumkan, hantarSemua, buatSemula, mulaSemula,
    sempit, susunAtur, paparan, tetapSusun, bukaGaleri,
    buang: () => mq.removeEventListener('change', ikutLebar),
  }
}
export type Kuiz = ReturnType<typeof binaKuiz>

const KUNCI_KUIZ: InjectionKey<Kuiz> = Symbol('kuiz')
export const sediaKuiz = (k: Kuiz) => provide(KUNCI_KUIZ, k)
export function useKuiz(): Kuiz {
  const k = inject(KUNCI_KUIZ)
  if (!k) throw new Error('useKuiz() mesti digunakan di dalam RuangBab')
  return k
}
