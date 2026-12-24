# 🚁 Pilot Trainer

Lern-App für die CPL(H)/ATPL(H)-Theorie: Lernpfad mit bebilderten Karten und Zwischenfragen, gezieltes Schwächentraining, Flugfunk-Karten, Prüfungssimulation, Statistik.
Ich habe diese App für mich selbst erstellt, um für meine Ausbildung zu lernen.

> [!WARNING]
> **In Entwicklung.** Keine Gewährleistung für die Richtigkeit, Vollständigkeit oder Aktualität der Daten und Angaben. Die Inhalte sind KI-erstellt und nur teilweise gegen Quellen geprüft. Nicht für die Flugplanung oder den Flugbetrieb verwenden; maßgeblich sind die offiziellen Unterlagen (z. B. AIP, Flughandbuch).

## Screenshots

### Webansicht

<table>
<tr>
<td width="50%" valign="top"><img src="docs/screenshots/web-01-lernpfad.jpg" alt="Lernpfad"><br><sub>Lernpfad</sub></td>
<td width="50%" valign="top"><img src="docs/screenshots/web-02-lernkarte.jpg" alt="Lernkarte mit Bildern"><br><sub>Lernkarte mit Bildern</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><img src="docs/screenshots/web-03-3d.jpg" alt="3D-Modell Rotorkopf"><br><sub>3D-Modell Rotorkopf</sub></td>
<td width="50%" valign="top"><img src="docs/screenshots/web-04-platzrunde.jpg" alt="Platzrundentrainer"><br><sub>Platzrundentrainer</sub></td>
</tr>
<tr>
<td width="50%" valign="top"><img src="docs/screenshots/web-05-halbkreis.jpg" alt="Halbkreisflugtrainer"><br><sub>Halbkreisflugtrainer</sub></td>
<td width="50%" valign="top"><img src="docs/screenshots/web-06-statistik.jpg" alt="Statistik"><br><sub>Statistik</sub></td>
</tr>
</table>

### Handy

<table>
<tr>
<td width="33%" valign="top"><img src="docs/screenshots/handy-01-lernkarte.jpg" alt="Lernkarte"><br><sub>Lernkarte</sub></td>
<td width="33%" valign="top"><img src="docs/screenshots/handy-02-quiz.jpg" alt="Wolkenquiz"><br><sub>Wolkenquiz</sub></td>
<td width="33%" valign="top"><img src="docs/screenshots/handy-03-rechnen.jpg" alt="Rechentrainer"><br><sub>Rechentrainer</sub></td>
</tr>
<tr>
<td width="33%" valign="top"><img src="docs/screenshots/handy-04-qgruppen.jpg" alt="Q-Gruppen"><br><sub>Q-Gruppen</sub></td>
<td width="33%" valign="top"><img src="docs/screenshots/handy-05-regeln.jpg" alt="Regeln nachlesen"><br><sub>Regeln nachlesen</sub></td>
<td width="33%" valign="top"><img src="docs/screenshots/handy-06-schwaechen.jpg" alt="Schwächentraining"><br><sub>Schwächentraining</sub></td>
</tr>
</table>

Statistik und Schwächen zeigen einen Beispiel-Lernstand.

Wolkenfotos in App und Screenshots: Wikimedia Commons, zugeschnitten, teils in Helligkeit und Kontrast angepasst: [Cirrus](https://commons.wikimedia.org/wiki/File:,_sky,_new.jpg) von Splintercell10 ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)), [Cirrocumulus](https://commons.wikimedia.org/wiki/File:Cirrocumulus_stratiformis_undulatus_08.07.2011.jpg) von GerritR ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)), [Cirrostratus](https://commons.wikimedia.org/wiki/File:22%C2%B0-Halo_in_Cirrostratus_fibratus.jpg) von GerritR ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)), [Altocumulus](https://commons.wikimedia.org/wiki/File:Ac_perlucidus.JPG) von The Great Cloudwatcher ([CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0)), [Altostratus](https://commons.wikimedia.org/wiki/File:Altostratus_translucidus_am_4.12.2020_in_Limburg.jpg) von GerritR ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)), [Stratus](https://commons.wikimedia.org/wiki/File:Estratos_Nebulosus_Opacus.jpg) von Lucas garbarino ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)), [Cumulus](https://commons.wikimedia.org/wiki/File:Cumulus_clouds_in_fair_weather.jpeg) von Michael Jastremski ([CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0)), [Cumulonimbus](https://commons.wikimedia.org/wiki/File:20200607_Chmura_cumulonimbus_incus_nad_Krakowem_1407_0252.jpg) von Jakub Hałun ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)), [Lenticularis](https://commons.wikimedia.org/wiki/File:Altocumulus_lenticularis_Arctowski_Station_HD.JPG) von Acaro ([CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0)), [Mamma](https://commons.wikimedia.org/wiki/File:20150513_Cumulonimus_Mammatus_bei_Graz.jpg) von Sturmjäger ([CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)).

## Starten
    npm install
    npm run dev      # Entwicklung
    npm test
    npm run build    # dist/index.html: eine Datei, läuft offline per Doppelklick

## Am Handy installieren (läuft dann auch ohne Netz)
Die App ist eine installierbare Web-App (`public/manifest.webmanifest`, `public/sw.js`). Am Handy <https://lukas-wieser.github.io/Heli-Pilot-Trainer/> öffnen und „App installieren“ bzw. „Zum Home-Bildschirm“ wählen. Danach läuft sie ohne PC und ohne Netz.

Jeder Push auf `main` testet, baut und veröffentlicht die App (`.github/workflows/pages.yml`; einmalig unter Settings → Pages als Quelle „GitHub Actions“ wählen). Updates kommen am Handy an, sobald die App zweimal neu geöffnet wurde.

**Eigener Stand vom PC** (ohne GitHub): mit [Tailscale](https://tailscale.com) auf PC und Handy (in der Admin-Konsole MagicDNS und HTTPS Certificates einschalten):

    npm run online                # baut und liefert auf Port 4173 aus
    tailscale serve --bg 4173     # einmalig, zeigt die https://….ts.net-Adresse

- Fortschritt ist je Gerät und je Adresse getrennt (Export/Import unter Einstellungen).
- Supertonic lädt am Handy einmal das Modell (im WLAN machen), dann liegt es im Cache.
- Die Spracherkennung braucht am Handy in der Regel Internet.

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

## Sprachbedienung
Knopf „🎤 Sprache“. Die App liest vor und hört zu. Sie versteht die Antwort selbst oder „eins“ bis „vier“, „weiter“, „zurück“, „nochmal“, „stopp“, „hilfe“, „Fach …“, „Sprache aus“ und die Beschriftung jedes Knopfs oder Kapitels. Esc bricht das Vorlesen ab.
Spracherkennung: Chrome oder Edge, am besten über `npm run dev` (localhost). Ohne lokales Sprachpaket geht die Aufnahme an den Dienst des Browserherstellers und braucht Internet.

Stimme (unter Einstellungen): beste deutsche Browser-Stimme oder lokal Supertonic 3 (Modell OpenRAIL-M von Hugging Face, onnxruntime-web von jsDelivr, Code aus supertone-inc/supertonic, MIT).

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

## Inhalte
- `src/content/questions.json`: MC-Fragen, die erste Antwort ist die richtige (wird beim Anzeigen gemischt)
- `src/content/chapters.json` + `chapter-questions.json`: Kapitel (Karten und Fragen)
- `src/content/lessons.json`: ältere Kurzfassungen, aus denen die Kurzkapitel entstanden
- `src/illustrations*.tsx`: eigene SVG-Illustrationen (Stil und Bausteine in `illustrations-basis.tsx`, Schrift B612, OFL)
- `src/assets/wolken/`: freie Fotos von Wikimedia Commons (quadratisch zugeschnitten), Nimbostratus und Stratocumulus selbst gerendert (`scripts/wolkenschicht.py`, numpy und Pillow), Urheber und Lizenzen in `src/content/wolken-fotos.json`, die App zeigt den Nachweis auf der Karte. Fragen mit `photo` zeigen eines dieser Bilder (Kapitel „Wolkenquiz“, `shuffle` mischt die Reihenfolge)
- `src/content/flugfunk.json`: Flugfunk-Karten; die Fragen stammen aus den [Fragenkatalogen des Fernmeldebüros](https://www.fb.gv.at/Pruefungen/fragenkataloge.html), die Antworten sind mit KI erstellt

Fragen und Lernstoff sind KI-erstellt. Was gegen eine Quelle geprüft ist, steht in `src/content/faktencheck.json`; die App zeigt je Inhalt „Belegt“ oder „Noch nicht durch eine Quelle belegt“ an. Stand: `npm run fakten`, nächste offene Inhalte: `npm run fakten -- offen`. Keine Inhalte aus lizenzierten Fragenbanken.

Der Fortschritt liegt im `localStorage` des Browsers (Export/Import unter Einstellungen).

Stand und Lücken: [docs/abdeckung.md](docs/abdeckung.md)

## Lizenz
Der Code und die eigenen Grafiken stehen unter der [MIT-Lizenz](LICENSE). Davon ausgenommen:

- Wolkenfotos von Wikimedia Commons: CC BY-SA, siehe Bildnachweis oben.
- Fragen der Flugfunk-Karten: aus den Fragenkatalogen des Fernmeldebüros.
- Übersetzungstexte (`src/content/uebersetzungen.json`): aus Ausbildungsunterlagen Dritter.
- `src/voice/supertonic/helper.js`: MIT, Copyright (c) 2025 Supertone Inc.
