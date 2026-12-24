import { useState } from 'react'
import { Bild, Label, P, Pfeil } from '../illustrations-basis'
import { convert, deg, norm360, varText } from '../qcodes/qcodes'

const cx = 235, cy = 228, R = 148
const pt = (d: number, r: number): [number, number] => [cx + r * Math.sin(d * Math.PI / 180), cy - r * Math.cos(d * Math.PI / 180)]
const arc = (a: number, b: number, r: number) => {
  const d = norm360(b - a)
  if (!d) return ''
  return `M${pt(a, r).join(' ')} A${r} ${r} 0 ${d > 180 ? 1 : 0} 1 ${pt(b, r).join(' ')}`
}

/** Station, Luftfahrzeug und alle vier Peilungen. Variation: Ost positiv. */
export function Peilbild({ qdr, variation }: { qdr: number; variation: number }) {
  const qte = norm360(qdr + variation)
  // Hin- und Rückpfeil nebeneinander statt übereinander
  const side = [6 * Math.cos(qte * Math.PI / 180), 6 * Math.sin(qte * Math.PI / 180)]
  const shift = ([x, y]: [number, number], s: number): [number, number] => [x + s * side[0], y + s * side[1]]
  const [ax, ay] = pt(qte, R), [lx, ly] = pt(qte, R + 26)
  const [mx, my] = pt(variation, 196)
  const row = (y: number, code: 'QDR' | 'QTE' | 'QDM' | 'QUJ', ref: string, c: string) => <g>
    <Label x={470} y={y} c={c} b s={20}>{code}</Label>
    <Label x={534} y={y} b s={20}>{deg(convert(qdr, 'QDR', code, variation))}</Label>
    <Label x={606} y={y} c={P.soft} s={14}>{ref}</Label>
  </g>
  return (
    <Bild title={`Peilungen bei QDR ${deg(qdr)} und Variation ${varText(variation)}`}>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={P.soft} strokeDasharray="3 6" />
      <Pfeil from={[cx, cy]} to={[cx, 46]} c={P.ink} w={2} />
      {variation !== 0 && <line x1={cx} y1={cy} x2={mx} y2={my} stroke={P.ochre} strokeWidth="3" strokeDasharray="7 5" />}
      <Label x={cx + (variation > 0 ? -8 : 8)} y={34} a={variation > 0 ? 'end' : 'start'} b>TN</Label>
      {variation !== 0 && <Label x={mx + (variation > 0 ? 6 : -6)} y={my - 4} a={variation > 0 ? 'start' : 'end'} c={P.ochre} b>MN</Label>}
      <path d={arc(0, qte, 44)} fill="none" stroke={P.blue} strokeWidth="2.5" />
      <path d={arc(variation, qte, 60)} fill="none" stroke={P.blue} strokeWidth="2.5" strokeDasharray="5 4" />
      <Pfeil from={shift(pt(qte, 18), 1)} to={shift(pt(qte, R - 16), 1)} c={P.blue} w={4} />
      <Pfeil from={shift(pt(qte, R - 16), -1)} to={shift(pt(qte, 18), -1)} c={P.red} w={4} />
      <circle cx={cx} cy={cy} r="10" fill={P.ink} /><circle cx={cx} cy={cy} r="3.5" fill={P.paper} />
      <Label x={cx} y={cy + 30} a="middle" s={14} halo={P.paper}>Station</Label>
      <path d="M0 -16 L3 -4 L16 3 V7 L3 4 L2 12 L7 16 V18 L0 16 L-7 18 V16 L-2 12 L-3 4 L-16 7 V3 L-3 -4 Z" fill={P.red} transform={`translate(${ax} ${ay}) rotate(${qte + 180})`} />
      <Label x={lx} y={ly + 5} a="middle" s={14} halo={P.paper}>Lfz</Label>
      <Label x={470} y={70} b>Von der Station</Label>
      {row(102, 'QDR', 'ab MN', P.blue)}
      {row(132, 'QTE', 'ab TN', P.blue)}
      <Label x={470} y={188} b>Zur Station</Label>
      {row(220, 'QDM', 'ab MN', P.red)}
      {row(250, 'QUJ', 'ab TN', P.red)}
      <line x1="470" y1="274" x2="660" y2="274" stroke={P.soft} />
      <Label x={470} y={304} s={15}>Variation</Label><Label x={566} y={304} b s={17} c={P.ochre}>{varText(variation)}</Label>
      <Label x={470} y={338} s={14}>QTE = QDR + VAR(E)</Label>
      <Label x={470} y={360} s={14}>QDM = QDR ± 180°</Label>
      <Label x={470} y={382} s={14}>QUJ = QTE ± 180°</Label>
    </Bild>
  )
}

/** Kreuzpeilung: Die Linien mehrerer Peilstationen schneiden sich am Standort. */
export const Kreuzpeilung = (
  <Bild title="QTF: Standort aus der Kreuzpeilung dreier Peilstationen">
    <path d="M0 330 C90 300 170 360 270 340 S470 290 560 320 S650 350 680 340 V420 H0 Z" fill={P.moss} opacity="0.35" />
    {([[96, 96, 'Station A'], [590, 120, 'Station B'], [250, 372, 'Station C']] as const).map(([x, y, name]) => <g key={name}>
      <Pfeil from={[x, y]} to={[372 + (x - 372) * 0.09, 206 + (y - 206) * 0.09]} c={P.blue} w={3} />
      <path d={`M${x - 13} ${y + 16} L${x} ${y - 16} L${x + 13} ${y + 16} M${x - 8} ${y + 4} H${x + 8}`} fill="none" stroke={P.ink} strokeWidth="3" />
      <circle cx={x} cy={y - 18} r="5" fill={P.red} />
      <Label x={x} y={y + 36} a="middle" halo={P.paper} s={15}>{name}</Label>
    </g>)}
    <circle cx="372" cy="206" r="22" fill="none" stroke={P.red} strokeWidth="3" strokeDasharray="5 4" />
    <path d="M0 -16 L3 -4 L16 3 V7 L3 4 L2 12 L7 16 V18 L0 16 L-7 18 V16 L-2 12 L-3 4 L-16 7 V3 L-3 -4 Z" fill={P.red} transform="translate(372 206) rotate(70)" />
    <Label x={402} y={240} b halo={P.paper}>Dein Standort (QTF)</Label>
  </Bild>
)

/** Peilbild mit Reglern. Die Knöpfe gehen auch per Sprache und Fernsteuerung. */
export function Peilscheibe() {
  const [qdr, setQdr] = useState(90)
  const [variation, setVariation] = useState(5)
  const turn = (d: number) => setQdr(q => norm360(q + d))
  const vary = (d: number) => setVariation(v => Math.max(-20, Math.min(20, v + d)))
  return (
    <div className="figure illu-live">
      <Peilbild qdr={qdr} variation={variation} />
      <label className="slider">Position (QDR)<input type="range" min="0" max="359" value={qdr} onChange={e => setQdr(Number(e.target.value))} /><span>{deg(qdr)}</span></label>
      <label className="slider">Variation<input type="range" min="-20" max="20" value={variation} onChange={e => setVariation(Number(e.target.value))} /><span>{varText(variation)}</span></label>
      <div className="row mid">
        <button onClick={() => turn(-30)}>Position links</button>
        <button onClick={() => turn(30)}>Position rechts</button>
        <button onClick={() => vary(-5)}>Variation West</button>
        <button onClick={() => vary(5)}>Variation East</button>
      </div>
    </div>
  )
}
