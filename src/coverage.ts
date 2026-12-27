import data from './content/abdeckung.json'

export const coverage = data.subjects
export interface Topic { t: string; level: number; k: number[] }
/** Gewicht je Stufe: offen, angerissen, teilweise, gut. */
export const levels = [['○', 'offen', 0], ['◔', 'angerissen', 0.25], ['◑', 'teilweise', 0.5], ['●', 'gut', 1]] as const
export const percent = (topics: Topic[]) => Math.round(100 * topics.reduce((n, t) => n + levels[t.level][2], 0) / topics.length)
