import { cpSync, writeFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { viteSingleFile } from 'vite-plugin-singlefile'

/* base './' + satu fail: index.html boleh dibuka terus dengan klik dua kali (file://), tanpa pelayan.
   Mod 'awam' (npm run build:awam) → docs/ untuk GitHub Pages: folder public/pdf (imbasan hak cipta) TIDAK disalin. */
export default defineConfig(({ mode }) => {
  const awam = mode === 'awam'
  return {
    base: './',
    publicDir: awam ? false : 'public',
    build: { outDir: awam ? 'docs' : 'dist' },
    plugins: [
      vue(), viteSingleFile(),
      awam && { name: 'salin-slaid', closeBundle() { cpSync('public/slaid', 'docs/slaid', { recursive: true }); writeFileSync('docs/.nojekyll', '') } },
    ],
  }
})
