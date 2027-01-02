/** Statuszeile der Sprachausgabe. Beginnt der Text mit ⏳, dreht sich davor ein Ladezeichen:
 *  die Animation läuft auch weiter, während die Stimme den Hauptthread beschäftigt. */
export function Status({ text }: { text: string }) {
  const busy = text.startsWith('⏳')
  return <span role="status">{busy && <i className="spinner" aria-hidden="true" />}{busy ? text.slice(1).trim() : text}</span>
}
