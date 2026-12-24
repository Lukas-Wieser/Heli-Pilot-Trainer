import type { ReactNode } from 'react'
import { deg, feet, fits, isEast, levelName, RULE_ABOVE_GROUND, Scene, TRANSITION } from './calc/semi'
import { Bild, Bogen, HeliOben, HeliSeite, Label, Leiste, Linie, P, Pfeil, polar, Tafel, Verlauf } from './illustrations-basis'

const OST = P.blue, WEST = P.red
const farbe = (course: number) => isEast(course) ? OST : WEST

/** Kompassrose mit Gradangaben alle 15°, missweisend Nord oben; colored färbt die beiden Kurshälften. */
function Rose({ x, y, r, colored }: { x: number; y: number; r: number; colored?: boolean }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={P.white} stroke={P.ink} strokeWidth="2.5" />
      {colored && <><path d={`M${x} ${y - r} A${r} ${r} 0 0 1 ${x} ${y + r} Z`} fill={OST} opacity="0.2" /><path d={`M${x} ${y - r} A${r} ${r} 0 0 0 ${x} ${y + r} Z`} fill={WEST} opacity="0.2" />
        <Linie d={`M${x} ${y - r} V${y + r}`} dash="7 6" /></>}
      {Array.from({ length: 72 }, (_, i) => i * 5).map(a =>
        <path key={a} d={`M${polar(x, y, r, a)} L${polar(x, y, r - (a % 15 ? 6 : 13), a)}`} stroke={P.ink} strokeWidth={a % 15 ? 1.2 : 2.5} />)}
      {Array.from({ length: 24 }, (_, i) => i * 15).map(a => {
        const [tx, ty] = polar(x, y, r + 20, a).split(' ').map(Number)
        return <Label key={a} x={tx} y={ty + 5} a="middle" s={a % 90 ? 13 : 15} b={a % 90 === 0}>{deg(a)}</Label>
      })}
    </g>
  )
}

const Nadel = ({ x, y, r, a, c, dash }: { x: number; y: number; r: number; a: number; c: string; dash?: boolean }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}><path d={`M0 0 V${-r + 14}`} stroke={c} strokeWidth="5" strokeDasharray={dash ? '9 7' : undefined} /><path d={`M0 ${-r} L-9 ${-r + 20} H9 Z`} fill={c} /></g>
)

/** Höhenleiter in Fuß MSL: rechts neben der Rose. */
const Y = (ft: number) => 386 - ft * 0.0268
const LEVELS = Array.from({ length: 10 }, (_, i) => 3500 + i * 1000)

function Leiter({ course, terrain, level, flown, solved }: Scene & { solved: boolean }) {
  const shown = level ?? flown
  return (
    <g>
      <rect x="392" y="0" width="288" height="386" fill="url(#hk-h)" />
      {terrain !== undefined && <>
        <rect x="392" y={Y(terrain + RULE_ABOVE_GROUND)} width="288" height={3000 * 0.0268} fill={P.ochre} opacity="0.22" />
        <path d={`M392 386 V${Y(terrain) + 16} L440 ${Y(terrain) + 9} L520 ${Y(terrain)} H560 L616 ${Y(terrain) + 8} L680 ${Y(terrain) + 14} V386 Z`} fill={P.moss} />
        {solved && <><Linie d={`M392 ${Y(terrain + 3000)} H680`} c={P.ochre} dash="8 6" w={2.5} />
          <Pfeil from={[660, Y(terrain)]} to={[660, Y(terrain + 3000)]} c={P.ink} both /><Label x={650} y={Y(terrain + 1500) + 5} a="end" s={14} b halo={P.paper}>3000 ft</Label></>}
      </>}
      {solved && <><Linie d={`M392 ${Y(TRANSITION)} H680`} c={P.ink} dash="3 6" />
        <Label x={672} y={Y(TRANSITION) + ((shown ?? 0) > TRANSITION ? 21 : -9)} a="end" s={13}>Übergangshöhe 10 000 ft</Label></>}
      {LEVELS.map(ft => {
        const mine = solved && level !== undefined && course !== undefined && fits(course, ft), hit = solved && ft === level
        const c = !solved || level === undefined || course === undefined ? P.soft : mine ? farbe(course) : '#b9b6aa'
        return <g key={ft}>
          <path d={`M404 ${Y(ft)} h${hit ? 34 : 20}`} stroke={hit ? farbe(ft % 2000 === 1500 ? 90 : 270) : c} strokeWidth={hit ? 7 : mine ? 5 : 3} />
          <Label x={hit ? 446 : 432} y={Y(ft) + 5} s={hit ? 17 : 14} b={hit || mine} c={hit || mine ? P.ink : P.soft} halo={P.paper}>{solved ? levelName(ft) : feet(ft).replace(' ft', '')}</Label>
        </g>
      })}
      {shown !== undefined && <HeliSeite x={590} y={Y(shown) - 4} s={0.3} />}
      {flown !== undefined && <Label x={590} y={Y(flown) + 35} a="middle" s={15} b halo={P.paper}>{solved ? levelName(flown) : feet(flown).replace(' ft', '')}</Label>}
    </g>
  )
}

/** Bild zur Aufgabe im Trainer. Vor der Antwort nur, was die Frage nennt. */
export function HalbkreisSzene({ solved, ...s }: Scene & { solved: boolean }) {
  const x = 194, y = 193, r = 146, kursAnzeige = s.heading ?? s.course ?? s.trueCourse
  const lines = [
    s.trueCourse !== undefined && `rechtweisend ${deg(s.trueCourse)}`,
    s.heading !== undefined && `Steuerkurs ${deg(s.heading)}`,
    s.course !== undefined && `Kurs über Grund ${deg(s.course)}${s.trueCourse !== undefined ? ' missweisend' : ''}`,
  ].filter(Boolean).join(', ')
  return (
    <Bild title="Kompassrose und Höhenleiter zur Aufgabe" h={420}>
      <defs><Verlauf id="hk-h" von="#9cc3d0" bis="#efe6cf" /></defs>
      <Rose x={x} y={y} r={r} colored={solved && s.course !== undefined} />
      {s.trueCourse !== undefined && <Nadel x={x} y={y} r={r} a={s.trueCourse} c={P.ochre} dash />}
      {s.heading !== undefined && <Nadel x={x} y={y} r={r} a={s.heading} c={P.soft} dash />}
      {s.course !== undefined && <Nadel x={x} y={y} r={r} a={s.course} c={solved ? farbe(s.course) : P.ink} />}
      {kursAnzeige !== undefined && <HeliOben x={x} y={y} s={0.3} rot={kursAnzeige} />}
      <Leiter {...s} solved={solved} />
      <Leiste>{lines || 'Höhen in Fuß über MSL'}</Leiste>
    </Bild>
  )
}

/** Eine Kurshälfte der großen Rose: VFR- und IFR-Stufen. */
const Haelfte = ({ x, c, titel, unter, vfr, ifr }: { x: number; c: string; titel: string; unter: string; vfr: string[]; ifr: string[] }) => (
  <g>
    <Label x={x} y={186} a="middle" b s={19} c={c}>{titel}</Label><Label x={x} y={208} a="middle" s={15}>{unter}</Label>
    <rect x={x - 82} y={224} width="164" height="78" rx="8" fill={c} /><Label x={x} y={245} a="middle" b s={15} c={P.white}>VFR</Label>
    {vfr.map((t, i) => <Label key={t} x={x} y={268 + i * 22} a="middle" b s={16} c={P.white}>{t}</Label>)}
    <rect x={x - 82} y={312} width="164" height="78" rx="8" fill={P.white} stroke={c} strokeWidth="2" /><Label x={x} y={333} a="middle" b s={15} c={c}>IFR</Label>
    {ifr.map((t, i) => <Label key={t} x={x} y={356 + i * 22} a="middle" s={16}>{t}</Label>)}
  </g>
)

/* Aufbau nach der Kompassrose von Lukas (15°-Teilung, VFR und IFR je Halbkreis). */
const halbkreis = (
  <Bild title="Halbkreisflugregel: Kompassrose mit VFR- und IFR-Reiseflughöhen" h={590}>
    <Rose x={340} y={276} r={226} colored />
    <HeliOben x={446} y={118} s={0.24} rot={90} /><HeliOben x={234} y={118} s={0.24} rot={270} />
    <Haelfte x={440} c={OST} titel="000° bis 179°" unter="Kurs nach Osten" vfr={['3500 · 5500', '7500 · 9500 ft']} ifr={['3000 · 5000', '7000 · 9000 ft']} />
    <Haelfte x={240} c={WEST} titel="180° bis 359°" unter="Kurs nach Westen" vfr={['4500 · 6500', '8500 ft · FL 105']} ifr={['4000 · 6000', '8000 · 10 000 ft']} />
    <Leiste y={544} h={46}>Missweisender Kurs über Grund, mehr als 3000 ft über Grund oder Wasser</Leiste>
  </Bild>
)

/* Beispiel: rechtweisend 183°, Missweisung 5° Ost, also missweisend 178°. Winkel zur Lesbarkeit vergrößert. */
const kurs = (() => {
  const x = 190, y = 74
  const ende = (a: number, r: number) => polar(x, y, r, a).split(' ').map(Number) as [number, number]
  return (
    <Bild title="Vom rechtweisenden Kurs zum missweisenden Kurs über Grund" h={420}>
      <rect width="380" height="386" fill="#dfe3c4" /><path d="M0 250 C90 210 150 300 240 262 C300 238 340 262 380 246 V386 H0 Z" fill="#c9d3a6" /><path d="M0 330 C80 300 170 352 380 318" fill="none" stroke="#7fb0c4" strokeWidth="9" />
      <Linie d={`M${x} ${y} V370`} c={P.soft} dash="6 7" /><Label x={x - 8} y={372} a="end" s={14} c={P.soft} halo="#dfe3c4">180°</Label>
      <Pfeil from={[x, y]} to={ende(196, 290)} c={P.ochre} w={5} /><Pfeil from={[x, y]} to={ende(172, 290)} c={OST} w={6} />
      <Bogen x={x} y={y} r={225} a={196} b={172} w={3} />
      <Label x={152} y={262} s={16} b a="middle" halo="#dfe3c4">5° Ost</Label>
      <HeliOben x={x} y={y} s={0.32} rot={172} />
      <Label x={16} y={300} s={16} b c={P.ochre} halo="#dfe3c4">183°</Label><Label x={250} y={300} s={16} b c={OST} halo="#dfe3c4">178°</Label>
      <Tafel x={396} y={18} w={268} h={54} c={P.ochre} t="Aus der Karte: 183°" u="rechtweisender Kurs (Westhälfte)" />
      <Label x={530} y={98} a="middle" s={15}>minus 5° östliche Missweisung</Label><Pfeil from={[530, 106]} to={[530, 132]} w={4} />
      <Tafel x={396} y={138} w={268} h={54} c={OST} t="Es zählt: 178°" u="missweisender Kurs (Osthälfte)" />
      <Label x={396} y={232} b>Also 5500, 7500, 9500 ft</Label><Label x={396} y={256} s={15}>und nicht 4500, 6500, 8500 ft.</Label>
      <Tafel x={396} y={286} w={268} h={74} c={P.soft} t="Steuerkurs zählt nicht" u="Der Luvwinkel gegen den Wind" /><Label x={410} y={348} s={14}>ändert die Kurshälfte nicht.</Label>
      <Leiste>Winkel im Bild zur besseren Lesbarkeit vergrößert</Leiste>
    </Bild>
  )
})()

/* Geländeprofil maßstäblich: 1000 ft = 26,8 Pixel, das Band liegt genau 3000 ft über dem Gelände. */
const profil: [number, number][] = [[0, 600], [80, 700], [150, 1500], [220, 2300], [290, 3400], [350, 4600], [400, 5200], [450, 4500], [520, 3000], [600, 1900], [680, 1500]]
const linie = (plus: number) => profil.map(([px, ft]) => `${px} ${Y(ft + plus).toFixed(1)}`).join(' L')
const hoehe = (
  <Bild title="Ab wann die Regel gilt und wann Flugflächen geflogen werden" h={420}>
    <defs><Verlauf id="hk-p" von="#7fb2c8" bis="#efe6cf" /></defs>
    <rect width="680" height="386" fill="url(#hk-p)" /><rect width="680" height={Y(TRANSITION)} fill={P.blue} opacity="0.3" />
    <path d={`M${linie(3000)} L680 ${Y(1500)} L${profil.map(([px, ft]) => `${px} ${Y(ft).toFixed(1)}`).reverse().join(' L')} Z`} fill={P.ochre} opacity="0.3" />
    <path d={`M${linie(0)} V386 H0 Z`} fill={P.moss} /><path d={`M${linie(0)}`} fill="none" stroke={P.ink} strokeWidth="2" />
    <Linie d={`M${linie(3000)}`} c={P.ochre} w={3.5} dash="9 7" />
    <Linie d={`M0 ${Y(TRANSITION)} H680`} w={3} dash="4 7" />
    <Label x={12} y={Y(TRANSITION) + 22} b s={16}>Übergangshöhe 10 000 ft MSL</Label>
    <Label x={12} y={34} b c={P.white} s={18}>Darüber: Flugflächen, 1013 hPa</Label><Label x={12} y={58} c={P.white} s={15}>FL 105, FL 115, FL 125</Label>
    <Pfeil from={[108, Y(980)]} to={[108, Y(3980)]} both /><Label x={118} y={Y(2300)} s={15} b halo="#efdfb8">3000 ft</Label>
    <HeliSeite x={196} y={Y(7500) - 4} s={0.34} /><Label x={262} y={Y(7500) + 2} s={15} b halo="#cfd9cd">7500 ft mit QNH: Regel gilt</Label>
    <HeliSeite x={574} y={Y(3900) - 4} s={0.34} /><Label x={672} y={Y(5600)} s={15} b a="end" halo="#e3dcc0">Regel gilt noch nicht</Label>
    <Leiste>Mehr als 3000 ft über Grund oder Wasser: Halbkreishöhe fliegen</Leiste>
  </Bild>
)

export const halbkreisBilder: Record<string, ReactNode> = { halbkreis, 'halbkreis-kurs': kurs, 'halbkreis-hoehe': hoehe }
