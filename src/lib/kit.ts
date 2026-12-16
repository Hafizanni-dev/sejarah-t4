/* ================= KIT GALERI SEJARAH =================
   Alat lukisan (HTML + SVG) yang digunakan oleh setiap aktiviti dalam src/galeri. Aktiviti melukis terus ke
   dalam elemen `root`; Vue mengurus bahagian lain (kapsyen, butang, bintang) melalui `cangkuk`. */
import { kurangGerak } from './util.ts'

type Anak = Node | string | number | null | undefined | false | Anak[]
type Sifat = Record<string, any> | null | undefined

export interface ElemenKit { root: HTMLElement; stage: HTMLElement; tanya: HTMLElement; fx: HTMLElement; kawalan: HTMLElement; maskot: Element; bintang: HTMLElement }
export interface CangkukKit { kapsyen(html: string): void; labelLangkah(teks: string): void; tambahBintang(n: number): void }
export interface PilihanTanya {
  q: string; choices: string[]; ans: string; hint?: string; reveal?: string; sayQ?: string
  onRight?(): void; onReveal?(): void; next?(): void
}

const NS = 'http://www.w3.org/2000/svg'
const PRAISE = ['Hebat!', 'Syabas!', 'Bagus sekali!', 'Pandai!', 'Tepat sekali!', 'Wah, cemerlang!', 'Betul! Teruskan!']
const STOP = { stop: true }

const rand = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1))
const pick = <T>(a: T[]): T => a[Math.floor(Math.random() * a.length)]
const shuffle = <T>(a: T[]): T[] => {
  a = a.slice()
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

function tambah<E extends Element>(e: E, anak: Anak[]): E {
  (anak.flat(9) as Anak[]).forEach(k => { if (k == null || k === false) return; e.append(k instanceof Node ? k : String(k)) })
  return e
}
function pasangAcara(e: Element, on: Record<string, EventListener>) { for (const ev in on) e.addEventListener(ev, on[ev]) }

function el(tag: string, p?: Sifat, ...anak: Anak[]): HTMLElement {
  const e = document.createElement(tag)
  for (const k in p ?? {}) {
    const v = p![k]
    if (v == null || v === false) continue
    if (k === 'class') e.className = v
    else if (k === 'text') e.textContent = v
    else if (k === 'html') e.innerHTML = v
    else if (k === 'style' && typeof v === 'object') Object.assign(e.style, v)
    else if (k === 'on') pasangAcara(e, v)
    else e.setAttribute(k, v === true ? '' : v)
  }
  return tambah(e, anak)
}
function sv(tag: string, p?: Sifat, ...anak: Anak[]): SVGElement {
  const e = document.createElementNS(NS, tag) as SVGElement
  for (const k in p ?? {}) {
    const v = p![k]
    if (v == null) continue
    if (k === 'text') e.textContent = v
    else if (k === 'on') pasangAcara(e, v)
    else e.setAttribute(k, v)
  }
  return tambah(e, anak)
}

/* Butang dan kapsyen menggunakan teks biasa. Emoji dalam lukisan aktiviti dikekalkan. */
const GAMBAR = '(?:\\p{Extended_Pictographic}\\uFE0F?(?:\\u200D\\p{Extended_Pictographic}\\uFE0F?)*)'
const DI_DEPAN = new RegExp('^\\s*' + GAMBAR + '\\s*', 'u')
const NAMA_BUTANG = /(?:👣|🔀|✅|🎯)\s*(?=Langkah|Kocok|Semak|\.)/gu
export const tanpaGambar = (t: string) => t.replace(DI_DEPAN, '').replace(NAMA_BUTANG, '')

export function binaKit(E: ElemenKit, cangkuk: CangkukKit) {
  const { root, stage, tanya, fx, kawalan } = E
  const reduce = kurangGerak

  /* ---------- animasi: dibatalkan apabila aktiviti bertukar ---------- */
  let token = 0
  const cancel = () => { token++ }
  function wait(ms: number) {
    const t = token
    return new Promise<void>((res, rej) => setTimeout(() => t === token ? res() : rej(STOP), reduce ? Math.min(ms, 40) : ms))
  }
  function tween(ms: number, fn: (x: number) => void, ease = (x: number) => 1 - Math.pow(1 - x, 3)) {
    const t = token, tempoh = reduce ? 1 : ms
    return new Promise<void>((res, rej) => {
      const t0 = performance.now()
      ;(function f(now: number) {
        if (t !== token) { rej(STOP); return }
        const x = Math.min(1, (now - t0) / tempoh)
        fn(ease(x))
        if (x < 1) requestAnimationFrame(f); else res()
      })(t0)
    })
  }
  const run = (fn: () => unknown) => Promise.resolve().then(fn).catch(e => { if (e !== STOP) console.error(e) })

  /* ---------- kawalan ---------- */
  function btn(label: string, fn: () => void, cls = '', t: HTMLElement = kawalan) {
    const b = el('button', { class: ('pill ' + cls).trim(), type: 'button', html: tanpaGambar(label) }) as HTMLButtonElement
    b.onclick = fn; t.append(b); return b
  }
  function seg(opts: [string, string][], val: string, fn: (v: string) => void, t: HTMLElement = kawalan) {
    const els = opts.map(([v, lab]) => {
      const b = btn(lab, () => { tanda(v); fn(v) }, '', t)
      b.dataset.v = v; return b
    })
    const tanda = (v: string) => els.forEach(x => x.setAttribute('aria-pressed', String(x.dataset.v === String(v))))
    tanda(val); return tanda
  }
  function toggle(label: string, on: boolean, fn: (v: boolean) => void, t: HTMLElement = kawalan) {
    const b = btn(label, () => { const v = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(v)); fn(v) }, '', t)
    b.setAttribute('aria-pressed', String(!!on)); return b
  }

  /* ---------- maskot & ganjaran ---------- */
  function say(html: string, mood?: 'yes' | 'no') {
    cangkuk.kapsyen(tanpaGambar(html || ''))
    if (mood) { E.maskot.classList.remove('hop', 'shake'); void E.maskot.getBoundingClientRect(); E.maskot.classList.add(mood === 'no' ? 'shake' : 'hop') }
  }
  function star(n = 1) {
    cangkuk.tambahBintang(n)
    const b = E.bintang
    b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop')
    if (reduce) return
    const r = stage.getBoundingClientRect(), s = b.getBoundingClientRect(), st = el('span', { class: 'st', text: '⭐' })
    st.style.left = (r.width / 2 - 20) + 'px'; st.style.top = (r.height / 2 - 20) + 'px'
    st.style.setProperty('--x', (s.left - r.left - r.width / 2 + 10) + 'px')
    st.style.setProperty('--y', (s.top - r.top - r.height / 2 + 20) + 'px')
    fx.append(st); setTimeout(() => st.remove(), 1200)
  }
  function celebrate() {
    if (reduce) return
    const warna = ['#8E1730', '#C23A55', '#F0B63C', '#FFD980', '#E7A3B0', '#B97A0A']
    for (let i = 0; i < 46; i++) {
      const c = el('i')
      c.style.left = (Math.random() * 100) + '%'; c.style.background = pick(warna)
      c.style.setProperty('--x', (Math.random() * 160 - 80) + 'px')
      c.style.setProperty('--r', (Math.random() * 900 - 450) + 'deg')
      c.style.setProperty('--d', (1.1 + Math.random() * 1.1) + 's')
      c.style.animationDelay = (Math.random() * .25) + 's'
      fx.append(c); setTimeout(() => c.remove(), 2600)
    }
  }

  /* ---------- Cuba sendiri: kad soalan pilihan jawapan ---------- */
  function closeAsk() { tanya.hidden = true; tanya.replaceChildren() }
  function ask(o: PilihanTanya) {
    closeAsk()
    let cubaan = 0, tamat = false
    const fbk = el('div', { class: 'fbk' }), acts = el('div', { class: 'acts' }), pilihan = el('div', { class: 'mk-choices' })
    const tindakan = (betul: boolean) => {
      acts.replaceChildren()
      if (!betul && o.onReveal) acts.append(el('button', { type: 'button', text: 'Lihat penerangan', on: { click: () => { closeAsk(); o.onReveal!() } } }))
      if (o.next) acts.append(el('button', { type: 'button', class: 'go', text: 'Soalan lain ➜', on: { click: () => o.next!() } }))
      acts.append(el('button', { type: 'button', text: 'Tutup', on: { click: closeAsk } }))
    }
    function betul() {
      tamat = true; fbk.className = 'fbk ok'; fbk.textContent = pick(PRAISE) + ' +1 bintang'
      celebrate(); star(); say('<b>' + pick(PRAISE) + '</b> Jawapan anda betul.', 'yes'); o.onRight?.(); tindakan(true)
    }
    function salah() {
      cubaan++; fbk.className = 'fbk no'
      if (cubaan === 1) { fbk.textContent = 'Hampir! Cuba lagi.'; say('Hampir! Fikirkan semula jawapan anda.', 'no') }
      else if (cubaan === 2) {
        fbk.innerHTML = 'Cuba lagi. ' + (o.hint ? '<br><b>Petunjuk:</b> ' + o.hint : '')
        say(o.hint ? 'Petunjuk: ' + o.hint : 'Cuba sekali lagi.', 'no')
      } else {
        tamat = true; fbk.innerHTML = 'Jawapannya: <b>' + (o.reveal || o.ans) + '</b>'
        say('Tidak mengapa. Mari lihat penerangannya bersama-sama.', 'no'); tindakan(false)
      }
    }
    o.choices.forEach(c => {
      const b = el('button', { type: 'button', html: String(c) }) as HTMLButtonElement
      b.onclick = () => {
        if (tamat) return
        if (String(c) === String(o.ans)) { b.classList.add('ok'); betul() } else { b.classList.add('no'); b.disabled = true; salah() }
      }
      pilihan.append(b)
    })
    tanya.replaceChildren(el('div', { class: 'mk-askc', role: 'dialog', 'aria-label': 'Cuba sendiri' },
      el('div', { class: 'hd' }, 'Cuba sendiri', el('button', { class: 'x', type: 'button', 'aria-label': 'Tutup', text: '✕', on: { click: closeAsk } })),
      el('div', { class: 'q', html: o.q }), pilihan, fbk, acts))
    tanya.hidden = false
    say(o.sayQ || 'Pilih jawapan yang betul.', 'yes')
    setTimeout(() => pilihan.querySelector('button')?.focus(), 40)
  }

  return {
    root, stage, ctl: kawalan, reduce, PRAISE, STOP, rand, pick, shuffle, el, sv,
    wait, tween, run, cancel, seg, btn, toggle, say, star, celebrate, ask, closeAsk,
    stepLabel: (t?: string) => cangkuk.labelLangkah(tanpaGambar(t || 'Langkah')),
  }
}
export type Kit = ReturnType<typeof binaKit>
