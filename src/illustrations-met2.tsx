// Grafiken zur Ergänzung Meteorologie (050).
import type { ReactNode } from 'react'
import { Bild, HeliSeite, Label, Leiste, Linie, P, Pfeil, polar, Tafel, Wolke } from './illustrations-basis'

const K = P.ink, W = P.white, SEE = '#9fc3d6', LAND = '#cdbf8f'
const Karte = ({ x, y, w, h, t, z, c = W }: { x: number; y: number; w: number; h: number; t: string; z: string[]; c?: string }) => <g><rect x={x} y={y} width={w} height={h} rx="10" fill={c} stroke={K} strokeWidth="2" /><Label x={x + w / 2} y={y + 24} a="middle" b s={15}>{t}</Label>{z.map((t, i) => <Label key={t} x={x + w / 2} y={y + 46 + i * 18} a="middle" s={13}>{t}</Label>)}</g>
const Kreis = ({ x, y, r, t, c }: { x: number; y: number; r: number; t: string; c: string }) => <g><circle cx={x} cy={y} r={r} fill={c} stroke={K} strokeWidth="3" /><Label x={x} y={y + 6} a="middle" b s={18}>{t}</Label></g>

const temperatur = (
  <Bild title="Erwärmung der Luft: Einstrahlung, Ausstrahlung, Leitung, Konvektion und Advektion">
    <rect width="680" height="290" fill="#dceaf0" /><rect y="290" width="340" height="90" fill={LAND} /><rect x="340" y="290" width="340" height="90" fill={SEE} /><circle cx="70" cy="60" r="34" fill="#ffd24a" />
    {[0, 1, 2].map(i => <Pfeil key={i} from={[100 + i * 26, 80 + i * 4]} to={[150 + i * 40, 280]} c={P.ochre} w={5} />)}{[0, 1].map(i => <Pfeil key={i} from={[260 + i * 44, 284]} to={[260 + i * 44, 160]} c={P.red} w={6} />)}<Pfeil from={[390, 284]} to={[390, 180]} c="#8e2f3a" w={4} /><Pfeil from={[660, 140]} to={[440, 140]} c={P.blue} w={8} />
    <Label x={200} y={104} b s={14}>Einstrahlung</Label><Label x={282} y={148} a="middle" b s={14} c={P.red}>Konvektion</Label><Label x={420} y={220} b s={13}>Ausstrahlung (nachts)</Label><Label x={550} y={120} a="middle" b s={14} c={P.blue}>Advektion</Label>
    <Tafel x={20} y={304} w={310} h={60} c={P.ochre} t="Land" u="erwärmt und kühlt rasch" /><Tafel x={350} y={304} w={310} h={60} c={P.blue} t="Wasser" u="träge, wenig Tagesgang" />
    <Leiste>Die Luft wird vor allem von unten geheizt</Leiste>
  </Bild>
)

const druckdichte = (
  <Bild title="Luftdruck, Dichte und Höhenmesserfehler bei Temperaturabweichung">
    {([['Standard', 180, 'Anzeige stimmt', P.moss], ['Kalt', 140, 'du bist tiefer als angezeigt', P.blue], ['Warm', 220, 'du bist höher als angezeigt', P.red]] as const).map(([t, h, u, c], i) => <g key={t}><rect x={50 + i * 220} y={270 - h} width="100" height={h} fill="#dceaf0" stroke={K} strokeWidth="3" />{Array.from({ length: 5 }, (_, j) => <path key={j} d={`M${50 + i * 220} ${270 - h + (j + 1) * h / 6} h100`} stroke={c} strokeWidth="2.5" />)}<Label x={100 + i * 220} y={36} a="middle" b>{t}</Label><Label x={100 + i * 220} y={294} a="middle" s={13}>{u}</Label></g>)}
    <path d="M20 90 H660" stroke={P.ochre} strokeDasharray="9 7" strokeWidth="3" /><Label x={6} y={80} b s={12} c="#8a5a00">gleiche Anzeige</Label>
    <Tafel x={20} y={310} w={320} h={60} c={P.red} t="Von hoch nach tief: Achtung" u="Druck oder Temperatur sinkt" /><Tafel x={350} y={310} w={310} h={60} c={P.blue} t="Faustregel" u="4 ft je 1000 ft je °C Abweichung" />
  </Bild>
)

const druckwind = (
  <Bild title="Druckgradientkraft und Corioliskraft ergeben den geostrophischen Wind; Reibung am Boden">
    {[60, 130, 200].map((y, i) => <g key={y}><path d={`M20 ${y} H440`} stroke={K} strokeWidth="2.5" /><Label x={444} y={y + 5} b s={13}>{`${996 + i * 8} hPa`}</Label></g>)}<Label x={30} y={40} b c={P.red}>Tief</Label><Label x={30} y={236} b c={P.blue}>Hoch</Label>
    <circle cx="200" cy="130" r="10" fill={K} /><Pfeil from={[200, 122]} to={[200, 66]} c={P.red} w={6} /><Pfeil from={[200, 138]} to={[200, 196]} c={P.blue} w={6} /><Pfeil from={[212, 130]} to={[350, 130]} c={P.moss} w={8} />
    <Label x={188} y={84} a="end" b s={13} c={P.red}>Druckkraft</Label><Label x={188} y={184} a="end" b s={13} c={P.blue}>Coriolis</Label><Label x={262} y={118} b s={14} c={P.moss}>Wind</Label>
    <Tafel x={20} y={256} w={310} h={66} c={P.moss} t="Geostrophisch" u="isobarenparallel, ohne Reibung" /><Tafel x={350} y={256} w={310} h={66} c={P.ochre} t="Am Boden" u="schwächer, schräg ins Tief" />
    <Label x={340} y={346} a="middle" s={14} b>Buys Ballot (Nordhalbkugel): Wind im Rücken, Tief links.</Label><Label x={340} y={368} a="middle" s={13}>Enge Isobaren: starker Wind.</Label>
  </Bild>
)

const zirkulation = (
  <Bild title="Allgemeine Zirkulation: Hadley-, Ferrel- und Polarzelle mit ITCZ und Westwindzone">
    <circle cx="210" cy="190" r="160" fill="#cfe0e4" stroke={K} strokeWidth="3" />
    {[[190, P.red, 5], [110, P.ochre, 3], [270, P.ochre, 3], [58, P.blue, 3], [322, P.blue, 3]].map(([y, c, w]) => <path key={y as number} d={`M${210 - Math.sqrt(160 ** 2 - ((y as number) - 190) ** 2)} ${y} H${210 + Math.sqrt(160 ** 2 - ((y as number) - 190) ** 2)}`} stroke={c as string} strokeWidth={w as number} />)}
    <Pfeil from={[260, 122]} to={[200, 172]} c={K} w={4} /><Pfeil from={[260, 258]} to={[200, 208]} c={K} w={4} /><Pfeil from={[150, 100]} to={[232, 72]} c={K} w={4} /><Pfeil from={[150, 280]} to={[232, 308]} c={K} w={4} />
    <Label x={376} y={195} b s={13} c={P.red}>ITCZ</Label><Label x={364} y={115} b s={13}>ca. 30°: Hochgürtel</Label><Label x={320} y={62} b s={13}>ca. 60°: Polarfront</Label>
    <Tafel x={400} y={136} w={266} h={46} c={K} t="Passate (NO bzw. SO)" u="" /><Tafel x={400} y={210} w={266} h={60} c={P.ochre} t="Mittelbreiten: Westwinde" u="wandernde Tiefs" /><Tafel x={400} y={282} w={266} h={60} c={P.red} t="Jetstream" u="nahe Tropopause, Fronten" />
    <Label x={210} y={372} a="middle" s={13}>Schema, ohne Kontinente und Jahresgang</Label>
  </Bild>
)

const wasser = (
  <Bild title="Aggregatzustände des Wassers mit latenter Wärme">
    <Kreis x={110} y={250} r={62} t="Eis" c="#eaf7ff" /><Kreis x={340} y={80} r={62} t="Dampf" c="#f4e3d8" /><Kreis x={570} y={250} r={62} t="Wasser" c={SEE} />
    <Pfeil from={[182, 236]} to={[498, 236]} c={P.red} w={5} /><Pfeil from={[498, 266]} to={[182, 266]} c={P.blue} w={5} /><Label x={340} y={226} a="middle" s={14} b>Schmelzen</Label><Label x={340} y={292} a="middle" s={14} b>Gefrieren</Label>
    <Pfeil from={[530, 196]} to={[408, 108]} c={P.red} w={5} /><Pfeil from={[392, 140]} to={[506, 224]} c={P.blue} w={5} /><Label x={494} y={140} b s={14}>Verdunsten</Label><Label x={362} y={186} b s={14}>Kondensieren</Label>
    <Pfeil from={[130, 186]} to={[268, 92]} c={P.red} w={5} /><Pfeil from={[290, 132]} to={[166, 216]} c={P.blue} w={5} /><Label x={92} y={130} b s={14}>Sublimieren</Label><Label x={222} y={188} b s={14}>Resublimieren</Label>
    <Tafel x={20} y={320} w={320} h={52} c={P.red} t="Rot: nimmt Wärme auf" u="" /><Tafel x={350} y={320} w={310} h={52} c={P.blue} t="Blau: gibt latente Wärme frei" u="" />
  </Bild>
)

const luftmassen = (
  <Bild title="Luftmassen Europas nach Herkunft">
    <rect width="680" height="380" fill={SEE} /><path d="M250 120 C300 90 380 100 430 130 C470 120 520 150 500 200 C520 250 430 260 400 250 C380 290 340 270 330 250 C270 260 230 220 260 190 C230 170 230 140 250 120Z" fill={LAND} stroke={K} strokeWidth="2" /><circle cx="370" cy="190" r="7" fill={P.red} />
    {([['mP: kühl, feucht, Schauer', 120, 60, 320, 160, P.blue], ['cP: trocken; Winter kalt', 540, 60, 420, 160, '#59666f'], ['mT: mild, feucht, Schichtwolken', 130, 320, 320, 220, P.moss], ['cT: heiß, trocken, Dunst', 540, 320, 420, 220, P.red], ['A: arktisch, sehr kalt', 340, 22, 362, 140, '#24384c']] as const).map(([t, x, y, ex, ey, c]) => <g key={t}><Pfeil from={[x, y + 12]} to={[ex, ey]} c={c} w={7} /><rect x={x - 112} y={y - 16} width="224" height="30" rx="6" fill={W} stroke={c} strokeWidth="3" /><Label x={x} y={y + 4} a="middle" b s={12}>{t}</Label></g>)}
    <Label x={340} y={368} a="middle" b s={13}>c kontinental, m maritim; T tropisch, P polar, A arktisch</Label>
  </Bild>
)

const hochtief = (
  <Bild title="Hochdruckgebiete und nicht frontale Tiefs">
    <Karte x={16} y={20} w={208} h={140} t="Warmes Hoch" z={['subtropisch, hochreichend,', 'Absinken, stabil,', 'ortsfest']} c="#f4dfb4" /><Karte x={236} y={20} w={208} h={140} t="Kaltes Hoch" z={['flach, über kaltem', 'Kontinent im Winter,', 'Nebel, Hochnebel']} c="#cfe0e4" /><Karte x={456} y={20} w={208} h={140} t="Zwischenhoch" z={['zwischen zwei Tiefs,', 'kurz schön,', 'dann nächste Front']} c="#d9e4c8" />
    <Karte x={16} y={180} w={208} h={140} t="Hitzetief" z={['über heißem Land,', 'im Sommer, abends', 'Gewitter möglich']} /><Karte x={236} y={180} w={208} h={140} t="Leetief" z={['im Lee eines Gebirges,', 'z. B. Golf von Genua', '(Staulage Südalpen)']} /><Karte x={456} y={180} w={208} h={140} t="Höhentief / Trog" z={['kalte Höhenluft,', 'labil, Schauer,', 'am Boden kaum sichtbar']} />
    <Leiste>Hoch bedeutet nicht automatisch gute Sicht</Leiste>
  </Bild>
)

const wirbelsturm = (
  <Bild title="Tropischer Wirbelsturm mit Auge, Augenwand und Regenbändern">
    <rect width="680" height="380" fill="#24384c" />{[150, 115, 82].map((r, i) => <path key={r} d={`M${polar(220, 190, r, 20)} A${r} ${r} 0 1 1 ${polar(220, 190, r, 300)}`} fill="none" stroke="#c9d6de" strokeWidth={22 + i * 8} strokeLinecap="round" opacity={0.45 + i * 0.2} />)}<circle cx="220" cy="190" r="30" fill="#24384c" stroke={W} strokeWidth="16" /><Label x={220} y={195} a="middle" c={W} b s={13}>Auge</Label>
    <Tafel x={420} y={30} w={246} h={66} c={P.red} t="Augenwand" u="stärkster Wind und Regen" /><Tafel x={420} y={108} w={246} h={66} c={P.blue} t="Entstehung" u="warmes Meer ≥ ca. 26,5 °C" /><Tafel x={420} y={186} w={246} h={66} c={P.ochre} t="Nicht am Äquator" u="Corioliskraft fehlt, ab ca. 5°" /><Tafel x={420} y={264} w={246} h={66} c={P.moss} t="Namen" u="Hurrikan, Taifun, Zyklon" />
    <Label x={220} y={370} a="middle" c={W} s={13}>Nordhalbkugel: dreht gegen den Uhrzeigersinn</Label>
  </Bild>
)

const klima = (
  <Bild title="Klimazonen, Monsun und tropische Wettererscheinungen">
    {([['polar', '#eaf7ff'], ['kalt gemäßigt', '#cfe0e4'], ['gemäßigt', '#d9e4c8'], ['subtropisch trocken', '#f4dfb4'], ['tropisch feucht', '#a9cf9f']] as const).map(([t, c], i) => <g key={t}><rect x="20" y={20 + i * 56} width="250" height="56" fill={c} stroke={K} strokeWidth="2" /><Label x={145} y={54 + i * 56} a="middle" b>{t}</Label></g>)}
    <Tafel x={290} y={20} w={376} h={66} c={P.blue} t="Sommermonsun" u="vom Meer aufs Land: Regenzeit" /><Tafel x={290} y={96} w={376} h={66} c={P.ochre} t="Wintermonsun" u="vom Land zum Meer: trocken" /><Tafel x={290} y={172} w={376} h={66} c={P.red} t="ITCZ" u="wandert mit dem Sonnenstand: Cb-Band" /><Tafel x={290} y={248} w={376} h={66} c={P.moss} t="Squall Lines, Easterly Waves" u="Gewitterlinien, Wellen im Passat" />
    <Label x={340} y={350} a="middle" s={13}>Wüstenstaub: Harmattan (Westafrika), Scirocco (aus der Sahara).</Label>
  </Bild>
)

const wetterlagen = (
  <Bild title="Typische Wetterlagen in den Alpen: Westlage, Nordstau, Südstau und Hochdrucklage">
    {([['Westlage', 'Frontenfolge, wechselhaft', 0], ['Nordstau', 'Nord nass, Süd Föhn', 1], ['Südstau', 'Süd nass, Nordföhn', 2], ['Hochlage', 'Sommer Thermik, Winter Nebel', 3]] as const).map(([t, u, i]) => <g key={t} transform={`translate(${16 + (i % 2) * 330} ${16 + Math.floor(i / 2) * 176})`}><rect width="318" height="164" rx="10" fill="#e7efe9" stroke={K} strokeWidth="2" /><path d="M20 112 L90 72 L130 96 L190 60 L250 98 L298 78 V122 H20Z" fill="#8d9a8a" /><Label x={159} y={28} a="middle" b>{t}</Label><Label x={159} y={150} a="middle" s={13}>{u}</Label>
      {i === 0 && <g>{[46, 66].map(y => <Pfeil key={y} from={[40, y]} to={[270, y]} c={P.blue} w={5} />)}</g>}{i === 1 && <g><Pfeil from={[159, 42]} to={[159, 72]} c={P.blue} w={6} /><Wolke x={150} y={62} s={0.45} /><Label x={40} y={48} s={13} b>aus Nord</Label></g>}{i === 2 && <g><Pfeil from={[159, 138]} to={[159, 100]} c={P.red} w={6} /><Wolke x={210} y={90} s={0.45} /><Label x={40} y={48} s={13} b>aus Süd</Label></g>}{i === 3 && <g><circle cx="60" cy="56" r="17" fill="#ffd24a" /><path d="M40 112 H290" stroke={W} strokeWidth="11" opacity=".8" /></g>}</g>)}
    <Leiste>Lage aus Bodenkarte und Höhenwind erkennen</Leiste>
  </Bild>
)

const lokalwinde = (
  <Bild title="Regionale Winde: Bora, Mistral, Scirocco, Föhn und Staubteufel">
    <rect width="680" height="380" fill="#dceaf0" /><path d="M140 80 C200 60 300 90 320 140 C360 150 420 120 500 150 C520 200 430 190 420 220 L470 300 L440 310 L380 230 L330 200 C260 210 220 190 160 210 Z" fill={LAND} stroke={K} strokeWidth="2" />
    <Pfeil from={[210, 90]} to={[250, 230]} c={P.blue} w={7} /><Pfeil from={[500, 110]} to={[420, 210]} c="#24384c" w={7} /><Pfeil from={[380, 350]} to={[390, 260]} c={P.red} w={7} />
    <Tafel x={16} y={20} w={190} h={60} c={P.blue} t="Mistral" u="Rhônetal, kalt" /><Tafel x={480} y={46} w={186} h={60} c="#24384c" t="Bora" u="Adria, kalt, böig" /><Tafel x={410} y={310} w={256} h={60} c={P.red} t="Scirocco" u="warm, aus Süden, Staub, feucht" /><Tafel x={16} y={310} w={260} h={60} c={P.ochre} t="Fallwind (katabatisch)" u="kalte Luft fließt hangab" />
    <Label x={530} y={200} s={13} b>Düseneffekt:</Label><Label x={530} y={218} s={13}>Täler und Pässe</Label><Label x={530} y={236} s={13}>beschleunigen</Label>
  </Bild>
)

const eisarten = (
  <Bild title="Eisarten: Klareis, Raueis, Mischeis und Reif am Profil">
    {([['Klareis', ['große Tropfen,', '0 bis −10 °C,', 'schwer, haftet fest']], ['Raueis (rime)', ['kleine Tropfen,', '−10 bis −20 °C,', 'weiß, porös']], ['Mischeis', ['beides zugleich,', 'uneben,', 'sehr störend']], ['Reif (frost)', ['am Boden oder', 'aus Kaltluft,', 'vor dem Start weg']]] as const).map(([t, z], i) => <g key={t}><Karte x={16 + i * 165} y={160} w={153} h={120} t={t} z={[...z]} /><path transform={`translate(${30 + i * 165} 50)`} d="M16 40 C16 10 60 10 124 40 C60 58 16 62 16 40Z" fill="#b9c2c9" stroke={K} strokeWidth="3" />
      {i === 0 && <path transform="translate(30 50)" d="M30 20 C4 26 4 54 34 56" fill="none" stroke={SEE} strokeWidth="14" />}{i === 1 && <path transform={`translate(${30 + 165} 50)`} d="M22 30 l-18 -4 8 10 -14 6 14 4 -6 12 18 -6" fill={W} stroke={K} strokeWidth="2" />}{i === 2 && <path transform={`translate(${30 + 330} 50)`} d="M40 18 l-20 -12 -2 18 -18 -2 14 16 -16 14 22 0 2 16 14 -10" fill="#eaf7ff" stroke={P.blue} strokeWidth="2.5" />}{i === 3 && <g transform={`translate(${30 + 495} 50)`}>{[24, 44, 64, 84, 104].map(x => <path key={x} d={`M${x} 24 l0 -12 m-5 4 l10 6`} stroke={P.blue} strokeWidth="2.5" />)}</g>}</g>)}
    <Tafel x={20} y={296} w={320} h={66} c={P.red} t="Unterkühlte Tropfen" u="flüssig unter 0 °C, gefrieren beim Aufprall" /><Tafel x={350} y={296} w={310} h={66} c={P.blue} t="Raus aus der Vereisung" u="sinken, steigen oder umkehren" />
    <Label x={340} y={28} a="middle" b>Temperaturbereiche sind Richtwerte</Label>
  </Bild>
)

const gebirge = (
  <Bild title="Gefahren im Gebirge: Leewirbel, Abwinde, Düseneffekt und Tornado">
    <rect width="680" height="290" fill="#dceaf0" /><path d="M0 290 L170 90 L260 200 L330 150 L470 290Z" fill="#8d9a8a" stroke={K} strokeWidth="2" />
    <Pfeil from={[20, 90]} to={[150, 60]} c={P.blue} w={6} /><Pfeil from={[190, 66]} to={[270, 180]} c={P.red} w={6} />{[0, 1].map(i => <path key={i} d={`M${280 + i * 40} 130 a18 18 0 1 1 -8 -16`} fill="none" stroke={P.red} strokeWidth="4" />)}
    <path d="M540 70 H650 L606 140 L616 200 L592 290 L586 210 L570 140Z" fill="#6f7d88" stroke={K} strokeWidth="2" />
    <Label x={30} y={70} b s={13}>Luv: Aufwind</Label><Label x={240} y={70} b s={13} c={P.red}>Lee: Abwind, Rotor</Label><Label x={594} y={56} a="middle" b s={13}>Tornado aus Cb</Label>
    <Tafel x={16} y={300} w={320} h={66} c={P.red} t="Grat schräg anfliegen (ca. 45°)" u="Abdrehen bleibt möglich" /><Tafel x={346} y={300} w={320} h={66} c={P.blue} t="Höhenreserve, nicht im Talschluss" u="Wind am Grat über 25 kt: Vorsicht" />
  </Bild>
)

const sichtarten = (
  <Bild title="Sichtarten: Bodensicht, Flugsicht und Schrägsicht durch eine Dunstschicht">
    <rect width="680" height="300" fill="#dceaf0" /><rect y="190" width="680" height="110" fill="#d8d2c4" opacity=".85" /><rect y="300" width="680" height="80" fill={P.moss} />
    <g transform="translate(150 90)"><HeliSeite x={0} y={0} s={0.45} /></g><Pfeil from={[196, 90]} to={[560, 90]} c={P.blue} w={4} /><Pfeil from={[180, 110]} to={[470, 296]} c={P.red} w={4} /><Pfeil from={[80, 286]} to={[330, 286]} c={P.ochre} w={4} />
    <Label x={380} y={78} a="middle" b c={P.blue}>Flugsicht</Label><Label x={380} y={206} b c={P.red}>Schrägsicht</Label><Label x={200} y={270} a="middle" b c="#6b4a00">Bodensicht</Label><Label x={660} y={182} a="end" b s={13}>Obergrenze Dunst</Label>
    <Tafel x={16} y={310} w={320} h={60} c={P.ochre} t="RVR" u="Sicht entlang der Piste" /><Tafel x={346} y={310} w={320} h={60} c={P.red} t="Gegen die Sonne" u="deutlich schlechter" />
  </Bild>
)

const wetterkarte = (
  <Bild title="Symbole der Wetterkarte: Fronten, Isobaren und Significant Weather Chart">
    <rect x="16" y="16" width="330" height="270" rx="10" fill="#e7efe9" stroke={K} strokeWidth="2" /><Label x={181} y={42} a="middle" b>Bodenkarte</Label>
    <path d="M40 90 H300" stroke={P.red} strokeWidth="4" />{[70, 140, 210, 280].map(x => <path key={x} d={`M${x - 14} 90 a14 14 0 0 1 28 0z`} fill={P.red} />)}<Label x={40} y={112} s={13}>Warmfront</Label>
    <path d="M40 146 H300" stroke={P.blue} strokeWidth="4" />{[70, 140, 210, 280].map(x => <path key={x} d={`M${x - 14} 146 l14 -20 14 20z`} fill={P.blue} />)}<Label x={40} y={168} s={13}>Kaltfront</Label>
    <path d="M40 204 H300" stroke="#7a3e8e" strokeWidth="4" />{[60, 150, 240].map(x => <g key={x}><path d={`M${x - 14} 204 a14 14 0 0 1 28 0z`} fill="#7a3e8e" /><path d={`M${x + 24} 204 l14 -20 14 20z`} fill="#7a3e8e" /></g>)}<Label x={40} y={226} s={13}>Okklusion</Label><path d="M40 252 Q170 232 300 256" fill="none" stroke={K} strokeWidth="2" /><Label x={306} y={262} s={12}>1016</Label>
    <rect x="360" y="16" width="304" height="270" rx="10" fill={W} stroke={K} strokeWidth="2" /><Label x={512} y={42} a="middle" b>SWC (Flugwetter)</Label>
    <path d="M400 80 q14 -22 34 -8 q22 -20 40 2 q28 -6 24 22 q14 20 -12 28 q-12 22 -36 8 q-24 18 -36 -4 q-30 0 -20 -24 q-12 -16 6 -24z" fill="none" stroke={K} strokeWidth="2.5" /><Label x={452} y={108} a="middle" s={13} b>OCNL CB</Label><Label x={556} y={90} b s={14}>350</Label><path d="M548 96 h36" stroke={K} strokeWidth="2" /><Label x={556} y={114} b s={14}>XXX</Label>
    <path d="M400 170 l16 -20 16 20" fill="none" stroke={K} strokeWidth="3" /><Label x={446} y={172} s={13}>Turbulenz (mäßig)</Label><path d="M400 210 q16 16 32 0 M408 196 v18 M416 192 v22 M424 196 v18" fill="none" stroke={K} strokeWidth="2.5" /><Label x={446} y={212} s={13}>Vereisung</Label><path d="M392 246 H590" stroke={P.red} strokeDasharray="10 5" strokeWidth="3" /><Label x={446} y={266} s={13}>Nullgradgrenze</Label>
    <Tafel x={20} y={300} w={640} h={60} c={P.blue} t="Zuerst Ausgabezeit und Gültigkeit lesen, dann Fronten, Wolken, Gefahren, Höhen" u="" />
  </Bild>
)

const dienste = (
  <Bild title="Flugwetterdienste: Beobachtung, Vorhersage, Warnungen und Abfrage">
    {([['Beobachten', ['METAR, SPECI,', 'Radar, Satellit,', 'PIREP / AIREP']], ['Vorhersagen', ['TAF, TREND,', 'GAFOR, SWC,', 'Höhenwindkarten']], ['Warnen', ['SIGMET, AIRMET,', 'Flugplatz-', 'warnungen']]] as const).map(([t, z], i) => <g key={t}><Karte x={16 + i * 220} y={130} w={208} h={120} t={t} z={[...z]} /><circle cx={120 + i * 220} cy="72" r="42" fill={['#cfe0e4', '#f4dfb4', '#f6cabf'][i]} stroke={K} strokeWidth="3" /></g>)}
    <path d="M100 86 a22 22 0 0 1 40 0 M120 86 V52" fill="none" stroke={K} strokeWidth="5" /><Wolke x={336} y={66} s={0.4} /><path d="M560 50 L588 98 H532Z" fill={P.ochre} stroke={K} strokeWidth="3" /><Label x={560} y={92} a="middle" b>!</Label>
    <Tafel x={20} y={268} w={320} h={66} c={P.blue} t="VOLMET / ATIS" u="Wetter über Funk im Flug" /><Tafel x={350} y={268} w={310} h={66} c={P.moss} t="Österreich" u="Austro Control Flugwetter" />
    <Label x={340} y={362} a="middle" s={14}>Selbst beurteilen: Trend, Alternativen, Rückweg.</Label>
  </Bild>
)

export const met2Bilder: Record<string, ReactNode> = { m2_temp: temperatur, m2_alt: druckdichte, m2_wind: druckwind, m2_zirk: zirkulation, m2_wasser: wasser, m2_masse: luftmassen, m2_hoch: hochtief, m2_trs: wirbelsturm, m2_klima: klima, m2_lagen: wetterlagen, m2_lokal: lokalwinde, m2_eis: eisarten, m2_berg: gebirge, m2_sicht: sichtarten, m2_karte: wetterkarte, m2_dienste: dienste }
