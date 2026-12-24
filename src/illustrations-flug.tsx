import type { ReactNode } from 'react'
import { Baum, Bild, Bogen, HeliFront, HeliSeite, Label, Leiste, Linie, P, Pfeil, polar, RumpfOben, Tafel, Verlauf } from './illustrations-basis'

const K = P.ink
const Szene = ({ boden = 352, h = 420, berge = true }: { boden?: number; h?: number; berge?: boolean }) => <>
  <defs><Verlauf id="fl-himmel" von="#94c0ce" bis="#f4e6c9" /><Verlauf id="fl-wiese" von="#93a873" bis="#6d8a55" /></defs>
  <rect width="680" height={boden} fill="url(#fl-himmel)" />
  {berge && <><path d={`M0 ${boden} V${boden - 60} L70 ${boden - 104} L130 ${boden - 64} L214 ${boden - 128} L290 ${boden - 58} L372 ${boden - 96} L450 ${boden - 50} L540 ${boden - 118} L620 ${boden - 66} L680 ${boden - 92} V${boden} Z`} fill="#adc3c4" /><path d={`M0 ${boden} V${boden - 24} C120 ${boden - 58} 220 ${boden - 12} 340 ${boden - 34} C460 ${boden - 54} 560 ${boden - 14} 680 ${boden - 40} V${boden} Z`} fill="#8fab94" /></>}
  <rect y={boden} width="680" height={h - boden} fill="url(#fl-wiese)" />
</>

/* Hubschrauber 18° geneigt; Nabe bei (337.5, 171). Kräfte im Gleichgewicht: 130 px senkrecht, 42 px waagrecht. */
const kraefte = (
  <Bild title="Die vier Kräfte am Hubschrauber im Vorwärtsflug"><Szene boden={386} />
    <g transform="rotate(18 320 235)"><HeliSeite x={320} y={235} /></g>
    <Linie d="M337.500 41 H379.500 V171" w={1.5} dash="5 5" />
    <Pfeil from={[337.5, 171]} to={[379.5, 41]} c={K} w={6} /><Pfeil from={[337.5, 171]} to={[337.5, 41]} c={P.blue} w={5} /><Pfeil from={[337.5, 171]} to={[379.5, 171]} c={P.blue} w={5} />
    <Pfeil from={[320, 235]} to={[320, 365]} c={P.ochre} w={6} /><path d="M322 235 H290 M292 226 L274 235 L292 244" stroke={P.white} strokeWidth="11" fill={P.white} strokeLinejoin="round" /><Pfeil from={[320, 235]} to={[278, 235]} c={P.redDark} w={6} /><circle cx="320" cy="235" r="6" fill={P.white} stroke={K} strokeWidth="2.5" />
    <Label x={326} y={62} a="end" c={P.blue} b s={19}>Auftrieb</Label><Label x={326} y={82} a="end" s={14}>trägt das Gewicht</Label>
    <Label x={394} y={62} b s={19}>Rotorschub</Label><Label x={394} y={82} s={14}>senkrecht zur Rotorscheibe</Label>
    <Tafel x={478} y={148} w={186} h={54} c={P.blue} t="Schub (Vortrieb)" u="durch geneigte Scheibe" /><Linie d="M386 171 H474" c={P.blue} w={1.5} />
    <Tafel x={30} y={262} w={170} h={54} c={P.red} t="Widerstand" u="bremst nach hinten" /><Linie d="M272 238 L204 280" c={P.red} w={1.5} />
    <Tafel x={350} y={318} w={196} h={54} c={P.ochre} t="Gewicht" u="greift im Schwerpunkt an" />
    <Leiste>Gleichförmiger Flug: Auftrieb = Gewicht, Schub = Widerstand. Neigung übertrieben.</Leiste>
  </Bild>
)

const drehmoment = (
  <Bild title="Drehmoment des Hauptrotors und Ausgleich durch den Heckrotor" bg="#a3b57c">
    <path d="M0 0 H680 V386 H0 Z" fill="#a3b57c" /><circle cx="236" cy="172" r="152" fill="#8b979c" /><circle cx="236" cy="172" r="140" fill="#98a4a8" /><circle cx="236" cy="172" r="132" fill="none" stroke={P.white} strokeWidth="4" /><path d="M188 118 V226 M284 118 V226 M188 172 H284" stroke={P.white} strokeWidth="12" opacity="0.55" />
    <g transform="translate(242 180)" opacity="0.18"><path d="M0 -72 C22 -68 27 -34 26 -4 C25 26 16 46 7 60 L4 178 H-4 L-7 60 C-16 46 -25 26 -26 -4 C-27 -34 -22 -68 0 -72 Z" /></g>
    <g transform="translate(236 172)"><RumpfOben /><circle r="122" fill={P.white} opacity="0.12" />{[80, 200, 320].map(r => <path key={r} d="M-4 0 L-5 -121 H5 L4 0 Z" fill={K} transform={`rotate(${r})`} />)}<circle r="10" fill={P.white} stroke={K} strokeWidth="3" /><path d="M4 168 H13" stroke={K} strokeWidth="4" /><path d="M13 146 L17 168 L13 190 L11 168 Z" fill={K} /></g>
    <Bogen x={236} y={172} r={142} a={62} b={-52} c={P.blue} w={7} />
    <Bogen x={236} y={172} r={58} a={-140} b={-20} c={P.red} w={6} /><Bogen x={236} y={172} r={58} a={40} b={160} c={P.red} w={6} />
    <Pfeil from={[258, 340]} to={[340, 340]} c={P.ochre} w={8} />
    <Linie d="M250 172 H420 M350 340 H420" w={1.3} dash="4 4" /><Pfeil from={[408, 172]} to={[408, 340]} both w={2} />
    <Tafel x={440} y={24} w={226} h={54} c={P.blue} t="Rotor dreht links herum" u="vom Triebwerk angetrieben" />
    <Tafel x={440} y={98} w={226} h={54} c={P.red} t="Rumpf will rechts herum" u="Gegenmoment (Reaktion)" />
    <Tafel x={440} y={228} w={226} h={54} c={K} t="Hebelarm" u="Rotormast bis Heckrotor" /><Linie d="M412 255 H440" w={1.3} />
    <Tafel x={440} y={312} w={226} h={54} c={P.ochre} t="Heckrotorschub" u="hält die Nase gerade" />
    <Leiste>Mehr Leistung, mehr Drehmoment, mehr Pedal. Draufsicht, Rotor gegen den Uhrzeigersinn.</Leiste>
  </Bild>
)

const Strom = ({ d, o = 0.9 }: { d: string; o?: number }) => <path d={d} fill="none" stroke="#fffaf0" strokeWidth="4" strokeLinecap="round" opacity={o} markerEnd="url(#fl-spitze)" />
const Spitze = ({ id = 'fl-spitze', c = '#fffaf0' }: { id?: string; c?: string }) => <marker id={id} viewBox="0 0 10 10" refX="4" refY="5" markerWidth="3.4" markerHeight="3.4" orient="auto"><path d="M0 0 L10 5 L0 10 L2 5 Z" fill={c} /></marker>
/* Rotordurchmesser = 374 × 0,55 ≈ 206 px. OGE: Rotor 1,2 D über Grund, IGE: 0,3 D. */
const boden = (
  <Bild title="Schweben außerhalb und innerhalb des Bodeneffekts"><Szene boden={318} berge={false} /><defs><Spitze /></defs>
    <path d="M0 318 V294 C80 270 150 300 240 282 C330 268 420 300 520 280 C590 268 640 288 680 280 V318 Z" fill="#9db79c" />
    <rect x="340" y="318" width="340" height="102" fill="#8b979c" /><path d="M340 318 H680" stroke="#c4cccf" strokeWidth="4" /><path d="M340 0 V318" stroke={P.white} strokeWidth="3" strokeDasharray="8 8" />
    <Label x={16} y={30} b s={19}>Außer Bodeneffekt (OGE)</Label><Label x={356} y={30} b s={19} c={P.blue}>Im Bodeneffekt (IGE)</Label>
    <HeliSeite x={160} y={107} s={0.55} /><HeliSeite x={506} y={283} s={0.55} />
    {[74, 108, 214, 240].map((x, i) => { const z = 160 + (x - 160) * 0.68; return <Strom key={i} d={`M${x} 84 C${x} 150 ${z} 170 ${z} 292`} /> })}<Strom d="M160 152 V292" />
    {[-1, 1].map(d => <g key={d}><Strom d={`M${506 + d * 40} 262 C${506 + d * 42} 296 ${506 + d * 70} 302 ${506 + d * 118} 303`} /><Strom d={`M${506 + d * 80} 258 C${506 + d * 84} 282 ${506 + d * 104} 288 ${506 + d * 142} 288`} /></g>)}
    <Pfeil from={[26, 70]} to={[26, 316]} both /><Tafel x={36} y={186} w={148} h={52} c={K} t="mehr als ein" u="Rotordurchmesser" />
    <Tafel x={376} y={120} w={270} h={54} c={P.blue} t="Der Boden bremst den Abwind" u="weniger induzierter Widerstand" />
    <rect y="334" width="680" height="86" fill={K} />
    {([[16, 0.92, P.red, 'Leistungsbedarf hoch'], [356, 0.7, '#5f9dbd', 'Leistungsbedarf geringer']] as const).map(([x, v, c, t]) => <g key={x}><Label x={x} y={362} c={P.white} b s={16}>{t}</Label><rect x={x} y="376" width="300" height="16" rx="8" fill="#3b4c5c" /><rect x={x} y="376" width={300 * v} height="16" rx="8" fill={c} /></g>)}
    <Label x={16} y={411} c="#b9c4cc" s={13}>Abwind fließt frei ab</Label><Label x={356} y={411} c="#b9c4cc" s={13}>am besten über glattem, festem Boden</Label>
  </Bild>
)

/* Beispielkurve: induziert (Impulstheorie, vh = 25 kt), Profil und parasitär (~V³). */
const X = (v: number) => 74 + v * 4.1, Y = (p: number) => 330 - p * 2.55
const pInd = (v: number) => { const m = (v / 25) ** 2 / 2; return 58 * Math.sqrt(Math.sqrt(1 + m * m) - m) }, pProf = (v: number) => 17 * (1 + (v / 190) ** 2), pPar = (v: number) => 62 * (v / 135) ** 3
const pGes = (v: number) => pInd(v) + pProf(v) + pPar(v)
const kts = Array.from({ length: 68 }, (_, i) => i * 2)
const kurve = (f: (v: number) => number) => `M${kts.map(v => `${X(v).toFixed(1)} ${Y(f(v)).toFixed(1)}`).join(' L')}`
const vMin = kts.reduce((a, v) => pGes(v) < pGes(a) ? v : a, 0), vRange = kts.slice(1).reduce((a, v) => pGes(v) / v < pGes(a) / a ? v : a, 130)
const leistung = (
  <Bild title="Leistungsbedarf über der Fahrt" h={440}>
    <rect x={X(0)} y="60" width={X(134) - X(0)} height="270" fill={P.white} />
    <g stroke="#e2d8c0" strokeWidth="1">{[20, 40, 60, 80, 100, 120].map(v => <path key={v} d={`M${X(v)} 60 V330`} />)}{[20, 40, 60, 80, 100].map(p => <path key={p} d={`M${X(0)} ${Y(p)} H${X(134)}`} />)}</g>
    <rect x={X(16)} y="60" width={X(24) - X(16)} height="270" fill={P.blue} opacity="0.18" />
    <Linie d={kurve(pInd)} c={P.blue} w={2.5} dash="8 5" /><Linie d={kurve(pProf)} c={P.soft} w={2.5} dash="8 5" /><Linie d={kurve(pPar)} c={P.ochre} w={2.5} dash="8 5" />
    <Linie d={kurve(pGes)} c={P.red} w={6} />
    <Linie d={`M${X(0)} ${Y(0)} L${X(126)} ${Y(pGes(vRange) / vRange * 126)}`} w={1.5} dash="3 5" />
    {([[0, 'Schweben', 14, -6, 'start'], [vMin, 'Minimum bei etwa Vy', 0, -18, 'middle'], [vRange, 'Best Range', 4, 30, 'start']] as const).map(([v, t, dx, dy, a]) => <g key={t}><circle cx={X(v)} cy={Y(pGes(v))} r="8" fill={P.white} stroke={P.red} strokeWidth="4" /><Label x={X(v) + dx} y={Y(pGes(v)) + dy} a={a} b s={15}>{t}</Label></g>)}
    <Linie d={`M${X(0)} 56 V330 H${X(136)}`} w={3} />
    <Label x={16} y={30} b>Leistungsbedarf</Label><Label x={X(134)} y={372} a="end" b>Fahrt (kt)</Label>
    {[0, 20, 40, 60, 80, 100, 120].map(v => <Label key={v} x={X(v)} y={350} a="middle" s={14}>{v}</Label>)}
    <Label x={X(26)} y={80} c={P.blue} s={14}>Translational Lift ab ca. 16 bis 24 kt</Label>
    <Label x={X(108)} y={Y(37)} a="end" c={P.ochre} s={14}>parasitär</Label><Label x={X(134) - 6} y={Y(pInd(134)) - 8} a="end" c={P.blue} s={14}>induziert</Label><Label x={X(50)} y={Y(pProf(50)) + 20} c={P.soft} s={14}>Profil</Label>
    <Label x={X(114)} y={Y(pGes(114)) - 20} a="end" c={P.red} b s={15}>gesamt</Label>
    <Leiste y={392} h={48}>Beispielkurve. Die Tangente vom Nullpunkt trifft die Fahrt der größten Reichweite.</Leiste>
  </Bild>
)

/* Blattspitze 400 kt, Fahrt 100 kt: vorlaufend 500, rücklaufend 300, Rückanströmung bis 100/400 = 25 % Radius. */
const asym = (
  <Bild title="Unterschiedliche Anströmung am vorlaufenden und rücklaufenden Blatt" h={440}>
    <rect width="680" height="406" fill="#dbe7e6" />
    {[200, 270, 340, 410, 480].map(x => <Pfeil key={x} from={[x, 10]} to={[x, 44]} c="#6fa9c4" w={4} />)}<Label x={186} y={34} a="end" c={P.blue} b s={15}>Fahrtwind 100 kt</Label>
    <circle cx="340" cy="222" r="160" fill={P.white} /><path d="M340 62 A160 160 0 0 1 340 382 Z" fill={P.blue} opacity="0.16" /><path d="M340 62 A160 160 0 0 0 340 382 Z" fill={P.red} opacity="0.13" /><circle cx="340" cy="222" r="160" fill="none" stroke={K} strokeWidth="2" />
    <circle cx="320" cy="222" r="20" fill={P.red} opacity="0.35" />
    <path d={`M${polar(340, 222, 158, 248)} A158 158 0 0 1 ${polar(340, 222, 158, 292)} L${polar(340, 222, 120, 288)} A120 120 0 0 0 ${polar(340, 222, 120, 252)} Z`} fill={P.red} opacity="0.45" />
    <g transform="translate(340 222) scale(0.62)" opacity="0.92"><RumpfOben /></g>
    <path d="M182 217 H498 V227 H182 Z" fill={K} /><circle cx="340" cy="222" r="9" fill={P.white} stroke={K} strokeWidth="3" />
    {[1, 2, 3, 4].map(i => <Pfeil key={i} from={[340 + i * 39, 216]} to={[340 + i * 39, 216 - (i * 100 + 100) * 0.22]} c={P.blue} w={4} />)}
    {[2, 3, 4].map(i => <Pfeil key={i} from={[340 - i * 39, 228]} to={[340 - i * 39, 228 + (i * 100 - 100) * 0.22]} c={P.red} w={4} />)}
    <Bogen x={340} y={222} r={174} a={26} b={-26} w={5} /><Label x={340} y={86} a="middle" s={13}>Drehrichtung</Label>
    <Label x={518} y={160} c={P.blue} b s={19}>Vorlaufend</Label><Label x={518} y={182} s={15}>400 + 100 = </Label><Label x={518} y={204} b s={17}>500 kt</Label>
    <Label x={518} y={246} s={14}>Blatt schlägt hoch:</Label><Label x={518} y={264} s={14}>Anstellwinkel kleiner</Label>
    <Label x={12} y={160} c={P.red} b s={19}>Rücklaufend</Label><Label x={12} y={182} s={15}>400 − 100 =</Label><Label x={12} y={204} b s={17}>300 kt</Label>
    <Label x={12} y={246} s={14}>Blatt schlägt runter:</Label><Label x={12} y={264} s={14}>Anstellwinkel größer</Label>
    <Label x={12} y={338} c={P.red} b s={14}>Hier droht der</Label><Label x={12} y={356} c={P.red} b s={14}>Strömungsabriss</Label><Linie d="M112 326 L196 262" c={P.red} w={1.5} />
    <Label x={512} y={366} s={13}>Kreis innen: Luft</Label><Label x={512} y={383} s={13}>strömt von hinten an</Label><Linie d="M508 360 L334 236" w={1.2} />
    <Leiste y={406}>Beispielwerte an der Blattspitze. Rotor von oben, gegen den Uhrzeigersinn.</Leiste>
  </Bild>
)

const auto = (
  <Bild title="Ablauf der Autorotation vom Triebwerksausfall bis zum Aufsetzen" h={450}><Szene boden={350} h={450} /><defs><Spitze id="fl-auf" c={P.blue} /></defs>
    <path d="M430 350 H680 V362 H430 Z" fill="#8b979c" />{[[24, 372], [60, 388], [300, 366], [336, 380]].map(([x, y]) => <Baum key={x} x={x} y={y} />)}
    <path d="M20 62 H88 C200 70 330 230 432 276 C490 300 540 314 640 318" fill="none" stroke={P.white} strokeWidth="3" strokeDasharray="9 8" />
    <HeliSeite x={96} y={64} s={0.36} /><g transform="rotate(8 236 160)"><HeliSeite x={236} y={160} s={0.36} /></g><g transform="rotate(-17 424 262)"><HeliSeite x={424} y={262} s={0.36} /></g><HeliSeite x={602} y={327} s={0.36} />
    {[190, 220, 252, 284].map(x => <path key={x} d={`M${x} 216 V188`} stroke={P.blue} strokeWidth="4" markerEnd="url(#fl-auf)" />)}{[200, 236, 272].map(x => <path key={x} d={`M${x} 130 V108`} stroke={P.blue} strokeWidth="4" markerEnd="url(#fl-auf)" />)}
    {([[96, 112, 1], [308, 136, 2], [424, 312, 3], [498, 334, 4]] as const).map(([x, y, n]) => <g key={n}><circle cx={x} cy={y} r="13" fill={P.red} /><Label x={x} y={y + 6} a="middle" c={P.white} b s={16}>{n}</Label></g>)}
    {/* Drehzahlmesser */}
    <circle cx="590" cy="98" r="72" fill={K} /><circle cx="590" cy="98" r="66" fill="#141b22" /><path d={`M${polar(590, 98, 56, -20)} A56 56 0 0 1 ${polar(590, 98, 56, 60)}`} stroke="#5dbb63" strokeWidth="9" fill="none" /><path d={`M${polar(590, 98, 60, 64)} L${polar(590, 98, 46, 64)} M${polar(590, 98, 60, -24)} L${polar(590, 98, 46, -24)}`} stroke={P.red} strokeWidth="5" />
    {[-120, -90, -60, -30, 0, 30, 60, 90, 120].map(a => <path key={a} d={`M${polar(590, 98, 62, a)} L${polar(590, 98, 54, a)}`} stroke={P.white} strokeWidth="2" />)}<path d="M-3 8 L0 -50 L3 8 Z" fill={P.white} transform="translate(590 98) rotate(22)" /><circle cx="590" cy="98" r="6" fill={P.white} /><Label x={590} y={136} a="middle" c={P.white} s={13}>Rotor-U/min</Label>
    <rect y="390" width="680" height="60" fill={K} />
    {([[12, 'Collective senken', 'Freilauf trennt'], [184, 'Gleiten', 'Luft von unten treibt'], [356, 'Flare', 'Fahrt, Sinken abbauen'], [524, 'Abfangen', 'mit Collective']] as const).map(([x, t, u], i) => <g key={t}><circle cx={x + 11} cy="410" r="11" fill={P.red} /><Label x={x + 11} y={415} a="middle" c={P.white} b s={14}>{i + 1}</Label><Label x={x + 28} y={415} c={P.white} b s={14}>{t}</Label><Label x={x + 28} y={436} c="#b9c4cc" s={13}>{u}</Label></g>)}
  </Bild>
)

const hv = (
  <Bild title="Höhen-Geschwindigkeits-Diagramm" h={440}>
    <defs><Verlauf id="hv-h" von="#a9cbd5" bis="#f4e6c9" /><pattern id="hv-s" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#e9b3a4" /><rect width="4" height="10" fill="#dc8f7d" /></pattern></defs>
    <rect x="78" y="40" width="586" height="308" fill="url(#hv-h)" /><rect x="78" y="340" width="586" height="12" fill="#6d8a55" />
    <path d="M78 74 C150 92 232 140 240 196 C246 250 172 300 78 318 Z" fill="url(#hv-s)" stroke={P.red} strokeWidth="3.5" />
    <path d="M372 340 C420 318 470 308 540 306 H664 V340 Z" fill="url(#hv-s)" stroke={P.red} strokeWidth="3.5" />
    <path d="M86 331 C200 331 280 326 330 300 C400 262 470 170 640 84" fill="none" stroke={P.blue} strokeWidth="4" strokeDasharray="12 7" /><Pfeil from={[610, 100]} to={[646, 80]} c={P.blue} w={4} />
    <HeliSeite x={148} y={196} s={0.26} /><HeliSeite x={336} y={286} s={0.26} /><g transform="rotate(-10 520 138)"><HeliSeite x={520} y={138} s={0.26} /></g><g transform="rotate(4 580 322)"><HeliSeite x={580} y={320} s={0.2} /></g>
    <Label x={92} y={236} c={P.redDark} b s={15}>niedrig und</Label><Label x={92} y={254} c={P.redDark} b s={15}>langsam: meiden</Label><Label x={536} y={296} a="middle" c={P.redDark} b s={15}>tief und schnell: meiden</Label>
    <Label x={400} y={130} c={P.blue} b s={15} a="end">empfohlener</Label><Label x={400} y={148} c={P.blue} b s={15} a="end">Abflugweg</Label><Linie d="M404 142 L446 206" c={P.blue} w={1.5} />
    <Tafel x={276} y={52} w={226} h={48} c={P.ochre} t="Hoch genug" u="Zeit für die Autorotation" />
    <Linie d="M78 36 V352 H668" w={3} /><Label x={16} y={26} b>Höhe über Grund</Label><Label x={664} y={376} a="end" b>Fahrt</Label>
    <Leiste y={392} h={48}>Prinzip. Die echten Grenzen des Musters stehen im Flughandbuch.</Leiste>
  </Bild>
)

const vrs = (
  <Bild title="Vortex Ring State: Der Rotor sinkt in den eigenen Abwind" h={450}><Szene boden={366} h={450} /><defs><Spitze id="fl-w" c={P.red} /></defs>
    <HeliFront x={300} y={208} s={0.92} />
    {[-1, 1].map(d => <g key={d} transform={`translate(${300 + d * 176} 156) scale(${d} 1)`} fill="none" stroke={P.red} strokeLinecap="round">
      <ellipse rx="54" ry="46" fill={P.red} opacity="0.12" stroke="none" /><path d="M-30 -34 C-60 -14 -58 30 -18 44 C26 56 60 26 54 -10 C48 -44 4 -58 -22 -42" strokeWidth="5" markerEnd="url(#fl-w)" /><path d="M-22 -18 C-40 0 -28 28 0 28 C28 26 34 -4 18 -18 C8 -26 -6 -26 -12 -20" strokeWidth="4" markerEnd="url(#fl-w)" opacity="0.8" /></g>)}
    {[234, 366].map(x => <path key={x} d={`M${x} 166 V208`} stroke={P.red} strokeWidth="4" markerEnd="url(#fl-w)" />)}
    {[90, 510].map(x => <Pfeil key={x} from={[x, 330]} to={[x, 262]} c={P.blue} w={5} />)}{[172, 428].map(x => <Pfeil key={x} from={[x, 344]} to={[x, 284]} c={P.blue} w={5} />)}
    <Label x={300} y={350} a="middle" c={P.blue} b s={15}>Anströmung durch das Sinken</Label>
    <Pfeil from={[300, 40]} to={[300, 100]} c={K} w={7} /><Label x={314} y={62} b>sinkt schnell</Label>
    <Label x={16} y={32} c={P.red} b s={19}>Drei Bedingungen</Label><Label x={16} y={56} s={14}>1. Sinken ab ca. 300 ft/min</Label><Label x={16} y={76} s={14}>2. wenig Fahrt</Label><Label x={16} y={96} s={14}>3. Leistung liegt an</Label>
    <Pfeil from={[562, 190]} to={[660, 190]} c={P.ochre} w={9} /><Label x={668} y={226} a="end" c={P.ochre} b s={15}>seitlich heraus</Label><Label x={668} y={245} a="end" s={14}>oder Fahrt aufnehmen</Label>
    <rect y="384" width="680" height="66" fill={K} /><Label x={340} y={411} a="middle" c={P.white} b s={16}>Mehr Collective verstärkt das Sinken.</Label><Label x={340} y={434} a="middle" c="#b9c4cc" s={14}>Die Luft läuft am Rotorrand im Kreis: oben hinein, unten hinaus, außen zurück.</Label>
  </Bild>
)

/* Rollover: Drehpunkt linke Kufe bei (408, 330). */
const bodenres = (
  <Bild title="Bodenresonanz und Dynamic Rollover" h={460}><Szene boden={330} h={460} />
    <path d="M340 0 V386" stroke={P.white} strokeWidth="3" /><path d="M0 330 H340" stroke="#8b979c" strokeWidth="14" />
    <Label x={16} y={30} c={P.red} b s={19}>Bodenresonanz</Label><Label x={356} y={30} c={P.red} b s={19}>Dynamic Rollover</Label>
    <g opacity="0.25"><HeliFront x={176} y={272} s={0.8} rot={-5} /></g><g opacity="0.25"><HeliFront x={160} y={272} s={0.8} rot={5} /></g><HeliFront x={168} y={272} s={0.8} />
    <Bogen x={168} y={330} r={118} a={-78} b={-40} c={P.red} w={4} both /><Bogen x={168} y={330} r={118} a={40} b={78} c={P.red} w={4} both />
    <circle cx="96" cy="122" r="76" fill={P.paper} stroke={K} strokeWidth="2.5" />
    {[90, 210, 330].map(a => <path key={a} d={`M96 122 L${polar(96, 122, 64, a)}`} stroke={K} strokeWidth="2" strokeDasharray="3 4" opacity="0.6" />)}
    {[90, 232, 312].map(a => <path key={a} d={`M96 122 L${polar(96, 122, 66, a)}`} stroke={K} strokeWidth="8" strokeLinecap="round" />)}<circle cx="96" cy="122" r="9" fill={P.white} stroke={K} strokeWidth="3" />
    <Bogen x={96} y={122} r={48} a={210} b={230} c={P.ochre} w={3} /><Bogen x={96} y={122} r={48} a={330} b={314} c={P.ochre} w={3} /><circle cx="83" cy="122" r="6.5" fill={P.red} />
    <Label x={182} y={92} s={14}>Blätter verschoben:</Label><Label x={182} y={110} c={P.red} b s={14}>Schwerpunkt liegt</Label><Label x={182} y={128} c={P.red} b s={14}>neben der Mitte</Label><Linie d="M178 120 L92 122" c={P.red} w={1.3} />
    <clipPath id="bo-r"><rect x="342" width="338" height="400" /></clipPath><g clipPath="url(#bo-r)"><g transform="rotate(-20 414 328)"><HeliFront x={450} y={276} s={0.8} /></g></g>
    <g transform="rotate(-20 414 328)"><Pfeil from={[450, 218]} to={[450, 138]} c={P.blue} w={6} /></g><Label x={416} y={134} c={P.blue} b s={15}>Rotorschub</Label>
    <Pfeil from={[434, 268]} to={[434, 324]} c={P.ochre} w={6} />
    <circle cx="414" cy="329" r="9" fill={P.red} stroke={P.white} strokeWidth="3" /><Bogen x={414} y={329} r={150} a={56} b={24} c={P.red} w={6} />
    <Tafel x={532} y={262} w={140} h={54} c={P.red} t="Drehpunkt" u="Kufe hängt fest" /><Linie d="M532 300 L424 328" c={P.red} w={1.5} />
    <Label x={552} y={196} c={P.red} b s={15}>kippt weiter</Label>
    <rect y="372" width="680" height="88" fill={K} /><path d="M340 372 V460" stroke="#4a5965" strokeWidth="2" />
    <Label x={16} y={400} c={P.white} b s={16}>Drehzahl normal: abheben</Label><Label x={16} y={423} c={P.white} s={14}>zu niedrig: Gas zu, Collective ganz senken</Label><Label x={16} y={445} c="#b9c4cc" s={13}>betrifft Rotoren mit Schwenkgelenk</Label>
    <Label x={356} y={400} c={P.white} b s={16}>Collective zügig senken</Label><Label x={356} y={423} c={P.white} s={14}>nicht ruckartig</Label><Label x={356} y={445} c="#b9c4cc" s={13}>Gegen-Cyclic allein reicht nicht</Label>
  </Bild>
)

const aussen = (
  <Bild title="Landeplatz bei einer Außenlandung prüfen" h={470}><Szene boden={170} h={470} />
    <path d="M0 420 V250 L150 176 H520 L680 262 V420 Z" fill="#a9b97f" /><path d="M150 176 H520 L584 210 H86 Z" fill="#b9c78f" /><ellipse cx="330" cy="296" rx="150" ry="58" fill="#d9cda4" /><ellipse cx="330" cy="296" rx="150" ry="58" fill="none" stroke={P.white} strokeWidth="3" strokeDasharray="10 8" />
    <path d="M306 270 L300 322 M360 270 L364 322 M303 296 H362" stroke={P.white} strokeWidth="11" opacity="0.9" />
    {[[24, 262, 1.5], [58, 240, 1.3], [92, 222, 1.1], [14, 312, 1.9], [122, 206, 0.9], [150, 194, 0.8]].map(([x, y, s]) => <Baum key={x} x={x} y={y} s={s} />)}
    <g stroke={K} fill="none"><path d="M560 262 V126 M544 138 H576" strokeWidth="6" /><path d="M654 330 V150 M632 166 H676" strokeWidth="8" /><path d="M486 206 V118 M476 126 H496" strokeWidth="4" /><path d="M478 128 Q520 156 546 140 Q596 190 634 168 M494 128 Q540 158 574 140 Q628 188 674 168" strokeWidth="2" /></g>
    <path d="M452 340 V262" stroke={K} strokeWidth="4" /><path d="M452 262 L404 268 V280 L452 286 Z" fill={P.red} /><path d="M436 264 L422 266 V282 L436 284 Z" fill={P.white} />
    <path d="M60 84 C150 96 210 160 274 236" fill="none" stroke={P.white} strokeWidth="3" strokeDasharray="9 7" /><g transform="rotate(-6 136 96)"><HeliSeite x={136} y={96} s={0.42} /></g>
    <Pfeil from={[430, 226]} to={[356, 226]} c={P.blue} w={7} />
    {([[446, 222, 1], [330, 258, 2], [214, 330, 3], [604, 140, 4], [410, 330, 5]] as const).map(([x, y, n]) => <g key={n}><circle cx={x} cy={y} r="14" fill={P.red} stroke={P.white} strokeWidth="2.5" /><Label x={x} y={y + 6} a="middle" c={P.white} b s={16}>{n}</Label></g>)}
    <Linie d="M186 346 L236 346 L236 336" c={P.red} w={0} />
    <rect y="384" width="680" height="86" fill={K} />
    {([[16, 408, 1, 'Wind: dagegen anfliegen'], [16, 432, 2, 'Größe'], [122, 432, 3, 'Neigung'], [268, 408, 4, 'Hindernisse, Leitungen'], [268, 432, 5, 'Oberfläche: Staub, Schnee']] as const).map(([x, y, n, t]) => <g key={n}><circle cx={x + 9} cy={y - 5} r="10" fill={P.red} /><Label x={x + 9} y={y} a="middle" c={P.white} b s={13}>{n}</Label><Label x={x + 26} y={y} c={P.white} s={14}>{t}</Label></g>)}
    <Label x={16} y={458} c="#b9c4cc" s={13}>Brownout, Whiteout: Aufgewirbelter Staub oder Schnee nimmt die Sicht nach außen.</Label>
    <rect x="512" y="396" width="156" height="46" rx="6" fill="#2b3e50" /><Label x={524} y={415} c="#ffc93d" b s={14}>ELT</Label><Label x={556} y={415} c={P.white} s={14}>406 MHz</Label><Label x={556} y={434} c={P.white} s={14}>121,5 MHz</Label>
  </Bild>
)

export const flugBilder: Record<string, ReactNode> = { kraefte, drehmoment, boden, leistung, asym, auto, hv, vrs, bodenres, aussen }
