// Versionsverlauf, neueste zuerst: Fenster „Neu in der App“ und Seite „Über“.
// Vor jedem Merge auf main oben einen Eintrag ergänzen: nur kurz, was Nutzer merken.
// id fortlaufend; version ist die, die der Merge vergibt (Version auf main, letzte Stelle + 1).
export const news = [
  { id: 17, version: '0.1.16', date: '02.01.2027', items: ['130 neue Lernkarten und 156 Fragen für CPL(H), Abdeckung jetzt rund 62 %. Viele davon sind noch nicht durch Quellen belegt und entsprechend gekennzeichnet.', '„Lernen für“: neue Auswahl „CPL ohne PPL“.'] },
  { id: 16, version: '0.1.15', date: '02.01.2027', items: ['Neue natürliche Vorlesestimme „Mann M1+M5“ (KI-erzeugt). Die bisherigen Stimmen bleiben wählbar.', 'Natürliche Stimme: Sie startet erst, wenn genug vorberechnet ist, damit keine Pausen zwischen den Sätzen entstehen. Beim Hörbuch werden die nächsten Abschnitte im Voraus berechnet.', 'Ein Ladezeichen zeigt, dass die Stimme noch rechnet.', 'Hörbuch: Ein Timer stoppt das Abspielen nach der gewählten Zeit.'] },
  { id: 15, version: '0.1.14', date: '01.01.2027', items: ['Updates kommen jetzt von selbst: Die App sucht beim Öffnen und Zurückkehren danach und lädt sie auf der Startseite.', 'Starts werden ohne Cookies und ohne Nutzerkennung gezählt (siehe Datenschutz).'] },
  { id: 14, version: '0.1.13', date: '01.01.2027', items: ['Korrigiert: Vergaservereisung beim Hubschrauber. Ein Drehzahlregler kann das Eis verdecken.', 'Korrigiert: Höhe der Tropopause, Flugplan- und Kontrollzonen-Sprechgruppen und weitere Flugfunk-Antworten.', 'Lerntipps und Inhalte aus dem Kursskript sind jetzt als solche gekennzeichnet.', 'Viele weitere Inhalte sind jetzt mit Quellen belegt.'] },
  { id: 13, version: '0.1.12', date: '31.12.2026', items: ['„Abdeckung“ bewertet PPL(H), CPL(H) und ATPL(H) jetzt nach demselben, strengeren Maßstab.', 'Flugfunk: sechs Antworten korrigiert.', 'Viele weitere Inhalte sind jetzt mit Quellen belegt.'] },
  { id: 12, version: '0.1.11', date: '27.12.2026', items: ['Neu: VOR/NDB-Simulator. Mit CDI, ADF und RMI fliegen, Radiale anschneiden und den Standort bestimmen.', 'Neu im Menü: „Abdeckung“ zeigt je PPL(H), CPL(H) und ATPL(H), wie viel Prüfungsstoff die App schon enthält.', '„Lernen für“: gezielt nur den Stoff einer Lizenz lernen und abfragen.', 'Viele neue Lernkarten mit Grafiken: Technik, Luftrecht, Mensch, Wetter, Instrumente, Flugprinzipien, Navigation, Funk, Betrieb und Planung.', 'Neu: Hörbuch. Themen fortlaufend anhören, mit Überleitungen und Zwischenzusammenfassungen.', 'Quellenhinweis auf Karten zeigt jetzt auch „teilweise belegt“ mit den noch offenen Punkten.', 'Das Fenster „Neu in der App“ zeigt jetzt den ganzen Versionsverlauf, Neues ist markiert.', 'Neu: Link „Buy me a coffee“ zum freiwilligen Unterstützen.'] },
  { id: 11, version: '0.1.10', date: '27.12.2026', items: ['Menü und Startseite: Q-Gruppen und alle Trainer stehen jetzt unter „Lernen“.', '3D-Modelle: Am PC wird die breite Ansicht nicht mehr seitlich abgeschnitten.'] },
  { id: 10, version: '0.1.9', date: '26.12.2026', items: ['Neu: Lufträume 3D. Österreichs Lufträume über dem Gelände ansehen und antippen, auch im Vollbild mit allen Knöpfen.', 'Lufträume: Höhenschnitt mit Unter- und Obergrenze.', '3D-Rotorköpfe: jetzt auch im Vollbild.', 'Luftrecht: neue Karten zu Flugsicherung (ATS), Höhenmesserverfahren, Flugplätzen, AIS/SAR und Unfalluntersuchung.'] },
  { id: 9, version: '0.1.8', date: '26.12.2026', items: ['3D-Modelle: Lernkarten lassen sich wischen, und beim Blättern bleibt die Seite stehen.'] },
  { id: 8, version: '0.1.7', date: '26.12.2026', items: ['Sprachmodus liest Menüseiten nicht mehr vor, nur Lerninhalte.'] },
  { id: 7, version: '0.1.6', date: '26.12.2026', items: [
    'Nach einem Update zeigt ein Fenster, was neu ist.',
    'Neue Seite „Über“ mit Versionsverlauf.',
    'Handy: Mit Wischen nach links oder rechts blätterst du weiter und zurück.',
    'Im Willkommensfenster kannst du dich direkt mit deinem Google-Konto anmelden.',
    'Natürliche Vorlesestimme: weniger Pausen, Sätze überlappen sich nicht mehr.',
  ] },
  { id: 6, version: '0.1.5', date: '26.12.2026', items: [
    'Lernstand optional mit Google Drive synchronisieren.',
    'Lernkarten gelten erst als gelernt, wenn ihre Fragen richtig beantwortet sind.',
    'Fragen im Lernpfad lassen sich überspringen.',
    'Karten und Fragen haben feste Nummern, damit man Fehler genau melden kann.',
    'Sprachmodus liest die Antworten nicht mehr vor (umschaltbar).',
    'Neues Logo, Datenschutzerklärung und Nutzungsbedingungen.',
  ] },
  { id: 5, version: '0.1.4', date: '25.12.2026', items: ['Lizenzhinweise der enthaltenen Komponenten ergänzt.'] },
  { id: 4, version: '0.1.3', date: '25.12.2026', items: [
    'Helle Darstellung, umschaltbar in den Einstellungen.',
    'Flugfunk: deutsche Sprechgruppe oben, englische darunter.',
    'Lizenz auf AGPL-3.0 umgestellt.',
  ] },
  { id: 3, version: '0.1.2', date: '25.12.2026', items: ['Flugfunk: englische Fassung zu jeder Antwort.'] },
  { id: 2, version: '0.1.1', date: '25.12.2026', items: [
    'Luftrecht vertieft, Wetterkarten zur Adiabatik neu erklärt.',
    'Startseite mit Übersicht aller Funktionen.',
    'Handy: „Zurück“ bleibt in der App.',
  ] },
  { id: 1, version: '0.1.0', date: '24.12.2026', items: [
    'Erste öffentliche Version: Lernpfad, Prüfung, Flugfunk, Trainer, 3D-Rotorköpfe und Sprachbedienung.',
  ] },
]

const KEY = 'pilot-trainer:news'
export const markNewsSeen = () => localStorage.setItem(KEY, String(news[0].id))
/** Ohne Merker (Stand vor den Versionshinweisen) gilt nur der neueste Eintrag als ungesehen. */
export const lastSeenNews = () => Number(localStorage.getItem(KEY) ?? news[0].id - 1)
