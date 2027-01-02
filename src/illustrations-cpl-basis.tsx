// Gemeinsame Bausteine der Grafiken zum CPL(H)-Ausbau.
import { Bild, HeliSeite, Label, P, Pfeil } from './illustrations-basis'

const K = P.ink, W = P.white

/** Kasten mit Titelbalken und zentrierten Zeilen. */
export const Karte = ({ x, y, w, h, t, z, c = P.blue }: { x: number; y: number; w: number; h: number; t: string; z: string[]; c?: string }) => (
  <g><rect x={x} y={y} width={w} height={Math.max(h, 63 + (z.length - 1) * 19)} rx="10" fill={W} stroke={K} strokeWidth="2" /><path d={`M${x} ${y + 30} V${y + 10} Q${x} ${y} ${x + 10} ${y} H${x + w - 10} Q${x + w} ${y} ${x + w} ${y + 10} V${y + 30} Z`} fill={c} />
    <Label x={x + w / 2} y={y + 20} a="middle" b s={14} c={W}>{t}</Label>{z.map((t, i) => <Label key={i} x={x + w / 2} y={y + 51 + i * 19} a="middle" s={13}>{t}</Label>)}</g>
)

/** Rechentabelle: erste Spalte linksbündig, Rest rechtsbündig; letzte Zeile als Summe abgesetzt. */
export const Tabelle = ({ x, y, w, cols, rows, sum = true }: { x: number; y: number; w: number; cols: number[]; rows: string[][]; sum?: boolean }) => (
  <g><rect x={x} y={y} width={w} height={rows.length * 24 + 12} rx="8" fill={W} stroke={K} strokeWidth="2" />
    {rows.map((z, i) => <g key={i}>{(i === 1 || (sum && i === rows.length - 1)) && <path d={`M${x + 8} ${y + i * 24 + 7} H${x + w - 8}`} stroke={K} strokeWidth="1.2" />}
      {z.map((t, j) => <Label key={j} x={x + cols[j]} y={y + 23 + i * 24} a={j ? 'end' : 'start'} s={13} b={!i || (sum && i === rows.length - 1)}>{t}</Label>)}</g>)}</g>
)

/** Hebelbalken auf einer Schneide; Massen an Positionen in px. */
export const Balken = ({ y, dreh, massen }: { y: number; dreh: number; massen: [number, string, string, string?][] }) => (
  <g><rect x="50" y={y} width="580" height="10" rx="4" fill={K} /><path d={`M${dreh} ${y + 10} L${dreh - 22} ${y + 48} H${dreh + 22} Z`} fill={P.ochre} stroke={K} strokeWidth="2" />
    {massen.map(([x, t, u, c = P.blue]) => <g key={x}><rect x={x - 38} y={y - 46} width="76" height="46" rx="6" fill={c} stroke={K} strokeWidth="2" /><Label x={x} y={y - 26} a="middle" b c={W} s={13}>{t}</Label><Label x={x} y={y - 9} a="middle" c={W} s={12}>{u}</Label></g>)}</g>
)

/** Hubschrauber mit Mast, Schwerpunkt und Neigung; dx = Abstand des Schwerpunkts vom Mast (positiv = vorne). */
export const Haengend = ({ x, y, dx, grad, t, c }: { x: number; y: number; dx: number; grad: number; t: string; c: string }) => (
  <g><path d={`M${x} ${y - 78} V${y + 84}`} stroke={P.soft} strokeWidth="1.5" strokeDasharray="6 5" />
    <g transform={`rotate(${grad} ${x} ${y - 40})`}><HeliSeite x={x + 16} y={y} s={0.62} /><circle cx={x + dx} cy={y + 6} r="9" fill={W} stroke={K} strokeWidth="2" /><path d={`M${x + dx} ${y - 3} a9 9 0 0 1 9 9 h-9z M${x + dx} ${y + 15} a9 9 0 0 1 -9 -9 h9z`} fill={K} /></g>
    <Pfeil from={[x + dx, y + 22]} to={[x + dx, y + 70]} c={c} w={4} /><Label x={x} y={y + 108} a="middle" b c={c}>{t}</Label></g>
)

export { Bild }
