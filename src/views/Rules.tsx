import { useEffect, useRef, useState, type ReactNode } from 'react'
import { trainerRules } from '../data'
import { Fact } from '../facts'
import { Info } from './Chapter'

/** Knopf "Regeln nachlesen": Lernzusammenfassung als Fenster, die Aufgabe dahinter bleibt stehen. */
export function Rules({ of }: { of: keyof typeof trainerRules }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button onClick={() => setOpen(true)}>Regeln nachlesen</button>
      {open && <Overlay of={of} close={() => setOpen(false)} />}
    </>
  )
}

function Overlay({ of, close }: { of: keyof typeof trainerRules; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [zoom, setZoom] = useState<ReactNode>()
  const { cards, prefix: [points, text] } = trainerRules[of]
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null
    dialog.current!.showModal()
    // Zurück ins Eingabefeld, falls die Aufgabe noch offen ist
    return () => (document.querySelector<HTMLElement>('main input[data-value]:not(:disabled)') ?? before)?.focus()
  }, [])

  return (
    <dialog ref={dialog} className="rules" aria-label="Regeln nachlesen" onClose={close}
      onCancel={e => { if (zoom) { e.preventDefault(); setZoom(undefined) } }}
      onClick={e => { if (e.target === dialog.current) close() }}>
      <div className="ruleshead"><b>Regeln nachlesen</b><button className="primary" onClick={close}>Schließen</button></div>
      <div className="rulesbody">
        {cards.map(card => (
          <article key={card.title}>
            <Info card={card} zoom={setZoom} />
            <Fact id={`${points}:${card.title}`} item={card} what="Stichpunkte" />
            {text && card.text && <Fact id={`${text}:${card.title}`} item={{ q: card.title, a: card.text }} what="Erklärtext" />}
          </article>
        ))}
      </div>
      {zoom && <button className="zoom" aria-label="Vergrößerung schließen" onClick={() => setZoom(undefined)}>{zoom}</button>}
    </dialog>
  )
}
