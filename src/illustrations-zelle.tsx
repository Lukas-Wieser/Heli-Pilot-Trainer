// Grafiken zu Zelle, Fahrwerk, Steuerung, Antrieb und Brandschutz (021 01-05, 12, 16).
import type { ReactNode } from 'react'
import { Bild, HeliSeite, Label, Leiste, Linie, P, Pfeil, polar, Tafel } from './illustrations-basis'

const K = P.ink, W = P.white, METALL = '#b9c2c9'

const konstruktion = (
  <Bild title="Auslegungsphilosophien safe life, fail-safe und damage tolerant">
    {([['Safe life', 'feste Lebensdauer,', 'dann ersetzen'], ['Fail-safe', 'mehrere Lastpfade:', 'einer darf ausfallen'], ['Damage tolerant', 'Schaden wird bei', 'Kontrollen entdeckt']] as const).map(([t, u, v], i) => <g key={t}><rect x={16 + i * 220} y="20" width="208" height="250" rx="10" fill={W} stroke={K} strokeWidth="2" /><Label x={120 + i * 220} y={48} a="middle" b>{t}</Label><Label x={120 + i * 220} y={232} a="middle" s={13}>{u}</Label><Label x={120 + i * 220} y={252} a="middle" s={13}>{v}</Label></g>)}
    <rect x="60" y="110" width="120" height="26" fill={METALL} stroke={K} strokeWidth="3" /><circle cx="120" cy="170" r="34" fill="#f4dfb4" stroke={K} strokeWidth="4" /><path d="M120 170 V146 M120 170 h18" stroke={K} strokeWidth="4" />
    {[90, 130, 170].map((y, i) => <g key={y}><rect x="270" y={y - 8} width="140" height="18" fill={METALL} stroke={K} strokeWidth="3" />{i === 1 && <path d={`M340 ${y - 14} l-6 14 10 6 -6 12`} stroke={P.red} strokeWidth="6" fill="none" />}</g>)}
    <rect x="490" y="110" width="140" height="40" fill={METALL} stroke={K} strokeWidth="3" /><path d="M556 110 l-5 12 8 5 -3 8" stroke={P.red} strokeWidth="4" fill="none" /><circle cx="560" cy="130" r="34" fill="#cfe0e4" opacity=".5" stroke={K} strokeWidth="5" /><Linie d="M584 154 L616 186" w={10} />
    <Tafel x={20} y={288} w={310} h={52} c={P.blue} t="CS-27 / CS-29" u="kleine / große Hubschrauber" />
    <Tafel x={350} y={288} w={310} h={52} c={P.moss} t="Redundanz" u="doppelt: ein Fehler bleibt ohne Folge" />
    <Leiste>Lebensdauerteile haben Stunden- oder Zyklengrenzen</Leiste>
  </Bild>
)

const wartung = (
  <Bild title="Wartungsarten: feste Frist, nach Zustand und Zustandsüberwachung">
    {([['Hard time', 'nach festen Stunden,', 'Zyklen oder Jahren tauschen', P.red], ['On condition', 'regelmäßig prüfen,', 'bei Bedarf tauschen', P.ochre], ['Condition monitoring', 'Daten laufend auswerten', '(Trends, HUMS)', P.blue]] as const).map(([t, u, v, c], i) => <g key={t}><circle cx="70" cy={62 + i * 100} r="36" fill={c} /><Label x={70} y={72 + i * 100} a="middle" c={W} b s={26}>{i + 1}</Label><rect x="124" y={26 + i * 100} width="536" height="74" rx="10" fill={W} stroke={K} strokeWidth="2" /><Label x={144} y={56 + i * 100} b>{t}</Label><Label x={144} y={82 + i * 100} s={14}>{`${u} ${v}`}</Label></g>)}
    <Label x={340} y={346} a="middle" s={14}>Der Pilot prüft vor dem Flug und trägt Mängel ins Bordbuch (tech log) ein.</Label>
    <Leiste>Ohne Freigabe der Instandhaltung kein Flug mit offenem Mangel</Leiste>
  </Bild>
)

const verbindungen = (
  <Bild title="Verbindungsarten: Niet, Schraube mit Sicherung, Schweißnaht und Klebung">
    {(['Niet (rivet)', 'Schraube (bolt)', 'Schweißen', 'Kleben (bonding)'] as const).map((t, i) => <g key={t}><rect x={16 + i * 165} y="20" width="153" height="240" rx="10" fill={W} stroke={K} strokeWidth="2" /><Label x={92 + i * 165} y={48} a="middle" b s={14}>{t}</Label>
      <rect x={32 + i * 165} y="132" width="120" height="20" fill={METALL} stroke={K} strokeWidth="3" /><rect x={32 + i * 165} y="152" width="120" height="20" fill="#d8dde1" stroke={K} strokeWidth="3" /></g>)}
    <path d="M78 132 a14 12 0 0 1 28 0 z M78 172 a14 12 0 0 0 28 0 z" fill={P.ochre} stroke={K} strokeWidth="3" /><rect x="86" y="132" width="12" height="40" fill={P.ochre} />
    <rect x="240" y="114" width="34" height="18" fill={P.ochre} stroke={K} strokeWidth="3" /><rect x="250" y="132" width="14" height="58" fill={P.ochre} stroke={K} /><rect x="240" y="172" width="34" height="18" fill={METALL} stroke={K} strokeWidth="3" /><path d="M262 118 q22 8 4 66" fill="none" stroke={P.red} strokeWidth="3" />
    <path d="M382 132 q10 -16 20 0 q10 -16 20 0 q10 -16 20 0 z" fill={P.red} stroke={K} strokeWidth="2" /><path d="M520 152 H640" stroke={P.ochre} strokeWidth="7" />
    <Label x={340} y={292} a="middle" s={14} b>Warnzeichen: lockere oder „rauchende“ Niete (dunkle Spur),</Label><Label x={340} y={314} a="middle" s={14} b>verschobene Sicherungsmarken, Risse, Ablösungen.</Label><Label x={340} y={346} a="middle" s={13}>Schrauben werden mit Draht, Splint oder selbstsichernder Mutter gesichert.</Label>
    <Leiste>Vorflugkontrolle: Ist alles da, fest und gesichert?</Leiste>
  </Bild>
)

const fahrwerk = (
  <Bild title="Kufen, Räder mit Federbein und Schwimmer beim Hubschrauber">
    {(['Kufen (skids)', 'Räder', 'Notschwimmer'] as const).map((t, i) => <g key={t}><rect x={16 + i * 220} y="20" width="208" height="240" rx="10" fill={W} stroke={K} strokeWidth="2" /><Label x={120 + i * 220} y={46} a="middle" b>{t}</Label><g transform={`translate(${126 + i * 220} 130)`}><HeliSeite x={0} y={0} s={0.42} /></g></g>)}
    <circle cx="316" cy="184" r="14" fill={K} /><circle cx="368" cy="184" r="14" fill={K} /><path d="M326 160 L316 184 M360 160 L368 184" stroke={K} strokeWidth="6" />
    <rect x="486" y="164" width="140" height="28" rx="14" fill={P.ochre} stroke={K} strokeWidth="3" />
    {['einfach, leicht; Rollen', 'nur im Schwebeflug'].map((t, i) => <Label key={t} x={120} y={220 + i * 18} a="middle" s={13}>{t}</Label>)}{['Rollen möglich, teils', 'einziehbar, schwerer'].map((t, i) => <Label key={t} x={340} y={220 + i * 18} a="middle" s={13}>{t}</Label>)}{['bei Notwasserung,', 'Fahrtgrenzen beachten'].map((t, i) => <Label key={t} x={560} y={220 + i * 18} a="middle" s={13}>{t}</Label>)}
    <Tafel x={20} y={280} w={310} h={52} c={P.blue} t="Federbein (oleo)" u="Öl dämpft, Gas federt" />
    <Tafel x={350} y={280} w={310} h={52} c={P.red} t="VLO / VLE" u="Höchstfahrt beim Fahren / ausgefahren" />
    <Label x={340} y={362} a="middle" s={13}>Notausfahren: entriegeln, Schwerkraft oder Druckgas, verriegeln, Anzeige prüfen.</Label>
    <Leiste>Harte Landung melden: Fahrwerk und Struktur prüfen lassen</Leiste>
  </Bild>
)

const bremsen = (
  <Bild title="Scheibenbremse, Reifen und lenkbares Bugrad">
    <Label x={120} y={30} a="middle" b>Scheibenbremse</Label><circle cx="120" cy="140" r="84" fill={METALL} stroke={K} strokeWidth="4" /><circle cx="120" cy="140" r="54" fill="none" stroke={K} strokeDasharray="6 6" /><circle cx="120" cy="140" r="16" fill={K} /><path d={`M${polar(120, 140, 98, 30)} A98 98 0 0 1 ${polar(120, 140, 98, 100)} L${polar(120, 140, 58, 100)} A58 58 0 0 0 ${polar(120, 140, 58, 30)} Z`} fill={P.red} stroke={K} strokeWidth="3" />
    <Label x={340} y={30} a="middle" b>Reifen</Label><circle cx="340" cy="140" r="84" fill="#2b2f33" /><circle cx="340" cy="140" r="48" fill={METALL} stroke={K} strokeWidth="3" /><circle cx="340" cy="140" r="72" fill="none" stroke="#666" strokeDasharray="3 9" strokeWidth="14" /><path d="M340 140 V56" stroke={W} strokeWidth="3" /><circle cx="366" cy="116" r="6" fill={P.ochre} />
    <Label x={560} y={30} a="middle" b>Bugrad</Label><Linie d="M560 60 V150" w={12} c={METALL} /><ellipse cx="560" cy="180" rx="22" ry="42" fill="#2b2f33" transform="rotate(20 560 180)" /><Pfeil from={[520, 140]} to={[510, 180]} c={P.blue} w={4} /><Pfeil from={[600, 180]} to={[608, 140]} c={P.blue} w={4} />
    <Tafel x={20} y={246} w={206} h={60} c={P.red} t="Hydraulisch betätigt" u="Stahl oder Carbon" />
    <Tafel x={237} y={246} w={206} h={60} c={P.ochre} t="Schmelzsicherung" u="lässt bei Hitze Luft ab" />
    <Tafel x={454} y={246} w={206} h={60} c={P.blue} t="Shimmy" u="Flattern des Rads" />
    <Label x={340} y={336} a="middle" s={14}>Freidrehendes Bugrad: gelenkt wird mit einseitigem Bremsen (differential braking).</Label><Label x={340} y={358} a="middle" s={13}>Vor dem Flug: Profil, Schnitte, Druck, Wanderungsmarke (creep), Bremsbeläge.</Label>
    <Leiste>Parkbremse, Bremsspeicher und Verschleißanzeiger prüfen</Leiste>
  </Bild>
)

const steuerung = (
  <Bild title="Steuerorgane: Kollektiv, zyklischer Steuerknüppel, Pedale und Gasgriff">
    <Linie d="M60 230 L170 130" w={13} /><rect x="160" y="96" width="30" height="52" rx="8" fill={P.blue} stroke={K} strokeWidth="3" transform="rotate(48 175 122)" /><Label x={110} y={262} a="middle" b>Kollektiv</Label><Label x={110} y={282} a="middle" s={13}>alle Blätter gleich:</Label><Label x={110} y={300} a="middle" s={13}>Steigen, Sinken</Label><Label x={176} y={72} a="middle" s={13}>Gasgriff</Label>
    <Linie d="M340 230 V100" w={13} /><circle cx="340" cy="86" r="22" fill={P.red} stroke={K} strokeWidth="3" /><Pfeil from={[298, 86]} to={[260, 86]} c={P.soft} w={5} /><Pfeil from={[382, 86]} to={[420, 86]} c={P.soft} w={5} /><Label x={340} y={262} a="middle" b>Zyklik</Label><Label x={340} y={282} a="middle" s={13}>Blattwinkel je Umlauf:</Label><Label x={340} y={300} a="middle" s={13}>Nicken und Rollen</Label>
    <rect x="500" y="130" width="50" height="84" rx="10" fill={METALL} stroke={K} strokeWidth="4" /><rect x="584" y="156" width="50" height="84" rx="10" fill={METALL} stroke={K} strokeWidth="4" /><Label x={567} y={262} a="middle" b>Pedale</Label><Label x={567} y={282} a="middle" s={13}>Schub des Heckrotors:</Label><Label x={567} y={300} a="middle" s={13}>Gieren</Label>
    <Tafel x={20} y={316} w={320} h={52} c={P.ochre} t="Force trim" u="hält den Knüppel in seiner Lage" />
    <Tafel x={350} y={316} w={310} h={52} c={P.blue} t="Am Boden" u="Friktion, Sperren, Droop-Anschläge" />
    <Leiste>Vier Achsen: Kollektiv, Längs, Quer, Gier</Leiste>
  </Bild>
)

const phase = (
  <Bild title="Taumelscheibe und Phasenverschiebung von etwa 90 Grad beim Rotor">
    <circle cx="200" cy="180" r="140" fill="#e7efe9" stroke={K} strokeWidth="3" strokeDasharray="8 7" /><Linie d="M200 180 H340" w={14} c={METALL} /><Linie d="M200 180 H60" w={14} c={METALL} /><circle cx="200" cy="180" r="18" fill={K} />
    <path d={`M${polar(200, 180, 156, 90)} A156 156 0 0 0 ${polar(200, 180, 156, 0)}`} fill="none" stroke={P.blue} strokeWidth="6" /><Pfeil from={[212, 25]} to={[190, 24]} c={P.blue} w={6} />
    <circle cx="340" cy="180" r="15" fill={P.red} /><circle cx="200" cy="40" r="15" fill={P.ochre} /><Label x={340} y={218} a="middle" b s={14} c={P.red}>Kraft</Label><Label x={200} y={76} a="middle" b s={14} c="#8a5a00">Wirkung</Label><Label x={226} y={126} b s={14} c={P.blue}>ca. 90° später</Label>
    <Tafel x={380} y={30} w={286} h={66} c={P.red} t="Phasenverschiebung" u="Reaktion folgt der Anregung" />
    <Tafel x={380} y={110} w={286} h={66} c={P.blue} t="Vorsteuerwinkel" u="advance angle gleicht sie aus" />
    <Tafel x={380} y={190} w={286} h={66} c={P.moss} t="Taumelscheibe" u="fester und drehender Ring" />
    <Tafel x={380} y={270} w={286} h={66} c={P.ochre} t="Spider" u="Alternative in der Rotorwelle" />
    <Label x={200} y={356} a="middle" s={13}>Ansicht von oben, Drehsinn gegen den Uhrzeigersinn</Label>
    <Leiste>Drück vor: Die Scheibe neigt sich vor, nicht seitwärts</Leiste>
  </Bild>
)

const bremse = (
  <Bild title="Rotorbremse und Wellen zum Heckrotor mit Zwischen- und Heckgetriebe">
    <rect x="30" y="140" width="90" height="70" rx="10" fill={METALL} stroke={K} strokeWidth="4" /><Label x={75} y={180} a="middle" b s={13}>Triebw.</Label><rect x="170" y="100" width="110" height="130" rx="10" fill="#cfe0e4" stroke={K} strokeWidth="4" /><Label x={225} y={170} a="middle" b s={13}>Haupt-</Label><Label x={225} y={188} a="middle" b s={13}>getriebe</Label>
    <Linie d="M122 175 H168" w={10} /><Linie d="M225 100 V40" w={12} /><Linie d="M140 36 H320" w={9} c={P.soft} />
    <Linie d="M282 200 H310" w={8} /><circle cx="326" cy="200" r="30" fill={METALL} stroke={K} strokeWidth="4" /><path d="M314 162 h24 v20 h-24z" fill={P.red} stroke={K} strokeWidth="3" /><Linie d="M356 200 H500" w={8} />{[390, 440, 480].map(x => <rect key={x} x={x} y="190" width="12" height="20" fill={P.ochre} stroke={K} strokeWidth="2" />)}
    <rect x="502" y="180" width="44" height="40" rx="8" fill="#cfe0e4" stroke={K} strokeWidth="3" /><Linie d="M540 184 L590 110" w={8} /><rect x="574" y="70" width="46" height="42" rx="8" fill="#cfe0e4" stroke={K} strokeWidth="3" /><ellipse cx="640" cy="90" rx="10" ry="62" fill={W} stroke={K} strokeWidth="3" />
    <Label x={326} y={150} a="middle" s={13} b c={P.red}>Rotorbremse</Label><Label x={430} y={176} a="middle" s={13}>Welle, Lager, Kupplungen</Label><Label x={524} y={250} a="middle" s={13}>Zwischen-</Label><Label x={524} y={266} a="middle" s={13}>getriebe</Label><Label x={580} y={60} a="middle" s={13}>Heckgetriebe</Label>
    <Tafel x={20} y={276} w={320} h={66} c={P.red} t="Bremse erst unter Grenzdrehzahl" u="nie bei Triebwerksleistung (Feuergefahr)" />
    <Tafel x={350} y={276} w={310} h={66} c={P.blue} t="Getriebe: eigene Schmierung" u="Ölstand, Chip-Detektor" />
    <Label x={340} y={364} a="middle" s={13}>Flexible Kupplungen gleichen kleine Fluchtungsfehler aus.</Label>
    <Leiste>Gleiche Leistung: höhere Drehzahl heißt weniger Drehmoment</Leiste>
  </Bild>
)

const brandschutz = (
  <Bild title="Feuerwarnschleife und Löschanlage im Triebwerksraum">
    <rect x="140" y="80" width="280" height="150" rx="30" fill="#e6e1d6" stroke={K} strokeWidth="4" /><rect x="200" y="120" width="160" height="70" rx="12" fill={METALL} stroke={K} strokeWidth="3" /><Label x={280} y={160} a="middle" b>Triebwerk</Label>
    <path d="M160 100 H400 V210 H160 V118" fill="none" stroke={P.red} strokeWidth="4" strokeDasharray="12 5" /><path d="M280 200 c-20 -10 -6 -26 -10 -38 c14 10 8 16 14 18 c0 -12 10 -18 8 -28 c20 16 18 40 -12 48z" fill="#ff9d2e" stroke={P.red} strokeWidth="2" />
    <rect x="30" y="100" width="56" height="110" rx="26" fill={P.red} stroke={K} strokeWidth="4" /><Linie d="M86 120 H150" w={7} c={P.soft} /><Label x={58} y={232} a="middle" s={13} b>Löschflasche</Label>
    <rect x="470" y="60" width="190" height="90" rx="10" fill="#141b22" /><rect x="490" y="78" width="150" height="54" rx="8" fill={P.red} /><Label x={565} y={112} a="middle" c={W} b s={19}>ENG FIRE</Label>
    <Label x={280} y={66} a="middle" b s={14}>Fühlerschleife (oft doppelt)</Label>
    <Tafel x={470} y={170} w={190} h={60} c={P.ochre} t="Test vor dem Flug" u="Licht und Ton" />
    <Tafel x={20} y={258} w={320} h={60} c={P.blue} t="Sensoren" u="Bimetall, Schleife (Widerstand, Kapazität)" />
    <Tafel x={350} y={258} w={310} h={60} c={P.red} t="Nach Notverfahren handeln" u="Kraftstoff zu, Zapfluft zu, landen" />
    <Label x={340} y={344} a="middle" s={13}>Rauchmelder: optisch oder Ionisation. Handfeuerlöscher: Kabine belüften.</Label>
    <Leiste>Feuer im Flug: so rasch wie möglich landen</Leiste>
  </Bild>
)

export const zellenBilder: Record<string, ReactNode> = { konstruktion, wartung, verbindungen, fahrwerk2: fahrwerk, bremsen, steuerorgane: steuerung, phasenlage: phase, rotorbremse: bremse, brandschutz2: brandschutz }
