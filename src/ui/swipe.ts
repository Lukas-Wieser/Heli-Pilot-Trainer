import { flushSync } from 'react-dom'

/** Wischen am Touchscreen: nach links wie Pfeil rechts (weiter), nach rechts wie Pfeil links (zurück). */
export type SwipeKey = 'ArrowLeft' | 'ArrowRight'

const MIN = 60 // px waagrecht
const EDGE = 24 // px am Bildschirmrand gehören der Zurück-Geste des Systems

export function swipeKey(dx: number, dy: number, ms: number, width: number): SwipeKey | undefined {
  if (Math.abs(dx) < MIN || Math.abs(dx) < 2 * Math.abs(dy)) return
  if (ms > 600 && Math.abs(dx) < width / 3) return // langsam gezogen: erst ab einem Drittel der Breite
  return dx < 0 ? 'ArrowRight' : 'ArrowLeft'
}

// Dort bedeutet waagrechtes Ziehen etwas anderes: Eingabefelder, Menü, vergrößertes Bild, 3D-Modell
const blocked = 'input, textarea, select, dialog, header, .backdrop, .zoom, canvas, .rh-view'

function scrollsSideways(el: Element | null) {
  for (; el && el !== document.body; el = el.parentElement)
    if (el.scrollWidth > el.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(el).overflowX)) return true
  return false
}

// Stehen mehrere Felder auf der Seite, markiert data-swipe die Lernkarte
const card = () => document.querySelector<HTMLElement>('main [data-swipe]') ?? document.querySelector<HTMLElement>('main .panel')
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const ease = { duration: 220, easing: 'ease-out' }

/** Die Karte folgt dem Finger. */
function drag(el: HTMLElement, dx: number) {
  el.style.translate = `${dx}px 0`
  el.style.opacity = `${1 - Math.min(.5, Math.abs(dx) / window.innerWidth)}`
}

function snapBack(el: HTMLElement) {
  const { translate, opacity } = el.style
  if (!translate) return
  el.style.translate = el.style.opacity = ''
  el.animate([{ translate, opacity }, { translate: '0 0', opacity: 1 }], ease)
}

/** Blättert und lässt die alte Karte hinaus- und die neue hereingleiten. */
function turn(el: HTMLElement, key: SwipeKey, handler: (key: SwipeKey) => void) {
  const rect = el.getBoundingClientRect()
  const ghost = el.cloneNode(true) as HTMLElement // Abbild der alten Karte, außerhalb von main
  const text = el.textContent
  flushSync(() => handler(key))
  const now = card()
  // Nichts passiert (z. B. schon bei der ersten Karte): zurückfedern
  if (now === el && el.textContent === text) return snapBack(el)
  el.style.translate = el.style.opacity = ''
  const out = key === 'ArrowRight' ? -1 : 1
  const width = window.innerWidth
  ghost.inert = true
  ghost.setAttribute('aria-hidden', 'true')
  Object.assign(ghost.style, { position: 'fixed', left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, boxSizing: 'border-box', margin: '0', translate: '0 0', zIndex: '1', pointerEvents: 'none' })
  document.body.append(ghost)
  ghost.animate([{ opacity: ghost.style.opacity || 1 }, { translate: `${out * width}px 0`, opacity: 0 }], ease).onfinish = () => ghost.remove()
  now?.animate([{ translate: `${-out * width}px 0`, opacity: 0 }, { translate: '0 0', opacity: 1 }], ease)
}

export function onSwipe(handler: (key: SwipeKey) => void) {
  let start: { x: number; y: number; t: number; sideways: boolean } | null = null
  let el: HTMLElement | null = null // die mitgezogene Karte
  const cancel = () => {
    if (el) snapBack(el)
    start = el = null
  }
  const down = (e: TouchEvent) => {
    cancel()
    const t = e.touches[0]
    const target = e.target as Element
    if (e.touches.length === 1
      && (window.visualViewport?.scale ?? 1) <= 1.05 // hineingezoomt: Finger verschiebt den Ausschnitt
      && t.clientX > EDGE && t.clientX < window.innerWidth - EDGE
      && !document.querySelector('dialog[open], .zoom')
      && !target.closest(blocked) && !scrollsSideways(target))
      start = { x: t.clientX, y: t.clientY, t: e.timeStamp, sideways: false }
  }
  const move = (e: TouchEvent) => {
    if (!start) return
    if (e.touches.length > 1) return cancel()
    const dx = e.touches[0].clientX - start.x
    const dy = e.touches[0].clientY - start.y
    if (!start.sideways) {
      if (Math.hypot(dx, dy) < 10) return
      // Erste Bewegung entscheidet: senkrecht ist Scrollen
      if (Math.abs(dx) < 1.5 * Math.abs(dy)) return cancel()
      start.sideways = true
      el = still() ? null : card()
    }
    if (e.cancelable) e.preventDefault()
    if (el) drag(el, dx)
  }
  const up = (e: TouchEvent) => {
    if (!start) return
    const t = e.changedTouches[0]
    const key = swipeKey(t.clientX - start.x, t.clientY - start.y, e.timeStamp - start.t, window.innerWidth)
    if (!key) return cancel()
    const dragged = el
    start = el = null
    if (dragged) turn(dragged, key, handler)
    else handler(key)
  }
  const passive = { passive: true }
  window.addEventListener('touchstart', down, passive)
  window.addEventListener('touchmove', move, { passive: false })
  window.addEventListener('touchend', up, passive)
  window.addEventListener('touchcancel', cancel, passive)
  return () => {
    cancel()
    window.removeEventListener('touchstart', down)
    window.removeEventListener('touchmove', move)
    window.removeEventListener('touchend', up)
    window.removeEventListener('touchcancel', cancel)
  }
}
