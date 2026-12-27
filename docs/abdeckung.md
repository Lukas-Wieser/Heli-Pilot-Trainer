# Abdeckung

Die Liste steht in `src/content/abdeckung.json` und wird in der App unter „Abdeckung“ angezeigt.

- CPL(H), ATPL(H): Unterthemen aus dem Appendix zu AMC1 FCL.310; FCL.515(b) (ED Decision 2020/018/R, https://www.easa.europa.eu/da/downloads/120814/en), gewichtet nach Zahl der Lernziele je Lizenz (`atpl` = ATPL/IR oder ATPL, `cpl`).
- PPL(H): Themen nach AMC1 FCL.210; FCL.215, je Thema gleich gewichtet.
- Stufen je Thema (Einschätzung): 0 offen, 1 angerissen (25 %), 2 teilweise (50 %), 3 gut (100 %).
- Jede neue Lernkarte muss bei mindestens einem Thema eingetragen werden (`src/coverage.test.ts` prüft das), sowohl in `ppl` als auch in `topics`, wo sie passt. Davon hängen die Lizenz-Markierung und der Filter „Lernen für“ ab. Fragen erben die Lizenz der Karte davor.

## Nicht übernommen
Die PPL(A)-Lernkarten (reine Bild-PDFs) und das SFCL-Skriptum (Nutzung laut Autor eingeschränkt) sind nicht übernommen. Die PPL(A)-Bildkarten aus den „KI Unterlagen“ dienten nur zur Themenfindung; sie enthalten Fehler und sind keine Quelle.
