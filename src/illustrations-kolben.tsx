// Grafiken zum Kolbentriebwerk (021 10).
import type { ReactNode } from 'react'
import { Bild, Label, Leiste, Linie, P, Pfeil, polar, Tafel } from './illustrations-basis'

const K = P.ink, W = P.white, METALL = '#b9c2c9', DUNKEL = '#7d8a94', LUFT = '#cfe0e4', SPRIT = '#e8b923', GAS = '#f2a48a', OEL = '#8a6a2f'

/** Schnitt durch einen Zylinder; kolben = Lage (0 oben, 1 unten), ein/aus = Ventil offen. */
function Zylinder({ x, kolben, ein, aus, fill, funke }: { x: number; kolben: number; ein?: boolean; aus?: boolean; fill: string; funke?: boolean }) {
  const ky = 112 + kolben * 74, pin = ky + 24, kw = 290, kurbel = kolben ? [x, kw + 22] : [x, kw - 22]
  return <g>
    <rect x={x - 50} y="92" width="100" height="152" fill={fill} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${x - 68} ${100 + i * 16} H${x - 52} M${x + 52} ${100 + i * 16} H${x + 68}`} stroke={DUNKEL} strokeWidth="6" />)}
    <path d={`M${x - 52} 248 V90 H${x + 52} V248`} fill="none" stroke={K} strokeWidth="5" />
    <path d={`M${x - 30} ${ein ? 104 : 90} V56 M${x - 44} ${ein ? 104 : 90} h28 M${x + 30} ${aus ? 104 : 90} V56 M${x + 16} ${aus ? 104 : 90} h28`} stroke={K} strokeWidth="5" />
    <path d={`M${x} 62 V96`} stroke={DUNKEL} strokeWidth="9" />{funke && <path d={`M${x} 96 l7 12 -10 -2 8 16`} stroke="#ffd24a" strokeWidth="4" fill="none" />}
    <rect x={x - 49} y={ky} width="98" height="40" rx="4" fill={METALL} stroke={K} strokeWidth="3" /><path d={`M${x - 49} ${ky + 9} h98 M${x - 49} ${ky + 16} h98`} stroke={K} />
    <circle cx={x} cy={kw} r="38" fill="none" stroke={DUNKEL} strokeDasharray="4 5" />
    <Linie d={`M${x} ${pin} L${kurbel[0]} ${kurbel[1]}`} w={11} c={DUNKEL} /><Linie d={`M${x} ${kw} L${kurbel[0]} ${kurbel[1]}`} w={13} /><circle cx={x} cy={pin} r="7" fill={W} stroke={K} strokeWidth="3" /><circle cx={x} cy={kw} r="9" fill={W} stroke={K} strokeWidth="3" />
  </g>
}

const viertakt = (
  <Bild title="Viertaktmotor: Ansaugen, Verdichten, Arbeiten, Ausstoßen">
    <Zylinder x={90} kolben={1} ein fill={LUFT} /><Zylinder x={256} kolben={0} fill="#f4dfb4" /><Zylinder x={424} kolben={0} funke fill={GAS} /><Zylinder x={590} kolben={0} aus fill="#d5d5d5" />
    <Pfeil from={[90, 188]} to={[90, 172]} c={W} w={1} />
    <Pfeil from={[44, 40]} to={[60, 80]} c={P.blue} w={5} /><Pfeil from={[622, 80]} to={[646, 40]} c={DUNKEL} w={5} />
    {([[90, '1 Ansaugen', 'Einlass offen', '↓'], [256, '2 Verdichten', 'beide zu', '↑'], [424, '3 Arbeiten', 'Zündung, Druck', '↓'], [590, '4 Ausstoßen', 'Auslass offen', '↑']] as const).map(([x, t, u, r]) => <g key={t}><Label x={x} y={350} a="middle" b s={15}>{`${t} ${r}`}</Label><Label x={x} y={370} a="middle" s={13}>{u}</Label></g>)}
    <Leiste>4 Takte = 2 Kurbelwellenumdrehungen, nur ein Takt liefert Arbeit</Leiste>
  </Bild>
)

const Venturi = () => <path d="M60 96 H230 Q290 96 320 128 Q350 96 410 96 H620 M60 224 H230 Q290 224 320 192 Q350 224 410 224 H620" fill="none" stroke={K} strokeWidth="6" />
const Klappe = ({ a }: { a: number }) => <g transform={`translate(470 160) rotate(${a})`}><rect x="-6" y="-60" width="12" height="120" rx="5" fill={METALL} stroke={K} strokeWidth="3" /><circle r="6" fill={K} /></g>

const vergaser = (
  <Bild title="Schwimmervergaser mit Venturi, Schwimmerkammer, Düse, Gemischhebel und Drosselklappe">
    <path d="M60 99 H230 Q290 99 320 131 Q350 99 410 99 H620 V221 H410 Q350 221 320 189 Q290 221 230 221 H60 Z" fill={LUFT} />
    <rect x="90" y="262" width="150" height="80" fill={W} stroke={K} strokeWidth="4" /><rect x="93" y="296" width="144" height="43" fill={SPRIT} /><ellipse cx="150" cy="300" rx="34" ry="15" fill={P.ochre} stroke={K} strokeWidth="3" />
    <path d="M150 286 V250 H92" fill="none" stroke={K} strokeWidth="4" /><Pfeil from={[40, 250]} to={[86, 250]} c={P.ochre} w={5} />
    <Linie d="M240 326 H320 V176" c={SPRIT} w={10} /><path d="M270 318 l14 16 M284 318 l-14 16" stroke={K} strokeWidth="4" />
    <Venturi /><Klappe a={35} />
    <Pfeil from={[70, 160]} to={[200, 160]} c={P.blue} w={6} />{[0, 1, 2, 3, 4, 5].map(i => <circle key={i} cx={340 + i * 14} cy={158 + ((i % 3) - 1) * 14} r="3.5" fill={P.ochre} />)}<Pfeil from={[520, 160]} to={[610, 160]} c={P.red} w={6} />
    <Label x={66} y={82} b s={14} c={P.blue}>Luft</Label><Label x={320} y={82} a="middle" b s={14}>Venturi: Druck sinkt</Label><Label x={470} y={258} a="middle" b s={14}>Drosselklappe</Label><Label x={620} y={82} a="end" b s={14} c={P.red}>zum Zylinder</Label>
    <Label x={165} y={362} a="middle" s={14}>Schwimmerkammer</Label><Label x={280} y={362} s={14}>Gemischregler</Label>
    <Tafel x={410} y={292} w={256} h={52} c={P.ochre} t="Beschleunigerpumpe" u="Extra-Sprit beim Gasgeben" />
    <Leiste>Der Unterdruck im Venturi saugt Kraftstoff aus der Düse</Leiste>
  </Bild>
)

const vergasereis = (
  <Bild title="Vergaservereisung an Venturi und Drosselklappe, Abhilfe durch Vergaservorwärmung">
    <path d="M60 99 H230 Q290 99 320 131 Q350 99 410 99 H620 V221 H410 Q350 221 320 189 Q290 221 230 221 H60 Z" fill={LUFT} />
    <Venturi /><Klappe a={55} />
    <path d="M270 110 Q296 116 320 131 Q344 116 372 108 L356 132 L338 126 L322 148 L306 130 L290 136 Z M270 210 Q296 204 320 189 Q344 204 372 212 L354 190 L336 196 L320 174 L304 192 L288 184 Z M448 120 l30 -16 22 20 -20 2 -6 18 -10 -14 z M462 200 l30 6 -8 20 -22 -4z" fill="#eaf7ff" stroke={P.blue} strokeWidth="2.5" />
    <Pfeil from={[70, 160]} to={[220, 160]} c={P.blue} w={6} />
    <Label x={320} y={82} a="middle" b s={15} c={P.blue}>Eis</Label>
    <Tafel x={14} y={14} w={260} h={52} c={P.blue} t="Abkühlung bis ca. 35 bis 40 °C" u="Verdunstung und Druckabfall" />
    <Tafel x={420} y={14} w={246} h={52} c={P.red} t="CAT-Anzeige" u="gelber Bereich −15 bis +5 °C" />
    <Tafel x={14} y={250} w={320} h={52} c={P.ochre} t="Besonders wahrscheinlich" u="unter 21 °C und über 80 % Feuchte" />
    <Tafel x={346} y={250} w={320} h={52} c={P.red} t="Aber möglich" u="bis 38 °C ab 50 % Feuchte" />
    <Tafel x={120} y={314} w={440} h={52} c={P.moss} t="Vorwärmung (carb heat): rechtzeitig, voll genug" u="kostet Leistung, warme Luft macht das Gemisch fetter" />
    <Leiste>Beim Hubschrauber hält der Regler die Drehzahl: auf MAP und CAT achten</Leiste>
  </Bild>
)

const einspritzung = (
  <Bild title="Kraftstoffeinspritzung: Pumpe, Regeleinheit, Verteiler und Düse je Zylinder">
    {([[16, 'Tank', 'Booster-Pumpe'], [152, 'Motorpumpe', 'vom Motor angetrieben'], [318, 'Regeleinheit', 'misst Luft, dosiert'], [498, 'Verteiler', 'flow divider']] as const).map(([x, t, u], i) => <g key={t}><rect x={x} y="40" width={i === 0 ? 112 : 150} height="70" rx="8" fill={i === 0 ? '#f4dfb4' : W} stroke={K} strokeWidth="3" /><Label x={x + (i === 0 ? 56 : 75)} y={70} a="middle" b s={14}>{t}</Label><Label x={x + (i === 0 ? 56 : 75)} y={92} a="middle" s={12}>{u}</Label></g>)}
    <Pfeil from={[130, 75]} to={[148, 75]} c={P.ochre} w={6} /><Pfeil from={[304, 75]} to={[314, 75]} c={P.ochre} w={6} /><Pfeil from={[470, 75]} to={[494, 75]} c={P.ochre} w={6} />
    {[0, 1, 2, 3].map(i => <g key={i}><Linie d={`M573 112 V150 H${110 + i * 150} V196`} c={SPRIT} w={5} /><rect x={72 + i * 150} y="200" width="76" height="90" fill={METALL} stroke={K} strokeWidth="4" />{[0, 1, 2, 3].map(j => <path key={j} d={`M${62 + i * 150} ${214 + j * 18} h10 M${148 + i * 150} ${214 + j * 18} h10`} stroke={K} strokeWidth="5" />)}<path d={`M${110 + i * 150} 196 l-12 26 M${110 + i * 150} 196 l12 26 M${110 + i * 150} 196 v30`} stroke={P.ochre} strokeWidth="3" /></g>)}
    <Tafel x={16} y={308} w={320} h={52} c={P.moss} t="Vorteile" u="kein Vergasereis, spontaner, gleichmäßig" />
    <Tafel x={344} y={308} w={320} h={52} c={P.red} t="Nachteile" u="Heißstart schwieriger (Dampfblasen)" />
    <Leiste>Bei vereistem Lufteinlass: Ausweichluft (alternate air)</Leiste>
  </Bild>
)

const kurve = (d: string, c: string) => <path d={d} fill="none" stroke={c} strokeWidth="4" />
const gemisch = (
  <Bild title="Gemischverhältnis: Leistung und Abgastemperatur von reich nach arm">
    <rect x="70" y="30" width="420" height="280" fill={W} stroke={K} strokeWidth="2.5" />
    {kurve('M90 250 C170 120 260 80 330 104 S440 200 470 260', P.red)}{kurve('M90 290 C200 220 300 130 370 128 S450 160 470 190', P.blue)}
    <path d="M262 30 V310" stroke={P.red} strokeDasharray="6 6" /><path d="M370 30 V310" stroke={P.blue} strokeDasharray="6 6" />
    <Label x={262} y={54} a="middle" b s={13} c={P.red}>beste Leistung</Label><Label x={370} y={74} a="middle" b s={13} c={P.blue}>Spitzen-EGT</Label>
    <Label x={110} y={150} b s={14} c={P.red}>Leistung</Label><Label x={120} y={296} b s={14} c={P.blue}>Abgastemperatur (EGT)</Label>
    <Label x={74} y={332} b s={14}>← reich (rich)</Label><Label x={486} y={332} a="end" b s={14}>arm (lean) →</Label>
    <Tafel x={500} y={36} w={170} h={52} c={P.ochre} t="Zu reich" u="Ruß, rau, Verlust" />
    <Tafel x={500} y={102} w={170} h={52} c={P.red} t="Zu arm" u="heiß, Klopfen" />
    <Tafel x={500} y={168} w={170} h={52} c={P.blue} t="Mit der Höhe" u="Luft dünner: ablehnen" />
    <Tafel x={500} y={234} w={170} h={52} c={P.moss} t="Sinkflug" u="wieder anreichern" />
    <Label x={280} y={358} a="middle" s={13}>Schematisch. Ideal chemisch: etwa 15 Teile Luft zu 1 Teil Benzin (Masse).</Label>
    <Leiste>Immer so, wie es das Flughandbuch vorschreibt</Leiste>
  </Bild>
)

const klopfen = (
  <Bild title="Normale Verbrennung, Klopfen und Glühzündung im Vergleich">
    {([[120, 'Normal', 'eine Flammenfront', 'von der Zündkerze'], [340, 'Klopfen (detonation)', 'Restgemisch explodiert', 'nach der Zündung'], [560, 'Glühzündung', 'heiße Stelle zündet', 'vor dem Funken']] as const).map(([x, t, u, v], i) => <g key={t}><Label x={x} y={30} a="middle" b s={15}>{t}</Label><path d={`M${x - 80} 250 V100 Q${x} 50 ${x + 80} 100 V250`} fill="#f4dfb4" stroke={K} strokeWidth="5" /><rect x={x - 77} y="220" width="154" height="34" fill={METALL} stroke={K} strokeWidth="3" /><path d={`M${x} 58 V84`} stroke={DUNKEL} strokeWidth="10" />
      {i === 0 && [24, 46, 68].map(r => <path key={r} d={`M${x - r} 92 Q${x} ${92 + r * 1.5} ${x + r} 92`} fill="none" stroke={P.red} strokeWidth="4" />)}
      {i === 1 && <g><path d={`M${x - 30} 92 Q${x} 130 ${x + 30} 92`} fill="none" stroke={P.red} strokeWidth="4" />{[[-48, 176], [46, 188], [10, 156]].map(([dx, y]) => <path key={dx} d={`M${x + dx} ${y - 24} l7 16 17 -6 -10 15 14 11 -19 1 -1 18 -10 -15 -15 9 7 -17 -15 -9 18 -3z`} fill={P.red} stroke={P.ochre} strokeWidth="2" />)}</g>}
      {i === 2 && <g><circle cx={x + 52} cy="120" r="10" fill={P.red} /><circle cx={x + 52} cy="120" r="20" fill="none" stroke={P.red} strokeDasharray="3 4" strokeWidth="3" />{[30, 52].map(r => <path key={r} d={`M${x + 52 - r} 118 Q${x + 52 - r} ${120 + r} ${x + 52} ${120 + r}`} fill="none" stroke={P.ochre} strokeWidth="4" />)}</g>}
      <Label x={x} y={276} a="middle" s={13}>{u}</Label><Label x={x} y={294} a="middle" s={13}>{v}</Label></g>)}
    <rect x="30" y="314" width="190" height="48" rx="8" fill="#3fa45a" /><Label x={125} y={343} a="middle" b c={W} s={15}>AVGAS 100: grün</Label>
    <rect x="245" y="314" width="190" height="48" rx="8" fill={P.blue} /><Label x={340} y={343} a="middle" b c={W} s={15}>AVGAS 100LL: blau</Label>
    <rect x="460" y="314" width="190" height="48" rx="8" fill="#f1e6c2" stroke={K} strokeWidth="2" /><Label x={555} y={343} a="middle" b s={15}>Jet A-1: farblos, gelblich</Label>
    <Leiste>Nie eine niedrigere Oktanzahl tanken als vorgeschrieben</Leiste>
  </Bild>
)

const schmierung = (
  <Bild title="Trockensumpfschmierung: Öltank, Druckpumpe, Filter, Motor, Rückförderpumpe und Ölkühler">
    <rect x="240" y="60" width="200" height="130" rx="14" fill={METALL} stroke={K} strokeWidth="4" /><Label x={340} y={130} a="middle" b>Motor</Label>
    <rect x="40" y="70" width="110" height="130" rx="10" fill={W} stroke={K} strokeWidth="4" /><rect x="43" y="120" width="104" height="77" fill={OEL} /><Label x={95} y={98} a="middle" b s={14}>Öltank</Label>
    <Linie d="M95 200 V260 H340 V194" c={OEL} w={9} /><circle cx="160" cy="260" r="26" fill={W} stroke={K} strokeWidth="4" /><path d="M150 248 l24 12 -24 12z" fill={K} /><rect x="232" y="240" width="56" height="40" fill={P.ochre} stroke={K} strokeWidth="3" />
    <Linie d="M440 160 H560 V300 H20 V100 H40" c={OEL} w={9} dash="14 7" /><circle cx="560" cy="200" r="26" fill={W} stroke={K} strokeWidth="4" /><path d="M548 190 l24 0 -12 24z" fill={K} />
    <g>{[0, 1, 2, 3, 4].map(i => <path key={i} d={`M${420 + i * 18} 284 V316`} stroke={K} strokeWidth="5" />)}</g>
    <Label x={160} y={232} a="middle" s={13}>Druckpumpe</Label><Label x={260} y={232} a="middle" s={13}>Filter</Label><Label x={594} y={204} s={13}>Rückförder-</Label><Label x={594} y={220} s={13}>pumpe</Label><Label x={456} y={340} a="middle" s={13}>Ölkühler</Label>
    <Tafel x={470} y={30} w={196} h={66} c={P.red} t="Instrumente" u="Öldruck und Öltemperatur" />
    <Label x={20} y={346} s={14} b>Öl schmiert, kühlt, dichtet, reinigt und schützt.</Label><Label x={20} y={366} s={13}>Nasssumpf: der Vorrat liegt in der Ölwanne unter dem Motor.</Label>
    <Leiste>Öldruck weg und Temperatur steigt: sofort nach Flughandbuch handeln</Leiste>
  </Bild>
)

const kuehlung = (
  <Bild title="Luftkühlung beim Hubschrauber: Gebläse drückt Luft über Leitbleche und Kühlrippen">
    <circle cx="110" cy="180" r="84" fill={W} stroke={K} strokeWidth="5" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M110 180 Q${polar(110, 180, 44, i * 30 + 25)} ${polar(110, 180, 76, i * 30)}`} fill="none" stroke={DUNKEL} strokeWidth="6" />)}<circle cx="110" cy="180" r="16" fill={K} />
    <path d="M200 90 H520 L560 130 M200 270 H520 L560 230" fill="none" stroke={P.moss} strokeWidth="7" />
    {[0, 1].map(k => <g key={k}><rect x={270 + k * 140} y="140" width="70" height="90" fill={METALL} stroke={K} strokeWidth="4" />{[0, 1, 2, 3, 4].map(j => <path key={j} d={`M${252 + k * 140} ${148 + j * 18} h18 M${340 + k * 140} ${148 + j * 18} h18`} stroke={K} strokeWidth="5" />)}</g>)}
    <Pfeil from={[200, 118]} to={[600, 118]} c={P.blue} w={6} /><Pfeil from={[200, 252]} to={[600, 252]} c={P.red} w={6} />
    <Label x={110} y={300} a="middle" b s={14}>Gebläse (cooling fan)</Label><Label x={380} y={72} a="middle" b s={14}>Leitbleche (baffles)</Label><Label x={375} y={300} a="middle" b s={14}>Kühlrippen</Label>
    <Tafel x={16} y={314} w={320} h={52} c={P.red} t="CHT: Zylinderkopftemperatur" u="Grenzen im Flughandbuch" />
    <Tafel x={344} y={314} w={320} h={52} c={P.blue} t="Schweben: kaum Fahrtwind" u="darum das Gebläse" />
    <Leiste>Auch das Öl und ein fettes Gemisch führen Wärme ab</Leiste>
  </Bild>
)

const zuendung = (
  <Bild title="Doppelzündung mit zwei unabhängigen Magneten, je zwei Zündkerzen pro Zylinder">
    {[0, 1].map(k => <g key={k}><rect x={k ? 500 : 60} y="60" width="120" height="90" rx="14" fill={k ? '#cfe0e4' : '#f6cabf'} stroke={K} strokeWidth="4" /><Label x={k ? 560 : 120} y={100} a="middle" b>Magnet</Label><Label x={k ? 560 : 120} y={128} a="middle" b s={22}>{k ? 'R' : 'L'}</Label></g>)}
    {[0, 1, 2].map(i => <g key={i}><rect x={235 + i * 80} y="190" width="54" height="80" fill={METALL} stroke={K} strokeWidth="3" /><Linie d={`M180 ${90 + i * 12} H${228 + i * 80} V200 H${240 + i * 80}`} c={P.red} w={3} /><Linie d={`M500 ${96 + i * 12} H${296 + i * 80} V240 H${286 + i * 80}`} c={P.blue} w={3} /><circle cx={240 + i * 80} cy="200" r="6" fill="#ffd24a" stroke={K} /><circle cx={286 + i * 80} cy="240" r="6" fill="#ffd24a" stroke={K} /></g>)}
    <g transform="translate(340 34)"><circle r="24" fill={W} stroke={K} strokeWidth="4" /><path d="M0 0 L14 -13" stroke={K} strokeWidth="6" /><Label x={0} y={40} a="middle" s={12} b>OFF · R · L · BOTH</Label></g>
    <Tafel x={16} y={290} w={214} h={52} c={P.moss} t="Ohne Bordnetz" u="eigener Dauermagnet" />
    <Tafel x={236} y={290} w={208} h={52} c={P.ochre} t="Magnet-Check" u="kleiner Drehzahlabfall" />
    <Tafel x={450} y={290} w={214} h={52} c={P.red} t="P-Leitung gebrochen" u="Magnet bleibt „heiß“" />
    <Leiste>Zwei Kreise: sicherer und bessere Verbrennung</Leiste>
  </Bild>
)

const aufladung = (
  <Bild title="Abgasturbolader mit Turbine, Verdichter, Ladeluftkühler und Wastegate">
    <rect x="300" y="60" width="160" height="110" rx="12" fill={METALL} stroke={K} strokeWidth="4" /><Label x={380} y={122} a="middle" b>Motor</Label>
    <circle cx="130" cy="260" r="48" fill="#cfe0e4" stroke={K} strokeWidth="4" /><circle cx="400" cy="260" r="48" fill="#f6cabf" stroke={K} strokeWidth="4" />{[130, 400].map(x => <g key={x}>{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${x} 260 Q${polar(x, 260, 26, i * 45 + 30)} ${polar(x, 260, 42, i * 45)}`} fill="none" stroke={K} strokeWidth="4" />)}</g>)}<Linie d="M178 260 H352" w={10} c={DUNKEL} />
    <Linie d="M130 212 V80 H174" c={P.blue} w={12} /><rect x="178" y="56" width="70" height="56" fill={W} stroke={K} strokeWidth="3" />{[0, 1, 2, 3].map(i => <path key={i} d={`M${192 + i * 14} 56 V112`} stroke={DUNKEL} strokeWidth="3" />)}<Pfeil from={[250, 84]} to={[298, 84]} c={P.blue} w={12} />
    <Linie d="M460 116 H540 V260 H450" c={P.red} w={12} /><Pfeil from={[400, 310]} to={[400, 356]} c={P.red} w={8} /><Linie d="M540 190 H610 V330" c={DUNKEL} w={8} dash="10 6" /><circle cx="610" cy="220" r="13" fill={W} stroke={K} strokeWidth="4" />
    <Pfeil from={[40, 260]} to={[78, 260]} c={P.blue} w={8} />
    <Label x={130} y={334} a="middle" b s={14}>Verdichter</Label><Label x={310} y={334} a="middle" b s={14}>Turbine</Label><Label x={213} y={136} a="middle" s={13}>Ladeluftkühler</Label><Label x={630} y={214} b s={13}>Waste-</Label><Label x={630} y={232} b s={13}>gate</Label>
    <Label x={16} y={30} s={14} b>Kompressor (supercharger): mechanisch vom Motor angetrieben</Label><Label x={440} y={350} s={14}>Turbolader: vom Abgas angetrieben</Label>
    <Leiste>Kritische Höhe (critical altitude): darüber sinkt der Ladedruck</Leiste>
  </Bild>
)

const Uhr = ({ x, t, u, a, rot }: { x: number; t: string; u: string; a: number; rot: number }) => (
  <g><circle cx={x} cy="110" r="84" fill={K} /><circle cx={x} cy="110" r="76" fill="#141b22" /><path d={`M${polar(x, 110, 64, -120)} A64 64 0 0 1 ${polar(x, 110, 64, rot - 4)}`} stroke="#3fa45a" strokeWidth="10" fill="none" /><path d={`M${polar(x, 110, 72, rot)} L${polar(x, 110, 54, rot)}`} stroke={P.red} strokeWidth="6" /><path d={`M${x} 110 L${polar(x, 110, 60, a)}`} stroke={W} strokeWidth="5" strokeLinecap="round" /><circle cx={x} cy="110" r="6" fill={W} /><Label x={x} y={150} a="middle" c={W} b>{t}</Label><Label x={x} y={218} a="middle" s={14}>{u}</Label></g>
)
const bedienung = (
  <Bild title="Leistungssetzung beim Kolbenhubschrauber: Ladedruck und Drehzahl mit roten Grenzstrichen">
    <Uhr x={130} t="MAP" u="Ladedruck: Kollektiv" a={20} rot={90} /><Uhr x={340} t="RPM" u="Drehzahl: Gasgriff, Regler" a={50} rot={75} /><Uhr x={550} t="CHT" u="Temperatur: Gemisch, Kühlung" a={-10} rot={95} />
    <Tafel x={16} y={240} w={320} h={52} c={P.red} t="Nie über die Grenzen" u="Limit je nach Höhe und OAT (Tabelle)" />
    <Tafel x={344} y={240} w={320} h={52} c={P.blue} t="Höhe, Hitze, Feuchte" u="weniger Leistung verfügbar" />
    <Tafel x={16} y={302} w={320} h={52} c={P.ochre} t="Kollektiv heben" u="Regler/Korrelator öffnet die Drossel" />
    <Tafel x={344} y={302} w={320} h={52} c={P.moss} t="Vor dem Abstellen" u="abkühlen lassen (Kupplung aus)" />
    <Leiste>Anlassen: Kupplung getrennt, Gas fast zu, Öldruck sofort prüfen</Leiste>
  </Bild>
)

export const kolbenBilder: Record<string, ReactNode> = { viertakt, vergaser, vergasereis, einspritzung, gemisch, klopfen, schmierung, kuehlung, zuendung, aufladung, bedienung }
