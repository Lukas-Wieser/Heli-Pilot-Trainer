import { ChangeEvent, useState } from 'react'
import { getTheme, setTheme, Theme } from '../theme'
import { VoiceSettings } from '../voice/VoiceSettings'
import { empty } from '../store'
import { replaced } from '../sync/merge'
import { SyncSettings } from '../sync/SyncSettings'
import type { Ctx } from '../App'

const themes: [Theme, string][] = [['dark', 'Dunkel'], ['light', 'Hell'], ['system', 'Wie das Gerät']]

export function Settings({ state, update, showWelcome, showNews, sync }: Ctx) {
  const [theme, choose] = useState(getTheme)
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
      update(() => replaced({ ...s, done: s.done ?? {}, calc: s.calc ?? {} }, Date.now()))
    } catch { alert('Keine gültige Fortschrittsdatei.') }
    e.target.value = ''
  }
  return (
    <>
      <section className="panel modes">
        <h2 data-novoice>Darstellung</h2>
        <div className="row">
          {themes.map(([t, label]) => <button key={t} className={t === theme ? 'chosen' : ''} aria-pressed={t === theme} onClick={() => { setTheme(t); choose(t) }}>{label}</button>)}
        </div>
      </section>
      <VoiceSettings />
      <section className="panel">
        <h2 data-novoice>Begrüßung</h2>
        <div className="row">
          <button onClick={showWelcome}>Willkommensfenster anzeigen</button>
          <button onClick={showNews}>Neu in der App</button>
        </div>
      </section>
      <SyncSettings sync={sync} />
      <section className="panel">
        <h2 data-novoice>Sicherung</h2>
        <div className="row">
          <button onClick={download}>Exportieren</button>
          <label className="file">Importieren<input type="file" accept=".json" onChange={restore} hidden /></label>
          <button className="bad" data-novoice onClick={() => confirm('Gesamten Fortschritt löschen?') && update(() => ({ ...empty(), reset: Date.now() }))}>Zurücksetzen</button>
        </div>
      </section>
    </>
  )
}
