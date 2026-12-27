import questionsJson from './content/questions.json'
import chapterQuestionsJson from './content/chapter-questions.json'
import chaptersJson from './content/chapters.json'
import cardsJson from './content/flugfunk.json'
import trainerJson from './content/trainer-regeln.json'
import { subjects } from './content/subjects'
import type { Card, Chapter, InfoCard, Question } from './types'

export { subjects }
export const questions = [...questionsJson, ...chapterQuestionsJson] as Question[]
export const cards = cardsJson as Card[]
export const chapters = chaptersJson as Chapter[]
/** Das Wolkenquiz ist im Menü ein eigener Trainer und gehört nicht zum Lernpfad. */
export const CLOUD_QUIZ = 'met3-quiz'
export const pathChapters = chapters.filter(c => c.id !== CLOUD_QUIZ)

const chapterRules = (id: string) => ({ prefix: ['kap', 'txt'].map(p => `${p}:${id}`), cards: chapters.find(c => c.id === id)!.steps.flatMap(s => 'card' in s ? [s.card] : []) })
const ownRules = (id: keyof typeof trainerJson) => ({ prefix: [`regeln:${id}`], cards: trainerJson[id] as InfoCard[] })
/** Lernzusammenfassung je Trainer. Gibt es ein Lernkapitel, kommen dessen Karten; ein neuer Trainer braucht hier einen Eintrag. */
export const trainerRules = {
  calc: ownRules('calc'), pattern: ownRules('pattern'), translate: ownRules('translate'), radionav: ownRules('radionav'),
  semi: chapterRules('k2-halbkreis'), airspace: chapterRules('k2-raum'), qcodes: chapterRules('qgruppen'),
  clouds: { ...chapterRules('met3'), cards: chapterRules('met3').cards.filter(c => c.fig === 'stockwerke' || c.fig === 'wolken-typen') },
}

export const subjectName = (id: string) => subjects.find(s => s.id === id)?.name ?? 'Alle Fächer'

const images = import.meta.glob('./assets/wolken/*.jpg', { eager: true, import: 'default' }) as Record<string, string>
export const cloud = (name: string) => images[`./assets/wolken/${name}.jpg`]
