import { ChangeEvent } from 'react'
import { VoiceSettings } from '../voice/VoiceSettings'
import type { Ctx } from '../App'
import { questions, cards, subjectName, subjects } from '../data'
import { mastery } from '../store'

export function Stats({ state, update }: Ctx) {
  const download = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify(state)], { type: 'application/json' }))
    a.download = 'pilot-trainer-fortschritt.json'
    a.click()
  }
  const restore = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const s = JSON.parse(await file.text())
      if (!s.progress || !Array.isArray(s.exams)) throw new Error()
      update(() => ({ ...s, done: s.done ?? {}, calc: s.calc ?? {} }))
    } catch { alert('Keine gültige Fortschrittsdatei.') }
    e.target.value = ''
  }
  const rows = [
    ...subjects.map(s => ({ label: `${s.id} ${s.name}`, items: questions.filter(q => q.s === s.id) as { id: string }[] })),
    { label: 'Flugfunk-Karten', items: cards },
  ]
  return (
    <>
      <section className="panel">
        <h2>Fortschritt</h2>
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
        <h2>Prüfungen</h2>
        {!state.exams.length && <p>Noch keine.</p>}
        <ul>{[...state.exams].reverse().map(e =>
          <li key={e.date}>{new Date(e.date).toLocaleString('de-AT')} · {subjectName(e.subject)} · {e.score}/{e.total}</li>)}
        </ul>
      </section>
      <section className="panel">
        <h2>Sicherung</h2>
        <div className="row">
          <button onClick={download}>Exportieren</button>
          <label className="file">Importieren<input type="file" accept=".json" onChange={restore} hidden /></label>
          <button className="bad" data-novoice onClick={() => confirm('Gesamten Fortschritt löschen?') && update(() => ({ progress: {}, exams: [], done: {}, calc: {} }))}>Zurücksetzen</button>
        </div>
      </section>
      <VoiceSettings />
    </>
  )
}
