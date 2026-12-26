# Lernstand mit Google Drive synchronisieren

Optional und ab Werk ausgeschaltet. Synchronisiert wird nur der Lernfortschritt (Karten, Kapitel, Prüfungen, Trainer), nicht Darstellung oder Stimme. Er liegt als `lernstand.json` im versteckten App-Ordner deines Drive (Berechtigung `drive.appdata`); auf andere Dateien hat die App keinen Zugriff. Googles Anmeldeskript wird erst geladen, wenn der Sync eingeschaltet ist.

## Einmalig: OAuth-Client-ID anlegen

Nur für Betreiber der App: Die Client-ID ist fest eingebaut (`BUILT_IN_ID` in `src/sync/useSync.ts`). Ein Fork braucht eine eigene.

1. [Google Cloud Console](https://console.cloud.google.com/projectcreate): neues Projekt anlegen, z. B. „Pilot Trainer“.
2. [Google Drive API aktivieren](https://console.cloud.google.com/apis/library/drive.googleapis.com).
3. [Google Auth Platform](https://console.cloud.google.com/auth/overview) einrichten: Zielgruppe „Extern“, App-Name und deine E-Mail-Adresse. Unter „Zielgruppe“ dein Google-Konto als Testnutzer hinzufügen.
4. [Clients](https://console.cloud.google.com/auth/clients) → Client erstellen → **Webanwendung**. Unter „Autorisierte JavaScript-Quellen“ jede Adresse eintragen, unter der du die App öffnest (nur Schema, Host und Port, ohne Pfad):
   - `https://lukas-wieser.github.io` (bei einem eigenen Fork die eigene Adresse)
   - für die Entwicklung `http://localhost` und `http://localhost:5173`
5. Die Client-ID (`….apps.googleusercontent.com`) kopieren. Sie ist kein Geheimnis; ein Client-Secret braucht die App nicht.

## Auf jedem Gerät

Einstellungen → „Synchronisieren mit Google Drive“ einschalten, „Bei Google anmelden“. Solange die Google-App im Testmodus ist, können sich nur eingetragene Testnutzer anmelden.

## Verhalten

- Synchronisiert wird beim Start, beim Wechsel zur App und ein paar Sekunden nach jeder Änderung.
- Die Anmeldung gilt eine Stunde. Danach erscheint oben der Knopf „Synchronisieren“ (am Handy als Pfeil-Symbol); bis dahin wird lokal gespeichert und nichts geht verloren.
- Beide Stände werden zusammengeführt, je Karte gewinnt die neuere Antwort. „Zurücksetzen“ und „Importieren“ gelten auch für die anderen Geräte.
