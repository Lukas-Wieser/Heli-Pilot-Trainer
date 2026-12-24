// MCP-Server (stdio) für Claude Desktop: sieht und steuert die laufende Pilot-Trainer-App.
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { z } from 'zod'
import { createBridge } from './bridge.mjs'
import { readFileSync } from 'node:fs'

const bridge = createBridge()
const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url)))
const server = new McpServer({ name: 'pilot-trainer', version })

function tool(name, description, inputSchema, method = name) {
  server.registerTool(name, { description, inputSchema }, async args => {
    try { return { content: [{ type: 'text', text: JSON.stringify(await bridge.call(method, args), null, 1) }] } }
    catch (e) { return { isError: true, content: [{ type: 'text', text: e.message }] } }
  })
}

tool('get_screen', 'Was gerade in der App zu sehen ist: Ansicht, Kapitel, Text der Karte oder Frage, Antwortmöglichkeiten, Knöpfe.', {}, 'screen')
tool('answer', 'Eine Antwortmöglichkeit wählen (1 bis 4). Nur auf Wunsch der lernenden Person, sonst verfälscht es den Lernstand.', { n: z.number().int().min(1).max(4) })
tool('enter', 'Im Rechen- oder Q-Gruppen-Trainer die Antwort der lernenden Person eingeben, z. B. "760", "1,5", "2:30" oder ein Kurs wie "270". Nur auf ihren Wunsch.', { value: z.string() })
tool('press', 'Einen Knopf drücken (Beschriftung aus get_screen), z. B. "Weiter", "Zurück", "Lernpfad", "Schwächen", "Antwort zeigen".', { button: z.string() })
tool('open_chapter', 'Ein Kapitel direkt öffnen (ID aus get_progress).', { id: z.string() })
tool('select', 'Im Auswahlfeld der Ansicht wählen, z. B. ein Fach.', { option: z.string() })
tool('get_progress', 'Lernstand: schwache Fragen und Karten, Kapitel mit IDs, letzte Prüfungen.', {}, 'progress')

await server.connect(new StdioServerTransport())
// Ohne Client beenden, damit der Port frei wird
process.stdin.on('close', () => process.exit(0))
