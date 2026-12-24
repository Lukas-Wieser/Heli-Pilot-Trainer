import type { ReactNode } from 'react'
import { Baum, Bild, HeliSeite, Label, Leiste, Linie, P, Pfeil, Verlauf } from './illustrations-basis'

const K = P.ink, WARM = '#e8a98f', KALT = '#a9c9dc'
type Pt = [number, number]

/* ---------- Bausteine ---------- */
/** Wolkenrand aus Bögen durch die Punkte (im Uhrzeigersinn), unten gerade geschlossen. */
const bausch = (pts: Pt[]) => `M${pts[0].join(' ')} ` + pts.slice(1).map((p, i) => { const r = Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]) * 0.56; return `A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${p.join(' ')}` }).join(' ') + ' Z'
const Ballen = ({ pts, hell = '#fffdf7', dunkel = '#aebcc4', id }: { pts: Pt[]; hell?: string; dunkel?: string; id: string }) =>
  <g><defs><Verlauf id={id} von={hell} bis={dunkel} /></defs><path d={bausch(pts)} fill={`url(#${id})`} /></g>
/** Haufenwolke mit flacher Basis: x = Mitte, y = Basis. */
const Cu = ({ x, y, w = 100, h = 60, id, dunkel }: { x: number; y: number; w?: number; h?: number; id: string; dunkel?: string }) =>
  <Ballen id={id} dunkel={dunkel} pts={([[-0.5, 0], [-0.46, 0.3], [-0.3, 0.52], [-0.16, 0.86], [0.08, 1], [0.26, 0.74], [0.42, 0.44], [0.5, 0]] as Pt[]).map(([a, b]) => [+(x + a * w).toFixed(1), +(y - b * h).toFixed(1)])} />
/** Schichtwolke: flache, leicht wellige Bank. */
const Schicht = ({ x, y, w, h, c = '#c3ced3', o = 1 }: { x: number; y: number; w: number; h: number; c?: string; o?: number }) =>
  <path opacity={o} fill={c} d={`M${x} ${y + h * 0.6} C${x + w * 0.05} ${y} ${x + w * 0.2} ${y + h * 0.15} ${x + w * 0.35} ${y + h * 0.08} S${x + w * 0.7} ${y - h * 0.05} ${x + w * 0.85} ${y + h * 0.15} S${x + w} ${y + h * 0.4} ${x + w} ${y + h * 0.65} C${x + w * 0.9} ${y + h} ${x + w * 0.7} ${y + h * 0.9} ${x + w * 0.5} ${y + h} S${x + w * 0.08} ${y + h * 1.05} ${x} ${y + h * 0.6} Z`} />
const Regen = ({ x, y, w, h, n = 14, c = P.blue }: { x: number; y: number; w: number; h: number; n?: number; c?: string }) =>
  <path stroke={c} strokeWidth="2" strokeLinecap="round" opacity="0.75" d={Array.from({ length: n * 3 }, (_, i) => { const a = x + ((i % n) + 0.5 * (Math.floor(i / n) % 2)) * w / n, b = y + Math.floor(i / n) * h / 3 + (i * 7) % 9; return `M${a.toFixed(1)} ${b.toFixed(1)} l-4 ${(h / 4.5).toFixed(1)}` }).join(' ')} />
const Hagel = ({ pts }: { pts: Pt[] }) => <g>{pts.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill={P.white} stroke={P.blue} strokeWidth="1.5" />)}</g>
const Blitz = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M8 0 L-12 32 H0 L-8 62 L18 24 H5 L16 0 Z" fill="#ffc93c" stroke={P.ochre} strokeWidth="1.5" strokeLinejoin="round" />
const Sonne = ({ x, y, r = 24 }: { x: number; y: number; r?: number }) => <g><circle cx={x} cy={y} r={r * 1.7} fill="#ffe9a8" opacity="0.45" /><circle cx={x} cy={y} r={r} fill="#ffd45e" /></g>
const Mond = ({ x, y, r = 22 }: { x: number; y: number; r?: number }) => <path d={`M${x} ${y - r} A${r} ${r} 0 1 0 ${x + r} ${y} A${r * 0.78} ${r * 0.78} 0 0 1 ${x} ${y - r} Z`} fill="#f6e6b0" />
const Sterne = ({ pts }: { pts: Pt[] }) => <g fill={P.white}>{pts.map(([x, y]) => <circle key={`${x}`} cx={x} cy={y} r="1.6" />)}</g>
/** Gekrümmter Strömungspfeil: Pfad endet bei to, Spitze in Richtung rot (0 = rechts). */
const Strom = ({ d, to, rot, c, w = 9, dash }: { d: string; to: Pt; rot: number; c: string; w?: number; dash?: string }) =>
  <g><path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash} /><path d="M12 0 L-5 -11 V11 Z" fill={c} transform={`translate(${to[0]} ${to[1]}) rotate(${rot}) scale(${Math.max(0.7, w / 9)})`} /></g>
const HT = ({ x, y, t, r = 20 }: { x: number; y: number; t: 'H' | 'T'; r?: number }) => <g><circle cx={x} cy={y} r={r} fill={t === 'H' ? P.blue : P.red} /><text x={x} y={y + r * 0.38} textAnchor="middle" fontSize={r * 1.1} fontWeight="700" fill={P.white}>{t}</text></g>
const Kasten = ({ x, y, w, h, c = P.blue, t, u }: { x: number; y: number; w: number; h?: number; c?: string; t: string; u?: string[] }) =>
  <g><rect x={x} y={y} width={w} height={h ?? 30 + (u?.length ?? 0) * 20} fill={P.paper} /><rect x={x} y={y} width="5" height={h ?? 30 + (u?.length ?? 0) * 20} fill={c} /><Label x={x + 14} y={y + 21} s={15} b>{t}</Label>{u?.map((z, i) => <Label key={z} x={x + 14} y={y + 41 + i * 20} s={14}>{z}</Label>)}</g>
const Himmel = ({ id, w = 680, h, x = 0, y = 0, von = '#7fb2ca', bis = '#e9e6cf' }: { id: string; w?: number; h: number; x?: number; y?: number; von?: string; bis?: string }) =>
  <><defs><Verlauf id={id} von={von} bis={bis} /></defs><rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} /></>

/* ---------- Druck ---------- */
const barometer = (
  <Bild title="Quecksilberbarometer und Dosenbarometer im Schnitt" h={430}>
    <rect x="340" width="340" height="394" fill="#e4ead9" />
    <Label x={16} y={30} b s={19}>Quecksilberbarometer</Label><Label x={356} y={30} b s={19}>Dosenbarometer</Label>
    <defs><linearGradient id="bm-hg" x1="0" x2="1"><stop offset="0" stopColor="#7d8a93" /><stop offset="0.35" stopColor="#dfe6ea" /><stop offset="1" stopColor="#66727b" /></linearGradient></defs>
    <path d="M146 60 Q146 48 158 48 Q170 48 170 60 V330 H146 Z" fill={P.white} stroke={K} strokeWidth="3" />
    <path d="M66 304 H250 V356 H66 Z" fill="#a9b4bb" /><rect x="148" y="104" width="20" height="230" fill="url(#bm-hg)" /><path d="M146 296 V334 M170 296 V334" stroke={K} strokeWidth="3" /><Linie d="M66 280 V358 H250 V280" w={4} />
    <Pfeil from={[100, 206]} to={[100, 298]} c={P.blue} w={6} /><Pfeil from={[216, 206]} to={[216, 298]} c={P.blue} w={6} />
    <Label x={92} y={194} a="middle" s={15} c={P.blue} b>Luftdruck</Label>
    <Linie d="M178 104 H300 M256 304 H300" w={1.5} dash="5 4" /><Pfeil from={[286, 104]} to={[286, 304]} c={P.red} both /><Label x={278} y={160} a="end" c={P.red} b s={16}>760 mm</Label>
    <Label x={184} y={76} s={14}>luftleer</Label><Linie d="M180 72 H162" w={1.5} /><Label x={158} y={380} a="middle" s={14}>Der Luftdruck trägt die Säule.</Label>
    <path d="M384 268 q8 -10 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 V320 q-8 10 -16 0 t-16 0 t-16 0 t-16 0 t-16 0 t-16 0 Z" fill="#d9b566" stroke={K} strokeWidth="3" /><Label x={432} y={299} a="middle" s={14} b>luftleer</Label>
    <rect x="370" y="330" width="290" height="12" fill={P.soft} /><Linie d="M432 262 V212 L560 196" w={5} /><circle cx="432" cy="212" r="5" fill={P.ochre} /><Linie d="M500 330 V206" w={5} c={P.soft} /><circle cx="500" cy="204" r="6" fill={P.white} stroke={K} strokeWidth="3" />
    <circle cx="592" cy="136" r="66" fill="#141b22" stroke={K} strokeWidth="5" />
    {[960, 980, 1000, 1020, 1040].map((v, i) => { const a = (-90 + i * 45) * Math.PI / 180, x = 592 + 37 * Math.sin(a), y = 136 - 40 * Math.cos(a); return <g key={v}><path d={`M${592 + 62 * Math.sin(a)} ${136 - 62 * Math.cos(a)} L${592 + 55 * Math.sin(a)} ${136 - 55 * Math.cos(a)}`} stroke={P.white} strokeWidth="2.5" />{i % 2 === 0 && <text x={x} y={y + (i === 2 ? 8 : 4)} fontSize="13" fill={P.white} textAnchor="middle">{v}</text>}</g> })}
    <path d="M589 142 L611 90 L597 145 Z" fill="#ffb13c" /><circle cx="592" cy="140" r="6" fill="#ffb13c" /><Label x={592} y={178} a="middle" c={P.white} s={14}>hPa</Label><Linie d="M560 196 L584 146" w={2.5} c={P.soft} />
    <Pfeil from={[400, 96]} to={[400, 252]} c={P.blue} w={6} /><Pfeil from={[464, 96]} to={[464, 200]} c={P.blue} w={6} /><Label x={370} y={82} s={15} b c={P.blue}>Luftdruck</Label>
    <Label x={356} y={366} s={14}>Steigt der Druck, wird die Dose flacher.</Label><Label x={356} y={384} s={14}>So arbeitet auch der Höhenmesser.</Label>
    <Leiste y={394} h={36}>Normaldruck: 1013,25 hPa = 760 mm Quecksilbersäule</Leiste>
  </Bild>
)

/* Druckkurve nach ISA berechnet; Höhe 0–40 000 ft auf 330 px, Druck 0–1013 hPa auf 380 px. */
const isaP = (ft: number) => { const h = ft * 0.3048; return h <= 11000 ? 1013.25 * (1 - 2.25577e-5 * h) ** 5.25588 : 226.32 * Math.exp(-(h - 11000) / 6341.62) }
const dy = (ft: number) => 370 - ft / 40000 * 330, dx = (hpa: number) => 90 + hpa / 1013.25 * 370
const stufeBand = (ft: number, c: string) => { const p = isaP(ft), p2 = p - 50; let f = ft; while (isaP(f) > p2) f += 20; return <g key={ft}><path d={`M90 ${dy(ft)} H${dx(p)} V370 H${dx(p2)} V${dy(f)} H90 Z`} fill={c} opacity="0.35" /><path d={`M90 ${dy(ft)} H${dx(p)} V370 M90 ${dy(f)} H${dx(p2)} V370`} fill="none" stroke={c} strokeWidth="2" /></g> }
const hoehenstufe = (
  <Bild title="Druckabnahme mit der Höhe und barometrische Höhenstufe" h={440}>
    <Himmel id="hs-h" x={90} y={40} w={384} h={330} von="#4f8fb0" bis="#e9eedd" />
    {stufeBand(0, P.ochre)}{stufeBand(18000, P.red)}
    <Linie w={5} c={P.blue} d={'M' + Array.from({ length: 41 }, (_, i) => `${dx(isaP(i * 1000)).toFixed(1)} ${dy(i * 1000).toFixed(1)}`).join(' L')} />
    {[0, 10000, 20000, 30000, 40000].map(f => <Label key={f} x={80} y={dy(f) + 5} a="end" s={14}>{f.toLocaleString('de-AT').replace(/\./g, ' ')}</Label>)}
    <Label x={16} y={26} b s={15}>Höhe in ft</Label><Linie d="M90 40 V370 H474" w={2.5} />
    {[0, 250, 500, 750, 1000].map(p => <g key={p}><path d={`M${dx(p)} 370 v6`} stroke={K} strokeWidth="2" /><Label x={dx(p)} y={392} a="middle" s={14}>{p}</Label></g>)}<Label x={478} y={392} s={14} b>hPa</Label>
    <circle cx={dx(isaP(18000))} cy={dy(18000)} r="7" fill={P.white} stroke={P.blue} strokeWidth="4" /><Label x={dx(isaP(18000)) + 14} y={dy(18000) + 24} b s={15} halo="#cfe0dc">18 000 ft: halber Druck</Label>
    <Kasten x={490} y={60} w={178} c={P.red} t="In 18 000 ft" u={['1 hPa ≈ 48 ft (15 m)', 'dünne Luft,', 'große Stufe']} />
    <Kasten x={490} y={262} w={178} c={P.ochre} t="Am Boden" u={['1 hPa ≈ 27 ft (8 m)', 'dichte Luft,', 'kleine Stufe']} />
    <Leiste y={404} h={36}>Beide Streifen sind 50 hPa breit, oben brauchst du dafür mehr Höhe</Leiste>
  </Bild>
)

/* ---------- Feuchte und Wolken ---------- */
/* Sättigung 9,4 / 17,3 / 30,4 g/m³ bei 10 / 20 / 30 °C; Inhalt immer 9,4 g/m³. */
const feuchte = (
  <Bild title="Gleiche Wasserdampfmenge bei drei Temperaturen: relative Feuchte und Taupunkt" h={430}>
    <Label x={16} y={30} b s={19}>Immer gleich viel Wasserdampf: 9,4 g je m³</Label>
    {([[10, 9.4, '100 %', P.blue], [20, 17.3, '54 %', P.ochre], [30, 30.4, '31 %', P.red]] as const).map(([t, m, rf, c], i) => { const x = 40 + i * 215, H = m * 7.4, top = 294 - H, f = 9.4 * 7.4; return (
      <g key={t}><rect x={x} y={294 - f} width="150" height={f} fill={P.blue} opacity="0.55" />
        {Array.from({ length: 18 }, (_, k) => <circle key={k} cx={x + 14 + (k * 47) % 124} cy={294 - 8 - (k * 29) % 56} r="4" fill={P.blue} />)}
        <path d={`M${x} ${top - 8} V294 H${x + 150} V${top - 8}`} fill="none" stroke={K} strokeWidth="4" strokeLinejoin="round" /><path d={`M${x} ${top} H${x + 150}`} stroke={c} strokeWidth="3" strokeDasharray="7 5" />
        {i > 0 && <Label x={x + 75} y={top + 22} a="middle" s={14}>noch Platz</Label>}
        <Label x={x + 75} y={i ? top - 14 : top - 32} a="middle" s={14}>fasst {String(m).replace('.', ',')} g</Label>{!i && <Label x={x + 75} y={top - 12} a="middle" s={15} b c={P.redDark}>gesättigt</Label>}
        <Label x={x + 75} y={324} a="middle" b s={20} c={c}>{t} °C</Label><Label x={x + 75} y={350} a="middle" s={16}>rel. Feuchte {rf}</Label></g>) })}
    <Pfeil from={[610, 372]} to={[70, 372]} c={P.blue} w={4} /><Label x={340} y={390} a="middle" s={14} b c={P.blue}>abkühlen: Bei 10 °C ist der Taupunkt erreicht</Label>
    <Leiste y={400} h={30}>Bei 20 °C beträgt der Spread also 20 − 10 = 10 °C</Leiste>
  </Bild>
)

const Paket = ({ x, y, r, t, c }: { x: number; y: number; r: number; t: string; c: string }) => <g><circle cx={x} cy={y} r={r} fill={c} opacity="0.85" stroke={P.white} strokeWidth="2.5" /><Label x={x} y={y + 6} a="middle" b s={17} c={P.white}>{t}</Label></g>
const adiabat = (
  <Bild title="Trockenadiabatischer und feuchtadiabatischer Aufstieg über 1000 Meter" h={440}>
    <Himmel id="ad-h" h={400} /><path d="M0 372 C160 356 420 384 680 362 V400 H0 Z" fill="#6d8a55" />
    <Label x={190} y={26} a="middle" b s={18}>trocken (ungesättigt)</Label><Label x={490} y={26} a="middle" b s={18}>feucht (gesättigt)</Label>
    <path d="M340 14 V360" stroke={P.white} strokeWidth="2" strokeDasharray="6 6" />
    {[0, 500, 1000].map((h, i) => <g key={h}><path d={`M66 ${330 - i * 120} H660`} stroke={K} strokeWidth="1" strokeDasharray="3 6" opacity="0.5" /><Label x={58} y={335 - i * 120} a="end" s={14}>{h} m</Label></g>)}
    <Pfeil from={[180, 290]} to={[180, 146]} c={P.white} w={5} />
    <Paket x={180} y={330} r={27} t="20°" c={P.red} /><Paket x={180} y={210} r={33} t="15°" c="#b8603f" /><Paket x={180} y={90} r={40} t="10°" c={P.blue} />
    <Cu id="ad-c" x={480} y={270} w={200} h={222} dunkel="#8fa0aa" /><Pfeil from={[480, 290]} to={[480, 146]} c={P.white} w={5} />
    <Paket x={480} y={330} r={27} t="20°" c={P.red} /><Paket x={480} y={210} r={33} t="17°" c="#c45238" /><Paket x={480} y={90} r={40} t="14°" c="#a8674c" />
    <Label x={238} y={160} b c={P.blue} s={15}>−1 °C</Label><Label x={238} y={178} s={14}>je 100 m</Label>
    <Label x={628} y={150} a="middle" b c={P.redDark} s={15}>−0,6 °C</Label><Label x={628} y={168} a="middle" s={14}>je 100 m</Label><Label x={628} y={204} a="middle" s={14}>Kondensation</Label><Label x={628} y={222} a="middle" s={14}>gibt Wärme ab</Label>
    <Leiste y={400} h={40}>Das Luftpaket dehnt sich beim Aufsteigen aus und kühlt dabei ab</Leiste>
  </Bild>
)

const stabil = (
  <Bild title="Labile Schichtung, stabile Schichtung und Inversion im Vergleich" h={450}>
    {([['labil', P.red, 'Paket bleibt wärmer', 'und steigt weiter'], ['stabil', P.blue, 'Paket wird kälter', 'und sinkt zurück'], ['Inversion', P.ochre, 'oben wärmer:', 'wirkt wie ein Deckel']] as const).map(([n, c, a, b], i) => { const x = i * 228; return (
      <g key={n} transform={`translate(${x} 0)`}>
        <Himmel id={`sb-${i}`} w={224} h={196} /><path d="M0 180 C60 170 150 188 224 176 V196 H0 Z" fill="#6d8a55" />
        {i === 0 && <><Cu id="sb-c1" x={112} y={132} w={120} h={112} dunkel="#8fa0aa" /><Pfeil from={[112, 172]} to={[112, 70]} c={P.red} w={5} /></>}
        {i === 1 && <><Schicht x={8} y={74} w={208} h={26} /><Schicht x={20} y={100} w={190} h={20} c="#aebcc4" /><Strom d="M80 168 C80 130 130 130 134 152" to={[134, 156]} rot={86} c={P.blue} w={6} /></>}
        {i === 2 && <><rect y="92" width="224" height="88" fill="#cbbf9f" opacity="0.7" /><path d="M0 92 H224" stroke={P.red} strokeWidth="4" strokeDasharray="12 7" /><Label x={112} y={84} a="middle" s={14} b>Sperrschicht</Label><Strom d="M70 170 C70 112 98 108 118 108" to={[122, 108]} rot={0} c={P.ochre} w={6} /><Label x={150} y={150} a="middle" s={14}>Dunst</Label></>}
        <rect y="196" width="224" height="28" fill={c} /><Label x={112} y={216} a="middle" b c={P.white}>{n}</Label>
        <Linie d="M24 240 V362 H214" /><Label x={30} y={250} s={14}>Höhe</Label><Label x={214} y={380} a="end" s={14}>wärmer →</Label>
        <Linie d={['M184 362 L74 250', 'M160 362 L128 250', 'M116 362 L160 306 L132 250'][i]} c={P.blue} w={4.5} /><Linie d={['M184 362 L112 250', 'M160 362 L76 250', 'M116 362 L50 250'][i]} c={P.red} w={3.5} dash="8 5" />
        <Label x={112} y={400} a="middle" s={14}>{a}</Label><Label x={112} y={418} a="middle" s={14} b>{b}</Label></g>) })}
    <g transform="translate(0 424)"><rect width="680" height="26" fill={K} /><path d="M120 13 h34" stroke="#8fc6e0" strokeWidth="4" /><Label x={162} y={18} c={P.white} s={14}>Umgebungsluft</Label><path d="M380 13 h34" stroke="#ff9a88" strokeWidth="4" strokeDasharray="8 5" /><Label x={422} y={18} c={P.white} s={14}>aufsteigendes Paket</Label></g>
  </Bild>
)

const thermik = (
  <Bild title="Thermische Wolkenbildung und Schätzung der Wolkenbasis" h={440}>
    <Himmel id="th-h" h={400} /><Sonne x={612} y={56} />
    <path d="M0 356 C180 340 460 362 680 344 V400 H0 Z" fill="#6d8a55" /><path d="M170 352 L330 350 L360 400 H140 Z" fill="#d9bd6a" /><path d="M200 351 L184 400 M232 351 L226 400 M264 351 L268 400 M298 350 L312 400" stroke="#b99643" strokeWidth="2" />
    <Cu id="th-c" x={250} y={150} w={250} h={124} dunkel="#93a5af" /><path d="M20 150 H470" stroke={P.blue} strokeWidth="2.5" strokeDasharray="9 6" />
    {[206, 250, 294].map((x, i) => <Pfeil key={x} from={[x, 338]} to={[x + (1 - i) * -4, 166]} c={P.red} w={4.5} />)}
    <path d="M590 92 L330 330" stroke="#ffd45e" strokeWidth="5" opacity="0.7" strokeDasharray="14 8" />
    <Pfeil from={[90, 350]} to={[90, 152]} both /><Label x={82} y={250} a="end" b s={16}>3200 ft</Label>
    <Label x={24} y={140} b c={P.blue} s={15}>Basis</Label><Label x={250} y={112} a="middle" s={15} b>12 °C: gesättigt</Label>
    <Label x={250} y={388} a="middle" s={15} b>20 °C am Boden, Taupunkt 12 °C</Label>
    <Kasten x={470} y={166} w={198} c={P.blue} t="Basis schätzen" u={['Spread 20 − 12 = 8 °C', '8 × 400 ft = 3200 ft', '8 × 125 m = 1000 m']} />
    <Leiste y={400} h={40}>Spread × 400 ft = Höhe der Cumulusbasis über Grund</Leiste>
  </Bild>
)

const stau = (
  <Bild title="Staubewölkung an der Luvseite eines Gebirges" h={430}>
    <Himmel id="st-h" h={390} /><path d="M380 390 L470 250 L520 280 L600 190 L680 260 V390 Z" fill="#a9bfc2" opacity="0.8" />
    <path d="M0 390 V352 C120 348 200 330 262 262 C300 218 330 150 372 120 C410 140 430 220 476 276 C530 338 600 350 680 352 V390 Z" fill="#7a8f7a" /><path d="M372 120 C410 140 430 220 476 276 C530 338 600 350 680 352 V390 H380 Z" fill="#64786a" />
    <path d="M372 120 C352 134 338 160 324 184 L346 176 L360 194 L378 172 L400 186 C392 154 384 130 372 120 Z" fill={P.white} />
    <Ballen id="st-c" dunkel="#7d8d98" pts={[[122, 232], [116, 200], [134, 164], [170, 142], [204, 106], [256, 92], [302, 62], [356, 58], [398, 74], [420, 104], [412, 134], [384, 124], [352, 146], [318, 190], [284, 232]]} />
    <Regen x={130} y={238} w={140} h={92} />
    <path d="M16 234 H290" stroke={P.blue} strokeWidth="2.5" strokeDasharray="9 6" /><Label x={8} y={208} s={13} b c={P.blue}>Kondensa-</Label><Label x={8} y={225} s={13} b c={P.blue}>tionsniveau</Label>
    <Strom d="M16 312 C120 308 200 296 268 214 C296 180 316 140 340 108" to={[345, 101]} rot={-54} c={P.white} w={7} />
    <Label x={14} y={294} b s={16}>feuchte Luft</Label><Label x={60} y={376} b c={P.white}>Luv: Regen, schlechte Sicht</Label><Label x={664} y={376} a="end" b c={P.white}>Lee: Luft sinkt ab</Label>
    <Label x={452} y={120} s={15}>Gipfel in Wolken</Label><Linie d="M446 116 L418 118" w={1.5} />
    <Leiste y={390} h={40}>Hebung am Berg: Die Wolke entsteht ab dem Kondensationsniveau</Leiste>
  </Bild>
)

const Tag = ({ x, y, children }: { x: number; y: number; children: string }) => <Label x={x} y={y} a="middle" s={14} b halo="#dbe7e6">{children}</Label>
const stockwerke = (
  <Bild title="Wolkenstockwerke in mittleren Breiten mit den zehn Wolkengattungen" h={520}>
    <Himmel id="sw-h" h={480} von="#4c88aa" bis="#eef0df" /><rect y="150" width="680" height="150" fill={P.white} opacity="0.13" />
    <path d="M0 462 C200 448 480 470 680 456 V480 H0 Z" fill="#6d8a55" />
    <path d="M96 150 H680 M96 300 H680" stroke={P.white} strokeWidth="2" strokeDasharray="8 6" />
    {([['hoch', '16 500–', '45 000 ft', 44], ['mittel', '6500–', '23 000 ft', 194], ['tief', 'bis', '6500 ft', 344]] as const).map(([t, a, b, y]) => <g key={t}><rect x="0" y={y - 24} width="92" height="68" fill={P.paper} /><Label x={10} y={y - 4} b s={16}>{t}</Label><Label x={10} y={y + 16} s={14}>{a}</Label><Label x={10} y={y + 34} s={14}>{b}</Label></g>)}
    <Ballen id="sw-cb" dunkel="#6f7f8a" pts={[[118, 440], [112, 392], [130, 346], [122, 296], [140, 246], [132, 196], [146, 146], [126, 112], [104, 84], [128, 62], [178, 54], [236, 60], [282, 74], [262, 102], [230, 126], [236, 180], [228, 240], [242, 300], [234, 356], [250, 402], [244, 440]]} /><Regen x={136} y={442} w={100} h={24} n={12} c={K} /><Blitz x={196} y={396} s={0.9} />
    <Tag x={184} y={96}>Cumulonimbus</Tag>
    <g fill="none" stroke={P.white} strokeWidth="3" strokeLinecap="round"><path d="M322 54 c24 -30 40 -14 30 -4 M326 60 c40 -26 74 -30 100 -26 M330 70 c34 -16 70 -18 104 -12 M346 84 c26 -10 50 -10 74 -6" /></g><Tag x={376} y={118}>Cirrus</Tag>
    <g fill={P.white}>{Array.from({ length: 36 }, (_, i) => <ellipse key={i} cx={468 + (i % 9) * 11 + (Math.floor(i / 9) % 2) * 5} cy={42 + Math.floor(i / 9) * 13} rx="4" ry="3" />)}</g><Tag x={514} y={118}>Cirrocumulus</Tag>
    <Schicht x={584} y={36} w={94} h={46} c={P.white} o={0.4} /><circle cx="630" cy="58" r="8" fill="#fff3b8" /><circle cx="630" cy="58" r="25" fill="none" stroke="#fff3b8" strokeWidth="2.5" /><Tag x={628} y={118}>Cirrostratus</Tag>
    {[[306, 206], [340, 200], [374, 208], [322, 230], [358, 232], [392, 228]].map(([x, y], i) => <Cu key={i} id={`sw-ac${i}`} x={x} y={y} w={32} h={18} />)}<Tag x={350} y={262}>Altocumulus</Tag>
    <Schicht x={424} y={188} w={128} h={44} c="#b5c0c5" /><circle cx="486" cy="210" r="8" fill="#e9e2c6" opacity="0.8" /><Tag x={488} y={262}>Altostratus</Tag>
    <Ballen id="sw-ns" hell="#a7b3ba" dunkel="#5d6b76" pts={[[566, 352], [560, 300], [572, 244], [600, 218], [640, 214], [680, 220], [680, 352]]} /><Regen x={572} y={356} w={106} h={92} n={12} c={K} /><Label x={622} y={296} a="middle" s={14} b c={P.white}>Nimbostratus</Label>
    <Cu id="sw-cu" x={318} y={416} w={92} h={74} /><Tag x={318} y={440}>Cumulus</Tag>
    {[[404, 370], [446, 366], [488, 372]].map(([x, y], i) => <Cu key={i} id={`sw-sc${i}`} x={x} y={y} w={52} h={28} dunkel="#8595a0" />)}<Tag x={448} y={352 - 24}>Stratocumulus</Tag>
    <Schicht x={384} y={394} w={166} h={24} c="#a8b4ba" /><Tag x={466} y={440}>Stratus</Tag>
    <Leiste y={480} h={40}>Cu und Cb wachsen durch die Stockwerke. Höhen nicht maßstäblich.</Leiste>
  </Bild>
)

/* ---------- Wind ---------- */
const Spirale = ({ x, y, t }: { x: number; y: number; t: 'H' | 'T' }) => (
  <g>{[128, 92, 56].map((r, i) => <ellipse key={r} cx={x} cy={y} rx={r} ry={r * 0.78} fill="none" stroke={K} strokeWidth="1.5" opacity={0.5 + i * 0.1} />)}
    {[0, 90, 180, 270].map(a => <g key={a} transform={`translate(${x} ${y}) scale(1 0.78) rotate(${a}) translate(${-x} ${-y})`}>{t === 'T'
      ? <Strom d={`M${x + 104} ${y + 26} C${x + 104} ${y - 20} ${x + 82} ${y - 44} ${x + 56} ${y - 50}`} to={[x + 52, y - 50]} rot={188} c={P.blue} w={5} />
      : <Strom d={`M${x + 30} ${y - 44} C${x + 66} ${y - 48} ${x + 94} ${y - 26} ${x + 104} ${y + 14}`} to={[x + 105, y + 18]} rot={78} c={P.blue} w={5} />}</g>)}
    <HT x={x} y={y} t={t} r={22} /></g>
)
const hochtief = (
  <Bild title="Tief und Hoch auf der Nordhalbkugel, oben Draufsicht, unten Querschnitt" h={520}>
    <rect width="680" height="262" fill="#cddcc0" /><path d="M0 60 C80 90 90 170 40 262 H0 Z M560 0 C600 50 680 60 680 60 V0 Z" fill="#a9c9d6" />
    <Label x={12} y={24} b s={15}>Draufsicht: Bodenwind</Label><Spirale x={180} y={138} t="T" /><Spirale x={500} y={138} t="H" />
    <Label x={180} y={256} a="middle" s={15} b halo="#cddcc0">gegen den Uhrzeigersinn hinein</Label><Label x={500} y={256} a="middle" s={15} b halo="#cddcc0">im Uhrzeigersinn heraus</Label>
    <g transform="translate(0 262)"><Himmel id="ht-h" h={218} /><path d="M0 200 H680 V218 H0 Z" fill="#6d8a55" /><Label x={12} y={24} b s={15}>Querschnitt</Label>
      <Cu id="ht-c1" x={180} y={104} w={210} h={72} dunkel="#73838e" /><Regen x={110} y={108} w={46} h={66} n={5} /><Regen x={214} y={108} w={46} h={66} n={5} />
      <Pfeil from={[180, 192]} to={[180, 64]} c={P.red} w={7} /><Pfeil from={[500, 56]} to={[500, 184]} c={P.blue} w={7} /><Sonne x={614} y={50} r={18} />
      <Strom d="M292 34 H452" to={[456, 34]} rot={0} c={P.white} w={5} dash="12 7" /><Strom d="M460 190 H226" to={[222, 190]} rot={180} c={P.white} w={6} />
      <Label x={340} y={180} a="middle" b s={15}>Wind am Boden</Label><Label x={384} y={58} a="middle" s={14}>Ausgleich in der Höhe</Label>
      <Label x={196} y={134} s={14} b halo="#e4e6d2">steigt</Label><Label x={514} y={112} s={14} b>sinkt, erwärmt sich,</Label><Label x={514} y={130} s={14} b>Wolken lösen sich auf</Label><HT x={180} y={204} t="T" r={13} /><HT x={500} y={204} t="H" r={13} /></g>
    <Leiste y={480} h={40}>Enge Isobaren bedeuten starken Wind</Leiste>
  </Bild>
)

/* Kräftegleichgewicht: Druckgradientkraft 1; mit Reibung C = 0,866, R = 0,5 bei 30° Ablenkung. Länge 1 = 80 px. */
const reibung = (
  <Bild title="Geostrophischer Wind ohne Reibung und Bodenwind mit Reibung" h={430}>
    {[0, 1].map(i => { const x = i * 344; return <g key={i} transform={`translate(${x} 0)`}>
      <rect width="336" height="394" fill={i ? '#dfe6cc' : '#cfe0e6'} /><Label x={168} y={28} a="middle" b s={18}>{i ? 'am Boden, mit Reibung' : 'in der Höhe, ohne Reibung'}</Label>
      {[[92, 1000], [212, 1005], [332, 1010]].map(([y, h]) => <g key={h}><path d={`M12 ${y} H324`} stroke={P.soft} strokeWidth="2" /><Label x={14} y={y - 7} s={14} c={P.soft}>{h} hPa</Label></g>)}
      <HT x={294} y={62} t="T" r={16} /><HT x={294} y={364} t="H" r={16} />
      <Pfeil from={[130, 212]} to={[130, 132]} c={P.ochre} w={5} />
      {i ? <><Pfeil from={[130, 212]} to={[164.6, 272]} c={P.blue} w={5} /><Pfeil from={[130, 212]} to={[95.4, 232]} c={K} w={5} /><Linie d="M130 212 H290" c={P.soft} dash="6 6" /><Pfeil from={[130, 212]} to={[264, 134.6]} c={P.red} w={8} /><path d="M208 212 A78 78 0 0 0 197.5 173" fill="none" stroke={P.red} strokeWidth="2.5" /><Label x={214} y={198} b c={P.red} s={15}>30°</Label><Label x={174} y={288} s={15} b c={P.blue}>Coriolis</Label><Label x={88} y={256} a="end" s={15} b>Reibung</Label><Label x={226} y={126} b c={P.red}>Wind</Label></>
        : <><Pfeil from={[130, 212]} to={[130, 292]} c={P.blue} w={5} /><Pfeil from={[130, 212]} to={[300, 212]} c={P.red} w={8} /><Label x={142} y={292} s={15} b c={P.blue}>Coriolis</Label><Label x={220} y={200} b c={P.red}>Wind</Label></>}
      <Label x={122} y={132} a="end" s={15} b c="#8f5c06">Druck-</Label><Label x={122} y={150} a="end" s={15} b c="#8f5c06">gradient</Label><circle cx="130" cy="212" r="7" fill={P.white} stroke={K} strokeWidth="3" />
      <Label x={140} y={374} a="middle" s={15} b>{i ? 'schwächer, dreht zum Tief' : 'parallel zu den Isobaren'}</Label></g> })}
    <Leiste y={394} h={36}>Nordhalbkugel: Wind im Rücken, dann liegt das Tief links</Leiste>
  </Bild>
)

const kueste = (nacht: boolean) => { const id = nacht ? 'kn' : 'kt'; return (
  <Bild title={nacht ? 'Landwind bei Nacht' : 'Seewind am Tag'} h={430}>
    <Himmel id={`${id}-h`} h={390} von={nacht ? '#101a33' : '#6fa9c5'} bis={nacht ? '#4a5f7e' : '#efe8cd'} />
    {nacht ? <><Mond x={76} y={58} /><Sterne pts={[[150, 40], [230, 76], [310, 28], [392, 60], [470, 34], [560, 70], [636, 40], [30, 120]]} /></> : <Sonne x={620} y={52} />}
    <path d="M390 312 L470 246 L520 276 L596 214 L680 268 V340 H390 Z" fill={nacht ? '#2c3f4d' : '#93aeb0'} />
    <path d="M0 304 H380 V390 H0 Z" fill={nacht ? '#1f4257' : '#3f8299'} /><path d="M330 390 C350 330 372 306 420 300 C520 294 600 300 680 290 V390 Z" fill={nacht ? '#33492f' : '#6d8a55'} /><path d="M318 390 C340 330 366 304 420 300 L432 304 C386 314 362 340 350 390 Z" fill={nacht ? '#8a7d5e' : '#e3cf9a'} />
    <path d="M30 326 h26 M110 334 h32 M200 326 h24 M50 380 h28 M230 372 h34" stroke={nacht ? '#5f8596' : '#a8d0d8'} strokeWidth="2.5" strokeLinecap="round" />
    {[470, 500, 640].map(x => <Baum key={x} x={x} y={326} s={0.8} c={nacht ? '#22361f' : undefined} />)}<path d="M556 324 V302 H590 V324 Z" fill={P.white} /><path d="M550 302 L573 286 L596 302 Z" fill={P.redDark} />{nacht && <rect x="568" y="308" width="9" height="9" fill="#ffd45e" />}
    <Cu id={`${id}-c`} x={nacht ? 170 : 520} y={150} w={150} h={76} dunkel={nacht ? '#66758a' : '#a4b3bb'} />
    {nacht ? <><Strom d="M500 270 H204" to={[198, 270]} rot={180} c={KALT} w={11} /><Strom d="M170 262 V168" to={[170, 162]} rot={-90} c={WARM} w={9} /><Strom d="M260 118 H462" to={[468, 118]} rot={0} c={P.white} w={5} dash="12 7" /><Strom d="M510 130 V226" to={[510, 232]} rot={90} c={KALT} w={7} /></>
      : <><Strom d="M190 270 H484" to={[490, 270]} rot={0} c={P.blue} w={11} /><Strom d="M520 262 V168" to={[520, 162]} rot={-90} c={P.red} w={9} /><Strom d="M436 118 H222" to={[216, 118]} rot={180} c={P.white} w={5} dash="12 7" /><Strom d="M176 130 V226" to={[176, 232]} rot={90} c={P.blue} w={7} /></>}
    <Label x={340} y={254} a="middle" b s={18} c={nacht ? P.white : K}>{nacht ? 'Landwind' : 'Seewind'}</Label>
    <Label x={120} y={364} a="middle" b c={P.white}>{nacht ? 'Wasser wärmer' : 'Wasser kühler'}</Label><Label x={540} y={364} a="middle" b c={P.white}>{nacht ? 'Land kühler' : 'Land wärmer'}</Label>
    <Leiste y={390} h={40}>{nacht ? 'Nacht: Wind vom Land aufs Wasser, meist schwächer als der Seewind' : 'Tag: Wind vom Wasser zum Land, am Nachmittag am stärksten'}</Leiste>
  </Bild>) }

const tal = (nacht: boolean) => { const id = nacht ? 'tn' : 'tt', c1 = nacht ? KALT : P.red; return (
  <Bild title={nacht ? 'Bergwind bei Nacht' : 'Talwind am Tag'} h={430}>
    <Himmel id={`${id}-h`} h={390} von={nacht ? '#101a33' : '#6fa9c5'} bis={nacht ? '#4a5f7e' : '#efe8cd'} />
    {nacht ? <><Mond x={340} y={52} /><Sterne pts={[[190, 30], [250, 80], [420, 34], [470, 86], [300, 24], [396, 96]]} /></> : <Sonne x={340} y={52} />}
    <path d="M220 222 L286 134 L320 168 L356 122 L400 176 L460 226 Z" fill={nacht ? '#4a5f72' : '#a3b9bd'} /><path d="M356 122 L342 142 L354 138 L364 146 L374 144 Z M286 134 L274 150 L286 148 L298 146 Z" fill={P.white} />
    <path d="M0 390 V60 L70 96 L128 72 L206 150 L262 184 L322 224 L210 390 Z" fill={nacht ? '#2b3f38' : '#7f9a66'} /><path d="M0 390 V60 L70 96 L60 200 L130 300 L110 390 Z" fill={nacht ? '#1f302b' : '#67824f'} />
    <path d="M680 390 V48 L604 92 L548 64 L474 146 L416 182 L358 224 L470 390 Z" fill={nacht ? '#33493f' : '#8fa874'} /><path d="M680 390 V48 L604 92 L618 210 L556 300 L574 390 Z" fill={nacht ? '#1f302b' : '#67824f'} />
    <path d="M210 390 L322 224 H358 L470 390 Z" fill={nacht ? '#3c5540' : '#a9c07c'} /><path d="M326 390 C300 340 350 310 336 272 C330 252 338 238 340 224 H344 C344 240 344 252 352 272 C368 310 336 340 372 390 Z" fill={nacht ? '#4d7891' : '#6fb0c4'} />
    {[[228, 346], [250, 318], [442, 350], [420, 316], [276, 284]].map(([x, y]) => <Baum key={x} x={x} y={y} s={0.7} c={nacht ? '#1c2e20' : undefined} />)}
    {!nacht && <><Cu id="tt-c1" x={96} y={62} w={120} h={48} /><Cu id="tt-c2" x={576} y={54} w={120} h={46} /></>}
    {nacht ? <><Strom d="M112 120 C140 200 180 256 238 300" to={[244, 304]} rot={36} c={c1} /><Strom d="M566 112 C540 200 500 256 446 298" to={[440, 302]} rot={144} c={c1} /><Strom d="M340 234 C340 280 340 310 340 352" to={[340, 360]} rot={90} c={c1} w={16} /></>
      : <><Strom d="M238 300 C180 256 140 200 114 122" to={[112, 114]} rot={-108} c={c1} /><Strom d="M446 298 C500 256 540 200 564 116" to={[566, 108]} rot={-72} c={c1} /><Strom d="M340 366 C340 320 340 290 340 254" to={[340, 244]} rot={-90} c={c1} w={16} /></>}
    <Label x={20} y={250} b c={P.white}>Hang</Label><Label x={20} y={272} b c={P.white}>{nacht ? 'kühlt aus' : 'erwärmt sich'}</Label><Label x={656} y={250} a="end" b c={P.white}>{nacht ? 'Luft fließt ab' : 'Hangaufwind'}</Label>
    <Label x={382} y={376} b c={nacht ? P.white : K} s={16}>{nacht ? 'talauswärts' : 'taleinwärts'}</Label>
    <Leiste y={390} h={40}>{nacht ? 'Nacht: Bergwind, katabatisch (talwärts)' : 'Tag: Talwind, anabatisch (bergwärts)'}</Leiste>
  </Bild>) }

/* ---------- Fronten ---------- */
const Halbkreise = ({ pts }: { pts: Pt[] }) => <g>{pts.slice(1).map((p, i) => { const q = pts[i], rot = Math.atan2(p[1] - q[1], p[0] - q[0]) * 180 / Math.PI
  return <path key={i} d="M-9 0 A9 9 0 0 1 9 0 Z" fill={P.red} transform={`translate(${(p[0] + q[0]) / 2} ${(p[1] + q[1]) / 2}) rotate(${rot})`} /> })}</g>
const wf: Pt[] = [[330, 110], [372, 116], [412, 130], [448, 152], [480, 180], [506, 212]], kf: Pt[] = [[236, 252], [262, 226], [286, 198], [306, 168], [320, 138], [330, 110]]
const front = (
  <Bild title="Tief mit Warmfront, Warmsektor und Kaltfront auf der Karte und im Querschnitt" h={600}>
    <rect width="680" height="270" fill="#dbe5cf" /><path d="M0 0 H190 C150 70 90 90 0 96 Z M600 270 C610 210 650 190 680 186 V270 Z" fill="#a9c9d6" />
    {[[58, 44], [102, 78], [150, 114]].map(([a, b]) => <ellipse key={a} cx="330" cy="104" rx={a} ry={b} fill="none" stroke={K} strokeWidth="1.5" opacity="0.5" />)}
    <path d={`M${kf.map(p => p.join(' ')).join(' L')} L${wf.slice(1).map(p => p.join(' ')).join(' L')} L470 270 H220 Z`} fill={WARM} opacity="0.6" />
    <Linie d={`M${wf.map(p => p.join(' ')).join(' L')}`} c={P.red} w={4.5} /><Halbkreise pts={wf} /><Linie d={`M${kf.map(p => p.join(' ')).join(' L')}`} c={P.blue} w={4.5} />
    {kf.slice(1).map((p, i) => { const q = kf[i], rot = Math.atan2(p[1] - q[1], p[0] - q[0]) * 180 / Math.PI; return <path key={i} d="M-9 0 L0 15 L9 0 Z" fill={P.blue} transform={`translate(${(p[0] + q[0]) / 2} ${(p[1] + q[1]) / 2}) rotate(${rot})`} /> })}
    <HT x={330} y={92} t="T" r={18} /><Label x={14} y={24} b s={15}>Wetterkarte</Label><Label x={376} y={238} a="middle" b>Warmsektor</Label><Label x={490} y={128} b c={P.red}>Warmfront</Label><Label x={250} y={186} a="end" b c={P.blue} halo="#dbe5cf">Kaltfront</Label>
    <Linie d="M150 206 H590" dash="4 6" w={2.5} /><Label x={138} y={212} a="end" b>A</Label><Label x={600} y={212} b>B</Label>
    <g transform="translate(0 270)"><Himmel id="fr-h" h={210} von="#f0c9b4" bis="#f6e2cf" /><Label x={14} y={24} b s={15}>Querschnitt A–B</Label>
      <path d="M0 60 C110 62 196 96 216 200 H0 Z" fill={KALT} /><path d="M400 200 L680 78 V200 Z" fill={KALT} />
      <clipPath id="fr-k"><path d="M0 0 H680 V78 L400 200 H216 C196 96 110 62 0 60 Z" /></clipPath><g clipPath="url(#fr-k)"><Ballen id="fr-c1" dunkel="#62717c" pts={[[166, 124], [170, 84], [190, 52], [220, 36], [252, 52], [264, 92], [258, 140], [232, 168], [214, 164], [196, 132]]} /></g><Regen x={176} y={146} w={42} h={48} n={5} c={K} />
      <g clipPath="url(#fr-k)"><Ballen id="fr-c2" dunkel="#7c8a94" pts={[[424, 172], [428, 138], [470, 118], [530, 92], [600, 62], [672, 40], [680, 62], [600, 100], [520, 136], [452, 172]]} /></g><Regen x={462} y={180} w={100} h={20} n={8} c={K} />
      <Linie d="M0 60 C110 62 196 96 216 200" c={P.blue} w={4.5} /><Linie d="M400 200 L680 78" c={P.red} w={4.5} />
      <Pfeil from={[60, 150]} to={[130, 150]} c={P.blue} w={5} /><Pfeil from={[420, 124]} to={[500, 88]} c={P.red} w={5} /><Pfeil from={[290, 34]} to={[380, 34]} w={4} /><Label x={335} y={22} a="middle" s={14} b>Zugrichtung</Label>
      <Label x={14} y={186} b s={15}>frische Kaltluft</Label><Label x={308} y={150} a="middle" b>Warmluft</Label><Label x={660} y={186} a="end" b s={15}>alte Kaltluft</Label><rect y="200" width="680" height="10" fill="#6d8a55" /></g>
    {([['Druck', 'steigt', 'fällt kaum', 'fällt'], ['Temperatur', 'sinkt', 'warm', 'steigt']] as const).map((z, i) => <g key={z[0]}><rect y={480 + i * 40} width="680" height="40" fill={i ? '#e8dfcb' : P.white} /><Label x={14} y={506 + i * 40} b s={15}>{z[0]}</Label><Label x={164} y={506 + i * 40} a="middle">{z[1]}</Label><Label x={308} y={506 + i * 40} a="middle">{z[2]}</Label><Label x={540} y={506 + i * 40} a="middle">{z[3]}</Label></g>)}
    <Leiste y={560} h={40}>Dreiecke und Halbkreise zeigen in die Zugrichtung</Leiste>
  </Bild>
)

const warmfront = (
  <Bild title="Warmfront: Warmluft gleitet flach auf Kaltluft auf" h={430}>
    <Himmel id="wf-h" h={360} von="#e9bfa9" bis="#f6e2cf" /><path d="M120 360 C300 330 520 220 680 96 V360 Z" fill={KALT} />
    <clipPath id="wf-k"><path d="M0 0 H680 V96 C520 220 300 330 120 360 H0 Z" /></clipPath><clipPath id="wf-u"><path d="M120 360 C300 330 520 220 680 96 V360 Z" /></clipPath><g clipPath="url(#wf-k)"><Ballen id="wf-ns" hell="#9aa8b0" dunkel="#56646f" pts={[[170, 330], [158, 288], [182, 248], [230, 220], [286, 204], [340, 196], [376, 210], [396, 240], [400, 300], [300, 340]]} /></g><g clipPath="url(#wf-u)"><Regen x={210} y={270} w={200} h={90} n={15} c={K} /></g><Schicht x={384} y={152} w={130} h={44} c="#9fadb5" /><Schicht x={470} y={98} w={118} h={26} c={P.white} o={0.8} />
    <g fill="none" stroke={P.white} strokeWidth="3.5" strokeLinecap="round"><path d="M574 60 c20 -26 34 -12 26 -4 M578 66 c30 -20 56 -24 84 -18 M588 78 c24 -10 48 -10 70 -6" /></g>
    <Linie d="M120 360 C300 330 520 220 680 96" c={P.red} w={5} />
    <Strom d="M20 300 C50 298 60 280 92 250" to={[98, 244]} rot={-46} c={P.red} w={9} /><Label x={14} y={334} b c={P.redDark}>Warmluft</Label><Label x={560} y={300} b s={19}>Kaltluft</Label>
    <Label x={284} y={262} a="middle" b c={P.white}>Nimbostratus</Label><Label x={440} y={144} a="middle" b s={15}>Altostratus</Label><Label x={500} y={86} a="middle" b s={15}>Cirrostratus</Label><Label x={616} y={36} a="middle" b s={15}>Cirrus</Label>
    <HeliSeite x={600} y={334} s={0.32} /><rect y="360" width="680" height="34" fill="#6d8a55" /><Pfeil from={[122, 385]} to={[672, 385]} c={P.white} both /><Label x={400} y={377} a="middle" b c={P.white} s={14}>bis ca. 1000 km</Label>
    <Leiste y={394} h={36}>Vorbote ist der Cirrus, dann sinkt die Untergrenze immer weiter</Leiste>
  </Bild>
)

const kaltfront = (
  <Bild title="Kaltfront: Kaltluft schiebt sich unter die Warmluft" h={430}>
    <Himmel id="kf-h" h={360} von="#e9bfa9" bis="#f6e2cf" /><path d="M0 110 C190 112 350 190 392 360 H0 Z" fill={KALT} />
    <clipPath id="kf-k"><path d="M0 0 H680 V360 H392 C350 190 190 112 0 110 Z" /></clipPath><g clipPath="url(#kf-k)"><Ballen id="kf-cb" dunkel="#56646f" pts={[[312, 262], [304, 214], [320, 168], [312, 122], [330, 84], [296, 62], [318, 38], [380, 30], [452, 32], [520, 44], [560, 62], [516, 82], [484, 104], [492, 150], [484, 200], [500, 246], [484, 290], [396, 300], [352, 276]]} />
    </g><Regen x={320} y={286} w={86} h={74} n={10} c={K} /><Blitz x={470} y={278} s={0.8} />
    <Linie d="M0 110 C190 112 350 190 392 360" c={P.blue} w={5} />
    <Pfeil from={[440, 262]} to={[420, 116]} c={P.red} w={7} /><Pfeil from={[70, 262]} to={[190, 262]} c={P.blue} w={9} /><Label x={130} y={240} a="middle" b s={19}>Kaltluft</Label>
    <Cu id="kf-c1" x={78} y={92} w={84} h={48} /><Cu id="kf-c2" x={186} y={98} w={64} h={36} /><Label x={12} y={26} b s={14}>Rückseite: Quellwolken, gute Sicht</Label>
    <Label x={664} y={210} a="end" b s={19} c={P.redDark}>Warmluft</Label><Label x={664} y={234} a="end" s={15}>wird angehoben</Label>
    <Strom d="M410 338 C450 342 486 338 520 338" to={[526, 338]} rot={0} c={P.ochre} w={8} /><Label x={546} y={334} b c="#8f5c06" s={15}>Böen,</Label><Label x={546} y={352} b c="#8f5c06" s={15}>Windsprung</Label>
    <rect y="360" width="680" height="34" fill="#6d8a55" /><Pfeil from={[250, 377]} to={[430, 377]} c={P.white} w={4} /><Label x={240} y={383} a="end" b c={P.white} s={15}>Zugrichtung</Label>
    <Leiste y={394} h={36}>Schmales Band mit Schauern, bei labiler Warmluft mit Gewittern</Leiste>
  </Bild>
)

const okklusion = (
  <Bild title="Kaltfrontokklusion und Warmfrontokklusion im Querschnitt" h={440}>
    {[0, 1].map(i => <g key={i} transform={`translate(${i * 344} 0)`}>
      <Himmel id={`ok-${i}`} w={336} h={350} von="#e9bfa9" bis="#f6e2cf" /><Label x={168} y={28} a="middle" b s={17}>{i ? 'Warmfrontokklusion' : 'Kaltfrontokklusion'}</Label>
      <path d={i ? 'M0 190 C70 192 110 214 136 254 L236 350 H0 Z' : 'M0 160 C90 164 150 210 160 246 L196 350 H0 Z'} fill={i ? '#c2d9e2' : '#8db7d0'} /><path d={i ? 'M136 254 L336 130 V350 H52 Z' : 'M160 246 L336 160 V350 H196 Z'} fill={i ? '#8db7d0' : '#c2d9e2'} />
      <clipPath id={`ok-k${i}`}><path d={i ? 'M0 0 H336 V130 L136 254 C110 214 70 192 0 190 Z' : 'M0 0 H336 V160 L160 246 C150 210 90 164 0 160 Z'} /></clipPath><g clipPath={`url(#ok-k${i})`}><Ballen id={`ok-c${i}`} dunkel="#62717c" pts={i ? [[80, 194], [84, 142], [124, 100], [180, 84], [240, 76], [300, 84], [326, 112], [272, 160], [200, 206], [140, 244]] : [[104, 172], [100, 128], [130, 86], [180, 70], [236, 82], [284, 104], [324, 140], [270, 184], [206, 214], [162, 236]]} /></g>
      <Regen x={i ? 120 : 130} y={262} w={130} h={78} n={10} c={K} />
      <Linie d={i ? 'M0 190 C70 192 110 214 136 254' : 'M0 160 C90 164 150 210 160 246'} c={P.blue} w={4.5} /><Linie d={i ? 'M136 254 L336 130' : 'M160 246 L336 160'} c={P.red} w={4.5} /><Linie d={i ? 'M136 254 L52 350' : 'M160 246 L196 350'} c="#8b3f86" w={5} />
      <Pfeil from={[18, 232]} to={[72, 232]} c={P.blue} w={5} /><Label x={208} y={136} a="middle" b c={P.white}>Warmluft</Label>
      <Label x={20} y={i ? 290 : 290} b s={16}>{i ? '10 °C' : '5 °C'}</Label><Label x={322} y={290} a="end" b s={16}>{i ? '5 °C' : '10 °C'}</Label><Label x={20} y={270} s={14}>nachrückend</Label><Label x={322} y={270} a="end" s={14}>vorne</Label>
      <rect y="350" width="336" height="12" fill="#6d8a55" /><Label x={168} y={384} a="middle" s={14}>{i ? 'Nachrückende Luft gleitet auf' : 'Nachrückende Luft schiebt sich darunter'}</Label></g>)}
    <Leiste y={400} h={40}>Die Warmluft hat keinen Bodenkontakt mehr</Leiste>
  </Bild>
)

/* ---------- Gefahren ---------- */
/* 500 m 20° → trocken −10° → 1500 m 10° → feucht −0,5°/100 m → 3500 m 0° → trocken +30° → 500 m 30°. Maßstab 0,08 px/m. */
const fy = (m: number) => 390 - m * 0.092
const foehn = (
  <Bild title="Föhn mit Temperaturbeispiel: Aufstieg feucht, Abstieg trocken" h={450}>
    <Himmel id="fo-h" h={410} /><path d={`M0 ${fy(500)} C100 ${fy(500)} 180 ${fy(900)} 240 ${fy(2000)} C270 ${fy(2700)} 300 ${fy(3450)} 340 ${fy(3500)} C380 ${fy(3450)} 400 ${fy(2600)} 440 ${fy(1800)} C500 ${fy(800)} 580 ${fy(500)} 680 ${fy(500)} V410 H0 Z`} fill="#7a8f7a" />
    <path d={`M340 ${fy(3500)} C380 ${fy(3450)} 400 ${fy(2600)} 440 ${fy(1800)} C500 ${fy(800)} 580 ${fy(500)} 680 ${fy(500)} V410 H350 Z`} fill="#a3a468" />
    <Ballen id="fo-c" dunkel="#7d8d98" pts={[[92, fy(1500)], [86, 216], [112, 178], [152, 150], [190, 110], [240, 78], [290, 44], [344, 40], [384, 58], [380, 82], [340, fy(3560)], [300, 88], [262, 150], [226, 214], [196, fy(1500)]].map(([a, b]) => [a, b]) as Pt[]} /><Regen x={104} y={fy(1500) + 4} w={96} h={62} n={10} />
    <Strom d={`M20 ${fy(750)} C120 ${fy(800)} 190 ${fy(1300)} 236 ${fy(2350)} C256 ${fy(2900)} 276 ${fy(3500)} 316 ${fy(3820)}`} to={[322, fy(3850)]} rot={-28} c={P.blue} w={7} /><Strom d={`M390 ${fy(3500)} C420 ${fy(2700)} 470 ${fy(1300)} 566 ${fy(860)}`} to={[573, fy(835)]} rot={22} c={P.red} w={9} />
    <path d={`M0 ${fy(1500)} H214`} stroke={P.blue} strokeWidth="2.5" strokeDasharray="9 6" />
    <Kasten x={10} y={352} w={136} c={P.blue} t="500 m: 20 °C" /><Kasten x={10} y={222 - 18} w={74} h={42} c={P.blue} t="10 °C" /><Label x={24} y={240} s={14}>1500 m</Label>
    <Kasten x={404} y={28} w={136} c={K} t="3500 m: 0 °C" /><Linie d="M404 44 L356 64" w={1.5} /><Kasten x={530} y={352} w={140} c={P.red} t="500 m: 30 °C" />
    <Label x={470} y={148} b c={P.redDark}>Lee: trocken abwärts</Label><Label x={470} y={169} s={15}>+1 °C je 100 m</Label><Label x={470} y={198} s={15}>warm, gute Sicht, böig</Label>
    <Label x={10} y={92} b c={P.blue}>Luv: feucht</Label><Label x={10} y={113} b c={P.blue}>aufwärts</Label><Label x={10} y={134} s={15}>−0,5 °C</Label><Label x={10} y={153} s={15}>je 100 m</Label>
    <Leiste y={410} h={40}>Gleiche Höhe, aber im Lee 10 °C wärmer, weil Regen ausgefallen ist</Leiste>
  </Bild>
)

const welle = (y: number, a: number) => `M0 ${y} H70 C120 ${y} 130 ${y - a} 180 ${y - a} C240 ${y - a} 250 ${y + a * 0.6} 310 ${y + a * 0.6} C370 ${y + a * 0.6} 380 ${y - a * 0.8} 440 ${y - a * 0.8} C500 ${y - a * 0.8} 510 ${y + a * 0.5} 570 ${y + a * 0.5} C620 ${y + a * 0.5} 640 ${y - a * 0.3} 680 ${y - a * 0.4}`
const Linse = ({ x, y, w }: { x: number; y: number; w: number }) => <g><path d={`M${x - w / 2} ${y} C${x - w / 4} ${y - 24} ${x + w / 4} ${y - 24} ${x + w / 2} ${y} C${x + w / 4} ${y + 8} ${x - w / 4} ${y + 8} ${x - w / 2} ${y} Z`} fill={P.white} /><path d={`M${x - w / 2} ${y} C${x - w / 4} ${y - 4} ${x + w / 4} ${y - 4} ${x + w / 2} ${y} C${x + w / 4} ${y + 8} ${x - w / 4} ${y + 8} ${x - w / 2} ${y} Z`} fill="#a9b9c2" /></g>
const Rotor = ({ x, y, r = 30 }: { x: number; y: number; r?: number }) => <g><Ballen id={`ro-${x}`} dunkel="#8e9aa1" pts={[[x - r, y - r * 0.7], [x - r * 0.8, y - r * 1.3], [x - r * 0.2, y - r * 1.6], [x + r * 0.5, y - r * 1.4], [x + r, y - r * 0.7]]} /><path d={`M${x + r * 0.7} ${y - r * 0.7} A${r} ${r} 0 1 1 ${x - r * 0.7} ${y - r * 0.7}`} fill="none" stroke={P.red} strokeWidth="6" /><path d="M12 0 L-5 -10 V10 Z" fill={P.red} transform={`translate(${x - r * 0.7} ${y - r * 0.7}) rotate(-45)`} /></g>
const leewellen = (
  <Bild title="Leewellen mit Linsenwolken und Rotoren hinter einem Bergkamm" h={450}>
    <Himmel id="lw-h" h={410} von="#5b97b7" />
    <g fill="none" stroke={P.white} strokeWidth="3" opacity="0.85"><path d={welle(92, 30)} /><path d={welle(140, 36)} /><path d={welle(190, 40)} /></g>
    {[92, 140, 190].map(y => <path key={y} d="M12 0 L-4 -8 V8 Z" fill={P.white} transform={`translate(50 ${y})`} />)}
    <Linse x={440} y={66} w={150} /><Linse x={440} y={112} w={180} /><Linse x={186} y={60} w={120} />
    <path d="M0 410 V384 C60 380 100 350 130 300 C150 262 160 212 184 190 C210 206 224 268 256 318 C284 360 330 380 400 384 H680 V410 Z" fill="#7a8f7a" /><path d="M184 190 C210 206 224 268 256 318 C284 360 330 380 400 384 H680 V410 H200 Z" fill="#64786a" /><path d="M184 190 C172 200 166 220 160 238 L174 230 L184 244 L196 230 L208 238 C200 212 194 196 184 190 Z" fill={P.white} />
    <Rotor x={440} y={296} />
    <Label x={440} y={36} a="middle" b>Lenticularis: Wellenberg</Label><Label x={496} y={290} b c={P.redDark}>Rotor:</Label><Label x={496} y={310} s={15}>schwere Turbulenz</Label><Label x={440} y={356} a="middle" s={14}>unter dem Wellenberg</Label>
    <Label x={12} y={226} b s={15}>starker Wind</Label><Label x={12} y={246} b s={15}>quer zum Kamm</Label><Strom d="M222 226 C240 268 262 312 300 336" to={[306, 340]} rot={32} c={P.red} w={7} /><Label x={312} y={272} a="middle" s={15} b c={P.redDark}>Fallwind</Label>
    <Leiste y={410} h={40}>Glatte Linsenwolken oben, gefährliche Wirbel darunter</Leiste>
  </Bild>
)

const gewitter = (
  <Bild title="Drei Stadien eines Gewitters" h={450}>
    {(['Aufbau', 'Reife', 'Zerfall'] as const).map((n, i) => <g key={n} transform={`translate(${i * 228} 0)`}>
      <Himmel id={`gw-${i}`} w={224} h={330} von="#5f8fa9" bis="#dfe3d2" /><rect y="318" width="224" height="12" fill="#6d8a55" />
      {i === 0 && <><Ballen id="gw-c0" dunkel="#93a3ad" pts={[[56, 244], [46, 206], [68, 172], [70, 130], [104, 104], [142, 114], [156, 152], [176, 184], [178, 220], [168, 244]]} />{[86, 112, 138].map((x, k) => <Pfeil key={x} from={[x, 300]} to={[x, k === 1 ? 130 : 164]} c={P.red} w={5} />)}</>}
      {i === 1 && <><Ballen id="gw-c1" dunkel="#56646f" pts={[[44, 250], [36, 206], [54, 166], [48, 120], [58, 84], [24, 66], [10, 48], [40, 30], [92, 22], [150, 24], [204, 36], [216, 54], [186, 74], [164, 90], [172, 134], [166, 176], [184, 212], [178, 250]]} /><Regen x={96} y={254} w={76} h={62} n={8} c={K} /><Hagel pts={[[112, 272], [134, 290], [154, 268], [122, 304], [162, 300]]} /><Blitz x={74} y={250} />
        <Pfeil from={[76, 240]} to={[76, 84]} c={P.red} w={6} /><Pfeil from={[138, 110]} to={[138, 262]} c={P.blue} w={6} /><Strom d="M150 310 H204" to={[208, 310]} rot={0} c={P.ochre} w={6} /></>}
      {i === 2 && <><Ballen id="gw-c2" hell="#dfe6e8" dunkel="#a7b3ba" pts={[[60, 196], [66, 150], [58, 106], [22, 80], [14, 54], [70, 40], [140, 40], [204, 56], [206, 78], [166, 100], [160, 146], [168, 196]]} /><Regen x={74} y={204} w={84} h={100} n={5} />{[84, 114, 144].map(x => <Pfeil key={x} from={[x, 120]} to={[x, 270]} c={P.blue} w={4.5} />)}</>}
      <rect y="330" width="224" height="80" fill={P.white} /><rect y="330" width="224" height="5" fill={[P.ochre, P.red, P.blue][i]} /><Label x={112} y={357} a="middle" b s={18}>{n}</Label><Label x={112} y={380} a="middle" s={14}>{['nur Aufwinde', 'Auf- und Abwinde', 'nur noch Abwinde'][i]}</Label><Label x={112} y={399} a="middle" s={14}>{['noch kein Niederschlag', 'Hagel, Blitz, Böenwalze', 'Regen lässt nach'][i]}</Label></g>)}
    <Leiste y={410} h={40}>Reifestadium am gefährlichsten. Jedes Stadium dauert im Mittel etwa 30 Minuten.</Leiste>
  </Bild>
)

const cbGefahren = (
  <Bild title="Cumulonimbus und seine Gefahren" h={480}>
    <Himmel id="cg-h" h={440} von="#4d83a3" bis="#e6e2c9" /><path d="M0 72 H680" stroke={P.white} strokeWidth="2.5" strokeDasharray="10 7" /><Label x={12} y={62} b c={P.white} s={15}>Tropopause</Label>
    <Ballen id="cg-c" dunkel="#4d5b66" pts={[[236, 340], [222, 296], [242, 254], [230, 208], [250, 164], [244, 126], [206, 112], [150, 100], [128, 84], [176, 72], [250, 70], [340, 68], [430, 70], [520, 74], [584, 82], [560, 98], [500, 112], [456, 128], [462, 170], [452, 212], [476, 256], [464, 300], [478, 340]]} />
    <path d="M0 414 C200 402 460 420 680 408 V440 H0 Z" fill="#6d8a55" /><Regen x={290} y={344} w={130} h={66} n={14} c={K} /><Hagel pts={[[318, 366], [346, 388], [372, 362], [396, 392], [330, 400]]} /><Blitz x={258} y={340} s={1.15} />
    <Pfeil from={[300, 330]} to={[300, 120]} c={P.red} w={8} /><Pfeil from={[400, 130]} to={[400, 330]} c={P.blue} w={8} />
    <Strom d="M430 398 C500 402 540 398 588 398" to={[596, 398]} rot={0} c={P.ochre} w={8} /><Strom d="M280 398 C220 402 190 398 152 398" to={[144, 398]} rot={180} c={P.ochre} w={8} />
    <Label x={350} y={100} a="middle" b>Amboss</Label>
    <Kasten x={12} y={138} w={176} c={P.blue} t="Vereisung" u={['unterkühltes Wasser']} /><Linie d="M188 162 L262 176" c={P.white} />
    <Kasten x={12} y={218} w={176} c={P.red} t="Turbulenz" u={['Auf- neben Abwind']} /><Linie d="M188 242 L292 240" c={P.white} />
    <Kasten x={12} y={300} w={150} c={P.ochre} t="Blitzschlag" u={['in und um den Cb']} /><Linie d="M162 326 L250 358" c={P.white} />
    <Kasten x={500} y={160} w={168} c={K} t="Hagel" u={['auch neben dem Cb']} /><Linie d="M500 196 L437 214" c={P.white} />
    <Kasten x={500} y={290} w={168} c={P.ochre} t="Windscherung" u={['Böenwalze, Fallböen']} /><Linie d="M560 340 L550 386" c={P.white} />
    <Leiste y={440} h={40}>Nie hinein, nie darunter durch, weiträumig umfliegen</Leiste>
  </Bild>
)

/* ---------- 040: Selbstcheck, 031: Hüllkurve ---------- */
const imsafe = (
  <Bild title="IMSAFE für den Piloten und PAVE für den ganzen Flug" h={470}>
    <Label x={16} y={30} b s={19}>IMSAFE: Bin ich fit?</Label><Label x={404} y={30} b s={19}>PAVE: Passt der Flug?</Label>
    {([['I', 'Illness', 'Krankheit'], ['M', 'Medication', 'Medikamente'], ['S', 'Stress', 'Druck, Sorgen'], ['A', 'Alcohol', 'Alkohol'], ['F', 'Fatigue', 'Müdigkeit'], ['E', 'Emotion', 'Gefühlslage']] as const).map(([b, e, d], i) => <g key={i}><rect x="16" y={46 + i * 62} width="368" height="54" rx="8" fill={P.white} /><rect x="16" y={46 + i * 62} width="54" height="54" rx="8" fill={i % 2 ? P.red : P.blue} /><Label x={43} y={83 + i * 62} a="middle" b s={28} c={P.white}>{b}</Label><Label x={86} y={79 + i * 62} b>{e}</Label><Label x={370} y={79 + i * 62} a="end">{d}</Label></g>)}
    {([['P', 'Pilot', 'Übung, Verfassung'], ['A', 'Aircraft', 'Leistung, Ausrüstung'], ['V', 'enVironment', 'Wetter, Gelände, Nacht'], ['E', 'External pressure', 'Termine, Erwartungen']] as const).map(([b, e, d], i) => <g key={i}><rect x="404" y={46 + i * 93} width="260" height="85" rx="8" fill={P.white} /><rect x="404" y={46 + i * 93} width="50" height="85" rx="8" fill={P.ochre} /><Label x={429} y={98 + i * 93} a="middle" b s={28} c={P.white}>{b}</Label><Label x={468} y={82 + i * 93} b>{e}</Label><Label x={468} y={108 + i * 93} s={15}>{d}</Label></g>)}
    <Leiste y={430} h={40}>Ein klares Nein genügt: Flug verschieben oder ändern</Leiste>
  </Bild>
)

/* Gleicher Hubschrauber wie in der Karte Grundlagen: Start 1560 kg bei 3,38 m; Landung nach 160 kg Verbrauch: (5272 − 576) / 1400 = 3,354 m. */
const ex = (m: number) => 90 + (m - 3.2) * 1000, ey = (kg: number) => 350 - (kg - 1100) * 0.45
const huelle = (
  <Bild title="Schwerpunkt-Hüllkurve mit Start- und Landepunkt" h={440}>
    <Label x={16} y={28} b s={19}>Liegt der Punkt in der Hüllkurve?</Label><rect x="90" y="48" width="400" height="302" fill={P.white} />
    {[1100, 1200, 1300, 1400, 1500, 1600, 1700].map(k => <g key={k}><path d={`M90 ${ey(k)} H490`} stroke="#d8cdb4" /><Label x={82} y={ey(k) + 5} a="end" s={14}>{k}</Label></g>)}{[3.2, 3.3, 3.4, 3.5, 3.6].map(m => <g key={m}><path d={`M${ex(m)} 48 V350`} stroke="#d8cdb4" /><Label x={ex(m)} y={370} a="middle" s={14}>{m.toFixed(2).replace('.', ',')}</Label></g>)}
    <path d={`M${ex(3.25)} ${ey(1100)} V${ey(1450)} L${ex(3.32)} ${ey(1650)} H${ex(3.48)} L${ex(3.55)} ${ey(1450)} V${ey(1100)} Z`} fill={P.moss} opacity="0.4" /><path d={`M${ex(3.25)} ${ey(1100)} V${ey(1450)} L${ex(3.32)} ${ey(1650)} H${ex(3.48)} L${ex(3.55)} ${ey(1450)} V${ey(1100)} Z`} fill="none" stroke="#4f7048" strokeWidth="4" />
    <Linie d="M90 48 V350 H490" w={2.5} /><Label x={96} y={64} s={14} b>kg</Label><Label x={490} y={390} a="end" s={14} b>Schwerpunkt in m hinter der Bezugsebene</Label>
    <Pfeil from={[ex(3.3795), ey(1552)]} to={[ex(3.356), ey(1420)]} w={3.5} /><circle cx={ex(3.379)} cy={ey(1560)} r="9" fill={P.red} stroke={P.white} strokeWidth="3" /><circle cx={ex(3.354)} cy={ey(1400)} r="9" fill={P.blue} stroke={P.white} strokeWidth="3" />
    <Label x={ex(3.379) + 16} y={ey(1560) + 6} b c={P.red} s={15}>Start</Label><Label x={ex(3.354) + 16} y={ey(1400) + 6} b c={P.blue} s={15}>Landung</Label><Label x={ex(3.4)} y={ey(1672)} a="middle" s={14} b>Höchstmasse</Label><Label x={ex(3.4)} y={ey(1180)} a="middle" s={15} c="#3f5c3a" b>zulässiger Bereich</Label>
    <Kasten x={504} y={48} w={164} c={P.red} t="Start" u={['1560 kg', '5272 kg·m', '= 3,38 m']} /><Kasten x={504} y={156} w={164} c={K} t="Verbrauch" u={['160 kg × 3,60 m', '= 576 kg·m']} /><Kasten x={504} y={244} w={164} c={P.blue} t="Landung" u={['1400 kg', '4696 kg·m', '= 3,35 m']} />
    <Leiste y={404} h={36}>Beispielwerte. Beide Punkte müssen innerhalb liegen.</Leiste>
  </Bild>
)

export const wetterBilder: Record<string, ReactNode> = {
  barometer, hoehenstufe, feuchte, adiabat, stabil, thermik, stau, stockwerke, hochtief, reibung,
  seewind: kueste(false), landwind: kueste(true), talwind: tal(false), bergwind: tal(true),
  front, warmfront, kaltfront, okklusion, foehn, leewellen, gewitter, 'cb-gefahren': cbGefahren, imsafe, huelle,
}
