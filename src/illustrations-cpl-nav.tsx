// Grafiken Allgemeine Navigation (061).
import type { ReactNode } from 'react'
import { Bild, Bogen, HeliSeite, Label, Leiste, Linie, P, Pfeil, Tafel } from './illustrations-basis'
import { Karte, Tabelle } from './illustrations-cpl-basis'

const K = P.ink, W = P.white, SEE = '#9fc3d6', LAND = '#b7c890', G = '#b9c2c9'
const Globus = ({ x, y, r, children }: { x: number; y: number; r: number; children?: ReactNode }) => <g transform={`translate(${x} ${y})`}><circle r={r} fill={SEE} stroke={K} strokeWidth="3" />{children}</g>
const Breiten = ({ r }: { r: number }) => <g fill="none" stroke={W} strokeWidth="1.5">{[-60, -30, 30, 60].map(b => { const y = -r * Math.sin(b * Math.PI / 180), w = r * Math.cos(b * Math.PI / 180); return <path key={b} d={`M${-w} ${y} Q0 ${y + w * 0.16} ${w} ${y}`} /> })}{[0.35, 0.72].map(f => <ellipse key={f} rx={r * f} ry={r} />)}<path d={`M0 ${-r} V${r}`} /></g>

const erde = (
  <Bild title="Gestalt und Drehung der Erde">
    <g transform="rotate(23.4 190 190)"><Globus x={190} y={190} r={120}><Breiten r={120} /><path d="M-120 0 Q0 22 120 0" fill="none" stroke={P.red} strokeWidth="3" /></Globus><path d="M190 34 V346" stroke={K} strokeWidth="3" /><Bogen x={190} y={58} r={26} a={250} b={110} c={P.ochre} w={4} /></g>
    <Linie d="M190 40 V130" dash="5 5" /><Label x={196} y={36} b c={P.ochre}>23,4°</Label>
    <Karte x={370} y={20} w={295} h={105} t="Form" c={P.blue} z={['Geoid: unregelmäßig (Schwerefeld)', 'Ellipsoid WGS-84 für Koordinaten', 'an den Polen abgeplattet']} />
    <Karte x={370} y={135} w={295} h={105} t="Umfang" c={P.moss} z={['rund 40 000 km', 'rund 21 600 NM', '(360° × 60 NM)']} />
    <Karte x={370} y={250} w={295} h={105} t="Neigung der Achse" c={P.ochre} z={['gegen die Ekliptik-Senkrechte', 'Jahreszeiten: Einstrahlung', 'und Tageslänge ändern sich']} />
  </Bild>
)

const position = (
  <Bild title="Geografische Breite und Länge">
    <Globus x={190} y={195} r={150}><Breiten r={150} /><path d="M-150 0 Q0 26 150 0" fill="none" stroke={P.red} strokeWidth="3" /><path d="M0 -150 V150" stroke={P.ochre} strokeWidth="4" /><circle cx="75" cy="-66" r="8" fill={P.red} stroke={W} strokeWidth="2" /><path d="M0 0 L75 -66 M0 0 H100" stroke={K} strokeWidth="2" /><path d="M46 0 A46 46 0 0 0 35 -30" fill="none" stroke={K} strokeWidth="3" /></Globus>
    <Label x={264} y={178} b s={14}>φ</Label><Label x={196} y={62} b c={P.ochre} s={13}>Nullmeridian</Label>
    <Tafel x={370} y={30} w={295} h={66} c={P.red} t="Breite 0° bis 90° N/S" u="Winkel zum Äquator" /><Tafel x={370} y={110} w={295} h={66} c={P.ochre} t="Länge 0° bis 180° E/W" u="Winkel zum Meridian von Greenwich" />
    <Tabelle x={370} y={200} w={295} cols={[14, 281]} sum={false} rows={[['Differenz berechnen', ''], ['gleiche Halbkugel', 'abziehen'], ['N und S bzw. E und W', 'addieren'], ['Länge über 180°', '360° − Summe']]} />
    <Label x={517} y={344} a="middle" s={13}>47°15′N − 12°40′S = 59°55′ dLat</Label>
  </Bild>
)

const nord = (
  <Bild title="Rechtweisender, missweisender und Kompasskurs">
    <Pfeil from={[200, 320]} to={[200, 40]} w={4} /><Pfeil from={[200, 320]} to={[288, 52]} c={P.red} w={4} /><Pfeil from={[200, 320]} to={[256, 56]} c={P.blue} w={4} />
    <Label x={196} y={30} a="end" b>TN (rechtweisend)</Label><Label x={296} y={50} b c={P.red}>MN</Label><Label x={250} y={44} b c={P.blue}>CN</Label>
    <Bogen x={200} y={320} r={150} a={0} b={18} c={P.red} w={3} /><Label x={214} y={196} b c={P.red} s={14}>VAR</Label><Bogen x={200} y={320} r={200} a={18} b={12} c={P.blue} w={3} /><Label x={206} y={108} b c={P.blue} s={14}>DEV</Label>
    <Tabelle x={390} y={60} w={275} cols={[14, 260]} sum={false} rows={[['Rechnung (Beispiel)', ''], ['True Heading', '095°'], ['VAR 4° E  (−)', '−4°'], ['Magnetic Heading', '091°'], ['DEV 1° W  (+)', '+1°'], ['Compass Heading', '092°']]} />
    <Label x={527} y={238} a="middle" b>Ost abziehen, West addieren</Label><Label x={527} y={262} a="middle" s={13}>(von True nach Compass)</Label>
    <Leiste>VAR ändert sich mit Ort und Zeit, DEV mit Steuerkurs und Ausrüstung</Leiste>
  </Bild>
)

const wind = (
  <Bild title="Querwind, Gegenwind, WCA und Drift">
    <circle cx="170" cy="190" r="140" fill={W} stroke={K} strokeWidth="2" /><Pfeil from={[170, 330]} to={[170, 52]} w={4} /><Label x={180} y={64} b s={14}>Kurs</Label>
    <Pfeil from={[282, 104]} to={[176, 186]} c={P.blue} w={5} /><Label x={272} y={94} b c={P.blue} s={14}>Wind 30 kt</Label><Linie d="M282 104 V190 H176" c={P.red} dash="6 5" /><Label x={230} y={212} a="middle" b c={P.red} s={13}>XWC</Label><Label x={288} y={152} b c={P.ochre} s={13}>HWC</Label>
    <Tabelle x={360} y={20} w={305} cols={[14, 120, 210, 292]} sum={false} rows={[['Winkel', '15°', '30°', '45°'], ['sin (MDR)', '0,25', '0,5', '0,7'], ['Winkel', '60°', '75°', '90°'], ['sin (MDR)', '0,9', '1,0', '1,0']]} />
    <Karte x={360} y={146} w={305} h={130} t="Faustformeln" c={P.moss} z={['XWC = W × sin α · HWC = W × cos α', 'Speed Factor SF = TAS / 60', 'WCA = XWC / SF', 'GS ≈ TAS − HWC (+ TWC)']} />
    <Label x={512} y={304} a="middle" s={14}>TAS 90 kt, XWC 15 kt:</Label><Label x={512} y={326} a="middle" b>SF 1,5 → WCA 10°</Label>
    <Leiste>In den Wind vorhalten (WCA); sonst wird man versetzt (Drift)</Leiste>
  </Bild>
)

const dreieck = (
  <Bild title="Winddreieck mit den drei Vektoren">
    <Pfeil from={[80, 280]} to={[520, 70]} w={5} /><Pfeil from={[80, 280]} to={[560, 220]} c={P.red} w={5} /><Pfeil from={[520, 70]} to={[560, 220]} c={P.blue} w={5} />
    <Label x={260} y={150} b>Heading / TAS (ein Pfeil)</Label><Label x={330} y={286} b c={P.red}>Track / GS (zwei Pfeile)</Label><Label x={552} y={120} b c={P.blue}>Wind (drei)</Label>
    <Bogen x={80} y={280} r={150} a={65} b={83} c={P.ochre} w={4} /><Label x={238} y={250} b c={P.ochre} s={14}>Drift</Label>
    <Tafel x={20} y={20} w={330} h={70} c={P.moss} t="4 von 6 Größen bekannt" u="→ die beiden anderen bestimmen" />
    <Leiste>Lösen: Navigationsrechner (Windseite) oder Kopfrechnen (MDR)</Leiste>
  </Bild>
)

const sechzig = (
  <Bild title="1-in-60-Regel: Kursfehler und Korrektur">
    <Linie d="M50 220 H620" w={4} dash="12 8" /><Linie d="M50 220 L300 160" c={P.red} w={4} /><Linie d="M300 160 L620 220" c={P.moss} w={4} /><Linie d="M300 160 L500 112" c={P.red} dash="5 5" />
    {[50, 300, 620].map((x, i) => <circle key={x} cx={x} cy={i === 1 ? 160 : 220} r="8" fill={W} stroke={K} strokeWidth="3" />)}
    <Pfeil from={[300, 218]} to={[300, 170]} c={P.ochre} w={3} both /><Label x={308} y={200} b c={P.ochre}>4 NM</Label>
    <Label x={175} y={246} a="middle" b>40 NM geflogen</Label><Label x={460} y={246} a="middle" b>60 NM noch</Label><Label x={50} y={246} a="middle" s={13}>A</Label><Label x={626} y={246} a="middle" s={13}>B</Label>
    <Tafel x={20} y={268} w={320} h={70} c={P.red} t="Track Error = 4/40 × 60 = 6°" u="damit parallel zum Sollkurs" /><Tafel x={350} y={268} w={310} h={70} c={P.moss} t="Closing Angle = 4/60 × 60 = 4°" u="zusätzlich bis zum Ziel B" />
    <Label x={340} y={60} a="middle" b s={20}>Korrektur: 6° + 4° = 10° zum Sollkurs zurück</Label>
    <Leiste>1° Fehler ergibt nach 60 NM etwa 1 NM Abweichung</Leiste>
  </Bild>
)

const distanz = (
  <Bild title="Entfernungen im Gradnetz">
    <Globus x={170} y={190} r={140}><Breiten r={140} /><path d="M0 -70 V20" stroke={P.red} strokeWidth="6" /><path d="M-70 -70 Q0 -57 70 -70" fill="none" stroke={P.ochre} strokeWidth="6" /></Globus>
    <Tafel x={330} y={20} w={335} h={66} c={P.red} t="Meridian: 1′ Breite = 1 NM" u="Nord-Süd-Strecke = dLat in Minuten" />
    <Tafel x={330} y={96} w={335} h={66} c={P.ochre} t="Breitenkreis: dLong′ × cos φ" u="bei 60° nur noch halb so lang" />
    <Tafel x={330} y={172} w={335} h={66} c={P.blue} t="Gegenmeridiane: über den Pol" u="(90° − φ1) + (90° − φ2), mal 60 NM" />
    <Tabelle x={330} y={250} w={335} cols={[14, 320]} sum={false} rows={[['1 NM', '1852 m = 6076 ft'], ['1 SM', '1609 m'], ['1 ft  ·  1 in', '0,3048 m · 2,54 cm']]} />
    <Leiste>NAM = NM × TAS / GS (bei Gegenwind mehr Luftmeilen)</Leiste>
  </Bild>
)

const speed = (
  <Bild title="Von CAS zu TAS, Mach und Groundspeed">
    {([[20, 'IAS', 'Anzeige', P.soft], [150, 'CAS', 'Einbaufehler', P.blue], [280, 'TAS', 'Dichte', P.ochre], [410, 'GS', 'Wind', P.red]] as const).map(([x, t, u, c], i) => <g key={t}><rect x={x} y="40" width="90" height="56" rx="10" fill={c} stroke={K} strokeWidth="2" /><Label x={x + 45} y={76} a="middle" b c={W} s={20}>{t}</Label>{i > 0 && <Pfeil from={[x - 38, 68]} to={[x - 4, 68]} w={3} />}{i > 0 && <Label x={x - 20} y={122} a="middle" s={13}>{u}</Label>}</g>)}
    <Karte x={520} y={20} w={145} h={110} t="Mach" c={P.moss} z={['M = TAS / a', 'a = 38,95 × √T', '(kt, T in K)']} />
    <Karte x={20} y={150} w={320} h={130} t="TAS-Faustregel" c={P.ochre} z={['CAS + 2 % je 1000 ft', '90 kt CAS in 5000 ft', '≈ 99 kt TAS', 'umgekehrt abziehen']} />
    <Karte x={350} y={150} w={310} h={130} t="Steigen und Sinken" c={P.blue} z={['bei konstanter CAS:', 'Steigen → TAS und M steigen', 'Sinken → TAS und M fallen', 'bei konstantem M: CAS fällt im Steigen']} />
    <Tafel x={20} y={298} w={640} h={62} c={P.red} t="GS = Strecke / Zeit" u="neue GS für eine Sollzeit = Reststrecke / Restzeit; mittlere GS aus zwei Fixen" />
  </Bild>
)

const profil = (
  <Bild title="Steig- und Sinkflugprofil mit Faustregeln" h={420}>
    <path d="M40 210 L220 60 H460 L640 210" fill="none" stroke={P.red} strokeWidth="5" /><Linie d="M20 214 H660" w={4} /><HeliSeite x={340} y={40} s={0.45} />
    <Linie d="M100 110 H200" c={P.blue} w={3} /><Label x={96} y={106} b c={P.blue} s={13}>Wind/TAS bei 2/3</Label><Linie d="M495 135 H595" c={P.moss} w={3} /><Label x={500} y={128} b c={P.moss} s={13}>bei 1/2</Label>
    <Tafel x={20} y={234} w={320} h={66} c={P.red} t="Gradient (°) = (ft / 100) / NM" u="Gradient (%) = (ft / 60) / NM" /><Tafel x={350} y={234} w={310} h={66} c={P.blue} t="ROD (ft/min) = % × GS (kt)" u="= Grad × GS (NM/min) × 100" />
    <Tafel x={20} y={312} w={320} h={66} c={P.moss} t="3°-Gleitweg: ROD ≈ 5 × GS" u="GS 80 kt → 400 ft/min" /><Tafel x={350} y={312} w={310} h={66} c={P.ochre} t="VS = GS × ft/NM / 60" u="Zeit = Höhe / Rate" />
    <Leiste>Vor dem Sinkflug die Position sicher bestimmen (Hindernisfreiheit)</Leiste>
  </Bild>
)

const gross = (
  <Bild title="Großkreis, Kleinkreis und Loxodrome">
    <Globus x={190} y={195} r={150}><Breiten r={150} /><path d="M-150 0 Q0 26 150 0" fill="none" stroke={W} strokeWidth="4" /><path d="M-112 -30 Q-10 -140 110 -50" fill="none" stroke={P.red} strokeWidth="5" /><path d="M-112 -30 Q0 -40 110 -50" fill="none" stroke={P.blue} strokeWidth="5" />{[[-112, -30], [110, -50]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="7" fill={K} />)}</Globus>
    <Tafel x={370} y={20} w={295} h={80} c={P.red} t="Großkreis (orthodrome)" u="Ebene durch den Erdmittelpunkt" /><Label x={384} y={88} s={13}>kürzeste Strecke, Kurs ändert sich</Label>
    <Tafel x={370} y={112} w={295} h={80} c={P.blue} t="Loxodrome (rhumb line)" u="konstanter Kurs zu allen Meridianen" /><Label x={384} y={180} s={13}>länger, liegt äquatorseitig</Label>
    <Karte x={370} y={206} w={295} h={150} t="Merken" c={P.moss} z={['Äquator, Meridiane: Großkreise', 'Breitenkreise: Kleinkreise', '(außer Äquator)', 'Scheitel (vertex): höchste Breite', 'Unterschied wächst mit φ und dLong']} />
  </Bild>
)

const konvergenz = (
  <Bild title="Meridiankonvergenz und Umrechnungswinkel">
    <path d="M200 20 L70 330 M200 20 L330 330" stroke={K} strokeWidth="2.5" /><Label x={62} y={348} s={13}>10° E</Label><Label x={314} y={348} s={13}>30° E</Label>
    <Linie d="M108 240 Q200 130 292 240" c={P.red} w={5} /><Linie d="M108 240 H292" c={P.blue} w={4} /><Bogen x={108} y={240} r={52} a={45} b={90} c={P.ochre} w={3} /><Label x={164} y={226} b c={P.ochre} s={13}>CA</Label><Label x={200} y={170} a="middle" b c={P.red}>Großkreis</Label><Label x={200} y={262} a="middle" b c={P.blue}>Loxodrome</Label>
    <Tafel x={370} y={30} w={295} h={70} c={P.red} t="Konvergenz = dLong × sin φm" u="φm: mittlere Breite" /><Tafel x={370} y={112} w={295} h={70} c={P.ochre} t="Conversion Angle = Konvergenz / 2" u="Winkel Großkreis ↔ Loxodrome" />
    <Tabelle x={370} y={204} w={295} cols={[14, 280]} sum={false} rows={[['Beispiel: dLong 20°, φm 30°', ''], ['Konvergenz', '10°'], ['Conversion Angle', '5°'], ['Loxodrome 090°: GK-Start', '085°']]} />
    <Label x={517} y={330} a="middle" s={13}>Nordhalbkugel, ostwärts: GK-Kurs nimmt zu</Label>
  </Bild>
)

const projektionen = (
  <Bild title="Mercator, Lambert und polarstereografische Karte" h={420}>
    <g transform="translate(20 20)"><rect width="200" height="190" fill={W} stroke={K} strokeWidth="2" />{[30, 70, 110, 150, 185].map(x => <path key={x} d={`M${x - 8} 0 V190`} stroke={G} />)}{[10, 55, 90, 120, 150, 185].map(y => <path key={y} d={`M0 ${y} H200`} stroke={G} />)}<Linie d="M20 160 L180 60" c={P.blue} w={4} /><Linie d="M20 160 Q70 40 180 60" c={P.red} w={4} /></g>
    <g transform="translate(240 20)"><rect width="200" height="190" fill={W} stroke={K} strokeWidth="2" />{[-60, -30, 0, 30, 60].map(x => <path key={x} d={`M${100 + x * 0.3} 10 L${100 + x * 1.4} 185`} stroke={G} />)}{[80, 125, 170].map(r => <path key={r} d={`M${100 - r * 0.5} ${r * 0.87 - 5} A${r} ${r} 0 0 0 ${100 + r * 0.5} ${r * 0.87 - 5}`} fill="none" stroke={G} />)}<Linie d="M40 120 L165 100" c={P.red} w={4} /></g>
    <g transform="translate(460 20)"><rect width="200" height="190" fill={W} stroke={K} strokeWidth="2" />{[35, 65, 92].map(r => <circle key={r} cx="100" cy="95" r={r} fill="none" stroke={G} />)}{[0, 30, 60, 90, 120, 150].map(a => <path key={a} d="M100 3 V187" stroke={G} transform={`rotate(${a} 100 95)`} />)}<circle cx="100" cy="95" r="5" fill={K} /><Linie d="M30 130 L170 120" c={P.red} w={4} /></g>
    <Karte x={20} y={226} w={200} h={150} t="Direct Mercator" c={P.blue} z={['Zylinder, winkeltreu', 'Loxodrome = Gerade', 'Großkreis polwärts krumm', 'Maßstab wächst mit 1/cos φ']} />
    <Karte x={240} y={226} w={200} h={150} t="Lambert" c={P.red} z={['Kegel, winkeltreu', '2 Standardparallelen', 'Gerade ≈ Großkreis', 'n = sin φ Ursprung']} />
    <Karte x={460} y={226} w={200} h={150} t="Polar stereografisch" c={P.moss} z={['azimutal, winkeltreu', 'Meridiane: Strahlen', 'Konvergenz = dLong', 'Maßstab wächst vom Pol']} />
    <Leiste>ICAO: winkeltreu, Gerade möglichst nahe am Großkreis</Leiste>
  </Bild>
)

const massstab = (
  <Bild title="Maßstab und Arbeiten auf der Karte">
    <rect x="20" y="20" width="390" height="240" fill="#e6ecd2" stroke={K} strokeWidth="2" /><path d="M20 180 C120 150 160 230 260 200 S380 120 410 140" fill="none" stroke={SEE} strokeWidth="8" />
    <circle cx="90" cy="90" r="26" fill="none" stroke={P.blue} strokeWidth="2.5" /><path d="M90 78 L100 96 H80 Z" fill={P.blue} /><Linie d="M90 90 L330 190" c={P.red} w={3} /><circle cx="90" cy="90" r="140" fill="none" stroke={P.ochre} strokeWidth="2" strokeDasharray="7 5" clipPath="inset(0)" /><circle cx="219" cy="144" r="7" fill={P.red} />
    <g transform="translate(240 236)">{[0, 1, 2, 3].map(i => <rect key={i} x={i * 36} width="36" height="8" fill={i % 2 ? W : K} stroke={K} />)}<Label x={0} y={-4} s={11}>0</Label><Label x={144} y={-4} a="end" s={11}>NM</Label></g>
    <Karte x={430} y={20} w={235} h={110} t="Maßstab" c={P.moss} z={['1 : 500 000', '1 cm = 5 km ≈ 2,7 NM', 'Kartenstrecke × Zahl']} />
    <Karte x={430} y={140} w={235} h={120} t="Fix einzeichnen" c={P.red} z={['VOR-Radial: magnetisch,', 'mit VAR der Station', 'DME: Kreisbogen', 'Entfernung = Slant Range']} />
    <Tafel x={20} y={278} w={640} h={62} c={P.blue} t="NDB: QTE = Magnetic Heading + Relative Bearing + VAR (Ost +)" u="vom Sender aus zeichnen: QTE ± 180°; bei großer Entfernung Konvergenz beachten" />
    <Leiste>Kurse am Meridian in Streckenmitte messen</Leiste>
  </Bild>
)

const zeit = (
  <Bild title="Ortszeit, UTC, Zonenzeit und Datumsgrenze" h={420}>
    <rect x="20" y="40" width="640" height="90" fill={SEE} stroke={K} strokeWidth="2" />{Array.from({ length: 13 }, (_, i) => <g key={i}><path d={`M${20 + i * 53.33} 40 V130`} stroke={W} /><Label x={20 + i * 53.33} y={148} a="middle" s={11}>{Math.abs(i * 30 - 180)}°{i < 6 ? 'W' : i > 6 ? 'E' : ''}</Label></g>)}
    <path d="M340 40 V130" stroke={P.red} strokeWidth="4" /><Label x={340} y={30} a="middle" b c={P.red}>Greenwich: UTC</Label><Label x={26} y={120} b s={13}>Datumsgrenze</Label><Pfeil from={[200, 85]} to={[80, 85]} w={3} /><Label x={180} y={76} a="middle" s={13}>− h</Label><Pfeil from={[480, 85]} to={[600, 85]} w={3} /><Label x={500} y={76} a="middle" s={13}>+ h</Label>
    <Tafel x={20} y={166} w={320} h={66} c={P.red} t="15° = 1 h · 1° = 4 min" u="UTC = LMT − Länge E / + Länge W" /><Tafel x={350} y={166} w={310} h={66} c={P.blue} t="Standard / Summer Time" u="gesetzliche Zeit: UTC + x (AIP)" />
    <Tafel x={20} y={244} w={320} h={66} c={P.ochre} t="Datumsgrenze" u="ostwärts: Datum −1, westwärts: +1" /><Tafel x={350} y={244} w={310} h={66} c={P.moss} t="Civil Twilight" u="Sonne bis 6° unter dem Horizont" />
    <Karte x={20} y={320} w={640} h={62} t="Sonnenaufgang und -untergang" c={P.soft} z={['abhängig von Datum, Breite und Höhe · schnellste Änderung: Tagundnachtgleiche']} />
  </Bild>
)

const sicht = (
  <Bild title="Sichtnavigation: gute Merkmale" h={420}>
    <rect width="680" height="210" fill="#cfd9ae" /><path d="M0 40 C100 30 150 90 230 80 C300 70 330 140 300 210 H0 Z" fill={LAND} /><ellipse cx="130" cy="130" rx="74" ry="44" fill={SEE} stroke={K} strokeWidth="2" />
    <path d="M230 0 C260 80 380 100 440 210" fill="none" stroke={K} strokeWidth="5" strokeDasharray="14 6" /><path d="M0 190 L680 60" stroke={P.ochre} strokeWidth="9" />
    <g fill="#c9715a" stroke={K}>{[[480, 100, 20, 16], [504, 92, 16, 22], [524, 106, 24, 14], [492, 122, 18, 16]].map(([x, y, w, h]) => <rect key={x} x={x} y={y} width={w} height={h} />)}</g><HeliSeite x={600} y={40} s={0.45} />
    <Karte x={15} y={222} w={210} h={150} t="gute Landmarke" c={P.moss} z={['groß und eindeutig', 'kontrastreich', 'See, Fluss, Autobahn,', 'Bahn, Stadt', 'auch im Winter sichtbar']} />
    <Karte x={235} y={222} w={210} h={150} t="unsicher" c={P.ochre} z={['Kurs und Zeit halten', 'vom letzten Fix koppeln', 'Merkmale Boden → Karte', 'Höhe gewinnen', 'FIS / Radar rufen']} />
    <Karte x={455} y={222} w={210} h={150} t="tief oder nachts" c={P.red} z={['kurzer Sichtbereich', 'Dunst, Blendung, Regen', 'nachts: Lichter von', 'Städten, Straßen,', 'Leuchtfeuern']} />
    <Leiste y={390} h={30}>Karte in Flugrichtung halten, von der Karte zum Boden vergleichen</Leiste>
  </Bild>
)

export const navBilder: Record<string, ReactNode> = { nav_erde: erde, nav_position: position, nav_nord: nord, nav_wind: wind, nav_dreieck: dreieck, nav_sechzig: sechzig, nav_distanz: distanz, nav_speed: speed, nav_profil: profil, nav_grosskreis: gross, nav_konvergenz: konvergenz, nav_projektion: projektionen, nav_massstab: massstab, nav_zeit: zeit, nav_sicht: sicht }
