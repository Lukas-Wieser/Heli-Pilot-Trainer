import { useEffect, useRef } from 'react'

const KEY = 'pilot-trainer:welcome'
export const welcomeSeen = () => localStorage.getItem(KEY) !== null

/** Fenster beim ersten Öffnen: Begrüßung, Hinweis und Installation am Handy. */
export function Welcome({ close }: { close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const installed = matchMedia('(display-mode: standalone)').matches
  useEffect(() => dialog.current!.showModal(), [])
  const done = () => { localStorage.setItem(KEY, '1'); close() }

  return (
    <dialog ref={dialog} className="rules welcome" aria-labelledby="willkommen" onClose={done}>
      <div className="ruleshead"><b id="willkommen">Willkommen beim Pilot Trainer 🚁</b></div>
      <div className="rulesbody">
        <p>Hallo und schön, dass du da bist! Diese Lern-App begleitet dich durch die CPL(H)/ATPL(H)-Theorie. Viel Spaß mit der App!</p>
        {!installed && <>
          <h2>Am Handy zum Startbildschirm hinzufügen</h2>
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
        </>}
        <p className="warn"><b>In Entwicklung.</b> Keine Gewährleistung für Richtigkeit, Vollständigkeit oder Aktualität. Die Inhalte sind KI-erstellt und nur teilweise geprüft. Nicht für Flugplanung oder Flugbetrieb verwenden.</p>
      </div>
      <div className="welcomefoot"><button className="primary" autoFocus onClick={done}>Los geht’s</button></div>
    </dialog>
  )
}
