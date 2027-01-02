import { useEffect, useRef, useState } from 'react'
import type { Ctx } from '../App'
import { pathChapters, subjects } from '../data'
import { stepFor } from '../coverage'
import { en } from '../en'
import { illustrations } from '../illustrations'
import { episode, spoken } from '../audiobook/script'
import type { Speaker } from '../voice/engines'
import { Status } from '../voice/Status'
import { loadVoiceSettings } from '../voice/settings'
import { createSpeaker } from '../voice/VoiceSettings'
import { LicenceSelect } from './LicenceSelect'
import { useStored } from './useStored'

const POSITION = 'pilot-trainer:hoerbuch'
/** Wählbare Dauer des Timers in Minuten, 0 = aus. */
const TIMER = [0, 5, 10, 15, 20, 30, 45, 60]

/** Wo zuletzt gehört wurde. */
function lastPosition(): { id: string; i: number } {
  try { return { id: '', i: 0, ...JSON.parse(localStorage.getItem(POSITION) ?? '{}') } }
  catch { return { id: '', i: 0 } }
}

export function Audiobook({ licence, setLicence }: Ctx) {
  const chapters = pathChapters.map(c => ({ ...c, steps: c.steps.filter(x => stepFor(x, licence)) })).filter(c => c.steps.some(x => 'card' in x))
  const [pos, setPos] = useState(lastPosition)
  const [playing, setPlaying] = useState(false)
  const [status, setStatus] = useState('')
  const [through, setThrough] = useStored('hoerbuch-weiter', 1, [0, 1])
  const speaker = useRef<Speaker>(undefined)
  const [minutes, setMinutes] = useStored('hoerbuch-timer', 0, TIMER)
  const [left, setLeft] = useState(minutes * 60)
  // Für das Ende eines Abschnitts: dort zählt der Stand von jetzt, nicht der vom Beginn
  const expired = useRef(false)
  expired.current = minutes > 0 && left === 0

  const index = Math.max(0, chapters.findIndex(c => c.id === pos.id))
  const chapter = chapters[index]
  const parts = chapter ? episode(chapter) : []
  const i = Math.min(pos.i, parts.length - 1)
  const part = parts[i]

  useEffect(() => { if (chapter) localStorage.setItem(POSITION, JSON.stringify({ id: chapter.id, i })) }, [chapter?.id, i])

  const jump = (id: string, n: number) => setPos({ id, i: n })
  const forward = () => {
    if (i < parts.length - 1) jump(chapter.id, i + 1)
    else if (chapters[index + 1]) jump(chapters[index + 1].id, 0)
    else setPlaying(false)
  }

  useEffect(() => {
    if (!playing || !part) return
    speaker.current ??= createSpeaker(loadVoiceSettings(), t => setStatus(t.replace(' (Mikrofon pausiert)', '')))
    speaker.current.say(spoken(part), () => {
      // Ende der Folge: nur auf Wunsch mit dem nächsten Thema weitermachen
      // Timer abgelaufen: der Abschnitt ist zu Ende gesprochen, beim nächsten Mal kommt der folgende
      if (i === parts.length - 1 && !through) setPlaying(false)
      else {
        forward()
        if (expired.current) setPlaying(false)
      }
    })
    // Die nächsten Abschnitte schon berechnen, während dieser läuft
    const next = parts.slice(i + 1, i + 3)
    if (!next.length && through && chapters[index + 1]) next.push(...episode(chapters[index + 1]).slice(0, 2))
    speaker.current.prepare?.(next.flatMap(spoken))
    return () => speaker.current?.stop()
  }, [playing, chapter?.id, i, licence])

  // Der Timer läuft nur, solange abgespielt wird. Nach dem Ablauf beginnt er beim nächsten Start von vorne.
  useEffect(() => {
    if (!playing) { if (expired.current) setLeft(minutes * 60); return }
    if (!minutes) return
    const end = Date.now() + left * 1000
    const tick = window.setInterval(() => setLeft(Math.max(0, Math.ceil((end - Date.now()) / 1000))), 500)
    return () => clearInterval(tick)
  }, [playing, minutes])
  const chooseTimer = (m: number) => { setMinutes(m); setLeft(m * 60) }

  // Bildschirm anlassen: bei gesperrtem Handy liest der Browser nicht verlässlich weiter
  useEffect(() => {
    if (!playing) return
    let lock: { release(): Promise<void> } | undefined
    let over = false
    const request = () => {
      if (document.visibilityState === 'visible')
        (navigator as any).wakeLock?.request('screen').then((l: any) => { if (over) l.release(); else lock = l }, () => {})
    }
    request()
    document.addEventListener('visibilitychange', request)
    return () => { over = true; document.removeEventListener('visibilitychange', request); lock?.release() }
  }, [playing])

  // Sprachbedienung und Hörbuch reden nie gleichzeitig
  useEffect(() => {
    const pause = () => setPlaying(false)
    window.addEventListener('pilot:voice-on', pause)
    return () => window.removeEventListener('pilot:voice-on', pause)
  }, [])

  const toggle = () => {
    if (!playing) window.dispatchEvent(new Event('pilot:audiobook'))
    setPlaying(!playing)
  }

  if (!chapter) return <section className="panel center" data-novoice><p>Für diese Lizenz gibt es noch keine Themen.</p></section>
  return (
    <>
      <LicenceSelect licence={licence} setLicence={setLicence} />
      <section className="panel" data-novoice>
        <span className="badge">{en(chapter.title)} · {i + 1} von {parts.length}</span>
        <div className="bar"><i style={{ width: `${100 * (i + 1) / parts.length}%` }} /></div>
        <h2>{part.title}</h2>
        <div className="row mid">
          <button disabled={i === 0} onClick={() => jump(chapter.id, i - 1)}>Zurück</button>
          <button className="primary" onClick={toggle}>{playing ? 'Pause' : 'Abspielen'}</button>
          <button disabled={i === parts.length - 1 && !chapters[index + 1]} onClick={forward}>Weiter</button>
        </div>
        {playing && status && <p><small><Status text={status} /></small></p>}
        <label><input type="checkbox" checked={!!through} onChange={e => setThrough(e.target.checked ? 1 : 0)} /> Danach mit dem nächsten Thema weitermachen</label>
        <div className="row">
          <label>Timer: <select data-novoice value={minutes} onChange={e => chooseTimer(Number(e.target.value))}>
            {TIMER.map(m => <option key={m} value={m}>{m ? `${m} Minuten` : 'aus'}</option>)}
          </select></label>
          {minutes > 0 && <small role="timer">{left ? `noch ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` : 'stoppt nach diesem Abschnitt'}</small>}
        </div>
        {part.fig && illustrations[part.fig] && <div className="figure">{illustrations[part.fig]}</div>}
        {part.lines.map(l => <p key={l} className={part.kind === 'card' ? 'lead' : ''}>{l}</p>)}
      </section>
      {subjects.filter(s => chapters.some(c => c.s === s.id)).map(s => (
        <section key={s.id} className="subject">
          <h2><span className="code">{s.id}</span> {s.name}</h2>
          <div className="row">
            {chapters.filter(c => c.s === s.id).map(c =>
              <button key={c.id} className={c.id === chapter.id ? 'primary' : ''} onClick={() => { jump(c.id, 0); window.scrollTo(0, 0) }}>{en(c.title)}</button>)}
          </div>
        </section>
      ))}
    </>
  )
}
