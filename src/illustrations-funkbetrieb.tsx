// Grafiken zur Ergänzung Funknavigation (062) und Betriebsverfahren (070).
import type { ReactNode } from 'react'
import { Bild, HeliSeite, Label, Leiste, P, Pfeil, polar, Tafel } from './illustrations-basis'

const K = P.ink, W = P.white, D = '#24384c', G = '#b9c2c9', SEE = '#9fc3d6'
const welle = (x: number, y: number, n: number, l: number, a: number) => `M${x} ${y}` + Array.from({ length: n }, () => ` q${l / 4} ${-a} ${l / 2} 0 t${l / 2} 0`).join('')
const Box = ({ x, y, w, h = 46, t, c = W }: { x: number; y: number; w: number; h?: number; t: string; c?: string }) => <g><rect x={x} y={y} width={w} height={h} rx="8" fill={c} stroke={K} strokeWidth="2.5" /><Label x={x + w / 2} y={y + h / 2 + 5} a="middle" b s={13}>{t}</Label></g>
const Sat = ({ x, y }: { x: number; y: number }) => <g transform={`translate(${x} ${y})`}><rect x="-10" y="-9" width="20" height="18" fill={G} stroke={K} strokeWidth="2" /><path d="M-40 -6 h26 v12 h-26z M14 -6 h26 v12 h-26z" fill={P.blue} stroke={K} strokeWidth="1.5" /></g>
const Karte = ({ x, y, w, h, t, z, c = W }: { x: number; y: number; w: number; h: number; t: string; z: string[]; c?: string }) => <g><rect x={x} y={y} width={w} height={h} rx="10" fill={c} stroke={K} strokeWidth="2" /><Label x={x + w / 2} y={y + 24} a="middle" b s={15}>{t}</Label>{z.map((t, i) => <Label key={t} x={x + w / 2} y={y + 46 + i * 18} a="middle" s={13}>{t}</Label>)}</g>

const grund = (
  <Bild title="Welle: Frequenz, Wellenlänge, Amplitude und Modulationsarten">
    <path d="M30 90 H650" stroke={K} strokeWidth="1.5" /><path d={welle(30, 90, 4, 150, 90)} fill="none" stroke={P.blue} strokeWidth="4" />
    <path d="M67 24 H217" stroke={P.red} strokeWidth="3" /><Label x={142} y={18} a="middle" b c={P.red}>Wellenlänge λ</Label><path d="M517 90 V46" stroke={P.moss} strokeWidth="4" /><Label x={526} y={68} b c={P.moss} s={13}>Amplitude</Label>
    <path d={welle(30, 190, 12, 26, 22)} fill="none" stroke={P.ochre} strokeWidth="3" /><path d={welle(360, 190, 4, 44, 40) + Array.from({ length: 8 }, () => ' q3 -20 7 0 t7 0').join('')} fill="none" stroke={P.ochre} strokeWidth="3" /><Label x={186} y={236} a="middle" b s={14}>unmoduliert (Träger)</Label><Label x={500} y={236} a="middle" b s={14}>FM: Frequenz ändert sich</Label>
    <Tafel x={20} y={256} w={320} h={66} c={P.red} t="λ = c / f" u="c ≈ 300 000 km/s" /><Tafel x={350} y={256} w={310} h={66} c={P.blue} t="VHF-Sprechfunk: AM" u="VOR/DME/ILS ebenfalls im VHF/UHF" />
    <Label x={340} y={352} a="middle" b>120 MHz entspricht λ = 2,5 m</Label>
  </Bild>
)

const antenne = (
  <Bild title="Antennen: Dipol, Lambda-Viertel und Abstrahlung">
    <path d="M110 40 V130 M110 150 V240" stroke={K} strokeWidth="8" /><path d="M110 130 H60 M110 150 H60" stroke={K} strokeWidth="3" /><Label x={110} y={268} a="middle" b>Dipol λ/2</Label>
    <rect x="230" y="210" width="160" height="14" fill={G} stroke={K} strokeWidth="2" /><path d="M310 210 V110" stroke={K} strokeWidth="8" /><Label x={310} y={268} a="middle" b>Stab λ/4</Label><Label x={310} y={94} a="middle" s={13}>Rumpf als Gegengewicht</Label>
    <g transform="translate(540 150)"><ellipse cx="-58" rx="56" ry="40" fill="#dceaf0" stroke={P.blue} strokeWidth="3" /><ellipse cx="58" rx="56" ry="40" fill="#dceaf0" stroke={P.blue} strokeWidth="3" /><path d="M0 -60 V60" stroke={K} strokeWidth="7" /></g><Label x={540} y={268} a="middle" b>Abstrahlung quer zum Stab</Label><Label x={540} y={78} a="middle" s={13}>in Achsrichtung Null</Label>
    <Tafel x={20} y={292} w={320} h={66} c={P.moss} t="Gleiche Polarisation" u="Sender und Empfänger ausrichten" /><Tafel x={350} y={292} w={310} h={66} c={P.ochre} t="Länge zur Frequenz" u="hohe Frequenz, kurze Antenne" />
  </Bild>
)

const ausbreitung = (
  <Bild title="Bodenwelle, Raumwelle und direkte Welle">
    <path d="M0 290 Q340 190 680 290 V380 H0Z" fill="#cdbf8f" stroke={K} strokeWidth="2" /><path d="M0 70 Q340 -10 680 70" fill="none" stroke={P.blue} strokeWidth="18" opacity=".35" /><Label x={340} y={20} a="middle" b c={P.blue}>Ionosphäre</Label>
    <rect x="96" y="222" width="8" height="44" fill={K} /><path d="M100 224 Q340 168 580 224" fill="none" stroke={P.ochre} strokeWidth="4" /><path d="M100 224 L340 34 L580 224" fill="none" stroke={P.red} strokeWidth="4" strokeDasharray="10 6" /><path d="M100 224 L330 130" stroke={P.moss} strokeWidth="4" /><g transform="translate(352 124)"><HeliSeite x={0} y={0} s={0.35} /></g>
    <Label x={430} y={190} b s={14} c="#8a5a00">Bodenwelle (LF/MF)</Label><Label x={430} y={90} b s={14} c={P.red}>Raumwelle</Label><Label x={176} y={150} b s={14} c={P.moss}>direkt (VHF+)</Label>
    <Tafel x={20} y={300} w={320} h={66} c={P.moss} t="VHF-Reichweite (NM)" u="≈ 1,23 × (√h₁ + √h₂), h in ft" /><Tafel x={350} y={300} w={310} h={66} c={P.red} t="Nachts" u="Raumwelle stört NDB" />
  </Bild>
)

const ndb = (
  <Bild title="NDB und ADF mit relativer Peilung">
    <circle cx="200" cy="200" r="150" fill="#f1ead9" stroke={K} strokeWidth="3" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${polar(200, 200, 150, i * 30)} L${polar(200, 200, 138, i * 30)}`} stroke={K} strokeWidth="3" />)}
    <ellipse cx="200" cy="200" rx="16" ry="38" fill={P.red} /><path d={`M200 200 L${polar(200, 200, 130, 60)}`} stroke={P.blue} strokeWidth="7" /><path d={`M200 200 L${polar(200, 200, 80, 0)}`} stroke={K} strokeDasharray="7 5" strokeWidth="3" /><path d={`M${polar(200, 200, 60, 0)} A60 60 0 0 1 ${polar(200, 200, 60, 60)}`} fill="none" stroke={P.ochre} strokeWidth="5" />
    <Label x={200} y={40} a="middle" b>Bug</Label><Label x={240} y={140} b c="#8a5a00">RB 060°</Label><Label x={290} y={112} b c={P.blue}>zum NDB</Label>
    <Tafel x={390} y={40} w={276} h={70} c={P.blue} t="QDM = MH + RB" u="bei über 360° minus 360°" /><Tafel x={390} y={124} w={276} h={70} c={P.ochre} t="NDB: LF/MF" u="190 bis 1750 kHz" /><Tafel x={390} y={208} w={276} h={70} c={P.red} t="Fehler" u="Nacht, Küste, Gebirge, Gewitter" /><Tafel x={390} y={292} w={276} h={70} c={P.moss} t="Kein Ausfallzeichen" u="Kennung mithören" />
  </Bild>
)

const vordme = (
  <Bild title="VOR-Radiale und DME-Schrägentfernung">
    <circle cx="160" cy="170" r="120" fill="none" stroke={K} strokeWidth="2" strokeDasharray="5 5" />{[0, 90, 180, 270].map((a, i) => <g key={a}><path d={`M160 170 L${polar(160, 170, 120, a)}`} stroke={P.blue} strokeWidth="4" /><Label x={[160, 304, 160, 17][i]} y={[42, 175, 312, 175][i]} a="middle" b s={13}>{['R-360', 'R-090', 'R-180', 'R-270'][i]}</Label></g>)}<circle cx="160" cy="170" r="14" fill={W} stroke={K} strokeWidth="4" />
    <path d="M370 270 H660" stroke={K} strokeWidth="4" /><rect x="380" y="250" width="30" height="20" fill={D} /><path d="M395 250 L610 90" stroke={P.red} strokeWidth="5" /><path d="M610 90 V270" stroke={P.ochre} strokeDasharray="8 6" strokeWidth="4" /><g transform="translate(614 80)"><HeliSeite x={0} y={0} s={0.35} /></g>
    <Label x={440} y={160} b c={P.red}>Schräge</Label><Label x={600} y={190} a="end" b s={13} c="#8a5a00">Höhe</Label><Label x={502} y={294} a="middle" b s={14}>Grundentfernung</Label>
    <Tafel x={20} y={320} w={320} h={52} c={P.blue} t="VOR: 108 bis 117,95 MHz" u="" /><Tafel x={350} y={320} w={310} h={52} c={P.red} t="DME: 960 bis 1215 MHz" u="" />
  </Bild>
)

const gnss = (
  <Bild title="Satellitennavigation: vier Satelliten, Fehlerquellen und Ergänzungssysteme">
    <rect width="680" height="270" fill={D} />{([[90, 50], [250, 30], [430, 36], [590, 60]] as const).map(([x, y]) => <g key={x}><Sat x={x} y={y} /><path d={`M${x} ${y + 12} L340 216`} stroke="#7dffa0" strokeDasharray="6 6" strokeWidth="2" /></g>)}<path d="M0 130 Q340 90 680 130" fill="none" stroke="#e070ff" strokeWidth="10" opacity=".5" /><Label x={20} y={118} c="#e070ff" b s={13}>Ionosphäre verzögert</Label>
    <path d="M0 250 Q340 210 680 250 V270 H0Z" fill={P.moss} /><g transform="translate(340 222)"><HeliSeite x={0} y={0} s={0.3} /></g>
    <Tafel x={20} y={282} w={212} h={70} c={P.blue} t="4 Satelliten" u="3D-Position + Zeit" /><Tafel x={236} y={282} w={208} h={70} c={P.moss} t="SBAS (EGNOS)" u="Korrektur, Integrität" /><Tafel x={452} y={282} w={212} h={70} c={P.red} t="RAIM" u="ab 5 Satelliten" />
  </Bild>
)

const gbas = (
  <Bild title="Ergänzungssysteme: am Boden, im Satelliten und an Bord">
    {([['ABAS', ['an Bord:', 'RAIM, AAIM']], ['SBAS', ['über Satellit:', 'EGNOS, WAAS']], ['GBAS', ['am Flughafen:', 'VHF-Korrektur']]] as const).map(([t, z], i) => <g key={t}><rect x={16 + i * 220} y="30" width="208" height="160" rx="10" fill="#e7efe9" stroke={K} strokeWidth="2" /><Karte x={32 + i * 220} y={200} w={176} h={90} t={t} z={[...z]} /></g>)}
    <g transform="translate(120 120)"><HeliSeite x={0} y={0} s={0.45} /></g><Sat x={340} y={70} /><Pfeil from={[340, 90]} to={[340, 160]} c={P.moss} w={4} /><path d="M560 170 V90 M530 170 H590" stroke={K} strokeWidth="7" />{[22, 38].map(r => <path key={r} d={`M${560 - r} ${90 - r / 2} q${r} ${-r} ${2 * r} 0`} fill="none" stroke={P.red} strokeWidth="3" />)}
    <Tafel x={20} y={300} w={640} h={60} c={P.ochre} t="Ziel: Genauigkeit, Integrität, Verfügbarkeit, Kontinuität" u="" />
  </Bild>
)

const ssr = (
  <Bild title="Primärradar, Sekundärradar und Transpondercodes">
    <path d="M70 250 V150" stroke={K} strokeWidth="8" /><path d="M30 130 Q70 100 110 130Z" fill={G} stroke={K} strokeWidth="3" /><g transform="translate(360 60)"><HeliSeite x={0} y={0} s={0.45} /></g>
    <Pfeil from={[110, 110]} to={[270, 66]} c={P.blue} w={4} /><Pfeil from={[276, 96]} to={[120, 140]} c={P.red} w={4} /><Label x={130} y={70} b s={14} c={P.blue}>1030 MHz Abfrage</Label><Label x={170} y={156} b s={14} c={P.red}>1090 MHz Antwort</Label>
    {([['7700', 'Notlage'], ['7600', 'Funkausfall'], ['7500', 'Entführung'], ['7000', 'VFR Europa']] as const).map(([a, b], i) => <g key={a}><rect x="440" y={30 + i * 56} width="220" height="46" rx="8" fill={i < 3 ? '#f6cabf' : '#d9e4c8'} stroke={K} strokeWidth="2" /><Label x={456} y={60 + i * 56} b s={19}>{a}</Label><Label x={530} y={59 + i * 56} s={14}>{b}</Label></g>)}
    <Tafel x={20} y={272} w={320} h={70} c={P.blue} t="Mode A: Code, Mode C: Druckhöhe" u="Mode S: Adresse, Datenübertragung" /><Tafel x={350} y={272} w={310} h={70} c={P.ochre} t="Primärradar" u="Echo, ohne Gerät an Bord" />
  </Bild>
)

const puls = (
  <Bild title="Impulstechnik: Laufzeit ergibt Entfernung">
    <path d="M30 150 H650" stroke={K} strokeWidth="3" />{[60, 400].map(x => <path key={x} d={`M${x} 150 V70 h34 V150`} fill="#dceaf0" stroke={P.blue} strokeWidth="4" />)}<path d="M220 150 V112 h34 V150" fill="#f6cabf" stroke={P.red} strokeWidth="4" />
    <Label x={77} y={56} a="middle" b>Sendeimpuls</Label><Label x={237} y={98} a="middle" b c={P.red}>Echo</Label><path d="M60 182 H220 M60 170 v24 M220 170 v24" stroke={P.ochre} strokeWidth="4" /><Label x={140} y={214} a="middle" b>Laufzeit t</Label><path d="M60 236 H400 M400 224 v24" stroke={P.moss} strokeWidth="4" /><Label x={230} y={266} a="middle" b>Impulsabstand (PRF)</Label>
    <Tafel x={20} y={290} w={320} h={68} c={P.blue} t="Entfernung = c · t / 2" u="Hin und zurück" /><Tafel x={350} y={290} w={310} h={68} c={P.moss} t="12,36 µs je NM" u="Radarmeile" />
  </Bild>
)

const zulassung = (
  <Bild title="Flugbetrieb nach EU: AOC, Handbuch, Flugzeit und Masse">
    <Box x={240} y={20} w={200} h={50} t="Behörde" c="#f4dfb4" /><Pfeil from={[340, 72]} to={[340, 100]} c={K} w={4} /><Box x={200} y={104} w={280} h={50} t="Betreiber mit AOC" c="#dceaf0" />
    {['Betriebshandbuch (OM)', 'Besatzung', 'Luftfahrzeuge', 'Safety Management'].map((t, i) => <g key={t}><path d={`M340 156 L${90 + i * 167} 196`} stroke={K} strokeWidth="2.5" /><Box x={14 + i * 167} y={198} w={152} h={56} t={t} /></g>)}
    <Tafel x={20} y={274} w={320} h={70} c={P.blue} t="Regelwerk" u="VO (EU) 965/2012 (Air Ops)" /><Tafel x={350} y={274} w={310} h={70} c={P.ochre} t="Teile" u="ORO, CAT, SPA, NCC, NCO, SPO" />
  </Bild>
)

const om = (
  <Bild title="Aufbau des Betriebshandbuchs in vier Teilen">
    {([['Teil A', 'Allgemeines', ['Organisation, Zeiten,', 'Wetterminima']], ['Teil B', 'Muster', ['Grenzen, Verfahren,', 'Leistung, MEL']], ['Teil C', 'Strecken', ['Gebiete, Plätze,', 'Mindesthöhen']], ['Teil D', 'Schulung', ['Training und', 'Überprüfungen']]] as const).map(([a, b, z], i) => <g key={a}><path d={`M${20 + i * 162} 40 h130 l20 20 v220 h-150z`} fill={['#dceaf0', '#f4dfb4', '#d9e4c8', '#f6cabf'][i]} stroke={K} strokeWidth="3" /><Label x={95 + i * 162} y={90} a="middle" b s={20}>{a}</Label><Label x={95 + i * 162} y={120} a="middle" b>{b}</Label>{z.map((t, j) => <Label key={t} x={95 + i * 162} y={176 + j * 20} a="middle" s={13}>{t}</Label>)}</g>)}
    <Leiste>MEL: was darf defekt sein, unter welchen Bedingungen</Leiste>
  </Bild>
)

const vogel = (
  <Bild title="Vogelschlag und Gefahrengüter">
    <rect width="340" height="270" fill="#dceaf0" /><g transform="translate(110 150)"><HeliSeite x={0} y={0} s={0.8} /></g>{[[250, 60], [285, 100], [240, 120]].map(([x, y]) => <path key={x} d={`M${x} ${y} q14 -16 28 0 q14 -16 28 0`} fill="none" stroke={K} strokeWidth="4" />)}<Label x={170} y={30} a="middle" b>Vogelschlag</Label><Label x={170} y={250} a="middle" s={14}>steigen, langsamer werden</Label>
    {([['3', '#d93a2b', 'entzündbar'], ['2', '#2f8f4a', 'Gase'], ['8', '#59666f', 'ätzend'], ['9', '#f1ead9', 'verschiedene, Lithium']] as const).map(([n, c, t], i) => <g key={n}><path transform={`translate(${400 + (i % 2) * 160} ${80 + Math.floor(i / 2) * 120})`} d="M0 -46 L46 0 L0 46 L-46 0Z" fill={c} stroke={K} strokeWidth="3" /><Label x={400 + (i % 2) * 160} y={88 + Math.floor(i / 2) * 120} a="middle" b s={22} c={n === '9' ? K : W}>{n}</Label><Label x={400 + (i % 2) * 160} y={144 + Math.floor(i / 2) * 120} a="middle" s={12}>{t}</Label></g>)}
    <Tafel x={20} y={300} w={320} h={66} c={P.moss} t="Vogelzüge meiden" u="NOTAM, Jahreszeit, Höhe" /><Tafel x={350} y={300} w={310} h={66} c={P.red} t="Gefahrgut nur mit Regelung" u="ICAO Technical Instructions" />
  </Bild>
)

const security = (
  <Bild title="Luftsicherheit: Zutritt, Kontrolle, Meldung">
    {([['Vorbeugen', ['Zutritt beschränken,', 'Luftfahrzeug sichern,', 'Vorflugkontrolle']], ['Erkennen', ['fremde Gegenstände,', 'auffällige Personen,', 'Manipulation']], ['Reagieren', ['7500 / Meldung,', 'Behörden,', 'nichts riskieren']]] as const).map(([t, z], i) => <g key={t}><Karte x={16 + i * 220} y={170} w={208} h={120} t={t} z={[...z]} /></g>)}
    <path d="M90 80 v-20 a30 30 0 0 1 60 0 v20" fill="none" stroke={K} strokeWidth="9" /><rect x="76" y="80" width="88" height="66" rx="8" fill={P.ochre} stroke={K} strokeWidth="3" /><circle cx="330" cy="86" r="40" fill="#dceaf0" stroke={K} strokeWidth="7" /><path d="M358 116 L388 148" stroke={K} strokeWidth="11" strokeLinecap="round" /><path d="M560 40 L616 142 H504Z" fill="#d93a2b" stroke={K} strokeWidth="3" /><Label x={560} y={126} a="middle" b c={W} s={28}>!</Label>
    <Leiste>Unrechtmäßige Eingriffe immer melden</Leiste>
  </Bild>
)

const ditching = (
  <Bild title="Notwasserung mit Hubschrauber und Schwimmern">
    <rect width="680" height="180" fill="#dceaf0" /><rect y="180" width="680" height="100" fill={SEE} />{[200, 230, 260].map(y => <path key={y} d={welle(0, y, 9, 76, 12)} fill="none" stroke={P.blue} strokeWidth="2.5" />)}
    <g transform="translate(330 130)"><HeliSeite x={0} y={0} s={1.1} /></g><ellipse cx="330" cy="182" rx="90" ry="17" fill="#f0a81e" stroke={K} strokeWidth="3" /><Pfeil from={[30, 70]} to={[150, 70]} c={P.blue} w={7} /><Label x={30} y={52} b c={P.blue}>Wind</Label>
    <Karte x={16} y={290} w={208} h={84} t="1. Notruf" z={['MAYDAY, 7700,', 'Floats scharf']} /><Karte x={236} y={290} w={208} h={84} t="2. Wassern" z={['gegen Wind, wenig', 'Fahrt, Lage halten']} /><Karte x={456} y={290} w={208} h={84} t="3. Raus" z={['Rotor steht, festhalten', 'am Bezugspunkt']} />
  </Bild>
)

const vereist = (
  <Bild title="Winterbetrieb: Enteisen, Schneewirbel und verschneite Flächen">
    <rect width="680" height="270" fill="#dceaf0" /><rect y="220" width="680" height="50" fill="#f4f8fa" stroke={G} strokeWidth="2" /><g transform="translate(330 150)"><HeliSeite x={0} y={0} s={1.1} /></g>
    {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={130 + (i * 97) % 420} cy={160 + (i * 41) % 66} r={6 + (i % 4) * 3} fill={W} opacity=".85" />)}<Label x={340} y={36} a="middle" b>Whiteout durch Rotorabwind (recirculating snow)</Label>
    <Tafel x={20} y={284} w={212} h={76} c={P.red} t="Clean Aircraft" u="Eis und Schnee weg" /><Tafel x={236} y={284} w={208} h={76} c={P.blue} t="Referenzpunkt" u="nahe, gut sichtbar" /><Tafel x={452} y={284} w={212} h={76} c={P.ochre} t="Kufen" u="nicht festgefroren" />
  </Bild>
)

const annex = (
  <Bild title="ICAO Annex 6 und seine Teile">
    <circle cx="140" cy="150" r="100" fill="#9fc3d6" stroke={K} strokeWidth="3" /><path d="M40 150 H240 M140 50 V250 M70 80 Q140 120 210 80 M70 220 Q140 180 210 220" fill="none" stroke={K} strokeWidth="2" /><ellipse cx="140" cy="150" rx="45" ry="100" fill="none" stroke={K} strokeWidth="2" />
    <Box x={290} y={30} w={370} h={60} t="Part I: gewerblicher Verkehr, Flugzeuge" /><Box x={290} y={110} w={370} h={60} t="Part II: allgemeine Luftfahrt, Flugzeuge" /><Box x={290} y={190} w={370} h={60} t="Part III: Hubschrauber" c="#f4dfb4" />
    <Tafel x={20} y={276} w={320} h={68} c={P.blue} t="ICAO: Standards (SARPs)" u="Staaten setzen sie um" /><Tafel x={350} y={276} w={310} h={68} c={P.moss} t="In der EU" u="Verordnung 965/2012" />
  </Bild>
)

export const funkbetriebBilder: Record<string, ReactNode> = { fb_welle: grund, fb_ant: antenne, fb_ausbr: ausbreitung, fb_ndb: ndb, fb_vor: vordme, fb_gnss: gnss, fb_gbas: gbas, fb_ssr: ssr, fb_puls: puls, fb_aoc: zulassung, fb_om: om, fb_vogel: vogel, fb_sec: security, fb_ditch: ditching, fb_winter: vereist, fb_annex: annex }
