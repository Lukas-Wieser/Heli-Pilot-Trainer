import type { ReactNode } from 'react'
import { Bild, Bogen, HeliSeite, Label, Leiste, Linie, P, Pfeil, polar, Tafel, Verlauf } from './illustrations-basis'

const K = P.ink, GLAS = '#141b22'
const Skala = ({ r, von, bis, step, lang = 9, c = P.white, w = 2 }: { r: number; von: number; bis: number; step: number; lang?: number; c?: string; w?: number }) =>
  <>{Array.from({ length: Math.round((bis - von) / step) + 1 }, (_, i) => von + i * step).map(a => <path key={a} d={`M${polar(0, 0, r, a)} L${polar(0, 0, r - lang, a)}`} stroke={c} strokeWidth={w} />)}</>
const Rand = ({ r, c = K }: { r: number; c?: string }) => <><circle r={r + 8} fill={c} /><circle r={r} fill={GLAS} /></>

/** Membrandose im Schnitt. */
const Dose = ({ x, y, w = 76, h = 9, n = 1, c }: { x: number; y: number; w?: number; h?: number; n?: number; c: string }) => {
  const oben = [[-1, 0], [-0.82, 1], [-0.58, 0.55], [-0.36, 1], [-0.14, 0.7], [0.14, 0.7], [0.36, 1], [0.58, 0.55], [0.82, 1], [1, 0]]
  const pts = [...oben.map(([a, b]) => [a, -b]), ...[...oben].reverse()].map(([a, b]) => `${a * w / 2} ${b * h}`).join(' L')
  return <g transform={`translate(${x} ${y})`} strokeLinejoin="round">{Array.from({ length: n }, (_, i) => <path key={i} d={`M${pts} Z`} transform={`translate(0 ${-i * (h * 1.4 + 2.5)})`} fill={c} stroke={K} strokeWidth="2" />)}</g>
}
const Geraet = ({ x, t, u, zeiger, children }: { x: number; t: string; u: string; zeiger: number; children: ReactNode }) => (
  <g transform={`translate(${x} 0)`}><rect x="-92" y="128" width="184" height="168" rx="12" fill="#cfe0e4" stroke={K} strokeWidth="4" />{children}
    <g transform="translate(46 170)"><circle r="32" fill={K} /><circle r="27" fill={GLAS} /><Skala r={26} von={-150} bis={150} step={30} lang={5} w={1.6} /><path d="M-2 6 L0 -21 L2 6 Z" fill={P.white} transform={`rotate(${zeiger})`} /></g>
    <Label x={0} y={112} a="middle" b>{t}</Label><Label x={0} y={368} a="middle" s={14}>{u}</Label></g>
)
const pitot = (
  <Bild title="Pitot-Statik-System mit Fahrtmesser, Höhenmesser und Variometer im Schnitt" h={450}>
    <Linie d="M206 58 H652 V268" c={P.red} w={9} /><Linie d="M206 58 H652 V268" c="#f0a08f" w={3} />
    {[[0, 'M28 340 H606']].map(([k, d]) => <g key={k}><Linie d={String(d)} c={P.blue} w={9} /><Linie d={String(d)} c="#9cc8dc" w={3} /></g>)}
    {[[112, 0], [340, 0], [568, 0]].map(([x]) => <g key={x}><Linie d={`M${x} 340 V296`} c={P.blue} w={9} /><Linie d={`M${x} 340 V296`} c="#9cc8dc" w={3} /></g>)}
    {/* Pitotrohr */}
    <path d="M70 38 H206 V78 H70 C56 78 48 72 44 64 H64 V52 H44 C48 44 56 38 70 38 Z" fill="#aeb9c1" stroke={K} strokeWidth="2.5" /><path d="M46 58 H206" stroke={P.red} strokeWidth="9" />
    <path d="M84 46 h8 v5 h8 v-5 h8 v5 h8 v-5 h8 v5 h8 v-5 h8 M84 70 h8 v-5 h8 v5 h8 v-5 h8 v5 h8 v-5 h8" stroke={P.ochre} strokeWidth="2.2" fill="none" /><Pfeil from={[4, 58]} to={[42, 58]} c={P.red} w={4} />
    <Label x={16} y={26} c={P.red} b s={15}>Pitotrohr: Gesamtdruck, beheizt</Label>
    <g><rect x="8" y="323" width="22" height="34" fill="#aeb9c1" stroke={K} strokeWidth="2.5" /><path d="M8 340 H34" stroke={P.blue} strokeWidth="7" /></g><Label x={8} y={400} c={P.blue} b s={15}>Statiköffnung: statischer Druck</Label>
    <Geraet x={112} t="Höhenmesser" u="Dosen dehnen sich" zeiger={50}>
      <Dose x={-32} y={262} n={3} h={11} c="#e9edef" /><path d="M-32 220 V190 H20" stroke={K} strokeWidth="3" fill="none" /><circle cx="-32" cy="190" r="4" fill={P.ochre} stroke={K} /><Label x={22} y={236} s={13}>Aneroid-</Label><Label x={22} y={253} s={13}>dosen,</Label><Label x={22} y={270} s={13}>luftleer</Label>
    </Geraet>
    <Geraet x={340} t="Variometer" u="Ausgleich nur verzögert" zeiger={-60}>
      <Linie d="M0 298 V276 H-34 V252" c={P.blue} w={6} /><Dose x={-34} y={240} h={12} c="#9cc8dc" /><path d="M-34 231 V190 H18" stroke={K} strokeWidth="3" fill="none" /><circle cx="-34" cy="190" r="4" fill={P.ochre} stroke={K} />
      <path d="M0 276 H40" stroke={P.blue} strokeWidth="6" /><path d="M40 266 L50 274 L40 274 Z M40 286 L50 278 L40 278 Z" fill={K} /><path d="M50 276 H60" stroke={P.blue} strokeWidth="2.5" /><Label x={20} y={240} s={13}>Kapillare</Label><Linie d="M50 246 V266" w={1.2} />
    </Geraet>
    <Geraet x={568} t="Fahrtmesser" u="Gesamt- minus Statikdruck" zeiger={20}>
      <Linie d="M84 274 H-34 V256" c={P.red} w={6} /><Dose x={-34} y={240} h={17} w={84} c="#f0a08f" /><path d="M-34 227 V190 H18" stroke={K} strokeWidth="3" fill="none" /><circle cx="-34" cy="190" r="4" fill={P.ochre} stroke={K} /><Label x={22} y={236} s={13}>Dose mit</Label><Label x={22} y={253} s={13}>Staudruck</Label>
    </Geraet>
    <Leiste y={414} h={36}>IAS → Einbaufehler → CAS → Kompressibilität → EAS → Dichte → TAS</Leiste>
  </Bild>
)

/* Standardkurve bei 100 kt TAS: tan(Querneigung) = V·ω/g = 51,4 · 0,0524 / 9,81, also rund 15°. */
const kreisel = (
  <Bild title="Künstlicher Horizont, Wendezeiger und Kurskreisel in einer Rechtskurve" h={450}>
    <rect width="680" height="300" fill="#2b3946" /><g fill="#1c2730">{[14, 666].map(x => [16, 284].map(y => <circle key={`${x}${y}`} cx={x} cy={y} r="5" />))}</g>
    <g transform="translate(122 134)"><Rand r={92} /><clipPath id="kr-h"><circle r="90" /></clipPath>
      <g clipPath="url(#kr-h)"><g transform="rotate(-15)"><rect x="-140" y="-140" width="280" height="140" fill="#4b98c4" /><rect x="-140" y="0" width="280" height="140" fill="#8a5a32" /><path d="M-140 0 H140" stroke={P.white} strokeWidth="3" />{[-40, -20, 20, 40].map(y => <path key={y} d={`M${y % 40 ? -14 : -26} ${y} H${y % 40 ? 14 : 26}`} stroke={P.white} strokeWidth="2" />)}<Skala r={88} von={-60} bis={60} step={30} lang={13} w={3} /><Skala r={88} von={-20} bis={20} step={10} lang={9} /></g></g>
      <path d="M0 -72 L-7 -58 H7 Z" fill={P.ochre} /><path d="M-60 0 H-26 V8 M60 0 H26 V8" stroke={P.ochre} strokeWidth="5" fill="none" /><circle r="4" fill={P.ochre} />
    </g>
    <g transform="translate(340 134)"><Rand r={92} /><Skala r={86} von={90} bis={90} step={10} lang={14} w={4} /><Skala r={86} von={270} bis={270} step={10} lang={14} w={4} /><path d={`M${polar(0, 0, 86, 110)} L${polar(0, 0, 70, 110)} M${polar(0, 0, 86, 250)} L${polar(0, 0, 70, 250)}`} stroke={P.white} strokeWidth="5" />
      <g transform="rotate(20)"><path d="M-66 -3 H66 V3 H-66 Z M-4 -22 H4 V0 H-4 Z M-16 -24 H16 V-18 H-16 Z" fill={P.white} /><circle r="9" fill={P.white} /></g><Label x={-66} y={48} c={P.white} b s={13}>L</Label><Label x={56} y={52} c={P.white} b s={13}>R</Label><Label x={0} y={40} a="middle" c={P.white} s={13}>2 MIN</Label>
      <path d="M-44 56 Q0 76 44 56" stroke="#dfe7ea" strokeWidth="17" strokeLinecap="round" fill="none" /><path d="M-11 57 V75 M11 57 V75" stroke={K} strokeWidth="2" /><circle cy="66" r="7.5" fill={K} />
    </g>
    <g transform="translate(558 134)"><Rand r={92} /><g transform="rotate(-60)"><Skala r={88} von={0} bis={350} step={10} lang={13} /><Skala r={88} von={5} bis={355} step={10} lang={7} w={1.3} />{['N', '3', '6', 'E', '12', '15', 'S', '21', '24', 'W', '30', '33'].map((t, i) => <g key={t} transform={`rotate(${i * 30}) translate(0 -61)`}><Label x={0} y={5} a="middle" c={P.white} b s={16}>{t}</Label></g>)}</g>
      <path d="M0 -90 L-6 -78 H6 Z" fill={P.ochre} /><path d="M0 -40 L6 -8 L36 8 V14 L6 8 L4 28 L14 36 V40 L0 36 L-14 40 V36 L-4 28 L-6 8 L-36 14 V8 L-6 -8 Z" fill={P.ochre} /></g>
    {([[122, 'Künstlicher Horizont', 'Fluglage: 15° rechts'], [340, 'Wendezeiger', 'Drehrate: 3° pro Sekunde'], [558, 'Kurskreisel', 'mit Kompass abgleichen']] as const).map(([x, t, u]) => <g key={t}><Label x={x} y={261} a="middle" c={P.white} b s={16}>{t}</Label><Label x={x} y={283} a="middle" c="#c3ced5" s={14}>{u}</Label></g>)}
    <g transform="translate(76 375)"><circle r="56" fill={P.white} stroke={K} strokeWidth="3" /><Skala r={53} von={0} bis={330} step={30} lang={8} c={K} /><Label x={0} y={-29} a="middle" c={P.red} b s={15}>N</Label><Label x={0} y={41} a="middle" b s={15}>S</Label><path d="M0 -24 L6 0 H-6 Z" fill={P.red} /><path d="M0 24 L6 0 H-6 Z" fill={K} /></g>
    <Label x={152} y={334} b>Kompassdrehfehler (Nordhalbkugel)</Label><Label x={152} y={362} s={15}>Auf Nord eindrehen: <tspan fill={P.red} fontWeight="700">früher</tspan> ausleiten</Label><Label x={152} y={386} s={15}>Auf Süd eindrehen: <tspan fill={P.red} fontWeight="700">später</tspan> ausleiten</Label>
    <Label x={152} y={416} c={P.soft} s={14}>Standardkurve: 360° in 2 Minuten, bei 100 kt etwa 15° Querneigung</Label>
  </Bild>
)

/* 60 px je Meter, Bezugsebene bei x = 610. Beispiel: 1200 kg × 3,50 + 160 × 2,20 + 200 × 3,60 = 5272 kg·m, /1560 kg = 3,38 m. */
const px = (m: number) => 610 - m * 60
const hebel = (
  <Bild title="Schwerpunktberechnung mit Hebelarmen ab der Bezugsebene" h={500}>
    <defs><Verlauf id="he-h" von="#c9dde0" bis={P.paper} /></defs><rect width="680" height="318" fill="url(#he-h)" /><rect y="224" width="680" height="10" fill="#a9b0ab" />
    <HeliSeite x={px(3.4)} y={147} s={1.2} />
    <Linie d={`M${px(0)} 30 V322`} c={K} w={2.5} dash="9 6" /><Label x={604} y={24} a="end" b s={15}>Bezugsebene</Label>
    {([[2.2, 'Besatzung', '2,20 m', P.blue, 250], [3.5, 'Leermasse', '3,50 m', P.soft, 274], [3.6, 'Kraftstoff', '3,60 m', P.ochre, 298]] as const).map(([m, t, a, c, y]) => <g key={t}><Pfeil from={[px(0), y]} to={[px(m), y]} c={c} w={3} /><Linie d={`M${px(m)} 170 V${y}`} c={c} w={1.3} dash="3 4" /><Label x={px(m) - 10} y={y + 5} a="end" c={c} b s={14} halo="#e4e6de">{t} {a}</Label></g>)}
    <circle cx={px(2.2)} cy="158" r="10" fill={P.blue} stroke={P.white} strokeWidth="2.5" /><circle cx={px(3.6)} cy="176" r="10" fill={P.ochre} stroke={P.white} strokeWidth="2.5" />
    <g transform={`translate(${px(3.38)} 148)`}><circle r="15" fill={P.white} stroke={K} strokeWidth="2.5" /><path d="M0 -15 A15 15 0 0 1 15 0 H0 Z M0 15 A15 15 0 0 1 -15 0 H0 Z" fill={K} /></g>
    <rect y="322" width="680" height="178" fill={P.white} />
    {[['', 'Masse', 'Hebelarm', 'Moment'], ['Leermasse', '1200 kg', '3,50 m', '4200 kg·m'], ['Besatzung', '160 kg', '2,20 m', '352 kg·m'], ['Kraftstoff', '200 kg', '3,60 m', '720 kg·m'], ['Summe', '1560 kg', '', '5272 kg·m']].map((z, i) => <g key={i}>{i === 4 && <path d="M16 420 H436" stroke={K} strokeWidth="1.5" />}{z.map((t, j) => <Label key={j} x={[16, 200, 306, 436][j]} y={348 + i * 22 + (i === 4 ? 4 : 0)} a={j ? 'end' : 'start'} s={14} b={!i || i === 4} c={i ? K : P.soft}>{t}</Label>)}</g>)}
    <rect x="456" y="334" width="208" height="112" fill={P.paper} /><rect x="456" y="334" width="5" height="112" fill={P.red} /><Label x={472} y={358} b s={15}>Schwerpunkt</Label><Label x={472} y={382} s={14}>5272 kg·m / 1560 kg</Label><Label x={472} y={410} c={P.red} b s={20}>= 3,38 m</Label><Label x={472} y={434} s={13} c={P.soft}>hinter der Bezugsebene</Label>
    <Leiste y={460} h={40}>Beispielwerte. Oft gibt es zusätzlich eine seitliche Schwerpunktgrenze.</Leiste>
  </Bild>
)

/* Beispiel: TC 090, WCA +5 → TH 095, VAR 4° E → MH 091, DEV 1° W → CH 092. Winkel überhöht gezeichnet. */
const einsechzig = (
  <Bild title="1-in-60-Regel und Kursschema" h={470}>
    <rect width="680" height="258" fill="#cfd9ae" /><path d="M0 0 H210 C190 60 90 70 60 120 C40 150 10 150 0 150 Z" fill="#b7c890" /><path d="M430 258 C440 210 520 200 560 214 C610 230 650 190 680 196 V258 Z" fill="#b7c890" /><path d="M250 0 C262 60 330 84 322 140 C316 190 380 210 372 258" fill="none" stroke="#7fb2c6" strokeWidth="9" /><path d="M0 214 C140 196 240 238 420 190 S600 90 680 70" fill="none" stroke="#e9c46a" strokeWidth="5" />
    <g fill="#c9a58a">{[[446, 60, 26, 18], [474, 52, 18, 26], [150, 200, 22, 16], [174, 208, 16, 20]].map(([x, y, w, h]) => <rect key={x} x={x} y={y} width={w} height={h} />)}</g>
    <path d="M54 168 L616 168 L616 88 Z" fill={P.red} opacity="0.13" /><Linie d="M54 168 H616" w={4} /><Linie d="M54 168 L616 88" c={P.red} w={4} dash="13 7" /><Pfeil from={[616, 164]} to={[616, 92]} c={P.ochre} w={3.5} both />
    <Linie d={`M${54 + 200} 168 A200 200 0 0 0 ${54 + 198} 140`} c={P.red} w={3} /><circle cx="54" cy="168" r="9" fill={P.white} stroke={K} strokeWidth="4" /><circle cx="616" cy="168" r="9" fill={P.white} stroke={K} strokeWidth="4" />
    <g transform="translate(420 116) rotate(82) scale(0.9)"><path d="M0 -26 C6 -24 8 -10 8 0 C8 10 4 16 3 22 L1 52 H-1 L-3 22 C-4 16 -8 10 -8 0 C-8 -10 -6 -24 0 -26 Z M-8 44 H8 V48 H-8 Z" fill={P.red} stroke={P.white} strokeWidth="1.5" /><path d="M-30 -30 L30 30 M30 -30 L-30 30" stroke={K} strokeWidth="3.5" /></g>
    <Label x={16} y={30} b s={19}>1-in-60-Regel</Label><Label x={300} y={192} a="middle" b s={16}>60 NM Sollkurs</Label><Label x={628} y={134} c={P.ochre} b s={16}>1 NM</Label><Label x={268} y={160} c={P.red} b s={16}>1°</Label><Label x={36} y={196} s={14}>Start</Label><Label x={644} y={196} a="end" s={14}>Ziel</Label>
    <Label x={16} y={246} s={13} c={P.soft} halo="#cfd9ae">Winkel überhöht gezeichnet. 1 NM = 1 Bogenminute = 1,852 km</Label>
    <Label x={16} y={290} b s={19}>Vom Kartenkurs zum Kompass</Label>
    {([['TC', '090°', 'Kartenkurs'], ['TH', '095°', 'rechtweisend'], ['MH', '091°', 'missweisend'], ['CH', '092°', 'am Kompass']] as const).map(([t, w, u], i) => { const x = 72 + i * 179; return <g key={t}><rect x={x - 54} y="310" width="108" height="72" rx="8" fill={K} /><Label x={x} y={336} a="middle" c="#9fd0e6" b s={16}>{t}</Label><Label x={x} y={366} a="middle" c={P.white} b s={23}>{w}</Label><Label x={x} y={402} a="middle" s={13}>{u}</Label></g> })}
    {([['WCA', '+5°'], ['VAR 4° E', '−4°'], ['DEV 1° W', '+1°']] as const).map(([t, w], i) => { const x = 161.5 + i * 179; return <g key={t}><Pfeil from={[x - 30, 350]} to={[x + 32, 350]} c={P.ochre} w={3.5} /><Label x={x} y={337} a="middle" c={P.ochre} b s={15}>{w}</Label><Label x={x} y={374} a="middle" s={13}>{t}</Label></g> })}
    <Leiste y={426} h={44}>East is least (abziehen), West is best (dazuzählen). Zeit: 15° Länge = 1 Stunde.</Leiste>
  </Bild>
)

/* Hubschrauber auf Radial 060: QDR 060°, QDM 240°. DME: 6000 ft ≈ 1 NM senkrecht über der Station. */
const vor = (
  <Bild title="VOR-Radial, QDR, QDM und DME-Schrägentfernung" h={470}>
    <rect width="680" height="286" fill="#cfd9ae" /><path d="M420 0 C400 60 470 100 450 160 C436 210 500 240 490 286 H680 V0 Z" fill="#b7c890" /><path d="M0 230 C80 210 100 260 200 286 H0 Z" fill="#b7c890" />
    <g transform="translate(210 154)"><circle r="122" fill={P.white} opacity="0.75" /><circle r="122" fill="none" stroke={P.blue} strokeWidth="2.5" /><Skala r={122} von={0} bis={350} step={10} lang={10} c={P.blue} w={1.6} /><Skala r={122} von={0} bis={330} step={30} lang={17} c={P.blue} w={3} />
      {[0, 30, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(a => { const [x, y] = polar(0, 0, 91, a).split(' ').map(Number); return <Label key={a} x={x} y={y + 5} a="middle" c={P.blue} b={!(a % 90)} s={13}>{a ? String(a).padStart(3, '0') : '360'}</Label> })}
      <path d="M0 -122 L-9 -142 H9 Z" fill={P.blue} /><path d="M-22 0 L-11 -19 H11 L22 0 L11 19 H-11 Z" fill={P.paper} stroke={K} strokeWidth="3.5" /><circle r="4" fill={K} /></g>
    <Pfeil from={[229, 135]} to={[372.8, 51.9]} c={P.red} w={5} /><Pfeil from={[379.8, 64]} to={[239.5, 145]} c={P.ochre} w={5} />
    <g transform="translate(418 34) rotate(60) scale(0.95)"><path d="M0 -26 C6 -24 8 -10 8 0 C8 10 4 16 3 22 L1 52 H-1 L-3 22 C-4 16 -8 10 -8 0 C-8 -10 -6 -24 0 -26 Z M-8 44 H8 V48 H-8 Z" fill={P.red} stroke={P.white} strokeWidth="1.5" /><path d="M-30 -30 L30 30 M30 -30 L-30 30" stroke={K} strokeWidth="3.5" /></g>
    <Label x={192} y={24} a="end" c={P.blue} s={14} b>missweisend Nord</Label>
    <Tafel x={490} y={84} w={176} h={56} c={P.red} t="QDR 060° = Radial" u="VON der Station" /><Tafel x={490} y={154} w={176} h={56} c={P.ochre} t="QDM 240°" u="ZUR Station" /><Label x={490} y={236} s={14}>VOR: 108,00 bis</Label><Label x={490} y={254} s={14}>117,95 MHz (VHF)</Label>
    <defs><Verlauf id="vo-h" von="#a9cbd5" bis="#f4e6c9" /></defs><rect y="286" width="680" height="140" fill="url(#vo-h)" /><rect y="412" width="680" height="16" fill="#6d8a55" />
    <path d="M118 412 L126 384 H146 L154 412 Z" fill={P.white} stroke={K} strokeWidth="2.5" /><path d="M136 384 V370" stroke={K} strokeWidth="4" /><HeliSeite x={136} y={322} s={0.24} /><HeliSeite x={546} y={322} s={0.24} />
    <Linie d="M136 370 V344" c={P.blue} w={4} /><Linie d="M150 380 L520 334" c={P.blue} w={4} /><Linie d="M160 404 H546 V346" w={1.5} dash="5 5" />
    <Label x={204} y={308} b s={16}>DME misst schräg (UHF)</Label><Label x={204} y={328} s={14}>In 6000 ft über der Station: 1,0 NM</Label><Label x={396} y={398} a="middle" s={13}>Entfernung am Boden ist kürzer</Label>
    <Leiste y={428} h={42}>GNSS: 4 Satelliten für die 3D-Position, 5 für RAIM.</Leiste>
  </Bild>
)

export const bordBilder: Record<string, ReactNode> = { pitot, kreisel, hebel, einsechzig, vor }
