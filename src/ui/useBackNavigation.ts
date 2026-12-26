import { useEffect } from 'react'

// Chrome überspringt Einträge, die ohne Tippen entstehen, und schließt dann die App. Nach einem „Zurück“
// lässt sich also nicht einfach nachlegen; deshalb liegt ein Vorrat gleicher Einträge unter den Ansichten.
const GUARDS = 20

type Entry = { n: number; key: string; guard?: boolean }
const entry = () => history.state as Entry | null

/** Ein Eintrag im Browserverlauf je Ansicht, damit „Zurück“ am Handy in der App bleibt. `n` zählt die Tiefe. */
export function useBackNavigation<P extends object>(page: P, show: (p: P) => void) {
  const key = JSON.stringify(page)

  useEffect(() => {
    const now = entry()
    if (now && now.key !== key) history.pushState({ n: now.n + 1, key }, '')
  }, [key])

  useEffect(() => {
    // Nach einem Neuladen den vorhandenen Eintrag übernehmen, statt ohne Tippen einen neuen anzulegen
    history.replaceState({ n: 0, ...entry(), key }, '')
    const onPop = (e: PopStateEvent) => { if (e.state?.key) show(JSON.parse(e.state.key)) }
    // Installierte App: beim Tippen auf der untersten Ebene den Vorrat auffüllen.
    // Läuft vor dem Klick-Handler der App, neue Ansichten liegen also darüber.
    const onClick = () => {
      const now = entry()
      if (!now || (now.n > 0 && !now.guard) || !matchMedia('(display-mode: standalone)').matches) return
      for (let n = now.n + 1; n <= GUARDS; n++) history.pushState({ n, key: now.key, guard: true }, '')
    }
    window.addEventListener('popstate', onPop)
    window.addEventListener('click', onClick, true)
    return () => {
      window.removeEventListener('popstate', onPop)
      window.removeEventListener('click', onClick, true)
    }
  }, [show])
}
