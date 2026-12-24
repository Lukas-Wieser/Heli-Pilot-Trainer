import { useEffect, useRef, useState } from 'react'

const KEY = 'pilot-trainer:welcome'
export const welcomeSeen = () => localStorage.getItem(KEY) !== null

// Chrome/Edge meldet die Installierbarkeit nur einmal und früh, daher schon beim Laden des Moduls merken
type InstallPrompt = Event & { prompt: () => Promise<unknown> }
let prompt: InstallPrompt | undefined
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault()
  prompt = e as InstallPrompt
  window.dispatchEvent(new Event('pilot:installable'))
})

/** Fenster beim ersten Öffnen: Begrüßung, Hinweis und Installation am Handy. */
export function Welcome({ close }: { close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [installable, setInstallable] = useState(!!prompt)
  const installed = matchMedia('(display-mode: standalone)').matches
  useEffect(() => {
    dialog.current!.showModal()
    const on = () => setInstallable(true)
    window.addEventListener('pilot:installable', on)
    return () => window.removeEventListener('pilot:installable', on)
  }, [])
  const done = () => { localStorage.setItem(KEY, '1'); close() }
  const install = async () => {
    await prompt?.prompt() // jede Meldung lässt sich nur einmal verwenden
    prompt = undefined
    setInstallable(false)
  }

  return (
    <dialog ref={dialog} className="rules welcome" aria-labelledby="willkommen" onClose={done}>
      <div className="ruleshead"><b id="willkommen">Willkommen beim Pilot Trainer 🚁</b></div>
      <div className="rulesbody">
        <p>Lern-App für die CPL(H)/ATPL(H)-Theorie.</p>
        {!installed && <>
          <h2>Als App am Handy installieren</h2>
          {location.protocol.startsWith('http') && <p>Diese Seite am Handy öffnen: <b className="url">{location.host + location.pathname}</b></p>}
          <h3>Android (Chrome)</h3>
          <ol>
            <li>Menü <b>⋮</b> öffnen</li>
            <li><b>„App installieren“</b> bzw. <b>„Zum Startbildschirm hinzufügen“</b> wählen</li>
          </ol>
          <h3>iPhone / iPad (Safari)</h3>
          <ol>
            <li><b>Teilen-Symbol</b> antippen (je nach iOS-Version hinter „…“)</li>
            <li><b>„Zum Home-Bildschirm“</b> wählen</li>
          </ol>
          <p>Danach läuft die App auch ohne Netz.</p>
          {installable && <button onClick={install}>Jetzt installieren</button>}
        </>}
        <p className="warn"><b>In Entwicklung.</b> Keine Gewährleistung für Richtigkeit, Vollständigkeit oder Aktualität. Die Inhalte sind KI-erstellt und nur teilweise geprüft. Nicht für Flugplanung oder Flugbetrieb verwenden.</p>
      </div>
      <div className="welcomefoot"><button className="primary" autoFocus onClick={done}>Los geht’s</button></div>
    </dialog>
  )
}
