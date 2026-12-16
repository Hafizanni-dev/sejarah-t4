import type { Kit } from './lib/kit.ts'

/* ---------- Soalan ---------- */
export type JenisSoalan = 'match' | 'fill' | 'bucket' | 'seq'
export type Aras = 'S' | 'K' // Sederhana | KBAT
export type TahapPenguasaan = 'TP1' | 'TP2' | 'TP3' | 'TP4' | 'TP5' | 'TP6'
export type PilihanAktiviti = Record<string, string>

/** Petak jawapan: [label, [kunci jawapan betul], muatan (pilihan)] */
export type Petak<K extends string = string> = [label: string | null, betul: K[], muatan?: number]

export interface SoalanMentah<C extends Record<string, string> = Record<string, string>> {
  s: string // subtopik, cth. '1.1', atau 'SPM'
  p?: 'K1' | 'K2' // kertas (soalan SPM sahaja)
  k: string // Standard Pembelajaran
  lv: Aras
  tp?: TahapPenguasaan
  sc: string // aktiviti Galeri Sejarah yang dibuka bersama soalan
  so?: PilihanAktiviti
  t: JenisSoalan
  q: string
  text?: string // ayat dengan {0}, {1}… (jenis 'fill')
  z: Petak<NoInfer<keyof C & string>>[]
  c: C // semua kad jawapan, termasuk pengalih
  h: string // petunjuk
  ex: string // penerangan
}

/**
 * Pembungkus setiap soalan. TypeScript menyemak bahawa setiap kunci jawapan dalam `z`
 * benar-benar wujud dalam `c`, jadi jawapan yang tertinggal dikesan semasa menaip.
 */
export const soal = <const C extends Record<string, string>>(q: SoalanMentah<C>): SoalanMentah =>
  q as unknown as SoalanMentah

export interface Zon { label: string | null; betul: string[]; muatan: number }
export interface Soalan extends SoalanMentah { tp: TahapPenguasaan; zon: Zon[] }

export interface DataBab {
  Q: SoalanMentah[]
  SUBS: [kod: string, label: string][]
  SCENE_NAMES: Record<string, string>
  INFO: string
}

/* ---------- Galeri ---------- */
export interface Aktiviti {
  setOpt?(o: PilihanAktiviti): void
  random?(): void
  step?(): void
  reset?(): void
  challenge?(): void
  dispose?(): void
}
export type BinaAktiviti = (opt: PilihanAktiviti, K: Kit) => Aktiviti

/* ---------- Jawapan Modul PBD ---------- */
export interface PilihanJawapan {
  w?: number; s?: number; r?: number; a?: 'c' | 'r'; o?: number; u?: number
  l?: [number, number]; g?: string; h?: [number, number, number, number]
}
export type ItemJawapan = [x: number, y: number, teks: string, pilihan?: PilihanJawapan]
