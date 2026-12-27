import type { Ctx } from '../App'
import { pathChapters, subjectName, trainerRules } from '../data'
import { coverage, levels, percent } from '../coverage'
import { en } from '../en'

const chapterOf = (nr: number) => pathChapters.find(c => c.steps.some(s => 'card' in s && s.card.nr === nr))
const cardTitle = new Map([...pathChapters.flatMap(c => c.steps.flatMap(s => 'card' in s ? [s.card] : [])), ...Object.values(trainerRules).flatMap(r => r.cards)].map(c => [c.nr, c.title]))

export function Coverage({ open }: Ctx) {
  const all = coverage.flatMap(s => s.topics)
  return (
    <>
      <section className="panel" data-novoice>
        <h2>Abdeckung des Prüfungsstoffs: {percent(all)} %</h2>
        <div className="bar"><i style={{ width: `${percent(all)}%` }} /></div>
        <p>{levels.map(([sign, name], i) => `${sign} ${name}: ${all.filter(t => t.level === i).length}`).reverse().join(' · ')}</p>
        <p className="fact open">⚠ Vorläufig: Themengliederung und Bewertung sind KI-erstellt und noch nicht Punkt für Punkt mit dem EASA-Syllabus abgeglichen. CPL(H) und ATPL(H) sind noch nicht getrennt. Bewertet wird je Thema, nicht je Lernziel, daher ist der Wert eher zu hoch als zu niedrig.</p>
      </section>
      {coverage.map(s => (
        <details key={s.s} className="panel coverage" data-novoice>
          <summary><span><b>{s.s}</b> {subjectName(s.s)}</span><b>{percent(s.topics)} %</b></summary>
          <div className="bar"><i style={{ width: `${percent(s.topics)}%` }} /></div>
          <ul>
            {s.topics.map(t => (
              <li key={t.t}>
                <span title={levels[t.level][1]} aria-label={levels[t.level][1]}>{levels[t.level][0]}</span>
                <div>{t.t}
                  {t.k.length > 0 && <div>{t.k.map(nr => { const c = chapterOf(nr); return <button key={nr} disabled={!c} title={en(cardTitle.get(nr) ?? '') as string} onClick={() => open(c!.id)}>K-{nr}</button> })}</div>}
                </div>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </>
  )
}
