/** Höhengrenze; min: „mindestens so viele ft über Grund“. */
export interface Limit { ft: number; ref: 'msl' | 'agl' | 'fl'; min?: number }
export type LonLat = [number, number]
export interface Airspace { group: string; type: string; name: string; floor: Limit; ceil: Limit; poly: LonLat[] }

/** Schreibweisen der Austro-Control-Datei: GND, 1000 FT AGL, 4500 FT (AMSL), FL 125, „… but at least 1000 FT AGL“ */
export function parseLimit(s: string): Limit {
  const t = s.trim().toUpperCase()
  if (t === 'GND') return { ft: 0, ref: 'agl' }
  const m = t.match(/^(FL ?(\d+)|(\d+) FT( AGL| AMSL)?)( BUT AT LEAST (\d+) FT AGL)?$/)
  if (!m) throw new Error(`Höhe nicht lesbar: ${s}`)
  const min = m[6] ? { min: +m[6] } : {}
  if (m[2]) return { ft: +m[2] * 100, ref: 'fl', ...min }
  return { ft: +m[3], ref: m[4] === ' AGL' ? 'agl' : 'msl', ...min }
}

export function fmtLimit({ ft, ref, min }: Limit) {
  const base = ref === 'fl' ? `FL ${ft / 100}` : ref === 'agl' ? (ft === 0 ? 'GND' : `${ft} ft AGL`) : `${ft} ft MSL`
  return min ? `${base} (mindestens ${min} ft AGL)` : base
}

/** Höhe einer Grenze in ft MSL über einem Gelände der Höhe ground (ft). FL wie bei Standarddruck. */
export const msl = (l: Limit, ground: number) => l.ref === 'agl' ? ground + l.ft : Math.max(l.ft, l.min ? ground + l.min : l.ft)

export function inPolygon([x, y]: LonLat, poly: LonLat[]) {
  let inside = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j]
    if (yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside
  }
  return inside
}
