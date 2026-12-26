import { useEffect, useRef } from 'react'
import kompass from '../assets/kompass.webp'
import { markNewsSeen } from '../neuigkeiten'
import { BUILT_IN_ID, Sync } from '../sync/useSync'

const KEY = 'pilot-trainer:welcome'
export const welcomeSeen = () => localStorage.getItem(KEY) !== null

const GoogleG = () => (
  <svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
)

/** Fenster beim ersten Öffnen: Begrüßung und Hinweis, am Handy zusätzlich die Installation. */
export function Welcome({ close, sync }: { close: () => void; sync: Sync }) {
  const dialog = useRef<HTMLDialogElement>(null)
  // iPadOS gibt sich als Mac aus, ist aber am Touchscreen erkennbar
  const mobile = /Android|iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  const installed = matchMedia('(display-mode: standalone)').matches
  const start = useRef<HTMLButtonElement>(null)
  // Fokus erst nach showModal, sonst nimmt ihn der scrollbare Textbereich
  useEffect(() => { dialog.current!.showModal(); start.current!.focus() }, [])
  // Wer neu ist, braucht keine Versionshinweise
  const done = () => { if (!welcomeSeen()) markNewsSeen(); localStorage.setItem(KEY, '1'); close() }

  return (
    <dialog ref={dialog} className="rules welcome" aria-labelledby="willkommen" onClose={done}>
      <div className="ruleshead"><b id="willkommen">Willkommen beim Pilot Trainer</b></div>
      <div className="rulesbody">
        <img className="kompass" src={kompass} alt="" />
        <p>Hi, cool, dass du Interesse an dieser Lern-App hast.</p>
        {mobile && !installed && <>
          <h2 data-novoice>Am Handy zum Startbildschirm hinzufügen</h2>
          <ol>
            <li>Android (Chrome, Firefox): Menü <b>⋮</b> öffnen<br />iPhone (Safari): <b>Teilen-Symbol</b> antippen</li>
            <li><b>„Zum Startbildschirm hinzufügen“</b>, <b>„App installieren“</b> bzw. <b>„Zum Home-Bildschirm“</b> wählen</li>
          </ol>
          <p>Danach muss die App nur zum Aktualisieren online sein. Ausnahmen: der Download der natürlichen Stimme und meist die Spracherkennung.</p>
        </>}
        {BUILT_IN_ID && <>
          <h2 data-novoice>Lernstand auf allen Geräten</h2>
          <p>Optional: Mit Google-Konto anmelden, dann bleibt der Lernstand über Google Drive auf Handy und PC gleich.</p>
          {sync.enabled && !sync.needsLogin
            ? <p role="status"><b>Angemeldet.</b> {sync.status}</p>
            : <>
              <button className="google" onClick={sync.signIn}><GoogleG />Mit Google anmelden</button>
              {sync.status && <p role="status">{sync.status}</p>}
            </>}
        </>}
        <p className="warn"><b>In Entwicklung.</b> Keine Gewährleistung für Richtigkeit, Vollständigkeit oder Aktualität. Die Inhalte sind KI-erstellt und nur teilweise geprüft. Nicht für Flugplanung oder Flugbetrieb verwenden.</p>
        <p><small><a href="./datenschutz.html" target="_blank">Datenschutz</a> · <a href="./nutzungsbedingungen.html" target="_blank">Nutzungsbedingungen</a></small></p>
        <p className="bye">Viel Spaß beim Lernen!</p>
      </div>
      <div className="welcomefoot"><button ref={start} className="primary" onClick={done}>Los geht’s</button></div>
    </dialog>
  )
}
