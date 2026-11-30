/* =========================================================
   PROJEKT-VORLAGEN FÜR DAS LOGBUCH
   ---------------------------------------------------------
   Beim Anlegen eines Projekts wählt das Kind eine Vorlage
   und danach die Schritte aus, die es braucht.
   Du darfst Namen, Beispiele, Phasen und Schritte ändern,
   ergänzen oder löschen. Die Namen ganz links (referat,
   pruefung …) bitte nicht ändern.
   ENTWURF: alle Vorlagen bitte prüfen.
   ========================================================= */

export const VORLAGEN = {
  referat: {
    symbol: '📢',
    name: 'Referat',
    kurz: 'Etwas vor anderen vorstellen',
    nameBeispiel: 'z. B. Referat Vulkane',
    zielBeispiel: 'z. B. Ich kann 5 Minuten frei mit Stichwortkarten sprechen.',
    phasen: [
      { name: '1. Klären', schritte: ['Auftrag klären: Wie lange, für wen, was wird bewertet?', 'Fragen sammeln, die mein Referat beantworten soll'] },
      { name: '2. Sammeln', schritte: ['Infos aus 2–3 Quellen suchen', 'Wichtiges in eigenen Worten notieren und Quellen aufschreiben'] },
      { name: '3. Aufbauen', schritte: ['Gliederung machen: Einstieg, Hauptteil, Schluss', 'Plakat oder Folien gestalten', 'Stichwortkarten schreiben'] },
      { name: '4. Üben', schritte: ['Laut üben und die Zeit stoppen', 'Jemandem vortragen und eine Rückmeldung holen', 'Mögliche Fragen und Antworten überlegen'] },
      { name: '5. Bereit machen', schritte: ['Material einpacken und Technik prüfen'] },
    ],
  },
  pruefung: {
    symbol: '📝',
    name: 'Test oder Schularbeit',
    kurz: 'Auf eine Prüfung vorbereiten',
    nameBeispiel: 'z. B. Mathe-Schularbeit Brüche',
    zielBeispiel: 'z. B. Ich löse 10 gemischte Aufgaben ohne Hilfe, 8 davon richtig.',
    phasen: [
      { name: '1. Überblick', schritte: ['Herausfinden, was drankommt und wie geprüft wird', 'Prüfen: Was kann ich schon, was noch nicht?', 'Den Stoff in Portionen auf mehrere Tage verteilen'] },
      { name: '2. Lernen', schritte: ['Unterlagen ordnen (Übersicht, Mindmap, Tabelle)', 'Beispiele Schritt für Schritt nachvollziehen', 'Aufgaben ohne Lösungsheft üben', 'Lösungen vergleichen und Fehler untersuchen', 'Bei Unklarem nachfragen'] },
      { name: '3. Abprüfen', schritte: ['Mich selbst abfragen oder abfragen lassen', 'Probetest mit Zeitlimit machen', 'Lücken noch einmal wiederholen'] },
      { name: '4. Bereit machen', schritte: ['Material herrichten und rechtzeitig schlafen'] },
    ],
  },
  ueben: {
    symbol: '🔁',
    name: 'Lernen oder üben',
    kurz: 'Vokabeln, Instrument, Sport …',
    nameBeispiel: 'z. B. Englischvokabeln Unit 4',
    zielBeispiel: 'z. B. Ich kann alle 20 Vokabeln in beide Richtungen.',
    phasen: [
      { name: '1. Vorbereiten', schritte: ['Genau festlegen, was ich können will', 'Schwierige Stellen finden', 'In kleine Portionen teilen'] },
      { name: '2. Üben', schritte: ['Eine neue Portion kennenlernen', 'Langsam und genau üben', 'Ohne Vorlage aus dem Kopf probieren', 'Schwierige Stellen extra üben'] },
      { name: '3. Festigen', schritte: ['Am nächsten Tag wiederholen', 'Nach einer Woche wiederholen', 'Jemandem zeigen oder abfragen lassen'] },
    ],
  },
  forschen: {
    symbol: '🔬',
    name: 'Forschen oder bauen',
    kurz: 'Experiment, Basteln, Programmieren …',
    nameBeispiel: 'z. B. Papierbrücke bauen',
    zielBeispiel: 'z. B. Meine Brücke trägt 10 Bücher.',
    phasen: [
      { name: '1. Idee', schritte: ['Meine Frage oder Idee aufschreiben', 'Nachschauen, was es dazu schon gibt'] },
      { name: '2. Planen', schritte: ['Material und Werkzeug sammeln', 'Skizze oder Plan machen'] },
      { name: '3. Ausprobieren', schritte: ['Ersten Versuch starten', 'Beobachten und notieren, was passiert', 'Verbessern und noch einmal probieren'] },
      { name: '4. Zeigen', schritte: ['Ergebnis festhalten (Foto, Text, Zeichnung)', 'Jemandem zeigen und erklären'] },
    ],
  },
  eigenes: {
    symbol: '✏️',
    name: 'Eigenes Projekt',
    kurz: 'Du legst die Schritte selbst fest',
    nameBeispiel: 'z. B. Mein Comic',
    zielBeispiel: 'z. B. Vier Seiten sind fertig gezeichnet.',
    phasen: [
      { name: 'Vorschläge', schritte: ['Festlegen, was am Ende fertig sein soll', 'Das Projekt in Teilschritte zerlegen', 'Material sammeln', 'Den ersten Schritt machen', 'Zwischenstand prüfen', 'Fertigstellen und anschauen'] },
    ],
  },
};
