import { en } from '../en'
import { useMemo, useState, type ReactNode } from 'react'
import type { Ctx } from '../App'
import { chapters, pathChapters, questions, subjectName, CLOUD_QUIZ } from '../data'
import { illustrations } from '../illustrations'
import { Bildnachweis } from '../illustrations-wolken'
import { answer, cardLearned, learned, shuffle, withOptions } from '../store'
import { Fact } from '../facts'
import { licencesOf, stepFor } from '../coverage'
import type { InfoCard, Step } from '../types'
import { Peilscheibe } from './Peilscheibe'
import { Learned } from './Learned'
import { Nr } from './Nr'
import { Rules } from './Rules'
import { QuestionCard } from './QuestionCard'
import { useKeys } from './useKeys'

export function ChapterView({ state, update, open, go, showModel, chapter: id, licence }: Ctx) {
  const full = chapters.find(c => c.id === id)!
  // Nur der Stoff der gewählten Lizenz; hat das Kapitel dafür nichts, alles zeigen
  const own = full.steps.filter(x => stepFor(x, licence))
  const chapter = own.length ? { ...full, steps: own } : full
  const trainer = id === CLOUD_QUIZ
  // Gelernte Karten und richtig beantwortete Fragen nicht nochmal; ist nichts offen, alles zur Wiederholung
  const [open_] = useState(() => {
    const rest = chapter.steps.filter(x => 'card' in x
      ? !cardLearned(state, chapter.steps, x.card.title)
      : !state.progress[x.quiz]?.box)
    const start = rest.length ? rest : chapter.steps
    return chapter.shuffle ? shuffle(start) : start
  })
  const [steps, setSteps] = useState<Step[]>(open_)
  const [all, setAll] = useState(open_.length === chapter.steps.length)
  const [i, setI] = useState(0)
  const [chosen, setChosen] = useState<Record<number, string>>({})
  const [peek, setPeek] = useState<InfoCard>()
  const [zoom, setZoom] = useState<ReactNode>()
  const step = steps[i]
  // Antworten je Position nur einmal mischen
  const quiz = useMemo(() => step && 'quiz' in step ? withOptions(questions.find(q => q.id === step.quiz)!) : undefined, [i, all]) // nicht neu mischen, wenn steps wächst
  const picked = chosen[i]
  // Übersprungene Fragen: in diesem Durchgang an keiner Stelle beantwortet
  const answered = new Set(steps.flatMap((x, j) => 'quiz' in x && chosen[j] ? [x.quiz] : []))
  const skipped = new Set(steps.flatMap(x => 'quiz' in x && !answered.has(x.quiz) ? [x.quiz] : [])).size

  const move = (n: number) => { setI(n); window.scrollTo(0, 0) }
  const forward = () => {
    if (peek) return setPeek(undefined)
    // Mit übersprungenen Fragen gilt das Kapitel noch nicht als geschafft
    if (i === steps.length - 1 && !skipped && chapter.steps.length === full.steps.length) update(s => ({ ...s, done: { ...s.done, [chapter.id]: Date.now() } }))
    move(i + 1)
  }
  const choose = (o: string) => {
    if (!quiz || picked) return
    const ok = o === quiz.a[0]
    setChosen({ ...chosen, [i]: o })
    update(s => answer(s, quiz.id, ok))
    if (!ok) setSteps([...steps, step]) // falsch beantwortet: am Ende nochmal
  }
  // Karte zur Frage, auch wenn sie als gelernt übersprungen wurde
  const cardBefore = () => {
    if (!step || !('quiz' in step)) return undefined
    const before = chapter.steps.slice(0, chapter.steps.findIndex(x => 'quiz' in x && x.quiz === step.quiz))
    return before.flatMap(x => 'card' in x ? [x.card] : []).pop()
  }
  const showAll = () => { setSteps(chapter.shuffle ? shuffle(chapter.steps) : chapter.steps); setAll(true); setChosen({}); setPeek(undefined); move(0) }

  useKeys(k => {
    const o = quiz?.options[Number(k) - 1]
    if (o) choose(o)
    else if (step && (k === 'ArrowRight' || k === 'Enter')) forward()
    else if (k === 'ArrowLeft' && i > 0 && !peek) move(i - 1)
  })

  if (!step) {
    const next = pathChapters.slice(pathChapters.indexOf(full) + 1).find(c => c.steps.some(x => stepFor(x, licence)))
    return (
      <section className="panel center">
        <h1>{trainer ? 'Quiz' : 'Kapitel'} {skipped ? 'durchgesehen' : 'geschafft'}</h1>
        <p>{en(chapter.title)}</p>
        {skipped > 0 && <p>{skipped === 1 ? '1 Frage übersprungen, sie kommt' : `${skipped} Fragen übersprungen, sie kommen`} beim nächsten Mal wieder.</p>}
        <div className="row mid">
          {trainer ? <button className="primary" onClick={showAll}>Nochmal von vorne</button> : <button onClick={() => go('learn')}>Zum Lernpfad</button>}
          {!trainer && next && <button className="primary" onClick={() => open(next.id)}>Nächstes: {en(next.title)}</button>}
        </div>
      </section>
    )
  }

  return (
    <>
      <div className="meta">{trainer ? <Rules of="clouds" /> : <button onClick={() => go('learn')}>← Lernpfad</button>}<span>{subjectName(chapter.s)} · {en(chapter.title)}</span>{!all && <button onClick={showAll}>{chapter.shuffle ? 'Alle Fragen zeigen' : 'Gelernte Karten auch zeigen'}</button>}</div>
      <div className="bar"><i style={{ width: `${100 * i / steps.length}%` }} /></div>
      <section className={`panel ${quiz ? 'quiz' : ''}`} key={i}>
        {peek || 'card' in step ? <Lesson chapterId={chapter.id} known={cardLearned(state, chapter.steps, (peek ?? (step as { card: InfoCard }).card).title)} card={peek ?? (step as { card: InfoCard }).card} zoom={setZoom} showModel={showModel} go={go} open={open} /> : quiz && (
          <>
            <span className="badge">Kurz abgefragt</span>
            <QuestionCard q={quiz} chosen={picked} reveal={!!picked} onChoose={choose} learned={learned(state, quiz.id)} />
            {picked && <p className="explain"><b>{picked === quiz.a[0] ? 'Richtig.' : 'Falsch. Die Frage kommt am Ende nochmal.'}</b> {en(quiz.e)}</p>}
            {picked && picked !== quiz.a[0] && cardBefore() && <button onClick={() => { setPeek(cardBefore()); window.scrollTo(0, 0) }}>Karte nochmal ansehen</button>}
          </>
        )}
        <div className="row spread">
          <button disabled={i === 0 || !!peek} onClick={() => move(i - 1)}>Zurück</button>
          <button className="primary" onClick={forward}>{peek ? 'Zurück zur Frage' : 'Weiter'}</button>
        </div>
      </section>
      {zoom && <button className="zoom" aria-label="Vergrößerung schließen" onClick={() => setZoom(undefined)}>{zoom}</button>}
    </>
  )
}

function Lesson({ known, chapterId, card, zoom, showModel, go, open }: { known: boolean; go: Ctx['go']; open: Ctx['open']; chapterId: string; card: InfoCard; zoom: (bild: ReactNode) => void; showModel: Ctx['showModel'] }) {
  return (
    <>
      {known && <Learned />}
      <Info card={card} zoom={zoom} />
      {card.model && <button onClick={() => showModel(card.model!)}>Im 3D-Modell ansehen</button>}
      {card.trainer === 'wolken' ? <button onClick={() => open(CLOUD_QUIZ)}>Wolken-Trainer starten</button>
        : card.trainer && <button onClick={() => go(card.trainer === 'qcodes' ? 'qcodes' : 'semi')}>{card.trainer === 'qcodes' ? 'Q-Gruppen-Trainer starten' : 'Halbkreisflug-Trainer starten'}</button>}
      <Fact id={`kap:${chapterId}:${card.title}`} item={card} what="Stichpunkte" />
      {card.text && <Fact id={`txt:${chapterId}:${card.title}`} item={{ q: card.title, a: card.text }} what="Erklärtext" />}
    </>
  )
}

export function Info({ card, zoom }: { card: InfoCard; zoom: (bild: ReactNode) => void }) {
  return (
    <>
      <Nr of={`K-${card.nr}`} />
      {licencesOf(card.nr).map(l => <span key={l} className="lizenzen">{l}(H)</span>)}
      <h1>{en(card.title)}</h1>
      {card.fig === 'peilung' ? <Peilscheibe /> : card.fig && <div className="figure illu" onClick={() => zoom(illustrations[card.fig!])}>{illustrations[card.fig]}</div>}
      {card.text && <p className="lead">{en(card.text)}</p>}
      <ul className="points">{card.points.map(p => <li key={p}>{en(p)}</li>)}</ul>
      {card.tip && <p className="tip">{en(card.tip)}</p>}
      {card.fig === 'wolken-typen' && <Bildnachweis />}
    </>
  )
}
