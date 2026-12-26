import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import questions from '../../content/chapter-questions.json'
import { Fact } from '../../facts'
import { withOptions } from '../../store'
import { useFullscreen } from '../../ui/useFullscreen'
import { QuestionCard } from '../../views/QuestionCard'
import { useKeys } from '../../views/useKeys'
import { hasGamepads, JoystickPanel, useJoystick } from './Joystick'
import { effect, HeadType, models, PartId } from './content'
import { RAD } from './kinematics'
import { Anchor, createScene, Frame, ModelState, View } from './scene'
import './rotorhead.css'

const VIEW_LABELS: Record<View, string> = { gesamt: 'Gesamtansicht', nah: 'Nahansicht', arm: 'Mitlaufend am Blatt', unten: 'Unterer Teil', oben: 'Von oben', seite: 'Von der Seite' }
const SIDES: Anchor[] = ['vorn', 'hinten', 'links', 'rechts']
const VIEW_KEY = 'pilot-trainer:rh-view'
const savedView = (): View => {
  const v = localStorage.getItem(VIEW_KEY)
  return v && v in VIEW_LABELS ? v as View : 'gesamt'
}
// Belegt am 24.12.2026 mit den verlinkten Seiten
const EXAMPLES: Record<HeadType, { text: string; sources: [string, string][] }> = {
  vollgelenkig: { text: 'Sikorsky S-76, Hughes 269 bzw. Schweizer 300, Enstrom F-28', sources: [['S-76', 'https://en.wikipedia.org/wiki/Sikorsky_S-76'], ['S300', 'https://en.wikipedia.org/wiki/Schweizer_S300'], ['F-28', 'https://www.heli-archive.ch/en/helicopters/in-depth-articles/enstrom-f-28a']] },
  halbstarr: { text: 'Robinson R22, R44 und R66 (mit zusätzlichen Konusgelenken), Bell 206 JetRanger und LongRanger, Bell UH-1 (bis UH-1N), Bell AH-1 Cobra (bis AH-1W)', sources: [['R22', 'https://en.wikipedia.org/wiki/Robinson_R22'], ['206L', 'https://www.heli-archive.ch/en/helicopters/in-depth-articles/bell-206l-longranger'], ['UH-1N, AH-1W', 'https://en.wikipedia.org/wiki/H-1_upgrade_program'], ['Main rotor', 'https://en.wikipedia.org/wiki/Main_rotor']] },
  lagerlos: { text: 'Airbus H135 (EC135), H145 in der Fünfblatt-Version, MD 900 Explorer, Bell UH-1Y Venom, Bell AH-1Z Viper', sources: [['EC135', 'https://www.aviastar.org/helicopters_eng/eurocopter_ec-135.php'], ['H145', 'https://www.airbus.com/en/newsroom/stories/2019-03-the-h145-from-bluecopter-to-the-big-time'], ['MD 900', 'https://all-aero.com/2025/02/15/mcdonnell-douglas-md-900-md-902-explorer/'], ['UH-1Y, AH-1Z', 'https://en.wikipedia.org/wiki/H-1_upgrade_program']] },
}
/** Was beim Bauartwechsel und Neuöffnen so bleibt, wie es eingestellt ist. */
const withoutUserSettings = ({ view, collective, right, forward, ...rest }: Partial<ModelState>) => rest
const START: Omit<ModelState, 'type'> = { collective: 0.35, right: 0, forward: 0, dir: 1, speed: 'langsam', view: 'gesamt' }

export function RotorHead({ type = 'vollgelenkig', onAnswer, onClose, closeLabel }: { type?: HeadType; onAnswer?: (id: string, ok: boolean) => void; onClose?: () => void; closeLabel?: string }) {
  const host = useRef<HTMLDivElement>(null)
  const anchors = useRef<Partial<Record<Anchor, HTMLElement | null>>>({})
  const graph = useRef<(f: Frame) => void>(undefined)
  const scene = useRef<ReturnType<typeof createScene>>(undefined)
  const [state, setState] = useState<ModelState>(() => ({ ...START, type, view: savedView() }))
  const stepped = useRef(false) // erst beim Blättern darf ein Schritt die Ansicht vorgeben
  const [i, setI] = useState(0)
  const [chosen, setChosen] = useState<Record<string, string>>({})
  const [failed, setFailed] = useState(false)
  const set = (s: Partial<ModelState>) => setState(old => ({ ...old, ...s }))
  const joystick = useJoystick(set)
  const stage = useRef<HTMLDivElement>(null)
  const [full, toggleFull] = useFullscreen(stage)

  const { tour, quiz, parts, fact } = models[state.type]
  const card = tour[i]
  const task = quiz[i - tour.length]
  const q = useMemo(() => task && withOptions(questions.find(x => x.id === task.id)!), [task])
  const picked = task && chosen[task.id]

  // Beim Blättern und Antworten bleibt die Lernkarte an ihrer Stelle im Bildschirm, auch wenn sich darüber Höhen ändern
  const lesson = useRef<HTMLElement>(null)
  const anchor = useRef<number>(undefined)
  const release = useRef<number>(undefined)
  const keepPlace = () => {
    const top = lesson.current!.getBoundingClientRect().top
    anchor.current = Math.max(8, top) // war ihr Anfang schon hinausgescrollt, beginnt die neue Karte oben
    // Kurz halten: das Modell stellt sich erst nach dem Blättern ein und ändert den Text darüber
    clearTimeout(release.current)
    release.current = window.setTimeout(() => { anchor.current = undefined }, 150)
  }
  useLayoutEffect(() => {
    if (anchor.current !== undefined) window.scrollBy({ top: lesson.current!.getBoundingClientRect().top - anchor.current, behavior: 'instant' })
  })

  const choose = (o: string) => {
    if (!q || picked) return
    keepPlace()
    setChosen({ ...chosen, [q.id]: o })
    onAnswer?.(q.id, o === q.a[0])
    set(task.show)
  }
  const switchTo = (type: HeadType) => {
    if (type === state.type) return
    stepped.current = false
    setI(0)
    const first = withoutUserSettings(models[type].tour[0].set)
    set({ type, ...first })
  }
  const go = (n: number) => { keepPlace(); stepped.current = true; setI(n) }
  const pick = (id?: PartId) => {
    if (!q) return set({ part: id })
    if (task.tap && id && q.options.includes(parts[id]?.name ?? '')) choose(parts[id]!.name)
  }
  const latest = useRef(pick)
  latest.current = pick

  useEffect(() => {
    try {
      scene.current = createScene(host.current!, () => anchors.current, { pick: p => latest.current(p), frame: f => graph.current?.(f) })
    } catch { setFailed(true); return }
    if (import.meta.env.DEV) Object.assign(window, { rotorhead: scene.current })
    return () => { scene.current?.dispose(); scene.current = undefined }
  }, [])
  useEffect(() => scene.current?.set(state), [state])
  // Jeder Schritt stellt das Modell ein, bei schon beantworteten Fragen mit Lösung
  useEffect(() => {
    const next: Partial<ModelState> = card ? card.set : task ? { ...task.ask, ...(picked ? task.show : {}) } : { part: undefined, cut: false, view: 'gesamt' }
    set(stepped.current ? next : withoutUserSettings(next))
  }, [i, state.type])
  useEffect(() => localStorage.setItem(VIEW_KEY, state.view), [state.view])

  const total = tour.length + quiz.length
  const right = quiz.filter(x => chosen[x.id] === questions.find(y => y.id === x.id)!.a[0]).length
  const says = effect(state)
  const secret = !!q && !picked // Lösung nicht über Beschriftung oder Erklärung verraten
  const part = state.part && parts[state.part]
  // Pfeiltasten und Wischen am Handy blättern wie die Knöpfe
  useKeys(k => {
    if (k === 'ArrowLeft' && i > 0) go(i - 1)
    else if (k === 'ArrowRight' && i < total && !(q && !picked)) go(i + 1)
  })

  return (
    <div className="rh" data-model={secret ? undefined : `${says} Drehrichtung ${state.dir > 0 ? 'gegen den Uhrzeigersinn' : 'im Uhrzeigersinn'}.`}>
      <div className="rh-side">
        {!secret && <div className="panel">
          <p className="rh-effect" aria-live="polite">{says}</p>
        </div>}
        {!secret && <div className="panel rh-info">
          <p className="rh-examples"><b>Beispiele:</b> {EXAMPLES[state.type].text}.</p>
          <p className="rh-sources">Quellen: {EXAMPLES[state.type].sources.map(([n, url]) => <a key={url} href={url} target="_blank" rel="noreferrer">{n}</a>)}</p>
        </div>}
        <div className="bar"><i style={{ width: `${100 * i / total}%` }} /></div>
        <section className={`panel ${q ? 'quiz' : i === total ? 'end' : ''}`} key={`${state.type}${i}`} ref={lesson} data-swipe>
          {card && <>
            <h1>{card.card.title}</h1>
            <ul className="points">{card.card.points.map(p => <li key={p}>{p}</li>)}</ul>
            <Fact id={`${fact}:${card.card.title}`} item={card.card} />
          </>}
          {q && <>
            <span className="badge">{task.tap ? 'Antworten oder im Modell antippen' : 'Ausprobieren und antworten'}</span>
            <QuestionCard q={q} chosen={picked} reveal={!!picked} onChoose={choose} />
            {picked && <p className="explain"><b>{picked === q.a[0] ? 'Richtig.' : 'Falsch.'}</b> {q.e}</p>}
          </>}
          {i === total && <><h1>Geschafft</h1><p>{right} von {quiz.length} Fragen richtig. Du kannst unten frei weiter probieren.</p></>}
          <div className="row spread">
            <button disabled={i === 0} onClick={() => go(i - 1)}>Zurück</button>
            {i < total
              ? <button className="primary" disabled={!!q && !picked} onClick={() => go(i + 1)}>Weiter</button>
              : <span className="row flat"><button onClick={() => { setChosen({}); go(0) }}>Von vorn beginnen</button>{onClose && <button className="primary" onClick={onClose}>{closeLabel}</button>}</span>}
          </div>
        </section>
      </div>

      <div className={full ? 'rh-stage full' : 'rh-stage'} ref={stage}>
        <div className="rh-types" role="group" aria-label="Bauart">
          <span>Rotorkopf</span>
          {(Object.keys(models) as HeadType[]).map(t => <button key={t} className={state.type === t ? 'on' : ''} aria-pressed={state.type === t} onClick={() => switchTo(t)}>{models[t].label.replace(' (Wippe)', '')}</button>)}
        </div>
        <div className="rh-view" ref={host}>
          <div className="rh-views" role="group" aria-label="Ansicht">
            {(Object.keys(VIEW_LABELS) as View[]).map(v => <button key={v} className={state.view === v ? 'on' : ''} onClick={() => set({ view: v })}>{VIEW_LABELS[v]}</button>)}
          </div>
          <button className="rh-full" aria-pressed={full} onClick={toggleFull}>{full ? 'Vollbild beenden' : 'Vollbild'}</button>
          {failed && <p className="rh-fail">Dieses Gerät kann kein 3D anzeigen (WebGL fehlt).</p>}
          {!failed && <div className="rh-labels" aria-hidden="true">
            {SIDES.map(s => <span key={s} className="side" ref={el => { anchors.current[s] = el }}>{s}</span>)}
            <span className="max" hidden={secret} ref={el => { anchors.current.max = el }}>größter Einstellwinkel</span>
            <span className="high" hidden={secret} ref={el => { anchors.current.high = el }}>höchster Punkt</span>
            <span className="part" hidden={!part || secret} ref={el => { anchors.current.part = el }}>{part?.name}</span>
          </div>}
          {!failed && <>
            <label className="rh-coll">
              <input type="range" min={0} max={1} step={0.01} value={state.collective} onChange={e => set({ collective: Number(e.target.value) })} aria-label="Collective" />
              <span>Collective</span>
            </label>
            {!secret && <Graph dir={state.dir} bind={f => { graph.current = f }} />}
            <div className="rh-actions">
              <button className={state.cut ? 'on' : ''} onClick={() => set({ cut: !state.cut, ...(state.part === 'zugelement' || state.part === 'drillzone' ? { part: undefined } : {}) })}>{state.cut ? 'Schnitt schließen' : 'Schnitt zeigen'}</button>
              <button onClick={() => set({ speed: state.speed === 'langsam' ? 'schnell' : state.speed === 'schnell' ? 'halt' : 'langsam' })}>{state.speed === 'langsam' ? 'Schneller' : state.speed === 'schnell' ? 'Rotor anhalten' : 'Zeitlupe'}</button>
              <button onClick={() => set({ dir: state.dir > 0 ? -1 : 1 })}>Drehrichtung</button>
              {hasGamepads() && <button className={joystick.open ? 'on' : ''} aria-expanded={joystick.open} onClick={joystick.toggle}>Joystick</button>}
            </div>
            <Pad right={state.right} forward={state.forward} set={set} />
          </>}
        </div>
        {joystick.open && <JoystickPanel j={joystick} />}
        {/* Unsichtbar, nur für Sprach- und MCP-Bedienung */}
        <div className="rh-voice" aria-label="Sprachbefehle">
          <button tabIndex={-1} onClick={() => set({ collective: 1 })}>Collective hoch</button>
          <button tabIndex={-1} onClick={() => set({ collective: 0 })}>Collective runter</button>
          <button tabIndex={-1} onClick={() => set({ forward: 1, right: 0 })}>Stick nach vorn</button>
          <button tabIndex={-1} onClick={() => set({ forward: -1, right: 0 })}>Stick nach hinten</button>
          <button tabIndex={-1} onClick={() => set({ forward: 0, right: -1 })}>Stick nach links</button>
          <button tabIndex={-1} onClick={() => set({ forward: 0, right: 1 })}>Stick nach rechts</button>
          <button tabIndex={-1} onClick={() => set({ forward: 0, right: 0 })}>Stick neutral</button>
        </div>
      </div>

      {(!q || part && !secret) && <div className="rh-controls">
        {!q && <div className="rh-parts" role="group" aria-label="Bauteile">
          {(Object.keys(parts) as PartId[]).map(p => <button key={p} className={state.part === p ? 'on' : ''} onClick={() => set(state.part === p ? { part: undefined } : { part: p, ...(p === 'halter' || p === 'steuerstangen' ? { view: 'unten' } : {}), ...(p === 'zugelement' || p === 'drillzone' ? { cut: true, view: 'arm' } : {}) })}>{parts[p]!.name}</button>)}
        </div>}
        {part && !secret && <div className="rh-part"><p><b>{part.name}.</b> {part.text}</p><button onClick={() => set({ part: undefined })}>Auswahl aufheben</button></div>}
      </div>}
    </div>
  )
}

/** Draufsicht auf den Stick: ziehen, loslassen hält die Stellung. */
function Pad({ right, forward, set }: { right: number; forward: number; set: (s: Partial<ModelState>) => void }) {
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const b = e.currentTarget.getBoundingClientRect()
    let x = (e.clientX - b.left) / b.width * 2.6 - 1.3, y = 1.3 - (e.clientY - b.top) / b.height * 2.6
    const l = Math.hypot(x, y)
    if (l > 1) { x /= l; y /= l } else if (l < 0.12) x = y = 0
    set({ right: x, forward: y })
  }
  return (
    <div className="rh-padbox">
      <div className="rh-pad" onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); move(e) }}
        onPointerMove={e => { if (e.currentTarget.hasPointerCapture(e.pointerId)) move(e) }}>
        <i style={{ left: `${50 + right * 38.5}%`, top: `${50 - forward * 38.5}%` }} />
      </div>
      <span>Cyclic</span>
    </div>
  )
}

const H = 92, L = 6, MIDY = 39, GAIN = 3.2 // Pixel je Grad

/** Einstell- und Schlagwinkel über einen Umlauf. Schreibt direkt in Attribute, damit die Sprachausgabe nicht bei jedem Bild anspringt. */
function Graph({ dir, bind }: { dir: number; bind: (f?: (f: Frame) => void) => void }) {
  const pitch = useRef<SVGPathElement>(null), flap = useRef<SVGPathElement>(null), line = useRef<SVGLineElement>(null)
  const a = useRef<SVGCircleElement>(null), b = useRef<SVGCircleElement>(null)
  const box = useRef<HTMLElement>(null)
  // Breite in echten Pixeln, damit die Schrift auch am schmalen Handy lesbar bleibt
  const [W, setW] = useState(200)
  useEffect(() => {
    const watch = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width) || 200))
    watch.observe(box.current!)
    return () => watch.disconnect()
  }, [])
  useEffect(() => {
    let drawn: Frame['curve'] | undefined
    const x = (k: number) => L + k * (W - 2 * L), y = (rad: number) => MIDY - rad / RAD * GAIN
    bind(f => {
      const { curve, psi, blades: [one] } = f, k = psi / (2 * Math.PI) % 1
      const path = (v: number[], zero: number) => 'M' + v.map((p, i) => `${x(i / (v.length - 1)).toFixed(1)} ${y(p - zero).toFixed(1)}`).join('L')
      if (curve !== drawn) {
        pitch.current!.setAttribute('d', path(curve.pitch, curve.mean))
        flap.current!.setAttribute('d', path(curve.flap, curve.flapMean))
        drawn = curve
      }
      line.current!.setAttribute('x1', `${x(k)}`); line.current!.setAttribute('x2', `${x(k)}`)
      a.current!.setAttribute('cx', `${x(k)}`); a.current!.setAttribute('cy', `${y(one.pitch - curve.mean)}`)
      b.current!.setAttribute('cx', `${x(k)}`); b.current!.setAttribute('cy', `${y(one.flap - curve.flapMean)}`)
    })
    return () => bind(undefined)
  }, [W])
  const names = dir > 0 ? ['hinten', 'rechts', 'vorn', 'links', 'hinten'] : ['hinten', 'links', 'vorn', 'rechts', 'hinten']
  return (
    <figure className="rh-graph" ref={box}>
      <figcaption><span className="p">Einstellwinkel</span><span className="f">Blatthöhe</span></figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Einstellwinkel und Blatthöhe des gelb markierten Blattes über einen Umlauf">
        {names.map((n, i) => <g key={i}>
          <line className="grid" x1={L + i * (W - 2 * L) / 4} x2={L + i * (W - 2 * L) / 4} y1={4} y2={74} />
          {(W >= 170 || i % 2 === 0) && <text x={L + i * (W - 2 * L) / 4} y={88} textAnchor={i === 0 ? 'start' : i === 4 ? 'end' : 'middle'}>{n}</text>}
        </g>)}
        <line className="grid" x1={L} x2={W - L} y1={MIDY} y2={MIDY} />
        <path className="p" ref={pitch} /><path className="f" ref={flap} />
        <line className="now" ref={line} y1={4} y2={74} />
        <circle className="p" r={4} ref={a} /><circle className="f" r={4} ref={b} />
      </svg>
    </figure>
  )
}
