import { en } from '../en'
import { useEffect } from 'react'
import type { Ctx } from '../App'
import { pickKind, record } from '../calc/calc'
import { parseBearing } from '../calc/parse'
import { bearingTask, BearingTask, codes, codeTask, CodeTask, deg, pairs, position } from '../qcodes/qcodes'
import { answer, learned, unlearned, pick, shuffle, State } from '../store'
import { Peilbild, Peilscheibe } from './Peilscheibe'
import { Rules } from './Rules'
import { Nav, useHistory } from './history'
import { Learned } from './Learned'
import { useKeys } from './useKeys'
import { useStored } from './useStored'

const modes = ['Gemischt', 'Peilungen rechnen', 'Bedeutungen', 'Grafik']
type Task = { bearing: BearingTask } | { code: CodeTask }

function next(mode: number, state: State, previous?: Task): Task {
  if (mode === 1 || (mode !== 2 && Math.random() < 0.6))
  {
    const last = previous && 'bearing' in previous ? previous.bearing.kind : undefined
    return { bearing: bearingTask(pickKind(pairs.filter(p => p !== last), state.qlog ?? {})) }
  }
  const before = previous && 'code' in previous ? previous.code.item : undefined
  const [item] = pick(unlearned(codes.filter(c => c !== before), state), state, 1)
  return { code: codeTask(item, Math.random() < 0.5, shuffle) }
}

export function QCodes({ state, update }: Ctx) {
  const [mode, setMode] = useStored('qcodes-mode', 0, [...modes.keys()])
  const history = useHistory<{ task: Task; input: string; chosen?: string; said?: number }>('qcodes', () => ({ task: next(mode, state), input: '' }),
    e => e.chosen !== undefined || e.said !== undefined)
  const { task, input, chosen, said } = history.entry
  const setInput = (text: string) => history.patch({ input: text })
  const bearing = 'bearing' in task ? task.bearing : undefined
  const code = 'code' in task ? task.code : undefined
  const done = chosen !== undefined || said !== undefined

  const check = (text: string) => {
    if (!bearing || done) return
    const n = parseBearing(text)
    if (n === null) return
    const ok = n % 360 === bearing.exact
    history.patch({ input: text, said: n })
    update(s => ({ ...s, qlog: record(s.qlog ?? {}, bearing.kind, ok) }))
  }
  const choose = (o: string) => {
    if (!code || done) return
    history.patch({ chosen: o })
    update(s => answer(s, code.item.id, o === code.right))
  }
  const go = (m: number) => {
    setMode(m)
    if (m !== 3) history.reset({ task: next(m, state, task), input: '' })
  }
  const forward = () => history.forward(() => ({ task: next(mode, state, task), input: '' }))

  useKeys(k => {
    const o = code?.options[Number(k) - 1]
    if (mode === 3) return
    if (o) choose(o)
    else if (k === 'ArrowLeft') history.back()
    else if (k === 'ArrowRight') forward()
  })
  // Sprache und Fernsteuerung geben den Wert über dieses Ereignis ein
  useEffect(() => {
    const onValue = (e: Event) => check((e as CustomEvent<string>).detail)
    window.addEventListener('pilot:value', onValue)
    return () => window.removeEventListener('pilot:value', onValue)
  })

  return (
    <>
      <div className="row modes">
        {modes.map((m, i) => <button key={m} className={i === mode ? 'chosen' : ''} onClick={() => go(i)}>{m}</button>)}
        <Rules of="qcodes" />
      </div>
      {mode === 3 ? (
        <section className="panel"><h2>Peilungen zum Ausprobieren</h2><Peilscheibe /></section>
      ) : (
        <section className="panel" key={history.i}>
          <div className="meta"><span>Q-Gruppen</span><span>{bearing ? 'auf das Grad genau' : ''}</span></div>
          {code && learned(state, code.item.id) && <Learned />}
          <h2>{en(bearing?.question ?? code?.question ?? '')}</h2>
          {bearing && (
            <form className="value" onSubmit={e => { e.preventDefault(); check(input) }}>
              <input data-value="kurs" autoFocus value={input} disabled={done} onChange={e => setInput(e.target.value)}
                inputMode="numeric" aria-label="Deine Antwort in Grad" placeholder="Grad, z. B. 270" />
              {!done && <button className="primary" data-novoice disabled={parseBearing(input) === null}>Prüfen</button>}
            </form>
          )}
          {code?.options.map((o, i) =>
            <button key={o} className={`option ${done ? (o === code.right ? 'right' : o === chosen ? 'wrong' : '') : ''}`} disabled={done} onClick={() => choose(o)}>
              <kbd>{i + 1}</kbd>{en(o)}
            </button>)}
          {done && (
            <div className="explain">
              {bearing && <>
                <p className={said! % 360 === bearing.exact ? 'pass' : 'fail'}>
                  {said! % 360 === bearing.exact ? 'Richtig.' : `Daneben, du hast ${deg(said!)} gesagt.`} {bearing.to} ist {deg(bearing.exact)}.
                </p>
                <p className="tip">{en(bearing.rule)}</p>
                <div className="figure"><Peilbild {...position(bearing)} /></div>
              </>}
              {code && <p><b>{chosen === code.right ? 'Richtig.' : 'Falsch.'}</b> {code.item.code}: {en(`${code.item.meaning}. ${code.item.note ?? ''}`)}</p>}
            </div>
          )}
          <Nav first={history.i === 0} done={done} focus back={history.back} forward={forward} />
        </section>
      )}
      {mode !== 3 && <p className="meta">
        <span>Peilungen: {pairs.filter(p => state.qlog?.[p]?.at(-1)).length} von {pairs.length} zuletzt richtig</span>
        <span>Bedeutungen: {codes.filter(c => (state.progress[c.id]?.box ?? 0) > 0).length} von {codes.length} gewusst</span>
      </p>}
    </>
  )
}
