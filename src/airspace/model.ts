import gelaende from '../content/gelaende.json'
import luftraum from '../content/luftraum.json'
import { Airspace, inPolygon, LonLat, msl } from './openair'

export const stand = luftraum.stand
export const spaces = luftraum.spaces as unknown as Airspace[]
export const border = gelaende.border as LonLat[][]
export const { lon0, lon1, lat0, lat1, w, h } = gelaende
const bytes = Uint8Array.from(atob(gelaende.heights), c => c.charCodeAt(0))
export const heights = new Int16Array(bytes.buffer)

export const FT = 0.3048
const KX = 111.32 * Math.cos(47.6 * Math.PI / 180), KY = 111.2
/** Szene in km: x nach Osten, z nach Süden */
export const toXZ = ([lon, lat]: LonLat): [number, number] => [(lon - 13.35) * KX, -(lat - 47.6) * KY]
export const toLonLat = (x: number, z: number): LonLat => [13.35 + x / KX, 47.6 - z / KY]

/** Geländehöhe in m, zwischen den Rasterpunkten gemittelt */
export function ground([lon, lat]: LonLat) {
  const x = Math.min(w - 1.001, Math.max(0, (lon - lon0) / (lon1 - lon0) * (w - 1)))
  const y = Math.min(h - 1.001, Math.max(0, (lat1 - lat) / (lat1 - lat0) * (h - 1)))
  const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j
  const at = (a: number, b: number) => heights[b * w + a]
  return (at(i, j) * (1 - fx) + at(i + 1, j) * fx) * (1 - fy) + (at(i, j + 1) * (1 - fx) + at(i + 1, j + 1) * fx) * fy
}

export const groups = [
  { id: 'ctr', label: 'CTR', color: '#ff5d5d', on: true },
  { id: 'c', label: 'C', color: '#4d8dff', on: true },
  { id: 'd', label: 'D', color: '#a06bff', on: true },
  { id: 'e', label: 'E', color: '#3ecf7a', on: false },
  { id: 'zone', label: 'TMZ/RMZ', color: '#ffb454', on: true },
  { id: 'gebiet', label: 'Beschränkt/Gefahr', color: '#ff4fb0', on: false },
  { id: 'sonst', label: 'Sonstige', color: '#9fb2c8', on: false },
] as const
export type GroupId = typeof groups[number]['id']

export function groupOf({ cls, name }: Airspace): GroupId {
  const c = cls.toUpperCase()
  if (c === 'CTR' || /\bCTR\b/i.test(name)) return 'ctr'
  if (c === 'TMZ' || c === 'RMZ' || /\b(TMZ|RMZ)\b/i.test(name)) return 'zone'
  if (['R', 'Q', 'P'].includes(c)) return 'gebiet'
  if (c === 'C' || c === 'D' || c === 'E') return c.toLowerCase() as GroupId
  return 'sonst'
}

export interface Hit { space: Airspace; group: GroupId; floor: number; ceil: number }
/** Alle Lufträume über einem Punkt, von oben nach unten; Grenzen in ft MSL. */
export function column(p: LonLat): Hit[] {
  const g = ground(p) / FT
  return spaces.filter(s => inPolygon(p, s.poly))
    .map(space => ({ space, group: groupOf(space), floor: msl(space.floor, g), ceil: msl(space.ceil, g) }))
    .sort((a, b) => b.floor - a.floor || b.ceil - a.ceil)
}
