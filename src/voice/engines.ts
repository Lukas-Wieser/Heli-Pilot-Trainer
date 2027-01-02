import { ENGLISH, sentences } from './speakable'

/** Austauschbare Sprachausgabe und -erkennung. Andere Engines (z. B. Whisper) implementieren diese Schnittstellen. */
export interface Speaker {
  /** Liest die Abschnitte vor; done nur, wenn nicht abgebrochen. */
  say(parts: string[], done: () => void): void
  /** Berechnet einen Text, der als Nächstes kommt, schon im Hintergrund (nur natürliche Stimme). */
  prepare?(parts: string[]): void
  stop(): void
}
export interface ListenerEvents {
  /** Erkennungsvarianten eines fertigen Satzes, beste zuerst. */
  onPhrases(phrases: string[]): void
  onError(message: string): void
  /** Ein Offline-Sprachpaket wäre ladbar; geladen wird erst durch install(). */
  onDownloadable?(install: () => Promise<boolean>): void
}
export interface Listener {
  start(): void
  pause(): void
  dispose(): void
}

/** Deutsche Stimmen, die besten zuerst ("Natural" in Edge, "Google" in Chrome). */
export function germanVoices(): SpeechSynthesisVoice[] {
  const rank = (v: SpeechSynthesisVoice) => /natural|neural/i.test(v.name) ? 0 : /google|premium|enhanced/i.test(v.name) ? 1 : 2
  return speechSynthesis.getVoices().filter(v => v.lang.startsWith('de')).sort((a, b) => rank(a) - rank(b))
}

export function browserSpeaker(voiceName?: string): Speaker {
  let run = 0
  return {
    say(parts, done) {
      speechSynthesis.cancel()
      const mine = ++run
      const texts = sentences(parts)
      let pending = texts.length
      const voices = germanVoices()
      const englishVoice = speechSynthesis.getVoices().find(v => v.lang.startsWith('en')) ?? null
      for (const text of texts) {
        const isEnglish = text.startsWith(ENGLISH)
        const u = new SpeechSynthesisUtterance(isEnglish ? text.slice(1) : text)
        u.lang = isEnglish ? 'en-GB' : 'de-DE'
        u.voice = isEnglish ? englishVoice : voices.find(v => v.name === voiceName) ?? voices[0] ?? null
        u.onend = u.onerror = () => { if (mine === run && --pending === 0) done() }
        speechSynthesis.speak(u)
      }
    },
    stop() { run++; speechSynthesis.cancel() },
  }
}

/** null, wenn der Browser keine Spracherkennung hat. */
export function browserListener(events: ListenerEvents): Listener | null {
  const Rec = (window as any).SpeechRecognition ?? (window as any).webkitSpeechRecognition
  if (!Rec) return null
  const rec = new Rec()
  let wanted = false
  const run = () => { if (wanted) try { rec.start() } catch { /* läuft schon */ } }

  rec.lang = 'de-DE'
  rec.continuous = true
  rec.maxAlternatives = 4
  rec.onresult = (e: any) => {
    const result = e.results[e.results.length - 1]
    if (wanted && result.isFinal) events.onPhrases([...result].map((a: any) => a.transcript))
  }
  rec.onerror = (e: any) => {
    if (['not-allowed', 'service-not-allowed', 'audio-capture'].includes(e.error)) {
      wanted = false
      events.onError('Kein Mikrofonzugriff. Bitte im Browser erlauben.')
    } else if (e.error === 'network') events.onError('Spracherkennung braucht hier Internet.')
  }
  rec.onend = () => setTimeout(run, 200) // Chrome beendet nach Pausen von selbst

  // Lokale Erkennung nutzen, wenn der Browser ein deutsches Sprachpaket hat; laden nur nach Rückfrage
  const local = { langs: ['de-DE'], processLocally: true }
  Rec.available?.(local).then((state: string) => {
    if (state === 'available') rec.processLocally = true
    else if (state === 'downloadable') events.onDownloadable?.(async () => {
      const ok = await Rec.install(local)
      if (ok) rec.processLocally = true // gilt ab dem nächsten Start der Erkennung
      return ok
    })
  }).catch(() => {})

  return {
    start() { wanted = true; run() },
    pause() { wanted = false; rec.abort() },
    dispose() { wanted = false; rec.abort() },
  }
}
