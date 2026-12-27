import { useEffect, useRef } from 'react'
import { version } from '../../package.json'
import { markNewsSeen, news } from '../neuigkeiten'

/** Fenster nach einem Update mit dem ganzen Versionsverlauf; Einträge nach `seen` sind als neu markiert. */
export function News({ seen, close }: { seen: number; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const ok = useRef<HTMLButtonElement>(null)
  useEffect(() => { dialog.current!.showModal(); ok.current!.focus() }, [])
  const done = () => { markNewsSeen(); close() }

  return (
    <dialog ref={dialog} className="rules welcome" data-novoice aria-labelledby="neuigkeiten" onClose={done}>
      <div className="ruleshead"><b id="neuigkeiten">Neu in der App</b><small>Version {version}</small></div>
      <div className="rulesbody">
        {news.map(n => <section key={n.id}>
          <h2>Version {n.version}{n.id > seen && <span className="tag">neu</span>}</h2>
          <ul>{n.items.map(t => <li key={t}>{t}</li>)}</ul>
        </section>)}
      </div>
      <div className="welcomefoot"><button ref={ok} className="primary" onClick={done}>Alles klar</button></div>
    </dialog>
  )
}
