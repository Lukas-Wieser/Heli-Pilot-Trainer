import { en } from '../en'
import { useState } from 'react'
import type { Ctx } from '../App'
import { chapters, questions, cards, subjectName } from '../data'
import { answer, learned, shuffle, weakest, weakness, withOptions, Shuffled, State } from '../store'
import type { Chapter } from '../types'
import { questionFor, type Filter } from '../coverage'
import { QuestionCard } from './QuestionCard'
import { Nav } from './history'
import { useKeys } from './useKeys'

const has = (c: Chapter, id: string) => c.steps.some(x => 'quiz' in x && x.quiz === id)

/** Kapitel mit Schwächen, schwächstes zuerst. */
function weakChapters(state: State, licence: Filter) {
  return chapters
    .map(c => {
      const ids = c.steps.flatMap(x => 'quiz' in x ? [x.quiz] : []).filter(id => questions.some(q => q.id === id && questionFor(q, licence)))
      const weak = ids.filter(id => weakness(state.progress[id]) > 0)
      return { c, weak: weak.length, score: weak.reduce((n, id) => n + weakness(state.progress[id]), 0) }
    })
    .filter(x => x.weak > 0)
    .sort((a, b) => b.score - a.score)
}

/** Die schwächsten Fragen, aufgefüllt mit unsicheren Fragen aus denselben Kapiteln. */
function drillSet(state: State, licence: Filter, chapter?: Chapter): Shuffled[] {
  const own = questions.filter(q => questionFor(q, licence))
  const pool = own.filter(q => !chapter || has(chapter, q.id))
  const weak = weakest(pool, state).slice(0, 10)
  const near = shuffle(own.filter(q =>
    !weak.includes(q) && (state.progress[q.id]?.box ?? 0) < 3 && weak.some(w => chapters.some(c => has(c, w.id) && has(c, q.id)))))
  return shuffle([...weak, ...near.slice(0, Math.max(0, 8 - weak.length))]).map(withOptions)
}

export function Weak({ state, update, open, licence }: Ctx) {
  const [drill, setDrill] = useState<(Shuffled & { chosen?: string })[]>()
  const [i, setI] = useState(0)
  const q = drill?.[i]
  const chosen = q?.chosen

  const start = (c?: Chapter) => { setDrill(drillSet(state, licence, c)); setI(0) }
  const choose = (o: string) => {
    if (!q || chosen) return
    const ok = o === q.a[0]
    const next = drill!.map((x, n) => n === i ? { ...x, chosen: o } : x)
    update(s => answer(s, q.id, ok))
    // Falsch: die Frage kommt nach drei weiteren noch einmal
    if (!ok) next.splice(i + 4, 0, withOptions(q)) // q trägt noch keine Antwort
    setDrill(next)
  }
  const next = () => setI(i + 1)
  const back = () => setI(Math.max(i - 1, 0))
  useKeys(k => {
    const o = q?.options[Number(k) - 1]
    if (o) choose(o)
    else if (q && k === 'ArrowLeft') back()
    else if (q && (k === 'ArrowRight' || chosen && k === 'Enter')) next()
  })

  if (q) {
    const chapter = chapters.find(c => has(c, q.id))
    return (
      <section className="panel quiz" key={i}>
        <div className="meta"><span>{subjectName(q.s)} · {q.t}</span><span>{i + 1} / {drill!.length}</span></div>
        <QuestionCard q={q} chosen={chosen} reveal={!!chosen} onChoose={choose} learned={learned(state, q.id)} />
        {chosen && (
          <div className="explain">
            <p><b>{chosen === q.a[0] ? 'Richtig.' : 'Falsch. Kommt gleich nochmal.'}</b> {en(q.e)}</p>
            {chosen !== q.a[0] && chapter && <button onClick={() => open(chapter.id)}>Kapitel wiederholen</button>}
          </div>
        )}
        <Nav first={i === 0} done={!!chosen} back={back} forward={next} />
      </section>
    )
  }

  const list = weakChapters(state, licence)
  const radio = weakest(cards, state)
  return (
    <>
      <section className="panel" data-novoice>
        <h1>Deine Schwachstellen</h1>
        {drill && <p><b>Runde fertig.</b></p>}
        {!list.length && !radio.length && <p>Noch keine. Sobald du eine Frage falsch beantwortest, taucht sie hier auf.</p>}
        {!!list.length && <>
          <p>Eine Frage gilt als schwach, bis du sie mehrmals hintereinander richtig hast.</p>
          <button className="primary" onClick={() => start()}>Schwächen gezielt üben</button>
        </>}
      </section>
      {list.map(({ c, weak }) => (
        <section key={c.id} className="panel" data-novoice>
          <div className="meta"><span>{subjectName(c.s)}</span><span>{weak} schwache {weak === 1 ? 'Frage' : 'Fragen'}</span></div>
          <h2>{en(c.title)}</h2>
          <div className="row">
            <button onClick={() => open(c.id)}>Karten wiederholen</button>
            <button onClick={() => start(c)}>Nur dieses Kapitel üben</button>
          </div>
        </section>
      ))}
      {!!radio.length && (
        <section className="panel" data-novoice>
          <h2>Flugfunk ({radio.length})</h2>
          <ul>{radio.slice(0, 10).map(c => <li key={c.id}>{en(c.q)}</li>)}</ul>
        </section>
      )}
    </>
  )
}
