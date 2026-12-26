import { en } from '../en'
import { useEffect } from 'react'
import type { Ctx } from '../App'
import { PlatzBild } from '../illustrations-platz'
import { parseNumber } from '../calc/parse'
import { record } from '../pattern/log'
import { approachRound, isCorrect, kinds, lowiSteps, modes, nextField, round, Log, Step } from '../pattern/tasks'
import { fields } from '../pattern/fields'
import { Rules } from './Rules'
import { Nav, useHistory } from './history'
import { useKeys } from './useKeys'
import { useStored } from './useStored'

interface Run { mode: number; field?: string; steps: Step[] }

export function Pattern({ state, update }: Ctx) {
  const log: Log = state.pattern ?? {}
  const start = (mode: number, icao?: string, previous?: string): Run => {
    if (mode === 1) return { mode, steps: approachRound() }
    if (mode === 2) return { mode, steps: lowiSteps() }
    const field = fields.find(f => f.icao === icao) ?? nextField(log, previous)
    return { mode, field: field.icao, steps: round(field) }
  }
  const [mode, setMode] = useStored('pattern-mode', 0, [...modes.keys()])
  const history = useHistory<{ run: Run; i: number; input: string; said?: string | number }>('pattern', () => ({ run: start(mode), i: 0, input: '' }), e => e.said !== undefined)
  const { run, i, input, said } = history.entry
  const setInput = (text: string) => history.patch({ input: text })
  const step = run.steps[i]
  const done = said !== undefined
  const ok = done && isCorrect(step, said)

  const give = (value: string | number, text = input) => {
    if (done) return
    history.patch({ said: value, input: text })
    const right = isCorrect(step, value)
    update(s => {
      let p = record(s.pattern ?? {}, step.kind, right)
      if (run.field) p = record(p, run.field, right)
      return { ...s, pattern: p }
    })
  }
  const open = (m: number, icao?: string) => { setMode(m); history.reset({ run: start(m, icao, run.field), i: 0, input: '' }) }
  const forward = () => history.forward(() => i + 1 < run.steps.length
    ? { run, i: i + 1, input: '' }
    : { run: start(run.mode, undefined, run.field), i: 0, input: '' })
  const type = (text: string) => { const n = parseNumber(text); if (n !== null) give(n, text) }

  // Sprache und Fernsteuerung geben den Wert über dieses Ereignis ein
  useEffect(() => {
    const onValue = (e: Event) => { if (!step.options) type((e as CustomEvent<string>).detail) }
    window.addEventListener('pilot:value', onValue)
    return () => window.removeEventListener('pilot:value', onValue)
  })
  useKeys(key => {
    const option = step.options?.[Number(key) - 1]
    if (option && !done) give(option)
    else if (key === 'ArrowLeft') history.back()
    else if (key === 'ArrowRight' || key === 'Enter' && done) forward()
  })

  const figure = done ? step.after ?? step.figure : step.figure
  return (
    <>
      <div className="row modes">
        {modes.map((m, n) => <button key={m} className={n === run.mode ? 'chosen' : ''} onClick={() => open(n)}>{m}</button>)}
        <Rules of="pattern" />
      </div>
      {run.mode === 0 && <div className="row modes">
        {fields.map(f => <button key={f.icao} className={f.icao === run.field ? 'chosen' : ''} onClick={() => open(0, f.icao)}>{f.icao} {f.name}</button>)}
      </div>}
      <section className="panel" key={history.i}>
        <div className="meta"><span>{kinds[step.kind]}</span><span>{i + 1} von {run.steps.length}</span></div>
        <p>{en(step.info)}</p>
        <h2>{en(step.question)}</h2>
        {figure && <div className="figure"><PlatzBild f={figure} /></div>}
        {step.options?.map((o, n) =>
          <button key={`${i}${o}`} className={`option ${done ? (o === step.answer ? 'right' : o === said ? 'wrong' : '') : ''}`} disabled={done} onClick={() => give(o)}>
            <kbd>{n + 1}</kbd>{en(o)}
          </button>)}
        {!step.options && <form className="value" onSubmit={e => { e.preventDefault(); type(input) }}>
          <input key={step.question + i} data-value={done ? undefined : 'zahl'} autoFocus value={input} disabled={done}
            onChange={e => setInput(e.target.value)} inputMode="decimal" aria-label="Deine Antwort" placeholder={step.unit} />
          {!done && <button className="primary" data-novoice disabled={parseNumber(input) === null}>Prüfen</button>}
        </form>}
        {done && (
          <div className="explain">
            <p className={ok ? 'pass' : 'fail'}>{ok ? 'Richtig.' : 'Falsch.'}{!step.options && ` Gesucht: ${step.answer} ${step.unit}.`}</p>
            <p className="tip">{en(step.explain)}</p>
            {step.source && <p className="fact">Quelle: <a href={step.source.url} target="_blank" rel="noreferrer">{step.source.label}</a>, abgerufen 24.12.2026</p>}
          </div>
        )}
        <Nav first={history.i === 0} done={done} focus back={history.back} forward={forward}
          label={i + 1 < run.steps.length ? 'Weiter' : run.mode === 0 ? 'Nächster Platz' : 'Neue Runde'} />
      </section>
      <table>
        <tbody>
          {Object.entries(kinds).map(([k, name]) => {
            const l = log[k] ?? []
            return <tr key={k}><td>{name}</td><td>{l.length ? `${l.filter(Boolean).length} von ${l.length} richtig` : 'noch nicht geübt'}</td></tr>
          })}
        </tbody>
      </table>
      <p className="disclaimer">Übung nach veröffentlichten Verfahren, Stand 24.12.2026. Zum Fliegen gelten nur die aktuelle AIP und die Anweisungen am Platz.</p>
    </>
  )
}
