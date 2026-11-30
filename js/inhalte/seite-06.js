/* =========================================================
   SEITE 6: Der innere Copilot
   ---------------------------------------------------------
   Was du ändern darfst: alle Texte zwischen ' … '
   Nicht ändern: Namen links vom Doppelpunkt, "id"-Werte.
   Formatierung:  **fett**   _kursiv_
   Texte mit ENTWURF stammen nicht aus lernpfad-inhalte.md.
   ========================================================= */

export default {
  nr: 6,
  titel: 'Der innere Copilot',

  bloecke: [
    {
      typ: 'einstieg',
      text: 'Im Flugzeug sitzt neben der Pilotin ein Copilot. Er schaut immer wieder auf die Instrumente: Fliegen wir noch richtig? So einen Copiloten hast du auch im Kopf. Er meldet sich, wenn du nichts mehr verstehst oder abgelenkt bist. Man muss nur lernen, auf ihn zu hören.',
    },

    {
      typ: 'uebung',
      art: 'experiment',
      format: 'ablenkung',
      id: 'ablenkung',
      titel: 'Die Ablenkungs-Falle',
      anzahl: 10,
      popupNach: [2, 5, 8],
      // ENTWURF: Anleitung, Zwischentext, Nachrichten
      anleitung: 'Zwei Runden mit je 10 kurzen Kopfrechnungen. Die Zeit läuft. In Runde 2 ploppen zwischendurch Nachrichten auf, die du wegklicken musst. Tipp das Ergebnis ein und drück Enter (oder OK).',
      runde1Titel: 'Runde 1',
      runde2Titel: 'Runde 2',
      runde1Knopf: 'Runde 1 starten',
      runde2Knopf: 'Runde 2 starten',
      zwischenText: 'Runde 1: {sekunden} Sekunden, {fehler} Fehler. Jetzt Runde 2, diesmal mit Störungen.',
      nachrichten: [
        { von: '📱 Mia', text: 'Hast du die Hausübung schon? 😅' },
        { von: '🎮 Spiele-App', text: 'Neues Level freigeschaltet! Jetzt spielen?' },
        { von: '📺 Video-App', text: 'Neues Video von deinem Lieblingskanal!' },
      ],
      // aus den Inhalten:
      auswertung: 'Jede Unterbrechung kostet Zeit, bis dein Kopf wieder drin ist. Bei dir ist es vielleicht anders. Genau das findest du hier heraus.',
      nochmalKnopf: 'Nochmal machen',
    },

    {
      typ: 'fallakte',
      punkte: [
        '**Schnell-Check zwischendurch:** Verstehe ich das wirklich, oder lese ich nur? Könnte ich es ohne Hilfe erklären?',
        '**Nicht blind weitermachen:** Wenn du hängst, halte an und finde heraus, _wo_ genau es hakt.',
        '**Ablenkung wegräumen:** Handy in einen anderen Raum, Lernblock mit Pause (z. B. 20 Minuten lernen, dann 5 Minuten Pause).',
      ],
    },

    {
      typ: 'uebung',
      format: 'auswahl',
      id: 'wastun',
      titel: 'Was tust du?',
      situation: 'Du lernst schon 20 Minuten Mathe. Plötzlich merkst du: „So richtig verstehe ich das eigentlich nicht.“',
      frage: 'Was wäre ein kluger nächster Schritt? Es gibt mehr als eine gute Antwort.',
      // richtig = gut, teilweise = kommt drauf an, ohne Angabe = eher nicht
      optionen: [
        { text: 'Kurz anhalten und herausfinden, wo genau es hakt', richtig: true, erklaerung: 'Sehr klug! Erst die Lücke finden, dann gezielt handeln.' },
        { text: 'Jemanden um Hilfe bitten', teilweise: true, erklaerung: 'Kann gut helfen, vor allem wenn du sagen kannst, _was_ genau du nicht verstehst. Sonst bekommst du oft dieselbe Erklärung nochmal.' },
        { text: 'Ein ähnliches Beispiel im Buch Schritt für Schritt nachrechnen', richtig: true, erklaerung: 'Auch klug: Beim Nachrechnen merkst du, an welchem Schritt es hängt.' },
        { text: 'Fünf Minuten Pause machen', teilweise: true, erklaerung: 'Kommt drauf an: Wenn dein Kopf müde ist, hilft eine Pause. Die Lücke ist danach aber immer noch da.' },
        { text: 'Einfach weiterlesen, irgendwann wird’s klar', erklaerung: 'Manchmal klärt sich etwas später. Meist ist es aber blindes Weitermachen: Zeit weg, Lücke bleibt.' },
        { text: 'Laptop zu, Mathe ist eben nichts für mich', erklaerung: 'Dieser Gedanke ist eine Falle. Mehr dazu auf Seite 7.' },
      ],
      nachher: 'Siehst du? Oft gibt es mehrere gute Wege. Am klügsten ist fast immer, zuerst herauszufinden, wo genau es hakt. Dann weißt du, welcher Weg passt.',
    },

    {
      typ: 'extra',
      titel: 'Wo genau hakt es? Fragen, die dir helfen', // ENTWURF
      // ENTWURF
      absaetze: [
        '**Verstehen:** Kann ich in einem Satz sagen, worum es geht? Welches Wort oder Zeichen verstehe ich nicht?',
        '**Die Stelle finden:** Bis wohin ist mir alles klar? Ab welchem Schritt komme ich nicht mehr weiter?',
        '**Vergleichen:** Was ist hier anders als bei einem Beispiel, das ich schon kann?',
        '**Wissen prüfen:** Was brauche ich dafür, das ich vorher gelernt habe? Sitzt das noch?',
        '**Erklären:** Kann ich es jemandem erklären, ohne nachzuschauen? Wo stocke ich dabei?',
        '**Hilfe holen:** Wie lautet meine Frage ganz genau? Zum Beispiel: „Warum muss ich hier zuerst den gemeinsamen Nenner suchen?“',
      ],
    },

    {
      typ: 'neugierige',
      text: 'Wenn ein Text beim zweiten Lesen vertraut wirkt, glauben wir, ihn zu können. Forschende nennen das „Illusion des Wissens“. Der Copilot-Test dagegen: Buch zu und erklären.',
    },

    {
      typ: 'reflexion',
      id: 'reflexion',
      // ENTWURF: Vorschläge für die freiwillige Notiz
      notizImpuls: 'Was hilft dir, bei der Sache zu bleiben?',
      notizVorschlaege: ['Es lenkt mich ab, wenn …', 'Dagegen hilft mir …', 'Ich merke, dass es hakt, wenn …'],
      frage: 'Was lenkt dich beim Lernen am meisten ab?',
      optionen: ['Handy', 'Eigene Gedanken', 'Geräusche und andere Menschen', 'Langeweile'],
    },
  ],
};
