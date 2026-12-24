import type { ComponentProps, ReactNode } from 'react'
import { Bild, Bogen, Label, Leiste, Linie, P, Pfeil } from './illustrations-basis'

/* Quellen: vollgelenkig nach TM 55-1520-240-23-4 (CH-47D, Rotary-Wing Head), halbstarr nach Bell 505 Maintenance Guide,
   lagerlos nach ERF-Beiträgen zu EC135/H145. Die Blätter zeigen nach links, damit die Vorderkante mit dem Steuerhorn
   bei Linksdrehung zum Betrachter zeigt. Gezeichnet wird nach rechts und dann gespiegelt. */
const K = P.ink, GELB = '#eab558', STAHL = '#d5dadb', GRAU = '#9aa7b1', DUNKEL = '#4a5965', TRENN = '#d3c7ab'
const s2 = { stroke: K, strokeWidth: 2, strokeLinejoin: 'round' } as const
const s1 = { stroke: K, strokeWidth: 1.4, strokeLinejoin: 'round' } as const

const Spiegel = ({ children }: { children: ReactNode }) => <g transform="matrix(-1 0 0 1 680 0)">{children}</g>
/** Beschriftung in den Koordinaten der ungespiegelten Zeichnung. */
const L = ({ x, a = 'start', ...r }: ComponentProps<typeof Label>) =>
  <Label x={680 - x} a={a === 'start' ? 'end' : a === 'end' ? 'start' : 'middle'} {...r} />
const Zeig = ({ d, x, y }: { d: string; x: number; y: number }) => <><Linie d={d} w={1.3} /><circle cx={x} cy={y} r="3" fill={P.paper} stroke={K} strokeWidth="1.5" /></>

/** Stange mit Gelenkköpfen (Stoßstange). */
const Stange = ({ x, y1, y2, offen }: { x: number; y1: number; y2: number; offen?: boolean }) => <g>
  <path d={`M${x} ${y1} V${y2}`} stroke={K} strokeWidth="9" /><path d={`M${x} ${y1} V${y2}`} stroke={GELB} strokeWidth="5.4" />
  <path d={`M${x - 5.5} ${y1 + 15} h11 M${x - 5.5} ${y1 + 20} h11`} stroke={K} strokeWidth="2" />
  {[y1, ...(offen ? [] : [y2])].map(y => <g key={y}><circle cx={x} cy={y} r="8" fill={STAHL} {...s2} /><circle cx={x} cy={y} r="3.2" fill={DUNKEL} /></g>)}
</g>
/** Wälzlager im Schnitt: Käfig mit Rollen, oben und unten. */
const Lager = ({ x, w, o, u, h, n = 2 }: { x: number; w: number; o: number; u: number; h: number; n?: number }) => <g>{[o, u].map(y => <g key={y}>
  <rect x={x} y={y} width={w} height={h} fill={P.white} {...s1} />{Array.from({ length: n }, (_, i) => <circle key={i} cx={x + w * (i + 0.5) / n} cy={y + h / 2} r={h / 2 - 1.6} fill={P.blue} stroke={K} strokeWidth="1" />)}
</g>)}</g>

const Defs = () => <defs>
  <linearGradient id="rk-welle"><stop offset="0" stopColor="#7e8b96" /><stop offset="0.35" stopColor="#f2f5f6" /><stop offset="1" stopColor="#66737e" /></linearGradient>
  <linearGradient id="rk-quer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8f9ca6" /><stop offset="0.35" stopColor="#f4f7f8" /><stop offset="1" stopColor="#7e8b96" /></linearGradient>
  <linearGradient id="rk-blatt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4b6176" /><stop offset="1" stopColor={K} /></linearGradient>
  <linearGradient id="rk-nabe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f86ad" /><stop offset="1" stopColor="#1b4f6e" /></linearGradient>
  <pattern id="rk-schnitt" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#a9c6d4" /><path d="M0 0 V7" stroke={P.blue} strokeWidth="2.4" /></pattern>
  <pattern id="rk-stahl" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><rect width="6" height="6" fill="#e4e8ea" /><path d="M0 0 V6" stroke="#93a0aa" strokeWidth="1.8" /></pattern>
</defs>

/** Vollgelenkig, Schnitt von der Seite. Rotorachse x = 76, Blattachse y = 156. */
const Seite = () => <g>
  {/* Taumelscheibe, Mast, Mitnehmer */}
  <rect x="58" y="112" width="36" height="246" fill="url(#rk-welle)" {...s2} />
  <circle cx="76" cy="304" r="28" fill="url(#rk-quer)" {...s2} /><rect x="58" y="268" width="36" height="90" fill="url(#rk-welle)" /><path d="M58 268 V358 M94 268 V358" stroke={K} strokeWidth="2" />
  {[1, -1].map(d => <g key={d} transform={`translate(76 0) scale(${d} 1)`}>
    <path d="M24 292 H62 V318 H24 Q30 304 24 292 Z" fill={GRAU} {...s2} /><circle cx="69" cy="299" r="5" fill={P.white} {...s1} /><circle cx="69" cy="311" r="5" fill={P.white} {...s1} />
    <path d="M76 290 H104 V298 H128 V312 H104 V320 H76 Z" fill={GELB} {...s2} />
  </g>)}
  <path d="M122 318 V358" stroke={K} strokeWidth="11" /><path d="M122 320 V358" stroke="#e9edef" strokeWidth="7" /><circle cx="122" cy="318" r="7" fill={STAHL} {...s2} />
  <path d="M100 253 L146 264 L168 290" fill="none" stroke={K} strokeWidth="9" strokeLinejoin="round" /><path d="M100 253 L146 264 L168 290" fill="none" stroke={GELB} strokeWidth="5" strokeLinejoin="round" /><circle cx="146" cy="264" r="5" fill={STAHL} {...s1} /><circle cx="168" cy="290" r="5" fill={STAHL} {...s1} />
  <rect x="50" y="244" width="52" height="18" rx="3" fill={GELB} {...s2} />
  {/* Nabe im Schnitt */}
  <path d="M-6 126 H132 Q152 122 172 134 L186 156 L172 178 Q160 188 148 186 V206 H-6 Z" fill="url(#rk-schnitt)" {...s2} />
  <rect x="56" y="112" width="40" height="100" fill="url(#rk-welle)" {...s2} />{[62, 68, 74, 80, 86].map(x => <path key={x} d={`M${x + 1} 128 V204`} stroke={DUNKEL} strokeWidth="1.6" />)}
  <path d="M48 106 H104 V120 H48 Z" fill={STAHL} {...s2} /><path d="M60 106 V120 M72 106 V120 M84 106 V120 M94 106 V120" stroke={K} strokeWidth="1.3" /><path d="M56 98 H96 V106 H56 Z" fill={DUNKEL} {...s1} />
  {/* Zapfen (steht zur Drehung um die Blattachse fest) */}
  <path d="M160 129 C178 129 184 141 202 141 H342 V171 H202 C184 171 178 183 170 184 V200 H156 V183 C138 180 132 168 132 156 C132 141 144 129 160 129 Z" fill="url(#rk-stahl)" {...s2} />
  <path d="M136 188 H150 V200 H136 Z" fill={P.redDark} {...s1} />
  <rect x="206" y="148" width="136" height="16" fill={P.paper} {...s1} />
  {/* Schlaggelenk */}
  <circle cx="160" cy="156" r="19" fill={P.white} {...s2} />{Array.from({ length: 10 }, (_, i) => <circle key={i} cx={160 + 15.4 * Math.cos(i * Math.PI / 5)} cy={156 + 15.4 * Math.sin(i * Math.PI / 5)} r="3" fill={P.blue} stroke={K} strokeWidth="0.8" />)}<circle cx="160" cy="156" r="11.5" fill={P.red} {...s2} /><circle cx="160" cy="156" r="4" fill={P.white} {...s1} />
  {/* Blatthülse im Schnitt mit Lagern */}
  <path d="M226 114 H456 Q464 114 464 122 V134 H400 V178 H464 V190 Q464 198 456 198 H226 V184 H352 V128 H226 Z" fill="url(#rk-schnitt)" {...s2} />
  <Lager x={234} w={34} o={128} u={171} h={13} /><Lager x={304} w={34} o={128} u={171} h={13} />
  {/* Zug-Torsions-Element */}
  <path d="M218 150 H372 V162 H218 Z" fill={P.ochre} {...s1} /><path d="M218 153 H372 M218 156 H372 M218 159 H372" stroke="#7a4c06" strokeWidth="0.9" />
  {[218, 374].map(x => <g key={x}><rect x={x - 8} y="146" width="16" height="20" rx="3" fill={STAHL} {...s1} /><circle cx={x} cy="156" r="4.5" fill={DUNKEL} /></g>)}
  {/* Blatt mit Schwenkbolzen */}
  <path d="M408 138 H470 L498 140 H690 V172 H498 L470 174 H408 Z" fill="url(#rk-blatt)" {...s2} /><path d="M500 145 H690" stroke="#8299ab" strokeWidth="2" />{[478, 494, 510].map(x => <circle key={x} cx={x} cy="157" r="4" fill={STAHL} {...s1} />)}
  <rect x="423" y="104" width="18" height="104" fill={P.ochre} {...s2} /><path d="M429 106 V206" stroke="#f0c878" strokeWidth="3" /><path d="M416 98 H448 V108 H416 Z M416 204 H448 V214 H416 Z" fill={STAHL} {...s2} />
  {/* Steuerhorn vor der Hülse, Stoßstange zur drehenden Taumelscheibe */}
  <Stange x={196} y1={214} y2={304} />
  <path d="M236 178 H268 V200 C250 204 236 222 204 222 L200 206 C222 204 228 196 236 192 Z" fill={P.blue} {...s2} /><circle cx="252" cy="188" r="4" fill={STAHL} {...s1} /><circle cx="196" cy="214" r="8" fill={STAHL} {...s2} /><circle cx="196" cy="214" r="3.2" fill={DUNKEL} />
</g>

/** Dieselbe Mechanik von oben. Vorderkante unten, Dämpfer an der Hinterkante. */
const Oben = () => <g transform="translate(0 448)">
  {[120, 240].map(r => <g key={r} transform={`rotate(${r} 76 0)`}><path d="M100 -20 H146 V20 H100 Z" fill="url(#rk-nabe)" {...s2} /><path d="M150 -13 H200 V13 H150 Z" fill="url(#rk-quer)" {...s2} /><rect x="146" y="-27" width="14" height="54" rx="3" fill={P.red} {...s2} /></g>)}
  <path d="M170 -15 H230 V15 H170 Z" fill="url(#rk-quer)" {...s2} /><path d="M140 -20 H178 V20 H140 Z" fill="url(#rk-quer)" {...s2} />
  <circle cx="76" r="42" fill="url(#rk-nabe)" {...s2} /><path d="M104 -36 H172 V-20 H128 V20 H172 V36 H104 Z" fill="url(#rk-nabe)" {...s2} /><rect x="152" y="-44" width="16" height="88" rx="3" fill={P.red} {...s2} /><path d="M157 -42 V42" stroke="#ef8f7f" strokeWidth="2.5" />
  <circle cx="76" r="26" fill={STAHL} {...s2} /><circle cx="76" r="16" fill={DUNKEL} {...s1} />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M76 -26 V-21" stroke={K} strokeWidth="2" transform={`rotate(${i * 30} 76 0)`} />)}
  {/* Blatt */}
  <path d="M432 -20 H476 C500 -20 512 -56 546 -58 H690 V28 H546 C516 28 500 20 476 20 H432 Z" fill="url(#rk-blatt)" {...s2} /><path d="M546 21 H690" stroke="#9db1c1" strokeWidth="4" /><path d="M546 -30 H690" stroke="#6b8195" strokeWidth="1.2" />{[488, 508].flatMap(x => [-10, 10].map(y => <circle key={`${x}${y}`} cx={x} cy={y} r="4" fill={STAHL} {...s1} />))}
  {/* Blatthülse mit Gabel */}
  <path d="M226 -36 H372 C400 -36 412 -26 432 -26 A26 26 0 0 1 432 26 C412 26 400 36 372 36 H226 Z" fill="url(#rk-nabe)" {...s2} />{[236, 362].map(x => <path key={x} d={`M${x} -36 V36`} stroke={K} strokeWidth="1.2" />)}{[-26, 0, 26].map(y => <circle key={y} cx="231" cy={y} r="2.4" fill={STAHL} />)}
  <circle cx="432" r="16" fill={STAHL} {...s2} /><circle cx="432" r="9" fill={P.ochre} {...s2} />
  {/* Steuerhorn */}
  <path d="M236 30 H272 V42 C250 48 232 62 200 62 L192 46 C216 46 226 40 236 34 Z" fill={P.blue} {...s2} /><circle cx="196" cy="54" r="8" fill={STAHL} {...s2} /><circle cx="196" cy="54" r="3.2" fill={DUNKEL} />
  {/* Schwenkdämpfer */}
  <path d="M306 -34 V-62 H326 V-34 Z M504 -38 L512 -64 H532 L534 -52 Z" fill={P.blue} {...s2} />
  <path d="M430 -56 H520" stroke={K} strokeWidth="9" /><path d="M430 -56 H520" stroke="#eef2f3" strokeWidth="5" /><rect x="326" y="-68" width="110" height="24" rx="4" fill="url(#rk-quer)" {...s2} /><path d="M340 -68 V-44 M422 -68 V-44" stroke={K} strokeWidth="1.4" /><rect x="342" y="-60" width="78" height="8" fill={P.red} opacity="0.75" />
  <circle cx="316" cy="-56" r="7" fill={STAHL} {...s2} /><circle cx="522" cy="-56" r="7" fill={STAHL} {...s2} />
</g>

/** Halbstarr. Ursprung in der Wippachse; die Blattachse liegt tiefer (unterhängt). */
const Wippe = () => {
  const arm = <g>
    <path d="M30 10 H98 V26 H30 Z" fill="url(#rk-stahl)" {...s1} />
    <path d="M52 -2 H134 V8 H112 V28 H134 V38 H52 V30 H104 V6 H52 Z" fill="url(#rk-schnitt)" {...s1} />
    <Lager x={56} w={15} o={5} u={24} h={7} n={2} /><Lager x={82} w={15} o={5} u={24} h={7} n={2} />
    <rect x="36" y="15" width="70" height="6" fill={P.ochre} {...s1} /><circle cx="36" cy="18" r="4" fill={STAHL} {...s1} /><circle cx="107" cy="18" r="4.5" fill={STAHL} {...s1} />
    <path d="M116 10 H178 V26 H116 Z" fill="url(#rk-blatt)" {...s1} /><path d="M140 13 H178" stroke="#8299ab" strokeWidth="1.5" />
    <rect x="121" y="-6" width="8" height="48" fill={STAHL} {...s1} />
  </g>
  return <g transform="translate(170 682)">
    <g transform="rotate(-5)"><path d="M58 30 L46 52" stroke={K} strokeWidth="9" /><path d="M58 30 L46 52" stroke={P.blue} strokeWidth="5" /></g><Stange x={50} y1={48} y2={132} offen />
    <rect x="-11" y="-30" width="22" height="162" fill="url(#rk-welle)" {...s2} />
    <g transform="rotate(-5)">{arm}<g transform="scale(-1 1)">{arm}</g>
      <path d="M-46 4 H-26 V-14 H26 V4 H46 V32 H-46 Z" fill="url(#rk-nabe)" {...s2} />
      <path d="M-74 28 H-58 V38 L-48 56 L-60 60 L-74 42 Z" fill={P.blue} {...s1} /></g>
    <Stange x={-49} y1={60} y2={132} offen />
    <rect x="-20" y="-40" width="40" height="13" fill={STAHL} {...s2} /><path d="M-10 -40 V-27 M0 -40 V-27 M10 -40 V-27" stroke={K} strokeWidth="1.2" />
    <circle r="12" fill={P.white} {...s2} /><circle r="8" fill={P.red} {...s1} /><circle r="3" fill={P.white} {...s1} />
  </g>
}

/** Lagerlos, Blatt nach rechts gezeichnet (wird gespiegelt). Rotorachse x = 48, Blattachse y = 682. */
const Lagerlos = () => <g transform="translate(48 682)">
  <path d="M-62 8 H58 V22 H40 C28 24 24 34 24 50 V132 H-24 V50 C-24 34 -28 24 -40 22 H-62 Z" fill="url(#rk-welle)" {...s2} />
  <path d="M-62 -10 H-32 V8 H-62 Z" fill={P.ochre} {...s2} />
  {/* Flexbeam mit weichen Lagen */}
  <path d="M30 -10 H62 C74 -10 78 -4 92 -4 H190 C206 -4 212 -8 222 -8 V8 C212 8 206 4 190 4 H92 C78 4 74 8 62 8 H30 Z" fill={P.ochre} {...s2} /><path d="M32 -4 H60 C74 -4 80 -1.5 94 -1.5 H220 M32 2 H60 C74 2 80 1.5 94 1.5 H220" stroke="#7a4c06" strokeWidth="0.9" fill="none" />
  <path d="M40 -20 H52 V32 H40 Z" fill={STAHL} {...s2} /><path d="M36 -22 H56 V-12 H36 Z M36 24 H56 V34 H36 Z" fill={DUNKEL} {...s1} />
  {/* Dämpfer zwischen Flexbeam und Steuertüte */}
  {[-16, 5].map(y => <g key={y}><rect x="90" y={y} width="24" height="11" fill={P.red} {...s1} /><path d={`M91 ${y + 3.7} H113 M91 ${y + 7.4} H113`} stroke={P.white} strokeWidth="1.3" /></g>)}
  {/* Steuertüte im Schnitt, geht in die Blatthaut über */}
  <path d="M82 -24 H214 L250 -15 H292 V-9 H222 L212 -16 H82 Z M82 24 H214 L250 15 H292 V9 H222 L212 16 H82 Z" fill="url(#rk-schnitt)" {...s1} />
  <path d="M222 -9 H292 V9 H222 Z" fill="url(#rk-blatt)" {...s1} />
  <Stange x={74} y1={50} y2={132} offen />
  <path d="M90 18 H118 V34 C104 38 96 56 78 58 L70 44 C84 40 86 32 90 30 Z" fill={P.blue} {...s2} /><circle cx="104" cy="27" r="3.5" fill={STAHL} {...s1} /><circle cx="74" cy="50" r="8" fill={STAHL} {...s2} /><circle cx="74" cy="50" r="3.2" fill={DUNKEL} />
</g>

export const rotorkopf = (
  <Bild title="Rotorkopf-Bauarten im Schnitt: vollgelenkig, halbstarr, lagerlos" h={860}><Defs />
    <Label x={16} y={30} c={P.red} b s={19}>Vollgelenkig</Label><Label x={136} y={30} s={14} c={P.soft}>Beispiel CH-47, Schnitt von der Seite</Label>
    <Spiegel><Seite /><Bogen x={160} y={156} r={494} a={85} b={95} c={P.red} w={4} both /><Bogen x={580} y={156} r={29} a={-50} b={230} c="#4f9cc4" w={4} both />
      <Zeig d="M160 145 V90" x={160} y={148} /><Zeig d="M286 134 V100 H251 V130 M286 100 V90" x={251} y={134} /><Zeig d="M432 112 V90" x={432} y={116} /><Zeig d="M286 156 V226" x={286} y={156} /><Zeig d="M376 190 V222 H396 V226" x={376} y={190} />
      <Linie d="M143 200 L134 222" w={1.3} /><Linie d="M212 278 H202" w={1.3} /><Linie d="M212 300 H200" w={1.3} /><Linie d="M212 330 L134 312" w={1.3} /></Spiegel>
    <L x={156} y={66} a="middle" c={P.red} b>Schlaggelenk</L><L x={156} y={84} a="middle" s={14}>Bolzen waagerecht</L>
    <L x={296} y={66} a="middle" c={P.blue} b>Verstelllager</L><L x={296} y={84} a="middle" s={14}>Hülse dreht sich</L>
    <L x={432} y={66} a="middle" c={P.ochre} b>Schwenkgelenk</L><L x={432} y={84} a="middle" s={14}>Bolzen senkrecht</L>
    <L x={664} y={98} a="end" s={14} c={P.red}>schlagen</L><L x={580} y={208} a="middle" s={14} c={P.blue}>verstellen</L>
    <L x={106} y={236} s={13}>Anschlag</L>
    <L x={216} y={283} s={14}>Stoßstange</L><L x={216} y={305} s={14}>dreht mit</L><L x={216} y={335} s={14}>steht, vom Servo bewegt</L>
    <L x={226} y={241} s={14}>Zug-Torsions-Element</L><L x={286} y={258} a="middle" s={14}>hält das Blatt</L><L x={398} y={236} s={14}>Blatthülse</L>
    <g><rect x="16" y="252" width="262" height="74" fill={P.white} /><rect x="16" y="252" width="5" height="74" fill={P.blue} /><Label x={32} y={274} s={15} b>Weg der Steuerung</Label><Label x={32} y={294} s={14}>Servo, Taumelscheibe, Stoßstange,</Label><Label x={32} y={312} s={14}>Steuerhorn, Blatthülse, Blatt</Label></g>
    <path d="M0 360 H680" stroke={TRENN} strokeWidth="2" />
    <Label x={16} y={382} s={14} c={P.soft}>Dasselbe von oben</Label>
    <clipPath id="rk-ob"><rect y="361" width="680" height="170" /></clipPath><Spiegel><g clipPath="url(#rk-ob)"><Oben /></g><Bogen x={432} y={448} r={226} a={83} b={97} c="#f3b94f" w={4} both /><Pfeil from={[596, 480]} to={[596, 514]} c={P.red} w={5} />
      <Zeig d="M432 448 V500" x={432} y={448} /><Linie d="M160 494 V502" w={1.3} /><Linie d="M206 506 L222 512" w={1.3} /></Spiegel>
    <L x={380} y={376} a="middle" b s={15}>Schwenkdämpfer</L><L x={432} y={517} a="middle" c={P.ochre} b s={15}>Schwenkgelenk</L><L x={226} y={518} s={15} c={P.blue} b>Steuerhorn</L><L x={186} y={518} a="end" s={15} c={P.red} b>Schlaggelenk</L>
    <L x={584} y={512} a="end" s={14} c={P.red}>Drehrichtung</L><L x={642} y={453} a="end" s={14} c="#f3b94f">schwenken</L>
    <path d="M0 532 H680 M340 532 V826" stroke={TRENN} strokeWidth="2" />
    <Label x={16} y={560} c={P.red} b s={19}>Halbstarr (Wippe)</Label><Label x={16} y={578} s={13} c={P.soft}>Beispiel Bell 505</Label>
    <Wippe /><Bogen x={170} y={682} r={158} a={78} b={92} c={P.red} w={3.5} both />
    <Zeig d="M170 682 L204 622" x={170} y={682} /><Label x={180} y={616} c={P.red} b s={15}>Wippgelenk für beide</Label>
    <Zeig d="M84 688 L72 640" x={84} y={689} /><Label x={16} y={616} s={14}>Blattgriff dreht</Label><Label x={16} y={633} s={14}>auf zwei Lagern</Label>
    <Linie d="M46 736 V758" w={1.3} /><Label x={16} y={774} s={14}>Blattbolzen</Label>
    <Linie d="M200 714 V768 H236" w={1.3} /><Label x={240} y={756} s={14}>Joch, hängt</Label><Label x={240} y={773} s={14}>unter dem</Label><Label x={240} y={790} s={14}>Wippgelenk</Label>
    <Label x={16} y={810} s={14}>Stoßstange</Label><Linie d="M94 805 H114" w={1.3} />
    <Label x={356} y={560} c={P.red} b s={19}>Gelenklos, lagerlos</Label><Label x={356} y={578} s={13} c={P.soft}>Beispiel EC135</Label>
    <clipPath id="rk-ec"><rect x="341" y="533" width="339" height="293" /></clipPath><g clipPath="url(#rk-ec)"><Spiegel><Lagerlos /></Spiegel></g>
    <Zeig d="M470 682 V628" x={470} y={682} /><Label x={356} y={606} b s={15} c={P.ochre}>Flexbeam biegt und verdreht</Label><Label x={356} y={623} s={14}>sich, ersetzt alle drei Gelenke</Label>
    <Zeig d="M530 671 V644" x={530} y={671} /><Label x={536} y={644} s={14} c={P.red} b>Dämpfer</Label>
    <Zeig d="M420 702 V728" x={420} y={702} /><Label x={356} y={744} s={14}>Steuertüte dreht</Label><Label x={356} y={761} s={14}>das Blatt</Label>
    <Label x={466} y={792} s={14}>Stoßstange</Label><Linie d="M544 787 H552" w={1.3} />
    <Leiste y={826}>Vereinfacht. Die Reihenfolge der Gelenke ist je nach Muster verschieden.</Leiste>
  </Bild>
)
