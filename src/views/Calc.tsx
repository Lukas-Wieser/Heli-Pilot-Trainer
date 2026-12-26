import { en } from '../en'
import { useEffect } from 'react'
import type { Ctx } from '../App'
import { duration, isRight, kinds, makeTask, modes, num, pickKind, record, CalcLog, Task } from '../calc/calc'
import { parseDuration, parseNumber } from '../calc/parse'
import { Rules } from './Rules'
import { Nav, useHistory } from './history'
import { useKeys } from './useKeys'
import { useStored } from './useStored'

export function Calc({ state, update }: Ctx) {
  const next = (m: number, log: CalcLog, previous?: Task) => {
    let task = makeTask(pickKind(modes[m].kinds, log))
    while (task.question === previous?.question) task = makeTask(task.kind)
    return task
  }
  const [mode, setMode] = useStored('calc-mode', 0, [...modes.keys()])
  type Entry = { task: Task; input: string; result?: { ok: boolean; said: number } }
  const fresh = (m: number, previous?: Task): Entry => ({ task: next(m, state.calc, previous), input: '' })
  const history = useHistory('calc', () => fresh(mode), e => !!e.result)
  const { task, input, result } = history.entry
  const setInput = (text: string) => history.patch({ input: text })
  const time = task.kind === 'time'

  const read = (text: string) => time ? parseDuration(text, task.exact >= 3600) : parseNumber(text)
  const check = (text: string) => {
    if (result) return
    const said = read(text)
    if (said === null) return
    const ok = isRight(task, said)
    history.patch({ input: text, result: { ok, said } })
    update(s => ({ ...s, calc: record(s.calc, task.kind, ok) }))
  }
  const go = (m: number) => { setMode(m); history.reset(fresh(m, task)) }
  const forward = () => history.forward(() => fresh(mode, task))
  useKeys(k => {
    if (k === 'ArrowLeft') history.back()
    else if (k === 'ArrowRight') forward()
  })

  // Sprache und Fernsteuerung geben den Wert über dieses Ereignis ein
  useEffect(() => {
    const onValue = (e: Event) => check((e as CustomEvent<string>).detail)
    window.addEventListener('pilot:value', onValue)
    return () => window.removeEventListener('pilot:value', onValue)
  })

  const show = (x: number) => time ? duration(x) : `${num(x, x < 100 ? 1 : 0)} ${task.unit}`
  const off = result ? Math.round(100 * (result.said - task.exact) / task.exact) : 0

  return (
    <>
      <div className="row modes">
        {modes.map((m, i) => <button key={m.name} className={i === mode ? 'chosen' : ''} onClick={() => go(i)}>{m.name}</button>)}
        <Rules of="calc" />
      </div>
      <section className="panel" key={history.i}>
        <div className="meta"><span>Kopfrechnen · {kinds[task.kind]}</span><span>{time ? '±10 %' : '±5 %'}</span></div>
        <h2>{en(task.question)}</h2>
        <form className="value" onSubmit={e => { e.preventDefault(); check(input) }}>
          <input key={task.question} data-value={time ? 'zeit' : 'zahl'} autoFocus value={input} disabled={!!result}
            onChange={e => setInput(e.target.value)} inputMode={time ? 'text' : 'decimal'}
            aria-label="Deine Schätzung"
            placeholder={time ? (task.exact >= 3600 ? 'Stunden:Minuten, z. B. 1:20' : 'Minuten:Sekunden, z. B. 2:30') : task.unit} />
          {!result && <button className="primary" data-novoice disabled={read(input) === null}>Prüfen</button>}
        </form>
        {result && (
          <div className="explain">
            <p className={result.ok ? 'pass' : 'fail'}>
              {result.ok ? 'Richtig.' : 'Daneben.'} Genau: {time ? duration(task.exact) : show(task.exact)}.
              {' '}Du: {show(result.said)}{off ? `, ${Math.abs(off)} Prozent zu ${off > 0 ? 'hoch' : 'niedrig'}` : ''}.
            </p>
            <p className="tip">{en(task.rule)}</p>
          </div>
        )}
        <Nav first={history.i === 0} done={!!result} focus back={history.back} forward={forward} />
      </section>
      <table>
        <tbody>
          {modes[0].kinds.map(k => {
            const log = state.calc[k] ?? []
            return <tr key={k}><td>{kinds[k]}</td><td>{log.length ? `${log.filter(Boolean).length} von ${log.length} richtig` : 'noch nicht geübt'}</td></tr>
          })}
        </tbody>
      </table>
    </>
  )
}
