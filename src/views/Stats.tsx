import type { Ctx } from '../App'
import { questions, cards, subjectName, subjects } from '../data'
import { mastery } from '../store'

export function Stats({ state }: Ctx) {
  const rows = [
    ...subjects.map(s => ({ label: `${s.id} ${s.name}`, items: questions.filter(q => q.s === s.id) as { id: string }[] })),
    { label: 'Flugfunk-Karten', items: cards },
  ]
  return (
    <>
      <section className="panel">
        <h2 data-novoice>Fortschritt</h2>
        <table>
          <thead><tr><th>Fach</th><th>Richtig</th><th>Falsch</th><th>Sitzt</th></tr></thead>
          <tbody>{rows.map(r => (
            <tr key={r.label}>
              <td>{r.label}</td>
              <td>{r.items.reduce((n, q) => n + (state.progress[q.id]?.right ?? 0), 0)}</td>
              <td>{r.items.reduce((n, q) => n + (state.progress[q.id]?.wrong ?? 0), 0)}</td>
              <td>{mastery(r.items, state)} %</td>
            </tr>
          ))}</tbody>
        </table>
      </section>
      <section className="panel">
        <h2 data-novoice>Prüfungen</h2>
        {!state.exams.length && <p>Noch keine.</p>}
        <ul>{[...state.exams].reverse().map(e =>
          <li key={e.date}>{new Date(e.date).toLocaleString('de-AT')} · {subjectName(e.subject)} · {e.score}/{e.total}</li>)}
        </ul>
      </section>
    </>
  )
}
