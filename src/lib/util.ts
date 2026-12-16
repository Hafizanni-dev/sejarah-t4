export const kurangGerak = matchMedia('(prefers-reduced-motion: reduce)').matches

export function baca(kunci: string): string | null {
  try { return localStorage.getItem(kunci) } catch { return null }
}
export function simpan(kunci: string, nilai: string) {
  try { localStorage.setItem(kunci, nilai) } catch { /* storan disekat: teruskan tanpa menyimpan */ }
}

/* Kocokan tetap (benih sama = susunan sama), supaya susunan kad tidak berubah setiap kali dibuka. */
function rng(seed: number) {
  return () => {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed)
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t
    return ((t ^ t >>> 14) >>> 0) / 4294967296
  }
}
export function kocokTetap<T>(arr: T[], seed: number): T[] {
  const r = rng(seed), a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

/** Versi awam (GitHub Pages) tidak menyertakan imbasan buku teks dan Modul PBD. */
export const ADA_MODUL = import.meta.env.MODE !== 'awam'
