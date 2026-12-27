import type { Ctx } from '../App'
import { pathChapters, subjectName, trainerRules } from '../data'
import { coverage, levels, licences, percent, topicsOf, type Licence, type Topic } from '../coverage'
import { useStored } from './useStored'
import { en } from '../en'

const chapterOf = (nr: number) => pathChapters.find(c => c.steps.some(s => 'card' in s && s.card.nr === nr))
const cardTitle = new Map([...pathChapters.flatMap(c => c.steps.flatMap(s => 'card' in s ? [s.card] : [])), ...Object.values(trainerRules).flatMap(r => r.cards)].map(c => [c.nr, c.title]))

export function Coverage({ open, licence }: Ctx) {
  const [shown, setShown] = useStored('abdeckung', licence === 'all' ? 'CPL' : licence, licences as unknown as string[])
  const l = shown as Licence
  const all = coverage.flatMap(s => topicsOf(s, l))
  const item = (t: Topic) => (
    <li key={t.c ?? t.t}>
      <span title={levels[t.level][1]} aria-label={levels[t.level][1]}>{levels[t.level][0]}</span>
      <div>{t.c && <small>{t.c} </small>}{t.t}
        {t.k.length > 0 && <div>{t.k.map(nr => { const c = chapterOf(nr); return <button key={nr} disabled={!c} title={en(cardTitle.get(nr) ?? '') as string} onClick={() => open(c!.id)}>K-{nr}</button> })}</div>}
      </div>
    </li>
  )
  return (
    <>
      <section className="panel" data-novoice>
        <h2>Abdeckung des Prüfungsstoffs</h2>
        <table className="vergleich">
          <thead><tr><th>Fach</th>{licences.map(x => <th key={x}>{x}</th>)}</tr></thead>
          <tbody>
            <tr><th>Gesamt</th>{licences.map(x => <th key={x}>{percent(coverage, x)}&nbsp;%</th>)}</tr>
            {coverage.map(s => <tr key={s.s}><td>{s.s} {subjectName(s.s)}</td>{licences.map(x => <td key={x}>{topicsOf(s, x).length ? `${percent([s], x)}\u00a0%` : '–'}</td>)}</tr>)}
          </tbody>
        </table>
        <p className="fact open">CPL(H) und ATPL(H): Lernziele laut EASA-Syllabus (ED Decision 2020/018/R), ATPL einschließlich IR, gewichtet nach Zahl der Lernziele. PPL(H): Themen laut AMC1 FCL.210, FCL.215. Die Stufe je Thema ist eine Einschätzung der KI, keine amtliche Prüfung. Die Werte je Lizenz messen an verschieden tiefen Anforderungen.</p>
      </section>
      <div className="row licence" role="group" aria-label="Themenliste für">
        <span>Themenliste:</span>
        {licences.map(x => <button key={x} className={x === l ? 'primary' : ''} aria-pressed={x === l} onClick={() => setShown(x)}>{x}(H)</button>)}
      </div>
      <p data-novoice>{levels.map(([sign, name], i) => `${sign} ${name}: ${all.filter(t => t.level === i).length}`).reverse().join(' · ')}</p>
      {coverage.map(s => {
        const topics = topicsOf(s, l)
        if (!topics.length) return null
        const groups = [...new Set(topics.map(t => t.g ?? ''))]
        return (
          <details key={s.s} className="panel coverage" data-novoice>
            <summary><span><b>{s.s}</b> {subjectName(s.s)}</span><b>{percent([s], l)} %</b></summary>
            <div className="bar"><i style={{ width: `${percent([s], l)}%` }} /></div>
            {groups.map(g => <div key={g}>{g && <h3>{g}</h3>}<ul>{topics.filter(t => (t.g ?? '') === g).map(item)}</ul></div>)}
          </details>
        )
      })}
    </>
  )
}
