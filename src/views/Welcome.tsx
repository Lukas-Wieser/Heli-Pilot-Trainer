import { useEffect, useRef } from 'react'
import kompass from '../assets/kompass.webp'
import { markNewsSeen } from '../neuigkeiten'

const KEY = 'pilot-trainer:welcome'
export const welcomeSeen = () => localStorage.getItem(KEY) !== null

/** Fenster beim ersten Öffnen: Begrüßung und Hinweis, am Handy zusätzlich die Installation. */
export function Welcome({ close }: { close: () => void }) {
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
          <h2>Am Handy zum Startbildschirm hinzufügen</h2>
          <ol>
            <li>Android (Chrome, Firefox): Menü <b>⋮</b> öffnen<br />iPhone (Safari): <b>Teilen-Symbol</b> antippen</li>
            <li><b>„Zum Startbildschirm hinzufügen“</b>, <b>„App installieren“</b> bzw. <b>„Zum Home-Bildschirm“</b> wählen</li>
          </ol>
          <p>Danach muss die App nur zum Aktualisieren online sein. Ausnahmen: der Download der natürlichen Stimme und meist die Spracherkennung.</p>
        </>}
        <p className="warn"><b>In Entwicklung.</b> Keine Gewährleistung für Richtigkeit, Vollständigkeit oder Aktualität. Die Inhalte sind KI-erstellt und nur teilweise geprüft. Nicht für Flugplanung oder Flugbetrieb verwenden.</p>
        <p><small><a href="./datenschutz.html" target="_blank">Datenschutz</a> · <a href="./nutzungsbedingungen.html" target="_blank">Nutzungsbedingungen</a></small></p>
        <p className="bye">Viel Spaß beim Lernen!</p>
      </div>
      <div className="welcomefoot"><button ref={start} className="primary" onClick={done}>Los geht’s</button></div>
    </dialog>
  )
}
