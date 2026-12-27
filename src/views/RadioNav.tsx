import { useEffect, useState } from 'react'
import type { Ctx } from '../App'
import { record } from '../calc/calc'
import { Label, P, polar } from '../illustrations-basis'
import { Aircraft, BearingDial, CdiDial, StationMark } from '../radionav/instruments'
import { at, cdi, course, dist, established, fixTask, Flight, interceptTask, qdm, radial, relative, Station, step, three, track, wrap } from '../radionav/nav'
import { Rules } from './Rules'
import { Nav, useHistory } from './history'
import { useKeys } from './useKeys'
import { useStored } from './useStored'

const modes = ['Simulator', 'Anschneiden', 'Standort'] as const
/** Halbe Kartenbreite in NM. */
const RANGE = 12
const SCALE = 200 / RANGE
const xy = (x: number, y: number) => [200 + x * SCALE, 200 - y * SCALE] as const
/** Sekunden auf dem Radial, bis eine Anschneideaufgabe gelöst ist (Simulationszeit). */
const HOLD = 30

function Karte({ flight, nav, trail, line, move }: { flight: Flight; nav: Station; trail?: Flight[]; line?: { radial: number; label: string; full?: boolean }; move?: (x: number, y: number) => void }) {
  const [x, y] = xy(flight.x, flight.y)
  const drag = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!move || !e.buttons) return
    const box = e.currentTarget.getBoundingClientRect()
    const nm = (v: number) => Math.max(-RANGE, Math.min(RANGE, (v / box.width * 400 - 200) / SCALE))
    move(nm(e.clientX - box.left), -nm(e.clientY - box.top))
  }
  return (
    <svg className={`ill funkkarte${move ? ' zieh' : ''}`} viewBox="0 0 400 400" role="img" aria-label={`Karte mit ${nav} und Luftfahrzeug`}
      onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); drag(e) }} onPointerMove={drag}>
      <rect width="400" height="400" fill={P.paper} />
      {[5, 10].map(r => <g key={r}><circle cx="200" cy="200" r={r * SCALE} fill="none" stroke={P.soft} strokeDasharray="3 5" /><Label x={204} y={200 - r * SCALE - 3} s={10} c={P.soft}>{`${r} NM`}</Label></g>)}
      {Array.from({ length: 12 }, (_, i) => i * 30).map(a => {
        const [tx, ty] = polar(200, 200, 184, a).split(' ').map(Number)
        return <g key={a}><path d={`M${polar(200, 200, 20, a)} L${polar(200, 200, 170, a)}`} stroke={P.soft} strokeOpacity="0.3" /><Label x={tx} y={ty + 4} a="middle" s={12} c={P.soft}>{three(a)}</Label></g>
      })}
      <path d="M22 44 V14 M16 24 L22 13 L28 24" fill="none" stroke={P.ink} strokeWidth="2.5" /><Label x={22} y={58} a="middle" s={11}>MN</Label>
      {line && (() => {
        const p = at(line.radial, RANGE), [ex, ey] = xy(p.x, p.y), [bx, by] = xy(-p.x, -p.y)
        // Beschriftung dorthin, wo das Luftfahrzeug nicht ist
        const part = dist(flight) > 6 ? 0.33 : 0.75, [lx, ly] = xy(p.x * part, p.y * part)
        return <g><line x1="200" y1="200" x2={ex} y2={ey} stroke={P.red} strokeWidth="3" strokeDasharray="9 5" />
          {line.full && <line x1="200" y1="200" x2={bx} y2={by} stroke={P.red} strokeWidth="1.5" strokeDasharray="3 6" />}<Label x={lx} y={ly} a="middle" s={13} b c={P.redDark} halo={P.paper}>{line.label}</Label></g>
      })()}
      {trail && <polyline points={trail.map(f => xy(f.x, f.y).join(',')).join(' ')} fill="none" stroke={P.blue} strokeWidth="2.5" strokeOpacity="0.7" />}
      <g transform="translate(200 200)"><StationMark nav={nav} /></g>
      <g transform={`translate(${x} ${y}) rotate(${flight.hdg})`} fill={P.red} stroke={P.paper} strokeWidth="1"><Aircraft /></g>
    </svg>
  )
}

/** Die Anzeigen zur gewählten Station, wie sie im Cockpit nebeneinander stehen. */
function Instrumente({ flight, nav, obs }: { flight: Flight; nav: Station; obs: number }) {
  return (
    <div className="funkuhren">
      {nav === 'VOR'
        ? <svg viewBox="-104 -104 208 208" role="img" aria-label="VOR-Anzeige"><CdiDial obs={obs} value={cdi(flight, obs)} /></svg>
        : <svg viewBox="-104 -104 208 208" role="img" aria-label="ADF-Anzeige"><BearingDial hdg={flight.hdg} rel={relative(flight)} rmi={false} nav={nav} /></svg>}
      <svg viewBox="-104 -104 208 208" role="img" aria-label="RMI"><BearingDial hdg={flight.hdg} rel={relative(flight)} rmi nav={nav} /></svg>
    </div>
  )
}

function Knoepfe({ name, value, set }: { name: string; value: number; set: (v: number) => void }) {
  return (
    <div className="funkknopf">
      <span>{name} <b>{three(value)}</b></span>
      {[-10, -1, 1, 10].map(d => <button key={d} data-novoice={Math.abs(d) === 1 || undefined} aria-label={`${name} ${d > 0 ? 'plus' : 'minus'} ${Math.abs(d)}`} onClick={() => set(wrap(value + d))}>{d > 0 ? `+${d}` : `−${-d}`}</button>)}
    </div>
  )
}

/** Kursknopf des VOR (OBS): steht direkt beim Gerät, mit Regler und Feinschritten. */
function Obs({ value, set }: { value: number; set: (v: number) => void }) {
  return (
    <div className="funkobs">
      <Knoepfe name="OBS" value={value} set={set} />
      <label className="slider">Kurs / Radial<input type="range" min="0" max="359" value={value} onChange={e => set(Number(e.target.value))} /><span>{three(value)}°</span></label>
    </div>
  )
}

interface Run { flight: Flight; bug: number; trail: Flight[]; held: number }
const runFrom = (flight: Flight): Run => ({ flight, bug: flight.hdg, trail: [flight], held: 0 })

/** Freies Fliegen und Anschneiden: die Uhr läuft, solange „Fliegen“ gedrückt ist. */
function Flug({ nav, exercise, solved }: { nav: Station; exercise: boolean; solved: (ok: boolean) => void }) {
  const [job, setJob] = useState(() => exercise ? interceptTask() : undefined)
  const [run, setRun] = useState(() => runFrom(job?.start ?? { ...at(225, 8), hdg: 90 }))
  const [obs, setObs] = useState(0)
  const [wind, setWind] = useState({ from: 270, kt: 0 })
  const [speed, setSpeed] = useState(10)
  const [flying, setFlying] = useState(false)
  const [map, setMap] = useState(true)
  const [done, setDone] = useState(false)
  const { flight, bug, trail, held } = run

  useEffect(() => {
    if (!flying) return
    let last = performance.now()
    const timer = setInterval(() => {
      const now = performance.now()
      const sec = Math.min(0.5, (now - last) / 1000) * speed
      last = now
      setRun(r => {
        const next = step(r.flight, r.bug, wind, sec)
        const previous = r.trail[r.trail.length - 1]
        return {
          ...r, flight: next,
          trail: Math.hypot(next.x - previous.x, next.y - previous.y) < 0.15 ? r.trail : [...r.trail.slice(-400), next],
          held: job && established(next, wind, job.task) ? r.held + sec : 0,
        }
      })
    }, 100)
    return () => clearInterval(timer)
  }, [flying, speed, wind, job])

  useEffect(() => { if (!done && held >= HOLD) { setDone(true); setFlying(false); solved(true) } }, [held, done])
  // Außerhalb der Karte anhalten
  useEffect(() => { if (flying && Math.max(Math.abs(flight.x), Math.abs(flight.y)) > RANGE) setFlying(false) }, [flight, flying])

  const restart = () => {
    const next = exercise ? interceptTask() : undefined
    setJob(next); setRun(runFrom(next?.start ?? { ...at(225, 8), hdg: 90 })); setFlying(false); setDone(false)
  }
  const place = (x: number, y: number) => setRun(r => { const f = { ...r.flight, x, y }; return { ...r, flight: f, trail: [f] } })
  const heading = (h: number) => setRun(r => ({ ...r, bug: h, flight: flying ? r.flight : { ...r.flight, hdg: h } }))
  const outside = Math.max(Math.abs(flight.x), Math.abs(flight.y)) > RANGE
  const t = job?.task

  return (
    <section className="panel">
      {t && <>
        <div className="meta"><span>Anschneiden</span><span>{nav}</span></div>
        <h2>{nav === 'VOR'
          ? `Schneide Radial ${three(t.radial)} an und fliege ${t.inbound ? 'zur Station (inbound)' : 'von der Station weg (outbound)'}.`
          : t.inbound ? `Fliege auf QDM ${three(course(t))} zum NDB.` : `Fliege auf QDR ${three(t.radial)} vom NDB weg.`}</h2>
      </>}
      <Instrumente flight={flight} nav={nav} obs={obs} />
      {nav === 'VOR' && <Obs value={obs} set={setObs} />}
      {(!exercise || map || done)
        ? <Karte flight={flight} nav={nav} trail={trail} move={exercise ? undefined : place}
            line={t ? { radial: t.radial, label: nav === 'VOR' ? `R${three(t.radial)}` : `QDR ${three(t.radial)}` } : nav === 'VOR' ? { radial: obs, label: `OBS ${three(obs)}`, full: true } : undefined} />
        : <p className="center">Karte ausgeblendet: Orientiere dich nur an den Instrumenten.</p>}
      <p className="funkwerte">
        Steuerkurs {three(flight.hdg)} · Kurs über Grund {three(track(flight.hdg, wind))} · DME {dist(flight).toFixed(1)} NM
        {(!exercise || map || done) && <> · {nav === 'VOR' ? `Radial ${three(radial(flight))}` : `QDM ${three(qdm(flight))} · Seitenpeilung ${three(relative(flight))}`}</>}
      </p>
      {done && <p className="pass center">Geschafft: Du bist sauber auf dem {nav === 'VOR' ? 'Radial' : 'Peilstrahl'} etabliert.</p>}
      {!done && held > 0 && <p className="pass center">Auf dem Strich, halten: noch {Math.ceil(HOLD - held)} s</p>}
      {outside && <p className="fail center">Du hast die Karte verlassen. Dreh um oder beginne neu.</p>}
      <div className="row mid">
        <button className="primary" onClick={() => {
          if (outside) return restart()
          setFlying(!flying)
        }}>{flying ? 'Pause' : outside ? 'Neu beginnen' : 'Fliegen'}</button>
        <button onClick={restart}>{exercise ? 'Neue Aufgabe' : 'Zurücksetzen'}</button>
        {exercise && <button onClick={() => setMap(!map)}>{map ? 'Karte ausblenden' : 'Karte einblenden'}</button>}
        <label>Zeitraffer <select value={speed} onChange={e => setSpeed(Number(e.target.value))}>{[1, 5, 10, 20].map(s => <option key={s} value={s}>{s}×</option>)}</select></label>
      </div>
      <Knoepfe name="Kurs" value={bug} set={heading} />
      <label className="slider">Wind aus<input type="range" min="0" max="350" step="10" value={wind.from} onChange={e => setWind({ ...wind, from: Number(e.target.value) })} /><span>{three(wind.from)}°</span></label>
      <label className="slider">Windstärke<input type="range" min="0" max="40" step="5" value={wind.kt} onChange={e => setWind({ ...wind, kt: Number(e.target.value) })} /><span>{wind.kt} kt</span></label>
      <p className="tip">{exercise ? `Halte ${HOLD} Sekunden Simulationszeit auf höchstens 2,5° Ablage.` : 'Das Luftfahrzeug auf der Karte kannst du mit Maus oder Finger verschieben.'} Eigengeschwindigkeit 90 kt, Variation 0°.</p>
    </section>
  )
}

function Standort({ nav, answered }: { nav: Station; answered: (ok: boolean) => void }) {
  const history = useHistory<{ task: ReturnType<typeof fixTask>; obs: number; chosen?: string }>(`radionav-${nav}`, () => { const task = fixTask(nav); return { task, obs: task.obs } }, e => !!e.chosen)
  const { task, obs, chosen } = history.entry
  const choose = (o: string) => {
    if (chosen) return
    history.patch({ chosen: o })
    answered(o === task.answer)
  }
  const forward = () => history.forward(() => { const t = fixTask(nav); return { task: t, obs: t.obs } })
  useKeys(k => {
    const o = task.options[Number(k) - 1]
    if (o) choose(o)
    else if (k === 'ArrowLeft') history.back()
    else if (k === 'ArrowRight' || chosen && k === 'Enter') forward()
  })
  const f = task.flight
  return (
    <section className="panel" key={history.i}>
      <div className="meta"><span>Standort bestimmen</span><span>{task.station}</span></div>
      <h2>{task.station === 'VOR' ? 'Auf welchem Radial bist du?' : `Steuerkurs ${three(f.hdg)}: Wie groß ist das QDM zum NDB?`}</h2>
      <div className="funkuhren">
        <svg viewBox="-104 -104 208 208" role="img" aria-label={task.station === 'VOR' ? 'VOR-Anzeige' : 'ADF-Anzeige'}>
          {task.station === 'VOR' ? <CdiDial obs={obs} value={cdi(f, obs)} /> : <BearingDial hdg={f.hdg} rel={relative(f)} rmi={false} nav="NDB" />}
        </svg>
      </div>
      {task.station === 'VOR' && <Obs value={obs} set={v => history.patch({ obs: v })} />}
      {task.options.map((o, i) => (
        <button key={o} className={`option ${chosen ? o === task.answer ? 'right' : o === chosen ? 'wrong' : '' : ''}`} disabled={!!chosen} onClick={() => choose(o)}>
          <kbd>{i + 1}</kbd>{task.station === 'VOR' ? 'Radial' : 'QDM'} {o}
        </button>
      ))}
      {chosen && (
        <div className="explain">
          <p className={chosen === task.answer ? 'pass' : 'fail'}>{chosen === task.answer ? 'Richtig.' : `Falsch. Richtig ist: ${task.answer}.`}</p>
          <p className="tip">{task.explain}</p>
          <Karte flight={f} nav={task.station} line={{ radial: radial(f), label: task.station === 'VOR' ? `R${three(radial(f))}` : `QDR ${three(radial(f))}` }} />
        </div>
      )}
      <Nav first={history.i === 0} done={!!chosen} focus back={history.back} forward={forward} />
    </section>
  )
}

/** Funknavigations-Simulator für VOR und NDB. */
export function RadioNav({ state, update }: Ctx) {
  const [nav, setNav] = useStored<Station>('funknav-station', 'VOR', ['VOR', 'NDB'])
  const [mode, setMode] = useStored('funknav-mode', 'Simulator', modes)
  const log = state.radionav ?? {}
  const count = (kind: string, ok: boolean) => update(s => ({ ...s, radionav: record(s.radionav ?? {}, kind, ok) }))
  const score = [['intercept', 'Anschneiden'], ['fix', 'Standort']] as const

  return (
    <>
      <div className="row modes">
        {(['VOR', 'NDB'] as const).map(n => <button key={n} className={n === nav ? 'chosen' : ''} onClick={() => setNav(n)}>{n}</button>)}
        <Rules of="radionav" />
      </div>
      <div className="row modes">
        {modes.map(m => <button key={m} className={m === mode ? 'chosen' : ''} onClick={() => setMode(m)}>{m}</button>)}
      </div>
      {mode === 'Standort'
        ? <Standort key={nav} nav={nav} answered={ok => count('fix', ok)} />
        : <Flug key={nav + mode} nav={nav} exercise={mode === 'Anschneiden'} solved={ok => count('intercept', ok)} />}
      <table>
        <tbody>
          {score.map(([k, name]) => {
            const l = log[k] ?? []
            return <tr key={k}><td>{name}</td><td>{!l.length ? 'noch nicht geübt' : k === 'intercept' ? `${l.length >= 10 ? 'mindestens ' : ''}${l.length} mal geschafft` : `${l.filter(Boolean).length} von ${l.length} richtig`}</td></tr>
          })}
        </tbody>
      </table>
    </>
  )
}
