import { en } from '../en'
import { useState } from 'react'
import type { Ctx } from '../App'
import { questions, chapters, subjectName } from '../data'
import { questionFor } from '../coverage'
import { answer, learned, unlearned, pick, withOptions, Shuffled } from '../store'
import { QuestionCard } from './QuestionCard'
import { Nav, past, usePast } from './history'
import { useKeys } from './useKeys'

const ROUND = 15

export function Training({ state, update, subject, open, licence }: Ctx) {
  const make = () => pick(unlearned(questions.filter(q => (subject === 'all' || q.s === subject) && questionFor(q, licence)), state), state, ROUND).map(withOptions)
  const key = `train:${subject}:${licence}`
  // Früher Beantwortetes liegt vor der neuen Runde, erreichbar mit „Zurück“
  const [old] = useState(() => past<{ q: Shuffled; chosen: string }>(key))
  const [start, setStart] = useState(old.length)
  const [round, setRound] = useState(() => [...old.map(e => e.q), ...make()])
  const [i, setI] = useState(old.length)
  const [answers, setAnswers] = useState<Record<number, string>>(() => Object.fromEntries(old.map((e, n) => [n, e.chosen])))
  usePast(key, round.map((x, n) => ({ q: x, chosen: answers[n] })), e => !!e.chosen)
  const q = round[i]
  const chosen: string | undefined = answers[i]
  const score = round.filter((x, n) => n >= start && answers[n] === x.a[0]).length

  const choose = (o: string) => {
    if (chosen || !q) return
    setAnswers({ ...answers, [i]: o })
    update(s => answer(s, q.id, o === q.a[0]))
  }
  const next = () => setI(i + 1)
  const back = () => setI(Math.max(i - 1, 0))
  const restart = () => { setRound([...round, ...make()]); setStart(round.length); setI(round.length) }

  useKeys(k => {
    if (k === 'ArrowLeft') return back()
    if (!q) return
    const o = q.options[Number(k) - 1]
    if (o) choose(o)
    else if (k === 'ArrowRight' || chosen && (k === 'Enter' || k === ' ')) next()
  })

  if (!round.length) return <section className="panel center" data-novoice><p>{subjectName(subject)}: Für diese Auswahl gibt es keine Fragen.</p></section>

  if (!q) return (
    <section className="panel center">
      <h1>{score} / {round.length - start}</h1>
      <p>Runde fertig: {subjectName(subject)}</p>
      <div className="row mid">
        <button onClick={back}>Zurück</button>
        <button className="primary" onClick={restart}>Nächste Runde</button>
      </div>
    </section>
  )

  const chapter = chapters.find(c => c.steps.some(x => 'quiz' in x && x.quiz === q.id))
  return (
    <section className="panel" key={i}>
      <div className="meta"><span>{q.s} · {q.t}</span><span>{i < start ? 'Früher beantwortet' : `${i - start + 1} / ${round.length - start}`}</span></div>
      <QuestionCard q={q} chosen={chosen} reveal={!!chosen} onChoose={choose} learned={learned(state, q.id)} />
      {chosen && (
        <div className="explain">
          <p><b>{chosen === q.a[0] ? 'Richtig.' : 'Falsch.'}</b> {en(q.e)}</p>
          {chapter && <button onClick={() => open(chapter.id)}>Zum Kapitel</button>}
        </div>
      )}
      <Nav first={i === 0} done={!!chosen} back={back} forward={next} />
    </section>
  )
}
