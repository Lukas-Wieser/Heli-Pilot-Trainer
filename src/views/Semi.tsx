import { en } from '../en'
import type { Ctx } from '../App'
import { pickKind, record } from '../calc/calc'
import { kinds, makeTask, modes, Task } from '../calc/semi'
import { HalbkreisSzene } from '../illustrations-halbkreis'
import { shuffle } from '../store'
import { Rules } from './Rules'
import { Nav, useHistory } from './history'
import { useKeys } from './useKeys'
import { useStored } from './useStored'

const mixed = (task: Task) => ({ task, options: task.options.length === 2 ? [...task.options].sort() : shuffle(task.options) })

/** Trainer für die Halbkreisflugregel (VFR, Österreich). */
export function Semi({ state, update }: Ctx) {
  const log = state.semi ?? {}
  const next = (m: number, previous?: Task) => {
    let task = makeTask(pickKind(modes[m].kinds, log))
    while (task.question === previous?.question) task = makeTask(task.kind)
    return mixed(task)
  }
  const [mode, setMode] = useStored('semi-mode', 0, [...modes.keys()])
  const history = useHistory<ReturnType<typeof next> & { chosen?: string }>('semi', () => next(mode), e => !!e.chosen)
  const { task, options, chosen } = history.entry
  const right = task.options[0]

  const choose = (o: string) => {
    if (chosen) return
    history.patch({ chosen: o })
    update(s => ({ ...s, semi: record(s.semi ?? {}, task.kind, o === right) }))
  }
  const go = (m: number) => { setMode(m); history.reset(next(m, task)) }
  const forward = () => history.forward(() => next(mode, task))
  useKeys(k => {
    const o = options[Number(k) - 1]
    if (o) choose(o)
    else if (k === 'ArrowLeft') history.back()
    else if (k === 'ArrowRight' || chosen && k === 'Enter') forward()
  })

  return (
    <>
      <div className="row modes">
        {modes.map((m, i) => <button key={m.name} className={i === mode ? 'chosen' : ''} onClick={() => go(i)}>{m.name}</button>)}
        <Rules of="semi" />
      </div>
      <section className="panel" key={history.i}>
        <div className="meta"><span>Halbkreisflugregel · {kinds[task.kind]}</span><span>VFR, Österreich</span></div>
        <h2>{en(task.question)}</h2>
        <div className="figure"><HalbkreisSzene {...(chosen ? task.solved : task.given)} solved={!!chosen} /></div>
        {options.map((o, i) => (
          <button key={o} className={`option ${chosen ? o === right ? 'right' : o === chosen ? 'wrong' : '' : ''}`} disabled={!!chosen} onClick={() => choose(o)}>
            <kbd>{i + 1}</kbd>{en(o)}
          </button>
        ))}
        {chosen && (
          <div className="explain">
            <p className={chosen === right ? 'pass' : 'fail'}>{chosen === right ? 'Richtig.' : `Falsch. Richtig ist: ${right}.`}</p>
            <p className="tip">{en(task.rule)}</p>
          </div>
        )}
        <Nav first={history.i === 0} done={!!chosen} focus back={history.back} forward={forward} />
      </section>
      <table>
        <tbody>
          {modes[0].kinds.map(k => {
            const r = log[k] ?? []
            return <tr key={k}><td>{kinds[k]}</td><td>{r.length ? `${r.filter(Boolean).length} von ${r.length} richtig` : 'noch nicht geübt'}</td></tr>
          })}
        </tbody>
      </table>
    </>
  )
}
