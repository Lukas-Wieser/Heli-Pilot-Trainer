import type { ReactNode } from 'react'

/** Illustrationsstil „Flughandbuch“: warmes Papier, Tinte, wenige Signalfarben. */
export const P = {
  paper: '#f3ecdc', ink: '#1c2b3a', soft: '#5c6b78', white: '#fffaf0',
  red: '#cf3f2b', redDark: '#97281b', blue: '#25678c', ochre: '#c9820f', moss: '#7c9560',
}

type Anchor = 'start' | 'middle' | 'end'
export const Label = ({ x, y, c = P.ink, a = 'start', s = 17, b, halo, children }: { x: number; y: number; c?: string; a?: Anchor; s?: number; b?: boolean; halo?: string; children: ReactNode }) =>
  <text x={x} y={y} fill={c} fontSize={s} textAnchor={a} fontWeight={b ? 700 : 400} {...(halo ? { stroke: halo, strokeWidth: 5, strokeLinejoin: 'round', paintOrder: 'stroke' } : {})}>{children}</text>

/** Maß- oder Strömungspfeil mit schlanker Spitze; both = Spitzen an beiden Enden. */
export function Pfeil({ from, to, c = P.ink, w = 2.5, both }: { from: [number, number]; to: [number, number]; c?: string; w?: number; both?: boolean }) {
  const [x1, y1] = from, [x2, y2] = to
  const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI
  const g = Math.max(1, w / 4.2)
  const tip = (x: number, y: number, r: number) => <path d="M0 0 L-13 -5 L-10 0 L-13 5 Z" fill={c} transform={`translate(${x} ${y}) rotate(${r}) scale(${g})`} />
  const k = 9 * g / Math.hypot(x2 - x1, y2 - y1), dx = (x2 - x1) * k, dy = (y2 - y1) * k
  return <g><line x1={both ? x1 + dx : x1} y1={both ? y1 + dy : y1} x2={x2 - dx} y2={y2 - dy} stroke={c} strokeWidth={w} />{tip(x2, y2, a)}{both && tip(x1, y1, a + 180)}</g>
}

export const Bild = ({ title, bg = P.paper, h = 420, children }: { title: string; bg?: string; h?: number; children: ReactNode }) =>
  <svg className={h > 680 ? 'ill hoch' : 'ill'} viewBox={`0 0 680 ${h}`} role="img" aria-label={title}><rect width="680" height={h} fill={bg} />{children}</svg>

/** Hubschrauber von der Seite, Nase rechts. Ursprung unter dem Rotormast, Kufen bei y = 64. */
export const HeliSeite = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    <defs>
      <clipPath id="hs-rumpf"><path d="M-206 -27 L-80 -20 C-70 -36 -52 -43 -28 -44 L20 -44 C52 -43 76 -18 93 10 C99 22 93 35 76 38 L-30 40 C-56 38 -72 18 -92 4 L-206 -16 Z" /></clipPath>
      <linearGradient id="hs-glas" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#cfe3e6" /><stop offset="0.5" stopColor="#5f8ea3" /><stop offset="1" stopColor="#23485e" /></linearGradient>
    </defs>
    <path d="M-34 38 L-42 62 M46 38 L54 62 M-72 64 H74 Q88 64 92 54" fill="none" stroke={P.ink} strokeWidth="4.5" />
    <path d="M-192 -24 L-224 -70 L-207 -70 L-178 -25 Z M-196 -18 L-212 8 L-200 8 L-180 -15 Z" fill={P.redDark} />
    <g clipPath="url(#hs-rumpf)">
      <rect x="-210" y="-50" width="320" height="100" fill={P.red} />
      <path d="M-210 -19 L-92 -6 C-70 8 -50 20 -20 20 H110 V32 H-30 C-60 32 -80 12 -98 3 L-210 -11 Z" fill={P.white} />
      <path d="M-210 -14 L-92 3 C-72 18 -56 34 -30 34 H110 V50 H-210 Z" fill={P.redDark} opacity="0.55" />
      <path d="M-70 -30 C-50 -42 -30 -41 -10 -41 H20" stroke="#ef8573" strokeWidth="4" fill="none" />
    </g>
    <path d="M32 -36 C52 -34 70 -13 82 9 Q84 14 78 14 L36 14 Z" fill="url(#hs-glas)" />
    <path d="M-20 -31 Q-20 -36 -14 -36 H24 L28 14 H-14 Q-20 14 -20 8 Z" fill="url(#hs-glas)" />
    <path d="M4 -36 V14" stroke={P.red} strokeWidth="3.5" />
    <path d="M44 -28 L64 6 M-12 -28 L-4 4" stroke={P.white} strokeWidth="2.5" opacity="0.55" />
    <path d="M-66 -31 H-44 M-66 -26 H-44 M-68 -21 H-44" stroke={P.redDark} strokeWidth="2" />
    <rect x="-150" y="-31" width="24" height="4" rx="2" fill={P.ink} />
    <path d="M-10 -44 L-7 -62 H1 L4 -44 Z" fill={P.ink} />
    <path d="M-190 -60 Q-95 -70 -14 -67 L-14 -63 Q-95 -65 -190 -57 Z M184 -60 Q89 -70 8 -67 L8 -63 Q89 -65 184 -57 Z" fill={P.ink} />
    <rect x="-16" y="-70" width="26" height="9" rx="4" fill={P.ink} />
    <circle cx="-214" cy="-32" r="25" fill={P.ink} opacity="0.1" /><path d="M-223 -55 L-205 -9" stroke={P.ink} strokeWidth="3.5" /><circle cx="-214" cy="-32" r="4" fill={P.white} stroke={P.ink} strokeWidth="2" />
  </g>
)

/** Hubschrauberrumpf von oben, Nase oben, ohne Rotor. */
export const RumpfOben = () => (
  <g strokeLinejoin="round">
    <path d="M-34 -48 V44 M34 -48 V44" stroke={P.ink} strokeWidth="5" strokeLinecap="round" />
    <path d="M-34 -24 H34 M-34 24 H34" stroke={P.ink} strokeWidth="4" />
    <path d="M-7 40 L-4 178 H4 L7 40 Z" fill={P.red} /><path d="M0 40 V178 H4 L7 40 Z" fill={P.redDark} opacity="0.6" />
    <path d="M-24 134 Q0 128 24 134 V143 Q0 139 -24 143 Z" fill={P.redDark} />
    <path d="M0 -72 C22 -68 27 -34 26 -4 C25 26 16 46 7 60 H-7 C-16 46 -25 26 -26 -4 C-27 -34 -22 -68 0 -72 Z" fill={P.red} />
    <path d="M0 -72 C22 -68 27 -34 26 -4 C25 26 16 46 7 60 H0 Z" fill={P.redDark} opacity="0.45" />
    <path d="M0 -66 C16 -62 21 -44 21 -28 Q0 -36 -21 -28 C-21 -44 -16 -62 0 -66 Z" fill="#3c6f88" />
    <path d="M-15 -36 C-14 -48 -10 -56 -4 -61" stroke={P.white} strokeWidth="3" fill="none" opacity="0.7" strokeLinecap="round" />
    <path d="M-2 -66 H2 V-32 H-2 Z" fill={P.red} />
    <rect x="-11" y="18" width="22" height="24" rx="5" fill={P.white} opacity="0.85" />
  </g>
)

export function Tafel({ x, y, w, h, c, t, u }: { x: number; y: number; w: number; h: number; c: string; t: string; u: string }) {
  return <g><rect x={x} y={y} width={w} height={h} fill={P.paper} /><rect x={x} y={y} width="5" height={h} fill={c} /><Label x={x + 14} y={y + 22} s={15} b>{t}</Label><Label x={x + 14} y={y + 42} s={14}>{u}</Label></g>
}

/** Punkt auf dem Kreis, Winkel wie Kompass: 0 = oben, im Uhrzeigersinn. */
export const polar = (cx: number, cy: number, r: number, deg: number) => `${cx + r * Math.sin(deg * Math.PI / 180)} ${cy - r * Math.cos(deg * Math.PI / 180)}`

/** Bogenpfeil von Winkel a nach b (Kompasswinkel). */
export function Bogen({ x, y, r, a, b, c = P.ink, w = 4, both }: { x: number; y: number; r: number; a: number; b: number; c?: string; w?: number; both?: boolean }) {
  const cw = b > a, d = 7 / r * 180 / Math.PI * (cw ? 1 : -1), k = w / 4 + 0.35
  const tip = (deg: number, rot: number) => <path d="M0 0 L-13 -6 L-10 0 L-13 6 Z" fill={c} transform={`translate(${polar(x, y, r, deg)}) rotate(${rot}) scale(${k})`} />
  return <g><path d={`M${polar(x, y, r, both ? a + d : a)} A${r} ${r} 0 ${Math.abs(b - a) > 180 ? 1 : 0} ${cw ? 1 : 0} ${polar(x, y, r, b - d)}`} fill="none" stroke={c} strokeWidth={w} />{tip(b, cw ? b - d / 2 : b + 180 - d / 2)}{both && tip(a, cw ? a + 180 + d / 2 : a + d / 2)}</g>
}

/** Dunkle Fußleiste mit einem Merksatz. */
export const Leiste = ({ y = 386, h = 34, children }: { y?: number; h?: number; children: ReactNode }) =>
  <g><rect y={y} width="680" height={h} fill={P.ink} /><Label x={340} y={y + h / 2 + 5} a="middle" c={P.white} s={15}>{children}</Label></g>

export const Linie = ({ d, c = P.ink, w = 2, dash, f = 'none' }: { d: string; c?: string; w?: number; dash?: string; f?: string }) =>
  <path d={d} fill={f} stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round" strokeLinejoin="round" />

export const Verlauf = ({ id, von, bis }: { id: string; von: string; bis: string }) =>
  <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={von} /><stop offset="1" stopColor={bis} /></linearGradient>

export const Wolke = ({ x, y, s = 1, c = P.white, u = '#d5dde0' }: { x: number; y: number; s?: number; c?: string; u?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-62 20 C-84 18 -82 -10 -58 -10 C-56 -34 -24 -40 -12 -24 C2 -46 40 -38 40 -14 C66 -18 76 16 52 20 Z" fill={c} /><path d="M-62 20 C-78 18 -80 4 -70 -4 C-60 12 -20 4 0 10 C24 16 50 4 66 2 C68 12 62 19 52 20 Z" fill={u} /></g>
)

export const Baum = ({ x, y, s = 1, c = '#4f7048' }: { x: number; y: number; s?: number; c?: string }) =>
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-2 0 H2 V-8 H-2 Z" fill="#6b4a32" /><path d="M0 -44 L13 -6 H-13 Z" fill={c} /><path d="M0 -44 L13 -6 H2 Z" fill={P.ink} opacity="0.18" /></g>

/** Hubschrauber von vorn oder hinten. Ursprung unter dem Mast, Kufen bei y = 64. */
export const HeliFront = ({ x, y, s = 1, rot = 0, rotor = true, hinten }: { x: number; y: number; s?: number; rot?: number; rotor?: boolean; hinten?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-15 34 L-40 61 M15 34 L40 61 M-24 46 H24" fill="none" stroke={P.ink} strokeWidth="4.5" /><path d="M-45 63 H-34 M34 63 H45" stroke={P.ink} strokeWidth="5.5" />
    <path d="M-32 8 C-34 -26 -18 -44 0 -44 C18 -44 34 -26 32 8 C30 32 16 41 0 41 C-16 41 -30 32 -32 8 Z" fill={P.red} />
    <path d="M0 -44 C18 -44 34 -26 32 8 C30 32 16 41 0 41 Z" fill={P.redDark} opacity="0.4" />
    <path d="M-31 16 C-20 24 20 24 31 16 L29 24 C18 32 -18 32 -29 24 Z" fill={P.white} />
    {hinten ? <><path d="M-14 -30 H14 L10 -14 H-10 Z" fill={P.redDark} /><path d="M-9 -27 H9 M-8 -22 H8" stroke={P.ink} strokeWidth="1.5" /><path d="M-3 -56 H3 L4 20 H-4 Z" fill={P.redDark} /><circle cy="-2" r="9" fill={P.red} stroke={P.redDark} strokeWidth="2" /></>
      : <><path d="M-3 -33 C-18 -32 -27 -16 -28 4 L-3 8 Z M3 -33 C18 -32 27 -16 28 4 L3 8 Z" fill="#3c6f88" /><path d="M-9 -27 C-16 -23 -21 -14 -23 -4" stroke={P.white} strokeWidth="2.5" fill="none" opacity="0.6" /></>}
    {rotor && <><path d="M-4 -43 L-3 -62 H3 L4 -43 Z" fill={P.ink} /><path d="M-187 -62 Q-95 -70 -9 -67 V-63 Q-95 -65 -187 -58 Z M187 -62 Q95 -70 9 -67 V-63 Q95 -65 187 -58 Z" fill={P.ink} /><rect x="-13" y="-70" width="26" height="9" rx="4" fill={P.ink} /></>}
  </g>
)

/** Hubschrauber von oben mit Rotor. */
export const HeliOben = ({ x, y, s = 1, rot = 0 }: { x: number; y: number; s?: number; rot?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}><RumpfOben /><circle r="122" fill={P.white} opacity="0.16" /><circle r="122" fill="none" stroke={P.white} strokeWidth="1.5" opacity="0.8" />
    {[20, 140, 260].map(r => <path key={r} d="M-4 0 L-5 -121 H5 L4 0 Z" fill={P.ink} transform={`rotate(${r})`} />)}<circle r="10" fill={P.white} stroke={P.ink} strokeWidth="3" /><path d="M4 168 H12" stroke={P.ink} strokeWidth="4" /><path d="M12 146 L16 168 L12 190 L10 168 Z" fill={P.ink} /></g>
)

/** Symmetrisches Blattprofil (NACA 0012), Vorderkante bei 0, Sehne nach rechts. */
export const profilPfad = (l: number, t = 0.12) => {
  const y = (x: number) => 5 * t * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1036 * x ** 4)
  const xs = Array.from({ length: 25 }, (_, i) => (i / 24) ** 2), f = (v: number) => (v * l).toFixed(1)
  return `M${xs.map(v => `${f(v)} ${f(-y(v))}`).join(' L')} L${[...xs].reverse().map(v => `${f(v)} ${f(y(v))}`).join(' L')} Z`
}
