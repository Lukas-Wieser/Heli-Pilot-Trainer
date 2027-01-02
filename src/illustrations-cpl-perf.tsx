// Grafiken Flugleistung Hubschrauber (034).
import type { ReactNode } from 'react'
import { Bild, HeliSeite, Label, Leiste, Linie, P, Pfeil, Tafel } from './illustrations-basis'
import { Karte } from './illustrations-cpl-basis'

const K = P.ink, W = P.white, G = '#b9c2c9'
const Achsen = ({ x, y }: { x: string; y: string }) => <g><path d="M80 30 V310 H640" fill="none" stroke={K} strokeWidth="2.5" /><Label x={636} y={336} a="end" b>{x}</Label><Label x={90} y={32} b>{y}</Label></g>
const Punkt = ({ x, y, t, c = P.red, dx = 12, dy = -8, a = 'start' }: { x: number; y: number; t: string; c?: string; dx?: number; dy?: number; a?: 'start' | 'end' | 'middle' }) => <g><circle cx={x} cy={y} r="7" fill={c} stroke={W} strokeWidth="2" /><Label x={x + dx} y={y + dy} a={a} b c={c} s={14}>{t}</Label></g>

const zulassung = (
  <Bild title="Zulassung CS-27 und CS-29, Kategorie A und B">
    <g transform="translate(160 96) scale(0.7)"><HeliSeite x={0} y={0} /></g><g transform="translate(500 88) scale(0.95)"><HeliSeite x={0} y={0} /></g>
    <Karte x={20} y={160} w={310} h={150} t="CS-27 · kleine Drehflügler" c={P.blue} z={['bis 3175 kg (7000 lb)', 'höchstens 9 Passagiersitze', 'ein- oder mehrmotorig', 'meist Kategorie B']} />
    <Karte x={350} y={160} w={310} h={150} t="CS-29 · große Drehflügler" c={P.red} z={['über den CS-27-Grenzen', 'strengere Forderungen', 'Kategorie A oder B', 'über 9072 kg und ab 10 Sitzen: Cat A']} />
    <Tafel x={20} y={320} w={310} h={58} c={P.moss} t="Category A" u="mehrmotorig, Triebwerke getrennt, OEI sicher" /><Tafel x={350} y={320} w={310} h={58} c={P.ochre} t="Category B" u="bei Ausfall: Landung wird angenommen" />
  </Bild>
)

const klassen = (
  <Bild title="Leistungsklassen 1, 2 und 3: Folgen eines Triebwerkausfalls" h={420}>
    {([['Performance Class 1', P.moss, 20, 0, 0], ['Performance Class 2', P.ochre, 150, 130, 130], ['Performance Class 3', P.red, 280, 520, 0]] as const).map(([t, c, y, start, ende], i) => <g key={t}>
      <Label x={20} y={y + 16} b c={c}>{t}</Label>
      <path d={`M60 ${y + 96} C140 ${y + 96} 170 ${y + 40} 240 ${y + 36} H440 C510 ${y + 40} 540 ${y + 96} 620 ${y + 96}`} fill="none" stroke={P.moss} strokeWidth="6" />
      {i === 2 && <path d={`M60 ${y + 96} C140 ${y + 96} 170 ${y + 40} 240 ${y + 36} H440 C510 ${y + 40} 540 ${y + 96} 620 ${y + 96}`} fill="none" stroke={P.red} strokeWidth="6" />}
      {i === 1 && <g fill="none" stroke={P.ochre} strokeWidth="6"><path d={`M60 ${y + 96} C100 ${y + 96} 125 ${y + 80} 150 ${y + 66}`} /><path d={`M530 ${y + 66} C560 ${y + 82} 585 ${y + 96} 620 ${y + 96}`} /></g>}
      <Label x={340} y={y + 66} a="middle" s={13}>{['jederzeit: Abbruch oder sicherer Weiterflug', 'nur früh im Start / spät in der Landung Notlandung', 'Ausfall jederzeit: Notlandung (einmotorig sicher)'][i]}</Label>
    </g>)}
    <Leiste y={392} h={28}>grün: Weiterflug gesichert · gelb/rot: Notlandung möglich oder nötig</Leiste>
  </Bild>
)

const start = (
  <Bild title="Startverfahren Kategorie A: TDP, Abbruch oder Weiterflug" h={420}>
    <rect x="0" y="300" width="680" height="14" fill="#a9b0ab" /><rect x="40" y="296" width="210" height="8" fill={K} />
    <Linie d="M70 296 C90 250 100 220 130 205" c={K} w={4} /><circle cx="130" cy="205" r="9" fill={P.ochre} stroke={K} strokeWidth="2.5" /><Label x={118} y={196} a="end" b c={P.ochre}>TDP</Label>
    <Linie d="M130 205 C190 200 200 260 230 296" c={P.red} w={4} dash="9 6" /><Label x={196} y={240} b c={P.red} s={13}>Abbruch</Label>
    <Linie d="M130 205 C200 190 250 240 300 220 S480 130 640 80" c={P.moss} w={4} /><Label x={470} y={116} b c={P.moss} s={13}>Weiterflug mit OEI</Label>
    <path d="M470 300 V230 H500 V300" fill={G} stroke={K} strokeWidth="2" /><Pfeil from={[485, 228]} to={[485, 150]} c={P.blue} w={3} both /><Label x={496} y={190} b c={P.blue} s={13}>≥ 35 ft</Label>
    <Pfeil from={[40, 332]} to={[250, 332]} w={3} both /><Label x={145} y={354} a="middle" s={13} b>RTODRH ≤ RTODAH</Label>
    <Pfeil from={[40, 370]} to={[380, 370]} w={3} both /><Label x={210} y={392} a="middle" s={13} b>TODRH bis VTOSS und 35 ft ≤ TODAH</Label>
    <HeliSeite x={590} y={122} s={0.5} /><Label x={20} y={30} b>Performance Class 1: Start</Label>
  </Bild>
)

const landung = (
  <Bild title="Landeverfahren Kategorie A: LDP, Durchstarten oder Landen">
    <rect x="0" y="300" width="680" height="14" fill="#a9b0ab" /><rect x="400" y="296" width="230" height="8" fill={K} />
    <Linie d="M40 70 C180 100 280 140 360 185" c={K} w={4} /><circle cx="360" cy="185" r="9" fill={P.ochre} stroke={K} strokeWidth="2.5" /><Label x={366} y={172} b c={P.ochre}>LDP</Label>
    <Linie d="M360 185 C430 225 470 270 520 296" c={P.moss} w={4} /><Label x={505} y={250} b c={P.moss} s={13}>landen (im Sichtflug)</Label>
    <Linie d="M360 185 C430 230 470 180 640 80" c={P.red} w={4} dash="9 6" /><Label x={556} y={72} b c={P.red} s={13}>Durchstarten</Label>
    <HeliSeite x={130} y={96} s={0.5} />
    <Pfeil from={[400, 332]} to={[630, 332]} w={3} both /><Label x={515} y={356} a="middle" b s={13}>LDRH ≤ LDAH</Label>
    <Tafel x={20} y={200} w={250} h={76} c={P.blue} t="Ausfall vor/am LDP" u="landen oder durchstarten" /><Label x={34} y={262} s={13}>danach: sicher landen</Label>
    <Label x={20} y={30} b>Performance Class 1: Landung</Label>
  </Bild>
)

const begriffe = (
  <Bild title="Heliport, Umgebung und Geschwindigkeiten" h={420}>
    <Karte x={15} y={15} w={210} h={130} t="hostile" c={P.red} z={['keine sichere Notlandung', 'oder kein Schutz vor', 'den Elementen oder', 'kein Rettungsdienst']} />
    <Karte x={235} y={15} w={210} h={130} t="congested area" c={P.ochre} z={['dicht genutzt: Wohnen,', 'Gewerbe, Erholung', '(Stadt, Ort, Siedlung)']} />
    <Karte x={455} y={15} w={210} h={130} t="elevated / helideck" c={P.blue} z={['elevated: ≥ 3 m über', 'der Umgebung', 'Helideck: Offshore-', 'Bauwerk']} />
    <rect x="15" y="170" width="650" height="4" fill={K} /><circle cx="330" cy="240" r="56" fill={G} stroke={K} strokeWidth="3" /><path d="M308 214 V266 M352 214 V266 M308 240 H352" stroke={W} strokeWidth="9" /><Label x={330} y={320} a="middle" b>TLOF: Aufsetz- und Abhebefläche</Label>
    <Tafel x={20} y={206} w={230} h={66} c={P.moss} t="D" u="größte Länge mit Rotoren" /><Tafel x={420} y={206} w={240} h={66} c={P.moss} t="R" u="Rotorradius" />
    <Label x={340} y={356} a="middle" b>VY bestes Steigen · VNE nie überschreiten</Label><Label x={340} y={380} a="middle" b>VLE Flug mit Fahrwerk aus · VLO Fahrwerk betätigen</Label><Label x={340} y={404} a="middle" s={13}>VTOSS: sichere Startsteiggeschwindigkeit mit OEI (Cat A)</Label>
  </Bild>
)

const kurve = (
  <Bild title="Leistungsbedarf und Leistungsangebot über der Geschwindigkeit" h={420}>
    <Achsen x="TAS" y="Leistung" />
    <path d="M80 110 C200 90 450 90 620 100" fill="none" stroke={P.moss} strokeWidth="4" /><Label x={620} y={88} a="end" b c={P.moss} s={13}>verfügbar</Label>
    <Linie d="M80 70 C150 150 200 250 300 250 S500 160 590 60" c={P.blue} w={4} /><Label x={596} y={56} b c={P.blue} s={13}>benötigt</Label>
    <Linie d="M80 310 L560 191" c={P.soft} w={2} dash="7 5" />
    <Punkt x={292} y={249} t="VY / max. Endurance" dy={34} a="middle" dx={-20} /><Punkt x={344} y={244} t="max. Range (Tangente)" c={P.redDark} dx={16} dy={10} />
    <Pfeil from={[292, 244]} to={[292, 96]} c={P.ochre} w={3} both /><Label x={302} y={150} b c={P.ochre} s={13}>Überschuss = Steigen</Label>
    <Pfeil from={[100, 95]} to={[100, 108]} c={P.red} w={2} /><Label x={140} y={70} s={13}>Schweben: Bedarf hoch</Label>
    <Leiste y={360} h={60}>Im Gegenwind Tangente vom Windwert aus: höhere Reisegeschwindigkeit</Leiste>
  </Bild>
)

const hv = (
  <Bild title="Höhen-Geschwindigkeits-Diagramm mit Vermeidungsbereichen" h={420}>
    <Achsen x="Fahrt (IAS)" y="Höhe über Grund" />
    <path d="M80 70 C200 90 270 140 270 180 C270 230 170 260 80 265 Z" fill={P.red} opacity="0.75" /><path d="M250 310 C300 292 420 282 620 280 V310 Z" fill={P.red} opacity="0.75" />
    <Linie d="M80 310 C130 300 150 292 200 286 C300 270 330 220 420 150 S560 80 620 60" c={P.moss} w={4} dash="10 6" /><Label x={440} y={112} b c={P.moss} s={13}>empfohlenes Startprofil</Label>
    <Label x={150} y={180} a="middle" b c={W}>meiden</Label><Label x={500} y={302} a="middle" b c={W} s={13}>meiden (schnell, tief)</Label>
    <Punkt x={270} y={180} t="Knie" c={K} /><Label x={92} y={60} b s={13}>High Hover</Label><Label x={92} y={280} b s={13}>Low Hover</Label>
    <Leiste y={360} h={60}>Im schraffierten Bereich ist nach Triebwerkausfall keine sichere Autorotation gesichert</Leiste>
  </Bild>
)

const einfluss = (
  <Bild title="Einflüsse auf die Leistung">
    <circle cx="340" cy="190" r="78" fill={W} stroke={K} strokeWidth="3" /><HeliSeite x={358} y={186} s={0.55} /><Label x={340} y={246} a="middle" b s={14}>Leistungsreserve</Label>
    {([[20, 20, 'Druckhöhe ↑', 'dünnere Luft', P.red], [250, 10, 'Temperatur ↑', 'dünnere Luft', P.red], [480, 20, 'Feuchte ↑', 'etwas weniger Dichte', P.red], [20, 160, 'Masse ↑', 'mehr Schub nötig', P.red], [480, 160, 'Gegenwind ↑', 'Übergangsauftrieb', P.moss], [20, 300, 'Konfiguration', 'Lasten, Filter, Bleed', P.ochre], [250, 310, 'Schwerpunkt', 'weit hinten: Fahrt begrenzt', P.ochre], [480, 300, 'Bodeneffekt', 'HIGE braucht weniger', P.moss]] as const).map(([x, y, t, u, c]) => <g key={t}><rect x={x} y={y} width="180" height="58" rx="8" fill={W} stroke={c} strokeWidth="3" /><Label x={x + 90} y={y + 24} a="middle" b s={14}>{t}</Label><Label x={x + 90} y={y + 44} a="middle" s={12}>{u}</Label></g>)}
    <Leiste>Hohe Dichtehöhe = weniger Triebwerksleistung und weniger Rotorschub</Leiste>
  </Bild>
)

const gipfel = (
  <Bild title="Steigrate über der Höhe: Dienstgipfelhöhe und absolute Gipfelhöhe">
    <Achsen x="Steigrate" y="Höhe" />
    <Linie d="M560 310 L80 60" c={P.blue} w={4} /><Label x={450} y={240} b c={P.blue} s={13}>alle Triebwerke</Label>
    <Linie d="M360 310 L80 160" c={P.red} w={4} /><Label x={290} y={296} b c={P.red} s={13}>OEI</Label>
    <Punkt x={80} y={60} t="absolute Gipfelhöhe: 0 ft/min" c={P.blue} dy={5} /><Punkt x={118} y={80} t="Dienstgipfelhöhe" c={P.moss} dy={2} />
    <Tafel x={390} y={60} w={270} h={92} c={P.moss} t="Operational Ceiling" u="im Betrieb nutzbare Höhe" /><Label x={404} y={122} s={13}>mit geforderter Reserve</Label><Label x={404} y={142} s={13}>(meist Dienstgipfel: 100 ft/min)</Label>
    <Leiste>OEI-Dienstgipfelhöhe: Höhe, bis zu der mit einem Triebwerk noch gestiegen wird</Leiste>
  </Bild>
)

const gradient = (
  <Bild title="Steigwinkel, Steiggradient und Flugbahn">
    <path d="M60 300 H620 V90 Z" fill="#dceaf0" /><Linie d="M60 300 H620" w={4} /><Linie d="M60 300 L620 90" c={P.red} w={5} /><Pfeil from={[620, 300]} to={[620, 90]} c={P.blue} w={4} />
    <Linie d="M200 300 A140 140 0 0 0 191 251" c={P.ochre} w={4} /><Label x={212} y={278} b c={P.ochre}>Steigwinkel γ</Label><HeliSeite x={490} y={112} s={0.5} />
    <Label x={340} y={326} a="middle" b>horizontale Strecke</Label><Label x={612} y={200} a="end" b c={P.blue}>Höhengewinn</Label>
    <Tafel x={20} y={20} w={330} h={70} c={P.red} t="Gradient (%) = Höhe / Strecke × 100" u="≈ ft/min ÷ (GS in kt × 1,013)" />
    <Label x={40} y={130} s={14}>500 ft/min bei 60 kt GS: 8,2 %</Label><Label x={40} y={152} s={14}>Gegenwind: steilerer Gradient</Label>
    <Leiste>Rate (ft/min) sagt wie schnell, Gradient (%) sagt wie steil</Leiste>
  </Bild>
)

const klasse3 = (
  <Bild title="Performance Class 3: Bedingungen" h={420}>
    <rect width="680" height="190" fill="#dceaf0" /><path d="M0 190 C160 160 300 180 420 175 S600 160 680 170 V230 H0 Z" fill="#b7c890" /><HeliSeite x={340} y={80} s={0.8} />
    <Linie d="M346 134 C390 150 440 165 480 180" c={P.red} w={3} dash="8 5" /><Label x={490} y={170} b c={P.red} s={13}>sichere Notlandung</Label>
    <Karte x={20} y={244} w={205} h={136} t="Umgebung" c={P.moss} z={['nur non-hostile', 'Ausnahmen nur mit', 'Genehmigung', '(H.305 / H.420)']} />
    <Karte x={238} y={244} w={205} h={136} t="verboten" c={P.red} z={['ohne Bodensicht', 'bei Nacht', 'Ceiling < 600 ft', 'Sicht < 800 m']} />
    <Karte x={456} y={244} w={204} h={136} t="Masse" c={P.blue} z={['höchstens MCTOM', 'und HIGE-Masse', 'ist HIGE unwahrschein-', 'lich: HOGE-Masse']} />
    <Leiste y={390} h={30}>Strecke: nie unter der Mindestflughöhe</Leiste>
  </Bild>
)

const diagramm = (
  <Bild title="Leistungsdiagramm lesen: Schwebeflugmasse aus Druckhöhe und Temperatur" h={420}>
    <path d="M80 30 V310 H640" fill="none" stroke={K} strokeWidth="2.5" /><Label x={90} y={26} b>Druckhöhe (ft)</Label><Label x={636} y={344} a="end" b>höchste Masse (kg)</Label>
    {[0, 2000, 4000, 6000, 8000].map((h, i) => <g key={h}><path d={`M80 ${310 - i * 62} H630`} stroke={G} /><Label x={72} y={314 - i * 62} a="end" s={12}>{h}</Label></g>)}
    {[1800, 2000, 2200, 2400, 2600].map((m, i) => <g key={m}><path d={`M${150 + i * 110} 310 V46`} stroke={G} /><Label x={150 + i * 110} y={326} a="middle" s={12}>{m}</Label></g>)}
    {([['0 °C', 'M590 310 L420 62', P.blue, 420], ['20 °C', 'M520 310 L350 62', P.ochre, 350], ['40 °C', 'M450 310 L280 62', P.red, 280]] as const).map(([t, d, c, x]) => <g key={t}><Linie d={d} c={c} w={3.5} /><Label x={x} y={54} a="middle" b c={c} s={13}>{t}</Label></g>)}
    <Pfeil from={[80, 186]} to={[432, 186]} w={3} c={P.moss} /><Pfeil from={[435, 190]} to={[435, 306]} w={3} c={P.moss} /><circle cx="435" cy="186" r="7" fill={P.moss} />
    <Leiste y={358} h={62}>Druckhöhe, dann Temperatur, dann Masse. Nur das AFM gilt.</Leiste>
  </Bild>
)

const zeit = (
  <Bild title="Reichweite und Flugdauer aus Kraftstoff und Verbrauch">
    <rect x="40" y="60" width="130" height="200" rx="16" fill={W} stroke={K} strokeWidth="3" /><rect x="46" y="110" width="118" height="144" rx="10" fill={P.ochre} opacity="0.8" /><path d="M46 214 H164" stroke={P.red} strokeWidth="3" strokeDasharray="7 5" /><Label x={105} y={170} a="middle" b>nutzbar</Label><Label x={105} y={240} a="middle" b s={13}>Reserve</Label><Label x={105} y={46} a="middle" b>Tank 400 kg</Label>
    <Karte x={210} y={40} w={220} h={120} t="Flugdauer" c={P.blue} z={['(400 − 80) kg', '÷ 160 kg/h', '= 2,0 h']} />
    <Karte x={440} y={40} w={220} h={120} t="Reichweite" c={P.moss} z={['2,0 h × GS 100 kt', '= 200 NM']} />
    <Karte x={210} y={180} w={220} h={110} t="max. Endurance" c={P.ochre} z={['kleinster Verbrauch je h', 'Minimum der Bedarfskurve']} />
    <Karte x={440} y={180} w={220} h={110} t="max. Range" c={P.red} z={['kleinster Verbrauch je NM', 'Tangente vom Ursprung']} />
    <Leiste y={320} h={40}>Mit der Höhe steigt die TAS für maximale Flugdauer meist leicht</Leiste>
  </Bild>
)

export const perfBilder: Record<string, ReactNode> = { perf_cs: zulassung, perf_klassen: klassen, perf_start: start, perf_landung: landung, perf_begriffe: begriffe, perf_kurve: kurve, perf_hv: hv, perf_einfluss: einfluss, perf_gipfel: gipfel, perf_gradient: gradient, perf_klasse3: klasse3, perf_diagramm: diagramm, perf_reichweite: zeit }
