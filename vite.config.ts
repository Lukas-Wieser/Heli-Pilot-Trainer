import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Der Build ist eine einzige HTML-Datei, die per Doppelklick offline läuft.
export default defineConfig(({ mode }) => ({
  plugins: [react(), viteSingleFile()],
  // Für das Handy: "npm run online", davor HTTPS per "tailscale serve" (siehe README).
  // host: "tailscale serve" verbindet zu 127.0.0.1, ohne die Angabe lauscht Vite unter Windows nur auf ::1.
  preview: { host: '127.0.0.1', port: 4173, strictPort: true, allowedHosts: ['.ts.net', '.ts.net.'] },
  build: mode === 'rotorkopf' ? { rollupOptions: { input: 'rotorkopf.html' }, emptyOutDir: false } : {},
}))
