# Faktencheck

Regelmäßiger Durchlauf (wöchentlich):

1. `npm run fakten` und `npm run fakten -- offen 40`. Geänderte Inhalte kommen zuerst.
2. Jeden Inhalt gegen eine Quelle prüfen, die in diesem Durchlauf wirklich geöffnet wurde: Rechtstext (EASA/SERA, RIS), ICAO, FAA-Handbücher, WMO/DWD; Wikipedia nur, wenn nichts Besseres erreichbar ist. Modellwissen und die Flugfunk-Kataloge aus den privaten Unterlagen sind keine Quelle.
3. Fehler im Text korrigieren (auch in betroffenen Grafiken, `src/illustrations*.tsx`).
4. Nur vollständig gedeckte Inhalte eintragen: `npm run fakten -- belegt <quelle> <id...>`. Neue Quellen zuerst unter `sources` in `src/content/faktencheck.json` anlegen.
5. Deckt die Quelle nur einen Teil eines Eintrags: `npm run fakten -- teil <quelle> <id> 1,3,4` (Nummern der vollständig gedeckten Stichpunkte; beim Erklärtext ohne Nummern, dann muss mindestens eine Aussage gedeckt sein). Die App zeigt „teilweise belegt“ mit den offenen Punkten.
6. Was sich nicht belegen lässt, bleibt offen und wird in der App so angezeigt.
7. Reine Lerntipps (keine prüfbare Aussage) stehen unter `tipp` im Beleg-Verzeichnis und zählen nicht als Fakt. Inhalte, die nur aus dem Kursskript stammen, stehen unter `skript`; die App zeigt „Laut Kursskript“. Beides gilt nur, solange der Text unverändert ist.

## Platzrundentrainer
Monatlich die Angaben in `src/pattern/fields.ts`, `src/pattern/entry.ts` und `lowiSteps()` (`src/pattern/tasks.ts`) gegen die verlinkten Quellen prüfen und das Abrufdatum in `views/Pattern.tsx` nachziehen.

## Bekannte Zweifelsfälle
- Die Flugfunk-Antworten stammen aus Zusammenfassungen, die selbst Fehler enthielten (z. B. „Frequenzmodulation“ statt Amplitudenmodulation). Vor der Prüfung nicht ungeprüft übernehmen.
- ff-33, ff-34, ff-36, ff-37 weichen bewusst vom Katalog ab (§ 5 FZG).
- ff-178 („mittel bewölkt“ = 5–7 Oktas): Wortlaut fraglich, nicht belegt.
- ff-167/168/212/213 weichen bewusst vom Katalog ab („Annullieren“ ist veraltet): AIC A 8/25 verlangt DISREGARD bzw. CANCEL.
