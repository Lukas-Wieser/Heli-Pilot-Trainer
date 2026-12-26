// Versionshinweise für das Fenster „Neu in der App“, neueste zuerst.
// Vor jedem Merge auf main einen Eintrag mit der nächsten id ergänzen: nur kurz, was Nutzer merken.
// Die id ist fortlaufend, weil die Versionsnummer erst beim Merge vergeben wird.
export const news = [
  { id: 1, items: [
    'Nach einem Update zeigt dieses Fenster, was neu ist.',
    'Handy: Mit Wischen nach links oder rechts blätterst du weiter und zurück.',
    'Im Willkommensfenster kannst du dich direkt mit deinem Google-Konto anmelden.',
    'Die natürliche Vorlesestimme macht weniger Pausen zwischen den Sätzen.',
  ] },
]

const KEY = 'pilot-trainer:news'
export const markNewsSeen = () => localStorage.setItem(KEY, String(news[0].id))
export const lastSeenNews = () => Number(localStorage.getItem(KEY))

/** Noch nicht gesehene Einträge, höchstens die drei neuesten. */
export const unseen = (seen: number) => news.filter(n => n.id > seen).slice(0, 3)
