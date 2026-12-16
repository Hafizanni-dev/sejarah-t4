<script setup lang="ts">
/* Ikon garis (24×24). Warna dan saiz ikut teks di sekelilingnya. */
const IKON = {
  buku: 'M12 6.5C10 5 7 4.5 3 4.5v14c4 0 7 .5 9 2 2-1.5 5-2 9-2v-14c-4 0-7 .5-9 2zM12 6.5v14',
  slaid: 'M3 4h18v12H3zM12 16v4M8 20h8',
  soalan: 'M9 6h12M9 12h12M9 18h12M3.5 6l1 1 2-2M3.5 12l1 1 2-2M3.5 18l1 1 2-2',
  dua: 'M3 4.5h18v15H3zM12 4.5v15',
  galeri: 'M3 21h18M5 21V10M10 21V10M14 21V10M19 21V10M3 10l9-6.5L21 10z',
  tetapan: 'M4 7h9M19 7h1M4 17h1M11 17h9M13 7a3 3 0 106 0 3 3 0 00-6 0M5 17a3 3 0 106 0 3 3 0 00-6 0',
  kocok: 'M3 7h3.5c5 0 5.5 10 10.5 10h4M3 17h3.5c1.8 0 3-1.3 4-3M13 10c1-1.7 2.2-3 4-3h4M18 4l3 3-3 3M18 14l3 3-3 3',
  langkah: 'M5 5l8 7-8 7zM18 5v14',
  tayang: 'M7 4.500l12 7.5-12 7.500z',
  henti: 'M6 6h12v12H6z',
  bunyi: 'M4 9.500v5h3.500L12 18.500v-13L7.5 9.500zM15.5 9a4.2 4.2 0 010 6M18 6.500a8 8 0 010 11',
  senyap: 'M4 9.500v5h3.500L12 18.500v-13L7.5 9.500zM16 9.500l5 5M21 9.500l-5 5',
  ulang: 'M4 4.500v5h5M4.6 9.500a8 8 0 11-.4 4.5',
  cuba: 'M4 20l1-4.500L16.5 4l3.5 3.500L8.5 19zM14 6.500L17.5 10',
  penuh: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
  kecil: 'M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5',
  bawah: 'M6 9.500l6 6 6-6',
  kiri: 'M14.5 5.500L8 12l6.5 6.5',
  kanan: 'M9.5 5.500L16 12l-6.5 6.5',
  info: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 11v5.500M12 7.500v.1',
  padam: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5',
  tapis: 'M3 6h18M6.5 12h11M10 18h4',
  tutup: 'M6 6l12 12M18 6L6 18',
  jawapan: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 15a3 3 0 100-6 3 3 0 000 6z',
  tunjuk: 'M5 4l14 6.5-6 2-2.5 6z',
} as const
export type NamaIkon = keyof typeof IKON
defineProps<{ nama: NamaIkon }>()
</script>

<template>
  <svg class="ikon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path :d="IKON[nama]" /></svg>
</template>
