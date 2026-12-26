# 🚁 Pilot Trainer

Lern-App für die CPL(H)/ATPL(H)-Theorie: Lernpfad mit bebilderten Karten und Zwischenfragen, gezieltes Schwächentraining, Flugfunk-Karten, Prüfungssimulation, Statistik.
Ich habe diese App für mich selbst erstellt, um für meine Ausbildung zu lernen.

> [!WARNING]
> **In Entwicklung.** Keine Gewährleistung für die Richtigkeit, Vollständigkeit oder Aktualität der Daten und Angaben. Die Inhalte sind KI-erstellt und nur teilweise gegen Quellen geprüft. Nicht für die Flugplanung oder den Flugbetrieb verwenden; maßgeblich sind die offiziellen Unterlagen (z. B. AIP, Flughandbuch).

## App öffnen
**<https://lukas-wieser.github.io/Heli-Pilot-Trainer/>**

Läuft direkt im Browser, am PC und am Handy.

## Am Handy installieren
1. Die Adresse oben am Handy öffnen.
2. Android (Chrome): Menü ⋮ → „App installieren“ bzw. „Zum Startbildschirm hinzufügen“.
   iPhone (Safari): Teilen-Symbol → „Zum Home-Bildschirm“.

Danach läuft die App auch ohne Netz. Updates kommen an, sobald sie mit Internet zweimal neu geöffnet wurde.

- Der Fortschritt bleibt auf dem jeweiligen Gerät. Wer ihn auf mehreren Geräten braucht, schaltet unter Einstellungen den [Sync mit Google Drive](docs/google-drive-sync.md) ein oder nutzt Export/Import.
- Die natürliche Stimme (Supertonic) braucht einmal das Modell, am besten im WLAN laden.
- Die Spracherkennung braucht am Handy in der Regel Internet.

## Funktionen
- **Lernpfad:** bebilderte Karten mit Zwischenfragen, dazu Schwächentraining, Prüfungssimulation und Statistik
- **Flugfunk:** Fragenkarten, Übersetzen (Englisch → Deutsch), Q-Gruppen mit Peilscheibe
- **Trainer:** Rechnen mit Faustformeln, Platzrunde und Anflug, Halbkreisflug
- **3D-Modelle:** Taumelscheibe und Rotorkopf (vollgelenkig, halbstarr, lagerlos); Cyclic und Collective auch per Joystick oder Gamepad
- **Sprachbedienung:** Knopf „🎤 Sprache“, die App liest vor und hört zu (Chrome oder Edge)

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

## Für Entwickler
    npm install
    npm run dev

Tests, Build, eigener Server, Sprache, MCP-Fernsteuerung und Aufbau des Codes: [docs/entwicklung.md](docs/entwicklung.md). Stand und Lücken der Inhalte: [docs/abdeckung.md](docs/abdeckung.md).

## Lizenz
Copyright (C) 2026 Lukas Wieser

Der Code und die eigenen Grafiken stehen unter der [GNU Affero General Public License, Version 3](LICENSE) (`AGPL-3.0-only`). Wer eine geänderte Fassung weitergibt oder über ein Netzwerk anbietet, muss deren Quellcode unter derselben Lizenz zugänglich machen. Ohne jede Gewährleistung. Fassungen, die schon unter der MIT-Lizenz veröffentlicht wurden, bleiben unter dieser nutzbar.

Davon ausgenommen:

- Luftraumdaten (`src/content/luftraum.json`): [Austro Control](https://www.austrocontrol.at/en/pilots/pre-flight_preparation/aim_products/airspace_structure), kommerzielle Nutzung nur mit deren Genehmigung. Nicht zur Navigation.
- Gelände und Grenze (`src/content/gelaende.json`): [Terrain Tiles](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) und Natural Earth.
- Die Bilder auf der Startseite (`src/assets/start-buch.webp`) und im Willkommensfenster (`src/assets/kompass.webp`) sind KI-generiert.
- Wolkenfotos von Wikimedia Commons: CC BY-SA, siehe Bildnachweis oben.
- Zweites Foto je Wolkengattung im Wolkenquiz: [NOAA JetStream](https://www.noaa.gov/jetstream/clouds/ten-basic-clouds), [gemeinfrei](https://www.weather.gov/disclaimer).
- Fragen der Flugfunk-Karten: aus den Fragenkatalogen des Fernmeldebüros.
- Übersetzungstexte (`src/content/uebersetzungen.json`): aus Ausbildungsunterlagen Dritter.
- `src/voice/supertonic/helper.js`: MIT, Copyright (c) 2025 Supertone Inc.

Verwendete Komponenten Dritter behalten ihre Lizenzen: React und three.js (MIT), Schrift B612 (SIL OFL 1.1), MCP SDK und zod für die Fernsteuerung (MIT). Erst zur Laufzeit geladen werden onnxruntime-web (MIT) und, nur für die lokale Stimme, das Modell Supertonic 3 (OpenRAIL-M, mit eigenen Nutzungsbeschränkungen).
