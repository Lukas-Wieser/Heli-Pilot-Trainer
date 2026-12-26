import type { ReactNode } from 'react'
import { Baum, Bild, HeliSeite, Label, Leiste, Linie, P, Pfeil, Verlauf } from './illustrations-basis'

const K = P.ink
const Kopf = ({ children, c = K }: { children: ReactNode; c?: string }) => <Label x={16} y={32} b s={19} c={c}>{children}</Label>
const Feld = ({ x, y, w, h, c = P.blue }: { x: number; y: number; w: number; h: number; c?: string }) =>
  <g><rect x={x} y={y} width={w} height={h} rx="8" fill={P.white} stroke={K} strokeWidth="1.5" /><rect x={x} y={y} width="6" height={h} rx="3" fill={c} /></g>
const Zeilen = ({ x, y, t, s = 14, a, c, b, d = 19 }: { x: number; y: number; t: string[]; s?: number; a?: 'start' | 'middle' | 'end'; c?: string; b?: boolean; d?: number }) =>
  <>{t.map((z, i) => <Label key={z} x={x} y={y + i * d} s={s} a={a} c={c} b={b}>{z}</Label>)}</>
const Turm = ({ x, y }: { x: number; y: number }) => <g transform={`translate(${x} ${y})`}><path d="M-9 0 L-6 -52 H6 L9 0 Z" fill="#8a949c" stroke={K} strokeWidth="1.5" /><path d="M-20 -70 H20 L14 -52 H-14 Z" fill="#3c6f88" stroke={K} strokeWidth="2" /><rect x="-22" y="-76" width="44" height="7" fill={K} /></g>
const Mensch = ({ x, y, c = K }: { x: number; y: number; c?: string }) => <g stroke={c} strokeWidth="3.5" fill="none" strokeLinecap="round"><circle cx={x} cy={y - 34} r="6" fill={c} /><path d={`M${x} ${y - 27} V${y - 11} L${x - 7} ${y} M${x} ${y - 11} L${x + 7} ${y} M${x - 10} ${y - 20} H${x + 10}`} /></g>

const atsdienste = (
  <Bild title="Die drei Flugverkehrsdienste: Kontrolle, Information, Alarm" h={450}>
    <Kopf>Air Traffic Services (ATS)</Kopf>
    {([['Kontrolle', 'ATC service', ['Bezirk (area)', 'Anflug (approach)', 'Platz (aerodrome)'], P.blue], ['Information', 'FIS', ['Wetter', 'Verkehr', 'Platzzustand'], P.moss], ['Alarm', 'alerting service', ['verständigt', 'Suche und', 'Rettung'], P.red]] as const).map(([t, u, z, c], i) => { const x = 16 + i * 220; return (
      <g key={t}><rect x={x} y="50" width="208" height="330" rx="10" fill={P.white} stroke={K} strokeWidth="1.5" /><rect x={x} y="50" width="208" height="64" rx="10" fill={c} /><Label x={x + 104} y={80} a="middle" b s={20} c={P.white}>{t}</Label><Label x={x + 104} y={102} a="middle" c={P.white}>{u}</Label>
        <Zeilen x={x + 104} y={300} t={[...z]} a="middle" d={24} s={15} b /></g>) })}
    <Turm x={120} y={250} /><path d="M148 180 a26 26 0 0 1 0 36 M158 170 a40 40 0 0 1 0 56" fill="none" stroke={P.blue} strokeWidth="3" />
    <circle cx="340" cy="190" r="44" fill="#dfe9e2" stroke={P.moss} strokeWidth="4" /><Label x={340} y={208} a="middle" b s={52} c={P.moss}>i</Label>
    <HeliSeite x={562} y={212} s={0.36} /><path d="M556 132 v22 M556 164 v2" stroke={P.red} strokeWidth="7" strokeLinecap="round" />
    <Leiste y={396} h={54}>Ziele: keine Zusammenstöße · flüssiger Verkehr · beraten · alarmieren</Leiste>
  </Bild>
)

const luftraumaufbau = (
  <Bild title="Aufbau des Luftraums: FIR, Kontrollbezirk und Kontrollzone" h={440}>
    <defs><Verlauf id="la-h" von="#6fa2bd" bis="#e3eee9" /></defs><rect width="680" height="386" fill="url(#la-h)" />
    <path d="M0 386 V350 H180 L240 330 L330 350 H500 L560 290 L620 340 L680 326 V386 Z" fill="#6d8a55" />
    <rect x="16" y="46" width="648" height="300" fill="none" stroke={K} strokeWidth="2.5" strokeDasharray="10 6" /><Label x={30} y={72} b>FIR: Information und Alarm überall</Label>
    <path d="M210 96 H650 V246 H470 V290 H210 Z" fill={P.blue} opacity="0.35" stroke={P.blue} strokeWidth="2.5" /><Label x={440} y={130} a="middle" b c={K}>Kontrollbezirk (CTA)</Label>
    <rect x="60" y="246" width="250" height="104" fill={P.red} opacity="0.35" stroke={P.red} strokeWidth="2.5" /><Label x={214} y={282} a="middle" b>Kontrollzone (CTR)</Label><Label x={214} y={304} a="middle">bis zum Boden</Label>
    <path d="M135 350 H235" stroke="#3b4650" strokeWidth="8" /><Turm x={96} y={350} />
    <Pfeil from={[410, 290]} to={[410, 348]} c={K} w={3} both /><Label x={424} y={316} b s={15}>mind. 700 ft</Label><Label x={424} y={334} s={13}>Untergrenze CTA</Label>
    <Pfeil from={[185, 366]} to={[310, 366]} c={P.white} w={3} both /><Label x={324} y={371} s={14} b c={P.white}>mind. 5 NM</Label>
    <Leiste y={386} h={54}>CTR ab Boden · CTA ab mindestens 700 ft über Grund</Leiste>
  </Bild>
)

const freigabe = (
  <Bild title="Freigabe und Zurücklesen zwischen Lotse und Pilot" h={440}>
    <Kopf>Hören, zurücklesen, prüfen</Kopf>
    <Turm x={70} y={190} /><HeliSeite x={600} y={170} s={0.4} />
    <rect x="130" y="56" width="330" height="56" rx="14" fill={P.white} stroke={K} strokeWidth="2" /><path d="M140 100 l-24 22 l44 -12" fill={P.white} stroke={K} strokeWidth="2" /><Zeilen x={146} y={80} t={['„Hold short of runway 27,', 'QNH 1013“']} b s={15} />
    <rect x="220" y="134" width="270" height="56" rx="14" fill="#cfe3e6" stroke={K} strokeWidth="2" /><path d="M478 178 l34 8 l-22 -26" fill="#cfe3e6" stroke={K} strokeWidth="2" /><Zeilen x={236} y={158} t={['„Holding short runway 27,', 'QNH 1013“']} b s={15} />
    <Feld x={16} y={212} w={648} h={166} c={P.red} />
    {([['Strecke', 'alles zur Piste'], ['Piste in Betrieb', 'Höhenmessereinstellung'], ['Transpondercode', 'neue Frequenz'], ['Höhe und Steuerkurs', 'Geschwindigkeit']] as const).map(([a, b], i) => <g key={a}>{[[36, a], [356, b]].map(([x, t]) => <g key={t}><path d={`M${x} ${240 + i * 36} l6 6 l11 -13`} fill="none" stroke={P.moss} strokeWidth="4" /><Label x={+x + 30} y={247 + i * 36}>{t}</Label></g>)}</g>)}
    <Leiste y={390} h={50}>Der Lotse hört mit und korrigiert dich</Leiste>
  </Bild>
)

const position = (
  <Bild title="Abweichungen vom Flugplan: 5 Prozent und 2 Minuten" h={440}>
    <Kopf>Wann melde ich mich?</Kopf>
    <Linie d="M40 130 H640" w={3} dash="10 7" />{([[60, 'A'], [340, 'B'], [620, 'C']] as const).map(([x, t]) => <g key={t}><path d={`M${x} 118 L${x + 12} 140 H${x - 12} Z`} fill={K} /><Label x={x} y={164} a="middle" b>{t}</Label></g>)}
    <HeliSeite x={200} y={96} s={0.42} /><path d="M240 130 C300 130 340 70 410 80 S520 128 560 130" fill="none" stroke={P.red} strokeWidth="3" />
    <Label x={420} y={68} a="middle" b s={15} c={P.redDark}>abgekommen: zurück zum Kurs</Label><Label x={340} y={190} a="middle" s={14}>Pflichtmeldepunkt: Zeit und Höhe melden</Label>
    {([[16, '± 5 %', 'wahre Eigengeschwindigkeit', 'weicht stärker ab', P.ochre], [346, '± 2 min', 'geschätzte Zeit', 'verschiebt sich um mehr', P.blue]] as const).map(([x, z, a, b, c]) => <g key={z}><rect x={x} y="214" width="318" height="156" rx="10" fill={c} /><Label x={x + 159} y={274} a="middle" b s={44} c={P.white}>{z}</Label><Zeilen x={x + 159} y={312} t={[a, b]} a="middle" c={P.white} b s={15} d={22} /></g>)}
    <Leiste y={390} h={50}>Kontrollierter Flug: dauernd Hörbereitschaft</Leiste>
  </Bild>
)

const uebergang = (
  <Bild title="Übergangshöhe, Übergangsschicht und Übergangsfläche" h={460}>
    <defs><Verlauf id="ue-h" von="#4f8fb0" bis="#e3eee9" /></defs><rect width="680" height="406" fill="url(#ue-h)" />
    <path d="M0 406 V382 L120 340 L220 390 L340 372 L470 396 L560 356 L680 388 V406 Z" fill="#6d8a55" />
    <rect y="178" width="680" height="64" fill={P.white} opacity="0.55" />
    <path d="M0 178 H680" stroke={P.ochre} strokeWidth="4" /><path d="M0 242 H680" stroke={P.blue} strokeWidth="4" />
    <Label x={664} y={168} a="end" b>Übergangsfläche (transition level)</Label><Label x={664} y={266} a="end" b>Übergangshöhe (TA): 10 000 ft</Label><Label x={340} y={216} a="middle" b>Übergangsschicht (transition layer)</Label>
    <Label x={20} y={60} b s={20} c={P.white}>Standard 1013,25 hPa</Label><Label x={20} y={84} c={P.white}>Flugflächen, z. B. FL 115</Label>
    <Label x={20} y={300} b s={20}>QNH</Label><Label x={20} y={324}>Höhe über MSL (altitude)</Label>
    <HeliSeite x={400} y={320} s={0.45} /><Pfeil from={[440, 296]} to={[520, 110]} c={P.redDark} w={4} /><Label x={534} y={120} b s={15}>Steigen:</Label><Label x={534} y={140} s={14}>an der TA auf 1013</Label>
    <Pfeil from={[250, 120]} to={[180, 280]} c={K} w={4} /><Label x={262} y={106} b s={15}>Sinken: am TL auf QNH</Label>
    <Leiste y={406} h={54}>Unten QNH · oben Standard</Leiste>
  </Bild>
)

const altablauf = (
  <Bild title="Wann die Flugsicherung das QNH nennt" h={430}>
    <Kopf>Woher kommt das QNH?</Kopf>
    <Linie d="M50 220 C130 220 150 100 260 100 H420 C530 100 550 220 630 220" w={3} dash="9 6" />
    <path d="M16 232 H664" stroke="#6d8a55" strokeWidth="8" />
    <HeliSeite x={80} y={204} s={0.34} /><HeliSeite x={340} y={88} s={0.34} /><HeliSeite x={600} y={204} s={0.34} />
    <Feld x={16} y={258} w={206} h={110} c={P.blue} /><Zeilen x={34} y={286} t={['Abflug', 'mit der', 'Rollfreigabe']} b s={15} d={24} />
    <Feld x={237} y={258} w={206} h={110} c={P.ochre} /><Zeilen x={255} y={286} t={['QFE', 'nur auf Anfrage', 'am Platz: 0']} b s={15} d={24} />
    <Feld x={458} y={258} w={206} h={110} c={P.red} /><Zeilen x={476} y={286} t={['Ankunft', 'beim ersten', 'Kontakt']} b s={15} d={24} />
    <Leiste y={384} h={46}>Ganze hPa, immer abgerundet: 1013,8 wird 1013</Leiste>
  </Bild>
)

const Kreuz = ({ x, y }: { x: number; y: number }) => <path d={`M${x - 14} ${y - 14} L${x + 14} ${y + 14} M${x + 14} ${y - 14} L${x - 14} ${y + 14}`} stroke="#ffd22e" strokeWidth="7" />
const pisten = (
  <Bild title="Pistenbezeichnung, versetzte Schwelle und Sperrkreuz" h={460}>
    <rect width="680" height="406" fill="#6d8a55" />
    <Kopf c={P.white}>Piste 09 / 27</Kopf>
    <rect x="30" y="60" width="620" height="120" fill="#3b4650" />
    {[0, 1, 2, 3, 4, 5].map(i => <g key={i}><rect x="150" y={70 + i * 18} width="40" height="8" fill={P.white} /><rect x="600" y={70 + i * 18} width="40" height="8" fill={P.white} /></g>)}
    <rect x="136" y="60" width="8" height="120" fill={P.white} />{[42, 80, 118].map(x => <Pfeil key={x} from={[x - 6, 120]} to={[x + 18, 120]} c={P.white} w={5} />)}
    <text transform="translate(206 120) rotate(90)" textAnchor="middle" fill={P.white} fontSize="34" fontWeight="700">09</text><text transform="translate(584 120) rotate(-90)" textAnchor="middle" fill={P.white} fontSize="34" fontWeight="700">27</text>
    <path d="M250 120 H540" stroke={P.white} strokeWidth="5" strokeDasharray="30 22" />
    <Label x={206} y={52} a="middle" b c={P.white}>Nummer 09</Label><Label x={584} y={52} a="middle" b c={P.white}>Nummer 27</Label><Label x={30} y={206} b c={P.white}>versetzte Schwelle: Start ja, Aufsetzen nein</Label><Label x={650} y={206} a="end" c={P.white}>Richtung 273° ergibt 27</Label>
    <rect x="30" y="232" width="620" height="70" fill="#3b4650" /><path d="M50 267 H630" stroke={P.white} strokeWidth="4" strokeDasharray="30 22" /><Kreuz x={90} y={267} /><Kreuz x={590} y={267} /><Label x={340} y={326} a="middle" b c={P.white}>Gelbe Kreuze: gesperrt</Label>
    <rect x="30" y="344" width="620" height="40" fill="#5c6b78" /><path d="M40 364 H640" stroke="#ffd22e" strokeWidth="4" /><Label x={340} y={401} a="middle" s={14} c={P.white}>Rollweg: gelbe Markierung</Label>
    <Leiste y={406} h={54}>Parallelpisten: L, C, R</Leiste>
  </Bild>
)

const Lichter = ({ pts, c }: { pts: [number, number][]; c: string }) => <>{pts.map(([x, y]) => <g key={`${x}-${y}`}><circle cx={x} cy={y} r="9" fill={c} opacity="0.3" /><circle cx={x} cy={y} r="4.5" fill={c} /></g>)}</>
const reihe = (n: number, f: (i: number) => [number, number]) => Array.from({ length: n }, (_, i) => f(i))
const befeuerung = (
  <Bild title="Farben der Flugplatzbefeuerung bei Nacht" h={450}>
    <rect width="680" height="450" fill="#0e1730" />
    <Kopf c={P.white}>Nachts am Flugplatz</Kopf>
    <rect x="60" y="100" width="560" height="100" fill="#222b36" /><path d="M110 150 H570" stroke={P.white} strokeWidth="3" strokeDasharray="24 18" opacity="0.5" />
    <Lichter pts={[...reihe(9, i => [90 + i * 46, 92]), ...reihe(9, i => [90 + i * 46, 208])]} c="#ffffff" />
    <Lichter pts={[...reihe(3, i => [504 + i * 46, 92]), ...reihe(3, i => [504 + i * 46, 208])]} c="#ffd22e" />
    <Lichter pts={reihe(5, i => [60, 110 + i * 20])} c="#3fdc6a" /><Lichter pts={reihe(5, i => [620, 110 + i * 20])} c="#ff4a3a" />
    <Label x={60} y={74} b c="#7ff0a0">Schwelle grün</Label><Label x={620} y={74} a="end" b c="#ff8a7a">Ende rot</Label><Label x={340} y={52} a="middle" s={15} b c={P.white}>Rand weiß, am Ende gelb (Instrumentenpiste)</Label>
    <rect x="200" y="206" width="70" height="190" fill="#222b36" opacity="0.8" /><Lichter pts={[...reihe(7, i => [194, 236 + i * 24]), ...reihe(7, i => [276, 236 + i * 24])]} c="#4a8cff" /><Lichter pts={reihe(7, i => [235, 236 + i * 24])} c="#3fdc6a" />
    <Label x={296} y={300} b c="#9cc0ff">Rollwegrand: blau</Label><Label x={296} y={332} b c="#7ff0a0">Rollwegmitte: grün</Label>
    <Leiste y={404} h={46}>Landerichtung im Bild: von links</Leiste>
  </Bild>
)

const papi = (
  <Bild title="PAPI-Anzeige: zu hoch, richtig, zu tief" h={440}>
    <Kopf>PAPI: Was zeigen die Lichter?</Kopf>
    {([[4, 'deutlich zu hoch'], [3, 'etwas zu hoch'], [2, 'richtig'], [1, 'etwas zu tief'], [0, 'deutlich zu tief']] as const).map(([w, t], i) => { const y = 50 + i * 66; return (
      <g key={t}><rect x="16" y={y} width="648" height="58" rx="8" fill={w === 2 ? '#b9cf9a' : P.white} stroke={K} strokeWidth="1.2" /><rect x="36" y={y + 9} width="250" height="40" rx="20" fill="#141b22" />
        {[0, 1, 2, 3].map(k => <circle key={k} cx={68 + k * 62} cy={y + 29} r="13" fill={k < w ? '#ffffff' : '#ff4a3a'} />)}
        <Label x={320} y={y + 36} b s={19}>{t}</Label><Label x={640} y={y + 36} a="end">{`${w} weiß · ${4 - w} rot`}</Label></g>) })}
    <Leiste y={390} h={50}>Mehr weiß: zu hoch · mehr rot: zu tief</Leiste>
  </Bild>
)

const helipad = (
  <Bild title="Markierungen von Hubschrauberlandeplätzen" h={430}>
    <rect width="680" height="376" fill="#7f9a66" />{[[40, 340], [70, 352], [620, 60], [646, 82], [330, 345]].map(([x, y]) => <Baum key={x} x={x} y={y} />)}
    <circle cx="180" cy="190" r="140" fill="#5c6b78" /><circle cx="180" cy="190" r="118" fill="none" stroke={P.white} strokeWidth="6" />
    <path d="M140 126 H164 V178 H196 V126 H220 V254 H196 V202 H164 V254 H140 Z" fill={P.white} />
    <Pfeil from={[180, 366]} to={[180, 340]} c={P.white} w={5} />
    <rect x="380" y="70" width="240" height="240" fill="#5c6b78" /><path d="M462 92 H538 V152 H598 V228 H538 V288 H462 V228 H402 V152 H462 Z" fill={P.white} />
    <path d="M472 162 H486 V182 H514 V162 H528 V218 H514 V198 H486 V218 H472 Z" fill={P.red} />
    <Label x={180} y={36} a="middle" b c={P.white}>Heliport: weißes H</Label><Label x={500} y={50} a="middle" b c={P.white}>Krankenhaus</Label>
    <Leiste y={376} h={54}>Das H zeigt, in welcher Richtung angeflogen wird</Leiste>
  </Bild>
)

const Buch = ({ x, t, u, c, z }: { x: number; t: string; u: string; c: string; z: string[] }) =>
  <g><rect x={x} y="58" width="200" height="270" rx="6" fill={c} /><rect x={x} y="58" width="18" height="270" fill={K} opacity="0.35" /><Label x={x + 110} y={132} a="middle" b s={44} c={P.white}>{t}</Label><Label x={x + 110} y={162} a="middle" c={P.white}>{u}</Label><rect x={x + 32} y="188" width="154" height="112" fill={P.white} /><Zeilen x={x + 109} y={214} t={z} a="middle" d={24} /></g>
const aip = (
  <Bild title="Die drei Teile der AIP: GEN, ENR und AD" h={430}>
    <Kopf>AIP: drei Teile</Kopf>
    <Buch x={24} t="GEN" u="general" c={P.blue} z={['Behörden', 'Einheiten', 'Dienste', 'Gebühren']} /><Buch x={240} t="ENR" u="en route" c={P.moss} z={['Luftraum', 'Flugregeln', 'Strecken', 'Funkhilfen']} /><Buch x={456} t="AD" u="aerodromes" c={P.red} z={['Flugplätze', 'Heliports', 'Anflugkarten', 'Platzdaten']} />
    <Label x={340} y={356} a="middle" b>AIRAC: Stichtage alle 28 Tage</Label>
    <Leiste y={376} h={54}>Versand mind. 42 Tage, Ankunft mind. 28 Tage vorher</Leiste>
  </Bild>
)

const notam = (
  <Bild title="NOTAM für kurze und AIP Supplement für längere Änderungen" h={440}>
    <Kopf>Wie lange gilt die Änderung?</Kopf>
    <Linie d="M40 90 H640" w={4} /><path d="M400 70 V110" stroke={P.redDark} strokeWidth="4" /><Label x={400} y={62} a="middle" b>3 Monate</Label><Label x={40} y={128}>kurz</Label><Label x={640} y={128} a="end">lang</Label>
    <Feld x={16} y={146} w={318} h={224} c={P.ochre} /><Label x={36} y={182} b s={24} c={P.ochre}>NOTAM</Label><Zeilen x={36} y={216} t={['vorübergehend und kurz', 'oder kurzfristig wichtig', 'wird rasch verteilt', 'z. B. Piste gesperrt']} d={32} s={15} />
    <Feld x={346} y={146} w={318} h={224} c={P.blue} /><Label x={366} y={182} b s={24} c={P.blue}>AIP Supplement</Label><Zeilen x={366} y={216} t={['vorübergehend ab', 'drei Monaten', 'oder viel Text und', 'Grafiken']} d={32} s={15} />
    <Leiste y={390} h={50}>Vor jedem Flug beides prüfen</Leiste>
  </Bild>
)

const sarphasen = (
  <Bild title="Die drei Notphasen INCERFA, ALERFA und DETRESFA" h={460}>
    <Kopf>Alarmdienst: drei Stufen</Kopf>
    {([['INCERFA', 'Ungewissheit', ['30 min keine', 'erwartete Meldung', 'oder 30 min nach', 'ETA nicht da'], 130, P.ochre], ['ALERFA', 'Bereitschaft', ['Nachfragen erfolglos', 'oder 5 min nach', 'erwarteter Landung', 'nicht gelandet'], 180, '#d9652a'], ['DETRESFA', 'Not', ['Gefahr wahrscheinlich,', 'Kraftstoff zu knapp,', 'Notlandung', 'wahrscheinlich'], 230, P.red]] as const).map(([k, t, z, h, c], i) => { const x = 16 + i * 220; return (
      <g key={k}><rect x={x} y={286 - h} width="208" height={h} rx="6" fill={c} /><Label x={x + 104} y={286 - h + 36} a="middle" b s={22} c={P.white}>{k}</Label><Label x={x + 104} y={286 - h + 60} a="middle" c={P.white}>{t}</Label><Feld x={x} y={294} w={208} h={102} c={c} /><Zeilen x={x + 18} y={318} t={[...z]} d={21} /></g>) })}
    <Leiste y={406} h={54}>Merke: unsicher · besorgt · in Not</Leiste>
  </Bild>
)

const unglueck = (
  <Bild title="Ein Hubschrauber hält eine Unfallstelle in Sicht und meldet" h={440}>
    <rect width="680" height="386" fill="#cfe3e6" /><path d="M0 386 V280 C140 250 260 300 400 276 S600 280 680 262 V386 Z" fill="#8fab94" />{[60, 90, 540, 590].map(x => <Baum key={x} x={x} y={330} s={1.3} />)}
    <g transform="translate(390 322) rotate(14)"><HeliSeite x={0} y={0} s={0.42} /></g><Mensch x={470} y={350} /><path d="M360 300 q-16 -24 2 -44 t-4 -44" stroke="#5c6b78" strokeWidth="9" fill="none" strokeLinecap="round" opacity="0.6" />
    <HeliSeite x={200} y={90} s={0.55} /><ellipse cx="380" cy="300" rx="130" ry="50" fill="none" stroke={P.red} strokeWidth="3" strokeDasharray="10 7" /><Pfeil from={[240, 130]} to={[330, 254]} c={K} w={3} />
    <Feld x={440} y={24} w={224} h={190} c={P.red} /><Label x={458} y={52} b>Melden:</Label><Zeilen x={458} y={80} t={['Position', 'Uhrzeit (UTC)', 'Art und Zustand', 'Personen', 'Wetter', 'Zugang am Boden']} d={24} />
    <Leiste y={386} h={54}>In Sicht behalten, bis du weg musst oder entlassen wirst</Leiste>
  </Bild>
)

const bodencode = (
  <Bild title="Boden-Luft-Zeichen V, X, N, Y und Pfeil" h={440}>
    <Kopf>Zeichen für Überlebende (mind. 2,5 m)</Kopf>
    {([['M-32 -40 L0 40 L32 -40', 'Brauche Hilfe'], ['M-32 -40 L32 40 M32 -40 L-32 40', 'Arzt nötig'], ['M-30 40 V-40 L30 40 V-40', 'Nein'], ['M-32 -40 L0 0 L32 -40 M0 0 V40', 'Ja'], ['M0 40 V-38 M-26 -12 L0 -40 L26 -12', 'diese Richtung']] as const).map(([d, t], i) => { const x = 16 + i * 131; return (
      <g key={t}><rect x={x} y="50" width="124" height="150" rx="8" fill="#6d8a55" /><path d={d} transform={`translate(${x + 62} 125)`} fill="none" stroke={P.white} strokeWidth="13" strokeLinejoin="round" /><Label x={x + 62} y={226} a="middle" b s={14}>{t}</Label></g>) })}
    <Feld x={16} y={248} w={318} h={122} c={P.ochre} /><Label x={36} y={278} b>Verstanden bei Tag</Label><Label x={36} y={300}>mit den Flügeln wackeln</Label><g transform="translate(180 340) rotate(14)"><path d="M-70 0 H70" stroke={K} strokeWidth="6" /><circle r="13" fill={P.red} /><path d="M0 -13 V-30" stroke={K} strokeWidth="4" /></g>
    <rect x="346" y="248" width="318" height="122" rx="8" fill="#27466f" /><Zeilen x={366} y={278} t={['Verstanden bei Nacht', 'Landescheinwerfer', 'zweimal ein und aus']} c={P.white} b s={15} d={24} />{[584, 634].map(x => <circle key={x} cx={x} cy="340" r="16" fill="#ffe9a8" />)}
    <Leiste y={390} h={50}>Kein Zeichen zurück heißt: nicht verstanden</Leiste>
  </Bild>
)

const unfallbegriffe = (
  <Bild title="Störung, schwere Störung und Unfall" h={440}>
    <Kopf>Wie schwer war das Ereignis?</Kopf>
    {([['Störung', 'incident', ['Sicherheit', 'beeinträchtigt'], P.ochre], ['Schwere Störung', 'serious incident', ['Unfall war sehr', 'wahrscheinlich'], '#d9652a'], ['Unfall', 'accident', ['schwer oder tödlich', 'verletzt, großer', 'Schaden, vermisst'], P.red]] as const).map(([t, u, z, c], i) => { const x = 16 + i * 220; return (
      <g key={t}><rect x={x} y="50" width="208" height="236" rx="10" fill={c} /><Label x={x + 104} y={84} a="middle" b s={19} c={P.white}>{t}</Label><Label x={x + 104} y={106} a="middle" s={14} c={P.white}>{u}</Label><Zeilen x={x + 104} y={214} t={[...z]} a="middle" c={P.white} b s={15} d={22} />
        <HeliSeite x={x + 114 - (i === 2 ? 4 : 0)} y={150} s={0.3} />{i === 1 && <path d={`M${x + 30} 122 L${x + 58} 144`} stroke={K} strokeWidth="6" />}{i === 2 && <path d={`M${x + 50} 122 l14 26 l-18 -2 l12 24`} stroke="#ffe9a8" strokeWidth="4" fill="none" />}</g>) })}
    <Feld x={16} y={302} w={648} h={68} c={K} /><Zeilen x={38} y={330} t={['Tödlich: Tod innerhalb von 30 Tagen.', 'Schwer: z. B. über 48 h im Spital oder ein Knochenbruch.']} d={24} />
    <Leiste y={390} h={50}>Zeitraum: vom Einsteigen bis alle ausgestiegen sind</Leiste>
  </Bild>
)

const untersuchung = (
  <Bild title="Meldefristen und Ziel der Sicherheitsuntersuchung" h={440}>
    <Kopf>Melden, untersuchen, lernen</Kopf>
    {([['Unfall, schwere Störung', 'sofort', P.red], ['meldepflichtiges Ereignis', '72 h', P.ochre]] as const).map(([t, z, c], i) => { const x = 16 + i * 330; return <g key={t}><rect x={x} y="50" width="318" height="118" rx="10" fill={c} /><Label x={x + 159} y={112} a="middle" b s={46} c={P.white}>{z}</Label><Label x={x + 159} y={148} a="middle" b c={P.white}>{t}</Label></g> })}
    {(['Meldung', 'Untersuchung', 'Empfehlung', 'weniger Unfälle'] as const).map((t, i) => <g key={t}><rect x={16 + i * 168} y="204" width="144" height="62" rx="31" fill={P.white} stroke={K} strokeWidth="2.5" /><Label x={88 + i * 168} y={240} a="middle" b s={15}>{t}</Label>{i < 3 && <Pfeil from={[162 + i * 168, 235]} to={[182 + i * 168, 235]} w={3} />}</g>)}
    <Feld x={16} y={292} w={648} h={76} c={P.moss} /><Zeilen x={38} y={322} t={['Keine Zuweisung von Schuld oder Haftung.', 'Just Culture: ehrliche Meldungen sind geschützt, Vorsatz nicht.']} d={26} b />
    <Leiste y={390} h={50}>Ziel: den nächsten Unfall verhindern</Leiste>
  </Bild>
)

export const rechtBilder2: Record<string, ReactNode> = { atsdienste, luftraumaufbau, freigabe, position, uebergang, altablauf, pisten, befeuerung, papi, helipad, aip, notam, sarphasen, unglueck, bodencode, unfallbegriffe, untersuchung }
