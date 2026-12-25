import { useEffect } from 'react'

/** Ein Eintrag im Browserverlauf je Ansicht, damit „Zurück“ am Handy in der App bleibt. `n` zählt die Tiefe. */
export function useBackNavigation<P extends object>(page: P, show: (p: P) => void) {
  const key = JSON.stringify(page)

  useEffect(() => {
    const now = history.state as { n: number; key: string } | null
    if (!now) history.replaceState({ n: 0, key }, '')
    else if (now.key !== key) history.pushState({ n: now.n + 1, key }, '')
  }, [key])

  useEffect(() => {
    const onPop = (e: PopStateEvent) => { if (e.state?.key) show(JSON.parse(e.state.key)) }
    // Installierte App: auch auf der Startseite fängt ein Eintrag das erste „Zurück“ ab.
    // Erst nach einem Tippen, sonst überspringt Chrome den Eintrag.
    const onClick = () => setTimeout(() => {
      if (history.state?.n === 0 && matchMedia('(display-mode: standalone)').matches)
        history.pushState({ n: 1, key: history.state.key }, '')
    })
    window.addEventListener('popstate', onPop)
    window.addEventListener('click', onClick, true)
    return () => {
      window.removeEventListener('popstate', onPop)
      window.removeEventListener('click', onClick, true)
    }
  }, [show])
}
