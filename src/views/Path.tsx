import { en } from '../en'
import type { Ctx } from '../App'
import { chapters, questions, subjects, cloud } from '../data'
import { illustrations } from '../illustrations'
import { learned, weakest } from '../store'

const featured = ['050', '082']

export function Path({ state, open, go }: Ctx) {
  const weak = weakest(questions, state).length
  const ordered = [...subjects].sort((a, b) => Number(featured.includes(b.id)) - Number(featured.includes(a.id)))
  const next = chapters.filter(c => !c.short).find(c => !state.done[c.id])
  return (
    <>
      <section className="hero">
        <div>
          <h1>Dein Lernpfad</h1>
          <p>Lesen, verstehen, gleich abfragen. {Object.keys(state.done).length} von {chapters.length} Kapiteln geschafft.</p>
          {next && <button className="primary" onClick={() => open(next.id)}>Weiter mit: {en(next.title)}</button>}
          {weak > 0 && <button onClick={() => go('weak')}>{weak} Schwachstellen üben</button>}
        </div>
      </section>
      {ordered.map(s => (
        <section key={s.id} className="subject">
          <h2><span className="code">{s.id}</span> {s.name}</h2>
          <div className="grid">
            {chapters.filter(c => c.s === s.id).map((c, n) => {
              const fig = c.steps.flatMap(x => 'card' in x && x.card.fig ? [x.card.fig] : [])[0]
              const photo = c.shuffle && 'cumulus'
              const quizzes = c.steps.filter(x => 'quiz' in x).length
              const known = c.steps.filter(x => 'card' in x
                ? state.done[c.id] || state.seen?.[`${c.id}:${x.card.title}`]
                : learned(state, x.quiz)).length
              return (
                <button key={c.id} className={`tile ${state.done[c.id] ? 'done' : ''}`} onClick={() => open(c.id)}>
                  {photo ? <img src={cloud(photo)} alt="" /> : fig && <span className="vorschau" aria-hidden="true">{illustrations[fig]}</span>}
                  <span className="code">Kapitel {n + 1}{c.short && ' · Kurzfassung'}{state.done[c.id] ? ' · ✓' : ''}</span>
                  <strong>{en(c.title)}</strong>
                  <small>{c.steps.length > quizzes && `${c.steps.length - quizzes} Karten · `}{quizzes} Fragen</small>
                  {known > 0 && <span className="learned">✓ {known} von {c.steps.length} gelernt</span>}
                </button>
              )
            })}
          </div>
        </section>
      ))}
    </>
  )
}
