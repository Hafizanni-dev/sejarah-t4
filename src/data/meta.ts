/* Senarai 10 bab. Sumber (public/pdf/sejarah-t4.pdf, 11 halaman): PDF 1–6 = Buku Teks KPM ms 8–13,
   PDF 7–11 = Modul PBD (Pelangi) Bab 1 ms 1–5. Bab tanpa `halaman` belum dibina. */
export interface MetaBab {
  tajuk: string
  tema: string
  halaman?: { modul: [number, number]; msModul: string; buku: [number, number]; msBuku: string }
}
const T1 = 'Nasionalisme di Malaysia Sebelum Perang Dunia Kedua'
const T2 = 'Pembinaan Negara dan Bangsa yang Merdeka'

export const META: Record<number, MetaBab> = {
  1: { tajuk: 'Warisan Negara Bangsa', tema: T1, halaman: { modul: [7, 11], msModul: '1–5', buku: [1, 6], msBuku: '8–13' } },
  2: { tajuk: 'Kebangkitan Nasionalisme', tema: T1 },
  3: { tajuk: 'Konflik Dunia dan Pendudukan Jepun di Negara Kita', tema: T1 },
  4: { tajuk: 'Era Peralihan Kuasa British di Negara Kita', tema: T2 },
  5: { tajuk: 'Persekutuan Tanah Melayu 1948', tema: T2 },
  6: { tajuk: 'Ancaman Komunis dan Perisytiharan Darurat', tema: T2 },
  7: { tajuk: 'Usaha ke Arah Kemerdekaan', tema: T2 },
  8: { tajuk: 'Pilihan Raya', tema: T2 },
  9: { tajuk: 'Perlembagaan Persekutuan Tanah Melayu 1957', tema: T2 },
  10: { tajuk: 'Pemasyhuran Kemerdekaan', tema: T2 },
}
