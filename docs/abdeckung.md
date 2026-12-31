# Abdeckung

Die Liste steht in `src/content/abdeckung.json` und wird in der App unter „Abdeckung“ angezeigt.

## Maßstab (für alle drei Lizenzen gleich)

Bewertet wird jeder Prüfpunkt einzeln, ausschließlich danach, was auf den Lernkarten (Stichpunkte, Merksatz) steht:

- `2` abgedeckt: Eine typische Prüfungsfrage zu diesem Punkt, in der Tiefe der Lizenz, ist mit den Karten beantwortbar. Bei Aufzählungen: etwa drei Viertel oder mehr.
- `1` teilweise: Das Thema kommt vor, Wesentliches fehlt.
- `0` offen.

Prozentwert = Summe der Ziffern / (2 × Zahl der Prüfpunkte). Jeder Prüfpunkt zählt gleich.

## Prüfpunkte

- CPL(H), ATPL(H): die Lernziele aus dem Appendix zu AMC1 FCL.310; FCL.515(b) (ED Decision 2020/018/R, https://www.easa.europa.eu/da/downloads/120814/en), Spalten Helicopter CPL bzw. ATPL und ATPL/IR. Ohne Bereich 100 (KSA).
- PPL(H): die Zeilen des Syllabus in AMC1 FCL.210; FCL.215 (Easy Access Rules for Aircrew, https://www.easa.europa.eu/hr/downloads/115485/en), nur Hubschrauber, teils zusammengefasst. Dort gibt es keine Lernziele; die Punkte sind gröber, der PPL-Wert ist deshalb eher großzügig.

## Datenformat

Je Thema: `r` = eine Ziffer je Prüfpunkt in der Reihenfolge des Syllabus, `rc` = Ziffern der CPL-Lernziele, wenn sie von `r` abweichen, `atpl`/`cpl` = Zahl der Lernziele, `k` = Karten.

## Neue Karten

Jede neue Lernkarte muss bei mindestens einem Thema unter `k` stehen (`src/coverage.test.ts` prüft das), sowohl in `ppl` als auch in `topics`, wo sie passt; dabei die betroffenen Ziffern in `r`/`rc` nachziehen. Davon hängen die Lizenz-Markierung und der Filter „Lernen für“ ab. Fragen erben die Lizenz der Karte davor.

## Nicht übernommen

Die PPL(A)-Lernkarten (reine Bild-PDFs) und das SFCL-Skriptum (Nutzung laut Autor eingeschränkt) sind nicht übernommen. Die PPL(A)-Bildkarten aus den „KI Unterlagen“ dienten nur zur Themenfindung; sie enthalten Fehler und sind keine Quelle.
