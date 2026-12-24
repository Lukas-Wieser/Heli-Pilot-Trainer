import { useEffect, useRef, useState } from 'react'
import { Binding, Bindings, detect, Func, FUNCS, inputs, read } from './joystick'

const KEY = 'pilot-trainer:joystick'
const LABELS: Record<Func, [string, string]> = {
  right: ['Cyclic quer', 'Cyclic nach rechts bewegen'],
  forward: ['Cyclic längs', 'Cyclic nach vorn drücken'],
  collective: ['Collective', 'Collective nach oben bewegen'],
}
const saved = (): Bindings => { try { return JSON.parse(localStorage.getItem(KEY) ?? '{}') } catch { return {} } }
export const hasGamepads = () => typeof navigator.getGamepads === 'function'

/** Fragt die Geräte bei jedem Bild ab. Nur Änderungen gehen weiter, damit Maus und Touch daneben nutzbar bleiben. */
export function useJoystick(apply: (v: Partial<Record<Func, number>>) => void) {
  const [bindings, setBindings] = useState<Bindings>(saved)
  const [learning, setLearning] = useState<Func>()
  const [devices, setDevices] = useState('')
  const [open, setOpen] = useState(false)
  const latest = useRef(apply)
  latest.current = apply
  const last = useRef<Partial<Record<Func, number>>>({})
  const active = open || Object.keys(bindings).length > 0

  useEffect(() => localStorage.setItem(KEY, JSON.stringify(bindings)), [bindings])
  useEffect(() => {
    if (!active || !hasGamepads()) return
    const rest = new Map<string, number>()
    let frame = 0
    const tick = () => {
      const pads = [...navigator.getGamepads()], now = inputs(pads)
      setDevices(pads.flatMap(p => p ? [p.id] : []).join('\n'))
      if (learning) {
        const found = detect(rest, now)
        if (found) { setBindings(b => ({ ...b, [learning]: found })); setLearning(undefined) }
      } else {
        const changed: Partial<Record<Func, number>> = {}
        for (const [f, v] of Object.entries(read(bindings, now)) as [Func, number][]) {
          const old = last.current[f]
          if (old === undefined || Math.abs(v - old) > 0.005 || v === 0 && old !== 0) changed[f] = last.current[f] = v
        }
        if (Object.keys(changed).length) latest.current(changed)
      }
      frame = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(frame)
  }, [active, bindings, learning])

  return {
    open, toggle: () => { setOpen(!open); setLearning(undefined) }, bindings, learning, devices: devices ? devices.split('\n') : [],
    learn: (f?: Func) => setLearning(f),
    change: (f: Func, b?: Binding) => { delete last.current[f]; setBindings(old => ({ ...old, [f]: b })) },
  }
}

export function JoystickPanel({ j }: { j: ReturnType<typeof useJoystick> }) {
  return (
    <div className="rh-joy">
      <p>{j.devices.length ? `Erkannt: ${j.devices.join(', ')}` : 'Noch kein Gerät erkannt. Anschließen und eine Taste darauf drücken.'}</p>
      {FUNCS.map(f => {
        const b = j.bindings[f], [name, todo] = LABELS[f]
        return (
          <div className="rh-joy-row" key={f}>
            <b>{name}</b>
            <span>{j.learning === f ? `${todo} …` : b ? `${b.kind === 'axis' ? 'Achse' : 'Taste'} ${b.index + 1} · ${b.id}` : 'nicht zugeordnet'}</span>
            <button className={j.learning === f ? 'on' : ''} onClick={() => j.learn(j.learning === f ? undefined : f)}>{j.learning === f ? 'Abbrechen' : 'Zuordnen'}</button>
            {b && <button onClick={() => j.change(f, { ...b, invert: !b.invert })}>Umkehren</button>}
            {b && <button onClick={() => j.change(f)}>Entfernen</button>}
          </div>
        )
      })}
    </div>
  )
}
