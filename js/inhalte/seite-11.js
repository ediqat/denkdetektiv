/* =========================================================
   SEITE 11: Mein erstes Projekt
   ---------------------------------------------------------
   Was du ändern darfst: alle Texte zwischen ' … '
   Nicht ändern: Namen links vom Doppelpunkt, "id"-Werte.
   Diese Seite schaltet das Projekt-Logbuch frei.
   Weitere Logbuch-Texte stehen in logbuch.js und tipps.js.
   Formatierung:  **fett**   _kursiv_
   Texte mit ENTWURF stammen nicht aus lernpfad-inhalte.md.
   ========================================================= */

export default {
  nr: 11,
  titel: 'Mein erstes Projekt',
  logbuchFreischalten: true,

  bloecke: [
    {
      typ: 'einstieg',
      text: 'Glückwunsch, du hast Leos Fall gelöst! Aber der wichtigste Fall ist dein eigener. Ab jetzt hast du ein Projekt-Logbuch. Dort begleitest du deine echten Projekte: einen Test, ein Referat, ein Instrument, ein Bauprojekt oder was auch immer dich gerade beschäftigt. Leg gleich dein erstes an!',
    },

    {
      typ: 'uebung',
      format: 'logbuchsichern',
      id: 'sichern',
      zaehlt: false,
      kicker: 'Schritt 1 (einmalig)',
      titel: 'Logbuch sichern',
      // ENTWURF: zwei Sätze, warum
      auftrag: 'Dein Logbuch wächst mit jedem Projekt. Damit es nicht verloren geht, wenn der Browser aufräumt, legst du am besten eine Logbuch-Datei an.',
      mitDatei: 'Wähle einen Ort, z. B. Dokumente oder OneDrive. Ab jetzt speichere ich alles automatisch dorthin.',
      ohneDatei: 'Denk an den Sicherungs-Knopf. Ich erinnere dich daran.',
      verbunden: 'Deine Logbuch-Datei „{datei}“ ist verbunden. Ab jetzt speichere ich alles automatisch dorthin.', // ENTWURF
      verstandenKnopf: 'Verstanden', // ENTWURF
    },

    {
      typ: 'uebung',
      format: 'projektanlegen',
      id: 'projekt',
      kicker: 'Schritt 2',
      titel: 'Projekt anlegen',
      auftrag: 'Wähle eine Vorlage, gib deinem Projekt einen Namen und such dir die Schritte aus. Nur der Name ist Pflicht.', // ENTWURF
      angelegt: 'Dein Projekt „{name}“ steht im Logbuch.', // ENTWURF
    },

    {
      typ: 'uebung',
      format: 'vorhercheck',
      id: 'vorher',
      kicker: 'Schritt 3',
      titel: 'Erster Vorher-Check',
      auftrag: '30 Sekunden: Mini-Ziel für die nächste Lernrunde, geplante Dauer, Ablenkungs-Check.',
      zuerstProjekt: 'Leg zuerst in Schritt 2 dein Projekt an.', // ENTWURF
      fertigText: 'Notiert! Dein erster Logbuch-Eintrag ist gespeichert.', // ENTWURF
    },

    {
      typ: 'text',
      kicker: 'Schritt 4',
      titel: 'So geht es beim nächsten Öffnen weiter',
      zitat: 'Wenn du die App das nächste Mal öffnest, frage ich dich, wie es mit deinem Projekt weitergegangen ist.',
      absaetze: [
        'Liegt der letzte Eintrag mindestens 3 Tage zurück, erscheint beim Öffnen eine kurze Projekt-Rückfrage, zum Beispiel:',
      ],
      beispiel: 'Schön, dass du wieder da bist! Dein letzter Eintrag zu _Referat Vulkane_ ist 6 Tage her. Dein Mini-Ziel war damals: „Gliederung fertig“. Wie ist es weitergegangen?',
      tabelle: {
        kopf: ['Antwort zum Antippen', 'Was dann passiert'],
        zeilen: [
          ['Hat geklappt', 'Kurzer Rückblick: Was hat geholfen? Dann ein neues Mini-Ziel.'],
          ['Teilweise', 'Agentin Meta fragt, woran es lag, und bietet den Flow-Kompass an.'],
          ['Ich hänge fest', 'Copilot-Tipps: Wo genau hakt es? Kleiner machen oder Hilfe holen.'],
          ['Projekt ist fertig', 'Abschluss-Rückblick in drei Fragen, dann ein Abzeichen.'],
          ['Gerade Pause', 'Keine Rückfrage, bis du das Projekt wieder öffnest.'],
        ],
      },
      nachher: [
        'War beim Projekt ein Termin angegeben (Wann?) und ist er vorbei, lautet die Rückfrage stattdessen: „Dein Ziel war ‚bis Freitag‘. Wie ist es gelaufen?“ Die Rückfrage lässt sich mit einem Tipp wegklicken und taucht pro Projekt höchstens einmal pro Öffnen auf.',
      ],
    },

    {
      typ: 'infokarten',
      titel: 'So geht’s weiter',
      karten: [
        { symbol: '⏱', titel: 'Lernrunden mit Timer', text: 'Start-Check, lernen, kurz zurückblicken. Dann weitermachen oder Pause.' },
        { symbol: '📝', titel: 'Schnell-Notiz', text: 'Der Knopf rechts unten, für Gedankenblitze und Fragen.' },
        { symbol: '💡', titel: 'Tipps', text: 'Agentin Meta meldet sich mit Hinweisen, wenn du welche brauchen kannst. Du kannst sie jederzeit ausschalten.' },
      ],
    },

    {
      typ: 'meta',
      text: '**Ab jetzt selbstständig.** Ab jetzt bist du dran. Ich bin da, wenn du mich brauchst.',
      knopf: { text: '📓 Zum Logbuch', ziel: '#/logbuch' },
    },
  ],
};
