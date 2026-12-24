import { ChangeEvent } from 'react'
import { VoiceSettings } from '../voice/VoiceSettings'
import type { Ctx } from '../App'

export function Settings({ state, update, showWelcome }: Ctx) {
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
  return (
    <>
      <VoiceSettings />
      <section className="panel">
        <h2>App am Handy</h2>
        <div className="row"><button onClick={showWelcome}>Installationsanleitung anzeigen</button></div>
      </section>
      <section className="panel">
        <h2>Sicherung</h2>
        <div className="row">
          <button onClick={download}>Exportieren</button>
          <label className="file">Importieren<input type="file" accept=".json" onChange={restore} hidden /></label>
          <button className="bad" data-novoice onClick={() => confirm('Gesamten Fortschritt löschen?') && update(() => ({ progress: {}, exams: [], done: {}, calc: {} }))}>Zurücksetzen</button>
        </div>
      </section>
    </>
  )
}
