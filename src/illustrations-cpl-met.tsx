// Grafiken Meteorologie (050), Ergänzung CPL(H).
import type { ReactNode } from 'react'
import { Bild, Label, Leiste, Linie, P, Pfeil, Wolke } from './illustrations-basis'
import { Karte, Tabelle } from './illustrations-cpl-basis'

const K = P.ink, W = P.white
const Drei = ({ y, h, a, b, c }: { y: number; h: number; a: [string, string[]]; b: [string, string[]]; c: [string, string[]] }) => <g><Karte x={14} y={y} w={212} h={h} t={a[0]} c={P.blue} z={a[1]} /><Karte x={234} y={y} w={212} h={h} t={b[0]} c={P.ochre} z={b[1]} /><Karte x={454} y={y} w={212} h={h} t={c[0]} c={P.red} z={c[1]} /></g>
const Front = ({ d, warm }: { d: string; warm?: boolean }) => <path d={d} fill="none" stroke={warm ? P.red : P.blue} strokeWidth="5" />

const eis = (
  <Bild title="Eisarten und wo sie entstehen" h={420}>
    {([['Klareis', '#bfe0ee', 'M40 100 C60 40 150 50 170 100 C150 150 60 160 40 100 Z M170 100 q30 -10 40 6'], ['Raueis', W, 'M40 100 C50 70 60 60 74 66 L66 82 L90 60 L96 82 L120 58 L120 100 L120 142 L96 118 L90 140 L66 118 L74 134 C60 140 50 130 40 100 Z'], ['Mischeis', '#dceaf0', 'M40 100 C60 50 120 40 140 62 L150 48 L156 76 L180 70 L160 100 L182 130 L154 124 L148 152 L138 138 C100 160 50 150 40 100 Z']] as const).map(([t, f, d], i) => <g key={t} transform={`translate(${i * 222} 0)`}><path d={d} fill={f} stroke={K} strokeWidth="2.5" /><path d="M60 100 C80 80 130 84 190 100 C130 112 80 118 60 100 Z" fill={P.ochre} stroke={K} /><Label x={115} y={184} a="middle" b>{t}</Label></g>)}
    <Drei y={198} h={178} a={['Clear ice', ['große unterkühlte', 'Tropfen, ≈ 0 bis −10 °C', 'friert langsam:', 'glasig, fest, schwer,', 'Runback über das', 'Profil, gefährlich']]} b={['Rime ice', ['kleine Tropfen,', 'kälter, Schichtwolken', 'friert sofort:', 'weiß, rau, porös,', 'leichter, an der', 'Vorderkante']]} c={['Hoar frost, Mischeis', ['Reif: Sublimation auf', 'kalter Fläche (< 0 °C)', 'vor dem Start weg!', 'Mischeis: beides', 'Schnee: nass haftet', 'sonst wenig Ansatz']]} />
    <Leiste y={390} h={30}>Voraussetzung: sichtbare Feuchte und Zellentemperatur unter 0 °C</Leiste>
  </Bild>
)

const eisgefahr = (
  <Bild title="Vereisung: Intensität, Zonen, Vermeidung" h={420}>
    <Tabelle x={20} y={20} w={640} cols={[14, 626]} sum={false} rows={[['ICAO', 'Einordnung'], ['light (FBL)', 'wenig Gefahr, überwachen'], ['moderate (MOD)', 'Kursänderung oder Enteisung nötig'], ['severe (SEV)', 'Anlage schafft es nicht: sofort raus']]} />
    <Drei y={136} h={130} a={['Zonen', ['Cu, Cb: bis tief', 'negativ, stark', 'Schicht: dünn, breit', 'Warmfront: FZRA']]} b={['Relief', ['Stau hebt Luft:', 'mehr Wasser,', 'stärkeres Eis', 'Berge meiden']]} c={['Folgen', ['Masse, Widerstand,', 'Auftrieb weg,', 'Vibration, Anzeigen,', 'Triebwerk (FOD)']]} />
    <Drei y={276} h={102} a={['Ice crystals', ['nahe Cb, hoch,', 'viele Kristalle (IWC)']]} b={['Gefahr', ['Triebwerk, Sensoren', 'Radar zeigt wenig']]} c={['Vermeiden', ['Briefing, Höhe, Route,', 'umdrehen, absteigen']]} />
    <Leiste y={390} h={30}>Hubschrauber ohne Zulassung: bekannte Vereisung nicht befliegen</Leiste>
  </Bild>
)

const turbulenz = (
  <Bild title="Turbulenz, CAT und Windscherung" h={420}>
    <path d="M20 170 H250 L330 90 L410 170 H660" fill="#cbb58f" stroke={K} strokeWidth="3" /><Linie d="M20 80 C120 80 150 80 220 80 C300 20 360 20 420 80 C470 140 500 60 550 110 C590 150 620 70 660 90" c={P.blue} w={4} /><circle cx="490" cy="138" r="18" fill="none" stroke={P.red} strokeWidth="4" /><Label x={490} y={186} a="middle" b s={13} c={P.red}>Rotor</Label>
    <Drei y={200} h={178} a={['Arten', ['konvektiv (Thermik)', 'mechanisch (Reibung)', 'orografisch (Wellen,', 'Rotor), frontal', 'CAT: ohne Wolken,', 'nahe Jetstream']]} b={['Windshear', ['Änderung von Wind', 'auf kurzer Strecke,', 'vertikal/horizontal', 'low level: unter', '1600 ft', 'Cb, Front, Inversion']]} c={['Vermeiden', ['Briefing, SIGMET,', 'PIREPs (wertvoll)', 'Höhe/Route ändern', 'Fahrt in Turbulenz', 'laut AFM senken', 'nicht unter Cb']]} />
    <Leiste y={390} h={30}>Intensität: light, moderate, severe (extreme) · CAT kaum vorhersagbar</Leiste>
  </Bild>
)

const gewitter = (
  <Bild title="Gewitterstadien, Typen und Downburst" h={420}>
    {[0, 1, 2].map(i => <g key={i} transform={`translate(${i * 222} 0)`}><Wolke x={110} y={i === 2 ? 70 : 84} s={i === 1 ? 1.5 : 1.1} />{i === 0 && <Pfeil from={[110, 160]} to={[110, 90]} c={P.red} w={6} />}{i === 1 && <g><Pfeil from={[80, 160]} to={[80, 70]} c={P.red} w={5} /><Pfeil from={[146, 70]} to={[146, 162]} c={P.blue} w={5} /></g>}{i === 2 && <Pfeil from={[110, 80]} to={[110, 160]} c={P.blue} w={5} />}<Label x={110} y={182} a="middle" b>{['Cumulus', 'Reife', 'Auflösung'][i]}</Label></g>)}
    <Drei y={198} h={178} a={['Typen', ['Luftmasse, Front,', 'Squall line, Multicell,', 'Supercell (Mesozyklon),', 'orografisch', 'Cu con, Cb, ACC als', 'Vorboten']]} b={['Downburst', ['starker Fallwind aus Cb', 'Micro: < 4 km,', '5 bis 15 min', 'Macro: > 4 km', 'Gegen-, dann', 'Rückenwind!']]} c={['Blitz, Feuer', ['Feld in Atmosphäre', 'Blitz: CG, IC, CC', 'St. Elmo: Glimmen', 'Schäden, Blendung,', 'Kompass gestört', 'Abstand: 10 NM+']]} />
    <Leiste y={390} h={30}>Dauer einer Einzelzelle etwa 1 Stunde; Supercells mehrere Stunden</Leiste>
  </Bild>
)

const tornado = (
  <Bild title="Tornado, Staubteufel und Wirbelsturm" h={420}>
    <Wolke x={130} y={60} s={1.4} /><path d="M90 90 H180 C160 130 150 160 140 190 H122 C116 150 100 120 90 90 Z" fill="#8a949c" stroke={K} /><Label x={135} y={214} a="middle" b>Tornado</Label>
    <circle cx="450" cy="110" r="86" fill={W} stroke={K} strokeWidth="3" /><circle cx="450" cy="110" r="18" fill="#dceaf0" stroke={P.red} strokeWidth="4" /><path d="M450 40 C520 50 540 130 480 160 M450 180 C380 170 360 90 420 60" fill="none" stroke={P.blue} strokeWidth="5" /><Label x={450} y={214} a="middle" b>tropischer Wirbelsturm (Auge)</Label>
    <Drei y={228} h={150} a={['Tornado', ['Wirbel an Cb/Supercell', 'Ø oft < 500 m', 'Wind bis > 300 km/h', 'USA viele, Europa', 'auch, meist schwächer']]} b={['Dust devil', ['aus Bodenhitze,', 'ohne Gewitter', 'klein, kurz,', 'schwach', 'am Landeplatz!']]} c={['TRS', ['≥ 26 °C Wasser,', 'Coriolis (> 5°)', 'Hurricane, Typhoon,', 'Cyclone, ≥ 64 kt', 'Ø mehrere 100 km']]} />
    <Leiste y={390} h={30}>Stadien: disturbance, depression, storm, severe storm, cyclone</Leiste>
  </Bild>
)

const jet = (
  <Bild title="Jetstreams und Tropopause" h={420}>
    <path d="M30 210 H660" stroke={K} strokeWidth="3" /><Linie d="M40 60 H220 C260 60 260 100 300 100 H430 C470 100 470 140 500 140 H660" c={P.ochre} w={4} />
    {([['STJ', 240, 82], ['PFJ', 454, 120], ['AJ', 590, 158]] as const).map(([t, x, y]) => <g key={t}><circle cx={x} cy={y} r="20" fill={W} stroke={P.red} strokeWidth="4" /><Label x={x} y={y + 5} a="middle" b s={13}>{t}</Label></g>)}
    <Label x={40} y={48} s={13}>Tropen: Tropopause hoch</Label><Label x={660} y={130} a="end" s={13}>Pol: tief</Label><Label x={40} y={232} b>Äquator</Label><Label x={660} y={232} a="end" b>Pol</Label>
    <Tabelle x={20} y={242} w={640} cols={[14, 340, 460, 626]} sum={false} rows={[['Jet', 'Lage', 'Höhe', ''], ['Subtropen (STJ)', '≈ 25–35°', 'FL 390–450', ''], ['Polarfront (PFJ)', '≈ 40–60°', 'FL 300–390', ''], ['Arktisch (AJ)', '≈ 60–70°', 'FL 200–300', ''], ['Tropisch-östlich', 'Sommer, Asien/Afrika', 'FL 450+', '']]} />
    <Leiste y={390} h={30}>Jet ab 60 kt · im Winter stärker · CAT meist auf der kalten Seite</Leiste>
  </Bild>
)

const druck = (
  <Bild title="Druckgradient, Coriolis und Reibung" h={420}>
    {[40, 90, 140].map((y, i) => <g key={y}><path d={`M20 ${y} H300`} stroke={K} strokeWidth="2.5" /><Label x={306} y={y + 5} s={13}>{[1008, 1012, 1016][i]}</Label></g>)}<Label x={20} y={28} b c={P.red}>T</Label><Label x={20} y={170} b c={P.blue}>H</Label><Pfeil from={[90, 90]} to={[90, 42]} c={P.red} w={5} /><Pfeil from={[90, 90]} to={[90, 138]} c={P.ochre} w={5} /><Pfeil from={[120, 90]} to={[250, 90]} c={P.blue} w={6} /><Label x={180} y={80} a="middle" b s={13}>geostroph.</Label>
    <g transform="translate(430 20)"><path d="M0 70 C50 20 150 20 200 70" fill="none" stroke={K} strokeWidth="2.5" /><Pfeil from={[20, 116]} to={[170, 80]} c={P.blue} w={5} /><Label x={100} y={138} a="middle" b s={13}>am Boden: quer zu</Label><Label x={100} y={156} a="middle" b s={13}>den Isobaren zum Tief</Label></g>
    <Drei y={198} h={178} a={['Kräfte', ['PGF: H → T, senkrecht', 'zu Isobaren', 'Coriolis: NH nach', 'rechts, ∝ Wind, Breite', 'gleiche Isobaren:', 'nahe Äquator stärker']]} b={['Reibungsschicht', ['See: grob 70 %, 10°', 'Land: grob 50 %, 30°', 'Höhe dreht NH nach', 'rechts, mehr Wind', 'Nachts: schwächer,', 'stärker abgelenkt']]} c={['Gradientwind', ['um Tief: < geostroph.', 'um Hoch: > geostroph.', 'Konvergenz unten →', 'Heben, Wolken', 'Divergenz unten →', 'Absinken']]} />
    <Leiste y={390} h={30}>Nordhalbkugel: Tief links, wenn der Wind im Rücken ist (Buys Ballot)</Leiste>
  </Bild>
)

const luftmasse = (
  <Bild title="Luftmassen Europas" h={420}>
    <circle cx="340" cy="112" r="34" fill={P.ochre} stroke={K} /><Label x={340} y={117} a="middle" b>EU</Label>
    {([['cPA', 340, 12, 340, 74], ['mPA', 130, 30, 300, 92], ['cP', 570, 60, 382, 104], ['mP', 110, 120, 302, 114], ['mT', 160, 200, 310, 134], ['cT', 520, 200, 372, 134]] as const).map(([t, x, y, a, b]) => <g key={t}><Pfeil from={[x + (x < 340 ? 26 : x > 340 ? -26 : 0), y]} to={[a, b]} c={/T/.test(t) ? P.red : P.blue} w={4} /><Label x={x} y={y + 5} a="middle" b>{t}</Label></g>)}
    <Tabelle x={20} y={218} w={640} cols={[14, 250, 626]} sum={false} rows={[['Masse', 'Herkunft', 'Wetter im Winter'], ['mP maritim polar', 'Nordatlantik', 'Schauer, gute Sicht'], ['cP kontinental polar', 'Russland', 'sehr kalt, trocken'], ['mT maritim tropisch', 'Azoren', 'mild, Stratus, Nebel'], ['cT kontinental tropisch', 'Nordafrika', 'warm, trocken, dunstig']]} />
    <Leiste y={390} h={30}>Über Wasser: feuchter; Unterseite erwärmt: labil, abgekühlt: stabil</Leiste>
  </Bild>
)

const fronten = (
  <Bild title="Fronten, Okklusion und Wellenzyklone" h={420}>
    <Front d="M30 150 C90 150 130 120 170 80" warm /><Front d="M170 80 C170 130 140 170 90 196" /><Label x={170} y={64} a="middle" b c={P.red}>T</Label><Label x={60} y={136} s={13} c={P.red} b>warm</Label><Label x={80} y={188} s={13} c={P.blue} b>kalt</Label><Label x={170} y={174} s={13} b>Warmsektor</Label>
    <Tabelle x={300} y={16} w={366} cols={[14, 220, 352]} sum={false} rows={[['Element', 'Warmfront', 'Kaltfront'], ['Druck', 'fällt, dann gleich', 'fällt, steigt rasch'], ['Wind (NH)', 'dreht rechts', 'dreht rechts'], ['Temperatur', 'steigt', 'fällt'], ['Wolken', 'Ci → Ns', 'Cu, Cb'], ['Neigung', '≈ 1:150', '≈ 1:50']]} />
    <Drei y={208} h={170} a={['Warmsektor', ['Sommer: oft heiter,', 'dunstig; Winter:', 'St, Niesel, Nebel', 'dahinter: Schauer,', 'gute Sicht, böig']]} b={['Okklusion', ['Kaltfront holt', 'Warmfront ein', 'cold: Rückseite kälter', 'warm: Rückseite', 'milder; Mischwetter']]} c={['Zugregeln', ['Tief folgt dem', 'Warmsektor-Wind', 'Kaltfront schneller', 'als Warmfront', 'stationär: wenig', 'Bewegung, Dauerwetter']]} />
    <Leiste y={390} h={30}>Polarfront etwa 40–60°, Arktikfront weiter polwärts, jahreszeitlich versetzt</Leiste>
  </Bild>
)

const hochtief = (
  <Bild title="Antizyklonen, Westwindlage, Kaltlufttropfen" h={420}>
    {[70, 48, 26].map(r => <circle key={r} cx="120" cy="100" r={r} fill="none" stroke={P.blue} strokeWidth="2.5" />)}<Label x={120} y={106} a="middle" b c={P.blue}>H</Label>{[60, 40, 20].map(r => <circle key={r} cx="340" cy="100" r={r} fill="none" stroke="#5c6b78" strokeWidth="2.5" strokeDasharray="6 4" />)}<Label x={340} y={106} a="middle" b>K</Label><Linie d="M440 60 q40 -40 80 0 t80 0 t60 0" c={P.ochre} w={4} /><Label x={560} y={130} a="middle" b s={13}>Westwind, Wellen</Label>
    <Drei y={200} h={178} a={['Antizyklone', ['warm: dynamisch,', 'hoch reichend', 'kalt: flach, Winter', 'Absinken → Inversion,', 'Dunst, Hochnebel', 'Keil (ridge), blocking']]} b={['Westlage', ['Tiefs ziehen mit', 'der Höhenströmung', 'nach Osten', 'rascher Wechsel', 'Fronten nacheinander']]} c={['Cold air drop', ['abgeschnürte Kaltluft', 'in der Höhe, am', 'Boden kaum sichtbar', 'labil: Schauer, Cb', 'Zugbahn schwer', 'vorherzusagen']]} />
    <Leiste y={390} h={30}>Kaltlufttropfen erkennt man auf Höhenkarten (500 hPa)</Leiste>
  </Bild>
)

const klimazonen = (
  <Bild title="Klimazonen, ITCZ, Monsun" h={420}>
    {([['Polar', W], ['Subarktisch', '#dceaf0'], ['Gemäßigt', '#cfe0c0'], ['Trocken (Subtropen)', '#e8cf9a'], ['Tropisch', '#a9c98a']] as const).map(([t, f], i) => <g key={t}><rect x="20" y={20 + i * 34} width="280" height="34" fill={f} stroke={K} /><Label x={160} y={42 + i * 34} a="middle" b s={13}>{t}</Label></g>)}
    <Karte x={320} y={20} w={346} h={170} t="Tropen" c={P.ochre} z={['ITCZ: NE- und SE-Passat treffen sich', 'Januar südlicher, Juli nördlicher', 'Doldrums: schwacher Wind, Cb', 'Roßbreiten: Hoch, trocken', 'Squall lines, MCC, Easterly waves', 'Nullgradgrenze ≈ 16 000 ft']} />
    <Drei y={204} h={174} a={['Monsun', ['jahreszeitlicher', 'Windwechsel', 'Indien: SW Sommer', '(Regen), NE Winter', 'Westafrika, Nord-', 'australien']]} b={['Sand, Harmattan', ['trockener NE aus', 'Sahara (Winter):', 'Staub, schlechte Sicht', 'Sandsturm: Sicht', 'sehr gering']]} c={['Kaltausbrüche', ['Polarluft weit nach', 'Süden: Blizzard', '(Nordamerika),', 'Pampero (Südamerika)', 'Fronten, Gewitter']]} />
    <Leiste y={390} h={30}>Sonnenstand verschiebt die Zonen im Jahreslauf</Leiste>
  </Bild>
)

const beobachten = (
  <Bild title="Beobachtung: Boden, Sonde, Satellit, Radar" h={420}>
    <g transform="translate(20 20)"><circle cx="60" cy="40" r="28" fill={W} stroke={K} strokeWidth="2.5" /><path d="M60 68 L48 100 H72 Z" fill={P.red} /><rect x="52" y="108" width="16" height="12" fill={K} /><Label x={60} y={144} a="middle" b s={13}>Radiosonde</Label></g>
    <g transform="translate(190 20)"><rect x="30" y="30" width="40" height="30" fill={P.blue} stroke={K} /><rect x="-10" y="36" width="36" height="16" fill={P.ochre} stroke={K} /><rect x="74" y="36" width="36" height="16" fill={P.ochre} stroke={K} /><Label x={50} y={144} a="middle" b s={13}>Satellit</Label></g>
    <g transform="translate(360 20)"><path d="M40 100 L60 40 L80 100 Z" fill="#b9c2c9" stroke={K} /><path d="M40 20 q20 30 40 0" fill="none" stroke={K} strokeWidth="4" /><Label x={60} y={144} a="middle" b s={13}>Wetterradar</Label></g>
    <g transform="translate(520 20)"><path d="M20 100 V40 M100 100 V40" stroke={K} strokeWidth="6" /><path d="M28 50 H92" stroke={P.red} strokeWidth="3" strokeDasharray="6 4" /><Label x={60} y={144} a="middle" b s={13}>RVR-Sensor</Label></g>
    <Drei y={180} h={198} a={['Boden (METAR)', ['Wind: 10 min, Böe', 'vis, prevailing vis', 'RVR: Transmissometer,', 'Vorwärtsstreuung', 'Ceilometer: Basis', 'vertical visibility', 'Taupunkt, Feuchte']]} b={['Satellit, Sonde', ['VIS, IR, WV Bilder', 'Cu/St, Fronten,', 'Jet aus Bewegungs-', 'vektoren', 'Sonde: T, Feuchte,', 'Wind; T-p-Diagramm']]} c={['Radar, Meldungen', ['Echo: Niederschlag', 'Wolken ohne', 'Tropfen unsichtbar', 'Bordradar: Schatten,', 'Dämpfung hinter Cb', 'Air-report (ARS)']]} />
    <Leiste y={390} h={30}>Turbulenz, Vereisung, Vulkanasche: dem Flugverkehr melden</Leiste>
  </Bild>
)

const karten = (
  <Bild title="Wetterkarten: Boden, SWC, Höhe" h={420}>
    {[64, 40].map(r => <ellipse key={r} cx="100" cy="96" rx={r * 1.2} ry={r} fill="none" stroke={K} strokeWidth="2" />)}<Label x={100} y={102} a="middle" b c={P.red}>T</Label><path d="M100 96 C150 110 180 150 190 176" stroke={P.blue} strokeWidth="5" fill="none" /><Label x={40} y={190} s={13} b>Bodenkarte</Label>
    <g transform="translate(250 30)"><path d="M0 30 q20 -30 45 -8 q30 -20 45 10 q35 0 20 35 q10 30 -30 28 q-20 25 -45 5 q-35 10 -30 -25 q-20 -20 -5 -45 Z" fill="none" stroke={P.ochre} strokeWidth="3" /><Label x={55} y={55} a="middle" b s={13}>ISOL CB</Label><Label x={50} y={160} s={13} b>SWC</Label></g>
    <g transform="translate(440 30)">{[10, 50, 90].map(y => <path key={y} d={`M0 ${y} q50 40 100 0 t100 0`} fill="none" stroke={P.blue} strokeWidth="3" />)}<Label x={100} y={160} a="middle" s={13} b>Höhenkarte: Isohypsen</Label></g>
    <Drei y={208} h={170} a={['Bodenkarte', ['Isobaren (hPa)', 'H, T, Keil, Trog,', 'Col (Sattel)', 'Fronten; Wind:', 'Pfeil mit Fiedern']]} b={['SWC', ['low, medium, high', 'Wolken, Sicht,', 'CB, ICE, TURB,', 'Jet, Tropopause', 'gültig zu Zeitpunkt']]} c={['Höhe, Gitter', ['Druckfläche: Höhe', 'als Isohypsen', 'Wind/Temp-Karte', 'Gridded forecasts', 'von den WAFC']]} />
    <Leiste y={390} h={30}>Aneroid- und Quecksilberbarometer messen den Luftdruck</Leiste>
  </Bild>
)

const dienste = (
  <Bild title="Wetterdienste und Meldungen" h={420}>
    <Tabelle x={20} y={16} w={640} cols={[14, 626]} sum={false} rows={[['Stelle', 'liefert'], ['WAFC (London, Washington)', 'Höhenvorhersagen, SWC'], ['MET office', 'TAF, Briefing'], ['MWO', 'SIGMET, AIRMET'], ['Met station', 'METAR, MET REPORT'], ['VAAC / TCAC', 'Asche / Wirbelstürme']]} />
    <Drei y={178} h={202} a={['Meldungen', ['METAR, SPECI, TREND', 'TAF, GAMET (Gebiet,', 'tief), AIRMET (tief),', 'SIGMET (alle Höhen,', 'TS, TURB SEV, ICE SEV,', 'Asche, TC)', 'Runway state']]} b={['Im Flug', ['ATIS: Platz', 'VOLMET: laufend', 'METAR/TAF', '(auch HF-VOLMET)', 'FIS: SIGMET,', 'Warnungen,', 'Wind shear alert']]} c={['Vor dem Flug', ['Briefing: Karten,', 'METAR, TAF,', 'SIGMET, Wind,', 'Temperatur,', 'Aerodrome warnings', 'ICAO, WMO:', 'Normen']]} />
    <Leiste y={390} h={30}>SIGMET und AIRMET: Warnung vor gefährlichem Wetter auf der Strecke</Leiste>
  </Bild>
)

const sicht = (
  <Bild title="Sichtminderung und Gebirge" h={420}>
    <path d="M20 170 L120 70 L190 130 L250 100 L330 170 Z" fill="#cbb58f" stroke={K} strokeWidth="3" /><rect x="190" y="130" width="130" height="38" fill={W} opacity="0.85" /><Label x={255} y={154} a="middle" b s={13}>Talnebel</Label><circle cx="600" cy="60" r="30" fill={P.ochre} /><rect x="380" y="100" width="280" height="60" fill="#d8d0bf" opacity="0.8" /><Label x={520} y={136} a="middle" b>Dunst: Schrägsicht</Label>
    <Drei y={188} h={190} a={['Ursachen', ['DZ: stark, RA: mäßig,', 'SN: sehr stark', 'BR, FG, HZ, FU, VA', 'DU, SA, DS, SS', 'BLSN, DRSN', 'Scheibe vereist']]} b={['Sichtarten', ['ground, flight,', 'slant, vertical', 'Sonne von vorn: Blend', 'von oben: Reflexion', 'an Dunst und Wolken', 'Bodensicht täuscht']]} c={['Talinversion', ['Kaltluftabfluss nachts', 'oder Warmluft darüber', 'Nebel, Dunst bleibt', 'Leistung, Wind-', 'sprung beim Steigen', 'Front: an Bergen', 'gebremst, Stau']]} />
    <Leiste y={390} h={30}>Im Gebirge: Wellen, Rotoren, Vereisung und Wind nicht unterschätzen</Leiste>
  </Bild>
)

export const metcBilder: Record<string, ReactNode> = { wx_eis: eis, wx_eisgefahr: eisgefahr, wx_turbulenz: turbulenz, wx_gewitter: gewitter, wx_tornado: tornado, wx_jet: jet, wx_druck: druck, wx_luftmasse: luftmasse, wx_fronten: fronten, wx_hochtief: hochtief, wx_klima: klimazonen, wx_beobachten: beobachten, wx_karten: karten, wx_dienste: dienste, wx_sicht: sicht }
