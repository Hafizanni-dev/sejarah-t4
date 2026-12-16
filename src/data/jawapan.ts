/* Jawapan Modul PBD: semua fail jawapanN.ts dalam folder ini dimuat secara automatik.
   Fail-fail itu disimpan pada komputer sendiri sahaja (.gitignore); tanpanya, aplikasi masih berfungsi. */
import type { ItemJawapan } from '../types.ts'

const fail = import.meta.env.MODE === 'awam' ? {}
  : import.meta.glob<Record<string, Record<number, ItemJawapan[]>>>('./jawapan[0-9]*.ts', { eager: true })

export const JAWAPAN: Record<number, ItemJawapan[]> = Object.assign({}, ...Object.values(fail).flatMap(m => Object.values(m)))
