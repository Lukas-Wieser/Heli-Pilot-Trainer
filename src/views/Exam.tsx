import { en } from '../en'
import { useEffect, useRef, useState } from 'react'
import type { Ctx } from '../App'
import { questions, subjectName } from '../data'
import { questionFor } from '../coverage'
import { answer, shuffle, Shuffled, withOptions } from '../store'
import { QuestionCard } from './QuestionCard'
import { useKeys } from './useKeys'

const SECONDS_PER_QUESTION = 90
const PASS = 0.75

export function Exam({ update, subject, licence }: Ctx) {
  const pool = questions.filter(q => (subject === 'all' || q.s === subject) && questionFor(q, licence))
  const max = Math.min(subject === 'all' ? 40 : 20, pool.length)
  const [exam, setExam] = useState<Shuffled[]>()
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [i, setI] = useState(0)
  const [left, setLeft] = useState(0)
  const [done, setDone] = useState(false)
  const end = useRef(0)

  const start = () => {
    setExam(shuffle(pool).slice(0, max).map(withOptions))
    setAnswers({}); setI(0); setDone(false)
    end.current = Date.now() + max * SECONDS_PER_QUESTION * 1000
    setLeft(max * SECONDS_PER_QUESTION)
  }
  const running = !!exam && !done
  const finish = () => {
    if (!exam || done) return
    setDone(true)
    const score = exam.filter(q => answers[q.id] === q.a[0]).length
    update(s => {
      for (const q of exam) if (answers[q.id]) s = answer(s, q.id, answers[q.id] === q.a[0])
      return { ...s, exams: [...s.exams, { date: Date.now(), subject, score, total: exam.length }] }
    })
  }
  useEffect(() => {
    if (!running) return
    const t = setInterval(() => setLeft(Math.max(0, Math.round((end.current - Date.now()) / 1000))), 500)
    return () => clearInterval(t)
  }, [running])
  useEffect(() => { if (running && left === 0) finish() }, [left])

  useKeys(k => {
    if (!running) return
    const q = exam[i]
    const o = q.options[Number(k) - 1]
    if (o) setAnswers({ ...answers, [q.id]: o })
    else if (k === 'ArrowRight') setI(Math.min(i + 1, exam.length - 1))
    else if (k === 'ArrowLeft') setI(Math.max(i - 1, 0))
  })

  if (!max) return <section className="panel center" data-novoice><p>{subjectName(subject)}: Für diese Auswahl gibt es keine Fragen.</p></section>

  if (!exam) return (
    <section className="panel center" data-novoice>
      <h1>Prüfungssimulation</h1>
      <p>{subjectName(subject)}: {max} Fragen, {Math.round(max * SECONDS_PER_QUESTION / 60)} Minuten, bestanden ab 75 %.</p>
      <button className="primary" onClick={start}>Prüfung starten</button>
    </section>
  )

  if (done) {
    const score = exam.filter(q => answers[q.id] === q.a[0]).length
    const ok = score / exam.length >= PASS
    return (
      <>
        <section className="panel center">
          <h1 className={ok ? 'pass' : 'fail'}>{ok ? 'Bestanden' : 'Nicht bestanden'}</h1>
          <p>{score} / {exam.length} ({Math.round(100 * score / exam.length)} %)</p>
          <button className="primary" onClick={start}>Neue Prüfung</button>
        </section>
        {exam.map(q => (
          <section key={q.id} className="panel">
            <QuestionCard q={q} chosen={answers[q.id]} reveal onChoose={() => {}} />
            <p className="explain">{!answers[q.id] && <b>Nicht beantwortet. </b>}{en(q.e)}</p>
          </section>
        ))}
      </>
    )
  }

  const q = exam[i]
  const answered = Object.keys(answers).length
  return (
    <section className="panel">
      <div className="meta">
        <span>Frage {i + 1} / {exam.length} · {answered} beantwortet</span>
        <span className="timer">{Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</span>
      </div>
      <QuestionCard q={q} chosen={answers[q.id]} reveal={false} onChoose={o => setAnswers({ ...answers, [q.id]: o })} />
      <div className="row">
        <button disabled={i === 0} onClick={() => setI(i - 1)}>Zurück</button>
        <button disabled={i === exam.length - 1} onClick={() => setI(i + 1)}>Weiter</button>
        <button className="primary" onClick={finish}>Abgeben</button>
      </div>
    </section>
  )
}
