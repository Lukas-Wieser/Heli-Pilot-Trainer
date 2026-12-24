/** Cyclic und Collective von Joystick oder Gamepad. Jede Funktion hat ihre eigene Achse, auch auf verschiedenen Geräten. */

export type Func = 'right' | 'forward' | 'collective'
export const FUNCS: Func[] = ['right', 'forward', 'collective']
/** nth unterscheidet baugleiche Geräte, die dieselbe Kennung melden. */
export interface Binding { id: string; nth: number; kind: 'axis' | 'button'; index: number; invert: boolean }
export type Bindings = Partial<Record<Func, Binding>>
export interface Pad { id: string; axes: readonly number[]; buttons: readonly { value: number }[] }
export interface Input extends Omit<Binding, 'invert'> { value: number }

const DEADZONE = 0.06 // Cyclic: Ruhelage eines Sticks ist selten genau 0
const MOVED = 0.5     // so weit muss sich eine Achse beim Zuordnen bewegen

/** Alle Achsen und Tasten aller Geräte mit ihrem aktuellen Wert. */
export function inputs(pads: readonly (Pad | null)[]): Input[] {
  const seen: Record<string, number> = {}
  return pads.flatMap(p => {
    if (!p) return []
    const nth = seen[p.id] = (seen[p.id] ?? -1) + 1
    return [
      ...p.axes.map((value, index) => ({ id: p.id, nth, kind: 'axis' as const, index, value })),
      ...p.buttons.map((b, index) => ({ id: p.id, nth, kind: 'button' as const, index, value: b.value })),
    ]
  })
}

const key = (i: Omit<Binding, 'invert'>) => `${i.id}|${i.nth}|${i.kind}|${i.index}`

/**
 * Die am weitesten bewegte Achse seit dem Start des Zuordnens. Die Bewegungsrichtung ist die positive
 * (rechts, vorn, Collective hoch). rest merkt sich die Ausgangslage, auch von später gemeldeten Geräten.
 */
export function detect(rest: Map<string, number>, now: Input[]): Binding | undefined {
  let best: Binding | undefined, far = MOVED
  for (const { value, ...i } of now) {
    const from = rest.get(key(i))
    if (from === undefined) { rest.set(key(i), value); continue }
    if (Math.abs(value - from) > far) { far = Math.abs(value - from); best = { ...i, invert: value < from } }
  }
  return best
}

/** Stellung je zugeordneter und angeschlossener Funktion: Cyclic -1..1, Collective 0..1. */
export function read(b: Bindings, now: Input[]): Partial<Record<Func, number>> {
  const at = new Map(now.map(i => [key(i), i.value]))
  const out: Partial<Record<Func, number>> = {}
  for (const f of FUNCS) {
    const s = b[f], v = s && at.get(key(s))
    if (!s || v === undefined) continue
    const clamped = Math.max(-1, Math.min(1, v))
    if (f === 'collective') {
      const up = s.kind === 'axis' ? (clamped * (s.invert ? -1 : 1) + 1) / 2 : s.invert ? 1 - clamped : clamped
      out[f] = up
    } else {
      const x = Math.abs(clamped) < DEADZONE ? 0 : Math.sign(clamped) * (Math.abs(clamped) - DEADZONE) / (1 - DEADZONE)
      out[f] = x && (s.invert ? -x : x)
    }
  }
  const l = Math.hypot(out.right ?? 0, out.forward ?? 0)
  if (l > 1) { if (out.right) out.right /= l; if (out.forward) out.forward /= l }
  return out
}
