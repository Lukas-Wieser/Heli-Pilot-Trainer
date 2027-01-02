/** engine "browser" nutzt die Stimmen des Browsers, "supertonic" das lokale Modell. */
export interface VoiceSettings { engine: 'browser' | 'supertonic'; browserVoice: string; style: string }

const KEY = 'pilot-trainer:voice'
const DEFAULTS: VoiceSettings = { engine: 'browser', browserVoice: '', style: 'M5+M1' }

export function loadVoiceSettings(): VoiceSettings {
  try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') } }
  catch { return DEFAULTS }
}
// eigener Schlüssel, damit der Schalter nicht als Stimmenwahl (voiceChosen) zählt
const ANSWERS = 'pilot-trainer:voice-answers'
/** Liest die Sprachbedienung nach der Frage auch die Antworten vor? */
export const readAnswers = () => localStorage.getItem(ANSWERS) === '1'
export const saveReadAnswers = (on: boolean) => localStorage.setItem(ANSWERS, on ? '1' : '0')
/** Wird nach jedem Speichern auf window ausgelöst. */
export const CHANGED = 'voice-settings'
export function saveVoiceSettings(s: VoiceSettings) {
  localStorage.setItem(KEY, JSON.stringify(s))
  window.dispatchEvent(new Event(CHANGED))
}
/** Wurde schon einmal eine Stimme gewählt? */
export const voiceChosen = () => localStorage.getItem(KEY) !== null
