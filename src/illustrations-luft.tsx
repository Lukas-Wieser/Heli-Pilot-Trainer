import type { ReactNode } from 'react'
import { Bild, Label, Linie, P, Verlauf, Wolke } from './illustrations-basis'

const K = P.ink
const zahl = (n: number) => n.toLocaleString('de-DE').replace(/\./g, '\u202f')

/* Schichten: lineare Höhenskala, 4 px je km. Temperatur nach U.S. Standard Atmosphere 1976 (bis 32 km gleich ISA). */
const Y = (km: number) => 526 - km * 4, T = (c: number) => 472 + c * 1.5
const VERLAUF: [number, number][] = [[0, 15], [11, -56.5], [20, -56.5], [32, -44.5], [47, -2.5], [51, -2.5], [71, -58.5], [85, -86.2], [91, -86.2], [100, -78], [110, -33], [118, 71]]
const schichten = (
  <Bild title="Schichten der Atmosphäre mit Höhen in Fuß und Kilometern und Temperaturverlauf" h={600}>
    <defs><Verlauf id="sch-t" von="#101a38" bis="#233a63" /><Verlauf id="sch-m" von="#2a4674" bis="#3a628f" /><Verlauf id="sch-s" von="#437199" bis="#7fb0c9" /><Verlauf id="sch-u" von="#9cc7d6" bis="#dcebe8" />
      <linearGradient id="sch-p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d8566b" stopOpacity="0" /><stop offset="0.45" stopColor="#d8566b" stopOpacity="0.55" /><stop offset="1" stopColor="#7be3a5" stopOpacity="0.9" /></linearGradient>
      <linearGradient id="sch-r"><stop offset="0" stopColor="#000" /><stop offset="0.3" stopColor="#fff" /><stop offset="0.7" stopColor="#fff" /><stop offset="1" stopColor="#000" /></linearGradient><mask id="sch-k"><rect x="170" y="40" width="136" height="100" fill="url(#sch-r)" /></mask></defs>
    <rect x="150" y="40" width="530" height={Y(85) - 40} fill="url(#sch-t)" /><rect x="150" y={Y(85)} width="530" height="140" fill="url(#sch-m)" /><rect x="150" y={Y(50)} width="530" height="156" fill="url(#sch-s)" /><rect x="150" y={Y(11)} width="530" height="44" fill="url(#sch-u)" />
    {[[180, 58], [262, 90], [330, 52], [420, 78], [505, 56], [596, 100], [640, 64], [300, 128], [566, 150]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.3" fill={P.white} />)}
    {/* Polarlicht, leuchtende Nachtwolken, Ozon, Wetter */}
    <path d="M170 74 C196 58 214 84 240 66 C262 52 282 76 306 60 V112 C282 124 262 100 240 116 C214 130 196 108 170 124 Z" fill="url(#sch-p)" mask="url(#sch-k)" />
    <path d="M172 196 C200 188 222 200 250 193 M190 203 C216 196 240 207 268 199" stroke="#d6ecf5" strokeWidth="2.6" fill="none" strokeLinecap="round" opacity="0.85" />
    <rect x="150" y={Y(35)} width="530" height="80" fill="#fff" opacity="0.13" />
    <path d="M150 526 L190 508 L214 516 L246 498 L282 518 L320 512 L352 526 Z" fill="#6d8c86" /><path d="M246 498 L236 505 L245 507 L252 504 L257 505 Z" fill={P.white} />
    <Wolke x={410} y={510} s={0.24} /><g transform="translate(-200 0)"><path d="M548 519 V500 C536 500 540 490 526 488 H594 C578 490 584 500 572 502 V519 Z" fill={P.white} /><path d="M548 519 V512 H572 V519 Z" fill="#b9c4cc" /><path d="M562 517 l-4 5 h5 l-3 4" stroke={P.ochre} strokeWidth="1.6" fill="none" /></g>
    {/* Grenzen */}
    {[11, 50, 85].map(k => <path key={k} d={`M150 ${Y(k)} H680`} stroke={k === 11 ? K : P.white} strokeWidth="2" />)}
    <path d={`M150 ${Y(100)} H680`} stroke={P.white} strokeWidth="1.3" strokeDasharray="7 5" opacity="0.8" />
    {/* Temperatur */}
    <Linie d={`M${VERLAUF.map(([k, c]) => `${T(c)} ${Y(k)}`).join(' L')}`} c={P.white} w={7} /><Linie d={`M${VERLAUF.map(([k, c]) => `${T(c)} ${Y(k)}`).join(' L')}`} c={P.red} w={4} />
    {([[0, 15, '+15 °C', 10, -7], [20, -56.5, '−56,5 °C', 12, 5], [49, -2.5, '−2,5 °C', 12, 14], [88, -86.2, '−86 °C', 14, 4]] as const).map(([k, c, t, dx, dy]) => <g key={t}><circle cx={T(c)} cy={Y(k)} r="5" fill={P.white} stroke={P.red} strokeWidth="2.5" /><Label x={T(c) + dx} y={Y(k) + dy} a={dx < 0 ? 'end' : 'start'} s={14} b c={k === 0 ? P.redDark : P.white}>{t}</Label></g>)}
    {/* Höhenskala */}
    <rect y="40" width="150" height="486" fill={P.paper} /><path d="M150 40 V526" stroke={K} strokeWidth="2.5" />
    <Label x={78} y={28} a="end" b s={16}>Fuß</Label><Label x={140} y={28} a="end" s={14} c={P.soft}>km</Label>
    {[0, 11, 20, 50, 85, 100].map(k => { const f = k === 11 ? 36090 : k * 3280.84; return <g key={k}><path d={`M143 ${Y(k)} H150`} stroke={K} strokeWidth="2.5" /><Label x={78} y={Y(k) + (k ? 5 : 1)} a="end" b s={16}>{zahl(k > 11 ? Math.round(f / 1000) * 1000 : f)}</Label><Label x={138} y={Y(k) + (k ? 5 : 1)} a="end" s={14} c={P.soft}>{k}</Label></g> })}
    {/* Namen rechts */}
    <Label x={666} y={92} a="end" b c={P.white}>Thermosphäre</Label><Label x={666} y={Y(85) - 6} a="end" s={14} c="#c9d9e8">Mesopause</Label>
    <Label x={666} y={262} a="end" b c={P.white}>Mesosphäre</Label><Label x={666} y={Y(50) - 6} a="end" s={14} c="#dbe8f0">Stratopause</Label>
    <Label x={666} y={362} a="end" b c={P.white}>Stratosphäre</Label><Label x={666} y={Y(11) - 6} a="end" s={14} c={K}>Tropopause</Label><Label x={666} y={511} a="end" b>Troposphäre</Label>
    <Label x={166} y={422} s={14} c={P.white} b>Ozonschicht</Label><Label x={166} y={440} s={13} c={P.white}>ca. 49 000 bis 115 000 ft</Label>
    <Label x={164} y={144} s={13} c="#c9d9e8">Polarlicht</Label><Label x={164} y={226} s={13} c="#dbe8f0">leuchtende Nachtwolken</Label><Label x={164} y={502} s={14}>Wetter</Label>
    <Label x={398} y={60} a="middle" s={14} c="#ffb3a6">Temperatur</Label>
    <Label x={666} y={Y(100) - 7} a="end" s={13} c="#c9d9e8">Grenze zum Weltraum</Label>
    <rect y="526" width="680" height="74" fill={K} /><Label x={340} y={553} a="middle" c={P.white} b s={16}>Tropopause: in ISA 36 090 ft (11 km)</Label><Label x={340} y={579} a="middle" c="#c4ced5" s={15}>Pol ca. 26 000 ft (8 km), Äquator 53 000–59 000 ft (16–18 km)</Label>
  </Bild>
)

/* ISA, exakt gerechnet bis 20 km (geopotentielle Höhe). */
const isaT = (m: number) => m < 11000 ? 15 - 0.0065 * m : -56.5
const isaP = (m: number) => m < 11000 ? 1013.25 * (1 - 0.0065 * m / 288.15) ** 5.25588 : 226.32 * Math.exp(-(m - 11000) / 6341.62)
const HY = (ft: number) => 420 - ft / 200, TX = (c: number) => 296 + c * 2, PX = (p: number) => 146 + p * 0.19
const kurve = (f: (m: number) => number) => `M${Array.from({ length: 67 }, (_, i) => Math.min(i * 1000, 65617)).map(ft => `${f(ft * 0.3048).toFixed(1)} ${HY(ft).toFixed(1)}`).join(' L')}`
const ZEILEN = [65617, 36089, 30000, 18000, 10000, 5000, 0]
const isa = (
  <Bild title="ISA: Temperatur und Druck über der Höhe in Fuß und Metern" h={540}>
    <defs><Verlauf id="isa-s" von="#6fa2bd" bis="#a9cddb" /><Verlauf id="isa-u" von="#bcdbe2" bis="#eef3ea" /></defs>
    <Label x={78} y={34} a="end" b s={16}>Fuß</Label><Label x={136} y={34} a="end" s={14} c={P.soft}>km</Label>
    <rect x="146" y="50" width="200" height={HY(36089) - 50} fill="url(#isa-s)" /><rect x="146" y={HY(36089)} width="200" height={420 - HY(36089)} fill="url(#isa-u)" />
    <clipPath id="isa-k"><rect x="146" y="50" width="200" height="370" /></clipPath><g clipPath="url(#isa-k)"><path d="M146 420 L176 398 L196 408 L226 382 L262 410 L300 402 L346 420 Z" fill="#8fa9a3" opacity="0.7" /></g>
    {[10, 20, 30, 40, 50, 60].map(k => <path key={k} d={`M146 ${HY(k * 1000)} H346`} stroke={P.white} strokeWidth="1.2" opacity="0.8" />)}
    <path d={`M146 ${HY(36089)} H346`} stroke={K} strokeWidth="2" strokeDasharray="8 5" />
    <Linie d={kurve(m => PX(isaP(m)))} c={P.blue} w={4.5} /><Linie d={kurve(m => TX(isaT(m)))} c={P.white} w={7} /><Linie d={kurve(m => TX(isaT(m)))} c={P.red} w={4.5} />
    <path d="M146 50 V420 H346" fill="none" stroke={K} strokeWidth="2.5" />
    {[0, 10, 20, 30, 40, 50, 60, 70].map(k => <g key={k}><path d={`M140 ${HY(k * 1000)} H146`} stroke={K} strokeWidth="2.5" /><Label x={78} y={HY(k * 1000) + 5} a="end" s={15} b>{zahl(k * 1000)}</Label><Label x={136} y={HY(k * 1000) + 5} a="end" s={13} c={P.soft}>{(k * 0.3048).toLocaleString('de-DE', { maximumFractionDigits: 1 })}</Label></g>)}
    <Label x={194} y={136} s={14} b c={P.redDark}>konstant −56,5 °C</Label><Label x={338} y={HY(36089) - 7} a="end" s={14}>Tropopause</Label><Label x={164} y={336} s={14} b c={P.blue}>Druck</Label><Label x={338} y={286} a="end" s={14} b c={P.redDark}>Temperatur</Label>
    {[-60, -40, -20, 0, 20].map(c => <g key={c}><path d={`M${TX(c)} 420 V426`} stroke={P.red} strokeWidth="2" /><Label x={TX(c)} y={440} a="middle" s={13} c={P.red}>{String(c).replace('-', '−')}</Label></g>)}<Label x={136} y={440} a="end" s={13} c={P.red}>°C</Label>
    {[0, 500, 1000].map(p => <g key={p}><path d={`M${PX(p)} 446 V451`} stroke={P.blue} strokeWidth="2" /><Label x={PX(p)} y={464} a="middle" s={13} c={P.blue}>{p}</Label></g>)}<path d="M146 446 H346" stroke={P.blue} strokeWidth="1.5" /><Label x={136} y={464} a="end" s={13} c={P.blue}>hPa</Label>
    {/* Tabelle */}
    <rect x="364" y="50" width="304" height="262" fill={P.white} /><rect x="364" y="50" width="304" height="46" fill={K} />
    {([[436, 'Fuß', ''], [500, 'Meter', ''], [576, 'Temp.', '°C'], [656, 'Druck', 'hPa']] as const).map(([x, a, b]) => <g key={a}><Label x={x} y={b ? 69 : 78} a="end" s={14} b c={P.white}>{a}</Label>{b && <Label x={x} y={87} a="end" s={13} c="#b9c4cc">{b}</Label>}</g>)}
    {ZEILEN.map((ft, i) => { const m = ft * 0.3048, y = 118 + i * 30, grenz = ft === 36089 || !ft; return <g key={ft}>{grenz && <rect x="364" y={y - 20} width="304" height="30" fill="#f6e3cf" />}
      <Label x={436} y={y} a="end" s={15} b>{zahl(ft === 36089 ? 36090 : ft === 65617 ? 65620 : ft)}</Label><Label x={500} y={y} a="end" s={14} c={P.soft}>{zahl(Math.round(m))}</Label><Label x={576} y={y} a="end" s={15} c={P.red}>{isaT(m).toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 }).replace('-', '−')}</Label><Label x={656} y={y} a="end" s={15} c={P.blue}>{ft ? isaP(m).toFixed(0) : '1013,25'}</Label></g> })}
    <rect x="364" y="326" width="304" height="138" fill={P.white} /><rect x="364" y="326" width="5" height="138" fill={P.red} />
    <Label x={380} y={350} s={15} b>Abnahme bis zur Tropopause</Label><Label x={380} y={372} s={15}>1,98 °C je 1000 ft</Label><Label x={380} y={391} s={14} c={P.soft}>0,65 °C je 100 m</Label>
    <Label x={380} y={422} s={15} b>In Meereshöhe</Label><Label x={380} y={444} s={14}>Dichte 1,225 kg/m³, trockene Luft</Label>
    <rect y="480" width="680" height="60" fill={K} /><Label x={340} y={505} a="middle" c={P.white} b s={16}>ISA-Temperatur ≈ 15 − 2 × Höhe in Tausend Fuß</Label><Label x={340} y={526} a="middle" c="#c4ced5" s={14}>Beispiel 10 000 ft: 15 − 20 = −5 °C. Gilt bis zur Tropopause.</Label>
  </Bild>
)

export const luftBilder: Record<string, ReactNode> = { schichten, isa }
