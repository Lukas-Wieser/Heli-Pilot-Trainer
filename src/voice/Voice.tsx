import { useEffect, useRef, useState } from 'react'
import { $$, buttons as screenButtons, choose, label, options as screenOptions, readable, dictationField, dictate, select as screenSelect, enterValue, valueInput } from '../ui/screen'
import { parseBearing, parseDuration, parseNumber } from '../calc/parse'
import { parse } from './commands'
import { browserListener } from './engines'
import { loadVoiceSettings, readAnswers, saveVoiceSettings, voiceChosen } from './settings'
import { Status } from './Status'
import { download, isDownloaded } from './supertonic/speaker'
import { createSpeaker } from './VoiceSettings'

// „Nicht laden“ gilt bis zum Neuladen der Seite
let declined = false

const HELP = 'Antworte mit dem Inhalt oder mit eins bis vier. Weiter, zurück, nochmal, stopp. Sag den Namen eines Knopfs, eines Menüpunkts oder Kapitels. Fach und Name wählt ein Fach. Sprache aus beendet.'

export function Voice() {
  const [on, setOn] = useState(false)
  const [status, setStatus] = useState('')
  const [pack, setPack] = useState<() => Promise<boolean>>()
  const [loading, setLoading] = useState(false)
  const [reading, setReading] = useState(false)
  const stopReading = useRef(() => {})
  const loadPack = async () => {
    setLoading(true)
    const ok = await pack!().catch(() => false)
    setLoading(false); setPack(undefined)
    setStatus(ok ? '✓ Sprachpaket geladen' : 'Sprachpaket konnte nicht geladen werden.')
  }

  useEffect(() => {
    if (!on) return
    const speaker = createSpeaker(loadVoiceSettings(), t => setStatus(t))
    let speaking = false
    let spoken = new Set<string>()
    let panel = document.querySelector('main .panel')
    let timer = 0

    const listener = browserListener({
      onPhrases: phrases => { if (!speaking) execute(phrases) },
      onError: setStatus,
      onDownloadable: install => { if (!declined) setPack(() => install) },
    })
    const talking = (v: boolean) => { speaking = v; setReading(v) }
    const listening = () => {
      talking(false)
      setStatus(listener ? '🎤 hört zu' : 'Nur Vorlesen: dieser Browser erkennt keine Sprache.')
      listener?.start()
    }
    const say = (parts: string[]) => {
      if (!parts.length) return
      talking(true)
      listener?.pause() // nicht die eigene Stimme erkennen
      setStatus('🔊 liest vor (Mikrofon pausiert)')
      speaker.say(parts, listening)
    }
    const hush = () => { speaker.stop(); listening() }
    stopReading.current = hush
    // Ins Übersetzungsfeld klicken oder tippen: nicht weiter vorlesen, sondern gleich zuhören
    const onField = (e: Event) => { if (speaking && (e.target as Element).matches?.('textarea[data-dictate]')) hush() }
    const fieldEvents = ['focusin', 'pointerdown', 'input']
    // Doppeltippen (oder Doppelklick) auf die Karte stoppt das Vorlesen. Selbst gezählt, weil „dblclick“ am Handy nicht verlässlich kommt.
    let last = { time: 0, x: 0, y: 0 }
    const onTap = (e: MouseEvent) => {
      const el = e.target as Element
      if (!el.closest('main .panel') || el.closest('button, a, input, textarea, select, label, canvas')) return
      const double = e.timeStamp - last.time < 400 && Math.hypot(e.clientX - last.x, e.clientY - last.y) < 40
      last = { time: double ? 0 : e.timeStamp, x: e.clientX, y: e.clientY }
      if (double && speaking) hush()
    }
    document.addEventListener('click', onTap)
    document.body.classList.add('speech') // Karten nicht markierbar, sonst markiert das Doppeltippen Text
    fieldEvents.forEach(t => document.addEventListener(t, onField))

    const screenText = () => readable(readAnswers(), false)
    const readNew = () => {
      // Neue Karte oder Frage: auch gleichlautende Texte wieder vorlesen
      const now = document.querySelector('main .panel')
      if (now !== panel) { panel = now; spoken = new Set() }
      const parts = screenText()
      const fresh = parts.filter(p => !spoken.has(p))
      spoken = new Set(parts)
      const right = $$('main .option.right')[0]
      if (right && document.querySelector('main .option.wrong') && fresh.length)
        fresh.unshift(`Richtig ist Antwort ${right.querySelector('kbd')?.textContent}.`)
      if (fresh.length) say(fresh)
    }
    const observer = new MutationObserver(() => { clearTimeout(timer); timer = window.setTimeout(readNew, 250) })
    observer.observe(document.querySelector('main')!, { subtree: true, childList: true, characterData: true })

    const execute = (phrases: string[]) => {
      const buttons = screenButtons()
      const options = screenOptions().filter(b => !b.disabled)
      const select = screenSelect()
      // Freies Eingabefeld: eine Zahl, Zeit oder ein Kurs ist die Antwort
      const input = valueInput()
      if (input) for (const phrase of phrases) {
        if (({ zeit: parseDuration, kurs: parseBearing }[input.dataset.value!] ?? parseNumber)(phrase) === null) continue
        setStatus(`🎤 „${phrase.trim()}“`)
        enterValue(phrase)
        return
      }
      // Diktierfeld (Übersetzen): was kein Befehl ist, gehört in den Text
      const dictation = dictationField()
      // Die Erkennung liefert mehrere Varianten; die erste passende zählt
      for (const phrase of phrases) {
        const c = parse(phrase, buttons.map(label), options.map(label), select ? [...select.options].map(o => o.text) : [], !!dictation)
        if (!c) continue
        setStatus(`🎤 „${phrase.trim()}“`)
        if (c.type === 'option') options[c.n - 1].click()
        else if (c.type === 'button') buttons[c.index].click()
        else if (c.type === 'select') {
          choose(select!, select!.options[c.index].value)
        }
        else if (c.type === 'repeat') say(screenText())
        else if (c.type === 'stop') hush()
        else if (c.type === 'off') setOn(false)
        else if (c.type === 'help') say([HELP])
        else window.scrollBy({ top: (c.type === 'down' ? 0.7 : -0.7) * innerHeight, behavior: 'smooth' })
        return
      }
      if (dictation && !dictation.disabled) dictate(phrases[0].trim())
      setStatus(`🎤 ${dictation && !dictation.disabled ? 'diktiert' : 'nicht verstanden'}: „${phrases[0].trim()}“`)
    }

    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') hush() }
    window.addEventListener('keydown', key)
    say(['Sprache an. Sag Hilfe für die Befehle.', ...screenText()])
    spoken = new Set(screenText())

    return () => {
      clearTimeout(timer); observer.disconnect(); window.removeEventListener('keydown', key)
      fieldEvents.forEach(t => document.removeEventListener(t, onField))
      document.removeEventListener('click', onTap)
      document.body.classList.remove('speech')
      listener?.dispose(); speaker.stop(); setReading(false); setStatus(''); setPack(undefined)
    }
  }, [on])

  // Vor dem ersten Start: Stimme wählen. Nichts wird ohne Klick geladen.
  const [ask, setAsk] = useState<'choose' | 'loading' | 'ready'>()
  const [progress, setProgress] = useState('')
  const start = () => { setAsk(undefined); setOn(true); window.dispatchEvent(new Event('pilot:voice-on')) }
  // Läuft das Hörbuch, geht die Sprachbedienung aus, sonst hört sie ihm zu
  useEffect(() => {
    const off = () => setOn(false)
    window.addEventListener('pilot:audiobook', off)
    return () => window.removeEventListener('pilot:audiobook', off)
  }, [])
  const toggle = async () => {
    if (on) return setOn(false)
    if (ask) return setAsk(undefined)
    // Browser-Stimme ohne await starten, iOS liest sonst nicht vor
    if (loadVoiceSettings().engine === 'browser' ? voiceChosen() : await isDownloaded()) start()
    else setAsk('choose')
  }
  const useBrowser = () => { saveVoiceSettings({ ...loadVoiceSettings(), engine: 'browser' }); start() }
  const useNatural = async () => {
    setAsk('loading'); setProgress('Lädt …')
    const job = download(setProgress)
    saveVoiceSettings({ ...loadVoiceSettings(), engine: 'supertonic' })
    try {
      await job
      // wurde die Leiste inzwischen geschlossen, bleibt sie zu
      setAsk(a => a && 'ready')
    } catch (e) {
      console.error(e)
      setProgress('Download fehlgeschlagen. Bitte Internetverbindung prüfen.')
      setAsk(a => a && 'choose')
    }
  }

  if (!('speechSynthesis' in window)) return null
  return (
    <>
      <button className={`voice ${on ? 'active' : ''}`} onClick={toggle}>{on ? '🎤 Sprache an' : '🎤 Sprache'}</button>
      {ask && <div className="voicebar">
        {ask === 'choose' && <div className="voicepack">
          <span>Welche Stimme soll vorlesen? Ändern kannst du das jederzeit unter Einstellungen.</span>
          {progress && <span role="status">{progress}</span>}
          <button onClick={useBrowser}>Browser-Stimme</button>
          <button onClick={useNatural}>Natürliche Stimme herunterladen (ca. 380 MB)</button>
        </div>}
        {ask === 'loading' && <span role="status">{progress}</span>}
        {ask === 'ready' && <div className="voicepack"><span>✓ Stimme geladen.</span><button onClick={start}>Sprache starten</button></div>}
      </div>}
      {on && <div className="voicebar">
        <Status text={status} />
        {reading && <button className="stop" onClick={() => stopReading.current()}>⏹ Vorlesen stoppen</button>}
        {pack && <div className="voicepack">
          <span>Deutsches Sprachpaket für die Offline-Erkennung herunterladen? Ohne Paket verarbeitet der Browserhersteller die Aufnahme online.</span>
          <button onClick={loadPack} disabled={loading}>{loading ? 'Lädt …' : 'Herunterladen'}</button>
          {!loading && <button onClick={() => { declined = true; setPack(undefined) }}>Nicht laden</button>}
        </div>}
      </div>}
    </>
  )
}
