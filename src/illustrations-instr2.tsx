// Grafiken zur Ergänzung Instrumente und Avionik (022).
import type { ReactNode } from 'react'
import { Bild, HeliSeite, Label, Leiste, Linie, P, Pfeil, polar, Tafel } from './illustrations-basis'

const punkt = (cx: number, cy: number, r: number, deg: number) => polar(cx, cy, r, deg).split(' ').map(Number)
const K = P.ink, W = P.white, D = '#24384c', G = '#b9c2c9'
const Box = ({ x, y, w, h = 46, t, c = W }: { x: number; y: number; w: number; h?: number; t: string; c?: string }) => <g><rect x={x} y={y} width={w} height={h} rx="8" fill={c} stroke={K} strokeWidth="2.5" /><Label x={x + w / 2} y={y + h / 2 + 5} a="middle" b s={13}>{t}</Label></g>
const Uhr = ({ x, y, r, z, t, a }: { x: number; y: number; r: number; z?: string[]; t: string; a: number }) => <g><circle cx={x} cy={y} r={r + 8} fill={G} stroke={K} strokeWidth="3" /><circle cx={x} cy={y} r={r} fill={D} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${polar(x, y, r - 3, i * 30)} L${polar(x, y, r - 11, i * 30)}`} stroke={W} strokeWidth="2" />)}{z?.map((s, i) => <Label key={s} x={punkt(x, y, r - 24, i * (360 / z.length))[0]} y={punkt(x, y, r - 24, i * (360 / z.length))[1] + 5} a="middle" c={W} s={13}>{s}</Label>)}<path d={`M${x} ${y} L${polar(x, y, r - 14, a)}`} stroke={W} strokeWidth="5" strokeLinecap="round" /><circle cx={x} cy={y} r="5" fill={W} /><Label x={x} y={y + r / 2 + 6} a="middle" c="#ffd24a" b s={13}>{t}</Label></g>

const sensoren = (
  <Bild title="Druck- und Temperaturmessung: Bourdonrohr, Druckdose, Thermoelement">
    <path d="M70 230 V180 C70 90 110 60 170 66 C210 72 230 100 226 134" fill="none" stroke={P.ochre} strokeWidth="24" /><path d="M70 230 V180 C70 90 110 60 170 66 C210 72 230 100 226 134" fill="none" stroke={W} strokeWidth="8" /><path d="M226 134 L150 180 L130 110" fill="none" stroke={K} strokeWidth="3" /><Pfeil from={[70, 262]} to={[70, 232]} c={P.red} w={5} />
    {[0, 1, 2].map(i => <ellipse key={i} cx="340" cy={90 + i * 34} rx="62" ry="18" fill={G} stroke={K} strokeWidth="3" />)}<path d="M340 176 V222" stroke={K} strokeWidth="6" /><Pfeil from={[340, 262]} to={[340, 226]} c={P.red} w={5} />
    <path d="M460 90 H560 L620 150" fill="none" stroke={P.red} strokeWidth="7" /><path d="M460 210 H560 L620 150" fill="none" stroke={P.blue} strokeWidth="7" /><circle cx="620" cy="150" r="12" fill={P.ochre} stroke={K} strokeWidth="3" /><Box x={420} y={126} w={90} h={48} t="mV-Anzeige" /><path d="M465 126 V90 M465 174 V210" stroke={K} strokeWidth="3" />
    <Label x={140} y={40} a="middle" b>Bourdonrohr</Label><Label x={340} y={40} a="middle" b>Druckdosen</Label><Label x={550} y={40} a="middle" b>Thermoelement</Label><Label x={620} y={182} a="middle" s={13}>Messstelle</Label>
    <Tafel x={16} y={280} w={212} h={66} c={P.ochre} t="Öldruck, Hydraulik" u="hoher Druck" /><Tafel x={236} y={280} w={208} h={66} c={P.blue} t="Höhe, Ansaugdruck" u="kleine Drücke" /><Tafel x={452} y={280} w={212} h={66} c={P.red} t="TOT / EGT / CHT" u="eigene Spannung, heiß" />
  </Bild>
)

const kraftstoff = (
  <Bild title="Kraftstoffmessung: Schwimmergeber, kapazitive Sonde und Durchflussmesser">
    <rect x="20" y="60" width="200" height="190" rx="12" fill={W} stroke={K} strokeWidth="3" /><rect x="23" y="140" width="194" height="107" fill="#e8c069" /><path d="M200 90 L100 140" stroke={K} strokeWidth="5" /><ellipse cx="96" cy="142" rx="26" ry="14" fill={P.red} stroke={K} strokeWidth="3" />
    <rect x="240" y="60" width="200" height="190" rx="12" fill={W} stroke={K} strokeWidth="3" /><rect x="243" y="140" width="194" height="107" fill="#e8c069" /><rect x="300" y="50" width="16" height="190" fill={G} stroke={K} strokeWidth="2" /><rect x="360" y="50" width="16" height="190" fill={G} stroke={K} strokeWidth="2" />
    <path d="M460 150 H660" stroke="#e8c069" strokeWidth="54" /><path d="M460 123 H660 M460 177 H660" stroke={K} strokeWidth="3" /><g transform="translate(560 150)">{[0, 60, 120, 180, 240, 300].map(a => <path key={a} d={`M0 0 L${polar(0, 0, 24, a)}`} stroke={K} strokeWidth="6" />)}<circle r="6" fill={K} /></g><path d="M560 123 V80" stroke={K} strokeWidth="3" /><Box x={515} y={56} w={90} h={34} t="Impulse" />
    <Label x={120} y={36} a="middle" b>Schwimmer</Label><Label x={340} y={36} a="middle" b>Kapazitiv</Label><Label x={560} y={36} a="middle" b>Durchfluss</Label>
    <Tafel x={20} y={270} w={200} h={70} c={P.red} t="misst Volumenhöhe" u="lageabhängig" /><Tafel x={240} y={270} w={200} h={70} c={P.blue} t="kann Masse liefern" u="Dielektrikum" /><Tafel x={460} y={270} w={200} h={70} c={P.moss} t="Liter oder kg je h" u="Verbrauch, Restzeit" />
    <Label x={340} y={370} a="middle" s={14}>1 l Jet A-1 wiegt etwa 0,8 kg, Avgas etwa 0,72 kg.</Label>
  </Bild>
)

const drehzahl = (
  <Bild title="Drehzahlgeber, Doppelanzeige und Drehmomentmessung">
    <g transform="translate(110 150)">{Array.from({ length: 16 }, (_, i) => <rect key={i} x="-6" y="-74" width="12" height="20" fill={G} stroke={K} strokeWidth="2" transform={`rotate(${i * 22.5})`} />)}<circle r="56" fill={G} stroke={K} strokeWidth="3" /><circle r="10" fill={K} /></g><rect x="96" y="30" width="28" height="42" fill={P.ochre} stroke={K} strokeWidth="3" />
    <Uhr x={340} y={140} r={80} z={['0', '30', '60', '90']} t="NR / Nf %" a={300} /><path d="M340 140 L390 90" stroke="#ffd24a" strokeWidth="4" />
    <rect x="450" y="122" width="210" height="36" fill={G} stroke={K} strokeWidth="3" /><path d="M470 122 C520 128 590 152 640 158" fill="none" stroke={P.red} strokeWidth="4" strokeDasharray="7 5" />{[470, 640].map(x => <rect key={x} x={x - 7} y="92" width="14" height="96" fill={D} />)}
    <Label x={110} y={262} a="middle" b>Impulsgeber</Label><Label x={340} y={262} a="middle" b>Doppelanzeige</Label><Label x={555} y={262} a="middle" b>Torsionswelle</Label><Label x={555} y={214} a="middle" s={13}>Verdrehung ∼ Drehmoment</Label>
    <Tafel x={20} y={290} w={320} h={66} c={P.blue} t="Leistung = Drehmoment × Winkelgeschw." u="P = M · 2π · n" /><Tafel x={350} y={290} w={310} h={66} c={P.ochre} t="Auch mit Öldruck" u="Schrägverzahnung drückt auf Kolben" />
  </Bild>
)

const luftdaten = (
  <Bild title="Pitot-Statik-System und Temperaturfühler am Hubschrauber">
    <HeliSeite x={340} y={110} s={0.8} />
    <path d="M40 180 H170 M140 210 V250 H300" fill="none" stroke={P.red} strokeWidth="4" /><rect x="30" y="172" width="70" height="16" rx="8" fill={G} stroke={K} strokeWidth="3" /><Pfeil from={[2, 180]} to={[26, 180]} c={P.red} w={4} />
    <circle cx="330" cy="170" r="8" fill={W} stroke={P.blue} strokeWidth="4" /><path d="M330 178 V250" stroke={P.blue} strokeWidth="4" /><Box x={270} y={252} w={130} t="Instrumente / ADC" />
    <Label x={66} y={158} a="middle" b c={P.red}>Pitot (beheizt)</Label><Label x={344} y={212} b c={P.blue}>Statikport</Label><path d="M510 190 l40 30" stroke={K} strokeWidth="6" /><Label x={556} y={232} b>OAT / TAT</Label>
    <Tafel x={20} y={310} w={320} h={60} c={P.red} t="Gesamtdruck" u="statisch + dynamisch" /><Tafel x={350} y={310} w={310} h={60} c={P.blue} t="Dynamischer Druck" u="q = ½ · ρ · v²" />
    <Label x={340} y={40} a="middle" b>SAT = echte Lufttemperatur, TAT = SAT + Stauerwärmung</Label>
  </Bild>
)

const hoehenmesser = (
  <Bild title="Innenleben des Höhenmessers und Anzeige">
    <rect x="20" y="40" width="300" height="230" rx="14" fill={W} stroke={K} strokeWidth="3" />{[0, 1, 2].map(i => <path key={i} d={`M60 ${100 + i * 34} q50 -22 100 0 q-50 22 -100 0z`} fill={G} stroke={K} strokeWidth="3" />)}<path d="M160 134 H230 L260 90" fill="none" stroke={K} strokeWidth="4" /><circle cx="260" cy="90" r="24" fill="none" stroke={K} strokeWidth="7" strokeDasharray="8 4" />
    <Pfeil from={[110, 300]} to={[110, 214]} c={P.blue} w={6} /><Label x={126} y={296} b c={P.blue} s={14}>statischer Druck</Label><Label x={110} y={72} a="middle" b s={14}>Aneroiddosen</Label>
    <Uhr x={490} y={150} r={100} z={['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']} t="ft × 100" a={120} /><rect x="520" y="140" width="56" height="22" fill={W} /><Label x={548} y={156} a="middle" b s={13}>1013</Label>
    <Tafel x={360} y={296} w={300} h={66} c={P.ochre} t="Fehler" u="Temperatur, Druck, Einbau, Nachlauf" />
  </Bild>
)

const vsi = (
  <Bild title="Variometer mit Druckdose, Drosseldüse und IVSI">
    <rect x="30" y="50" width="330" height="200" rx="16" fill="#e7efe9" stroke={K} strokeWidth="3" /><ellipse cx="150" cy="150" rx="80" ry="44" fill={G} stroke={K} strokeWidth="3" />
    <path d="M10 150 H70" stroke={P.blue} strokeWidth="10" /><path d="M36 150 V276 H300 V250" fill="none" stroke={P.blue} strokeWidth="10" /><path d="M280 266 h14 M306 266 h14 M280 286 h40" stroke={K} strokeWidth="4" />
    <Label x={150} y={155} a="middle" b s={13}>Dose: sofort</Label><Label x={290} y={90} a="middle" b s={13}>Gehäuse: verzögert</Label><Label x={300} y={308} a="middle" b s={13}>Drosseldüse</Label>
    <Uhr x={520} y={150} r={96} z={['0', '5', '10', '20', '', '20', '10', '5']} t="fpm" a={292} />
    <Tafel x={20} y={320} w={320} h={52} c={P.blue} t="Nachlauf einige Sekunden" u="" /><Tafel x={350} y={320} w={310} h={52} c={P.moss} t="IVSI: Beschleunigungsgeber" u="" />
  </Bild>
)

const fahrt = (
  <Bild title="Fahrtmesser eines Hubschraubers und die Kette IAS, CAS, EAS, TAS">
    <circle cx="160" cy="160" r="130" fill={D} stroke={G} strokeWidth="10" />{[20, 40, 60, 80, 100, 120, 140].map((v, i) => <Label key={v} x={punkt(160, 160, 92, 30 + i * 45)[0]} y={punkt(160, 160, 92, 30 + i * 45)[1] + 5} a="middle" c={W} b>{v}</Label>)}
    <path d={`M${polar(160, 160, 118, 30)} A118 118 0 1 1 ${polar(160, 160, 118, 270)}`} fill="none" stroke="#5fae5a" strokeWidth="12" /><path d={`M${polar(160, 160, 126, 290)} L${polar(160, 160, 104, 290)}`} stroke="#ff5a4d" strokeWidth="9" /><path d={`M160 160 L${polar(160, 160, 80, 180)}`} stroke={W} strokeWidth="6" /><Label x={160} y={212} a="middle" c="#ffd24a" b>KIAS</Label>
    {([['IAS', 'angezeigt'], ['CAS', '+ Einbau- und Instrumentenfehler'], ['EAS', '+ Kompressibilität'], ['TAS', '+ Luftdichte']] as const).map(([a, b], i) => <g key={a}><rect x="330" y={30 + i * 66} width="336" height="50" rx="8" fill={W} stroke={K} strokeWidth="2" /><Label x={346} y={62 + i * 66} b s={18}>{a}</Label><Label x={404} y={60 + i * 66} s={13}>{b}</Label></g>)}
    <Tafel x={20} y={308} w={320} h={60} c={P.red} t="Roter Strich: VNE" u="Werte aus dem Flughandbuch" /><Tafel x={350} y={308} w={310} h={60} c={P.ochre} t="Faustregel TAS" u="ca. 2 % mehr je 1000 ft" />
  </Bild>
)

const magnet = (
  <Bild title="Erdmagnetfeld mit Inklination, Deviation und Flux Valve">
    <circle cx="170" cy="170" r="92" fill="#9fc3d6" stroke={K} strokeWidth="3" /><path d="M150 82 L190 258" stroke={K} strokeDasharray="6 5" strokeWidth="2" />
    {[100, 126].map(r => <g key={r}><ellipse cx={170 - r / 2 - 10} cy="170" rx={r / 2 + 10} ry={r} fill="none" stroke={P.red} strokeWidth="2.5" /><ellipse cx={170 + r / 2 + 10} cy="170" rx={r / 2 + 10} ry={r} fill="none" stroke={P.red} strokeWidth="2.5" /></g>)}<Label x={170} y={175} a="middle" b>Erde</Label>
    <path d="M370 80 H640" stroke={K} strokeWidth="2.5" /><Pfeil from={[380, 80]} to={[560, 200]} c={P.red} w={6} /><Pfeil from={[380, 80]} to={[560, 80]} c={P.blue} w={5} /><Pfeil from={[560, 84]} to={[560, 196]} c={P.moss} w={5} /><Label x={470} y={66} a="middle" b c={P.blue}>H (richtet den Kompass)</Label><Label x={574} y={150} b c={P.moss}>Z</Label><Label x={372} y={160} b s={14} c={P.red}>Feldlinie</Label><Label x={480} y={112} s={13}>Inklination</Label>
    <g transform="translate(400 250)">{[0, 120, 240].map(a => <path key={a} d={`M0 0 L${polar(0, 0, 38, a)}`} stroke={P.ochre} strokeWidth="12" />)}<circle r="10" fill={K} /></g><Label x={450} y={246} b s={14}>Flux Valve</Label><Label x={450} y={264} s={13}>Messgeber im Heckausleger</Label>
    <Tafel x={20} y={312} w={320} h={60} c={P.red} t="Variation (Deklination)" u="geografisch zu magnetisch Nord" /><Tafel x={350} y={312} w={310} h={60} c={P.ochre} t="Deviation" u="Bordmagnetfelder, Tabelle" />
  </Bild>
)

const kreisel = (
  <Bild title="Kreisel: Raumstabilität und Präzession um 90 Grad">
    <ellipse cx="200" cy="170" rx="130" ry="130" fill="none" stroke={K} strokeWidth="6" /><ellipse cx="200" cy="170" rx="128" ry="50" fill="none" stroke={G} strokeWidth="9" /><ellipse cx="200" cy="170" rx="86" ry="34" fill={P.ochre} stroke={K} strokeWidth="3" /><path d="M200 40 V300" stroke={K} strokeWidth="5" />
    <Pfeil from={[320, 80]} to={[292, 130]} c={P.red} w={7} /><Pfeil from={[100, 210]} to={[180, 232]} c={P.moss} w={6} /><Pfeil from={[200, 38]} to={[136, 56]} c={P.blue} w={7} />
    <Label x={326} y={74} b c={P.red}>Kraft</Label><Label x={16} y={236} b c={P.moss}>Drehung</Label><Label x={8} y={26} b c={P.blue}>Wirkung 90° später</Label>
    <Tafel x={390} y={60} w={276} h={66} c={P.moss} t="Raumstabilität" u="hält die Achse im Raum" /><Tafel x={390} y={140} w={276} h={66} c={P.blue} t="Präzession" u="90° in Drehrichtung versetzt" /><Tafel x={390} y={220} w={276} h={66} c={P.red} t="Drift" u="Reibung und Erddrehung" />
    <Label x={340} y={350} a="middle" s={14}>Scheinbare Drift durch Erddrehung: 15° je Stunde × sin(Breite).</Label>
  </Bild>
)

const wende = (
  <Bild title="Turn Coordinator mit Libelle: koordiniert, Schieben und Schmieren">
    {([['Koordiniert', 0, 0], ['Kugel links', -20, -24], ['Kugel rechts', -20, 24]] as const).map(([t, a, b], i) => <g key={t} transform={`translate(${120 + i * 220} 130)`}><circle r="98" fill={D} stroke={G} strokeWidth="8" /><g transform={`rotate(${a})`}><path d="M-62 0 H62 M0 0 V-18" stroke={W} strokeWidth="6" /><circle r="11" fill={W} /></g>{[-20, 20, 0].map(d => <path key={d} d={`M${d < 0 ? -76 : d > 0 ? 76 : -86} ${d ? 28 : 0} h${d < 0 ? 12 : d > 0 ? -12 : 0}`} stroke={W} strokeWidth="4" />)}<path d="M-48 52 Q0 70 48 52" fill="none" stroke={W} strokeWidth="22" strokeLinecap="round" /><path d="M-12 50 v22 M12 50 v22" stroke={K} strokeWidth="2.5" /><circle cx={b} cy={b ? 58 : 61} r="10" fill={K} /><Label x={0} y={128} a="middle" b>{t}</Label></g>)}
    <Tafel x={20} y={290} w={320} h={66} c={P.blue} t="Standardkurve (rate one)" u="3°/s, 360° in 2 Minuten" /><Tafel x={350} y={290} w={310} h={66} c={P.ochre} t="Querneigung ungefähr" u="TAS(kt) / 10 + 7" />
  </Bild>
)

const horizont = (
  <Bild title="Künstlicher Horizont und Kurskreisel">
    <circle cx="180" cy="160" r="125" fill="#7fb2d9" stroke={G} strokeWidth="10" /><path d="M56 160 A124 124 0 0 0 304 160Z" fill="#8a6a45" /><path d="M58 160 H302" stroke={W} strokeWidth="4" />{[-60, -30, 30, 60].map(d => <path key={d} d={`M${180 - (60 - Math.abs(d) / 2)} ${160 + d} h${2 * (60 - Math.abs(d) / 2)}`} stroke={W} strokeWidth="3" />)}<path d="M100 160 h54 l26 18 26 -18 h54" fill="none" stroke="#ffd24a" strokeWidth="7" />
    <Uhr x={500} y={160} r={117} z={['N', '3', '6', 'E', '12', '15', 'S', '21', '24', 'W', '30', '33']} t="Kurskreisel" a={0} />
    <Tafel x={20} y={308} w={320} h={60} c={P.blue} t="Horizont: Kreiselachse lotrecht" u="Nick- und Rolllage" /><Tafel x={350} y={308} w={310} h={60} c={P.ochre} t="Alle 10 bis 15 min" u="mit dem Magnetkompass abgleichen" />
  </Bild>
)

const ahrs = (
  <Bild title="AHRS: Sensoren, Rechner und Anzeige">
    <Box x={20} y={40} w={190} h={60} t="3 Drehratensensoren" c="#dceaf0" /><Box x={20} y={120} w={190} h={60} t="3 Beschleunigungsmesser" c="#dceaf0" /><Box x={20} y={200} w={190} h={60} t="Magnetometer" c="#dceaf0" />
    {[70, 150, 230].map(y => <Pfeil key={y} from={[214, y]} to={[280, 150]} c={K} w={4} />)}<rect x="284" y="100" width="130" height="100" rx="10" fill={D} />{[0, 1, 2, 3].map(i => <path key={i} d={`M${300 + i * 32} 100 v-14 M${300 + i * 32} 200 v14`} stroke={K} strokeWidth="5" />)}<Label x={349} y={156} a="middle" c={W} b>AHRS</Label>
    <Pfeil from={[418, 150]} to={[478, 150]} c={K} w={5} /><rect x="482" y="80" width="180" height="140" rx="10" fill="#7fb2d9" stroke={K} strokeWidth="6" /><path d="M485 160 H659 V217 H485Z" fill="#8a6a45" /><path d="M530 150 h30 l12 10 12 -10 h30" fill="none" stroke="#ffd24a" strokeWidth="5" /><Label x={572} y={108} a="middle" b>PFD</Label>
    <Tafel x={20} y={290} w={320} h={66} c={P.moss} t="Keine drehenden Kreisel" u="Lage und Kurs aus Rechnung" /><Tafel x={350} y={290} w={310} h={66} c={P.red} t="INS / IRS" u="zusätzlich Position, braucht Alignment" />
  </Bild>
)

const sas = (
  <Bild title="SAS mit Serienaktuator und Trimm mit Parallelaktuator in der Steuerstange">
    <path d="M60 250 L90 100" stroke={K} strokeWidth="12" strokeLinecap="round" /><circle cx="91" cy="92" r="16" fill={D} /><path d="M66 220 H250 M360 220 H560" stroke={K} strokeWidth="8" /><rect x="250" y="198" width="110" height="44" rx="10" fill={P.red} stroke={K} strokeWidth="3" /><Label x={305} y={225} a="middle" c={W} b>SAS</Label>
    <path d="M560 250 L610 190 L560 130" fill="none" stroke={K} strokeWidth="6" /><ellipse cx="580" cy="110" rx="80" ry="14" fill={G} stroke={K} strokeWidth="3" /><path d="M150 220 V150" stroke={K} strokeWidth="6" /><rect x="112" y="106" width="96" height="44" rx="10" fill={P.blue} stroke={K} strokeWidth="3" /><Label x={160} y={133} a="middle" c={W} b>Trimm</Label>
    <Box x={260} y={60} w={140} t="Rechner + Sensoren" /><Pfeil from={[320, 110]} to={[310, 194]} c={K} w={3} /><Pfeil from={[256, 84]} to={[214, 116]} c={K} w={3} />
    <Label x={580} y={82} a="middle" b>Rotor</Label><Label x={60} y={280} b>Stick</Label>
    <Tafel x={20} y={300} w={320} h={70} c={P.red} t="Serie: schnell, kleiner Weg" u="Stick bewegt sich nicht" /><Tafel x={350} y={300} w={310} h={70} c={P.blue} t="Parallel: langsam, voller Weg" u="Stick bewegt sich mit" />
  </Bild>
)

const modi = (
  <Bild title="Autopilot-Bedienfeld eines Hubschraubers mit Achsen und Modi">
    <rect x="20" y="30" width="640" height="150" rx="14" fill={D} />{['AP1', 'AP2', 'ATT', 'HDG', 'NAV', 'APR', 'ALT', 'VS', 'IAS', 'HOV', 'GA', 'BC'].map((t, i) => <g key={t}><rect x={40 + (i % 6) * 102} y={48 + Math.floor(i / 6) * 64} width="88" height="48" rx="7" fill="#3c5266" stroke={W} strokeWidth="2" /><path d={`M${60 + (i % 6) * 102} ${56 + Math.floor(i / 6) * 64} h48`} stroke={[0, 2, 3, 6].includes(i) ? '#5fdc6a' : '#6d7f8e'} strokeWidth="5" /><Label x={84 + (i % 6) * 102} y={85 + Math.floor(i / 6) * 64} a="middle" c={W} b>{t}</Label></g>)}
    <Tafel x={20} y={200} w={320} h={66} c={P.blue} t="Grundmodus" u="Lage halten (ATT)" /><Tafel x={350} y={200} w={310} h={66} c={P.moss} t="Obere Modi" u="führen Kurs, Höhe, Fahrt" /><Tafel x={20} y={280} w={320} h={66} c={P.ochre} t="3 Achsen" u="Nicken, Rollen, Gieren" /><Tafel x={350} y={280} w={310} h={66} c={P.red} t="4. Achse" u="Kollektiv" />
  </Bild>
)

const fms = (
  <Bild title="FMS-Bedieneinheit (CDU) mit Scratchpad und Datenlink">
    <rect x="30" y="20" width="270" height="340" rx="16" fill="#6f7d88" stroke={K} strokeWidth="3" /><rect x="50" y="40" width="230" height="150" rx="6" fill="#0d1b12" />{['ACT RTE     1/2', 'LOAV > LOWG', 'ALT 4500', 'ETE 0:52', '[ LOWL_ ]'].map((t, i) => <Label key={t} x={62} y={68 + i * 27} c={i === 4 ? '#ffd24a' : '#7dffa0'} s={15}>{t}</Label>)}
    {Array.from({ length: 30 }, (_, i) => <rect key={i} x={52 + (i % 6) * 39} y={204 + Math.floor(i / 6) * 29} width="31" height="22" rx="4" fill={D} />)}<Label x={312} y={180} b s={14}>Scratchpad</Label><Pfeil from={[312, 176]} to={[282, 176]} c={P.red} w={3} />
    <Tafel x={420} y={40} w={246} h={70} c={P.blue} t="Datenbank" u="AIRAC, alle 28 Tage" /><Tafel x={420} y={126} w={246} h={70} c={P.moss} t="Positionsquellen" u="GNSS, DME, VOR, INS" /><Tafel x={420} y={212} w={246} h={70} c={P.ochre} t="Datenlink" u="Text statt Sprechfunk" /><Tafel x={420} y={298} w={246} h={62} c={P.red} t="Eingaben prüfen" u="Route gegen Karte" />
  </Bild>
)

const alarme = (
  <Bild title="Master Warning, Master Caution, Warntafel und Radarhöhenmesser">
    <rect x="20" y="30" width="150" height="80" rx="10" fill="#d93a2b" stroke={K} strokeWidth="4" /><Label x={95} y={66} a="middle" c={W} b>MASTER</Label><Label x={95} y={90} a="middle" c={W} b>WARNING</Label><rect x="190" y="30" width="150" height="80" rx="10" fill="#f0a81e" stroke={K} strokeWidth="4" /><Label x={265} y={66} a="middle" b>MASTER</Label><Label x={265} y={90} a="middle" b>CAUTION</Label>
    <rect x="20" y="130" width="320" height="140" rx="8" fill={D} />{['ENG OUT', 'ROTOR RPM', 'XMSN OIL P', 'FUEL LOW', 'HYD', 'GEN FAIL'].map((t, i) => <g key={t}><rect x={30 + (i % 2) * 155} y={140 + Math.floor(i / 2) * 42} width="145" height="34" fill={i < 3 ? '#d93a2b' : '#f0a81e'} /><Label x={102 + (i % 2) * 155} y={162 + Math.floor(i / 2) * 42} a="middle" b s={13} c={i < 3 ? W : K}>{t}</Label></g>)}
    <rect x="360" y="30" width="300" height="240" rx="10" fill="#dceaf0" /><HeliSeite x={520} y={100} s={0.5} /><path d="M360 240 Q450 220 520 250 T660 232 V270 H360Z" fill={P.moss} />{[20, 36, 52].map(r => <path key={r} d={`M${520 - r} ${140 + r} Q520 ${156 + r} ${520 + r} ${140 + r}`} fill="none" stroke={P.red} strokeWidth="3" />)}<Label x={650} y={60} a="end" b>Radarhöhe AGL</Label>
    <Tafel x={20} y={290} w={320} h={70} c={P.red} t="Rot: sofort handeln" u="Gelb: beachten, bald handeln" /><Tafel x={360} y={290} w={300} h={70} c={P.blue} t="Radio Altimeter" u="bis etwa 2500 ft über Grund" />
  </Bild>
)

const taws = (
  <Bild title="HTAWS-Geländedarstellung und ACAS mit TA und RA">
    <rect x="20" y="30" width="300" height="240" rx="10" fill="#0d1b12" />{([[80, 100, 46, '#d93a2b'], [230, 90, 54, '#f0d01e'], [250, 200, 40, '#2f8f4a'], [70, 210, 34, '#f0d01e']] as const).map(([x, y, r, c]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={c} opacity=".85" />)}<path d="M170 230 l-12 24 12 -7 12 7z" fill={W} /><Label x={170} y={54} a="middle" c={W} b>TERRAIN</Label>
    <rect x="360" y="30" width="300" height="240" rx="10" fill={D} />{[46, 92].map(r => <circle key={r} cx="510" cy="160" r={r} fill="none" stroke="#6d7f8e" strokeDasharray="5 6" strokeWidth="2" />)}<path d="M510 146 l-12 26 12 -8 12 8z" fill={W} /><path d="M430 110 l12 -12 12 12 -12 12z" fill="none" stroke={W} strokeWidth="3" /><circle cx="562" cy="106" r="11" fill="#f0a81e" /><rect x="556" y="196" width="22" height="22" fill="#d93a2b" /><Label x={576} y={94} c={W} s={13}>TA</Label><Label x={588} y={212} c={W} s={13}>RA</Label>
    <Tafel x={20} y={290} w={320} h={70} c={P.ochre} t="HTAWS" u="Position + Geländedatenbank" /><Tafel x={360} y={290} w={300} h={70} c={P.red} t="ACAS II: TA und RA" u="braucht Transponder beim anderen" />
  </Bild>
)

const efis = (
  <Bild title="Glascockpit: PFD, ND, Triebwerksanzeige mit First Limit Indicator">
    <rect x="12" y="30" width="220" height="220" rx="10" fill="#7fb2d9" stroke={K} strokeWidth="6" /><path d="M15 140 H229 V247 H15Z" fill="#8a6a45" />{[24, 190].map(x => <rect key={x} x={x} y="60" width="30" height="160" fill={D} opacity=".75" />)}<path d="M90 140 h20 l12 10 12 -10 h20" fill="none" stroke="#ffd24a" strokeWidth="5" />
    <rect x="240" y="30" width="200" height="220" rx="10" fill={D} stroke={K} strokeWidth="6" /><circle cx="340" cy="170" r="70" fill="none" stroke={W} strokeWidth="2" /><path d="M340 210 L340 140 L390 80" fill="none" stroke="#e070ff" strokeWidth="4" /><path d="M340 160 l-9 20 9 -6 9 6z" fill={W} />
    <rect x="448" y="30" width="220" height="220" rx="10" fill={D} stroke={K} strokeWidth="6" /><path d={`M${polar(558, 160, 80, 270)} A80 80 0 1 1 ${polar(558, 160, 80, 60)}`} fill="none" stroke="#5fdc6a" strokeWidth="14" /><path d={`M${polar(558, 160, 80, 60)} A80 80 0 0 1 ${polar(558, 160, 80, 90)}`} fill="none" stroke="#d93a2b" strokeWidth="14" /><path d={`M558 160 L${polar(558, 160, 66, 350)}`} stroke={W} strokeWidth="5" /><Label x={558} y={200} a="middle" c={W} b>FLI 8.2</Label>
    <Label x={122} y={274} a="middle" b>PFD</Label><Label x={340} y={274} a="middle" b>ND</Label><Label x={558} y={274} a="middle" b>Triebwerk</Label>
    <Tafel x={20} y={290} w={320} h={70} c={P.moss} t="Standby-Instrumente" u="eigene Stromversorgung" /><Tafel x={350} y={290} w={310} h={70} c={P.ochre} t="FLI" u="zeigt die zuerst erreichte Grenze" />
  </Bild>
)

const rekorder = (
  <Bild title="Flugschreiber, Sprachrekorder und Datenbus">
    <rect x="30" y="60" width="230" height="110" rx="20" fill="#f07a1e" stroke={K} strokeWidth="4" /><path d="M60 60 v110 M230 60 v110" stroke={W} strokeWidth="10" /><Label x={145} y={110} a="middle" b>FLIGHT RECORDER</Label><Label x={145} y={134} a="middle" s={13}>DO NOT OPEN</Label>
    <path d="M320 120 H660" stroke={K} strokeWidth="8" />{['Sensoren', 'Rechner', 'Anzeige'].map((t, i) => <g key={t}><path d={`M${360 + i * 120} 120 V180`} stroke={K} strokeWidth="4" /><Box x={310 + i * 120} y={180} w={100} t={t} /></g>)}<Label x={490} y={96} a="middle" b>Datenbus (z. B. ARINC 429)</Label>
    <Tafel x={20} y={256} w={212} h={70} c={P.red} t="CVR" u="Cockpitgeräusche, Funk" /><Tafel x={236} y={256} w={208} h={70} c={P.ochre} t="FDR" u="Flugparameter" /><Tafel x={452} y={256} w={212} h={70} c={P.blue} t="HFDM / HOMP" u="Daten zur Vorbeugung" />
    <Leiste>Orange für gutes Auffinden</Leiste>
  </Bild>
)

export const instr2Bilder: Record<string, ReactNode> = { in_sens: sensoren, in_fuel: kraftstoff, in_rpm: drehzahl, in_adata: luftdaten, in_alt: hoehenmesser, in_vsi: vsi, in_asi: fahrt, in_mag: magnet, in_gyro: kreisel, in_turn: wende, in_ai: horizont, in_ahrs: ahrs, in_sas: sas, in_ap: modi, in_fms: fms, in_warn: alarme, in_taws: taws, in_efis: efis, in_rec: rekorder }
