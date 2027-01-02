// Grafiken Zelle, Systeme, Triebwerk (021), Ergänzung CPL(H).
import type { ReactNode } from 'react'
import { Bild, Label, Leiste, Linie, P, Pfeil, Tafel } from './illustrations-basis'
import { Karte, Tabelle } from './illustrations-cpl-basis'

const K = P.ink, W = P.white, G = '#b9c2c9', D = '#5c6b78', OEL = '#c9820f', KUP = '#b5652b'
const Box = ({ x, y, w = 96, h = 46, t, c = W }: { x: number; y: number; w?: number; h?: number; t: string; c?: string }) => <g><rect x={x} y={y} width={w} height={h} rx="8" fill={c} stroke={K} strokeWidth="2.5" /><Label x={x + w / 2} y={y + h / 2 + 5} a="middle" b s={13} c={c === W || c === G ? K : W}>{t}</Label></g>
const Rad = ({ x, y, r, z = 12, c = G }: { x: number; y: number; r: number; z?: number; c?: string }) => <g transform={`translate(${x} ${y})`}>{Array.from({ length: z }, (_, i) => <rect key={i} x="-5" y={-r - 7} width="10" height="12" fill={c} stroke={K} strokeWidth="2" transform={`rotate(${i * 360 / z})`} />)}<circle r={r} fill={c} stroke={K} strokeWidth="2.5" /><circle r={r / 4} fill={W} stroke={K} strokeWidth="2" /></g>

const pascal = (
  <Bild title="Gesetz von Pascal: Kraftverstärkung mit Flüssigkeit" h={420}>
    <path d="M110 110 V250 H500 V90 H620 V290 H80 V110 Z" fill={OEL} opacity="0.55" /><path d="M80 60 V290 H620 V60 M110 60 V250 H500 V60" fill="none" stroke={K} strokeWidth="4" />
    <rect x="80" y="104" width="30" height="16" fill={D} stroke={K} /><rect x="500" y="84" width="120" height="16" fill={D} stroke={K} />
    <Pfeil from={[95, 20]} to={[95, 100]} c={P.red} w={4} /><Label x={112} y={36} b c={P.red}>100 N auf 1 cm²</Label><Pfeil from={[560, 82]} to={[560, 22]} c={P.moss} w={7} /><Label x={548} y={36} a="end" b c={P.moss}>1000 N auf 10 cm²</Label>
    <Label x={300} y={276} a="middle" b>Druck überall gleich: p = F / A</Label>
    <Tafel x={20} y={308} w={320} h={66} c={P.blue} t="Kraft × 10" u="Weg des großen Kolbens ÷ 10" /><Tafel x={350} y={308} w={310} h={66} c={P.ochre} t="Flüssigkeit" u="praktisch inkompressibel" />
    <Leiste y={390} h={30}>Hydrostatischer Druck: abhängig von Höhe der Säule und Dichte</Leiste>
  </Bild>
)

const hydraulik = (
  <Bild title="Hydraulikanlage mit Pumpe, Speicher und Servo" h={420}>
    <Box x={20} y={40} t="Behälter" c={G} /><Box x={150} y={40} t="Pumpe" c={P.blue} /><Box x={280} y={40} t="Filter" /><Box x={410} y={40} t="Speicher" c={P.ochre} /><Box x={540} y={40} w={120} t="Servo" c={P.red} />
    {[116, 246, 376, 506].map(x => <Pfeil key={x} from={[x, 63]} to={[x + 32, 63]} w={4} />)}<Linie d="M600 88 V130 H68 V90" c={P.moss} w={4} /><Pfeil from={[68, 120]} to={[68, 90]} c={P.moss} w={4} /><Label x={340} y={152} a="middle" b c={P.moss} s={13}>Rücklauf · Überdruckventil schützt die Druckleitung</Label>
    <Karte x={20} y={168} w={205} h={206} t="Flüssigkeit" c={P.ochre} z={['mineralisch (rot)', 'oder synthetisch', 'nie mischen', 'hoher Flammpunkt,', 'thermisch stabil,', 'nicht korrosiv,', 'passende Viskosität', 'reizt Haut, Augen']} />
    <Karte x={238} y={168} w={205} h={206} t="Bauarten" c={P.blue} z={['aktiv: mit Pumpe', 'passiv: ohne Pumpe', '(Radbremse)', 'Dauerdruck oder', 'Druck nur bei Bedarf', '„hoch": typisch', 'ab 3000 psi']} />
    <Karte x={456} y={168} w={204} h={206} t="Hubschrauber" c={P.red} z={['Servos entlasten', 'die Steuerung', 'oft zwei Systeme', 'bei Ausfall: höhere', 'Steuerkräfte, AFM-', 'Verfahren', 'Anzeige: Druck-', 'Warnleuchte']} />
    <Leiste y={390} h={30}>Gegen mechanisch: große Kräfte bei wenig Gewicht und Größe</Leiste>
  </Bild>
)

const strom = (
  <Bild title="Gleichstromkreis, Wechselstrom und Schutz" h={420}>
    <path d="M60 60 H280 V200 H60 Z" fill="none" stroke={KUP} strokeWidth="5" /><rect x="40" y="105" width="40" height="50" fill={G} stroke={K} strokeWidth="2.5" /><Label x={60} y={137} a="middle" b>+ −</Label><circle cx="280" cy="130" r="26" fill={W} stroke={K} strokeWidth="2.5" /><path d="M262 112 L298 148 M298 112 L262 148" stroke={K} strokeWidth="2.5" /><rect x="145" y="46" width="52" height="28" fill={W} stroke={K} strokeWidth="2.5" /><Label x={171} y={38} a="middle" b s={13}>Sicherung</Label><Pfeil from={[100, 200]} to={[60, 200]} w={3} /><Label x={170} y={228} a="middle" b>U = R × I · P = U × I</Label>
    <Linie d="M370 130 q35 -90 70 0 t70 0 t70 0 t70 0" c={P.blue} w={4} /><path d="M370 130 H660" stroke={K} /><Label x={515} y={36} a="middle" b c={P.blue}>Wechselstrom (AC)</Label><Label x={515} y={228} a="middle" s={13}>Frequenz in Hz, 1 oder 3 Phasen</Label>
    <Karte x={20} y={246} w={205} h={128} t="Größen" c={P.blue} z={['Spannung U: Volt', 'Strom I: Ampere', 'Widerstand: Ohm', 'Leistung: Watt (AC: VA)']} />
    <Karte x={238} y={246} w={205} h={128} t="Schutz" c={P.red} z={['Fuse schmilzt,', 'Nennstrom in A', 'Circuit breaker:', 'rückstellbar (1 ×, AFM)']} />
    <Karte x={456} y={246} w={204} h={128} t="Statik" c={P.ochre} z={['Static discharger', 'an Spitzen, Bonding', 'vor dem Tanken', 'erden']} />
    <Leiste y={390} h={30}>Kurzschluss: R fast 0, Strom sehr groß, Brandgefahr</Leiste>
  </Bild>
)

const logik = (
  <Bild title="Elektromagnetismus, Halbleiter und Logik" h={420}>
    <g transform="translate(40 40)">{[0, 1, 2, 3, 4, 5, 6].map(i => <ellipse key={i} cx={40 + i * 22} cy="60" rx="10" ry="34" fill="none" stroke={KUP} strokeWidth="4" />)}<rect x="20" y="48" width="190" height="24" fill={D} opacity="0.8" /><Pfeil from={[210, 60]} to={[250, 60]} w={4} /></g><Label x={165} y={158} a="middle" b>Solenoid / Relais</Label>
    <Tabelle x={340} y={20} w={320} cols={[14, 200, 306]} sum={false} rows={[['Gatter', 'Ausgang 1, wenn', ''], ['AND', 'alle Eingänge 1', '·'], ['OR', 'mindestens einer 1', '+'], ['NOT', 'Eingang 0', 'invers'], ['NAND', 'nicht alle 1', 'AND invers'], ['NOR', 'alle 0', 'OR invers']]} />
    <Karte x={20} y={184} w={320} h={150} t="Magnetfeld" c={P.blue} z={['Strom erzeugt Feld, stärker bei', 'mehr Strom und Windungen', 'Relais: kleiner Strom schaltet großen', 'Induktion: Feldänderung erzeugt', 'Spannung (Generator, Trafo, Störung)']} />
    <Karte x={350} y={184} w={310} h={150} t="Halbleiter, Schalter" c={P.ochre} z={['Diode, Transistor: wärmeempfindlich', 'Leiter: Kupfer; Isolator: Kunststoff', 'Kipp-, Wipp-, Druck-, Drehschalter', 'Schutzkappe gegen', 'unbeabsichtigtes Schalten']} />
    <Leiste y={390} h={30}>Überhitzung verkürzt die Lebensdauer der Elektronik</Leiste>
  </Bild>
)

const batterie = (
  <Bild title="Batterien, Generatoren und Starter" h={420}>
    <g transform="translate(40 40)"><rect width="150" height="110" rx="8" fill={G} stroke={K} strokeWidth="3" /><rect x="18" y="-12" width="26" height="14" fill={P.red} stroke={K} /><rect x="106" y="-12" width="26" height="14" fill={K} />{[0, 1, 2, 3].map(i => <rect key={i} x={14 + i * 33} y="24" width="24" height="70" fill={W} stroke={K} />)}</g><Label x={115} y={176} a="middle" b>24 V aus Zellen, Ah</Label>
    <Tabelle x={230} y={24} w={430} cols={[14, 150, 300, 416]} sum={false} rows={[['Typ', 'Zelle', 'Kälte', 'Runaway'], ['Blei', '2,0 V', 'schwach', 'gering'], ['NiCd', '1,2 V', 'gut', 'möglich'], ['Li-Ion', 'ca. 3,6 V', 'mittel', 'hoch']]} />
    <Karte x={20} y={196} w={205} h={178} t="Batterie" c={P.blue} z={['Start, Notstrom,', 'Puffern', 'Ladespannung höher', 'als Nennspannung', 'Kapazität sinkt bei', 'Kälte; Temperatur', 'überwachen']} />
    <Karte x={238} y={196} w={205} h={178} t="DC-Erzeugung" c={P.ochre} z={['Generator/Alternator', '(mit Gleichrichter)', 'Spannungsregler', 'Rückstromschutz', 'Starter-Generator:', 'erst Motor, dann', 'Generator']} />
    <Karte x={456} y={196} w={204} h={178} t="AC-Erzeugung" c={P.red} z={['bürstenlos, 3 Phasen', 'Feldstrom regelt U', 'Frequenz ∝ Drehzahl', 'frequency wild', 'Antrieb: Triebwerk,', 'Getriebe, APU', 'CSD/IDG: konstant']} />
    <Leiste y={390} h={30}>TRU: AC → DC · Inverter: DC → AC · Trafo: ändert AC-Spannung</Leiste>
  </Bild>
)

const verteilung = (
  <Bild title="Stromverteilung mit Sammelschienen" h={420}>
    <Box x={40} y={20} t="GEN 1" c={P.blue} /><Box x={292} y={20} t="Batterie" c={P.ochre} /><Box x={544} y={20} t="GEN 2" c={P.blue} />
    <rect x="30" y="110" width="210" height="14" fill={KUP} stroke={K} /><rect x="440" y="110" width="210" height="14" fill={KUP} stroke={K} /><rect x="270" y="168" width="140" height="14" fill={P.red} stroke={K} />
    <Linie d="M88 66 V110 M592 66 V110 M340 66 V168 M240 117 H440 M135 124 V175 H270 M545 124 V175 H410" w={3} />
    <Label x={135} y={102} a="middle" b s={13}>Bus 1</Label><Label x={545} y={102} a="middle" b s={13}>Bus 2</Label><Label x={340} y={106} a="middle" s={12}>Bus tie</Label><Label x={340} y={202} a="middle" b s={13} c={P.red}>Essential / Emergency Bus</Label>
    <Karte x={20} y={218} w={205} h={156} t="Busse" c={P.ochre} z={['Battery, Hot bus', '(immer versorgt),', 'Ground Service,', 'Essential,', 'Non-essential', 'Zelle als Masse']} />
    <Karte x={238} y={218} w={205} h={156} t="Bei Ausfall" c={P.red} z={['Load shedding:', 'Unwichtiges ab', 'Load sharing:', 'Generatoren teilen', 'Priorität der', 'Quellen geregelt']} />
    <Karte x={456} y={218} w={204} h={156} t="Überwachung" c={P.blue} z={['GCU schützt', '(U, f, Differential)', 'GEN-Schalter', 'Amperemeter prüfen', 'Parallel-AC: U, f,', 'Phase gleich']} />
    <Leiste y={390} h={30}>Generatorausfall: Last reduzieren, AFM-Verfahren, bald landen</Leiste>
  </Bild>
)

const motor = (
  <Bild title="Elektromotor und Starter" h={420}>
    <circle cx="180" cy="160" r="120" fill={G} stroke={K} strokeWidth="4" />{[0, 60, 120, 180, 240, 300].map(a => <rect key={a} x="162" y="48" width="36" height="46" fill={KUP} stroke={K} strokeWidth="2" transform={`rotate(${a} 180 160)`} />)}<circle cx="180" cy="160" r="58" fill={D} stroke={K} strokeWidth="3" /><circle cx="180" cy="160" r="14" fill={W} stroke={K} /><path d="M215 102 A68 68 0 0 1 244 150" fill="none" stroke={P.red} strokeWidth="5" />
    <Label x={180} y={306} a="middle" b>Stator (fest) · Rotor (dreht)</Label>
    <Karte x={340} y={20} w={320} h={110} t="Prinzip" c={P.blue} z={['elektrische → mechanische Energie', 'Drehmoment aus Strom und Magnetfeld', 'als AC- oder DC-Motor']} />
    <Karte x={340} y={140} w={320} h={100} t="Störungen" c={P.red} z={['Rotor blockiert: Strom steigt, Brand', 'Runaway: Motor läuft unkontrolliert']} />
    <Karte x={340} y={250} w={320} h={110} t="Anlassen von Turbinen" c={P.ochre} z={['klein: Batterie, wenige Versuche', 'groß: externe Quelle oder APU', 'Starter-Generator vereint beides']} />
    <Leiste y={390} h={30}>Anlassgrenzen (Dauer, Pausen) laut AFM einhalten</Leiste>
  </Bild>
)

const kolbenbasis = (
  <Bild title="Kolbenmotor: Größen und Bauarten" h={420}>
    <rect x="60" y="40" width="120" height="200" fill={W} stroke={K} strokeWidth="4" /><rect x="66" y="120" width="108" height="46" fill={D} stroke={K} strokeWidth="2" /><path d="M120 150 L150 272" stroke={K} strokeWidth="10" /><circle cx="130" cy="272" r="34" fill="none" stroke={K} strokeWidth="3" />
    <path d="M196 44 V118" stroke={P.red} strokeWidth="3" /><Label x={204} y={86} b c={P.red} s={13}>Clearance</Label><path d="M196 124 V230" stroke={P.blue} strokeWidth="3" /><Label x={204} y={182} b c={P.blue} s={13}>Swept volume</Label>
    <Tabelle x={330} y={20} w={330} cols={[14, 316]} sum={false} rows={[['Begriff', ''], ['Compression ratio', 'total / clearance'], ['MAP', 'Saugrohrdruck'], ['Torque × rpm', 'Leistung'], ['SFC', 'Kraftstoff je kW und h']]} />
    <Karte x={330} y={170} w={330} h={120} t="Bauarten" c={P.ochre} z={['Boxer: flach, ruhig, luftgekühlt', 'Reihe: schmal, hintere Zylinder heiß', 'Stern: viel Stirnfläche, groß']} />
    <Tafel x={20} y={310} w={640} h={64} c={P.blue} t="Otto: Zündkerze, Gemisch · Diesel: Selbstzündung, hohe Verdichtung, Jet-A-1" u="Viertakt: Ansaugen, Verdichten, Arbeiten, Ausstoßen" />
    <Leiste y={390} h={30}>Motor: Kurbelgehäuse, -welle, Pleuel, Kolben, Ventile, Nockenwelle</Leiste>
  </Bild>
)

const klopfen = (
  <Bild title="Detonation, Vorentzündung, Gemisch und Kraftstoff" h={420}>
    <path d="M80 30 V230 H400" fill="none" stroke={K} strokeWidth="2.5" /><Label x={398} y={252} a="end" b s={13}>fetter → magerer</Label>
    <Linie d="M90 210 C180 60 260 60 390 190" c={P.red} w={4} /><Label x={238} y={56} a="middle" b c={P.red} s={13}>EGT</Label><Linie d="M90 150 C160 80 240 100 390 220" c={P.blue} w={4} /><Label x={116} y={92} b c={P.blue} s={13}>Leistung</Label><path d="M236 70 V230" stroke={K} strokeDasharray="6 5" /><Label x={236} y={270} a="middle" b s={13}>peak EGT ≈ 1:15</Label>
    <Tabelle x={420} y={24} w={240} cols={[14, 226]} sum={false} rows={[['Gemisch (Luft)', ''], ['best power', '≈ 12,5 : 1'], ['stöchiometrisch', '≈ 15 : 1'], ['best economy', '≈ 16 : 1']]} />
    <Karte x={420} y={152} w={240} h={130} t="AVGAS / Jet" c={P.blue} z={['100LL blau, 100 grün', 'Jet A-1 strohfarben', 'Oktanzahl: Klopffestigkeit', 'Wasser: drainen']} />
    <Karte x={20} y={290} w={320} h={88} t="Detonation (Klopfen)" c={P.red} z={['schlagartige Verbrennung: mager, heiß,', 'hohe Last, falscher Sprit']} />
    <Karte x={350} y={290} w={310} h={88} t="Pre-ignition" c={P.ochre} z={['Zündung vor dem Funken durch', 'glühende Stellen']} />
    <Leiste y={390} h={30}>Abhilfe: Leistung zurück, anreichern, kühlen</Leiste>
  </Bild>
)

const schmier = (
  <Bild title="Kühlung und Schmierung" h={420}>
    <Box x={30} y={40} w={110} t="Öltank" c={P.ochre} /><Box x={180} y={40} w={110} t="Druckpumpe" /><Box x={330} y={40} w={110} t="Filter" /><Box x={480} y={40} w={110} t="Motor" c={D} />
    {[141, 291, 441].map(x => <Pfeil key={x} from={[x, 63]} to={[x + 37, 63]} c={OEL} w={5} />)}<Linie d="M535 88 V140 H385 M325 140 H85 V88" c={OEL} w={5} /><Box x={325} y={118} w={60} h={40} t="Kühler" c={P.blue} /><Box x={440} y={118} w={80} h={40} t="Scavenge" />
    <Karte x={20} y={178} w={205} h={196} t="Aufgaben" c={P.ochre} z={['schmieren', 'kühlen', 'reinigen', 'abdichten', 'vor Korrosion', 'schützen', 'Anzeigen: Öldruck', 'und -temperatur']} />
    <Karte x={238} y={178} w={205} h={196} t="Dry / Wet Sump" c={P.blue} z={['dry: eigener Tank,', 'Rückförderpumpe,', 'gut für alle Lagen', 'und Kühlung', 'wet: Öl in der', 'Wanne, einfacher,', 'leichter']} />
    <Karte x={456} y={178} w={204} h={196} t="Kühlung" c={P.moss} z={['Hubschrauber:', 'Gebläse mit', 'Leitblechen', '(kaum Fahrtwind)', 'Überwachung: CHT,', 'Öltemperatur', 'Flüssigkühlung möglich']} />
    <Leiste y={390} h={30}>Viskosität sinkt mit steigender Temperatur</Leiste>
  </Bild>
)

const vergaser = (
  <Bild title="Vergaser, Einspritzung und Vergaservereisung" h={420}>
    <path d="M40 40 H300 C250 70 250 110 300 140 H40 C90 110 90 70 40 40 Z" fill="#dceaf0" stroke={K} strokeWidth="3" /><Pfeil from={[20, 90]} to={[120, 90]} c={P.blue} w={4} /><path d="M175 70 V200" stroke={OEL} strokeWidth="7" /><rect x="130" y="200" width="120" height="50" fill={OEL} opacity="0.7" stroke={K} strokeWidth="2.5" /><path d="M252 60 L272 122" stroke={K} strokeWidth="6" /><circle cx="262" cy="91" r="6" fill={K} />{[[180, 66], [190, 74], [168, 112], [250, 80], [256, 108]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" fill={W} stroke={P.blue} />)}
    <Label x={190} y={272} a="middle" b>Venturi: Unterdruck saugt Kraftstoff</Label>
    <Karte x={350} y={20} w={310} h={136} t="Vergaser" c={P.blue} z={['Schwimmerkammer, Düsen, Drossel', 'Diffusor: Ausgleichsgemisch', 'Beschleunigerpumpe, Anreicherung', 'Primer zum Starten', 'Höhe: Gemisch abmagern']} />
    <Karte x={350} y={166} w={310} h={120} t="Einspritzung" c={P.moss} z={['gleichmäßiger, kein Vergasereis,', 'aber Ansaugeis: Alternate Air', 'Heißstart schwieriger (vapour lock)']} />
    <Tafel x={20} y={296} w={640} h={78} c={P.red} t="Vereisung: −10 bis +25 °C bei feuchter Luft möglich, Gefahr bei kleiner Leistung" u="MAP fällt, Carb Air Temp prüfen; Carb Heat voll: erst weniger, dann mehr Leistung" />
    <Leiste y={390} h={30}>Carb Heat reichert an und kostet Leistung</Leiste>
  </Bild>
)

const zuendung = (
  <Bild title="Magnetzündung und Leistung des Kolbenmotors" h={420}>
    <Box x={30} y={50} w={120} h={70} t="Magnet" c={P.red} /><Box x={200} y={50} w={120} h={70} t="Verteiler" /><Box x={370} y={50} w={100} h={70} t="Kerze" c={G} /><Pfeil from={[152, 85]} to={[196, 85]} c={P.ochre} w={5} /><Pfeil from={[322, 85]} to={[366, 85]} c={P.ochre} w={5} />
    <Label x={340} y={34} a="middle" b>2 unabhängige Zündkreise: Sicherheit und bessere Verbrennung</Label><Label x={90} y={142} a="middle" s={13}>Unterbrecher, Kondensator</Label><Label x={420} y={142} a="middle" s={13}>HT-Kabel</Label>
    <Karte x={500} y={50} w={165} h={110} t="Starthilfe" c={P.blue} z={['Impulse coupling', 'oder Starting', 'vibrator']} />
    <Karte x={20} y={176} w={205} h={198} t="Leistung sinkt" c={P.red} z={['geringer Druck', 'hohe Temperatur', 'hohe Dichtehöhe', 'Feuchte', 'Abgasgegendruck', '(Sauger: ohne', 'Aufladung)']} />
    <Karte x={238} y={176} w={205} h={198} t="Turbolader" c={P.ochre} z={['Turbine im Abgas', 'treibt Verdichter', 'Waste gate regelt', 'altitude-boosted:', 'hält Leistung in Höhe', 'ground-boosted:', 'mehr am Boden', 'Turbo lag']} />
    <Karte x={456} y={176} w={204} h={198} t="Handling" c={P.moss} z={['Take-off Power:', 'zeitlich begrenzt', 'Max. Continuous', 'Warmlaufen, Kälte-', 'start, Cool-down', 'FADEC: ein Hebel,', 'Schutzfunktionen']} />
    <Leiste y={390} h={30}>Magnet läuft ohne Bordstrom; Zündschalter aus = Magnet geerdet</Leiste>
  </Bild>
)

const turbine = (
  <Bild title="Gasturbine: Druck, Temperatur und Geschwindigkeit" h={420}>
    <path d="M30 60 H200 L300 40 H420 L520 60 H650 V130 H520 L420 150 H300 L200 130 H30 Z" fill={G} stroke={K} strokeWidth="3" />{['Einlass', 'Verdichter', 'Brennkammer', 'Turbine', 'Auslass'].map((t, i) => <Label key={t} x={[75, 185, 360, 485, 595][i]} y={100} a="middle" b s={13}>{t}</Label>)}
    <Linie d="M40 250 H120 L280 178 L430 184 L520 244 H650" c={P.blue} w={4} /><Linie d="M40 266 H120 L280 236 L380 160 L430 180 L520 228 L650 232" c={P.red} w={4} /><Label x={200} y={192} b c={P.blue} s={13}>Druck</Label><Label x={440} y={166} b c={P.red} s={13}>Temperatur</Label>
    <Tafel x={20} y={290} w={320} h={84} c={P.ochre} t="Turboshaft (freie Turbine)" u="Gaserzeuger: Ng / N1" /><Label x={34} y={362} s={13}>Nutzturbine getrennt: Nf / N2 zum Getriebe</Label>
    <Tafel x={350} y={290} w={310} h={84} c={P.blue} t="Klein bauen" u="Umkehrbrennkammer, Radialstufe," /><Label x={364} y={362} s={13}>hohe Drehzahl, Reduktionsgetriebe</Label>
    <Leiste y={390} h={30}>Überschreitungen von Temperatur oder Torque sind meldepflichtig</Leiste>
  </Bild>
)

const verdichter = (
  <Bild title="Verdichter, Brennkammer und Turbine" h={420}>
    {[0, 1, 2, 3, 4].map(i => <g key={i}><path d={`M${40 + i * 36} ${40 + i * 7} V${180 - i * 7}`} stroke={P.blue} strokeWidth="12" /><path d={`M${58 + i * 36} ${44 + i * 7} V${176 - i * 7}`} stroke={K} strokeWidth="7" /></g>)}<path d="M30 110 H220" stroke={K} strokeWidth="8" />
    <ellipse cx="330" cy="110" rx="86" ry="60" fill={W} stroke={K} strokeWidth="3" /><path d="M280 110 q40 -40 70 0 q20 24 -20 30 q-40 4 -50 -30" fill="#f2b134" /><Pfeil from={[230, 70]} to={[420, 66]} c={P.blue} w={2} />
    {[0, 1].map(i => <g key={i}><path d={`M${500 + i * 70} ${56 - i * 12} q26 54 0 108`} fill="none" stroke={P.red} strokeWidth="12" /></g>)}
    <Karte x={20} y={200} w={205} h={176} t="Verdichter" c={P.blue} z={['axial: Rotor + Stator,', '≈ 1,2–1,4 je Stufe', 'radial: Impeller +', 'Diffusor, ≈ 4 und', 'mehr je Stufe', 'Druck und T steigen', 'Stall/Surge meiden']} />
    <Karte x={238} y={200} w={205} h={176} t="Brennkammer" c={P.ochre} z={['Primärluft verbrennt,', 'Sekundärluft kühlt', 'Swirler stabilisiert', 'Flamme; Luft', 'vorher verlangsamt', 'Druck fast gleich', 'Drain-Ventil']} />
    <Karte x={456} y={200} w={204} h={176} t="Turbine" c={P.red} z={['impulse, reaction', 'treibt Verdichter', 'bzw. Welle', 'Druck, T sinken', 'Eintrittstemperatur', 'begrenzt Leistung', 'Blattspitzenverluste']} />
    <Leiste y={390} h={30}>Gesamtdruckverhältnis = Produkt der Stufenverhältnisse</Leiste>
  </Bild>
)

const fadec = (
  <Bild title="Kraftstoffsystem, Regelung und FADEC" h={420}>
    {(['Tank', 'LP-Pumpe', 'Filter', 'HP-Pumpe', 'FCU', 'Düsen'] as const).map((t, i) => <g key={t}><Box x={14 + i * 112} y={36} w={92} t={t} c={i === 4 ? P.red : W} />{i < 5 && <Pfeil from={[108 + i * 112, 59]} to={[125 + i * 112, 59]} c={OEL} w={4} />}</g>)}
    <Karte x={20} y={104} w={320} h={130} t="Fuel Control Unit" c={P.red} z={['dosiert nach Hebel, Ng/Nf, Temperatur,', 'Verdichteraustrittsdruck, Umgebung', 'verhindert Surge, Flame-out,', 'Übertemperatur; HP cock stoppt']} />
    <Karte x={350} y={104} w={310} h={130} t="FADEC" c={P.blue} z={['volle Autorität, meist zwei Kanäle', 'EECU, Sensoren, Schutzfunktionen', 'Start automatisch', 'oder hydromechanisch mit Backup']} />
    <Karte x={20} y={244} w={205} h={130} t="Öl und Gearbox" c={P.ochre} z={['Lager (Kugel, Rolle)', 'Chip detector', 'Labyrinthdichtungen', 'Nebenantriebsgetriebe']} />
    <Karte x={238} y={244} w={205} h={130} t="Zündung, Start" c={P.moss} z={['Hochenergiezünder', 'Igniter, Exciter', 'nur zum Start bzw.', 'bei Bedarf']} />
    <Karte x={456} y={244} w={204} h={130} t="Anlassfehler" c={P.red} z={['hot start: ITT zu hoch', 'hung start: Ng bleibt', 'dry crank: ohne Sprit', 'wet: ohne Zündung']} />
    <Leiste y={390} h={30}>Überwachung: Torque, TOT/ITT, Ng, Nf, Öl, Vibration</Leiste>
  </Bild>
)

const einlass = (
  <Bild title="Lufteinlauf, Filter, Abgas und Triebwerksleistung" h={420}>
    <path d="M30 60 C90 40 150 70 250 76 V124 C150 130 90 160 30 140" fill="#dceaf0" stroke={K} strokeWidth="3" /><Pfeil from={[40, 100]} to={[240, 100]} c={P.blue} w={4} /><rect x="96" y="56" width="10" height="90" fill="none" stroke={P.ochre} strokeWidth="3" strokeDasharray="5 4" /><Label x={140} y={180} a="middle" b>Einlauf mit Filter</Label>
    <path d="M300 60 H430 L480 40 V160 L430 140 H300 Z" fill={G} stroke={K} strokeWidth="3" /><Pfeil from={[320, 100]} to={[520, 100]} c={P.red} w={4} /><Label x={400} y={180} a="middle" b>Abgasrohr (divergent)</Label>
    <Karte x={20} y={196} w={205} h={178} t="Einlauf" c={P.blue} z={['gleichmäßige Luft', 'zum Verdichter', 'Gefahr: Eis, FOD', '(v. a. im Schweben)', 'Filter gegen Sand,', 'Eis: weniger', 'Leistung']} />
    <Karte x={238} y={196} w={205} h={178} t="Abgas" c={P.red} z={['führt Gas ab,', 'wandelt Restgeschw.', 'in Druck', 'kaum Schub', 'heiß: Abstand', 'Lärm']} />
    <Karte x={456} y={196} w={204} h={178} t="Leistung" c={P.moss} z={['sinkt mit Temperatur', 'und Höhe', 'Flat rating', 'Bleed und P2-Luft', 'kosten Leistung', 'Take-off, MCP,', 'OEI-Stufen']} />
    <Leiste y={390} h={30}>Schubformel (Strahl): F = ṁ × (c aus − c ein)</Leiste>
  </Bild>
)

const rotor = (
  <Bild title="Rotorsteuerung, Blattbau und Heckrotor" h={420}>
    <path d="M180 60 V300" stroke={K} strokeWidth="12" /><ellipse cx="180" cy="200" rx="90" ry="20" fill={G} stroke={K} strokeWidth="3" transform="rotate(-8 180 200)" /><ellipse cx="180" cy="184" rx="66" ry="13" fill={D} stroke={K} strokeWidth="2" transform="rotate(-8 180 184)" /><path d="M40 74 H320" stroke={K} strokeWidth="10" /><path d="M118 176 L96 84 M246 166 L268 84 M100 216 V300 M262 194 V300" stroke={P.red} strokeWidth="5" />
    <Label x={180} y={328} a="middle" b>Taumelscheibe: unten fest, oben dreht</Label>
    <Karte x={350} y={20} w={310} h={140} t="Vier Steuerachsen" c={P.blue} z={['Collective: alle Blätter gleich', 'Cyclic längs: Nicken', 'Cyclic quer: Rollen', 'Pedale: Gieren (Heckrotor)', 'Phasenverschiebung ≈ 90°']} />
    <Karte x={350} y={170} w={310} h={120} t="Blatt" c={P.ochre} z={['Holm, Wabenkern, Haut; Verbund', 'Erosionsschutz, Gewichte, Trimm-Tabs', 'Tracking und Balancing gegen', 'Vibration']} />
    <Tafel x={20} y={342} w={320} h={40} c={P.red} t="Droop stops begrenzen" u="" /><Tafel x={350} y={302} w={310} h={78} c={P.moss} t="Heckrotor" u="Gegenmoment; Delta-3-Gelenk," /><Label x={364} y={364} s={14}>Alternativen: Fenestron, NOTAR</Label>
    <Leiste y={390} h={30}>Beschädigungen und Delamination vor jedem Flug suchen</Leiste>
  </Bild>
)

const getriebe = (
  <Bild title="Kraftübertragung vom Triebwerk zum Rotor" h={420}>
    <Box x={20} y={140} w={100} h={56} t="Triebwerk" c={D} /><Box x={156} y={146} w={100} h={44} t="Freilauf" c={P.ochre} /><Rad x={332} y={168} r={42} /><Pfeil from={[122, 168]} to={[152, 168]} w={4} /><Pfeil from={[258, 168]} to={[280, 168]} w={4} />
    <path d="M332 118 V44 M262 40 H402" stroke={K} strokeWidth="9" /><Label x={412} y={46} b s={13}>Hauptrotor</Label><path d="M382 168 H590" stroke={K} strokeWidth="9" /><Rad x={470} y={168} r={14} z={8} c={P.ochre} /><Rad x={610} y={168} r={24} z={10} /><path d="M610 136 V70 M610 40 V100" stroke={P.red} strokeWidth="6" /><Label x={470} y={206} a="middle" s={12}>Zwischengetriebe</Label><Label x={606} y={216} a="middle" s={12}>Heckgetriebe</Label><Label x={332} y={238} a="middle" b>Hauptgetriebe</Label>
    <Karte x={20} y={250} w={205} h={124} t="Hauptgetriebe" c={P.blue} z={['Drehzahl runter,', 'Moment rauf; eigene', 'Ölversorgung; Druck,', 'Temp., Chip detector']} />
    <Karte x={238} y={250} w={205} h={124} t="Freilauf, Kupplung" c={P.ochre} z={['Freilauf: Autorotation', 'Fliehkraft-/Riemen-', 'kupplung: Anlassen', 'ohne Rotorlast']} />
    <Karte x={456} y={250} w={204} h={124} t="Rotorbremse" c={P.red} z={['nur unter der', 'Höchstdrehzahl,', 'Triebwerk aus bzw.', 'laut AFM']} />
    <Leiste y={390} h={30}>Antriebswellen mit Lagern und flexiblen Kupplungen</Leiste>
  </Bild>
)

const zelle = (
  <Bild title="Struktur: Lasten, Werkstoffe, Verbindungen" h={420}>
    {([['Zug', P.blue, 'M30 60 H130', true], ['Druck', P.red, 'M190 60 H290', false], ['Biegung', P.ochre, 'M340 50 Q395 90 450 50', false], ['Torsion / Schub', P.moss, 'M520 40 L640 80 M520 80 L640 40', false]] as const).map(([t, c, d], i) => <g key={t}><path d={d} stroke={c} strokeWidth="12" fill="none" /><Label x={[80, 240, 395, 580][i]} y={122} a="middle" b c={c}>{t}</Label></g>)}
    <Karte x={20} y={140} w={205} h={160} t="Ermüdung, Korrosion" c={P.red} z={['Risse durch Last-', 'wechsel; safe life,', 'fail safe, damage', 'tolerance', 'Korrosion: Feuchte,', 'Salz, Metallpaarung']} />
    <Karte x={238} y={140} w={205} h={160} t="Werkstoffe" c={P.blue} z={['Alu: leicht', 'Titan, Stahl: fest,', 'hitzefest', 'Composite: leicht,', 'Schäden innen', 'schwer sichtbar']} />
    <Karte x={456} y={140} w={204} h={160} t="Verbinden" c={P.ochre} z={['Nieten, Schrauben,', 'Kleben, Schweißen', 'Monocoque,', 'Semi-Monocoque,', 'Fachwerk', 'Kufen oder Räder']} />
    <Tafel x={20} y={312} w={640} h={62} c={P.moss} t="Strukturgrenzen" u="Massen, Lastvielfache, VNE, Rotordrehzahl; Überschreitung: Eintrag und Inspektion" />
    <Leiste y={390} h={30}>Scheiben, Türen, Boden: Risse und Verriegelung prüfen</Leiste>
  </Bild>
)

const schutz = (
  <Bild title="Feuerwarnung, Zapfluft, Enteisung" h={420}>
    <path d="M60 90 C60 30 300 30 300 90 V140 C300 200 60 200 60 140 Z" fill={G} stroke={K} strokeWidth="3" /><Linie d="M80 90 C100 50 260 50 280 90 C300 160 80 180 80 110" c={P.red} w={4} dash="10 5" /><Label x={180} y={120} a="middle" b>Feuerschleife</Label><g transform="translate(360 60)"><rect width="46" height="100" rx="18" fill={P.red} stroke={K} strokeWidth="2.5" /><path d="M23 0 V-20 H-40" fill="none" stroke={K} strokeWidth="5" /></g><Label x={383} y={192} a="middle" b s={13}>Löschflasche</Label>
    <Karte x={440} y={20} w={225} h={180} t="Rauch und Feuer" c={P.red} z={['Rauchmelder im', 'Gepäckraum', 'Warnung: Licht, Ton', 'Test vor dem Flug', 'Engine fire: Fuel', 'cock zu, Bottle', 'laut AFM']} />
    <Karte x={20} y={214} w={205} h={160} t="Bleed air" c={P.blue} z={['Heizung, Enteisung,', 'Belüftung', 'kostet Leistung', 'Leck: heiß, Warnung', 'Mischventil regelt', 'Temperatur']} />
    <Karte x={238} y={214} w={205} h={160} t="Blattheizung" c={P.ochre} z={['elektrische Matten', 'zyklisch geschaltet,', 'symmetrisch', 'hoher Strombedarf', 'nur mit Zulassung', 'für Vereisung']} />
    <Karte x={456} y={214} w={204} h={160} t="Sicht, Fühler" c={P.moss} z={['Pitot-/Static-', 'Heizung', 'Scheibenwischer,', 'Regenschutz', 'Vibrationsdämpfer,', 'variable Rotordrehzahl']} />
    <Leiste y={390} h={30}>CO-Melder: Heizung vom Abgas kann undicht sein</Leiste>
  </Bild>
)

const kraftstoff = (
  <Bild title="Kraftstoffanlage und Sorten" h={420}>
    {(['Tank', 'Boost Pump', 'Shut-off', 'Filter', 'Motor'] as const).map((t, i) => <g key={t}><Box x={14 + i * 134} y={36} w={110} t={t} c={i === 4 ? D : W} />{i < 4 && <Pfeil from={[127 + i * 134, 59]} to={[144 + i * 134, 59]} c={OEL} w={4} />}</g>)}
    <Tabelle x={20} y={104} w={640} cols={[14, 250, 370, 490, 626]} sum={false} rows={[['Sorte', 'Dichte kg/l', 'Flammpunkt', 'Gefriert', ''], ['AVGAS 100LL', '≈ 0,71', '≈ −40 °C', '< −58 °C', ''], ['JET A', '≈ 0,80', '≥ 38 °C', '≤ −40 °C', ''], ['JET A-1', '≈ 0,79', '≥ 38 °C', '≤ −47 °C', ''], ['JET B (wide cut)', '≈ 0,76', 'unter 0 °C', '≤ −50 °C', '']]} />
    <Karte x={20} y={254} w={205} h={122} t="Tanks" c={P.blue} z={['rigid, bladder,', 'integral', 'Belüftung, Sumpf,', 'Drain, Baffles']} />
    <Karte x={238} y={254} w={205} h={122} t="Förderung" c={P.ochre} z={['Schwerkraft oder', 'Pumpen', 'Crossfeed', 'unusable fuel']} />
    <Karte x={456} y={254} w={204} h={122} t="Anzeigen" c={P.red} z={['Menge, Low level,', 'Druck, Temperatur', 'Additiv gegen Eis', '(FSII)']} />
    <Leiste y={390} h={30}>Richtige Sorte, Wasser drainen, beim Tanken erden</Leiste>
  </Bild>
)

const fahrwerk = (
  <Bild title="Fahrwerk, Bremsen, Reifen, Schwimmer" h={420}>
    <path d="M60 80 C60 30 240 30 260 80 C260 120 60 130 60 80 Z" fill={G} stroke={K} strokeWidth="3" /><path d="M100 118 L90 160 M210 116 L220 160 M40 164 H270" stroke={K} strokeWidth="7" fill="none" /><Label x={155} y={194} a="middle" b>Kufen</Label>
    <path d="M400 40 V100" stroke={D} strokeWidth="22" /><path d="M400 96 V140" stroke={G} strokeWidth="12" /><circle cx="400" cy="160" r="30" fill={D} stroke={K} strokeWidth="5" /><circle cx="400" cy="160" r="10" fill={W} /><path d="M412 96 L440 118 L414 140" stroke={K} strokeWidth="5" fill="none" /><Label x={400} y={212} a="middle" b>Federbein (Oleo)</Label>
    <g transform="translate(520 60)"><circle cx="60" cy="60" r="56" fill={G} stroke={K} strokeWidth="3" /><path d="M60 4 A56 56 0 0 1 112 40 L90 50 A34 34 0 0 0 60 26 Z" fill={P.red} /><circle cx="60" cy="60" r="16" fill={W} stroke={K} /></g><Label x={580} y={212} a="middle" b>Scheibenbremse</Label>
    <Karte x={20} y={228} w={205} h={148} t="Notausfahren" c={P.ochre} z={['Schwerkraft,', 'Stickstoff/Luft', 'oder mechanisch', 'Positionsanzeige', 'VLO / VLE']} />
    <Karte x={238} y={228} w={205} h={148} t="Reifen, Bremse" c={P.blue} z={['ply rating, creep', 'Schnitte, Flats', 'Thermal plugs', 'Stahl / Carbon', 'Parkbremse, Speicher']} />
    <Karte x={456} y={228} w={204} h={148} t="Notwasserung" c={P.red} z={['Schwimmer mit Gas', 'manuell oder', 'automatisch', 'IAS-Grenzen vor,', 'bei und nach Öffnen']} />
    <Leiste y={390} h={30}>Shimmy: Flattern des Rads, Dämpfer dagegen</Leiste>
  </Bild>
)

const klima = (
  <Bild title="Dampfkreis-Klimaanlage und Heizung" h={420}>
    <Box x={40} y={40} w={130} t="Verdichter" c={P.blue} /><Box x={460} y={40} w={150} t="Kondensator" c={P.red} /><Box x={460} y={170} w={150} t="Expansionsventil" /><Box x={40} y={170} w={130} t="Verdampfer" c={P.moss} />
    <Pfeil from={[172, 63]} to={[456, 63]} c={P.red} w={5} /><Pfeil from={[535, 88]} to={[535, 166]} c={P.red} w={5} /><Pfeil from={[456, 193]} to={[174, 193]} c={P.blue} w={5} /><Pfeil from={[105, 166]} to={[105, 90]} c={P.blue} w={5} />
    <Label x={314} y={52} a="middle" s={13}>Gas, hoher Druck, heiß</Label><Label x={314} y={216} a="middle" s={13}>kalt, niedriger Druck</Label><Label x={105} y={240} a="middle" b s={13}>kühlt Kabinenluft</Label><Label x={535} y={240} a="middle" b s={13}>gibt Wärme ab</Label>
    <Karte x={20} y={256} w={320} h={120} t="Bedienung, Fehler" c={P.blue} z={['Temperaturregler, Gebläse, Ventile', 'Antrieb: Getriebe oder elektrisch', 'Kältemittel-Leck: keine Kühlung', 'kostet Triebwerksleistung']} />
    <Karte x={350} y={256} w={310} h={120} t="Heizung" c={P.ochre} z={['Zapfluft (Turbine), Wärmetauscher', 'am Abgas oder Brennerheizung', 'Gefahr: CO, Überhitzung']} />
    <Leiste y={390} h={30}>Zweck: Temperatur, Lüftung, Entfeuchtung, klare Scheiben</Leiste>
  </Bild>
)

const koepfe = (
  <Bild title="Vier Rotorkopf-Bauarten" h={420}>
    {(['halbstarr', 'gelenkig', 'gelenklos', 'lagerlos'] as const).map((t, i) => <g key={t} transform={`translate(${14 + i * 168} 20)`}><path d="M76 40 V150" stroke={K} strokeWidth="10" /><path d={i === 2 || i === 3 ? 'M4 50 Q40 38 76 40 Q112 38 148 50' : 'M4 44 H148'} stroke={D} strokeWidth="9" fill="none" />{i === 0 && <circle cx="76" cy="42" r="9" fill={P.red} stroke={K} />}{i === 1 && [50, 102, 34, 118].map((x, j) => <circle key={x} cx={x} cy="44" r="7" fill={j < 2 ? P.red : P.ochre} stroke={K} />)}{i === 2 && [40, 112].map(x => <rect key={x} x={x - 8} y="34" width="16" height="16" fill={P.blue} stroke={K} />)}{i === 3 && [44, 108].map(x => <rect key={x} x={x - 20} y="38" width="40" height="8" fill={P.moss} stroke={K} />)}<Label x={76} y={174} a="middle" b>{t}</Label></g>)}
    <Karte x={14} y={206} w={160} h={170} t="Teetering" c={P.red} z={['2 Blätter,', 'gemeinsames', 'Schlaggelenk', 'kein negatives g', '(Mast bumping)']} />
    <Karte x={182} y={206} w={160} h={170} t="Articulated" c={P.ochre} z={['Schlag-, Schwenk-,', 'Blattverstell-', 'gelenk', 'Dämpfer für', 'Lead/Lag']} />
    <Karte x={350} y={206} w={160} h={170} t="Hingeless" c={P.blue} z={['Schlagen und', 'Schwenken durch', 'Biegung, Lager', 'für Blattwinkel', 'direkt, agil']} />
    <Karte x={518} y={206} w={148} h={170} t="Bearingless" c={P.moss} z={['Flexbeam', 'übernimmt alle', 'drei Bewegungen', 'wenig Wartung', 'Composite']} />
    <Leiste y={390} h={30}>Andere Anordnungen: Tandem, koaxial, nebeneinander</Leiste>
  </Bild>
)

const vibration = (
  <Bild title="Vibrationen: Frequenz und Richtung" h={420}>
    <Tabelle x={20} y={20} w={640} cols={[14, 300, 470, 626]} sum={false} rows={[['Ursache', 'Frequenz', 'Richtung', ''], ['Blatt nicht in Spur', '1 / rev', 'vertikal', ''], ['Unwucht Hauptrotor', '1 / rev', 'seitlich', ''], ['intakter Rotor, N Blätter', 'N / rev', 'v. a. vertikal', ''], ['Heckrotor, Antrieb', 'hoch', 'Pedale, Zelle', '']]} />
    <Linie d="M30 220 q40 -50 80 0 t80 0 t80 0" c={P.red} w={4} /><Label x={150} y={262} a="middle" b s={13}>niederfrequent: Rotor</Label><Linie d="M390 220 q10 -30 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" c={P.blue} w={3} /><Label x={510} y={262} a="middle" b s={13}>hochfrequent: Heck, Triebwerk</Label>
    <Karte x={20} y={280} w={320} h={98} t="Abhilfe" c={P.moss} z={['Tracking und Balancing', 'Dämpfer, Getriebeaufhängung', 'aktive Systeme: Sensoren + Aktuatoren']} />
    <Karte x={350} y={280} w={310} h={98} t="Gefahr" c={P.red} z={['Ermüdung, Resonanz in anderen Teilen', 'neue Vibration: Ursache klären', 'Messung in 3 Ebenen']} />
    <Leiste y={390} h={30}>Plötzlich starke Vibration: landen, nicht weiterfliegen</Leiste>
  </Bild>
)

export const sysBilder: Record<string, ReactNode> = { sys_pascal: pascal, sys_hydraulik: hydraulik, sys_strom: strom, sys_logik: logik, sys_batterie: batterie, sys_verteilung: verteilung, sys_motor: motor, sys_kolben: kolbenbasis, sys_klopfen: klopfen, sys_schmier: schmier, sys_vergaser: vergaser, sys_zuendung: zuendung, sys_turbine: turbine, sys_verdichter: verdichter, sys_fadec: fadec, sys_einlass: einlass, sys_rotor: rotor, sys_getriebe: getriebe, sys_zelle: zelle, sys_schutz: schutz, sys_kraftstoff: kraftstoff, sys_fahrwerk: fahrwerk, sys_klima: klima, sys_koepfe: koepfe, sys_vibration: vibration }
