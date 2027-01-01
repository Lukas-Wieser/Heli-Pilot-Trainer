import { readFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// MIT und OFL verlangen, dass die Vermerke mitgeliefert werden; das Minifizieren entfernt sie sonst.
function lizenzhinweise(): Plugin {
  const lesen = (pfad: string) => readFileSync(new URL(pfad, import.meta.url), 'utf8').trim()
  const teile = ['react', 'react-dom', 'scheduler', 'three', '@fontsource/b612']
    .map(name => `${name}\n\n${lesen(`./node_modules/${name}/LICENSE`)}`)
  // supertonic/helper.js ist MIT, der Lizenztext ist derselbe wie bei three
  teile.push(`supertonic (web/helper.js)\n\n${lesen('./node_modules/three/LICENSE').replace(/Copyright.*/, 'Copyright (c) 2025 Supertone Inc.')}`)
  const text = teile.join('\n\n----------\n\n')
  if (text.includes('-->')) throw new Error('Lizenztext würde den HTML-Kommentar beenden')
  return {
    name: 'lizenzhinweise',
    transformIndexHtml: { order: 'post', handler: html => `${html}\n<!--\nLizenzhinweise zu enthaltenen Komponenten Dritter\n\n${text}\n-->\n` },
  }
}

// Für die Update-Prüfung (src/update.ts): Version und Baudatum, als version.json neben der App
// und als meta-Angabe in der App selbst.
const { version } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'))
const stand = new Date().toISOString()
const versionsdatei = (): Plugin => ({
  name: 'versionsdatei',
  generateBundle() { this.emitFile({ type: 'asset', fileName: 'version.json', source: JSON.stringify({ version, stand }) }) },
  transformIndexHtml: () => [{ tag: 'meta', attrs: { name: 'app-version', content: version }, injectTo: 'head' }],
})

// Der Build ist eine einzige HTML-Datei, die per Doppelklick offline läuft.
export default defineConfig(({ mode }) => ({
  plugins: [react(), viteSingleFile(), lizenzhinweise(), ...(mode === 'rotorkopf' ? [] : [versionsdatei()])],
  define: { __STAND__: JSON.stringify(stand) },
  // Für das Handy: "npm run online", davor HTTPS per "tailscale serve" (siehe README).
  // host: "tailscale serve" verbindet zu 127.0.0.1, ohne die Angabe lauscht Vite unter Windows nur auf ::1.
  preview: { host: '127.0.0.1', port: 4173, strictPort: true, allowedHosts: ['.ts.net', '.ts.net.'] },
  build: mode === 'rotorkopf' ? { rollupOptions: { input: 'rotorkopf.html' }, emptyOutDir: false } : {},
}))
