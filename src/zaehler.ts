import { version } from '../package.json'

// Aufrufzähler (GoatCounter, ohne Cookies und ohne Nutzerkennung): je Start die Version, ihr Alter
// in Tagen und, falls schon eine andere auf dem Server liegt, „veraltet“. Nur auf der veröffentlichten
// Seite, nicht in der Entwicklung, per Tailscale oder als Datei.
const ADRESSE = 'https://lukas-wieser.goatcounter.com/count'
const SEITE = 'lukas-wieser.github.io'

export const pfad = (v: string, stand: string, jetzt: number, veraltet: boolean) =>
  `/v${v}/alter-${Math.max(0, Math.floor((jetzt - Date.parse(stand)) / 86_400_000))}-tage${veraltet ? '/veraltet' : ''}`

export function zaehle(veraltet: boolean) {
  if (location.hostname !== SEITE) return
  const p = pfad(version, __STAND__, Date.now(), veraltet)
  fetch(`${ADRESSE}?p=${encodeURIComponent(p)}&rnd=${Math.random().toString(36).slice(2)}`,
    { mode: 'no-cors', cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' }).catch(() => {})
}
