import type { ReactNode } from 'react'
import { Baum, Bild, HeliOben, HeliSeite, Label, Leiste, Linie, P, Pfeil, Verlauf, Wolke } from './illustrations-basis'

const K = P.ink
const Kopf = ({ children, c = K }: { children: ReactNode; c?: string }) => <Label x={16} y={32} b s={19} c={c}>{children}</Label>
const Feld = ({ x, y, w, h, c = P.blue }: { x: number; y: number; w: number; h: number; c?: string }) =>
  <g><rect x={x} y={y} width={w} height={h} rx="8" fill={P.white} stroke={K} strokeWidth="1.5" /><rect x={x} y={y} width="6" height={h} rx="3" fill={c} /></g>
/** Mehrzeiliger Text ab der ersten Grundlinie. */
const Zeilen = ({ x, y, t, s = 14, a, c, b, d = 19 }: { x: number; y: number; t: string[]; s?: number; a?: 'start' | 'middle' | 'end'; c?: string; b?: boolean; d?: number }) =>
  <>{t.map((z, i) => <Label key={z} x={x} y={y + i * d} s={s} a={a} c={c} b={b}>{z}</Label>)}</>
const Haken = ({ x, y }: { x: number; y: number }) => <path d={`M${x} ${y} l6 6 l11 -13`} fill="none" stroke={P.moss} strokeWidth="4" />
const Flugzeug = ({ x, y, rot = 90, s = 1, c = P.red }: { x: number; y: number; rot?: number; s?: number; c?: string }) =>
  <path d="M0 -24 C3 -22 4 -16 4 -10 L4 -5 L25 6 V11 L4 5 L3 15 L10 21 V24 L0 21 L-10 24 V21 L-3 15 L-4 5 L-25 11 V6 L-4 -5 V-10 C-4 -16 -3 -22 0 -24 Z" fill={c} stroke={P.white} strokeWidth="1" transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} />

/* ---------- Internationales Recht ---------- */
const icao = (
  <Bild title="Lufthoheit: Jeder Staat hat die volle Hoheit über den Luftraum über seinem Gebiet" h={440}>
    <defs><Verlauf id="ic-h" von="#27466f" bis="#cfe3e6" /></defs>
    <rect width="680" height="330" fill="url(#ic-h)" />
    <path d="M0 330 H680 V386 H0 Z" fill="#3f8299" />
    <path d="M30 386 V318 L90 300 L150 312 L210 290 L250 306 V386 Z" fill="#6d8a55" />
    <path d="M250 386 V306 L320 258 L370 300 L430 276 V386 Z" fill="#93a873" />
    <path d="M430 386 V276 L500 310 L560 296 L650 318 V386 Z" fill="#cdb878" />
    {[30, 250, 430, 650].map(x => <path key={x} d={`M${x} 330 V70`} stroke={P.white} strokeWidth="2" strokeDasharray="7 6" />)}
    {([[140, 'Staat A', P.red], [340, 'Staat B', P.ochre], [540, 'Staat C', P.blue]] as const).map(([x, t, c]) => <g key={t}><path d={`M${x} 346 V316`} stroke={K} strokeWidth="2.5" /><path d={`M${x} 316 h26 l-6 8 l6 8 h-26 Z`} fill={c} /><Label x={x} y={368} a="middle" b c={P.white}>{t}</Label></g>)}
    <HeliSeite x={340} y={170} s={0.5} />
    <Pfeil from={[340, 262]} to={[340, 214]} c={P.white} w={4} />
    <Kopf c={P.white}>Artikel 1: Lufthoheit (sovereignty)</Kopf>
    <Zeilen x={440} y={100} t={['Über Staat B gilt', 'das Recht von Staat B.', 'Die ICAO setzt die', 'gemeinsamen Standards.']} c={P.white} />
    <Leiste y={386} h={54}>Chicago, 7. Dezember 1944 · in Kraft seit 4. April 1947 · ICAO</Leiste>
  </Bild>
)

const ANNEXE = ['Lizenzen', 'Luftverkehrsregeln', 'Flugwetterdienst', 'Luftfahrtkarten', 'Maßeinheiten', 'Betrieb', 'Kennzeichen', 'Lufttüchtigkeit', 'Facilitation', 'Fernmeldewesen', 'Flugverkehrsdienste', 'Suche und Rettung', 'Unfalluntersuchung', 'Flugplätze', 'Flugberatung (AIS)', 'Umweltschutz', 'Security', 'Gefährliche Güter', 'Safety Management']
const annexes = (
  <Bild title="Die 19 Anhänge zum Chicago-Abkommen" h={480}>
    <Kopf>19 Annexes: Nummer und Thema</Kopf>
    {ANNEXE.map((t, i) => { const x = i < 10 ? 16 : 346, y = 48 + (i % 10) * 38, c = [P.blue, P.ochre, P.moss, P.red][i < 5 ? 0 : i < 10 ? 1 : i < 15 ? 2 : 3]; return (
      <g key={t}><rect x={x} y={y} width="318" height="32" rx="6" fill={P.white} stroke={K} strokeWidth="1.2" /><rect x={x} y={y} width="40" height="32" rx="6" fill={c} /><Label x={x + 20} y={y + 22} a="middle" b c={P.white}>{String(i + 1)}</Label><Label x={x + 52} y={y + 22} s={15}>{t}</Label></g>) })}
    <Leiste y={436} h={44}>Merke: 1 Lizenzen · 2 Regeln · 13 Unfälle · 14 Plätze</Leiste>
  </Bild>
)

const Staat = ({ x, y, t, c, w = 150 }: { x: number; y: number; t: string; c: string; w?: number }) =>
  <g><path d={`M${x} ${y + 14} Q${x + w * 0.3} ${y - 6} ${x + w * 0.6} ${y + 8} T${x + w} ${y + 22} Q${x + w - 12} ${y + 56} ${x + w * 0.55} ${y + 52} T${x + 6} ${y + 50} Z`} fill={c} stroke={K} strokeWidth="1.5" /><Label x={x + w / 2} y={y + 35} a="middle" b s={14}>{t}</Label></g>
const freiheiten = (
  <Bild title="Die ersten fünf Freiheiten der Luft" h={520}>
    <Kopf>Freiheiten der Luft · H = Heimatstaat</Kopf>
    {([['1.', 'Überflug'], ['2.', 'technische Landung'], ['3.', 'hinaus befördern'], ['4.', 'zurück befördern'], ['5.', 'zwischen Fremden']] as const).map(([n, t], i) => { const y = 50 + i * 84; return (
      <g key={n}><Feld x={16} y={y} w={648} h={76} c={i < 2 ? P.blue : P.red} />
        <Label x={36} y={y + 34} b s={20}>{n}</Label><Label x={36} y={y + 58} s={14}>{t}</Label>
        <Staat x={190} y={y + 8} t="H" c="#e8c9a0" w={110} />
        <Staat x={360} y={y + 8} t={i === 4 ? 'Staat A' : 'Staat A'} c="#b9cf9a" w={120} />
        {i === 4 && <Staat x={530} y={y + 8} t="Staat B" c="#a9c6d3" w={120} />}
        {i === 0 && <><Linie d={`M302 ${y + 26} C350 ${y - 2} 470 ${y - 2} 560 ${y + 26}`} c={P.red} w={2.5} dash="7 5" /><Flugzeug x={562} y={y + 28} rot={110} s={0.8} /></>}
        {i === 1 && <><Pfeil from={[302, y + 24]} to={[362, y + 24]} c={P.red} w={3} /><path d={`M488 ${y + 56} h22 v-30 h-22 Z M510 ${y + 34} q14 0 12 20`} fill={P.ochre} stroke={K} strokeWidth="2" /><Label x={532} y={y + 44} s={13}>nur tanken</Label></>}
        {(i === 2 || i === 3) && <Pfeil from={i === 2 ? [304, y + 38] : [358, y + 38]} to={i === 2 ? [358, y + 38] : [304, y + 38]} c={P.red} w={6} />}
        {i === 3 && <Label x={496} y={y + 44} s={13}>Fracht, Fluggäste</Label>}
        {i === 2 && <Label x={496} y={y + 44} s={13}>Fracht, Fluggäste</Label>}
        {i === 4 && <><Pfeil from={[304, y + 38]} to={[358, y + 38]} c={K} w={2.5} /><Pfeil from={[482, y + 38]} to={[528, y + 38]} c={P.red} w={6} /></>}
      </g>) })}
    <Leiste y={476} h={44}>Kabotage: zwischen zwei Orten eines fremden Staates</Leiste>
  </Bild>
)

const Blatt = ({ x, y, t, c }: { x: number; y: number; t: string[]; c: string }) =>
  <g><path d={`M${x} ${y} h150 l30 30 v106 h-180 Z`} fill={P.white} stroke={K} strokeWidth="2" /><path d={`M${x + 150} ${y} v30 h30`} fill="#e6ddc6" stroke={K} strokeWidth="2" /><rect x={x + 14} y={y + 16} width="70" height="8" fill={c} /><Zeilen x={x + 14} y={y + 54} t={t} b s={15} />{[104, 118].map(d => <path key={d} d={`M${x + 14} ${y + d} h${d === 104 ? 140 : 100}`} stroke={P.soft} strokeWidth="2" opacity="0.5" />)}</g>
const dokumente = (
  <Bild title="Dokumente an Bord bei internationalen Flügen nach Artikel 29" h={440}>
    <Kopf>An Bord bei internationalen Flügen</Kopf>
    <Blatt x={24} y={50} t={['Eintragungs-', 'schein']} c={P.blue} /><Blatt x={250} y={50} t={['Lufttüchtigkeits-', 'zeugnis']} c={P.blue} /><Blatt x={476} y={50} t={['Bordbuch', 'journey log book']} c={P.blue} />
    <Blatt x={24} y={206} t={['Lizenzen der', 'Besatzung']} c={P.red} /><Blatt x={250} y={206} t={['Funklizenz', '(wenn Funk)']} c={P.ochre} /><Blatt x={476} y={206} t={['Fluggastliste /', 'Frachtmanifest']} c={P.moss} />
    <Leiste y={376} h={64}>Du selbst: Lizenz · Medical · Lichtbildausweis</Leiste>
  </Bild>
)

const abkommen = (
  <Bild title="Abkommen zu Straftaten und Haftung in der Luftfahrt" h={440}>
    <Kopf>Welches Abkommen wofür?</Kopf>
    <Linie d="M60 92 H640" w={3} />
    {([[60, '1929'], [220, '1963'], [350, '1970'], [460, '1971'], [640, '1999']] as const).map(([x, j], i) => <g key={j}><circle cx={x} cy={92} r="9" fill={i === 0 || i === 4 ? P.ochre : P.red} stroke={P.white} strokeWidth="3" /><Label x={x} y={72} a="middle" b>{j}</Label></g>)}
    <Feld x={16} y={118} w={648} h={146} c={P.red} />
    <Label x={38} y={146} b c={P.redDark}>Straftaten</Label>
    {([['Tokio 1963', 'Straftaten an Bord, Befugnisse des Kommandanten'], ['Den Haag 1970', 'Entführung (unlawful seizure)'], ['Montreal 1971', 'Sabotage und Anschläge']] as const).map(([a, b], i) => <g key={a}><Label x={38} y={178 + i * 30} b s={15}>{a}</Label><Label x={180} y={178 + i * 30} s={15}>{b}</Label></g>)}
    <Feld x={16} y={276} w={648} h={94} c={P.ochre} />
    <Label x={38} y={304} b c={P.ochre}>Haftung gegenüber Fluggästen und Fracht</Label>
    <Label x={38} y={348} b s={15}>Warschau 1929</Label><Pfeil from={[180, 343]} to={[300, 343]} w={3} /><Label x={314} y={348} b s={15}>Montreal 1999</Label><Label x={444} y={348} s={14}>zweistufige Haftung</Label>
    <Leiste y={386} h={54}>Zwei Mal Montreal: 1971 Anschläge · 1999 Haftung</Leiste>
  </Bild>
)

/* ---------- Lizenzen ---------- */
const atplh = (
  <Bild title="Flugerfahrung für die ATPL(H)" h={450}>
    <Kopf>ATPL(H): 1000 Stunden auf Hubschraubern</Kopf>
    {([['gesamt', 1000, K], ['Zweipilotenbetrieb', 350, P.blue], ['PIC (auch kombiniert)', 250, P.red], ['Überland', 200, P.moss], ['Nacht', 100, '#27466f'], ['Instrumentenzeit', 30, P.ochre]] as const).map(([t, h, c], i) => { const y = 54 + i * 52; return (
      <g key={t}><Label x={16} y={y + 24} b s={15}>{t}</Label><rect x="200" y={y} width="400" height="36" rx="4" fill="#e6ddc6" /><rect x="200" y={y} width={h * 0.4} height="36" rx="4" fill={c} /><Label x={h > 800 ? 590 : 210 + h * 0.4} y={y + 24} b a={h > 800 ? 'end' : 'start'} c={h > 800 ? P.white : K}>{`${h} h`}</Label></g>) })}
    <Leiste y={390} h={60}>Voraussetzung: CPL(H) · alles vor der praktischen Prüfung</Leiste>
  </Bild>
)

const recency = (
  <Bild title="Fortlaufende Flugerfahrung: 90-Tage-Regel und Verlängerung des Type Ratings" h={460}>
    <Kopf>90 Tage zurück: 3 × Start, Anflug, Landung</Kopf>
    <Linie d="M40 150 H640" w={4} /><rect x="300" y="138" width="340" height="24" fill={P.moss} opacity="0.6" />
    {[380, 480, 580].map((x, i) => <g key={x}><HeliSeite x={x} y={106} s={0.22} /><Pfeil from={[x, 126]} to={[x, 146]} c={P.red} w={3} /><Label x={x} y={72} a="middle" b>{String(i + 1)}</Label></g>)}
    <path d="M300 130 V176 M640 130 V176" stroke={K} strokeWidth="3" />
    <Label x={300} y={196} a="middle" s={15}>vor 90 Tagen</Label><Label x={640} y={196} a="end" b s={15}>heute</Label>
    <Feld x={16} y={214} w={648} h={46} c="#27466f" /><Label x={38} y={243} s={15}>Nachts als PIC: 1 davon bei Nacht (nicht nötig mit IR)</Label>
    <Label x={16} y={296} b s={17}>Type Rating verlängern (Proficiency Check)</Label>
    <Linie d="M40 352 H640" w={4} /><rect x="430" y="340" width="210" height="24" fill={P.ochre} opacity="0.7" /><path d="M640 326 V378" stroke={P.redDark} strokeWidth="4" />
    <Label x={535} y={330} a="middle" b s={15}>Check: letzte 3 Monate</Label><Label x={640} y={396} a="end" b s={15} c={P.redDark}>Ablauf</Label><Label x={40} y={396} s={15}>dazu 2 h auf dem Muster während der Gültigkeit</Label>
    <Leiste y={416} h={44}>Gilt mit Fluggästen und im gewerblichen Verkehr</Leiste>
  </Bild>
)

const alter = (
  <Bild title="Altersgrenzen im gewerblichen Luftverkehr und Sprachkompetenz" h={430}>
    <Kopf>Alter im gewerblichen Luftverkehr</Kopf>
    <rect x="16" y="52" width="380" height="64" fill={P.moss} /><rect x="396" y="52" width="140" height="64" fill={P.ochre} /><rect x="536" y="52" width="128" height="64" fill={P.red} />
    <Zeilen x={206} y={80} t={['ab CPL(H)-Alter 18', 'keine Altersbeschränkung']} a="middle" c={P.white} b /><Zeilen x={466} y={80} t={['nur Mehr-', 'piloten-Crew']} a="middle" c={K} b /><Zeilen x={600} y={80} t={['kein Einsatz', 'als Pilot']} a="middle" c={P.white} b />
    <Label x={16} y={138} b>18</Label><Label x={396} y={138} a="middle" b>60</Label><Label x={536} y={138} a="middle" b>65</Label>
    <Label x={16} y={184} b s={19}>Language Proficiency (Englisch)</Label>
    {([['Level 4', 'operational', 'neu alle 4 Jahre', 70, P.ochre], ['Level 5', 'extended', 'neu alle 6 Jahre', 100, P.blue], ['Level 6', 'expert', 'gilt unbegrenzt', 130, P.moss]] as const).map(([l, n, t, h, c], i) => (
      <g key={l}><rect x={40 + i * 210} y={340 - h} width="180" height={h} fill={c} /><Label x={130 + i * 210} y={340 - h + 26} a="middle" b c={P.white}>{l}</Label><Label x={130 + i * 210} y={340 - h + 46} a="middle" s={14} c={P.white}>{n}</Label><Label x={130 + i * 210} y={362} a="middle" b s={15}>{t}</Label></g>))}
    <Leiste y={382} h={48}>Unter Level 4 darfst du nicht in Englisch funken</Leiste>
  </Bild>
)

const medical = (
  <Bild title="Gültigkeit des Medicals Klasse 1 und Klasse 2 nach Alter" h={440}>
    <Kopf>Wie lange gilt das Medical?</Kopf>
    {[['Alter', 150], ['unter 40', 280], ['40 bis 49', 400], ['50 bis 59', 500], ['ab 60', 604]].map(([t, x]) => <Label key={t} x={x as number} y={70} a="middle" b s={15}>{t}</Label>)}
    {([['Klasse 1', 'Regelfall', ['12', '12', '12', '6']], ['Klasse 1', 'CAT, allein, Pax', ['12', '6', '6', '6']], ['Klasse 2', 'PPL', ['60', '24', '12', '12']]] as const).map(([k, u, v], r) => { const y = 84 + r * 92; return (
      <g key={u}><Feld x={16} y={y} w={648} h={80} c={r === 2 ? P.blue : P.red} /><Label x={36} y={y + 34} b>{k}</Label><Label x={36} y={y + 58} s={14}>{u}</Label>
        {v.map((m, i) => { const x = [280, 400, 500, 604][i]; return <g key={i}><rect x={x - 42} y={y + 12} width="84" height="56" rx="8" fill={m === '6' ? P.red : m === '12' ? P.ochre : P.moss} /><Label x={x} y={y + 42} a="middle" b s={22} c={P.white}>{m}</Label><Label x={x} y={y + 60} a="middle" s={12} c={P.white}>Monate</Label></g> })}
      </g>) })}
    <Leiste y={376} h={64}>Krank, operiert, neue Medikamente: erst zum Flugmediziner</Leiste>
  </Bild>
)

/* ---------- Luftverkehrsregeln ---------- */
const pic = (
  <Bild title="Der verantwortliche Pilot: Vorbereitung und letzte Entscheidung" h={430}>
    <rect width="680" height="376" fill="#cfe3e6" /><path d="M0 376 V300 C180 278 300 320 480 296 S620 300 680 292 V376 Z" fill="#8fab94" />
    <Kopf>Vor dem Flug: Was muss ich wissen?</Kopf>
    <HeliSeite x={520} y={260} s={0.75} />
    <rect x="24" y="50" width="300" height="270" rx="10" fill={P.white} stroke={K} strokeWidth="2.5" /><rect x="124" y="42" width="100" height="18" rx="6" fill={K} />
    {['Informationen zum Flug', 'Wettermeldung', 'Wettervorhersage', 'Kraftstoffbedarf', 'Ausweichmöglichkeit'].map((t, i) => <g key={t}><Haken x={46} y={92 + i * 48} /><Label x={78} y={98 + i * 48}>{t}</Label></g>)}
    <rect x="352" y="62" width="312" height="80" fill={P.paper} /><rect x="352" y="62" width="5" height="80" fill={P.red} /><Zeilen x={370} y={90} t={['PIC: verantwortlich, auch wenn', 'ein anderer steuert.', 'Er entscheidet zuletzt.']} s={15} />
    <Leiste y={376} h={54}>Sicherheit geht vor: nur dafür darf man von Regeln abweichen</Leiste>
  </Bild>
)

const flugplan = (
  <Bild title="Fristen für die Aufgabe des Flugplans" h={460}>
    <Kopf>Flugplan: Wann brauche ich einen?</Kopf>
    {([['ATC-Dienst', 16], ['über die Grenze', 180], ['Nacht, weg vom Platz', 344], ['IFR im Beratungsraum', 508]] as const).map(([t, x], i) => <g key={t}><rect x={x} y="50" width="156" height="110" rx="8" fill={i === 2 ? '#27466f' : '#a9c6d3'} />
      {i === 0 && <><path d={`M${x + 70} 120 l5 -46 h8 l5 46 Z`} fill={K} /><path d={`M${x + 62} 62 h34 l-5 14 h-24 Z`} fill={P.red} /></>}
      {i === 1 && <><path d={`M${x + 78} 56 V122`} stroke={K} strokeWidth="3" strokeDasharray="7 5" /><HeliSeite x={x + 62} y={96} s={0.28} /></>}
      {i === 2 && <><path d={`M${x + 120} 62 a14 14 0 1 0 12 24 a11 11 0 1 1 -12 -24 Z`} fill="#f6e7b8" /><HeliSeite x={x + 72} y={96} s={0.28} /></>}
      {i === 3 && <><Wolke x={x + 78} y={90} s={0.8} /><Flugzeug x={x + 80} y={98} s={0.9} /></>}
      <rect x={x} y="128" width="156" height="32" fill={P.white} /><Label x={x + 78} y={149} a="middle" b s={13}>{t}</Label></g>)}
    <Label x={16} y={206} b s={17}>Vor dem Abflug aufgeben</Label>
    <Linie d="M40 256 H640" w={4} /><rect x="40" y="244" width="420" height="24" fill={P.moss} opacity="0.65" />
    <path d="M460 232 V282 M600 232 V282" stroke={K} strokeWidth="3" /><Label x={460} y={304} a="middle" b>60 min vorher</Label><Label x={600} y={304} a="middle" b>Abflug</Label><Label x={250} y={236} a="middle" s={15}>spätestens bis hier</Label>
    <Label x={16} y={344} b s={17}>Im Flug aufgeben</Label>
    <Linie d="M40 376 H640" w={3} dash="9 6" /><HeliSeite x={120} y={370} s={0.3} /><path d="M560 350 V412" stroke={P.redDark} strokeWidth="4" /><Pfeil from={[200, 406]} to={[558, 406]} c={P.red} w={3} both /><Label x={380} y={398} a="middle" b s={15}>mindestens 10 min</Label><Label x={568} y={368} s={13}>Einflugpunkt</Label>
    <Leiste y={416} h={44}>60 Minuten am Boden · 10 Minuten in der Luft</Leiste>
  </Bild>
)

const Turm = () => <g><path d="M36 372 L46 150 H74 L84 372 Z" fill="#8a949c" stroke={K} strokeWidth="2" /><path d="M20 108 H100 L88 150 H32 Z" fill="#3c6f88" stroke={K} strokeWidth="2.5" /><rect x="16" y="96" width="88" height="14" fill={K} /><path d="M60 96 V70" stroke={K} strokeWidth="3" /></g>
const Licht = ({ x, y, c, blink }: { x: number; y: number; c: string; blink?: boolean }) => blink
  ? <g>{[-26, 0, 26].map(d => <circle key={d} cx={x + d} cy={y} r="9" fill={c} stroke={K} strokeWidth="1.5" />)}</g>
  : <rect x={x - 36} y={y - 10} width="72" height="20" rx="10" fill={c} stroke={K} strokeWidth="1.5" />
const lichtsignale = (
  <Bild title="Lichtsignale vom Kontrollturm im Flug und am Boden" h={470}>
    <rect width="120" height="422" fill="#27466f" /><Turm />
    <Label x={176} y={34} a="middle" b>Signal</Label><Label x={232} y={34} b>im Flug</Label><Label x={468} y={34} b>am Boden</Label>
    {([['#3fae5a', false, ['Landung frei', 'cleared to land'], ['Start frei', 'cleared for take-off']], ['#3fae5a', true, ['zur Landung', 'zurückkehren'], ['Rollen frei', 'cleared to taxi']], [P.red, false, ['Vorflug gewähren,', 'weiterkreisen'], ['Halt', 'stop']], [P.red, true, ['Platz unsicher,', 'nicht landen'], ['Landefläche', 'verlassen']], ['#ffffff', true, ['hier landen,', 'zum Vorfeld'], ['zurück zum', 'Ausgangspunkt']]] as const).map(([c, blink, a, b], i) => { const y = 46 + i * 75; return (
      <g key={i}><rect x="128" y={y} width="540" height="68" rx="8" fill={P.white} stroke={K} strokeWidth="1.2" />{c === '#ffffff' && <rect x="132" y={y + 18} width="88" height="30" rx="6" fill="#5c6b78" />}<Licht x={176} y={y + 33} c={c} blink={blink} /><Label x={176} y={y + 61} a="middle" s={12}>{blink ? 'blinkend' : 'dauernd'}</Label><Zeilen x={232} y={y + 29} t={[...a]} b s={15} /><Zeilen x={468} y={y + 29} t={[...b]} b s={15} /></g>) })}
    <Leiste y={422} h={48}>Rote Leuchtkugel: vorerst nicht landen</Leiste>
  </Bild>
)

const Signal = ({ x, y, children }: { x: number; y: number; children: ReactNode }) => <g transform={`translate(${x} ${y})`}><rect width="204" height="116" rx="8" fill="#6d8a55" />{children}</g>
const Hantel = () => <path d="M68 42 a20 20 0 1 0 6 26 H130 a20 20 0 1 0 0 -20 H74 a20 20 0 0 0 -6 -6 Z" fill={P.white} />
const bodensignale = (
  <Bild title="Bodensignale in der Signalfläche eines Flugplatzes" h={500}>
    <Kopf>Signalfläche (von oben)</Kopf>
    <Signal x={16} y={46}><rect x="56" y="12" width="92" height="92" fill={P.red} /><path d="M60 16 L144 100 M144 16 L60 100" stroke="#ffd22e" strokeWidth="11" /></Signal>
    <Signal x={238} y={46}><rect x="56" y="12" width="92" height="92" fill={P.red} /><path d="M60 100 L144 16" stroke="#ffd22e" strokeWidth="11" /></Signal>
    <Signal x={460} y={46}><g transform="translate(0 0)"><Hantel /></g></Signal>
    <Signal x={16} y={222}><Hantel /><path d="M56 36 V80 M146 36 V80" stroke={K} strokeWidth="9" /></Signal>
    <Signal x={238} y={222}><path d="M50 30 H64 V51 H154 V65 H64 V86 H50 Z" fill={P.white} /></Signal>
    <Signal x={460} y={222}><path d="M40 58 H164 M80 24 V92 M124 24 V92" stroke={P.white} strokeWidth="12" /></Signal>
    <Signal x={16} y={398 - 34}><rect x="66" y="22" width="72" height="72" fill="#ffd22e" /><Label x={102} y={78} a="middle" b s={56}>C</Label></Signal>
    <Signal x={238} y={364}><path d="M70 98 V46 H118 V28 L156 54 L118 80 V64 H88 V98 Z" fill="#ff8a1f" stroke={P.white} strokeWidth="2" /></Signal>
    {([[118, 182, 'Landeverbot'], [340, 182, 'besondere Vorsicht'], [562, 182, 'nur Pisten und Rollwege'], [118, 356, 'Start/Landung nur Piste'], [340, 356, 'Lande-T: Landerichtung'], [562, 356, 'Segelflugbetrieb']] as const).map(([x, y, t]) => <Label key={t} x={x} y={y} a="middle" b s={14}>{t}</Label>)}
    <Label x={118} y={496} a="middle" b s={14}>Meldestelle (ATS)</Label><Label x={340} y={496} a="middle" b s={14}>Rechtskurven</Label>
    <Zeilen x={460} y={404} t={['Lande-T: gelandet und', 'gestartet wird zum', 'Querbalken hin.']} />
  </Bild>
)

/* ---------- Lufträume ---------- */
const klassen = (
  <Bild title="Luftraumklassen A bis G mit Anforderungen für VFR-Flüge" h={470}>
    <Kopf>Was braucht ein VFR-Flug?</Kopf>
    <Label x={250} y={62} a="middle" b s={14}>Freigabe</Label><Label x={356} y={62} a="middle" b s={14}>Funk</Label><Label x={440} y={62} b s={14}>Flugsicherung</Label>
    {([['A', '—', '—', 'nur IFR'], ['B', 'ja', 'ja', 'alle gestaffelt'], ['C', 'ja', 'ja', 'von IFR gestaffelt'], ['D', 'ja', 'ja', 'nur Information'], ['E', 'nein', 'nein*', 'Info, soweit möglich'], ['F', 'nein', 'nein*', 'Info auf Anfrage'], ['G', 'nein', 'nein*', 'Info auf Anfrage']] as const).map(([k, f, r, t], i) => { const y = 72 + i * 46, at = 'CDEG'.includes(k); return (
      <g key={k}><rect x="16" y={y} width="648" height="40" rx="6" fill={at ? P.white : '#e6ddc6'} stroke={K} strokeWidth={at ? 2 : 0.8} /><rect x="16" y={y} width="54" height="40" rx="6" fill={i === 0 ? P.red : i < 4 ? P.blue : P.moss} /><Label x={43} y={y + 28} a="middle" b s={22} c={P.white}>{k}</Label>
        {at && <><rect x="80" y={y + 9} width="92" height="22" rx="11" fill={K} /><Label x={126} y={y + 25} a="middle" s={12} c={P.white}>Österreich</Label></>}
        <Label x={250} y={y + 26} a="middle" b>{f}</Label><Label x={356} y={y + 26} a="middle" b>{r}</Label><Label x={440} y={y + 26} s={15}>{t}</Label></g>) })}
    <Leiste y={402} h={68}>* in einer RMZ Funk hören und bei Bedarf rufen · unter 10 000 ft meist max. 250 kt</Leiste>
  </Bild>
)

const staffelung = (
  <Bild title="Staffelung in den Luftraumklassen C, D und E" h={440}>
    <Kopf>Wer sorgt für den Abstand?</Kopf>
    {([['C', true, true], ['D', false, true], ['E', false, true]] as const).map(([k, vfrIfr], i) => { const x = 16 + i * 220; return (
      <g key={k}><rect x={x} y="48" width="208" height="326" rx="10" fill={P.white} stroke={K} strokeWidth="1.5" /><Label x={x + 104} y={82} a="middle" b s={24}>{`Klasse ${k}`}</Label>
        {([['IFR – IFR', true], ['IFR – VFR', vfrIfr], ['VFR – VFR', false]] as const).map(([paar, ok], j) => { const y = 100 + j * 90; return (
          <g key={paar}><rect x={x + 12} y={y} width="184" height="78" rx="8" fill={ok ? '#b9cf9a' : '#f6e3cf'} />
            <Flugzeug x={x + 44} y={y + 28} c={paar.startsWith('IFR') ? P.blue : P.red} s={0.7} /><Flugzeug x={x + 164} y={y + 28} rot={270} c={paar.endsWith('IFR') ? P.blue : P.red} s={0.7} />
            {ok ? <Pfeil from={[x + 70, y + 28]} to={[x + 138, y + 28]} w={2.5} both /> : <Label x={x + 104} y={y + 35} a="middle" b s={22} c={P.ochre}>i</Label>}
            <Label x={x + 104} y={y + 56} a="middle" b s={14}>{paar}</Label><Label x={x + 104} y={y + 72} a="middle" s={12}>{ok ? 'gestaffelt' : k === 'E' ? 'Info, wenn möglich' : 'nur Verkehrsinfo'}</Label></g>) })}
      </g>) })}
    <Leiste y={386} h={54}>Blau = IFR · Rot = VFR · „nur Info“: du weichst selbst aus</Leiste>
  </Bild>
)

const svfr = (
  <Bild title="Sonder-VFR für Hubschrauber in der Kontrollzone" h={450}>
    <defs><Verlauf id="sv-h" von="#8a9aa4" bis="#cfd6d6" /></defs>
    <rect width="680" height="340" fill="url(#sv-h)" /><Wolke x={110} y={84} s={1.6} c="#e8edec" u="#b9c4cc" /><Wolke x={330} y={70} s={1.9} c="#e8edec" u="#b9c4cc" /><Wolke x={560} y={88} s={1.6} c="#e8edec" u="#b9c4cc" />
    <path d="M0 340 H680 V300 C520 292 420 312 280 306 S80 296 0 302 Z" fill="#6d8a55" />{[40, 70, 420, 610, 640].map(x => <Baum key={x} x={x} y={312} />)}
    <Kopf>Sonder-VFR (special VFR)</Kopf>
    <HeliSeite x={200} y={210} s={0.55} />
    <Pfeil from={[200, 122]} to={[200, 166]} c={K} w={3} /><Label x={212} y={148} b s={15}>frei von Wolken</Label>
    <Pfeil from={[180, 252]} to={[180, 302]} c={K} w={3} /><Label x={192} y={280} b s={15}>Erdsicht</Label>
    <Pfeil from={[262, 214]} to={[500, 214]} c={P.red} w={4} /><Label x={380} y={204} a="middle" b c={P.redDark}>Flugsicht ≥ 800 m</Label><Label x={380} y={236} a="middle" s={14}>(andere Luftfahrzeuge 1500 m)</Label>
    <rect x="512" y="150" width="152" height="120" fill={P.paper} /><rect x="512" y="150" width="5" height="120" fill={P.blue} /><Zeilen x={528} y={178} t={['Freigabe nötig', 'höchstens', '140 kt IAS', 'grundsätzlich', 'bei Tag']} b s={15} d={20} />
    <Feld x={16} y={346} w={648} h={46} c={P.red} /><Label x={38} y={375} s={15}>Start/Landung: nicht unter 800 m Bodensicht oder 600 ft Wolkenuntergrenze</Label>
    <Leiste y={402} h={48}>Normales VFR in der CTR: ab 1500 ft Untergrenze und 5 km Sicht</Leiste>
  </Bild>
)

const nacht = (
  <Bild title="Mindesthöhen bei Nacht-VFR" h={440}>
    <defs><Verlauf id="na-h" von="#0e1730" bis="#3a5480" /></defs><rect width="680" height="386" fill="url(#na-h)" />
    {[[60, 60], [150, 90], [250, 46], [330, 110], [470, 60], [540, 130], [640, 90], [410, 40]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.6" fill={P.white} />)}
    <path d="M620 34 a18 18 0 1 0 14 30 a14 14 0 1 1 -14 -30 Z" fill="#f6e7b8" />
    <path d="M0 386 V330 H300 L380 270 L450 190 L500 260 L560 236 L680 320 V386 Z" fill="#22382f" />
    <path d="M150 330 V292 M144 298 H156" stroke="#c9a58a" strokeWidth="4" /><circle cx="150" cy="290" r="4" fill={P.red} />
    {[40, 62, 200, 240].map(x => <rect key={x} x={x} y="318" width="8" height="8" fill="#ffd44f" />)}
    <path d="M20 152 H260" stroke="#ffc45c" strokeWidth="2.5" strokeDasharray="9 6" /><HeliSeite x={96} y={134} s={0.34} />
    <Pfeil from={[150, 154]} to={[150, 290]} c={P.white} w={3} both /><Label x={162} y={222} b c={P.white}>1000 ft</Label><Label x={162} y={244} s={14} c={P.white}>Umkreis 8 km</Label>
    <path d="M340 68 H600" stroke="#ffc45c" strokeWidth="2.5" strokeDasharray="9 6" />
    <Pfeil from={[450, 70]} to={[450, 190]} c={P.white} w={3} both /><Label x={462} y={126} b c={P.white}>2000 ft</Label><Label x={462} y={148} s={14} c={P.white}>Gebirge</Label>
    <Zeilen x={16} y={32} t={['Nacht-VFR: über dem höchsten Hindernis']} b c={P.white} s={18} />
    <Leiste y={386} h={54}>Wolkenuntergrenze mindestens 1500 ft · Flugplan, wenn du den Platz verlässt</Leiste>
  </Bild>
)

export const rechtBilder: Record<string, ReactNode> = { icao, annexes, freiheiten, dokumente, abkommen, atplh, recency, alter, medical, pic, flugplan, lichtsignale, bodensignale, klassen, staffelung, svfr, nacht }
