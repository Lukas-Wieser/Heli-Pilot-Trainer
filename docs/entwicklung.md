# Entwicklung

[Zurück zur README](../README.md)

## Starten
    npm install
    npm run dev      # Entwicklung
    npm test
    npm run build    # dist/index.html: eine Datei, läuft offline per Doppelklick

## Veröffentlichen
Die App ist eine installierbare Web-App (`public/manifest.webmanifest`, `public/sw.js`). Jeder Push auf `main` testet, baut und veröffentlicht die App (`.github/workflows/pages.yml`; einmalig unter Settings → Pages als Quelle „GitHub Actions“ wählen). Updates kommen am Handy an, sobald die App zweimal neu geöffnet wurde.

**Eigener Stand vom PC** (ohne GitHub): mit [Tailscale](https://tailscale.com) auf PC und Handy (in der Admin-Konsole MagicDNS und HTTPS Certificates einschalten):

    npm run online                # baut und liefert auf Port 4173 aus
    tailscale serve --bg 4173     # einmalig, zeigt die https://….ts.net-Adresse

## Willkommensfenster
Beim ersten Öffnen zeigt die App Begrüßung und den Hinweis zur Gewährleistung, am Handy zusätzlich die Installationsanleitung (`src/views/Welcome.tsx`, gemerkt unter `pilot-trainer:welcome` im Speicher des Browsers). Erneut aufrufen: Einstellungen → „Willkommensfenster anzeigen“.

## Versionshinweise
Nach einem Update zeigt die App einmal das Fenster „Neu in der App“ mit dem ganzen Verlauf (neue Einträge markiert) (`src/views/News.tsx`, gemerkt unter `pilot-trainer:news`). Vor jedem Merge auf `main` in `src/neuigkeiten.ts` oben einen kurzen Eintrag mit der nächsten `id` und der kommenden Versionsnummer ergänzen (derselbe Verlauf steht auf der Seite „Über“); ohne neuen Eintrag erscheint kein Fenster. Wer die App zum ersten Mal öffnet, sieht nur das Willkommensfenster. Erneut aufrufen: Einstellungen → „Neu in der App“.

## Version
Die Versionsnummer steht nur in `package.json` (Anzeige am Seitenende, auch der MCP-Server liest sie von dort). Erhöhen mit `npm version <neu> --no-git-tag-version`.

## Nummern
Jede Lernkarte (`K-12`), Frage (`F-34`) und Flugfunk-Karte (`FF-5`) hat eine feste Nummer, die in der App angezeigt wird, damit man Fehler genau melden kann. Neue Einträge in `src/content` bekommen ihre Nummer mit `npm run nummern` (sonst schlägt `npm test` fehl). Vorhandene Nummern nie ändern. Flugfunk: die Nummer aus der `id`.

## Rechnen
Kopfrechnen mit Faustformeln: Fuß/Meter, ft/min und m/s, NM/km, Flugzeit aus Strecke und Geschwindigkeit über Grund (`src/calc/`). Bei Umrechnungen gelten bis zu ±5 % Abweichung als richtig, bei Zeiten ±10 % (mindestens 10 s). Aufgabenarten mit vielen Fehlern kommen öfter. Die Antwort kann getippt oder gesprochen werden.

## Platzrunde
Platzrunden und Anflüge an ausgewählten Flugplätzen (`src/pattern/`): Piste nach Wind, Platzrundenrichtung, Kurs, Höhe, Einflug je nach Anflugrichtung (`entry.ts`), Positionsmeldung, Anflugwinkel. Platzdaten samt Quelle stehen in `src/pattern/fields.ts`, die Karten sind Schemata.

## Übersetzen (Flugfunk, Englisch → Deutsch)
Trainer (`src/translate/`, `src/views/Translate.tsx`) für die 32 EFZ- und 33 AFZ-Übersetzungstexte: satzweise oder als ganzer Text, eigene Übersetzung tippen oder diktieren (bei eingeschalteter Sprache zählen als Befehl nur genaue Knopfnamen), mit der Vorlage vergleichen und selbst bewerten.

**Herkunft:** `src/content/uebersetzungen.json` stammt aus Ausbildungsunterlagen eines Fluglehrers (Skript „Englische Übersetzungstexte für die Flugfunkprüfung, Version 6, Stand 1. März 1999“, Verfasser nicht genannt). Ohne die Datei lässt sich die App trotzdem bauen, der Reiter ist dann ausgeblendet. Inhaltliche Fehler der deutschen Vorlage sind berichtigt und in der App beim Satz vermerkt.

## Q-Gruppen
Trainer (`src/qcodes/`, `src/views/QCodes.tsx`): Peilungen QDM/QDR/QUJ/QTE mit Variation umrechnen (gradgenau, auch gesprochen: „zwo sieben null“), Bedeutungen der Q-Gruppen samt Höhenmessereinstellungen, interaktive Peilscheibe. Das Kapitel „Q-Gruppen“ (062) erklärt sie.

## Regeln nachlesen
Jeder Trainer hat den Knopf „Regeln nachlesen“ (`src/views/Rules.tsx`). Er öffnet die Lernzusammenfassung als Fenster über der laufenden Aufgabe. Halbkreisflug und Q-Gruppen zeigen die Karten ihres Kapitels, Rechnen und Platzrunde die aus `src/content/trainer-regeln.json`. Neue Trainer brauchen einen Eintrag in `trainerRules` (`src/data.ts`).

## Halbkreisflug
Trainer für die Halbkreisflugregel (VFR, Österreich; `src/calc/semi.ts`, Bild in `src/illustrations-halbkreis.tsx`): Kurs und Höhe zuordnen, Missweisung, Steuerkurs, Gelände, QNH oder Flugfläche, IFR zum Vergleich. Regel nach SERA.5005 (g), SERA Anlage 3 und AIP Austria ENR 1.2/1.7. Das Kapitel „Halbkreisflugregel“ (010) erklärt sie.

## Hörbuch
Themen zum Anhören (`src/audiobook/script.ts`, `src/views/Audiobook.tsx`): jedes Kapitel wird von einer Stimme fortlaufend erzählt, aus den Erklärtexten seiner Lernkarten mit kurzen Überleitungen, nach je drei Karten eine Zwischenzusammenfassung, am Ende ein Rückblick (Merksatz, sonst erster Stichpunkt je Karte). Gelesen wird mit der unter Einstellungen gewählten Stimme. Ein Timer (5 bis 60 Minuten) läuft während des Abspielens und stoppt nach dem Abschnitt, in dem er abläuft.

## Sprachbedienung
Knopf „🎤 Sprache“. Die App liest vor und hört zu. Sie versteht die Antwort selbst oder „eins“ bis „vier“, „weiter“, „zurück“, „nochmal“, „stopp“, „hilfe“, „Fach …“, „Sprache aus“ und die Beschriftung jedes Knopfs oder Kapitels. Esc bricht das Vorlesen ab.
Spracherkennung: Chrome oder Edge, am besten über `npm run dev` (localhost). Ohne lokales Sprachpaket geht die Aufnahme an den Dienst des Browserherstellers und braucht Internet.

Stimme (unter Einstellungen): beste deutsche Browser-Stimme oder lokal Supertonic 3 (Modell OpenRAIL-M von Hugging Face, onnxruntime-web von jsDelivr, Code aus supertone-inc/supertonic, MIT). „Mann M1+M5“ mischt M5 und M1 je zur Hälfte (Tempo 1,12, fester Seed, `src/voice/supertonic/mix.ts`).

## Fernsteuerung durch Claude Desktop (MCP)
1. `claude_desktop_config.json` (Claude Desktop: Einstellungen → Entwickler → Konfiguration bearbeiten):

        { "mcpServers": { "pilot-trainer": {
            "command": "node",
            "args": ["C:\\Pfad\\zu\\Pilot-Trainer\\mcp\\server.mjs"] } } }

2. Claude Desktop neu starten, `npm run dev`, in der App „🔌 MCP“ anklicken.

Werkzeuge: `get_screen`, `answer`, `enter`, `press`, `open_chapter`, `select`, `get_progress`.
Die Brücke lauscht nur auf 127.0.0.1:8765 und nimmt nur die lokal laufende App an (nicht die per Doppelklick geöffnete Datei).

## 3D-Modelle
„3D-Modelle“ im Menü: Taumelscheibe und Rotorkopf (`src/models/rotorhead/`, three.js), umschaltbar zwischen vollgelenkig, halbstarr und lagerlos. `scene.ts` zeichnet den gemeinsamen Teil, je Bauart gibt es Kinematik (`articulated.ts`, `kinematics.ts`) und Kopf (`head-*.ts`), Texte in `content.ts` und `src/content/modell-rotorkopf*.json`. Eine weitere Bauart braucht einen Kopf nach dem Typ `Head` und einen Eintrag in `models`.
Die Bauteile sind in 3D Builds konstruiert (Quelltexte in `cad/`). Nach einer Änderung dort jedes Teil als STL exportieren und `node scripts/stl2mesh.mjs <ordner> src/models/rotorhead/<typ>.json` ausführen, für halbstarr und lagerlos mit `mastmutter,blatt,lager` als drittem Argument (diese Teile kommen aus `vollgelenkig.json`). Lehrmodelle, kein bestimmtes Muster, nicht zum Bauen.
`npm run build:rotorkopf` baut nur das Modell als eine Datei (`dist/rotorkopf.html`). Alle Knöpfe gehen auch per Sprache und MCP.
Joystick und Gamepad (`gamepad.ts`, Gamepad API): Unter dem Knopf „Joystick“ wird jede Funktion einzeln einer Achse zugeordnet, auch auf verschiedenen Geräten.

## Inhalte
- `src/content/questions.json`: MC-Fragen, die erste Antwort ist die richtige (wird beim Anzeigen gemischt)
- `src/content/chapters.json` + `chapter-questions.json`: Kapitel (Karten und Fragen)
- `src/content/lessons.json`: ältere Kurzfassungen, aus denen die Kurzkapitel entstanden
- `src/illustrations*.tsx`: eigene SVG-Illustrationen (Stil und Bausteine in `illustrations-basis.tsx`, Schrift B612, OFL)
- `src/assets/wolken/`: freie Fotos von Wikimedia Commons (quadratisch zugeschnitten), Nimbostratus und Stratocumulus selbst gerendert (`scripts/wolkenschicht.py`, numpy und Pillow), `<typ>-2.jpg` von NOAA JetStream (gemeinfrei), Urheber und Lizenzen in `src/content/wolken-fotos.json`, die App zeigt den Nachweis auf der Karte. Fragen mit `photo` zeigen eines dieser Bilder (Menüpunkt „Wolkenquiz“ unter Trainer, `shuffle` mischt die Reihenfolge)
- `src/content/flugfunk.json`: Flugfunk-Karten; die Fragen stammen aus den [Fragenkatalogen des Fernmeldebüros](https://www.fb.gv.at/Pruefungen/fragenkataloge.html), die Antworten sind mit KI erstellt

Fragen und Lernstoff sind KI-erstellt. Was gegen eine Quelle geprüft ist, steht in `src/content/faktencheck.json`; die App zeigt je Inhalt „Belegt“ oder „Noch nicht durch eine Quelle belegt“ an. Stand: `npm run fakten`, nächste offene Inhalte: `npm run fakten -- offen`. Keine Inhalte aus lizenzierten Fragenbanken.

Der Fortschritt liegt im `localStorage` des Browsers (Export/Import unter Einstellungen).

Stand und Lücken: [abdeckung.md](abdeckung.md)
