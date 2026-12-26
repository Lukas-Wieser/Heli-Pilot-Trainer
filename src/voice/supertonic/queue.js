// Läuft im Audio-Thread (AudioWorklet): spielt die Sätze der Reihe nach. Überlappen ist so unmöglich,
// und ein blockierter Hauptthread hält die Übergänge nicht auf.
// Eingang: { id, samples, follows } hängt einen Satz an, null leert die Warteschlange.
// Ausgang: { done: id } nach jedem Satz, { late: true } wenn ein Folgesatz zu spät kam.
registerProcessor('speech-queue', class extends AudioWorkletProcessor {
  constructor() {
    super()
    this.queue = []
    this.at = 0
    this.port.onmessage = ({ data }) => {
      if (!data) { this.queue = []; this.at = 0; return }
      if (data.follows && !this.queue.length) this.port.postMessage({ late: true })
      this.queue.push(data)
    }
  }
  process(_, [[out]]) {
    for (let n = 0; n < out.length && this.queue.length;) {
      const { id, samples } = this.queue[0]
      const part = samples.subarray(this.at, this.at + out.length - n)
      out.set(part, n)
      n += part.length
      this.at += part.length
      if (this.at === samples.length) {
        this.queue.shift()
        this.at = 0
        this.port.postMessage({ done: id })
      }
    }
    return true
  }
})
