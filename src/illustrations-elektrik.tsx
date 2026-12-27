// Grafiken zu Elektrik, Hydraulik, Zapfluft und Eisschutz (021 03, 06, 07, 09).
import type { ReactNode } from 'react'
import { Bild, Label, Leiste, Linie, P, Pfeil, polar, Tafel } from './illustrations-basis'

const K = P.ink, W = P.white, METALL = '#b9c2c9', OEL = '#a8652c'

const Kasten = ({ x, y, w, h = 48, t, u, f = W }: { x: number; y: number; w: number; h?: number; t: string; u?: string; f?: string }) => (
  <g><rect x={x} y={y} width={w} height={h} rx="7" fill={f} stroke={K} strokeWidth="2.5" /><Label x={x + w / 2} y={y + (u ? h / 2 - 3 : h / 2 + 5)} a="middle" b s={14}>{t}</Label>{u && <Label x={x + w / 2} y={y + h / 2 + 15} a="middle" s={12}>{u}</Label>}</g>
)
const Widerstand = ({ x, y, t = 'R' }: { x: number; y: number; t?: string }) => <g><rect x={x - 28} y={y - 11} width="56" height="22" fill={W} stroke={K} strokeWidth="3" /><Label x={x} y={y + 5} a="middle" s={13} b>{t}</Label></g>
const Batterie = ({ x, y }: { x: number; y: number }) => <g><path d={`M${x - 16} ${y - 6} h32 M${x - 8} ${y + 6} h16`} stroke={K} strokeWidth="4" /><Label x={x + 24} y={y + 4} s={13} b>U</Label></g>

const stromkreis = (
  <Bild title="Ohmsches Gesetz sowie Reihen- und Parallelschaltung von Widerständen">
    <Label x={170} y={28} a="middle" b>Reihe (series)</Label><Label x={510} y={28} a="middle" b>Parallel</Label>
    <path d="M60 130 V60 H280 V190 H60 V142" fill="none" stroke={K} strokeWidth="3" /><Batterie x={60} y={136} /><Widerstand x={130} y={60} t="R1" /><Widerstand x={220} y={60} t="R2" /><Pfeil from={[220, 190]} to={[130, 190]} c={P.red} w={4} /><Label x={175} y={180} a="middle" s={13} c={P.red} b>I</Label>
    <path d="M400 130 V60 H620 V190 H400 V142 M500 60 V190" fill="none" stroke={K} strokeWidth="3" /><Batterie x={400} y={136} />{[500, 620].map((x, i) => <g key={x} transform={`rotate(90 ${x} 125)`}><Widerstand x={x} y={125} t={`R${i + 1}`} /></g>)}
    <Tafel x={20} y={214} w={300} h={52} c={P.blue} t="R = R1 + R2" u="gleicher Strom, Spannung teilt sich" />
    <Tafel x={360} y={214} w={300} h={52} c={P.blue} t="1/R = 1/R1 + 1/R2" u="gleiche Spannung, Strom teilt sich" />
    <Tafel x={20} y={280} w={206} h={60} c={P.red} t="U = R × I" u="Volt = Ohm × Ampere" />
    <Tafel x={237} y={280} w={206} h={60} c={P.ochre} t="P = U × I" u="Leistung in Watt" />
    <Tafel x={454} y={280} w={206} h={60} c={P.moss} t="DC / AC" u="Gleich- / Wechselstrom (Hz)" />
    <Leiste>Strom fließt nur im geschlossenen Stromkreis</Leiste>
  </Bild>
)

const schutz = (
  <Bild title="Sicherung, thermischer Sicherungsautomat und Kurzschluss">
    <Label x={120} y={32} a="middle" b>Schmelzsicherung</Label><rect x="50" y="90" width="140" height="56" rx="12" fill="#cfe0e4" stroke={K} strokeWidth="3" /><rect x="34" y="96" width="24" height="44" fill={METALL} stroke={K} strokeWidth="3" /><rect x="182" y="96" width="24" height="44" fill={METALL} stroke={K} strokeWidth="3" /><path d="M58 118 H104 l8 -10 M128 128 l8 -10 H182" stroke={K} strokeWidth="3" fill="none" /><Label x={120} y={176} a="middle" s={13}>schmilzt: ersetzen,</Label><Label x={120} y={194} a="middle" s={13}>gleicher Nennwert</Label>
    <Label x={340} y={32} a="middle" b>Automat (circuit breaker)</Label><rect x="290" y="88" width="100" height="70" rx="8" fill={METALL} stroke={K} strokeWidth="3" /><rect x="324" y="52" width="32" height="38" fill={K} /><rect x="324" y="78" width="32" height="10" fill={W} stroke={K} /><circle cx="340" cy="124" r="18" fill={K} /><Label x={340} y={130} a="middle" c={W} b>5</Label><Label x={340} y={176} a="middle" s={13}>springt heraus:</Label><Label x={340} y={194} a="middle" s={13}>rückstellbar (nach Verfahren)</Label>
    <Label x={560} y={32} a="middle" b>Kurzschluss</Label><path d="M490 90 H630 V160 H490 Z" fill="none" stroke={K} strokeWidth="3" /><Linie d="M560 90 V160" c={P.red} w={4} /><path d="M560 108 l18 8 -12 6 20 14 -34 -8 12 -6z" fill="#ffd24a" stroke={P.red} strokeWidth="2" /><Label x={560} y={184} a="middle" s={13}>R fast 0: Strom sehr groß,</Label><Label x={560} y={202} a="middle" s={13}>Hitze, Brandgefahr</Label>
    <Tafel x={20} y={236} w={320} h={52} c={P.red} t="Automat springt erneut" u="nicht wieder eindrücken: Fehler!" />
    <Tafel x={350} y={236} w={310} h={52} c={P.blue} t="Statische Aufladung" u="Entlader, Erden beim Tanken" />
    <Label x={340} y={330} a="middle" s={14}>Masseverbindungen (bonding) gleichen Potenziale zwischen Bauteilen aus.</Label>
    <Leiste>Die Sicherung schützt die Leitung, nicht das Gerät allein</Leiste>
  </Bild>
)

const batterie = (
  <Bild title="Batterie aus Zellen in Reihe, Kapazität in Amperestunden, Typen und Thermal Runaway">
    <rect x="30" y="70" width="330" height="130" rx="10" fill={METALL} stroke={K} strokeWidth="4" />
    {Array.from({ length: 12 }, (_, i) => <g key={i}><rect x={44 + i * 26} y="88" width="20" height="96" fill="#f4dfb4" stroke={K} strokeWidth="2" /><path d={`M${50 + i * 26} 88 v-8 h8 v8`} fill={K} /></g>)}
    <Label x={195} y={50} a="middle" b>12 Zellen × 2 V = 24 V (Blei)</Label><Label x={195} y={224} a="middle" s={13}>Zellen in Reihe: Spannungen addieren sich</Label>
    <Tafel x={390} y={30} w={270} h={52} c={P.ochre} t="Kapazität in Ah" u="20 Ah: 20 A eine Stunde (ideal)" />
    <Tafel x={390} y={92} w={270} h={52} c={P.blue} t="Kälte" u="weniger Kapazität und Startkraft" />
    <Tafel x={390} y={154} w={270} h={52} c={P.moss} t="Ladespannung" u="höher als die Nennspannung" />
    <Tafel x={20} y={250} w={206} h={60} c={P.blue} t="Blei-Säure" u="robust, günstig, schwer" />
    <Tafel x={237} y={250} w={206} h={60} c={P.ochre} t="Nickel-Cadmium" u="starker Strom, teuer" />
    <Tafel x={454} y={250} w={206} h={60} c={P.red} t="Lithium" u="leicht, Brandrisiko" />
    <Label x={340} y={344} a="middle" s={14}>Thermal runaway: Zelle überhitzt sich selbst und steckt die Nachbarzellen an.</Label>
    <Leiste>Ohne Generator gilt: Batterie reicht nur begrenzt</Leiste>
  </Bild>
)

const erzeugung = (
  <Bild title="Kolbenhubschrauber mit riemengetriebenem Alternator, Turbinenhubschrauber mit Starter-Generator">
    <Label x={170} y={28} a="middle" b>Kolben: Alternator</Label><Label x={510} y={28} a="middle" b>Turbine: Starter-Generator</Label>
    <circle cx="90" cy="120" r="52" fill={METALL} stroke={K} strokeWidth="4" /><circle cx="240" cy="120" r="32" fill={W} stroke={K} strokeWidth="4" /><path d="M90 68 L240 88 M90 172 L240 152" stroke={K} strokeWidth="7" /><Label x={90} y={126} a="middle" b s={13}>Motor</Label><Label x={240} y={126} a="middle" b s={13}>ALT</Label><Label x={170} y={196} a="middle" s={13}>Riemenantrieb, lädt auch bei</Label><Label x={170} y={214} a="middle" s={13}>niedriger Drehzahl gut</Label>
    <Kasten x={384} y={90} w={110} h={60} t="Gasturbine" u="Hilfsgetriebe" f="#cfe0e4" /><Linie d="M496 120 H548" w={9} c={P.soft} /><circle cx="590" cy="120" r="42" fill="#f4dfb4" stroke={K} strokeWidth="4" /><Label x={590} y={126} a="middle" b s={13}>S/G</Label><Label x={510} y={196} a="middle" s={13}>erst Motor (Anlassen),</Label><Label x={510} y={214} a="middle" s={13}>dann Generator</Label>
    <Tafel x={20} y={236} w={310} h={52} c={P.ochre} t="Spannungsregler" u="hält die Spannung konstant" />
    <Tafel x={350} y={236} w={310} h={52} c={P.red} t="Rückstromschutz" u="Batterie speist den Generator nicht" />
    <Kasten x={20} y={304} w={200} t="Trafo" u="AC-Spannung ändern" /><Kasten x={240} y={304} w={200} t="TRU" u="AC → DC" /><Kasten x={460} y={304} w={200} t="Inverter" u="DC → AC" />
    <Leiste>Hubschrauber: meist 14 V oder 28 V Gleichstromnetz</Leiste>
  </Bild>
)

const busse = (
  <Bild title="Gleichstromnetz mit Batterie, Generator, Hauptbus, Essential-Bus und Amperemeter">
    <Kasten x={30} y={30} w={130} t="Batterie" f="#f4dfb4" /><Kasten x={275} y={30} w={130} t="Generator" f="#cfe0e4" /><Kasten x={520} y={30} w={130} t="Ext. Power" u="am Boden" />
    <Linie d="M95 80 V150 M340 80 V150 M585 80 V150" c={P.red} w={6} /><circle cx="95" cy="115" r="17" fill={W} stroke={K} strokeWidth="3" /><Label x={95} y={121} a="middle" b>A</Label>
    <rect x="40" y="150" width="600" height="18" fill={P.ochre} stroke={K} strokeWidth="2" /><Label x={217} y={138} a="middle" b s={14}>Sammelschiene (bus bar)</Label>
    {[['Avionik 2', 130], ['Licht', 250], ['Heizung', 370]].map(([t, x]) => <g key={t}><Linie d={`M${x} 168 V216`} w={3} /><rect x={(x as number) - 9} y="174" width="18" height="12" fill={W} stroke={K} strokeWidth="2" /><Kasten x={(x as number) - 52} y={218} w={104} h={36} t={t as string} /></g>)}
    <Linie d="M560 168 V216" c={P.red} w={4} /><Kasten x={460} y={218} w={200} t="Essential / Emergency" u="Funk, Fluglage, Lampen" f="#f6cabf" />
    <Tafel x={20} y={286} w={310} h={52} c={P.red} t="Generatorausfall" u="Batterie entlädt: Verbraucher abschalten" />
    <Tafel x={350} y={286} w={310} h={52} c={P.blue} t="Load shedding" u="Unwichtiges wird abgeworfen" />
    <Label x={340} y={364} a="middle" s={13}>Die Zelle dient oft als gemeinsame Masse (Rückleitung).</Label>
    <Leiste>Busausfall ist etwas anderes als Generatorausfall</Leiste>
  </Bild>
)

const motoren = (
  <Bild title="Elektromotor, Magnetspule und Relais">
    <Label x={115} y={30} a="middle" b>Elektromotor</Label><circle cx="115" cy="140" r="78" fill={METALL} stroke={K} strokeWidth="4" /><circle cx="115" cy="140" r="52" fill={W} stroke={K} strokeWidth="3" /><circle cx="115" cy="140" r="36" fill={P.ochre} stroke={K} strokeWidth="3" />{[0, 60, 120, 180, 240, 300].map(a => <path key={a} d={`M115 140 L${polar(115, 140, 34, a)}`} stroke={K} strokeWidth="3" />)}<circle cx="115" cy="140" r="8" fill={K} /><Label x={115} y={246} a="middle" s={13}>Stator außen, Rotor innen</Label>
    <Label x={340} y={30} a="middle" b>Magnetspule (solenoid)</Label>{Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={280 + i * 12} cy="140" rx="10" ry="44" fill="none" stroke={P.ochre} strokeWidth="5" />)}<rect x="330" y="128" width="100" height="24" fill={METALL} stroke={K} strokeWidth="3" /><Pfeil from={[440, 140]} to={[396, 140]} c={P.red} w={4} /><Label x={340} y={246} a="middle" s={13}>Strom zieht den Anker ein</Label>
    <Label x={567} y={30} a="middle" b>Relais</Label>{Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={530 + i * 9} cy="180" rx="8" ry="22" fill="none" stroke={P.ochre} strokeWidth="4" />)}<Linie d="M490 100 H535 M600 100 H650" w={5} /><Linie d="M535 100 L592 122" c={P.red} w={5} /><Pfeil from={[560, 150]} to={[560, 122]} c={P.blue} w={4} /><Label x={567} y={246} a="middle" s={13}>kleiner Strom schaltet großen</Label>
    <Tafel x={20} y={274} w={310} h={52} c={P.blue} t="Strom erzeugt Magnetfeld" u="mehr Strom, stärkeres Feld" />
    <Tafel x={350} y={274} w={310} h={52} c={P.moss} t="Induktion" u="Feldänderung erzeugt Spannung" />
    <Label x={340} y={356} a="middle" s={13}>Blockiert der Motor, steigt der Strom: Sicherung löst aus.</Label>
    <Leiste>Ein Motor wandelt elektrische in mechanische Energie um</Leiste>
  </Bild>
)

const Pumpe = ({ x, y }: { x: number; y: number }) => <g><circle cx={x} cy={y} r="28" fill={W} stroke={K} strokeWidth="4" /><path d={`M${x - 10} ${y - 13} l24 13 -24 13z`} fill={K} /></g>
const hydraulikteile = (
  <Bild title="Hydraulikkreis mit Behälter, Pumpe, Filter, Überdruckventil, Speicher, Servoventil und Arbeitszylinder">
    <Linie d="M78 130 V200 H360 M404 200 H520 V176" c={P.red} w={9} /><Linie d="M590 176 V330 H78 V190" c={P.blue} w={9} /><Linie d="M270 200 V330" w={4} c={OEL} dash="8 6" />
    <rect x="30" y="80" width="100" height="100" rx="8" fill={W} stroke={K} strokeWidth="4" /><rect x="33" y="125" width="94" height="52" fill="#e0a070" /><Label x={80} y={68} a="middle" b s={14}>Behälter</Label>
    <Pumpe x={140} y={200} /><rect x="196" y="180" width="44" height="40" fill={P.ochre} stroke={K} strokeWidth="3" /><circle cx="270" cy="266" r="17" fill={W} stroke={K} strokeWidth="3" />
    <circle cx="340" cy="140" r="38" fill="#e0a070" stroke={K} strokeWidth="4" /><path d="M302 140 H378" stroke={K} strokeWidth="4" /><path d="M306 132 A34 34 0 0 1 374 132" fill="#cfe0e4" /><Linie d="M340 180 V200" c={P.red} w={7} />
    <rect x="490" y="120" width="130" height="56" fill={METALL} stroke={K} strokeWidth="4" /><rect x="540" y="124" width="16" height="48" fill={K} /><Linie d="M556 148 H662" w={12} c={K} />
    <rect x="360" y="180" width="44" height="40" rx="6" fill={W} stroke={K} strokeWidth="3" /><path d="M366 214 L398 186" stroke={K} strokeWidth="3" />
    <Label x={140} y={248} a="middle" s={13}>Pumpe</Label><Label x={218} y={170} a="middle" s={13}>Filter</Label><Label x={296} y={272} s={13}>Überdruckventil</Label><Label x={340} y={92} a="middle" s={13}>Speicher (accumulator)</Label><Label x={382} y={240} a="middle" s={13}>Schalter/Ventil</Label><Label x={555} y={106} a="middle" s={13}>Servo-Zylinder</Label>
    <Tafel x={416} y={250} w={160} h={52} c={P.red} t="rot: Druck" u="blau: Rücklauf" />
    <Label x={340} y={362} a="middle" s={13}>Flüssigkeit ist praktisch inkompressibel; Druck wirkt überall gleich (Pascal).</Label>
    <Leiste>Druck = Kraft / Fläche: kleine Kraft, große Wirkung</Leiste>
  </Bild>
)

const hydraulikfehler = (
  <Bild title="Hydraulikausfall: hohe Steuerkräfte, Verfahren nach Flughandbuch">
    <rect x="30" y="26" width="200" height="100" rx="10" fill="#141b22" /><rect x="58" y="50" width="144" height="52" rx="6" fill="#e8b923" /><Label x={130} y={83} a="middle" b s={20}>HYD</Label>
    <Tafel x={250} y={26} w={410} h={46} c={P.red} t="Leck: Stand fällt, Druck fällt" u="" />
    <Tafel x={250} y={80} w={410} h={46} c={P.ochre} t="Pumpenausfall: Speicher hilft kurz" u="" />
    {([['1', 'Fahrt in den empfohlenen Bereich'], ['2', 'Hydraulikschalter nach Checkliste (ggf. Reset, dann OFF)'], ['3', 'flach anfliegen, mit etwas Vorwärtsfahrt landen'], ['4', 'nicht unnötig schweben, keine hastigen Eingaben']] as const).map(([n, t], i) => <g key={n}><circle cx="52" cy={172 + i * 44} r="16" fill={P.blue} /><Label x={52} y={178 + i * 44} a="middle" c={W} b>{n}</Label><rect x="78" y={154 + i * 44} width="582" height="36" rx="6" fill={W} stroke={K} strokeWidth="2" /><Label x={94} y={178 + i * 44} s={15}>{t}</Label></g>)}
    <Label x={340} y={358} a="middle" s={13}>Allgemeines Schema; maßgeblich ist immer das Flughandbuch des Typs.</Label>
    <Leiste>Steuerbar bleibt er, aber mit viel größeren Kräften</Leiste>
  </Bild>
)

const zapfluft = (
  <Bild title="Zapfluft aus dem Verdichter versorgt Kabinenheizung, Triebwerksenteisung und Klimaanlage">
    <path d="M30 120 L150 140 V220 L30 240 Z" fill="#cfe0e4" stroke={K} strokeWidth="4" />{[50, 72, 94, 116].map((x, i) => <path key={x} d={`M${x} ${128 + i * 4} V${232 - i * 4}`} stroke={K} strokeWidth="5" />)}<rect x="150" y="140" width="90" height="80" fill="#f6cabf" stroke={K} strokeWidth="4" /><path d="M240 140 L320 130 V230 L240 220 Z" fill={METALL} stroke={K} strokeWidth="4" />
    <Label x={90} y={266} a="middle" s={13} b>Verdichter</Label><Label x={195} y={266} a="middle" s={13} b>Brennkammer</Label><Label x={280} y={266} a="middle" s={13} b>Turbine</Label>
    <Linie d="M136 140 V60 H400" c={P.red} w={9} /><circle cx="250" cy="60" r="17" fill={W} stroke={K} strokeWidth="4" /><path d="M240 52 l20 16" stroke={K} strokeWidth="4" /><Label x={250} y={34} a="middle" s={13}>Zapfluftventil</Label>
    <Linie d="M400 60 V290 M400 60 H430 M400 170 H430 M400 290 H430" c={P.red} w={9} />
    <Kasten x={432} y={36} w={230} h={52} t="Kabinenheizung" u="Mischventil mit Frischluft" /><Kasten x={432} y={146} w={230} h={52} t="Einlass-Enteisung" u="vor Eisbedingungen EIN" /><Kasten x={432} y={266} w={230} h={52} t="Klimaanlage / Pneumatik" u="kostet Triebwerksleistung" />
    <Tafel x={20} y={300} w={340} h={52} c={P.blue} t="Kolbenhubschrauber" u="Heizung: Wärmetauscher um den Auspuff" />
    <Leiste>Undichter Wärmetauscher: Kohlenmonoxidgefahr, Melder beachten</Leiste>
  </Bild>
)

const klima = (
  <Bild title="Kompressionskältekreislauf einer Klimaanlage mit Kompressor, Kondensator, Expansionsventil und Verdampfer">
    <Linie d="M150 110 V70 H290" c={P.red} w={8} /><Linie d="M430 70 H540 V150" c={P.ochre} w={8} /><Linie d="M540 190 V290 H430" c={P.blue} w={8} dash="12 6" /><Linie d="M290 290 H150 V190" c="#7fb4c8" w={8} />
    <circle cx="150" cy="150" r="40" fill={METALL} stroke={K} strokeWidth="4" /><path d="M136 132 l30 18 -30 18z" fill={K} />
    <rect x="290" y="44" width="140" height="56" fill="#f6cabf" stroke={K} strokeWidth="4" /><rect x="290" y="262" width="140" height="56" fill="#cfe0e4" stroke={K} strokeWidth="4" />{[0, 1, 2, 3, 4, 5].map(i => <g key={i}><path d={`M${306 + i * 22} 44 v56 M${306 + i * 22} 262 v56`} stroke={K} /></g>)}
    <path d="M520 150 h40 l-20 20 z M520 190 h40 l-20 -20 z" fill={W} stroke={K} strokeWidth="3" />
    <Label x={150} y={214} a="middle" b s={14}>Kompressor</Label><Label x={360} y={30} a="middle" b s={14}>Kondensator: Wärme raus</Label><Label x={360} y={344} a="middle" b s={14}>Verdampfer: Kabine kühlen</Label><Label x={572} y={174} s={13} b>Expansions-</Label><Label x={572} y={192} s={13} b>ventil</Label>
    <Tafel x={214} y={150} w={252} h={52} c={P.moss} t="Alternative: Staudruckluft" u="braucht Fahrt, nur so kühl wie OAT" />
    <Leiste>Kühlen kostet Leistung: bei Start und Landung oft eingeschränkt</Leiste>
  </Bild>
)

const eisschutz = (
  <Bild title="Anti-Icing verhindert Eisansatz, De-Icing entfernt vorhandenes Eis">
    {[0, 1].map(k => <g key={k} transform={`translate(${40 + k * 320} 0)`}><path d="M60 140 C60 90 130 92 280 140 C130 176 60 182 60 140 Z" fill={METALL} stroke={K} strokeWidth="4" />
      {k === 0 ? <path d="M78 128 Q58 140 78 156" fill="none" stroke={P.red} strokeWidth="11" strokeLinecap="round" /> : <path d="M62 120 l-28 -12 14 20 -30 10 30 8 -18 20 32 -8 M44 92 l-12 -14 M30 176 l-14 10" fill="#eaf7ff" stroke={P.blue} strokeWidth="3" />}
      <Label x={150} y={52} a="middle" b>{k ? 'De-Icing' : 'Anti-Icing'}</Label><Label x={150} y={214} a="middle" s={13}>{k ? 'vorhandenes Eis entfernen' : 'Eisansatz verhindern'}</Label><Label x={150} y={232} a="middle" s={13}>{k ? 'periodisch bzw. am Boden' : 'vor Einflug einschalten'}</Label></g>)}
    <Tafel x={20} y={252} w={206} h={52} c={P.red} t="Heißluft" u="Zapfluft am Einlass" />
    <Tafel x={237} y={252} w={206} h={52} c={P.ochre} t="Elektrisch" u="Pitot, Blätter (selten)" />
    <Tafel x={454} y={252} w={206} h={52} c={P.blue} t="Flüssigkeit, Boots" u="v. a. Flächenflugzeuge" />
    <Label x={340} y={338} a="middle" s={14}>Ungleich abfallendes Blatteis: Unwucht, Vibration, Gefahr für Heckrotor und Personen.</Label>
    <Leiste>Ohne Zulassung: nicht in bekannte Vereisung fliegen</Leiste>
  </Bild>
)

export const elektrikBilder: Record<string, ReactNode> = { stromkreis, schutz, batterie, erzeugung, busse, motoren, hydraulikteile, hydraulikfehler, zapfluft, klima, eisschutz }
