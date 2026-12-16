/* Semakan soalan sebelum bina: perkara yang tidak dapat dikesan oleh jenis TypeScript. Jalankan: npm run semak */
import { babTersedia, muatBab } from '../src/data/index.ts'

const ralat: string[] = []
for (const no of babTersedia) {
  const bab = muatBab(no)
  const subs = bab.SUBS.map(s => s[0])
  bab.soalan.forEach((q, i) => {
    const r = (m: string) => ralat.push(`Bab ${no} S${i + 1}: ${m}`)
    if (!q.q || !q.h || !q.ex || !q.k) r('medan q / h / ex / k kosong')
    if (q.s === 'SPM' ? !q.p : !subs.includes(q.s)) r('subtopik atau kertas SPM tidak sah')
    if (!bab.SCENE_NAMES[q.sc]) r(`aktiviti galeri "${q.sc}" tiada`)
    const guna = q.zon.flatMap(z => z.betul)
    if (q.zon.some(z => !z.betul.length)) r('petak tanpa jawapan')
    if (new Set(guna).size !== guna.length) r('jawapan digunakan dua kali')
    for (const a of guna) if (!(a in q.c)) r(`jawapan "${a}" tiada dalam kad`)
    if (q.t === 'fill') {
      const n = q.text?.match(/\{\d\}/g)?.length ?? 0
      if (n !== q.zon.length) r(`${n} tempat kosong tetapi ${q.zon.length} petak`)
    } else if (q.zon.some(z => !z.label)) r('label petak kosong')
  })
  console.log(`Bab ${no}: ${bab.soalan.length} soalan disemak`)
}
if (ralat.length) { console.error(ralat.join('\n')); process.exit(1) }
console.log('Semua soalan sah.')
