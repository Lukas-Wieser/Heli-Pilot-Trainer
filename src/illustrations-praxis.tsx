import type { ReactNode } from 'react'
import { Baum, Bild, Bogen, HeliOben, HeliSeite, Label, Leiste, Linie, P, Pfeil, polar, profilPfad, Verlauf, Wolke } from './illustrations-basis'

const K = P.ink
const Kopf = ({ x = 16, y = 30, children }: { x?: number; y?: number; children: ReactNode }) => <Label x={x} y={y} b s={19}>{children}</Label>
const Feld = ({ x, y, w, h, c = P.blue }: { x: number; y: number; w: number; h: number; c?: string }) =>
  <g><rect x={x} y={y} width={w} height={h} rx="8" fill={P.white} stroke={K} strokeWidth="1.5" /><rect x={x} y={y} width="6" height={h} rx="3" fill={c} /></g>

/* ---------- 050: Flugwettermeldungen ---------- */
const gruppen = [['LOWW', 'Flugplatz', 'Wien-Schwechat', 46], ['121050Z', 'Tag, Zeit', '12., 10:50 UTC', 78], ['28012G24KT', 'Wind', '280° rechtweisend, 12 kt, Böen 24', 112],
  ['6000', 'Sicht', '6000 m', 46], ['-RA', 'Wetter', 'leichter Regen', 34], ['BKN025', 'Wolken', '5–7/8 in 2500 ft', 68], ['12/09', 'Temp./Taupunkt', '12 °C / 9 °C', 54], ['Q1008', 'QNH', '1008 hPa', 54]] as const
const farben = [K, K, P.blue, P.ochre, P.red, P.blue, P.red, K]
const metar = (
  <Bild title="Aufbau einer METAR-Meldung, Gruppe für Gruppe" h={460}>
    <Kopf>METAR: Ist-Wetter am Platz</Kopf>
    <rect x="16" y="46" width="648" height="46" rx="8" fill={K} />
    <text x="340" y="76" textAnchor="middle" fill={P.white} fontSize="19" fontWeight="700" xmlSpace="preserve">
      {gruppen.map(([g], i) => <tspan key={g} fill={farben[i] === K ? P.white : farben[i] === P.blue ? '#8fd0ea' : farben[i] === P.red ? '#ff9a88' : '#ffc45c'}>{(i ? ' ' : '') + g}</tspan>)}
    </text>
    {gruppen.map(([g, n, t], i) => { const y = 108 + i * 39; return (
      <g key={g}><Feld x={16} y={y} w={648} h={32} c={farben[i]} /><Label x={34} y={y + 21} b s={16} c={farben[i]}>{g}</Label><Label x={178} y={y + 21} s={15} b>{n}</Label><Label x={330} y={y + 21} s={15}>{t}</Label></g>) })}
    <Leiste y={424} h={36}>Wolkenhöhen in Fuß über Platzhöhe, mal 100</Leiste>
  </Bild>
)

const Kreis = ({ x, y, n }: { x: number; y: number; n: number }) => (
  <g><circle cx={x} cy={y} r="34" fill={P.white} />
    {n === 8 ? <circle cx={x} cy={y} r="34" fill={P.blue} /> : <path d={`M${x} ${y} L${polar(x, y, 34, 0)} A34 34 0 ${n > 4 ? 1 : 0} 1 ${polar(x, y, 34, n * 45)} Z`} fill={P.blue} />}
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${x} ${y} L${polar(x, y, 34, i * 45)}`} stroke={K} strokeWidth="1" opacity="0.45" />)}
    <circle cx={x} cy={y} r="34" fill="none" stroke={K} strokeWidth="2.5" /></g>
)
const wolkenmengen = (
  <Bild title="Bewölkungsgrade FEW, SCT, BKN, OVC in Achteln und die Bedingungen für CAVOK" h={430}>
    <Kopf>Wie viel Himmel ist bedeckt?</Kopf>
    {([['FEW', '1–2 Achtel', 2], ['SCT', '3–4 Achtel', 4], ['BKN', '5–7 Achtel', 6], ['OVC', '8 Achtel', 8]] as const).map(([c, t, n], i) => (
      <g key={c}><Kreis x={98 + i * 162} y={92} n={n} /><Label x={98 + i * 162} y={154} a="middle" b s={20}>{c}</Label><Label x={98 + i * 162} y={176} a="middle" s={15}>{t}</Label></g>))}
    <Feld x={16} y={202} w={648} h={176} c={P.ochre} />
    <Label x={40} y={232} b s={22} c={P.ochre}>CAVOK</Label><Label x={140} y={232} s={15}>ersetzt Sicht, Wetter und Wolken, wenn alles zutrifft:</Label>
    {['Sicht 10 km oder mehr', 'keine Wolken unter 5000 ft (bzw. höherer Minimum Sector Altitude)', 'keine Cumulonimbus, kein Towering Cumulus', 'kein signifikantes Wetter'].map((t, i) => (
      <g key={t}><path d={`M42 ${262 + i * 29} l6 6 l11 -13`} fill="none" stroke={P.moss} strokeWidth="4" /><Label x={72} y={268 + i * 29} s={15}>{t}</Label></g>))}
    <Leiste y={394} h={36}>NSC: keine signifikanten Wolken · VV: Vertikalsicht, Himmel nicht erkennbar</Leiste>
  </Bild>
)

const taf = (
  <Bild title="TAF mit Änderungsgruppen BECMG, TEMPO und FM auf einer Zeitachse" h={420}>
    <Kopf>TAF: die Vorhersage lesen</Kopf>
    <Linie d="M40 112 H650" w={3} />
    {Array.from({ length: 13 }, (_, i) => <g key={i}><path d={`M${40 + i * 50} 106 v12`} stroke={K} strokeWidth="2" />{i % 2 === 0 && <Label x={40 + i * 50} y={136} a="middle" s={14}>{String(6 + i).padStart(2, '0')}</Label>}</g>)}
    <Label x={650} y={94} a="end" s={14}>Uhrzeit UTC</Label>
    <rect x="40" y="56" width="600" height="26" fill="#a9c6d3" /><Label x={52} y={75} s={15} b>Grundvorhersage 06–18 UTC</Label>
    <path d="M140 172 L240 150 V194 L140 172 Z" fill={P.moss} opacity="0.55" /><rect x="240" y="150" width="400" height="44" fill={P.moss} opacity="0.55" />
    <Label x={16} y={177} b s={16}>BECMG</Label><Label x={256} y={177} s={14}>bleibende Änderung, Übergang 08–10</Label>
    {[340, 440].map(x => <rect key={x} x={x} y="216" width="50" height="44" fill={P.ochre} />)}
    <Label x={16} y={243} b s={16}>TEMPO</Label><Label x={505} y={235} s={14}>zeitweise,</Label><Label x={505} y={253} s={14}>je unter 1 h</Label>
    <rect x="490" y="282" width="150" height="44" fill={P.red} opacity="0.75" /><path d="M490 272 V336" stroke={P.redDark} strokeWidth="4" />
    <Label x={16} y={309} b s={16}>FM</Label><Label x={480} y={309} a="end" s={14}>ab diesem Zeitpunkt gilt Neues, rascher Wechsel</Label>
    <Feld x={16} y={342} w={648} h={32} c={K} /><Label x={34} y={363} s={15}>PROB30 / PROB40: Eintrittswahrscheinlichkeit 30 bzw. 40 %</Label>
    <Leiste y={386}>METAR beschreibt, was ist. TAF sagt, was erwartet wird.</Leiste>
  </Bild>
)

/* ---------- 050: Sicht, Inversion, Vereisung ---------- */
const sicht = (
  <Bild title="Nebel, feuchter Dunst und trockener Dunst mit Sichtgrenzen">
    {([['FG', 'Nebel', 'Wassertröpfchen', 'Sicht unter 1 km', '#e8edec', 0.92], ['BR', 'feuchter Dunst', 'Wassertröpfchen', 'Sicht 1 bis 5 km', '#dbe5e6', 0.6], ['HZ', 'trockener Dunst', 'trockene Teilchen', 'Sicht 1 bis 5 km', '#c9a467', 0.5]] as const).map(([c, n, a, s, f, o], i) => (
      <g key={c} transform={`translate(${i * 228} 0)`}>
        <rect width="224" height="250" fill="#a9c6d3" /><path d="M0 210 L50 130 L86 178 L140 92 L224 200 V250 H0 Z" fill="#6f8f97" /><path d="M0 250 V212 C60 196 150 232 224 206 V250 Z" fill="#6d8a55" />
        {[30, 58, 178, 200].map((x, j) => <Baum key={x} x={x} y={236 - j % 2 * 8} s={0.8} />)}
        <rect y={i === 0 ? 96 : 50} width="224" height={i === 0 ? 154 : 200} fill={f} opacity={o} />
        <Label x={14} y={288} b s={28} c={i === 2 ? P.ochre : P.blue}>{c}</Label><Label x={14} y={314} b s={16}>{n}</Label><Label x={14} y={338} s={14}>{a}</Label><Label x={14} y={358} s={14} b>{s}</Label>
      </g>))}
    <Leiste>Nebel: unter 1 km. Darüber bis 5 km spricht man von BR oder HZ.</Leiste>
  </Bild>
)

const inversion = (
  <Bild title="Bodeninversion: Temperatur nimmt mit der Höhe zu, darunter sammeln sich Nebel und Abgase">
    <rect width="420" height="386" fill="#9fc0d2" /><path d="M0 386 V150 L70 236 L150 320 H290 L360 224 L420 150 V386 Z" fill="#6d8a55" />
    <path d="M42 200 H388 L292 320 H148 Z" fill="#c9b99a" opacity="0.65" /><path d="M95 262 H338 L292 320 H148 Z" fill={P.white} opacity="0.8" />
    <path d="M42 200 H388" stroke={P.red} strokeWidth="4" strokeDasharray="14 8" />
    <rect x="196" y="318" width="22" height="30" fill={K} /><path d="M207 316 C207 284 222 276 214 244 C210 228 224 216 246 214" fill="none" stroke="#7d7466" strokeWidth="9" strokeLinecap="round" />
    <Label x={215} y={188} a="middle" b c={P.redDark}>Sperrschicht</Label><Label x={215} y={110} a="middle" s={15}>warme Luft oben</Label><Label x={215} y={300} a="middle" s={15}>kalte Luft unten</Label>
    <Label x={440} y={30} b s={16}>Temperatur über Höhe</Label>
    <Pfeil from={[450, 350]} to={[450, 46]} /><Pfeil from={[450, 350]} to={[668, 350]} />
    <Linie d="M560 350 L630 200 L500 60" c={P.red} w={5} />
    <path d="M450 200 H660" stroke={P.red} strokeDasharray="6 6" strokeWidth="1.5" />
    <Label x={522} y={296} s={14}>wärmer</Label><Label x={522} y={314} s={14}>nach oben</Label><Label x={588} y={126} s={14}>normal:</Label><Label x={588} y={144} s={14}>kälter</Label>
    <Label x={668} y={372} a="end" s={14}>wärmer →</Label><Label x={460} y={58} s={14}>Höhe</Label>
    <Leiste>Stabil und ruhig, aber schlechte Sicht unter der Schicht</Leiste>
  </Bild>
)

const eis = 'M0 0 C-22 -4 -34 -22 -26 -30 C-18 -28 -16 -38 -4 -34 C6 -44 30 -34 52 -28'
const vereisung = (
  <Bild title="Raueis und Klareis am Profil">
    <Kopf>Unterkühlte Tropfen gefrieren beim Aufprall</Kopf>
    {([['Raueis (rime)', 'kleine Tropfen, kälter', 'rau, milchig, undurchsichtig', 110], ['Klareis (clear ice)', 'große Tropfen, wärmer', 'glatt, durchsichtig, Hörner', 272]] as const).map(([n, a, b, y], i) => (
      <g key={n}>
        {Array.from({ length: i ? 10 : 24 }, (_, j) => <circle key={j} cx={20 + (j * 37) % 120} cy={y - 40 + (j * 23) % 84} r={i ? 6 : 3} fill={P.blue} />)}
        <g transform={`translate(190 ${y})`}><path d={profilPfad(230, 0.16)} fill={K} />
          {i ? <path d="M28 -17 C2 -20 -6 -46 -24 -42 C-30 -32 -12 -22 -6 -10 C-10 0 -10 8 -6 12 C-12 24 -30 34 -22 44 C-6 46 2 22 28 17 C10 10 4 0 8 -8 C12 -14 20 -17 28 -17 Z" fill="#bfe3ee" stroke={P.blue} strokeWidth="1.5" opacity="0.9" />
            : <path d="M40 -20 L30 -19 26 -25 19 -19 12 -23 10 -16 0 -18 2 -10 -9 -7 -2 -2 -11 3 -2 6 -8 13 2 12 2 19 11 15 14 22 21 17 28 21 40 19 C16 14 6 6 6 -1 C8 -10 20 -18 40 -20 Z" fill={P.white} stroke={P.soft} strokeWidth="1.2" />}
        </g>
        <Label x={448} y={y - 22} b c={i ? P.blue : K}>{n}</Label><Label x={448} y={y + 2} s={15}>{a}</Label><Label x={448} y={y + 24} s={15}>{b}</Label>
      </g>))}
    <Leiste>Am häufigsten zwischen −8 und −12 °C, selten unter −20 °C</Leiste>
  </Bild>
)

/* ---------- 021 / 022 ---------- */
const vergaser = (
  <Bild title="Vergaser im Schnitt mit Eisansatz an Venturi und Drosselklappe">
    <Label x={182} y={28} a="middle" s={15} b>zum Motor ↑</Label><Label x={182} y={376} a="middle" s={15} b>Ansaugluft ↑</Label>
    <path d="M120 40 H244 V120 C244 150 216 168 216 200 C216 232 244 252 244 282 V356 H120 V282 C120 252 148 232 148 200 C148 168 120 150 120 120 Z" fill="#dfe6e8" />
    <Linie d="M120 40 V120 C120 150 148 168 148 200 C148 232 120 252 120 282 V356" w={7} /><Linie d="M244 40 V120 C244 150 216 168 216 200 C216 232 244 252 244 282 V356" w={7} />
    <Pfeil from={[182, 350]} to={[182, 262]} c={P.blue} w={5} />
    <path d="M148 200 H178" stroke={P.ochre} strokeWidth="7" /><path d="M20 176 H96 V248 H20 Z" fill={P.white} stroke={K} strokeWidth="2" /><path d="M22 206 H94 V246 H22 Z" fill="#e8b657" /><Linie d="M96 230 H112 V200 H148" c={P.ochre} w={6} />
    <Label x={58} y={268} a="middle" s={14}>Kraftstoff</Label>
    {[[176, 192], [186, 184], [190, 198], [180, 208], [196, 188]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill={P.ochre} />)}
    <path d="M148 172 q18 8 4 20 q14 6 2 20 q10 10 -6 16 z M216 170 q-20 10 -6 22 q-14 8 -2 20 q-10 12 8 18 z" fill={P.white} stroke={P.blue} strokeWidth="2" />
    <path d="M142 108 L222 82" stroke={K} strokeWidth="9" strokeLinecap="round" /><circle cx="182" cy="95" r="7" fill={P.white} stroke={K} strokeWidth="3" />
    <path d="M146 101 q14 -18 26 -10 q10 -14 20 -8 l-6 10 q-20 2 -40 8 z" fill={P.white} stroke={P.blue} strokeWidth="2" />
    <Label x={282} y={70} b c={P.blue}>Eis verengt den Querschnitt</Label><Label x={282} y={93} s={15}>an Venturi und Drosselklappe</Label>
    <Label x={282} y={140} b s={16}>Warum auch bei Plusgraden?</Label><Label x={282} y={164} s={15}>Verdunstender Kraftstoff und sinkender</Label><Label x={282} y={184} s={15}>Druck kühlen die Luft im Vergaser stark ab.</Label>
    <Feld x={282} y={208} w={382} h={88} c={P.red} /><Label x={300} y={233} b s={16}>Hubschrauber: Ladedruck beobachten</Label><Label x={300} y={257} s={15}>Er sinkt, während die Drehzahl erst</Label><Label x={300} y={277} s={15}>nach großem Leistungsverlust fällt.</Label>
    <Feld x={282} y={308} w={382} h={62} c={P.ochre} /><Label x={300} y={333} b s={16}>Abhilfe: Vergaservorwärmung</Label><Label x={300} y={356} s={15}>Einsatz nach Flughandbuch</Label>
    <Leiste>Vereisung ist auch weit über 0 °C möglich, vor allem bei feuchter Luft</Leiste>
  </Bild>
)

const Uhr = ({ x, y, t, w }: { x: number; y: number; t: string; w: number }) => (
  <g><circle cx={x} cy={y} r="33" fill="#141b22" stroke={K} strokeWidth="4" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${polar(x, y, 25, i * 30)} L${polar(x, y, 30, i * 30)}`} stroke={P.white} strokeWidth="1.5" />)}
    <path d={`M${x} ${y} L${polar(x, y, 26, w)}`} stroke={P.white} strokeWidth="3.5" strokeLinecap="round" /><circle cx={x} cy={y} r="3.5" fill={P.white} /><Label x={x} y={y + 52} a="middle" s={14} b>{t}</Label></g>
)
const verstopft = (
  <Bild title="Auswirkungen eines verstopften Pitotrohrs oder statischen Anschlusses" h={470}>
    <Kopf>Was zeigt was an, wenn etwas verstopft ist?</Kopf>
    {([['Pitotrohr zu, Drainloch frei', 'Fahrtmesser geht gegen null'], ['Pitotrohr und Drainloch zu', 'Fahrtmesser reagiert wie ein Höhenmesser'], ['Statische Öffnung zu', 'Höhe eingefroren, Vario auf null']] as const).map(([n, f], i) => { const y = 50 + i * 126; return (
      <g key={n}><Feld x={16} y={y} w={648} h={116} c={i === 2 ? P.red : P.blue} /><Label x={38} y={y + 28} b s={16}>{n}</Label>
        {i < 2 ? <g><path d={`M50 ${y + 66} H190 V${y + 86} H50 Z`} fill="#b9c2c6" stroke={K} strokeWidth="2" /><path d={`M108 ${y + 86} v8`} stroke={K} strokeWidth="5" /><circle cx="48" cy={y + 76} r="12" fill={P.red} />{i === 1 && <circle cx="108" cy={y + 97} r="7" fill={P.red} />}</g>
          : <g><rect x="50" y={y + 48} width="140" height="56" rx="6" fill="#b9c2c6" stroke={K} strokeWidth="2" /><circle cx="120" cy={y + 76} r="12" fill={K} /><circle cx="120" cy={y + 76} r="17" fill={P.red} opacity="0.85" /></g>}
        <Label x={220} y={y + 64} s={15} b c={i === 2 ? P.redDark : P.blue}>{f}</Label>
        <Label x={220} y={y + 90} s={14}>{['Staudruck entweicht durchs Drainloch.', 'Steigen: mehr Anzeige. Sinken: weniger.', 'Fahrt über der Stelle zu niedrig, darunter zu hoch.'][i]}</Label>
        <Uhr x={606} y={y + 46} t={['Fahrt', 'Fahrt', 'Vario'][i]} w={[225, 60, 270][i]} /></g>) })}
    <Leiste y={434} h={36}>Anzeigen immer mit Fluglage und Leistung vergleichen</Leiste>
  </Bild>
)

const Rose = ({ x, y, hdg }: { x: number; y: number; hdg: number }) => (
  <g><circle cx={x} cy={y} r="62" fill="#141b22" stroke={K} strokeWidth="5" />
    {Array.from({ length: 36 }, (_, i) => <path key={i} d={`M${polar(x, y, i % 3 ? 54 : 50, i * 10 - hdg)} L${polar(x, y, 58, i * 10 - hdg)}`} stroke={P.white} strokeWidth="1.5" />)}
    {(['N', 'E', 'S', 'W'] as const).map((t, i) => <text key={t} transform={`translate(${polar(x, y, 37, i * 90 - hdg)})`} y="6" textAnchor="middle" fontSize="17" fontWeight="700" fill={t === 'N' ? '#ffc45c' : P.white}>{t}</text>)}
    <path d={`M${x} ${y - 62} l-7 -12 h14 z`} fill={P.red} /></g>
)
const kompass = (
  <Bild title="Dreh- und Beschleunigungsfehler des Magnetkompasses auf der Nordhalbkugel" h={440}>
    <Kopf>Magnetkompass, Nordhalbkugel</Kopf>
    <Feld x={16} y={46} w={320} h={336} /><Feld x={344} y={46} w={320} h={336} c={P.ochre} />
    <Label x={176} y={74} a="middle" b s={17}>Drehfehler</Label><Label x={504} y={74} a="middle" b s={17}>Beschleunigungsfehler</Label>
    <Rose x={100} y={160} hdg={0} /><Rose x={250} y={160} hdg={180} />
    <Label x={100} y={250} a="middle" s={15} b>auf Nord</Label><Label x={250} y={250} a="middle" s={15} b>auf Süd</Label>
    <Label x={100} y={274} a="middle" s={14}>Anzeige hinkt nach:</Label><Label x={100} y={294} a="middle" s={15} b c={P.red}>früher ausleiten</Label>
    <Label x={250} y={274} a="middle" s={14}>Anzeige eilt vor:</Label><Label x={250} y={294} a="middle" s={15} b c={P.blue}>später ausleiten</Label>
    <Label x={176} y={334} a="middle" s={14}>Faustwert: 15° + halbe Breite,</Label><Label x={176} y={354} a="middle" s={14}>in Österreich rund 40° (Flugzeug)</Label>
    <Rose x={504} y={160} hdg={90} />
    <Label x={504} y={250} a="middle" s={15} b>auf Ost oder West</Label>
    <Label x={504} y={286} a="middle" s={15}>beschleunigen → Scheinkurve</Label><Label x={504} y={308} a="middle" s={15} b c={P.red}>nach Nord</Label>
    <Label x={504} y={336} a="middle" s={15}>verzögern → Scheinkurve</Label><Label x={504} y={358} a="middle" s={15} b c={P.blue}>nach Süd</Label>
    <Leiste y={394} h={46}>Merkwort ANDS: Accelerate North, Decelerate South</Leiste>
  </Bild>
)

/* ---------- 061 ---------- */
const stufen = [['TC', 'rechtweisender Kurs', '090°'], ['TH', 'rechtweisender Steuerkurs', '098°'], ['MH', 'missweisender Steuerkurs', '093°'], ['CH', 'Kompasssteuerkurs', '095°']] as const
const kursleiter = (
  <Bild title="Vom rechtweisenden Kurs zum Kompasssteuerkurs mit Rechenbeispiel" h={430}>
    <Kopf>Vom Kartenkurs zum Kompass</Kopf>
    {stufen.map(([k, n, w], i) => { const y = 48 + i * 86; return (
      <g key={k}><Feld x={16} y={y} w={330} h={50} c={i === 0 ? P.blue : i === 3 ? P.red : P.ochre} /><Label x={38} y={y + 32} b s={20}>{k}</Label><Label x={84} y={y + 31} s={15}>{n}</Label><Label x={332} y={y + 32} a="end" b s={18}>{w}</Label></g>) })}
    {([['Luvwinkel WCA +8°', 'Wind von rechts: addieren'], ['Missweisung VAR 5° E', 'Ost abziehen, West addieren'], ['Deviation DEV 2° W', 'laut Deviationstabelle']] as const).map(([a, b], i) => { const y = 98 + i * 86; return (
      <g key={a}><Pfeil from={[181, y + 2]} to={[181, y + 34]} w={4} /><Label x={372} y={y + 14} b s={16}>{a}</Label><Label x={372} y={y + 36} s={15}>{b}</Label></g>) })}
    <Leiste y={394} h={36}>East is least, West is best</Leiste>
  </Bild>
)

/* Maßstab 3 px je kt: TC 090°, TAS 100 kt, Wind 180°/20 kt (von rechts). WCA = asin(0,2) = 11,5°, GS = 98 kt. */
const winddreieck = (
  <Bild title="Winddreieck: Kurs 090 Grad, Wind aus 180 Grad mit 20 Knoten, Eigengeschwindigkeit 100 Knoten" h={430}>
    <Kopf>Winddreieck</Kopf>
    <Label x={16} y={56} s={15}>Beispiel: TC 090°, TAS 100 kt, Wind 180° mit 20 kt</Label>
    <Pfeil from={[90, 200]} to={[384, 260]} c={P.blue} w={5} />
    <Pfeil from={[384, 260]} to={[384, 200]} c={P.red} w={5} />
    <Pfeil from={[90, 200]} to={[384, 200]} c={K} w={5} />
    <path d="M190 200 A100 100 0 0 1 188 220" fill="none" stroke={P.ochre} strokeWidth="4" />
    <Label x={222} y={188} a="middle" b s={15}>Kurs über Grund (TC), GS 98 kt</Label>
    <Label x={120} y={292} b c={P.blue} s={15}>Steuerkurs TH 102°, TAS 100 kt</Label>
    <Label x={398} y={236} b c={P.red} s={15}>Wind 20 kt</Label>
    <Label x={200} y={220} c={P.ochre} b s={15}>WCA 12°</Label>
    <HeliOben x={60} y={194} s={0.2} rot={102} />
    <Feld x={480} y={80} w={184} h={240} c={P.ochre} />
    <Label x={496} y={108} b s={15}>Rechnung</Label><Label x={496} y={138} s={14}>Windwinkel 90°</Label><Label x={496} y={166} s={14}>sin WCA = 20 / 100</Label><Label x={496} y={188} s={14} b>WCA = 11,5°</Label>
    <Label x={496} y={220} s={14}>GS = 100 · cos 11,5°</Label><Label x={496} y={242} s={14} b>GS = 98 kt</Label><Label x={496} y={274} s={14}>TH = TC + WCA</Label><Label x={496} y={296} s={14} b>≈ 102°</Label>
    <Label x={16} y={350} s={15}>Immer in den Wind vorhalten. Rückenwind erhöht, Gegenwind senkt die GS.</Label>
    <Leiste>Luftvektor + Windvektor = Weg über Grund</Leiste>
  </Bild>
)

/* ---------- 031 / 034 ---------- */
const belade = (
  <Bild title="Rechenbeispiel Masse und Schwerpunkt an einem Schulhubschrauber" h={430}>
    <Kopf>Beladerechnung (Beispielwerte)</Kopf>
    {([['Posten', 'Masse', 'Arm', 'Moment'], ['Leermasse', '600 kg', '2,60 m', '1560'], ['Pilot + Passagier', '160 kg', '1,90 m', '304'], ['Gepäck', '10 kg', '3,10 m', '31'], ['Kraftstoff', '80 kg', '2,70 m', '216'], ['Summe', '850 kg', '', '2111']] as const).map((z, i) => { const y = 46 + i * 34; return (
      <g key={z[0]}><rect x="16" y={y} width="648" height="32" fill={i === 0 || i === 5 ? K : i % 2 ? P.white : '#e8dfcb'} />
        {z.map((t, j) => <Label key={j} x={[30, 396, 508, 650][j]} y={y + 22} a={j ? 'end' : 'start'} s={15} b={i === 0 || i === 5} c={i === 0 || i === 5 ? P.white : K}>{t}</Label>)}</g>) })}
    <Label x={16} y={280} b s={17}>Schwerpunkt = 2111 kgm / 850 kg = 2,48 m</Label>
    <rect x="16" y="330" width="648" height="14" rx="7" fill="#d8cdb4" /><rect x="232" y="330" width="216" height="14" fill={P.moss} />
    <path d="M361 326 l-9 -18 h18 z" fill={P.red} />
    {([[232, '2,40 m'], [448, '2,60 m']] as const).map(([x, t]) => <g key={t}><path d={`M${x} 324 v26`} stroke={K} strokeWidth="2" /><Label x={x} y={368} a="middle" s={14}>{t}</Label></g>)}
    <Label x={16} y={368} s={14}>← vorne</Label><Label x={664} y={368} a="end" s={14}>hinten →</Label><Label x={376} y={318} s={14} b>2,48 m</Label>
    <Leiste y={394} h={36}>Grenzen und Arme immer aus dem Flughandbuch des Musters</Leiste>
  </Bild>
)

const dichtehoehe = (
  <Bild title="Dichtehöhe an einem warmen Gebirgsflugplatz">
    <defs><Verlauf id="dh-h" von="#8fbccb" bis="#f6e3c0" /></defs><rect width="680" height="386" fill="url(#dh-h)" />
    <circle cx="70" cy="70" r="34" fill="#fff3d2" /><path d="M0 330 L120 190 L190 260 L300 130 L420 290 L520 200 L680 320 V386 H0 Z" fill="#7b9aa3" /><path d="M0 320 C200 300 420 340 680 308 V386 H0 Z" fill="#6d8a55" />
    <path d="M40 350 H340" stroke="#3b4650" strokeWidth="14" /><HeliSeite x={150} y={318} s={0.45} />
    <Label x={52} y={376} c={P.white} b s={14}>Platzhöhe 2000 ft, 31 °C, QNH 1013</Label>
    <Feld x={340} y={24} w={324} h={186} c={P.red} />
    <Label x={358} y={52} b s={16}>ISA in 2000 ft: 15 − 4 = 11 °C</Label><Label x={358} y={80} s={15}>Abweichung: 31 − 11 = 20 °C</Label><Label x={358} y={108} s={15}>Zuschlag: 20 × 120 ft = 2400 ft</Label>
    <Label x={358} y={150} b s={21} c={P.red}>Dichtehöhe ≈ 4400 ft</Label><Label x={358} y={182} s={14}>Faustformel: DA = PA + 120 × (OAT − ISA)</Label>
    <Leiste>Heiß, hoch, tiefer Druck: weniger Auftrieb und Leistung</Leiste>
  </Bild>
)

/* ---------- 040 ---------- */
const desorientierung = (
  <Bild title="Die Leans: unbemerkte Kurve und falsches Schräglagengefühl" h={430}>
    <Kopf>Die Leans (Scheinneigung)</Kopf>
    {([['1. Schleichende Kurve', 'unter ca. 2°/s² unbemerkt', -14, 0], ['2. Rasch ausgerichtet', 'Instrument: waagrecht', 0, -14], ['3. Reaktion', 'Instrument: waagrecht', 0, -16]] as const).map(([n, t, inst, gef], i) => (
      <g key={n} transform={`translate(${16 + i * 220} 46)`}><Feld x={0} y={0} w={208} h={332} c={i === 2 ? P.red : P.blue} />
        <Label x={106} y={28} a="middle" b s={15}>{n}</Label><Label x={106} y={50} a="middle" s={14}>{t}</Label>
        <g transform="translate(106 130)"><circle r="62" fill="#5f9ec2" /><g transform={`rotate(${-inst})`}><path d="M-62 0 A62 62 0 0 0 62 0 Z" fill="#8a5a36" /><path d="M-62 0 H62" stroke={P.white} strokeWidth="3" /></g><circle r="62" fill="none" stroke={K} strokeWidth="6" /><path d="M-36 0 H-12 L0 9 L12 0 H36" fill="none" stroke="#ffc45c" strokeWidth="5" /></g>
        <Label x={106} y={216} a="middle" s={14}>Körpergefühl</Label>
        {i < 2 ? <g transform="translate(106 264)"><circle r="34" fill="#5f9ec2" /><path transform={`rotate(${gef})`} d="M-34 0 A34 34 0 0 0 34 0 Z" fill="#8a5a36" /><circle r="34" fill="none" stroke={K} strokeWidth="4" /><path d="M-20 0 H-7 L0 5 L7 0 H20" fill="none" stroke="#ffc45c" strokeWidth="3.5" /></g>
          : <g transform={`translate(106 298) rotate(${gef})`}><circle cy="-52" r="14" fill={K} /><path d="M-22 0 C-22 -44 22 -44 22 0 Z" fill={P.red} /></g>}
        <Label x={106} y={322} a="middle" s={14} b>{['fühlt sich gerade an', 'Gefühl: Gegenkurve', 'man lehnt sich dagegen'][i]}</Label></g>))}
    <Leiste y={394} h={36}>Den Instrumenten trauen, nicht dem Gleichgewichtssinn</Leiste>
  </Bild>
)

const atemnot = (
  <Bild title="Hypoxie, Hyperventilation und Kohlenmonoxidvergiftung im Vergleich" h={430}>
    {([['Hypoxie', 'zu wenig O₂', P.blue, ['Kopfschmerz, Schwindel', 'Urteil lässt nach', 'oft Euphorie'], ['Sauerstoff,', 'tiefer fliegen']],
      ['Hyperventilation', 'zu wenig CO₂', P.ochre, ['Kribbeln an Lippen', 'und Händen', 'Schwindel'], ['ruhig und', 'langsam atmen']],
      ['CO-Vergiftung', 'Abgas, Heizung', P.red, ['Kopfschmerz, Übelkeit', 'Schwäche, Verwirrung', 'Gas ist geruchlos'], ['Heizung zu, Frisch-', 'luft, O₂, landen']]] as const).map(([n, u, c, s, a], i) => (
      <g key={n} transform={`translate(${16 + i * 220} 16)`}><Feld x={0} y={0} w={208} h={362} c={c} />
        <Label x={106} y={30} a="middle" b s={17}>{n}</Label><Label x={106} y={54} a="middle" s={15} c={c} b>{u}</Label>
        <circle cx="106" cy="118" r="44" fill={c} /><text x="106" y="129" textAnchor="middle" fontSize="30" fontWeight="700" fill={P.white}>{['O₂↓', 'CO₂↓', 'CO'][i]}</text>
        <Label x={18} y={194} b s={14}>Zeichen</Label>{s.map((t, j) => <Label key={t} x={18} y={218 + j * 22} s={14}>{t}</Label>)}
        <Label x={18} y={308} b s={14}>Was tun</Label>{a.map((t, j) => <Label key={t} x={18} y={332 + j * 20} s={14} b c={c}>{t}</Label>)}</g>))}
    <Leiste y={394} h={36}>Im Zweifel wie bei Hypoxie handeln: Sauerstoff und sinken</Leiste>
  </Bild>
)

/* ---------- 010 / 070 ---------- */
const ausweichen = (
  <Bild title="Ausweichregeln: Gegenkurs, kreuzende Kurse und Überholen" h={430}>
    {['Gegenkurs', 'Kreuzend', 'Überholen'].map((t, i) => <g key={t}><rect x={i * 228} width="224" height="386" fill="#8fae86" /><rect x={i * 228} width="224" height="46" fill={K} /><Label x={112 + i * 228} y={30} a="middle" b c={P.white}>{t}</Label></g>)}
    <HeliOben x={112} y={288} s={0.32} /><HeliOben x={112} y={130} s={0.32} rot={180} />
    <Linie d="M112 248 C112 220 134 212 176 204" c={P.white} w={5} /><Pfeil from={[160, 208]} to={[198, 201]} c={P.white} w={5} /><Linie d="M112 172 C112 190 90 204 48 212" c={P.white} w={5} /><Pfeil from={[64, 209]} to={[26, 215]} c={P.white} w={5} />
    <Label x={112} y={368} a="middle" s={14} b>beide nach rechts</Label>
    <HeliOben x={298} y={300} s={0.32} /><HeliOben x={400} y={180} s={0.32} rot={270} />
    <Linie d="M298 262 C298 222 340 218 388 236" c={P.white} w={5} /><Pfeil from={[372, 230]} to={[412, 248]} c={P.white} w={5} />
    <Label x={340} y={96} a="middle" s={14} b>wer von rechts kommt,</Label><Label x={340} y={114} a="middle" s={14} b>hat Vorrang</Label><Label x={340} y={368} a="middle" s={14} b>hinter ihm vorbei</Label>
    <HeliOben x={540} y={170} s={0.32} /><HeliOben x={540} y={286} s={0.32} />
    <Linie d="M562 262 C630 230 630 150 586 90" c={P.white} w={5} /><Pfeil from={[598, 106]} to={[574, 74]} c={P.white} w={5} />
    <Label x={568} y={368} a="middle" s={14} b>rechts überholen</Label>
    <Leiste y={394} h={36}>SERA.3210 · Der Überholte und wer Vorrang hat, halten Kurs und Fahrt</Leiste>
  </Bild>
)

const Wirbel = ({ x, y, r, cw }: { x: number; y: number; r: number; cw?: boolean }) =>
  <g>{[1, 0.66, 0.34].map(f => <Bogen key={f} x={x} y={y} r={r * f} a={cw ? 30 : 330} b={cw ? 320 : 40} c={P.white} w={3} />)}</g>
const wirbel = (
  <Bild title="Wirbelschleppen sinken ab; hinter einem größeren Flugzeug darüber anfliegen und dahinter aufsetzen">
    <defs><Verlauf id="ws-h" von="#4f8fb0" bis="#cfe0e0" /></defs><rect width="680" height="386" fill="url(#ws-h)" /><path d="M0 330 H680 V386 H0 Z" fill="#6d8a55" /><path d="M0 348 H680" stroke="#3b4650" strokeWidth="24" />
    <path d="M40 104 L520 340" stroke={P.white} strokeWidth="2" strokeDasharray="3 7" />
    <Wirbel x={112} y={182} r={32} cw /><Wirbel x={220} y={230} r={27} cw /><Wirbel x={318} y={274} r={21} cw />
    <g transform="translate(440 298) rotate(12) scale(0.85)"><path d="M-70 0 H30 C46 0 52 8 46 14 H-56 L-92 -28 H-76 Z" fill={P.white} stroke={K} strokeWidth="2.5" /><path d="M-18 8 L-46 40 H-28 L12 10 Z" fill={P.soft} /></g>
    <Linie d="M20 44 C230 100 460 220 624 338" c={P.ink} w={5} dash="12 8" /><Pfeil from={[608, 326]} to={[640, 350]} w={5} />
    <Label x={356} y={96} b>eigener Anflug: darüber bleiben,</Label><Label x={356} y={119} b>hinter seinem Aufsetzpunkt landen</Label>
    <Label x={16} y={262} s={15} b>Wirbel sinken mehrere</Label><Label x={16} y={282} s={15} b>100 ft pro Minute</Label>
    <Label x={16} y={312} s={15} b>am stärksten: schwer, langsam, „clean“</Label>
    <Leiste>Hubschrauber im Schwebeflug: Abstand mindestens 3 Rotordurchmesser</Leiste>
  </Bild>
)

const notruf = (
  <Bild title="Aufbau von Notmeldung und Dringlichkeitsmeldung, Transpondercodes" h={450}>
    <rect x="16" y="16" width="320" height="56" rx="8" fill={P.red} /><Label x={176} y={52} a="middle" b s={20} c={P.white}>MAYDAY ×3: Notlage</Label>
    <rect x="344" y="16" width="320" height="56" rx="8" fill={P.ochre} /><Label x={504} y={52} a="middle" b s={20} c={P.white}>PAN PAN ×3: Dringlichkeit</Label>
    {['Gerufene Stelle', 'Rufzeichen (callsign)', 'Art der Notlage', 'Absicht (intention)', 'Position, Höhe, Steuerkurs'].map((t, i) => { const y = 84 + i * 40; return (
      <g key={t}><Feld x={16} y={y} w={648} h={34} c={K} /><circle cx="50" cy={y + 17} r="12" fill={K} /><Label x={50} y={y + 22} a="middle" c={P.white} b s={14}>{i + 1}</Label><Label x={76} y={y + 23} s={16}>{t}</Label></g>) })}
    {([['7700', 'Notfall'], ['7600', 'Funkausfall'], ['7500', 'Entführung'], ['7000', 'VFR in Europa']] as const).map(([c, t], i) => (
      <g key={c}><rect x={16 + i * 164} y="294" width="156" height="92" rx="8" fill="#141b22" /><text x={94 + i * 164} y="338" textAnchor="middle" fontSize="32" fontWeight="700" fill="#ffb13c">{c}</text><Label x={94 + i * 164} y={370} a="middle" c={P.white} s={15}>{t}</Label></g>))}
    <Label x={340} y={408} a="middle" s={15}>Auf der benutzten Frequenz senden. Notfrequenz: 121,500 MHz</Label>
    <Leiste y={420} h={30}>Aviate, navigate, communicate: erst fliegen, dann funken</Leiste>
  </Bild>
)

export const praxisBilder: Record<string, ReactNode> = {
  metar, wolkenmengen, taf, sicht, inversion, vereisung, vergaser, verstopft, 'kompass-fehler': kompass, kursleiter, winddreieck, belade, dichtehoehe, desorientierung, atemnot, ausweichen, wirbel, notruf,
}
