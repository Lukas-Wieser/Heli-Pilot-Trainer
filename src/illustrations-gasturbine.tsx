// Grafiken zu Turbine (021 11) und Rotorblättern (021 17).
import type { ReactNode } from 'react'
import { Bild, HeliSeite, Label, Leiste, Linie, P, Pfeil, polar, Tafel } from './illustrations-basis'

const K = P.ink, W = P.white, METALL = '#b9c2c9', KALT = '#cfe0e4', HEISS = '#f6cabf'

const Radial = ({ x, y, r, n = 10, c = METALL }: { x: number; y: number; r: number; n?: number; c?: string }) => (
  <g><circle cx={x} cy={y} r={r} fill={c} stroke={K} strokeWidth="4" />{Array.from({ length: n }, (_, i) => <path key={i} d={`M${x} ${y} Q${polar(x, y, r * 0.6, i * 360 / n + 25)} ${polar(x, y, r - 4, i * 360 / n)}`} fill="none" stroke={K} strokeWidth="3" />)}<circle cx={x} cy={y} r={r / 5} fill={K} /></g>
)
const Stufe = ({ x, h, c = METALL }: { x: number; h: number; c?: string }) => <path d={`M${x} ${160 - h} q14 ${h / 2} 0 ${h} q14 ${h / 2} 0 ${h}`} stroke={c === METALL ? '#59666f' : c} strokeWidth="9" fill="none" strokeLinecap="round" />

const freiturbine = (
  <Bild title="Turboshaft mit freier Turbine: Gaserzeuger N1 und Arbeitsturbine N2 auf getrennten Wellen">
    <path d="M40 70 L250 110 H400 L520 90 V230 L400 210 H250 L40 250 Z" fill={KALT} stroke={K} strokeWidth="5" /><rect x="250" y="112" width="90" height="96" fill={HEISS} />
    <Linie d="M60 160 H385" w={12} c={P.blue} />{[[80, 76], [115, 66], [150, 57], [185, 50], [220, 46]].map(([x, h]) => <Stufe key={x} x={x} h={h} />)}
    <path d="M260 132 q35 -18 70 0 M260 188 q35 18 70 0" fill="none" stroke={P.red} strokeWidth="5" /><Stufe x={362} h={46} c={P.ochre} />
    <Linie d="M430 160 H600" w={12} c={P.red} /><Stufe x={428} h={56} c={P.red} /><Stufe x={466} h={62} c={P.red} />
    <rect x="598" y="130" width="60" height="60" rx="8" fill={W} stroke={K} strokeWidth="4" /><Label x={628} y={166} a="middle" b s={13}>Getr.</Label><Pfeil from={[530, 112]} to={[600, 70]} c={P.ochre} w={7} /><Label x={606} y={62} s={13}>Abgas</Label>
    <Label x={140} y={50} a="middle" b s={14}>Verdichter</Label><Label x={295} y={96} a="middle" b s={14}>Brennkammer</Label><Label x={372} y={240} a="middle" b s={13} c="#8a5a00">Gaserzeugerturbine</Label><Label x={470} y={76} a="middle" b s={13} c={P.red}>Arbeitsturbine</Label>
    <Tafel x={20} y={270} w={300} h={52} c={P.blue} t="N1 (Ng): Gaserzeuger" u="Verdichter und erste Turbine" />
    <Tafel x={360} y={270} w={300} h={52} c={P.red} t="N2 (Np): Arbeitsturbine" u="treibt Getriebe und Rotor" />
    <Label x={340} y={356} a="middle" s={14}>Keine mechanische Verbindung: keine Kupplung zum Anlassen nötig.</Label>
    <Leiste>Ansaugen, Verdichten, Verbrennen, Ausströmen: alles gleichzeitig</Leiste>
  </Bild>
)

const einlass = (
  <Bild title="Lufteinlass mit Gitter, Wirbelrohrfiltern und Barrierefilter gegen Fremdkörper">
    <Label x={115} y={30} a="middle" b>Gitter</Label><rect x="40" y="50" width="150" height="180" rx="10" fill={KALT} stroke={K} strokeWidth="4" />{[0, 1, 2, 3, 4, 5, 6].map(i => <path key={i} d={`M${52 + i * 21} 50 V230 M40 ${64 + i * 26} H190`} stroke="#59666f" strokeWidth="2.5" />)}
    <Label x={340} y={30} a="middle" b>Wirbelrohre</Label>{[0, 1, 2].map(i => <g key={i} transform={`translate(260 ${60 + i * 60})`}><rect width="160" height="46" rx="20" fill={W} stroke={K} strokeWidth="3" /><path d="M14 23 q14 -30 28 0 t28 0 t28 0" fill="none" stroke={P.blue} strokeWidth="3" /><Pfeil from={[110, 23]} to={[150, 23]} c={P.blue} w={4} /><circle cx="104" cy="8" r="3" fill={P.ochre} /><circle cx="116" cy="39" r="3" fill={P.ochre} /><circle cx="90" cy="40" r="3" fill={P.ochre} /></g>)}
    <Label x={565} y={30} a="middle" b>Barrierefilter</Label><path d={'M500 60 ' + Array.from({ length: 12 }, (_, i) => `L${i % 2 ? 640 : 600} ${74 + i * 14}`).join(' ')} fill="none" stroke={P.ochre} strokeWidth="6" />{[90, 130, 170, 210].map(y => <Pfeil key={y} from={[500, y]} to={[582, y]} c={P.blue} w={4} />)}
    <Tafel x={20} y={252} w={320} h={52} c={P.red} t="FOD: Fremdkörperschäden" u="Sand, Gras, Schnee, Eis, lose Teile" />
    <Tafel x={350} y={252} w={310} h={52} c={P.blue} t="Filter kosten etwas Leistung" u="Diagramm mit Filter verwenden" />
    <Label x={340} y={340} a="middle" s={14}>Vor dem Flug: Einlass auf Fremdkörper, Eis und Beschädigung prüfen.</Label>
    <Leiste>Ein verstopfter Einlass kann die Turbine in Minuten ersticken</Leiste>
  </Bild>
)

const verdichter = (
  <Bild title="Radialverdichter und Axialverdichter">
    <Label x={165} y={28} a="middle" b>Radial (centrifugal)</Label><Radial x={165} y={145} r={88} n={14} /><circle cx="165" cy="145" r="108" fill="none" stroke={P.blue} strokeWidth="6" strokeDasharray="18 10" />{[20, 140, 260].map(a => { const [x1, y1] = polar(165, 145, 40, a).split(' ').map(Number), [x2, y2] = polar(165, 145, 104, a + 30).split(' ').map(Number); return <Pfeil key={a} from={[x1, y1]} to={[x2, y2]} c={P.red} w={5} /> })}
    <Label x={510} y={28} a="middle" b>Axial</Label><path d="M370 65 L650 105 V185 L370 225 Z" fill={KALT} stroke={K} strokeWidth="4" />{[0, 1, 2, 3, 4].map(i => <g key={i}><path d={`M${395 + i * 52} ${74 + i * 7} V${216 - i * 7}`} stroke={K} strokeWidth="9" /><path d={`M${419 + i * 52} ${78 + i * 7} V${212 - i * 7}`} stroke={P.ochre} strokeWidth="5" /></g>)}<Pfeil from={[344, 145]} to={[388, 145]} c={P.blue} w={7} />
    <Tafel x={20} y={272} w={310} h={52} c={P.moss} t="Impeller und Diffusor" u="robust, hoher Druck je Stufe, FOD-fest" />
    <Tafel x={350} y={272} w={310} h={52} c={P.ochre} t="Rotor (dunkel) und Stator" u="viel Durchsatz, mehrere Stufen" />
    <Label x={340} y={356} a="middle" s={14}>Der Druck steigt, der Querschnitt des Axialverdichters wird kleiner.</Label>
    <Leiste>Diffusor und Statoren wandeln Geschwindigkeit in Druck</Leiste>
  </Bild>
)

const pumpen = (
  <Bild title="Verdichterkennfeld mit Pumpgrenze und Arbeitslinie">
    <rect x="70" y="30" width="360" height="290" fill={W} stroke={K} strokeWidth="2.5" />
    <path d="M90 260 C180 220 260 160 330 50" fill="none" stroke={P.red} strokeWidth="5" /><path d="M110 300 C220 260 320 200 400 100" fill="none" stroke={P.blue} strokeWidth="4" />
    {[0, 1, 2, 3].map(i => <path key={i} d={`M${130 + i * 62} ${236 - i * 48} q56 6 ${72 + i * 4} ${62 - i * 4}`} fill="none" stroke={P.soft} strokeWidth="2" strokeDasharray="6 5" />)}
    <Label x={130} y={120} b c={P.red} s={14}>Pumpgrenze</Label><Label x={130} y={140} c={P.red} s={13}>(surge line)</Label><Label x={300} y={240} b c={P.blue} s={14}>Arbeitslinie</Label><Label x={24} y={50} b s={13}>Druck-</Label><Label x={24} y={66} b s={13}>verh.</Label><Label x={430} y={342} a="end" b s={13}>Luftdurchsatz</Label>
    <Tafel x={448} y={36} w={222} h={66} c={P.red} t="Anzeichen" u="Knall, Vibration, TOT steigt" />
    <Tafel x={448} y={116} w={222} h={66} c={P.ochre} t="Ursachen" u="Störung, FOD, rasche Eingaben" />
    <Tafel x={448} y={196} w={222} h={66} c={P.blue} t="Gegenmittel" u="Abblasventil, Leitschaufeln" />
    <Label x={340} y={366} a="middle" s={13}>Strömungsabriss an den Schaufeln: compressor stall; im ganzen Verdichter: surge.</Label>
    <Leiste>Gashebel ruhig führen und Flughandbuch befolgen</Leiste>
  </Bild>
)

const brennkammer = (
  <Bild title="Brennkammer mit Primär- und Sekundärluft, Einspritzdüse, Zünder und Drallschaufeln">
    <path d="M70 70 H560 Q630 90 640 130 M70 250 H560 Q630 230 640 190" fill="none" stroke={K} strokeWidth="5" /><path d="M140 110 H500 Q570 120 600 140 M140 210 H500 Q570 200 600 180 M140 110 Q120 160 140 210" fill={HEISS} stroke={K} strokeWidth="4" strokeDasharray="34 10" />
    <path d="M190 160 C260 118 330 132 420 160 C330 188 260 202 190 160 Z" fill="#ffd24a" stroke={P.red} strokeWidth="4" />
    <Linie d="M80 160 H170" w={10} c={P.ochre} /><path d="M176 140 l20 40 M176 180 l20 -40" stroke={K} strokeWidth="4" /><path d="M250 250 V206" stroke={K} strokeWidth="10" /><path d="M244 204 l12 -14 -2 14 12 -6" stroke="#ffd24a" strokeWidth="4" fill="none" />
    <Pfeil from={[30, 130]} to={[134, 130]} c={P.blue} w={7} />{[250, 340, 430].map(x => <g key={x}><Pfeil from={[x, 82]} to={[x + 14, 124]} c={P.blue} w={5} /></g>)}<Pfeil from={[470, 238]} to={[484, 196]} c={P.blue} w={5} />
    <Label x={80} y={188} s={13} b>Kraftstoff</Label><Label x={270} y={266} s={13} b>Zünder</Label><Label x={300} y={52} a="middle" b s={14} c={P.blue}>Sekundärluft: kühlt Wand und Gas</Label><Label x={40} y={110} b s={13} c={P.blue}>Primärluft</Label>
    <Tafel x={20} y={288} w={310} h={52} c={P.red} t="Verbrennung läuft dauernd" u="Zünder nur zum Start / Wiederzünden" />
    <Tafel x={350} y={288} w={310} h={52} c={P.blue} t="Nur ein Teil der Luft verbrennt" u="der Rest (ca. 75 %) kühlt" />
    <Leiste>Flammabriss (flame-out) bei unterbrochener Luft oder Kraftstoff</Leiste>
  </Bild>
)

const turbinenstufe = (
  <Bild title="Turbinenstufe mit Leitschaufeln und Laufschaufeln, danach Abgasrohr">
    <rect x="20" y="30" width="180" height="270" rx="8" fill={HEISS} /><Label x={110} y={52} a="middle" b s={13}>heißes Gas</Label>
    {[0, 1, 2, 3, 4].map(i => <g key={i}><path d={`M210 ${60 + i * 50} q34 4 48 34 q-30 -12 -48 -34`} fill="#59666f" stroke={K} strokeWidth="2" /><path d={`M300 ${96 + i * 50} q4 -38 44 -44 q-16 16 -16 44 z`} fill={P.ochre} stroke={K} strokeWidth="2" /></g>)}
    {[90, 160, 230].map(y => <Pfeil key={y} from={[70, y]} to={[196, y]} c={P.red} w={6} />)}<Pfeil from={[356, 80]} to={[356, 250]} c={P.moss} w={6} />
    <path d="M380 90 L650 70 V260 L380 240 Z" fill="#e6e1d6" stroke={K} strokeWidth="4" />{[130, 165, 200].map(y => <Pfeil key={y} from={[400, y]} to={[610, y]} c={P.soft} w={6} />)}
    <Label x={232} y={322} a="middle" b s={13}>Stator (NGV)</Label><Label x={326} y={322} a="middle" b s={13}>Rotor</Label><Label x={515} y={322} a="middle" b s={13}>Abgasrohr (jet pipe)</Label>
    <Label x={340} y={350} a="middle" s={14}>Druck und Temperatur sinken, an der Welle entsteht Drehmoment.</Label><Label x={340} y={368} a="middle" s={13}>Turbinenschaufeln sind thermisch und durch Fliehkraft am höchsten belastet.</Label>
    <Leiste>Beim Hubschrauber liefert das Abgas praktisch keinen Schub</Leiste>
  </Bild>
)

const Kasten = ({ x, y, w, t, u, f = W }: { x: number; y: number; w: number; t: string; u: string; f?: string }) => <g><rect x={x} y={y} width={w} height="56" rx="8" fill={f} stroke={K} strokeWidth="3" /><Label x={x + w / 2} y={y + 23} a="middle" b s={14}>{t}</Label><Label x={x + w / 2} y={y + 43} a="middle" s={12}>{u}</Label></g>
const fadec = (
  <Bild title="Triebwerksregelung: FADEC mit zwei Kanälen, Sensoren, Kraftstoffdosierung">
    {(['N1, N2, NR', 'TOT, Drehmoment', 'Druck, OAT', 'Kollektivstellung'] as const).map((t, i) => <g key={t}><rect x="20" y={36 + i * 56} width="160" height="42" rx="7" fill={KALT} stroke={K} strokeWidth="2.5" /><Label x={100} y={62 + i * 56} a="middle" s={13} b>{t}</Label><Pfeil from={[182, 57 + i * 56]} to={[252, 100 + i * 24]} w={3} /></g>)}
    <rect x="256" y="66" width="170" height="130" rx="12" fill="#2d3e4f" /><Label x={341} y={94} a="middle" b c={W}>FADEC</Label><Kasten x={270} y={108} w={66} t="A" u="Kanal" /><Kasten x={346} y={108} w={66} t="B" u="Kanal" />
    <Pfeil from={[430, 130]} to={[492, 130]} c={P.red} w={6} /><Kasten x={496} y={102} w={164} t="Dosiereinheit" u="Kraftstoffmenge" f="#f4dfb4" />
    <Tafel x={20} y={266} w={310} h={52} c={P.moss} t="Schützt vor Grenzen" u="Start, Drehzahl, Temperatur, Moment" />
    <Tafel x={350} y={266} w={310} h={52} c={P.red} t="Eigene Stromversorgung" u="und Reserve erforderlich" />
    <Label x={340} y={350} a="middle" s={13}>Ältere Muster: hydromechanische Regelung (FCU) mit Pneumatik und Hebeln.</Label>
    <Leiste>Ausfall eines Kanals oder Sensors: der andere übernimmt</Leiste>
  </Bild>
)

const turbinenoel = (
  <Bild title="Ölsystem der Turbine und Hilfsgetriebe mit Anbaugeräten">
    <circle cx="180" cy="170" r="62" fill={METALL} stroke={K} strokeWidth="5" />{Array.from({ length: 18 }, (_, i) => <path key={i} d={`M${polar(180, 170, 62, i * 20)} L${polar(180, 170, 74, i * 20)}`} stroke={K} strokeWidth="7" />)}<Label x={180} y={166} a="middle" b s={14}>Hilfs-</Label><Label x={180} y={184} a="middle" b s={14}>getriebe</Label>
    {([['Ölpumpe', 40, 40], ['Kraftstoffpumpe', 250, 40], ['Starter-Generator', 20, 262], ['Drehzahlgeber N1', 240, 262]] as const).map(([t, x, y]) => <g key={t}><rect x={x} y={y} width="150" height="40" rx="7" fill={W} stroke={K} strokeWidth="2.5" /><Label x={x + 75} y={y + 25} a="middle" s={13} b>{t}</Label><Linie d={`M${x + 75} ${y + (y < 100 ? 40 : 0)} L180 170`} w={3} c={P.soft} dash="4 4" /></g>)}
    <circle cx="180" cy="170" r="30" fill="none" />
    <Tafel x={430} y={36} w={236} h={52} c={P.ochre} t="Öl: Lager und Getriebe" u="schmieren und kühlen" />
    <Tafel x={430} y={102} w={236} h={52} c={P.blue} t="Überwachung" u="Druck, Temperatur, Menge" />
    <Tafel x={430} y={168} w={236} h={52} c={P.red} t="Chip-Detektor" u="Metallspäne: Warnlampe" />
    <Tafel x={430} y={234} w={236} h={52} c={P.moss} t="Labyrinthdichtungen" u="mit Verdichterluft" />
    <Label x={340} y={346} a="middle" s={14}>Nur die vorgeschriebene Ölsorte nachfüllen, nicht mischen.</Label>
    <Leiste>Jede Welle läuft in Kugel- und Rollenlagern</Leiste>
  </Bild>
)

const startkurve = (
  <Bild title="Anlassvorgang: Drehzahl und Temperatur über der Zeit">
    <rect x="60" y="24" width="430" height="290" fill={W} stroke={K} strokeWidth="2.5" />
    <path d="M70 310 C120 270 150 250 190 230 C260 190 320 150 370 132 H480" fill="none" stroke={P.blue} strokeWidth="4" /><path d="M70 300 H160 C200 290 210 90 250 90 C300 90 330 180 380 190 H480" fill="none" stroke={P.red} strokeWidth="4" />
    <path d="M60 62 H490" stroke={P.red} strokeDasharray="8 6" strokeWidth="2.5" /><Label x={300} y={54} b s={13} c={P.red}>TOT-Grenze Start</Label><path d="M160 24 V314 M350 24 V314" stroke={P.soft} strokeDasharray="4 5" />
    <Label x={166} y={334} a="middle" b s={12}>Kraftstoff + Zündung</Label><Label x={350} y={334} a="middle" b s={12}>Starter aus</Label><Label x={440} y={120} b s={13} c={P.blue}>N1</Label><Label x={440} y={214} b s={13} c={P.red}>TOT</Label><Label x={480} y={356} a="end" s={13}>Zeit</Label>
    <Tafel x={506} y={32} w={164} h={52} c={P.red} t="Hot start" u="TOT zu hoch" />
    <Tafel x={506} y={96} w={164} h={52} c={P.ochre} t="Hung start" u="N1 bleibt stehen" />
    <Tafel x={506} y={160} w={164} h={52} c={P.blue} t="Wet start" u="keine Zündung" />
    <Label x={588} y={244} a="middle" s={13}>Immer abbrechen</Label><Label x={588} y={262} a="middle" s={13}>nach Flughandbuch,</Label><Label x={588} y={280} a="middle" s={13}>ggf. ventilieren</Label>
    <Leiste>Selbsterhaltende Drehzahl: erst darüber läuft sie ohne Starter</Leiste>
  </Bild>
)

const Uhr = ({ x, t, u, a, rot }: { x: number; t: string; u: string; a: number; rot: number }) => (
  <g><circle cx={x} cy="106" r="80" fill={K} /><circle cx={x} cy="106" r="72" fill="#141b22" /><path d={`M${polar(x, 106, 60, -120)} A60 60 0 0 1 ${polar(x, 106, 60, rot - 4)}`} stroke="#3fa45a" strokeWidth="10" fill="none" /><path d={`M${polar(x, 106, 68, rot)} L${polar(x, 106, 50, rot)}`} stroke={P.red} strokeWidth="6" /><path d={`M${x} 106 L${polar(x, 106, 56, a)}`} stroke={W} strokeWidth="5" strokeLinecap="round" /><circle cx={x} cy="106" r="6" fill={W} /><Label x={x} y={146} a="middle" c={W} b>{t}</Label><Label x={x} y={210} a="middle" s={13}>{u}</Label></g>
)
const grenzen = (
  <Bild title="Turbinengrenzen: Drehmoment, Temperatur und Gaserzeugerdrehzahl">
    <Uhr x={125} t="TRQ" u="Getriebegrenze" a={55} rot={90} /><Uhr x={340} t="TOT" u="Temperaturgrenze" a={20} rot={90} /><Uhr x={555} t="N1" u="Gaserzeugergrenze" a={-5} rot={100} />
    <Tafel x={20} y={232} w={320} h={52} c={P.blue} t="Kalt und tief: meist TRQ" u="das Getriebe begrenzt" />
    <Tafel x={350} y={232} w={310} h={52} c={P.red} t="Heiß und hoch: TOT oder N1" u="das Triebwerk begrenzt" />
    <Tafel x={20} y={296} w={320} h={52} c={P.ochre} t="Start-, Dauer-, Kurzzeitwerte" u="Zeitlimits beachten" />
    <Tafel x={350} y={296} w={310} h={52} c={P.red} t="Überschreitung" u="notieren, melden, prüfen lassen" />
    <Leiste>Wer zuerst am roten Strich ist, begrenzt die Leistung</Leiste>
  </Bild>
)

const blatt = (
  <Bild title="Querschnitt eines Rotorblatts mit Holm, Wabenkern, Haut, Nasenschutz und Ausgleichsgewicht">
    <path d="M60 170 C62 80 190 70 330 110 L630 168 L330 196 C190 220 62 250 60 170 Z" fill="#e7dcc0" stroke={K} strokeWidth="5" />
    <path d="M104 120 C160 96 230 104 250 108 L250 208 C200 216 150 218 104 208 Z" fill="#59666f" stroke={K} strokeWidth="3" />
    <g stroke={P.ochre} strokeWidth="2" fill="none">{[0, 1, 2, 3, 4, 5, 6].map(i => <path key={i} d={`M${262 + i * 38} ${114 + i * 6} l18 12 v22 l-18 12 v${28 - i * 6} M${280 + i * 38} ${126 + i * 6} l20 -8`} />)}</g>
    <path d="M62 170 C64 112 90 94 124 88 M62 170 C64 214 84 234 124 240" stroke={P.blue} strokeWidth="11" fill="none" strokeLinecap="round" /><circle cx="84" cy="170" r="13" fill={K} />
    <Label x={40} y={60} b s={14}>Erosionsschutz</Label><Linie d="M80 70 L90 96" w={2} /><Label x={176} y={60} b s={14}>Holm (spar): trägt</Label><Linie d="M200 70 L180 112" w={2} /><Label x={380} y={60} b s={14}>Wabenkern und Haut</Label><Linie d="M420 70 L380 130" w={2} />
    <Label x={40} y={270} b s={14}>Ausgleichsgewicht</Label><Linie d="M84 258 V182" w={2} /><Label x={560} y={240} a="middle" b s={14}>Trimmkante (trim tab)</Label><Linie d="M590 228 L622 172" w={2} />
    <Tafel x={20} y={300} w={310} h={52} c={P.blue} t="Metall oder Faserverbund" u="Verbund: ermüdungsarm, gut formbar" />
    <Tafel x={350} y={300} w={310} h={52} c={P.red} t="Vor dem Flug" u="Risse, Dellen, Ablösungen suchen" />
    <Leiste>Schwerpunkt vorne hält das Blatt stabil gegen Flattern</Leiste>
  </Bild>
)

const belastung = (
  <Bild title="Kräfte am Rotorblatt: Auftrieb, Gewicht, Fliehkraft, Droop und Coning">
    <Label x={180} y={30} a="middle" b>Am Boden</Label><rect x="40" y="90" width="22" height="90" fill={K} /><path d="M62 100 Q200 104 320 160" stroke="#59666f" strokeWidth="12" fill="none" strokeLinecap="round" /><Pfeil from={[220, 130]} to={[220, 196]} c={P.red} w={6} /><Label x={232} y={196} b s={13} c={P.red}>Gewicht</Label><Label x={70} y={84} s={13}>Droop-Anschlag begrenzt</Label>
    <Label x={500} y={30} a="middle" b>Im Flug</Label><rect x="360" y="110" width="22" height="90" fill={K} /><path d="M382 150 Q500 138 630 98" stroke="#59666f" strokeWidth="12" fill="none" strokeLinecap="round" /><Pfeil from={[500, 130]} to={[500, 60]} c={P.blue} w={6} /><Label x={510} y={70} b s={13} c={P.blue}>Auftrieb</Label><Pfeil from={[540, 126]} to={[660, 126]} c={P.ochre} w={6} /><Label x={600} y={150} a="middle" b s={13} c="#8a5a00">Fliehkraft</Label>
    <path d="M382 150 H640" stroke={P.soft} strokeDasharray="6 5" /><Label x={520} y={172} s={13}>Coning-Winkel</Label>
    <Tafel x={20} y={230} w={310} h={52} c={P.ochre} t="Fliehkraft ~ Masse × r × Ω²" u="versteift das Blatt, viele Tonnen" />
    <Tafel x={350} y={230} w={310} h={52} c={P.blue} t="Schlaggelenk" u="überträgt kein Biegemoment" />
    <Tafel x={20} y={294} w={310} h={52} c={P.red} t="Niedrige Drehzahl" u="starkes Coning, Gefahr" />
    <Tafel x={350} y={294} w={310} h={52} c={P.moss} t="Schwenkgelenk mit Dämpfer" u="Coriolis, gegen Bodenresonanz" />
    <Leiste>Am Boden bei Wind: Blätter sichern, Vorsicht beim An- und Auslaufen</Leiste>
  </Bild>
)

const vibfrequenz = (
  <Bild title="Vibrationsfrequenzen: 1 pro Umdrehung bei Spurfehler oder Unwucht, N pro Umdrehung durch die Blattzahl">
    {([['1 je Umdrehung (1/rev)', 'Unwucht oder Spurfehler eines Blatts', 1, P.red], ['N je Umdrehung (N/rev)', 'normale Schubschwankung bei N Blättern', 4, P.blue]] as const).map(([t, u, n, c], k) => <g key={t}><rect x="20" y={20 + k * 130} width="640" height="114" rx="10" fill={W} stroke={K} strokeWidth="2" /><Label x={36} y={48 + k * 130} b c={c}>{t}</Label><Label x={36} y={70 + k * 130} s={13}>{u}</Label>
      <Linie d={'M330 ' + (77 + k * 130) + Array.from({ length: 301 }, (_, x) => ` L${330 + x} ${77 + k * 130 + Math.sin(x / 300 * n * 2 * Math.PI) * 38}`).join('')} c={c} w={3} /></g>)}
    <Tafel x={20} y={288} w={310} h={52} c={P.ochre} t="Spurlauf (tracking)" u="alle Blattspitzen auf gleicher Höhe" />
    <Tafel x={350} y={288} w={310} h={52} c={P.moss} t="Auswuchten (balancing)" u="statisch und dynamisch" />
    <Leiste>Beispiel: 400 U/min sind 6,7 Hz; vier Blätter erzeugen 27 Hz</Leiste>
  </Bild>
)

const heckarten = (
  <Bild title="Drehmomentausgleich: offener Heckrotor, Fenestron und NOTAR">
    {([['Heckrotor', 'leistungsfähig, einfach;', 'Gefahr für Personen'], ['Fenestron', 'ummantelt, sicherer, leiser;', 'im Schwebeflug mehr Leistung'], ['NOTAR', 'Gebläse, Schlitze (Coanda),', 'Schubdüse am Heckausleger']] as const).map(([t, u, v], i) => <g key={t}><rect x={16 + i * 220} y="20" width="208" height="260" rx="10" fill={W} stroke={K} strokeWidth="2" /><Label x={120 + i * 220} y={46} a="middle" b>{t}</Label><Label x={120 + i * 220} y={244} a="middle" s={13}>{u}</Label><Label x={120 + i * 220} y={264} a="middle" s={13}>{v}</Label></g>)}
    <Linie d="M40 140 H130" w={16} c={METALL} /><ellipse cx="150" cy="140" rx="14" ry="78" fill="#cfe0e4" stroke={K} strokeWidth="3" opacity=".9" /><circle cx="150" cy="140" r="10" fill={K} />
    <path d="M262 160 L300 140 L352 70 L400 74 L392 200 L312 190 Z" fill={METALL} stroke={K} strokeWidth="4" /><circle cx="352" cy="140" r="40" fill={W} stroke={K} strokeWidth="5" />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M352 140 L${polar(352, 140, 36, i * 36 + (i % 2) * 8)}`} stroke={K} strokeWidth="4" />)}<circle cx="352" cy="140" r="7" fill={K} />
    <path d="M470 116 H600 Q640 130 600 164 H470 Z" fill={METALL} stroke={K} strokeWidth="4" /><path d="M490 156 H580" stroke={K} strokeWidth="5" strokeDasharray="22 10" />{[505, 540, 575].map(x => <Pfeil key={x} from={[x, 166]} to={[x - 16, 210]} c={P.blue} w={4} />)}<Pfeil from={[620, 140]} to={[652, 100]} c={P.red} w={5} />
    <g transform="translate(96 330)"><HeliSeite x={0} y={0} s={0.3} /></g>
    <Label x={170} y={322} s={14} b>Der Antrieb kommt vom Hauptgetriebe,</Label><Label x={170} y={342} s={14}>damit er auch in der Autorotation wirkt.</Label>
    <Leiste>Niemals von hinten an einen Hubschrauber mit Heckrotor herangehen</Leiste>
  </Bild>
)

export const turbinenBilder: Record<string, ReactNode> = { freiturbine2: freiturbine, einlass, verdichter, pumpen, brennkammer, turbinenstufe, fadec, turbinenoel, startkurve, grenzen, blatt, belastung, vibfrequenz, heckarten }
