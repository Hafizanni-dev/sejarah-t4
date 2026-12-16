/* Daftar bab. Untuk menambah bab: cipta babN.ts (soalan), ceritaN.ts dan fail galeri (jawapanN.ts dimuat sendiri),
   kemudian tambah satu baris dalam BAB dan CERITA di sini dan AKTIVITI dalam src/galeri/index.ts. */
import type { DataBab, Soalan, SoalanMentah, TahapPenguasaan } from '../types.ts'
import { bab1 } from './bab1.ts'
import { cerita1 } from './cerita1.ts'

const BAB: Record<number, DataBab> = { 1: bab1 }
export const CERITA: Record<string, { i: string; e: string }> = { ...cerita1 }

/** Guna tp jika diberi (ikut label modul); jika tidak, anggaran berdasarkan jenis tugasan. */
function anggarTp(q: SoalanMentah): TahapPenguasaan {
  if (q.tp) return q.tp
  const s = (q.q + ' ' + (q.text ?? '')).toLowerCase()
  if (/cadang|reka|cipta/.test(s)) return 'TP6'
  if (/nilai|wajar|pendapat|contohi|pengajaran/.test(s)) return 'TP5'
  if (q.lv === 'K') return 'TP4'
  if (q.t === 'seq' || /jelaskan|huraikan|terangkan/.test(s)) return 'TP3'
  return q.t === 'fill' ? 'TP2' : 'TP1'
}

export interface Kumpulan { label: string; mula: number; bil: number }
export interface Bab extends Omit<DataBab, 'Q'> { no: number; soalan: Soalan[]; kumpulan: Kumpulan[] }

export const babTersedia = Object.keys(BAB).map(Number)

export function muatBab(no: number): Bab {
  const d = BAB[no]
  const soalan = d.Q.map((q): Soalan => ({
    ...q,
    tp: anggarTp(q),
    zon: q.z.map(([label, betul, muatan]) => ({ label, betul, muatan: muatan ?? (q.t === 'bucket' ? betul.length : 1) })),
  }))
  const kumpulan: (Kumpulan & { s: string })[] = []
  soalan.forEach((q, i) => {
    const akhir = kumpulan.at(-1)
    if (akhir?.s === q.s) akhir.bil++
    else kumpulan.push({ s: q.s, label: q.s === 'SPM' ? 'Gaya SPM' : d.SUBS.find(x => x[0] === q.s)?.[1] ?? q.s, mula: i, bil: 1 })
  })
  return { no, soalan, kumpulan, SUBS: d.SUBS, SCENE_NAMES: d.SCENE_NAMES, INFO: d.INFO }
}
