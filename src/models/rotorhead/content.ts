import wippe from '../../content/modell-rotorkopf.json'
import gelenkig from '../../content/modell-rotorkopf-vollgelenkig.json'
import lagerlos from '../../content/modell-rotorkopf-lagerlos.json'
import type { ModelState } from './scene'

/** Gezeigte Bauarten. Eine weitere braucht hier einen Eintrag in models und in scene.ts einen Rotorkopf (Head). */
export type HeadType = 'vollgelenkig' | 'halbstarr' | 'lagerlos'

const shared = {
  stehend: { name: 'Stehende Taumelscheibe', text: 'Dreht sich nicht mit. Sie nimmt die Steuereingaben auf, lässt sich auf der Kugel am Mast kippen und als Ganzes verschieben.' },
  drehend: { name: 'Drehende Taumelscheibe', text: 'Läuft mit dem Rotor um und macht jede Bewegung der stehenden Scheibe mit. So gelangt die Eingabe ins drehende System.' },
  pitchlink: { name: 'Pitch Link', text: 'Starre Stange von der drehenden Taumelscheibe zum Blattverstellhebel.' },
  blatthebel: { name: 'Blattverstellhebel', text: 'Englisch Pitch Horn. Hebt ihn der Pitch Link an, wird der Einstellwinkel größer.' },
  mitnehmer: { name: 'Mitnehmer', text: 'Englisch Drive Link. Verbindet den Mast mit der drehenden Scheibe und nimmt sie mit.' },
  halter: { name: 'Verdrehsicherung', text: 'Englisch Antidrive Link. Knickbare Schere zwischen Getriebegehäuse und stehender Scheibe. Sie lässt Kippen und Gleiten zu, aber kein Mitdrehen.' },
  steuerstangen: { name: 'Steuerstangen', text: 'Kommen von Collective und Cyclic und bewegen die stehende Scheibe.' },
  mast: { name: 'Rotormast', text: 'Treibt die Nabe an. Die Taumelscheibe sitzt um den Mast herum.' },
  blatt: { name: 'Rotorblatt', text: 'Dreht sich um seine Längsachse, dadurch ändert sich der Einstellwinkel. Hier stark gekürzt gezeichnet.' },
}
const onAxis = { name: shared.blatthebel.name, text: `${shared.blatthebel.text} Sein Ende liegt auf der Achse des Schlaggelenks, deshalb ändert das Schlagen den Einstellwinkel kaum.` }
const zugelement = { name: 'Zug-Torsions-Element', text: 'Hält das Blatt gegen die Fliehkraft und verdreht sich beim Verstellen. Es liegt in der Hülse, im Schnitt ist es zu sehen.' }
const partsOf = {
  halbstarr: {
    schlaggelenk: { name: 'Schlaggelenk', text: 'Ein gemeinsamer Querbolzen auf dem Mast. Die ganze Nabe kippt mit beiden Blättern um ihn.' },
    verstelllager: { name: 'Blattverstelllager', text: 'Der Blattgriff dreht sich auf Wälzlagern um den Zapfen der Nabe. So ändert sich der Einstellwinkel.' },
    zugelement,
    ...shared,
    nabe: { name: 'Rotornabe', text: 'Kippt als Wippe: Schlägt ein Blatt hoch, geht das andere runter. Anschläge begrenzen den Ausschlag.' },
  },
  vollgelenkig: {
    schlaggelenk: { name: 'Schlaggelenk', text: 'Waagrechter Bolzen zwischen Nabe und Welle. Das Blatt kann auf und ab schlagen.' },
    verstelllager: { name: 'Blattverstelllager', text: 'Die Hülse dreht sich auf Wälzlagern um die Welle. So ändert sich der Einstellwinkel.' },
    schwenkgelenk: { name: 'Schwenkgelenk', text: 'Senkrechter Bolzen. Das Blatt kann in der Drehebene etwas vor- und nacheilen.' },
    zugelement,
    daempfer: { name: 'Schwenkdämpfer', text: 'Sitzt zwischen Hülse und Blatt und bremst das Vor- und Nacheilen.' },
    ...shared,
    blatthebel: onAxis,
    nabe: { name: 'Rotornabe', text: 'Sitzt fest auf dem Mast und trägt für jedes Blatt ein eigenes Schlaggelenk.' },
  },
  lagerlos: {
    schlagzone: { name: 'Biegeträger, Schlagzone', text: 'Dünn und breit wie eine Blattfeder. Hier biegt sich der Biegeträger (Flexbeam) auf und ab und ersetzt das Schlaggelenk.' },
    drillzone: { name: 'Biegeträger, Drillzone', text: 'Verdreht sich beim Verstellen und biegt sich seitlich beim Schwenken. Ersetzt Blattverstelllager und Schwenkgelenk. Liegt in der Steuertüte.' },
    steuertuete: { name: 'Steuertüte', text: 'Steife Hülle um den Biegeträger. Außen fest mit dem Blatt verbunden, überträgt sie den Steuerwinkel auf das Blatt.' },
    daempfer: { name: 'Elastomerdämpfer', text: 'Zwei je Blatt, am inneren Ende der Steuertüte. Sie bremsen das Vor- und Nacheilen.' },
    ...shared,
    blatthebel: { ...onAxis, text: onAxis.text.replace('des Schlaggelenks', 'der gedachten Schlagachse') },
    nabe: { name: 'Rotornabe', text: 'Zwei Platten am Mast klemmen die Biegeträger fest. Bewegliche Lager gibt es hier nicht.' },
  },
}
export type PartId = { [T in HeadType]: keyof (typeof partsOf)[T] }[HeadType]

const rest = { cut: false, collective: 0.35, right: 0, forward: 0, dir: 1, speed: 'langsam', part: undefined } as const

const setsWippe: Partial<ModelState>[] = [
  { ...rest, view: 'gesamt' },
  { ...rest, view: 'nah' },
  { ...rest, forward: 1, view: 'arm', part: 'schlaggelenk' },
  { ...rest, view: 'arm', cut: true },
  { ...rest, collective: 1, view: 'nah' },
  { ...rest, forward: 1, view: 'gesamt' },
  { ...rest, forward: 1, view: 'oben' },
  { ...rest, forward: 1, dir: -1, view: 'oben' },
  { ...rest, right: 0.7, forward: 0.7, view: 'gesamt' },
]
const setsGelenkig: Partial<ModelState>[] = [
  { ...rest, view: 'gesamt' },
  { ...rest, forward: 1, view: 'arm', part: 'schlaggelenk' },
  { ...rest, view: 'arm', cut: true },
  { ...rest, collective: 0.6, forward: 1, view: 'arm', part: 'daempfer' },
  { ...rest, forward: 1, view: 'oben' },
  { ...rest, forward: 1, view: 'nah' },
  { ...rest, right: 0.7, forward: 0.7, view: 'gesamt' },
]

const setsLagerlos: Partial<ModelState>[] = [
  { ...rest, view: 'gesamt' },
  { ...rest, forward: 1, view: 'arm', part: 'schlagzone' },
  { ...rest, view: 'arm', cut: true },
  { ...rest, collective: 0.6, forward: 1, view: 'arm', cut: true, part: 'daempfer' },
  { ...rest, forward: 1, view: 'oben' },
  { ...rest, view: 'nah' },
  { ...rest, right: 0.7, forward: 0.7, view: 'gesamt' },
]

interface Card { title: string; points: string[] }
/** Fragen aus chapter-questions.json: Ausgangslage und was das Modell nach der Antwort zeigt. */
interface Task { id: string; ask: Partial<ModelState>; show: Partial<ModelState>; tap?: boolean }
interface Model { label: string; fact: string; parts: Partial<Record<PartId, { name: string; text: string }>>; tour: { card: Card; set: Partial<ModelState> }[]; quiz: Task[] }
const tour = (cards: Card[], sets: Partial<ModelState>[]) => cards.map((card, i) => ({ card, set: sets[i] }))

export const models: Record<HeadType, Model> = {
  vollgelenkig: {
    label: 'Vollgelenkig', fact: 'modell:rotorkopf-vollgelenkig', parts: partsOf.vollgelenkig, tour: tour(gelenkig, setsGelenkig),
    quiz: [
      { id: 'M-voll-1', tap: true, ask: { ...rest, view: 'arm' }, show: { part: 'schlaggelenk', forward: 1 } },
      { id: 'M-voll-2', tap: true, ask: { ...rest, view: 'arm', cut: true }, show: { part: 'zugelement', collective: 1 } },
      { id: 'M-voll-3', ask: { ...rest, view: 'arm' }, show: { forward: 1 } },
      { id: 'M-voll-4', ask: { ...rest, view: 'arm' }, show: { part: 'daempfer', forward: 1 } },
    ],
  },
  halbstarr: {
    label: 'Halbstarr (Wippe)', fact: 'modell:rotorkopf', parts: partsOf.halbstarr, tour: tour(wippe, setsWippe),
    quiz: [
      { id: 'M-kopf-1', tap: true, ask: { ...rest, view: 'nah' }, show: { part: 'pitchlink' } },
      { id: 'M-kopf-2', ask: { ...rest, collective: 0.1, view: 'nah' }, show: { collective: 1 } },
      { id: 'M-kopf-3', ask: { ...rest, view: 'oben' }, show: { forward: 1 } },
      { id: 'M-kopf-4', ask: { ...rest, dir: -1, view: 'oben' }, show: { forward: 1 } },
      { id: 'M-kopf-5', ask: { ...rest, view: 'arm' }, show: { part: 'nabe', forward: 1 } },
      { id: 'M-kopf-6', ask: { ...rest, view: 'nah' }, show: { part: 'nabe', forward: 1 } },
    ],
  },
  lagerlos: {
    label: 'Lagerlos', fact: 'modell:rotorkopf-lagerlos', parts: partsOf.lagerlos, tour: tour(lagerlos, setsLagerlos),
    quiz: [
      { id: 'M-los-1', tap: true, ask: { ...rest, view: 'arm' }, show: { part: 'steuertuete' } },
      { id: 'M-los-2', ask: { ...rest, view: 'arm' }, show: { part: 'schlagzone', forward: 1 } },
      { id: 'M-los-3', ask: { ...rest, view: 'oben' }, show: { forward: 1 } },
      { id: 'M-los-4', ask: { ...rest, view: 'arm', cut: true }, show: { collective: 1 } },
    ],
  },
}

/** Versatz zwischen größtem Einstellwinkel und höchstem Blattpunkt, wie ihn die Modelle rechnen */
const LAG: Record<HeadType, string> = { halbstarr: '90°', vollgelenkig: 'rund 85°', lagerlos: 'rund 80°' }
const SIDES = ['hinten', 'rechts', 'vorn', 'links']
/** Beschreibt in Worten, was die aktuelle Stellung bewirkt. Wird auch vorgelesen. */
export function effect({ type, collective, right, forward, dir }: Pick<ModelState, 'type' | 'collective' | 'right' | 'forward' | 'dir'>): string {
  const pitch = collective > 0.7 ? 'Collective hoch: großer Einstellwinkel an allen Blättern.' : collective < 0.2 ? 'Collective tief: kleiner Einstellwinkel an allen Blättern.' : 'Collective in der Mitte.'
  if (Math.hypot(right, forward) < 0.15) return `${pitch} Stick neutral: Der Einstellwinkel bleibt über den ganzen Umlauf gleich.`
  const low = Math.abs(forward) >= Math.abs(right) ? (forward > 0 ? 2 : 0) : (right > 0 ? 1 : 3)
  const high = (low + 2) % 4, max = (high - dir + 4) % 4
  return `${pitch} Stick ${SIDES[low]}: größter Einstellwinkel ${type === 'halbstarr' ? '' : 'ungefähr '}${SIDES[max]}, höchster Blattpunkt ${LAG[type]} später ${SIDES[high]}. Die Rotorebene kippt nach ${SIDES[low]}.`
}
