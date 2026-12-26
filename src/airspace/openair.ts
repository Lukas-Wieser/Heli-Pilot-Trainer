/** Leser für das OpenAir-Format (Luftraumdateien, z. B. von Austro Control). */
export interface Limit { ft: number; ref: 'msl' | 'agl' | 'fl' }
export type LonLat = [number, number]
export interface Airspace { cls: string; name: string; floor: Limit; ceil: Limit; poly: LonLat[] }

export function parseLimit(s: string): Limit {
  const t = s.trim().toUpperCase()
  if (/^(GND|SFC|0$)/.test(t)) return { ft: 0, ref: 'agl' }
  if (/^UNL/.test(t)) return { ft: 66000, ref: 'fl' }
  const fl = t.match(/^FL\s*(\d+)/)
  if (fl) return { ft: +fl[1] * 100, ref: 'fl' }
  const m = t.match(/^(\d+(?:\.\d+)?)\s*(FT|F|M(?!SL))?\s*(AGL|GND|SFC|AMSL|MSL|ASFC)?/)
  if (!m) throw new Error(`Höhe nicht lesbar: ${s}`)
  return { ft: Math.round(+m[1] * (m[2] === 'M' ? 3.28084 : 1)), ref: /AGL|GND|SFC|ASFC/.test(m[3] ?? '') ? 'agl' : 'msl' }
}

export const fmtLimit = ({ ft, ref }: Limit) =>
  ref === 'fl' ? (ft >= 66000 ? 'unbegrenzt' : `FL ${ft / 100}`) : ref === 'agl' ? (ft === 0 ? 'GND' : `${ft} ft AGL`) : `${ft} ft MSL`

/** "48:12:30 N 016:22:00 E" (Sekunden oder Dezimalminuten) → [lon, lat] */
export function parsePoint(s: string): LonLat {
  const m = [...s.toUpperCase().matchAll(/(\d+(?::\d+(?:\.\d+)?){0,2}(?:\.\d+)?)\s*([NSEW])/g)]
  const deg = (v: string, dir: string) => v.split(':').reduce((sum, x, i) => sum + +x / 60 ** i, 0) * (dir === 'S' || dir === 'W' ? -1 : 1)
  if (m.length !== 2) throw new Error(`Koordinate nicht lesbar: ${s}`)
  return [deg(m[1][1], m[1][2]), deg(m[0][1], m[0][2])]
}

const NM = 1.852
const km = (lat: number) => ({ x: 111.32 * Math.cos(lat * Math.PI / 180), y: 111.2 })
/** Punkt in Richtung brg (Grad rechtweisend) und Abstand r (NM) */
const offset = ([lon, lat]: LonLat, brg: number, r: number): LonLat =>
  [lon + r * NM * Math.sin(brg * Math.PI / 180) / km(lat).x, lat + r * NM * Math.cos(brg * Math.PI / 180) / km(lat).y]
const polar = (c: LonLat, p: LonLat) => {
  const x = (p[0] - c[0]) * km(c[1]).x, y = (p[1] - c[1]) * km(c[1]).y
  return { r: Math.hypot(x, y) / NM, brg: Math.atan2(x, y) * 180 / Math.PI }
}
function arc(c: LonLat, r: number, from: number, to: number, dir: 1 | -1): LonLat[] {
  const sweep = (((to - from) * dir) % 360 + 360) % 360 || 360
  const n = Math.max(2, Math.ceil(sweep / 5))
  return Array.from({ length: n + 1 }, (_, i) => offset(c, from + dir * sweep * i / n, r))
}

export function parseOpenAir(text: string): Airspace[] {
  const out: Airspace[] = []
  let cur: Partial<Airspace> & { poly: LonLat[] } | undefined
  let center: LonLat | undefined, dir: 1 | -1 = 1
  const close = () => {
    if (cur?.cls && cur.floor && cur.ceil && cur.poly.length > 2) out.push({ cls: cur.cls, name: cur.name ?? cur.cls, floor: cur.floor, ceil: cur.ceil, poly: cur.poly })
    cur = undefined
  }
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(/\*.*$/, '').trim()
    if (!line) continue
    const [, cmd, rest = ''] = line.match(/^(\S+)\s*(.*)$/)!
    switch (cmd.toUpperCase()) {
      case 'AC': close(); cur = { cls: rest.trim(), poly: [] }; center = undefined; dir = 1; break
      case 'AN': if (cur) cur.name = rest.trim(); break
      case 'AL': if (cur) cur.floor = parseLimit(rest); break
      case 'AH': if (cur) cur.ceil = parseLimit(rest); break
      case 'V': {
        const [k, v] = rest.split('=').map(s => s.trim())
        if (k.toUpperCase() === 'X') center = parsePoint(v)
        if (k.toUpperCase() === 'D') dir = v === '-' ? -1 : 1
        break
      }
      case 'DP': cur?.poly.push(parsePoint(rest)); break
      case 'DC': if (cur && center) cur.poly.push(...arc(center, +rest, 0, 360, 1)); break
      case 'DA': if (cur && center) { const [r, a, b] = rest.split(',').map(Number); cur.poly.push(...arc(center, r, a, b, dir)) } break
      case 'DB': if (cur && center) {
        const [a, b] = rest.split(',').map(parsePoint)
        const from = polar(center, a), to = polar(center, b)
        // Anfang und Ende exakt übernehmen, dazwischen der Bogen
        cur.poly.push(a, ...arc(center, (from.r + to.r) / 2, from.brg, to.brg, dir).slice(1, -1), b)
      } break
    }
  }
  close()
  return out
}

export function inPolygon([x, y]: LonLat, poly: LonLat[]) {
  let inside = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j]
    if (yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside
  }
  return inside
}

/** Höhe einer Grenze in ft MSL über einem Gelände der Höhe ground (ft). FL wie bei Standarddruck. */
export const msl = (l: Limit, ground: number) => l.ref === 'agl' ? ground + l.ft : l.ft
