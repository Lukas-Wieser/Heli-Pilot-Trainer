import { useEffect, useRef, useState } from 'react'
import { browserSpeaker, germanVoices, Speaker } from './engines'
import { CHANGED, loadVoiceSettings, readAnswers, saveReadAnswers, saveVoiceSettings, VoiceSettings as Settings } from './settings'
import { download, isDownloaded, isDownloading, STYLES, supertonicSpeaker } from './supertonic/speaker'
import { Status } from './Status'
import { MIX } from './supertonic/mix'

const SAMPLE = 'Die Wolkenbasis liegt bei ca. 3200 ft. Was bedeutet das für deinen Flug?'

export function createSpeaker(s: Settings, status: (t: string) => void): Speaker {
  return s.engine === 'supertonic' ? supertonicSpeaker(s.style, status, s.browserVoice) : browserSpeaker(s.browserVoice)
}

export function VoiceSettings() {
  const [settings, setSettings] = useState(loadVoiceSettings)
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [status, setStatus] = useState('')
  const speaker = useRef<Speaker>(undefined)
  const [downloaded, setDownloaded] = useState<boolean>()
  const [loading, setLoading] = useState(false)
  const [answers, setAnswers] = useState(readAnswers)
  const load = async () => {
    setLoading(true)
    try {
      await download(setStatus)
      setDownloaded(true); setStatus('')
    } catch (e) {
      console.error(e)
      setStatus('Download fehlgeschlagen. Bitte Internetverbindung prüfen und erneut versuchen.')
    }
    setLoading(false)
  }
  useEffect(() => {
    // die Sprachleiste kann die Stimme ebenfalls ändern und laden
    const sync = () => {
      setSettings(loadVoiceSettings())
      if (isDownloading()) void load()
    }
    window.addEventListener(CHANGED, sync)
    return () => window.removeEventListener(CHANGED, sync)
  }, [])
  useEffect(() => {
    if (isDownloading()) void load()
    else isDownloaded().then(setDownloaded, () => setDownloaded(false))
  }, [])
  const missing = settings.engine === 'supertonic' && !downloaded
  const change = (patch: Partial<Settings>) => {
    speaker.current?.stop()
    setStatus('')
    const next = { ...settings, ...patch }
    setSettings(next); saveVoiceSettings(next)
  }
  useEffect(() => {
    if (!('speechSynthesis' in window)) return
    const update = () => setVoices(germanVoices())
    update()
    speechSynthesis.addEventListener?.('voiceschanged', update)
    return () => { speechSynthesis.removeEventListener?.('voiceschanged', update); speaker.current?.stop() }
  }, [])
  const test = () => {
    speaker.current?.stop()
    speaker.current = createSpeaker(settings, setStatus)
    speaker.current.say([SAMPLE], () => setStatus(''))
  }

  return (
    <section className="panel">
      <h2>Stimme</h2>
      <div className="row">
        <select data-novoice value={settings.engine} onChange={e => change({ engine: e.target.value as Settings['engine'] })}>
          <option value="browser">Browser-Stimme</option>
          <option value="supertonic">Natürliche Stimme (Supertonic 3, lokal)</option>
        </select>
        {settings.engine === 'browser'
          ? <select data-novoice value={settings.browserVoice} onChange={e => change({ browserVoice: e.target.value })}>
              <option value="">Automatisch (beste verfügbare)</option>
              {voices.map(v => <option key={v.name} value={v.name}>{v.name}</option>)}
            </select>
          : <select data-novoice value={settings.style} onChange={e => change({ style: e.target.value })}>
              <option value={MIX.id}>{MIX.label}</option>
              {STYLES.map(s => <option key={s} value={s}>{s.startsWith('F') ? 'Frau' : 'Mann'} {s.slice(1)}</option>)}
            </select>}
        {missing && downloaded === false && <button onClick={load} disabled={loading}>{loading ? 'Lädt …' : 'Stimme herunterladen (ca. 380 MB)'}</button>}
        <button onClick={test} disabled={missing}>Probe hören</button>
      </div>
      <p><small>{settings.engine === 'supertonic'
        ? downloaded
          ? '✓ Heruntergeladen und auf diesem Gerät gespeichert. Die Stimme ist KI-erzeugt.'
          : 'Wird erst nach Klick auf „Stimme herunterladen“ von Hugging Face geladen. Die Stimme ist KI-erzeugt. Bis dahin liest die Browser-Stimme vor. Am besten in Chrome oder Edge.'
        : 'Die Stimmen mit „Natural“ in Microsoft Edge klingen deutlich besser, brauchen aber Internet.'}</small></p>
      <label>
        <input type="checkbox" checked={answers} onChange={e => { saveReadAnswers(e.target.checked); setAnswers(e.target.checked) }} />
        {' '}Bei Fragen auch die Antworten vorlesen
      </label>
      {status && <p><Status text={status} /></p>}
    </section>
  )
}
