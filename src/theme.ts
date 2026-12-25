/** Darstellung: dunkel (Standard), hell oder wie das Gerät. Gilt je Gerät, gehört nicht zum Lernstand. */
export type Theme = 'dark' | 'light' | 'system'
const KEY = 'pilot-theme'
const system = () => matchMedia('(prefers-color-scheme: light)')

export function getTheme(): Theme {
  try { const t = localStorage.getItem(KEY); return t === 'light' || t === 'system' ? t : 'dark' } catch { return 'dark' }
}
function apply(t: Theme) {
  const light = t === 'light' || t === 'system' && system().matches
  document.documentElement.dataset.theme = light ? 'light' : 'dark'
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#e9eef6' : '#0b1220')
}
export function setTheme(t: Theme) {
  try { localStorage.setItem(KEY, t) } catch { /* ohne Speicher gilt die Wahl nur bis zum Neuladen */ }
  apply(t)
}
export function initTheme() {
  apply(getTheme())
  system().addEventListener('change', () => apply(getTheme()))
}
