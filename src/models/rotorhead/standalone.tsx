/** Nur das Modell als eigene Seite, ohne Lernstand: npm run build:rotorkopf */
import { createRoot } from 'react-dom/client'
import { RotorHead } from './RotorHead'
import '../../styles.css'

createRoot(document.getElementById('root')!).render(<main><RotorHead /></main>)
