import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import '@fontsource/b612/latin-400.css'
import '@fontsource/b612/latin-700.css'
import './styles.css'
import { initTheme } from './theme'

initTheme()

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)

// Offline-Betrieb und Installation am Handy (nur im Build und über https oder localhost)
if (import.meta.env.PROD && location.protocol !== 'file:' && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {})
  navigator.storage?.persist?.().catch(() => {}) // Fortschritt und Sprachmodell nicht verdrängen
}
