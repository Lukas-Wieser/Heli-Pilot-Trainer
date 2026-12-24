import { Baum, Bild, HeliOben, HeliSeite, Label, Leiste, Linie, P, Pfeil } from './illustrations-basis'
import { EntryPath, paths } from './pattern/entry'
import { Figure, legEn, legs, rwy } from './pattern/tasks'

type Pt = [number, number]

/** Farbe und Beschriftung, wenn mehrere Einflüge in einem Bild stehen */
const ways: Record<EntryPath, { text: string; color: string }> = {
  begin: { text: 'am Beginn', color: P.red }, side: { text: '45 Grad', color: P.ink }, reverse: { text: 'außen herum', color: '#4f7048' },
  around: { text: 'außen herum', color: '#4f7048' }, over: { text: 'darüber: +500 ft', color: P.ochre },
  middle: { text: 'Platzmitte: Rundenhöhe', color: P.ink }, crosswind: { text: 'Querabflug: abgeraten', color: P.red },
}

export function PlatzBild({ f }: { f: Figure }) {
  return f.type === 'field' ? <Karte {...f} /> : <Seite {...f} />
}

/** Schematische Platzrunde, Norden oben. */
function Karte({ field, wind, runway, leg, fly, hide, entry, from }: Extract<Figure, { type: 'field' }>) {
  const heading = (runway ?? field.runways[0]) * 10
  const h = heading * Math.PI / 180
  const s = runway && field.dir[runway] === 'Rechts' ? 1 : -1
  /** t = längs in Startrichtung, c = quer nach rechts */
  // Beim Einflug braucht es Platz rundherum: kleiner und auf die Platzrunde zentriert
  const einflug = entry !== undefined || from !== undefined
  const k = einflug ? 0.72 : 1, shift = einflug && !hide ? -75 * s : 0
  const at = (t: number, c: number): Pt => [340 + k * (t * Math.sin(h) + (c + shift) * Math.cos(h)), 252 + k * ((c + shift) * Math.sin(h) - t * Math.cos(h))]
  const shown = (entry === 'join' ? ['begin', 'side'] : entry === 'opposite' ? ['around', 'middle', 'over', 'crosswind'] : entry ? [entry] : []) as EntryPath[]
  const d = (pts: Pt[]) => 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join(' L')
  const circuit = d([at(-60, 0), at(165, 0), at(165, s * 150), at(-165, s * 150), at(-165, 0), at(-60, 0)])
  const mid: Pt[] = [at(130, 0), at(165, s * 75), at(0, s * 150), at(-165, s * 75), at(-130, 0)]
  const course = [0, s * 90, 180, s * 270, 0].map(a => heading + a)
  const w = (wind.from + 180) * Math.PI / 180
  const numbers = runway ? [[runway, -82], [field.runways.find(r => r !== runway)!, 82]] : field.runways.map(r => [r, r === field.runways[0] ? -82 : 82])
  return (
    <Bild title={`Schema ${field.name}`} h={520} bg="#dfe3c8">
      {[[60, 440], [88, 462], [596, 90], [622, 118], [590, 456], [52, 210]].map(([x, y]) => <Baum key={`${x}${y}`} x={x} y={y} />)}
      <Linie d={d([at(-72, 0), at(72, 0)])} c={P.ink} w={26 * k} />
      <Linie d={d([at(-60, 0), at(60, 0)])} c={P.white} w={2} dash="10 8" />
      {numbers.map(([r, t]) => { const [x, y] = at(t, 0); return <Label key={r} x={x} y={y + 6} a="middle" b halo={P.paper}>{rwy(r)}</Label> })}
      {(() => { const [x, y] = at(entry === 'opposite' ? -150 : entry === 'over' ? 60 : entry === 'middle' ? -60 : 0, (hide || !runway ? 1 : -s) * (28 + 34 * Math.abs(Math.cos(h))) / k); return <Label x={x} y={y + 5} a="middle" s={13} halo={P.paper}>Piste (runway)</Label> })()}
      {runway && !hide && <Linie d={circuit} c={P.blue} w={3} dash="9 7" />}
      {runway && !hide && <Pfeil from={at(-20, s * 150)} to={at(-60, s * 150)} c={P.blue} w={3} />}
      {leg && mid.map(([x, y], i) => legs[i] === leg && !fly && <HeliOben key={i} x={x} y={y} s={0.22} rot={course[i]} />)}
      {leg && fly && mid.map(([x, y], i) => legs[i] === leg && <g key={i}><HeliOben x={x} y={y} s={0.22} rot={course[i]} />
        <Label x={x} y={y + 52} a="middle" b c={P.redDark} halo={P.paper}>{leg}</Label>
        <Label x={x} y={y + 70} a="middle" s={14} c={P.redDark} halo={P.paper}>{legEn[leg]}</Label></g>)}
      {fly && !leg && <>
        {mid.map(([x, y], i) => <g key={i}><Label x={x} y={y - 32} a="middle" s={15} b halo={P.paper}>{legs[i]}</Label>
          <Label x={x} y={y - 15} a="middle" s={13} halo={P.paper}>{legEn[legs[i]]}</Label></g>)}
        <g><animateMotion dur="14s" repeatCount="indefinite" rotate="auto" path={circuit} /><HeliOben x={0} y={0} s={0.2} rot={90} /></g>
      </>}
      {shown.map(c => {
        const color = shown.length > 1 ? ways[c].color : P.red
        const pts = paths[c].map(([t, q]) => at(t, s * q)), [a, b] = pts, end = pts[pts.length - 1]
        const rot = Math.atan2(b[0] - a[0], a[1] - b[1]) * 180 / Math.PI
        return <g key={c}><Linie d={d(pts)} c={color} w={4} dash={c === 'crosswind' ? '10 8' : undefined} /><Pfeil from={pts[pts.length - 2]} to={end} c={color} w={4} /><HeliOben x={a[0]} y={a[1]} s={0.18} rot={rot} />
          {entry === 'join' && <Label x={a[0]} y={a[1] + 44} a="middle" s={14} b c={color} halo={P.paper}>{ways[c].text}</Label>}</g>
      })}
      {entry === 'opposite' && <g>
        <rect x="452" y="372" width="214" height="104" rx="10" fill={P.paper} />
        {shown.map((c, i) => <g key={c}><Linie d={`M464 ${392 + i * 23} H492`} c={ways[c].color} w={4} dash={c === 'crosswind' ? '10 8' : undefined} />
          <Label x={502} y={397 + i * 23} s={13} b>{ways[c].text}</Label></g>)}
      </g>}
      {from !== undefined && (() => {
        const r = from * Math.PI / 180, x = 340 + 205 * Math.sin(r), y = 252 - 190 * Math.cos(r)
        return <HeliOben x={x} y={y} s={0.22} rot={from + 180} />
      })()}
      <g>
        <rect x="14" y="14" width="124" height="112" rx="10" fill={P.paper} />
        <Label x={76} y={34} a="middle" s={13} b>Wind {String(wind.from).padStart(3, '0')}° / {wind.kt} kt</Label>
        <Pfeil from={[76 - 30 * Math.sin(w), 82 + 30 * Math.cos(w)]} to={[76 + 30 * Math.sin(w), 82 - 30 * Math.cos(w)]} c={P.red} w={5} />
      </g>
      <Pfeil from={[646, 58]} to={[646, 20]} /><Label x={646} y={76} a="middle" b>N</Label>
      <Leiste y={486}>{field.icao} {field.name} · Schema, nicht maßstäblich, keine Anflugkarte</Leiste>
    </Bild>
  )
}

/** Endanflug von der Seite: 1 m Entfernung = 1 px, Höhe im selben Maßstab, damit der Winkel stimmt. */
function Seite({ distance, height, angle }: Extract<Figure, { type: 'approach' }>) {
  const x0 = 620, y0 = 340
  const k = Math.min(1, 520 / distance, 250 / ((height ?? 0) / 3.28084 || 1))
  const x = x0 - distance * k
  const y = height === undefined ? 150 : y0 - height / 3.28084 * k
  const ray = (a: number): Pt => [x0 - 540, y0 - 540 * Math.tan(a * Math.PI / 180)]
  return (
    <Bild title="Endanflug von der Seite" h={420} bg="#dbe8ea">
      <rect y={y0} width="680" height="80" fill="#a9b77f" />
      {[70, 110, 140].map(t => <Baum key={t} x={t} y={y0} s={0.7} />)}
      <ellipse cx={x0} cy={y0} rx="26" ry="5" fill={P.ink} /><Label x={x0} y={y0 + 24} a="middle" s={14} b>Aufsetzpunkt (touchdown)</Label>
      {angle !== undefined && <>
        <path d={`M${x0} ${y0} L${ray(12).join(' ')} L${ray(7).join(' ')} Z`} fill={P.moss} opacity="0.35" />
        <Label x={ray(12)[0] + 6} y={ray(12)[1] - 6} s={14}>12°</Label><Label x={ray(7)[0] + 6} y={ray(7)[1] + 16} s={14}>7°</Label>
      </>}
      {height !== undefined && <Linie d={`M${x} ${y} L${x0} ${y0}`} c={P.red} w={2.5} dash="7 6" />}
      <HeliSeite x={x - 8} y={y - 14} s={0.34} />
      <Pfeil from={[x, y0 + 40]} to={[x0, y0 + 40]} both /><Label x={(x + x0) / 2} y={y0 + 62} a="middle" b halo="#a9b77f">{distance} m</Label>
      {height !== undefined && <><Linie d={`M${x} ${y} V${y0}`} c={P.soft} dash="4 5" /><Label x={x + 8} y={(y + y0) / 2 + 12} b halo="#dbe8ea">{Math.round(height)} ft</Label></>}
      {angle !== undefined && <Label x={x0 - 10} y={70} a="end" s={22} b c={P.redDark}>{angle}°</Label>}
    </Bild>
  )
}
