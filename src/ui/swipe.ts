/** Wischen am Touchscreen: nach links wie Pfeil rechts (weiter), nach rechts wie Pfeil links (zurück). */
export type SwipeKey = 'ArrowLeft' | 'ArrowRight'

const MIN = 60 // px waagrecht
const EDGE = 24 // px am Bildschirmrand gehören der Zurück-Geste des Systems

export function swipeKey(dx: number, dy: number, ms: number): SwipeKey | undefined {
  if (ms > 600 || Math.abs(dx) < MIN || Math.abs(dx) < 2 * Math.abs(dy)) return
  return dx < 0 ? 'ArrowRight' : 'ArrowLeft'
}

// Dort bedeutet waagrechtes Ziehen etwas anderes: Eingabefelder, Menü, vergrößertes Bild, 3D-Modell
const blocked = 'input, textarea, select, dialog, header, .backdrop, .zoom, canvas'

function scrollsSideways(el: Element | null) {
  for (; el && el !== document.body; el = el.parentElement)
    if (el.scrollWidth > el.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(el).overflowX)) return true
  return false
}

export function onSwipe(handler: (key: SwipeKey) => void) {
  let start: { x: number; y: number; t: number } | undefined
  const down = (e: TouchEvent) => {
    const t = e.touches[0]
    const target = e.target as Element
    start = e.touches.length === 1
      && (window.visualViewport?.scale ?? 1) <= 1.05 // hineingezoomt: Finger verschiebt den Ausschnitt
      && t.clientX > EDGE && t.clientX < window.innerWidth - EDGE
      && !target.closest(blocked) && !scrollsSideways(target)
      ? { x: t.clientX, y: t.clientY, t: e.timeStamp } : undefined
  }
  const up = (e: TouchEvent) => {
    const t = e.changedTouches[0]
    const key = start && swipeKey(t.clientX - start.x, t.clientY - start.y, e.timeStamp - start.t)
    start = undefined
    if (key) handler(key)
  }
  const cancel = () => { start = undefined }
  const opts = { passive: true }
  window.addEventListener('touchstart', down, opts)
  window.addEventListener('touchend', up, opts)
  window.addEventListener('touchcancel', cancel, opts)
  return () => {
    window.removeEventListener('touchstart', down)
    window.removeEventListener('touchend', up)
    window.removeEventListener('touchcancel', cancel)
  }
}
