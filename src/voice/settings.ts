/** engine "browser" nutzt die Stimmen des Browsers, "supertonic" das lokale Modell. */
export interface VoiceSettings { engine: 'browser' | 'supertonic'; browserVoice: string; style: string }

const KEY = 'pilot-trainer:voice'
const DEFAULTS: VoiceSettings = { engine: 'browser', browserVoice: '', style: 'F1' }

export function loadVoiceSettings(): VoiceSettings {
  try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') } }
  catch { return DEFAULTS }
}
export const saveVoiceSettings = (s: VoiceSettings) => localStorage.setItem(KEY, JSON.stringify(s))
