/* ================= KUMPULAN JAWAPAN MODUL PBD =================
   Data: src/data/jawapanN.ts, setiap item [x, y, 'teks', {pilihan}]. x, y = pecahan lebar / tinggi halaman (0–1).
   pilihan: w lebar maksimum · s skala fon · r putaran (darjah) · a 'c' tengah / 'r' kanan · o bulatan (garis pusat) ·
   u garis bawah · l [x2,y2] garis padanan · g nama kumpulan · h [x0,y0,x1,y1] kawasan klik tetap.
   Mod "Satu-satu": item berdekatan digabung menjadi satu kumpulan = satu soalan, dengan satu kawasan klik. */
import type { ItemJawapan, PilihanJawapan } from '../types.ts'

type Kotak = [x0: number, y0: number, x1: number, y1: number]
export interface KumpulanJawapan { item: ItemJawapan[]; klik: Kotak }
const AR = 1400 / 1980 // nisbah lebar / tinggi halaman
const PX = .03, PY = .014 // jarak gabung

function kotak([x, y, t, o = {}]: ItemJawapan): Kotak {
  if (o.l) return [Math.min(x, o.l[0]), Math.min(y, o.l[1]), Math.max(x, o.l[0]), Math.max(y, o.l[1])]
  if (o.o) { const r = o.o / 2; return [x - r, y - r * AR, x + r, y + r * AR] }
  if (o.u) return [x, y - .006, x + o.u, y + .004]
  const fs = .0155 * (o.s || 1), lh = fs * 1.15 * AR
  let w = Math.max(1, [...t].length) * fs * .56, n = 1
  if (o.w) { n = Math.max(1, Math.ceil(w / o.w)); w = Math.min(w, o.w) }
  const x0 = o.a === 'c' ? x - w / 2 : o.a === 'r' ? x - w : x
  return [x0, y - n * lh, x0 + w, y]
}
/* Garis padanan: hanya hujung permulaan, supaya kawasan klik tidak mendedahkan pasangannya. */
const sauh = (it: ItemJawapan): Kotak => it[3]?.l ? [it[0] - .025, it[1] - .018, it[0] + .025, it[1] + .012] : kotak(it)

export function kumpul(L: ItemJawapan[]): KumpulanJawapan[] {
  const O: PilihanJawapan[] = L.map(it => it[3] ?? {}), B = L.map(kotak), induk = L.map((_, i) => i)
  const cari = (i: number): number => induk[i] === i ? i : (induk[i] = cari(induk[i]))
  const gabung = (a: number, b: number) => { a = cari(a); b = cari(b); if (a !== b) induk[b] = a }
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
    const a = B[i], b = B[j], gi = O[i].g, gj = O[j].g
    if (gi != null || gj != null) { if (gi === gj) gabung(i, j); continue }
    if (O[i].l || O[j].l) continue
    if (a[0] - PX < b[2] + PX && b[0] - PX < a[2] + PX && a[1] - PY < b[3] + PY && b[1] - PY < a[3] + PY) gabung(i, j)
  }
  const M = new Map<number, { item: ItemJawapan[]; b: Kotak; h?: Kotak }>()
  L.forEach((it, i) => {
    const r = cari(i), b = sauh(it)
    let g = M.get(r)
    if (!g) M.set(r, g = { item: [], b: [1, 1, 0, 0] })
    g.item.push(it)
    g.b = [Math.min(g.b[0], b[0]), Math.min(g.b[1], b[1]), Math.max(g.b[2], b[2]), Math.max(g.b[3], b[3])]
    if (O[i].h) g.h = O[i].h
  })
  M.forEach(g => { if (g.h) g.b = [...g.h] })
  const G = [...M.values()].sort((p, q) => Math.abs(p.b[1] - q.b[1]) < .02 ? p.b[0] - q.b[0] : p.b[1] - q.b[1])
  /* Kawasan klik diluaskan hingga separuh jalan ke kumpulan jiran, supaya kedudukannya tidak membayangkan jawapan. */
  const tindih = (a0: number, a1: number, b0: number, b1: number, m: number) => a0 < b1 + m && b0 < a1 + m
  return G.map(g => {
    if (g.h) return { item: g.item, klik: g.h }
    const b = g.b, lain = G.filter(h => h !== g).map(h => h.b)
    let l = .04, r = .96, t = Math.max(.02, b[1] - .045), d = Math.min(.98, b[3] + .045)
    for (const c of lain) if (tindih(b[1], b[3], c[1], c[3], .005)) {
      if (c[2] <= b[0]) l = Math.max(l, (c[2] + b[0]) / 2); else if (c[0] >= b[2]) r = Math.min(r, (c[0] + b[2]) / 2)
    }
    l = Math.min(l, b[0]); r = Math.max(r, b[2])
    for (const c of lain) if (tindih(l, r, c[0], c[2], 0)) {
      if (c[3] <= b[1]) t = Math.max(t, (c[3] + b[1]) / 2); else if (c[1] >= b[3]) d = Math.min(d, (c[1] + b[3]) / 2)
    }
    return { item: g.item, klik: [l, Math.min(t, b[1]), r, Math.max(d, b[3])] }
  })
}
