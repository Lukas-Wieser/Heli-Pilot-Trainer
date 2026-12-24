import type { ReactNode } from 'react'
import { Bild, Bogen, HeliFront, HeliOben, HeliSeite, Label, Leiste, Linie, P, Pfeil, polar, profilPfad } from './illustrations-basis'
import { rotorkopf } from './illustrations-rotorkopf'

const STAHL = '#d5dadb', DUNKEL = '#4a5965'
const Defs = () => <defs>
  <linearGradient id="ro-welle"><stop offset="0" stopColor="#7e8b96" /><stop offset="0.35" stopColor="#f2f5f6" /><stop offset="1" stopColor="#66737e" /></linearGradient>
  <linearGradient id="ro-quer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eef2f3" /><stop offset="1" stopColor="#8f9ca6" /></linearGradient>
  <linearGradient id="ro-blatt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#41566a" /><stop offset="1" stopColor={P.ink} /></linearGradient>
</defs>
const K = P.ink

/* Winkel exakt: Einstellwinkel 16°, Durchflusswinkel 6°, Anstellwinkel 10°. Scheitel in der Hinterkante. */
const V: [number, number] = [556, 296]
const strahl = (r: number, deg: number) => polar(V[0], V[1], r, 270 + deg)
const winkel = (r: number, a: number, b: number) => `M${strahl(r, a)} A${r} ${r} 0 0 1 ${strahl(r, b)}`
const profil = (
  <Bild title="Einstellwinkel und Anstellwinkel am Blattprofil"><Defs />
    {[0, 1, 2, 3].map(i => { const y = 92 + i * 52; return <g key={i} opacity="0.75"><Linie d={`M14 ${y} L${150 - i * 6} ${y + 14.3 - i * 0.6}`} c="#6fa9c4" w={3} /><path d="M0 0 L-14 -6 L-10 0 L-14 6 Z" fill="#6fa9c4" transform={`translate(${158 - i * 6} ${y + 15 - i * 0.6}) rotate(6)`} /></g> })}
    <path d={`M${strahl(440, 0)} L${V.join(' ')} L${strahl(440, 6)} Z`} fill={P.blue} opacity="0.16" />
    <path d={`M${strahl(400, 6)} L${V.join(' ')} L${strahl(400, 16)} Z`} fill={P.red} opacity="0.14" />
    <Linie d={`M${strahl(520, 0)} H640`} dash="9 7" /><Linie d={`M${strahl(505, 6)} L${V.join(' ')}`} c={P.blue} w={2.5} />
    <g transform={`translate(${strahl(340, 16)}) rotate(16)`}><path d={profilPfad(340, 0.13)} fill="url(#ro-blatt)" stroke={K} strokeWidth="2" /><path d="M10 -8 C40 -24 130 -24 220 -14" stroke="#8fa3b3" strokeWidth="3" fill="none" strokeLinecap="round" /><circle cx="85" r="6" fill={P.ochre} /></g>
    <Linie d={`M${strahl(505, 16)} L${V.join(' ')}`} c={P.red} w={2.5} dash="12 5 2 5" />
    <Linie d={winkel(455, 0, 16)} w={3} /><Linie d={winkel(385, 6, 16)} c={P.red} w={4} /><Linie d={winkel(385, 0, 6)} c={P.blue} w={4} />
    <Pfeil from={[312, 226]} to={[326, 92]} c={P.ochre} w={5} /><Label x={338} y={104} c={P.ochre} b>Auftrieb</Label><Label x={338} y={123} s={14}>senkrecht zur Anströmung</Label>
    <Label x={14} y={78} c={P.blue} b>Anströmung</Label>
    <Label x={92} y={325} b>Einstellwinkel</Label><Linie d="M104 308 L104 270" w={1.3} />
    <Label x={238} y={325} c={P.blue} b>Durchflusswinkel</Label><Linie d="M248 308 L178 280" c={P.blue} w={1.3} />
    <Label x={186} y={40} c={P.red} b>Anstellwinkel</Label><Linie d="M236 48 L180 228" c={P.red} w={1.3} />
    <Label x={666} y={286} a="end" s={14}>Rotorebene</Label><Label x={470} y={214} c={P.red} s={14}>Profilsehne</Label>
    <Leiste y={352} h={68}>{''}</Leiste><Label x={340} y={380} a="middle" c={P.white} s={16} b>Anstellwinkel = Einstellwinkel − Durchflusswinkel</Label><Label x={340} y={403} a="middle" c="#b9c4cc" s={14}>Zu groß: Die Strömung reißt ab.</Label>
  </Bild>
)

const Feld = ({ x, w = 216, t, c, children, u }: { x: number; w?: number; t: string; c: string; u: string; children: ReactNode }) =>
  <g transform={`translate(${x} 0)`}><rect x="0" y="12" width={w} height="396" rx="10" fill={P.white} /><rect x="0" y="12" width={w} height="6" fill={c} /><Label x={w / 2} y={44} a="middle" c={c} b s={19}>{t}</Label>{children}<Label x={w / 2} y={394} a="middle" s={15}>{u}</Label></g>
const steuer = (
  <Bild title="Collective, Cyclic und Pedale mit ihrer Wirkung"><Defs />
    <Feld x={10} t="Collective" c={P.blue} u="steigen und sinken">
      <path d="M14 206 H92 V196 H64 L56 184 H34 L26 196 H14 Z" fill={DUNKEL} />
      <g transform="rotate(-26 46 190)"><rect x="46" y="184" width="100" height="12" rx="5" fill="url(#ro-quer)" stroke={K} strokeWidth="2" /><rect x="112" y="179" width="58" height="22" rx="8" fill={K} /><path d="M120 180 V200 M127 180 V200 M134 180 V200 M141 180 V200" stroke="#7c8a96" strokeWidth="1.6" /><rect x="164" y="174" width="18" height="30" rx="5" fill={DUNKEL} stroke={K} strokeWidth="1.5" /><circle cx="173" cy="183" r="3.5" fill={P.red} /></g>
      <circle cx="46" cy="190" r="7" fill={STAHL} stroke={K} strokeWidth="2" /><Bogen x={46} y={190} r={156} a={40} b={86} c={P.blue} w={4} both />
      <Label x={18} y={76} s={14}>linke Hand,</Label><Label x={18} y={94} s={14}>mit Drehgriff</Label>
      <Linie d="M20 226 H196" c="#d9cfb8" /><HeliSeite x={96} y={302} s={0.36} /><Pfeil from={[182, 252]} to={[182, 350]} c={P.blue} w={5} both />
    </Feld>
    <Feld x={232} t="Cyclic" c={P.red} u="nicken und rollen">
      <path d="M78 212 C82 198 134 198 138 212 Z" fill={DUNKEL} /><path d="M108 202 C108 176 96 164 100 138" fill="none" stroke={K} strokeWidth="13" strokeLinecap="round" /><path d="M108 202 C108 176 96 164 100 138" fill="none" stroke="#aeb9c1" strokeWidth="8" strokeLinecap="round" />
      <path d="M88 146 C86 122 84 102 94 92 C104 86 118 90 118 102 C118 118 112 130 113 146 Z" fill={K} /><circle cx="103" cy="100" r="4" fill={P.red} /><path d="M117 106 l7 4 v9 l-9 -2 Z" fill={DUNKEL} />
      <Pfeil from={[80, 126]} to={[34, 126]} c={P.red} w={4} /><Pfeil from={[132, 126]} to={[180, 126]} c={P.red} w={4} />
      <Pfeil from={[134, 98]} to={[160, 70]} c={P.red} w={4} /><Pfeil from={[78, 158]} to={[50, 188]} c={P.red} w={4} />
      <Label x={18} y={76} s={14}>rechte Hand</Label>
      <Linie d="M20 226 H196" c="#d9cfb8" /><g><circle cx="108" cy="296" r="48" fill="#a9b97f" /><HeliOben x={108} y={296} s={0.34} /></g>
      {([[108, 252, 108, 232], [152, 296, 176, 296], [64, 296, 40, 296]] as const).map(([a, b, c, d]) => <Pfeil key={`${a}${b}`} from={[a, b]} to={[c, d]} c={P.red} w={5} />)}<Pfeil from={[108, 360]} to={[108, 380]} c={P.red} w={5} />
    </Feld>
    <Feld x={454} t="Pedale" c={P.ochre} u="um die Hochachse drehen">
      {[[52, 0], [128, 14]].map(([x, d]) => <g key={x} transform={`translate(${x} ${d})`}><path d="M18 158 V196" stroke={K} strokeWidth="9" /><path d="M18 158 V194" stroke="#aeb9c1" strokeWidth="5" /><rect x="-4" y="108" width="44" height="52" rx="6" fill={DUNKEL} stroke={K} strokeWidth="2" /><path d="M2 118 H34 M2 127 H34 M2 136 H34 M2 145 H34" stroke="#9fadb7" strokeWidth="2.5" /></g>)}
      <path d="M40 196 H176" stroke={K} strokeWidth="6" strokeLinecap="round" /><Pfeil from={[30, 176]} to={[30, 104]} c={P.ochre} w={5} /><Pfeil from={[188, 104]} to={[188, 176]} c={P.ochre} w={5} />
      <Label x={18} y={76} s={14}>Füße, steuern den</Label><Label x={18} y={94} s={14}>Heckrotorschub</Label>
      <Linie d="M20 226 H196" c="#d9cfb8" /><circle cx="108" cy="296" r="48" fill="#a9b97f" /><HeliOben x={108} y={296} s={0.34} /><Bogen x={108} y={296} r={58} a={-50} b={50} c={P.ochre} w={5} both />
    </Feld>
  </Bild>
)

/** Rotorkopf mit Taumelscheibe. kipp in Grad, hub in px, links/rechts = Einstellwinkel der Blätter. */
const TS = ({ kipp, hub, li, re }: { kipp: number; hub: number; li: number; re: number }) => {
  const y = 236 - hub, dy = Math.tan(kipp * Math.PI / 180) * 62, l = y - 12 - dy, r = y - 12 + dy
  const schnitt = (x: number, w: number) => <g transform={`translate(${x} 68)`}><circle r="35" fill={P.white} stroke={K} strokeWidth="2" /><path d="M-27 0 H27" stroke={P.soft} strokeWidth="1" strokeDasharray="4 3" /><g transform={`rotate(${w})`}><path d={profilPfad(52, 0.17)} fill={K} transform="translate(-26 0)" /></g><Label x={0} y={27} a="middle" s={13} b>{w}°</Label></g>
  return <g>
    <path d="M-60 126 L-150 120 V131 L-60 138 Z M60 126 L150 120 V131 L60 138 Z" fill="url(#ro-blatt)" />
    <rect x="-9" y="112" width="18" height="246" fill="url(#ro-welle)" stroke={K} strokeWidth="2" />
    <path d="M-30 122 H30 V142 H-30 Z" fill={P.blue} stroke={K} strokeWidth="2" /><circle cx="0" cy="118" r="10" fill={STAHL} stroke={K} strokeWidth="2" />
    {[-1, 1].map(d => <g key={d}><rect x={d < 0 ? -70 : 30} y="124" width="40" height="16" rx="3" fill="url(#ro-quer)" stroke={K} strokeWidth="1.6" /><path d={`M${d * 44} 138 L${d * 62} ${(d < 0 ? l : r) - 57}`} stroke={K} strokeWidth="7" strokeLinecap="round" /></g>)}
    {([[-62, l], [62, r]] as const).map(([x, e]) => <g key={x}><path d={`M${x} ${e - 57} V${e}`} stroke={K} strokeWidth="7" /><path d={`M${x} ${e - 53} V${e - 4}`} stroke="#eab558" strokeWidth="3.6" /><circle cx={x} cy={e - 57} r="5" fill={STAHL} stroke={K} strokeWidth="1.6" /><circle cx={x} cy={e} r="5" fill={STAHL} stroke={K} strokeWidth="1.6" /></g>)}
    <circle cx="0" cy={y} r="17" fill="url(#ro-quer)" stroke={K} strokeWidth="2" />
    <g transform={`rotate(${kipp} 0 ${y})`}>
      <rect x="-74" y={y - 13} width="148" height="12" rx="4" fill="#eab558" stroke={K} strokeWidth="1.8" />{[-58, -46, 46, 58].map(x => <circle key={x} cx={x} cy={y + 1} r="3" fill={P.white} stroke={K} strokeWidth="1.2" />)}
      <rect x="-68" y={y + 3} width="136" height="13" rx="4" fill="#9aa7b1" stroke={K} strokeWidth="1.8" />
    </g>
    {([[-48, -1], [48, 1]] as const).map(([x, d]) => { const e = y + 14 + d * Math.tan(kipp * Math.PI / 180) * 48; return <g key={x}><path d={`M${x} ${e} V318`} stroke={K} strokeWidth="6" /><path d={`M${x} ${e + 3} V318`} stroke="#e9edef" strokeWidth="3" /><rect x={x - 9} y="296" width="18" height="46" rx="3" fill="url(#ro-welle)" stroke={K} strokeWidth="1.8" /></g> })}
    <path d="M-90 342 H90 V356 H-90 Z" fill={DUNKEL} />
    {schnitt(-112, li)}{schnitt(112, re)}<Linie d="M-126 100 L-130 118 M126 100 L130 118" w={1.3} />
  </g>
}
const taumel = (
  <Bild title="Taumelscheibe bei Collective und Cyclic"><Defs />
    <path d="M340 14 V176 M340 336 V372" stroke="#d3c7ab" strokeWidth="2" />
    <g transform="translate(170 0)"><Label x={0} y={26} a="middle" c={P.blue} b s={19}>Collective: heben</Label><TS kipp={0} hub={18} li={12} re={12} /><Pfeil from={[-102, 272]} to={[-102, 214]} c={P.blue} w={5} /></g>
    <g transform="translate(510 0)"><Label x={0} y={26} a="middle" c={P.red} b s={19}>Cyclic: kippen</Label><TS kipp={-10} hub={4} li={5} re={13} /><Pfeil from={[-104, 214]} to={[-104, 268]} c={P.red} w={5} /><Pfeil from={[104, 262]} to={[104, 208]} c={P.red} w={5} /></g>
    <g><Label x={340} y={196} a="middle" s={14}>Stoßstange</Label><Label x={340} y={228} a="middle" s={14} c={P.ochre} b>dreht mit</Label><Label x={340} y={254} a="middle" s={14} c={P.soft} b>steht</Label><Label x={340} y={326} a="middle" s={14}>Servo</Label></g>
    <Linie d="M300 191 H236" w={1.2} /><Linie d="M305 223 L248 213" w={1.2} /><Linie d="M320 249 L242 231" w={1.2} /><Linie d="M318 321 H230" w={1.2} />
    <Leiste>Kreiselwirkung: Die Eingabe wirkt etwa 90° später im Umlauf.</Leiste>
  </Bild>
)

const bumping = (
  <Bild title="Mast Bumping bei niedrigem g"><Defs />
    <rect width="340" height="352" fill="#dbe7e6" /><rect x="340" width="340" height="352" fill="#f1d9c6" />
    <Label x={16} y={30} c={P.blue} b s={19}>Normal: 1 g</Label><Label x={356} y={30} c={P.red} b s={19}>Low-g: Schub fehlt</Label>
    <HeliFront x={104} y={208} s={0.5} hinten /><Pfeil from={[104, 170]} to={[104, 84]} c={P.blue} w={6} /><Pfeil from={[104, 214]} to={[104, 300]} c={P.ink} w={6} /><Label x={114} y={88} s={14}>Rotorschub</Label><Label x={114} y={292} s={14}>Gewicht</Label>
    <g><HeliFront x={446} y={212} s={0.5} rot={24} rotor={false} hinten /><path d="M457 182 L460 176" stroke={K} strokeWidth="4" /><path d="M366 172 Q412 176 454 176 V179 Q412 180 366 176 Z M554 172 Q506 176 464 176 V179 Q506 180 554 176 Z" fill={K} /><rect x="452" y="173" width="14" height="6" rx="3" fill={K} /></g>
    <Pfeil from={[462, 200]} to={[516, 200]} c={P.ochre} w={5} /><Label x={474} y={234} s={14}>Heckrotorschub</Label>
    <Bogen x={446} y={212} r={64} a={126} b={178} c={P.red} w={5} /><Label x={356} y={308} s={14} c={P.red} b>Rumpf rollt nach rechts</Label>
    {/* Lupe */}
    {([[254, 0, P.blue], [594, 21, P.red]] as const).map(([x, w, c]) => <g key={x} transform={`translate(${x} 142)`}>
      <clipPath id={`mb-${x}`}><circle r="70" /></clipPath><circle r="74" fill={c} /><circle r="70" fill={P.paper} />
      <g clipPath={`url(#mb-${x})`}><g transform={`rotate(${w} 0 -14)`}><rect x="-12" y="-14" width="24" height="110" fill="url(#ro-welle)" stroke={K} strokeWidth="2.5" /></g>
        <path d="M-80 -24 H-34 V-4 H-80 Z M80 -24 H34 V-4 H80 Z" fill="url(#ro-blatt)" /><path d="M-40 -28 H40 V0 H28 V22 H20 V0 H-20 V22 H-28 V0 H-40 Z" fill="#8fb6ca" stroke={K} strokeWidth="2.2" /><circle cy="-14" r="9" fill={P.white} stroke={K} strokeWidth="2.5" /></g>
      {w > 0 && <path d="M-25 26 l-5 -12 l-10 8 l3 -13 l-13 -1 l11 -7 l-7 -11 l13 4 l4 -12 l6 11" fill="#ffc93d" stroke={P.red} strokeWidth="2" strokeLinejoin="round" />}</g>)}
    <Label x={254} y={56} a="middle" s={14}>Nabe frei</Label><Label x={594} y={56} a="middle" s={14} c={P.red} b>Nabe trifft Mast</Label>
    <Label x={254} y={318} a="middle" s={13} c={P.soft}>Ansicht von hinten</Label>
    <Leiste y={352} h={68}>{''}</Leiste><Label x={340} y={381} a="middle" c={P.white} b s={16}>Zuerst Cyclic sanft ziehen, dann erst das Rollen ausgleichen.</Label><Label x={340} y={404} a="middle" c="#b9c4cc" s={14}>Gefährdet sind Zweiblattrotoren mit Wippgelenk.</Label>
  </Bild>
)

export const rotorBilder: Record<string, ReactNode> = { profil, steuer, taumel, rotorkopf, bumping }
