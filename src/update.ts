import { useEffect, useState } from 'react'
import { version } from '../package.json'
import { zaehle } from './zaehler'

/** true, wenn auf dem Server eine andere Version liegt; null, wenn das nicht feststellbar ist (offline). */
async function neueVersion(): Promise<string | false | null> {
  try {
    const res = await fetch('./version.json', { cache: 'no-store' })
    const neu = res.ok && !res.redirected ? (await res.json()).version : undefined
    return typeof neu !== 'string' ? null : neu !== version && neu
  } catch { return null }
}

/** Legt die neue App in den Cache des Service Workers, damit ein Neuladen sie sicher bringt. */
async function holen(neu: string) {
  try {
    const res = await fetch('./', { cache: 'reload' })
    // GitHub Pages kann kurz noch die alte Seite ausliefern, dann beim nächsten Mal
    if (!res.ok || res.redirected || !(await res.clone().text()).includes(`name="app-version" content="${neu}"`)) return false
    await (await caches.open('pilot-app')).put('./', res)
    return true
  } catch { return false }
}

const aktiv = import.meta.env.PROD && location.protocol !== 'file:' && 'caches' in window

/**
 * Sucht beim Start und beim Zurückkehren nach einer neuen Version und lädt sie, sobald `frei` ist
 * (nichts läuft, was ein Neuladen abbrechen würde).
 */
export function useUpdate(frei: boolean) {
  const [bereit, setBereit] = useState(false)
  const [zurueck, setZurueck] = useState(0)
  useEffect(() => {
    if (!aktiv) return
    // Ein Start zählt einmal, erst wenn feststeht, ob die Version veraltet ist (offline: nicht gezählt)
    const pruefen = async (start = false) => {
      const neu = await neueVersion()
      if (start && neu !== null) zaehle(neu !== false)
      start = false
      if (neu && await holen(neu)) setBereit(true)
    }
    pruefen(true)
    const onShow = () => { if (!document.hidden) { setZurueck(n => n + 1); pruefen() } }
    document.addEventListener('visibilitychange', onShow)
    return () => document.removeEventListener('visibilitychange', onShow)
  }, [])
  useEffect(() => {
    // Der Sprachmodus und offene Fenster gingen beim Neuladen verloren
    if (bereit && frei && !document.querySelector('dialog[open], button.voice.active')) location.reload()
  }, [bereit, frei, zurueck])
}
