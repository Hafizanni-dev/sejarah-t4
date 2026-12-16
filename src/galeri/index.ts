import type { BinaAktiviti } from '../types.ts'
import bab1a from './bab1a.ts'
import bab1b from './bab1b.ts'

export const AKTIVITI: Record<string, BinaAktiviti> = { ...bab1a, ...bab1b }
