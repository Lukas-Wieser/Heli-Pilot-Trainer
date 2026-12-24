import { Bild, Label, P, Pfeil } from './illustrations-basis'

/* Schnitt nach dem Aufbau des Arriel 2B1 (Turbomeca Training Manual 2B/2B1, 2003), nicht maßstäblich.
   Achse y = 200. Haelfte zeichnet alles Ringförmige oberhalb der Achse und wird gespiegelt. */
const STEEL = '#aeb9c1', DARK = '#4a5965'
const spiegel = 'matrix(1 0 0 -1 0 400)'

const Lager = ({ x, r, rolle }: { x: number; r: number; rolle?: boolean }) => (
  <g stroke={P.ink} strokeWidth="1.1"><rect x={x - 6} y={200 - r - 13} width="12" height="13" fill="#e9edef" />
    {rolle ? <rect x={x - 4} y={200 - r - 9.5} width="8" height="6" fill={DARK} /> : <circle cx={x} cy={200 - r - 6.5} r="3.6" fill={DARK} />}</g>
)

const Haelfte = ({ unten }: { unten?: boolean }) => (
  <g strokeLinejoin="round">
    {/* Strömungskanal kalt: Einlauf, Verdichter, Diffusor, Ringraum um die Brennkammer */}
    <path d="M66 128 C82 138 92 142 104 143 H152 C172 146 186 132 200 114 L206 90 H356 L372 118 V128 L344 128 L322 108 H262 L250 118 V160 H232 L226 120 C212 146 196 172 172 174 H104 C90 176 80 186 66 188 Z" fill="url(#tu-kalt)" />
    {/* Flammrohr */}
    <path d="M250 160 V120 Q250 108 262 108 H318 Q330 110 344 128 V152 L322 154 C300 154 292 160 276 164 Z" fill="url(#tu-feuer)" />
    <ellipse cx="284" cy="131" rx="30" ry="17" fill="url(#tu-flamme)" />
    <path d="M270 158 C272 146 278 138 290 132 M262 158 C262 144 266 134 276 124 M266 158 C268 142 274 132 284 128" fill="none" stroke="#fff4c9" strokeWidth="1.8" strokeDasharray="2.5 3" />
    {/* Turbinenkanal */}
    <path d="M344 128 L372 118 H396 L442 113 V160 H402 L344 152 Z" fill="url(#tu-heiss)" />
    {/* Wände des Flammrohrs, Lücken = Luftbohrungen */}
    <g fill="none" stroke={P.ink} strokeWidth="3.2">
      <path d="M250 160 V120 Q250 108 262 108 H318 Q330 110 344 128" strokeDasharray="9 3.5" />
      <path d="M344 152 L322 154 C300 154 292 160 276 164" strokeDasharray="9 3.5" />
    </g>
    {/* Luftführung */}
    <g fill="none" stroke={P.white} strokeWidth="1.8" strokeLinecap="round">
      {['M70 156 L94 161', 'M156 160 C162 160 164 160 168 159', 'M252 99 H280', 'M306 99 H334', 'M243 112 V138', 'M241 148 H255', 'M284 101 L289 117', 'M318 101 L323 118'].map(d => <path key={d} d={d} markerEnd="url(#tu-spitze)" />)}
    </g>
    {/* Außengehäuse */}
    <path d="M66 128 C82 138 92 142 104 143 H152 C172 146 186 132 200 114 L206 90 H356 L372 118 H396 L436 114" fill="none" stroke={P.ink} strokeWidth="6" />
    <path d="M200 86 V96 M214 82 V92 M352 82 V92 M368 108 V120 M396 108 V120" stroke={P.ink} strokeWidth="5" />
    <path d="M414 107 H442" stroke={DARK} strokeWidth="6" />
    {/* Axialverdichter: Rad und zwei Leitschaufelreihen */}
    <path d="M102 172 L106 146 H118 L124 172 Z" fill="url(#tu-blau)" stroke={P.ink} strokeWidth="1.3" />
    <path d="M107 171 L110 147 M113 171 L114 147" stroke={P.white} strokeWidth="0.9" opacity="0.7" />
    <path d="M100 173 H126 V180 L118 188 V196 H108 V188 L100 180 Z" fill={P.blue} stroke={P.ink} strokeWidth="1.3" />
    {[130, 142].map(x => <path key={x} d={`M${x} 172 L${x + 1} 146 H${x + 8} L${x + 7} 172 Z`} fill="url(#tu-stahl)" stroke={P.ink} strokeWidth="1.2" />)}
    <path d="M128 174 H166 V179 H128 Z" fill={DARK} />
    {/* Radialverdichter */}
    <path d="M172 176 C200 174 214 148 220 120 H229 V170 L236 186 V194 H172 Z" fill={P.blue} stroke={P.ink} strokeWidth="1.4" />
    <path d="M172 174 C197 172 212 148 217 120 L205 119 C196 136 184 148 171 150 Z" fill="url(#tu-blau)" stroke={P.ink} strokeWidth="1.2" />
    <path d="M176 172 L175 150 M185 169 L182 147 M193 163 L188 143 M200 156 L194 138 M207 146 L199 131 M212 135 L202 124" stroke={P.white} strokeWidth="1" opacity="0.75" />
    {/* Diffusor: radiale, dann axiale Schaufeln */}
    <path d="M207 116 H221 L223 100 H209 Z" fill="url(#tu-stahl)" stroke={P.ink} strokeWidth="1.2" /><path d="M212 115 L214 101 M217 115 L218 101" stroke={P.ink} strokeWidth="0.8" />
    <path d="M230 94 H248 V104 H230 Z" fill="url(#tu-stahl)" stroke={P.ink} strokeWidth="1.2" /><path d="M236 94 V104 M242 94 V104" stroke={P.ink} strokeWidth="0.8" />
    <path d="M228 106 H238 V170" fill="none" stroke={P.ink} strokeWidth="3" />
    {/* Einspritzrad */}
    <path d="M256 190 V172 L262 160 H272 L276 172 V190 Z" fill="#8f6a3a" stroke={P.ink} strokeWidth="1.3" /><path d="M267 160 V188" stroke="#ffd27f" strokeWidth="2" />
    {/* Zündkerze */}
    {!unten && <><path d="M296 76 V104" stroke={DARK} strokeWidth="6" /><path d="M296 104 V113" stroke={P.ink} strokeWidth="2" /><path d="M289 78 H303" stroke={P.ink} strokeWidth="4" /></>}
    {/* Gaserzeugerturbine */}
    <path d="M345 152 L346 128 H358 L355 152 Z" fill="#efe3d3" stroke={P.ink} strokeWidth="1.2" /><path d="M350 149 L351 131" stroke={P.ink} strokeWidth="1.5" strokeDasharray="3 2" />
    <path d="M362 151 L363 127 H375 L377 151 Z" fill="url(#tu-blau)" stroke={P.ink} strokeWidth="1.3" />
    <path d="M361 152 H378 L375 156 H377 L374 160 V176 L382 188 V194 H356 V188 L364 176 V160 L361 156 H364 Z" fill={P.blue} stroke={P.ink} strokeWidth="1.3" />
    {/* Temperaturfühler */}
    <path d="M389 92 V142" stroke={P.red} strokeWidth="3.4" strokeLinecap="round" /><circle cx="389" cy="143" r="3.4" fill={P.red} stroke={P.ink} strokeWidth="1" /><rect x="384" y="86" width="10" height="9" fill={DARK} />
    {/* Arbeitsturbine */}
    <path d="M400 155 L401 124 H412 L410 155 Z" fill="#efe3d3" stroke={P.ink} strokeWidth="1.2" />
    <path d="M418 156 L419 119 H432 L434 156 Z" fill="url(#tu-ocker)" stroke={P.ink} strokeWidth="1.3" />
    <path d="M417 157 H435 L432 161 H434 L431 165 V178 L438 190 V194 H414 V188 L421 178 V165 L418 161 H420 Z" fill={P.ochre} stroke={P.ink} strokeWidth="1.3" />
    <path d="M400 159 H412 M440 160 V178 H516" fill="none" stroke={P.ink} strokeWidth="3" />
  </g>
)

/** Zahnrad von der Seite, schrägverzahnt. */
const Rad = ({ x, y, r, w = 20, c = P.ochre }: { x: number; y: number; r: number; w?: number; c?: string }) => (
  <g><rect x={x} y={y - r} width={w} height={2 * r} rx="1.5" fill={c} stroke={P.ink} strokeWidth="1.5" />
    <path d={Array.from({ length: Math.floor((2 * r - 8) / 5) }, (_, i) => `M${x + 1} ${y - r + 7 + i * 5} l${w - 2} -4`).join(' ')} stroke={P.ink} strokeWidth="0.9" opacity="0.7" /></g>
)

const Hinweis = ({ d, x, y }: { d: string; x: number; y: number }) => <><path d={d} fill="none" stroke={P.paper} strokeWidth="4" /><path d={d} fill="none" stroke={P.ink} strokeWidth="1.3" /><circle cx={x} cy={y} r="3" fill={P.paper} stroke={P.ink} strokeWidth="1.5" /></>

export const turbine = (
  <Bild title="Schnitt durch ein Freiturbinen-Triebwerk: Verdichter, Brennkammer, Gaserzeugerturbine, freie Arbeitsturbine und Reduktionsgetriebe" h={566}>
    <defs>
      <marker id="tu-spitze" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="3.6" markerHeight="3.6" orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill={P.white} /></marker>
      <linearGradient id="tu-kalt" gradientUnits="userSpaceOnUse" x1="66" y1="0" x2="360" y2="0"><stop offset="0" stopColor="#c6e0e8" /><stop offset="0.45" stopColor="#7fb2c6" /><stop offset="1" stopColor="#9db4b0" /></linearGradient>
      <linearGradient id="tu-feuer" gradientUnits="userSpaceOnUse" x1="250" y1="0" x2="344" y2="0"><stop offset="0" stopColor="#f5bd4e" /><stop offset="0.5" stopColor="#ea6a30" /><stop offset="1" stopColor="#dd4a2c" /></linearGradient>
      <linearGradient id="tu-heiss" gradientUnits="userSpaceOnUse" x1="344" y1="0" x2="436" y2="0"><stop offset="0" stopColor="#dd4a2c" /><stop offset="1" stopColor="#ee9a5e" /></linearGradient>
      <linearGradient id="tu-abgas" gradientUnits="userSpaceOnUse" x1="436" y1="0" x2="660" y2="0"><stop offset="0" stopColor="#ee9a5e" /><stop offset="1" stopColor="#f5d9b3" /></linearGradient>
      <radialGradient id="tu-flamme"><stop offset="0" stopColor="#fffbe0" /><stop offset="0.45" stopColor="#ffd44f" /><stop offset="1" stopColor="#ea6a30" stopOpacity="0" /></radialGradient>
      <linearGradient id="tu-welle" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7e8b96" /><stop offset="0.35" stopColor="#f2f5f6" /><stop offset="1" stopColor="#66737e" /></linearGradient>
      <linearGradient id="tu-stahl"><stop offset="0" stopColor="#eef2f3" /><stop offset="1" stopColor={STEEL} /></linearGradient>
      <linearGradient id="tu-blau"><stop offset="0" stopColor="#5f9dbd" /><stop offset="1" stopColor={P.blue} /></linearGradient>
      <linearGradient id="tu-ocker"><stop offset="0" stopColor="#eab558" /><stop offset="1" stopColor={P.ochre} /></linearGradient>
    </defs>

    {/* Abgasrohr: elliptisch, führt um das Reduktionsgetriebe nach hinten */}
    <path d="M440 114 C470 106 490 80 530 76 H656 V146 H530 C500 146 480 160 440 160 Z" fill="url(#tu-abgas)" />
    <path d="M436 114 C470 106 490 76 530 73 H656" fill="none" stroke={P.ink} strokeWidth="5" /><path d="M440 160 C480 160 500 147 530 147 H656" fill="none" stroke={P.ink} strokeWidth="3" />
    <path d="M524 154 H640" stroke={P.red} strokeWidth="2" strokeDasharray="6 3" />
    <path d="M440 285 C466 294 486 300 514 302 V240 H440 Z" fill="url(#tu-abgas)" /><path d="M436 286 C466 296 486 304 514 306" fill="none" stroke={P.ink} strokeWidth="5" />

    <Haelfte /><g transform={spiegel}><Haelfte unten /></g>

    {/* Gaserzeugerwelle mit Nabenkegel */}
    <path d="M100 178 C84 180 70 190 62 200 C70 210 84 220 100 222 Z" fill="url(#tu-welle)" stroke={P.blue} strokeWidth="2" />
    <rect x="100" y="191" width="294" height="18" fill="url(#tu-welle)" stroke={P.blue} strokeWidth="2" />
    {/* Arbeitsturbinenwelle */}
    <rect x="412" y="191" width="170" height="18" fill="url(#tu-welle)" stroke={P.ochre} strokeWidth="2" />
    {[1, -1].map(d => <g key={d} transform={d === 1 ? undefined : spiegel}><Lager x={134} r={9} /><Lager x={164} r={9} /><Lager x={388} r={9} rolle /><Lager x={456} r={9} /><Lager x={500} r={9} /></g>)}
    <path d="M403 164 V236" stroke={P.ink} strokeWidth="1.4" strokeDasharray="3 4" />

    {/* Hilfsgerätegetriebe, Antrieb über Kegelrad zwischen Axial- und Radialverdichter */}
    <rect x="98" y="290" width="92" height="94" rx="9" fill="#d5dadb" stroke={P.ink} strokeWidth="3" />
    <path d="M143 191 L149 184 V216 L143 209 Z M145 219 L141 212 H159 L155 219 Z" fill={P.blue} stroke={P.ink} strokeWidth="1.2" />
    <rect x="147" y="219" width="6" height="86" fill="url(#tu-stahl)" stroke={P.ink} strokeWidth="1.2" />
    <path d="M141 304 H159 L155 297 H145 Z M160 300 L167 294 V318 L160 312 Z" fill={P.blue} stroke={P.ink} strokeWidth="1.2" />
    <Rad x={170} y={306} r={11} w={10} c="#6f9fb8" /><Rad x={170} y={362} r={17} w={10} c="#6f9fb8" /><Rad x={112} y={362} r={15} w={10} c="#6f9fb8" /><path d="M122 362 H170" stroke={P.ink} strokeWidth="4" />

    {/* Reduktionsgetriebe: drei Schrägzahnräder, das mittlere mit doppelter Verzahnung */}
    <rect x="516" y="164" width="124" height="230" rx="12" fill="#d5dadb" stroke={P.ink} strokeWidth="3.5" />
    <rect x="516" y="191" width="66" height="18" fill="url(#tu-welle)" stroke={P.ochre} strokeWidth="2" />
    <rect x="519" y="186" width="12" height="28" rx="2" fill={DARK} stroke={P.ink} strokeWidth="1.2" />
    <rect x="534" y="246" width="92" height="12" fill="url(#tu-welle)" stroke={P.ink} strokeWidth="1.2" />
    <rect x="52" y="317" width="574" height="18" fill="url(#tu-welle)" stroke={P.ochre} strokeWidth="2" />
    <Rad x={546} y={200} r={15} /><Rad x={546} y={252} r={37} /><Rad x={592} y={252} r={21} /><Rad x={592} y={326} r={53} />
    <path d="M190 312 H516 M190 340 H516" stroke={P.ink} strokeWidth="2.5" />

    {/* Freilauf und Abtrieb nach vorn */}
    <rect x="54" y="302" width="30" height="48" rx="4" fill="#d5dadb" stroke={P.ink} strokeWidth="2.5" />
    {[60, 69, 78].map(x => <g key={x} fill={P.red} stroke={P.ink} strokeWidth="0.8"><ellipse cx={x} cy="310" rx="3" ry="5" transform={`rotate(25 ${x} 310)`} /><ellipse cx={x} cy="342" rx="3" ry="5" transform={`rotate(-25 ${x} 342)`} /></g>)}
    <Pfeil from={[52, 326]} to={[10, 326]} c={P.ochre} w={6} />

    <Pfeil from={[14, 152]} to={[62, 156]} c={P.blue} w={4} /><Pfeil from={[14, 248]} to={[62, 244]} c={P.blue} w={4} />
    <Pfeil from={[606, 128]} to={[668, 128]} c={P.red} w={4} />

    <Label x={668} y={28} a="end" c={P.soft} s={13}>Beispiel Arriel 2B1,</Label><Label x={668} y={45} a="end" c={P.soft} s={13}>vereinfacht</Label>
    <Label x={12} y={138} c={P.blue} s={15} b>Luft</Label>
    <Label x={534} y={102} c={P.redDark} s={15} b>Abgasrohr</Label>
    <Hinweis d="M113 60 V158" x={113} y={158} /><Label x={98} y={54} a="middle" s={15}>Axialverdichter</Label>
    <Hinweis d="M194 34 V150" x={194} y={150} /><Label x={194} y={28} a="middle" s={15}>Radialverdichter</Label>
    <Hinweis d="M276 60 V124" x={276} y={124} /><Label x={272} y={54} a="middle" s={15}>Brennkammer</Label>
    <Hinweis d="M369 34 V138" x={369} y={138} /><Label x={369} y={28} a="middle" s={15}>Gaserzeugerturbine</Label>
    <Hinweis d="M426 60 V136" x={426} y={136} /><Label x={446} y={54} a="middle" s={15}>Arbeitsturbine</Label>
    <Hinweis d="M266 236 V372" x={266} y={236} /><Label x={266} y={388} a="middle" s={15}>Einspritzrad</Label>
    <Hinweis d="M389 262 V372" x={389} y={262} /><Label x={400} y={388} a="middle" s={15}>Temperaturfühler</Label><Label x={400} y={406} a="middle" s={13} c={P.soft}>zwischen den Turbinen</Label>
    <Label x={404} y={358} s={15}>Abtriebswelle</Label>
    <Label x={578} y={414} a="middle" s={15}>Reduktionsgetriebe</Label>
    <Label x={144} y={404} a="middle" s={15}>Hilfsgerätegetriebe</Label>
    <Label x={58} y={370} a="middle" s={15}>Freilauf</Label>
    <Label x={10} y={283} s={13}>zum Haupt-</Label><Label x={10} y={298} s={13}>getriebe</Label>

    <g transform="translate(0 424)">
      <rect width="680" height="142" fill={P.ink} />
      <rect x="16" y="14" width="6" height="58" fill="#5f9dbd" /><Label x={32} y={30} c="#9fd0e6" b s={17}>N1 Gaserzeuger</Label>
      <Label x={32} y={51} c={P.white} s={14}>Verdichter und Turbine auf einer Welle</Label><Label x={32} y={70} c={P.white} s={14}>100 % = 52 110/min</Label>
      <rect x="350" y="14" width="6" height="58" fill="#eab558" /><Label x={366} y={30} c="#f3c56e" b s={17}>N2 Arbeitsturbine</Label>
      <Label x={366} y={51} c={P.white} s={14}>eigene Welle, nur vom Gas angetrieben</Label><Label x={366} y={70} c={P.white} s={14}>39 095/min, Abtrieb 5 990/min</Label>
      {[[16, 'Verdichteraustritt', '335 °C', '#5f9dbd'], [180, 'Flamme', '2500 °C', '#ffd44f'], [344, 'Turbineneintritt', '1100 °C', '#ea6a30'], [508, 'Abgas', '670 °C', '#ee9a5e']].map(([x, t, v, c]) =>
        <g key={t}><rect x={x} y="86" width="156" height="4" fill={String(c)} /><Label x={+x} y={110} c={P.white} b s={16}>ca. {v}</Label><Label x={+x} y={129} c="#b9c4cc" s={13}>{t}</Label></g>)}
    </g>
  </Bild>
)
