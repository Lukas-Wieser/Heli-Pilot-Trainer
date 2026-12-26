import { useEffect } from 'react'
import type { Ctx } from '../App'
import { answer, State } from '../store'
import { known, name, next, scoped, texts, Unit } from '../translate/translate'
import { Rules } from './Rules'
import { Nav, useHistory } from './history'
import { Learned } from './Learned'
import { useKeys } from './useKeys'
import { useStored } from './useStored'

const modes = ['Satz für Satz', 'Ganzer Text']
type Entry = { unit: Unit; own: string; open: boolean; rated?: boolean }

/** Trainer für die Übersetzungstexte: englisch lesen, selbst übersetzen, mit dem Skript vergleichen. */
export function Translate({ state, update }: Ctx) {
  const [mode, setMode] = useStored('translate-mode', 0, [...modes.keys()])
  const [scope, setScope] = useStored('translate-text', 'all', ['all', 'EFZ', 'AFZ', ...texts.map(name)])
  const fresh = (m: number, sc: string, s: State, previous?: Unit): Entry => ({ unit: next(sc, m === 1, s, previous), own: '', open: false })
  const history = useHistory<Entry>('translate', () => fresh(mode, scope, state), e => e.rated !== undefined)
  const { unit, own, open, rated } = history.entry
  const { text, pairs, sentence } = unit

  const go = (m: number, sc: string) => { setMode(m); setScope(sc); history.reset(fresh(m, sc, state)) }
  const show = () => history.patch({ open: true })
  const forward = () => history.forward(() => fresh(mode, scope, state, unit))
  const rate = (ok: boolean) => {
    if (rated !== undefined) return
    const after = unit.ids.reduce((s, id) => answer(s, id, ok), state)
    update(() => after)
    history.forward(() => fresh(mode, scope, after, unit), { rated: ok })
  }
  useKeys(k => {
    if (k === 'ArrowLeft') history.back()
    else if (k === 'ArrowRight') forward()
    else if (!open && (k === ' ' || k === 'Enter')) show()
    else if (open && k === '1') rate(false)
    else if (open && k === '2') rate(true)
  })

  // Sprache: Diktiertes anhängen
  useEffect(() => {
    const onDictate = (e: Event) => history.patch({ own: `${own} ${(e as CustomEvent<string>).detail}`.trim() })
    window.addEventListener('pilot:dictate', onDictate)
    return () => window.removeEventListener('pilot:dictate', onDictate)
  })

  const all = scoped(scope).flatMap(t => t.pairs.map((_, i) => `ue-${t.level.toLowerCase()}${t.n}-${i + 1}`))
  const done = all.filter(id => (state.progress[id]?.box ?? 0) > 0).length
  const single = sentence !== undefined && pairs.length === 1

  return (
    <>
      <div className="row modes">
        {modes.map((m, i) => <button key={m} className={i === mode ? 'chosen' : ''} onClick={() => go(i, scope)}>{m}</button>)}
        <Rules of="translate" />
      </div>
      <select value={scope} onChange={e => go(mode, e.target.value)} aria-label="Text wählen">
        <option value="all">Alle Texte</option>
        <option value="EFZ">Nur EFZ</option>
        <option value="AFZ">Nur AFZ</option>
        {texts.map(t => <option key={name(t)} value={name(t)}>{name(t)} · {(t.title?.en ?? t.pairs[0].en).slice(0, 50)}</option>)}
      </select>
      <section className="panel" key={history.i}>
        <div className="meta">
          <span>Übersetzung · {name(text)}{single && ` · Satz ${sentence} von ${text.pairs.length}`}</span>
          <span>{done} von {all.length} Sätzen gewusst</span>
        </div>
        {known(unit, state) && <Learned />}
        {text.title && <h2 lang="en">{text.title.en}</h2>}
        <div className="source">{pairs.map(p => <p key={p.en} lang="en">{p.en}</p>)}</div>
        <textarea data-dictate value={own} onChange={e => history.patch({ own: e.target.value })} disabled={open} rows={single ? 3 : 8}
          aria-label="Deine Übersetzung" placeholder="Deine Übersetzung: tippen oder bei eingeschalteter Sprache diktieren (freiwillig)" />
        {!open && own && <button onClick={() => history.patch({ own: '' })}>Eingabe löschen</button>}
        {!open ? <button className="primary" onClick={show}>Übersetzung zeigen</button> : (
          <>
            <div className="reference">
              {text.title && <p className="answer"><b>{text.title.de}</b></p>}
              {pairs.map(p => (
                <div key={p.en}>
                  <p className="answer">{p.de}</p>
                  {p.note && <p className="deviation">⚠ Berichtigt. {p.note}</p>}
                </div>
              ))}
            </div>
            {rated === undefined ? (
              <div className="row">
                <button className="bad" onClick={() => rate(false)}><kbd>1</kbd>Nicht gewusst</button>
                <button className="good" onClick={() => rate(true)}><kbd>2</kbd>Gewusst</button>
              </div>
            ) : <p className={rated ? 'pass' : 'fail'}>Bewertet: {rated ? 'Gewusst' : 'Nicht gewusst'}</p>}
          </>
        )}
        <Nav first={history.i === 0} done={rated !== undefined} back={history.back} forward={forward} />
      </section>
    </>
  )
}
