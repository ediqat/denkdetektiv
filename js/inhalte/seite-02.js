/* =========================================================
   SEITE 2: Was ist Metakognition?
   ---------------------------------------------------------
   Was du ändern darfst:
   - alle Texte zwischen den Anführungszeichen ' … '
   - die Reihenfolge der Blöcke in "bloecke"
   Was du nicht ändern solltest:
   - die Namen links vom Doppelpunkt (typ, id, text …)
   - "id"-Werte, sonst gehen gespeicherte Antworten verloren

   Reihenfolge-Übung: Die Schritte stehen hier in der
   RICHTIGEN Reihenfolge. Die App mischt sie selbst.

   Formatierung:  **fett**   _kursiv_
   Texte mit dem Vermerk ENTWURF stammen nicht aus
   inhalte/lernpfad-inhalte.md und sollten geprüft werden.
   ========================================================= */

export default {
  nr: 2,
  titel: 'Was ist Metakognition?',

  bloecke: [
    {
      typ: 'einstieg',
      text: 'Stell dir vor, in deinem Kopf sitzt eine kleine Detektivin, die dir beim Denken zuschaut. Sie fragt: Wie gehe ich das an? Klappt das gerade? Was mache ich nächstes Mal anders? Genau das ist Metakognition: Denken über dein eigenes Denken. Das Gute daran: Man kann es trainieren.',
    },

    {
      typ: 'fallakte',
      punkte: [
        '**Vorher planen:** Was ist mein Ziel? Wie gehe ich vor?',
        '**Währenddessen beobachten:** Verstehe ich das wirklich? Muss ich etwas ändern?',
        '**Danach zurückblicken:** Was hat geholfen? Was mache ich anders?',
      ],
      schluessel: '**Schlüsselsatz:** Wer sein Lernen beobachtet und steuert, lernt meist leichter. Nicht, weil er klüger ist, sondern weil er bessere Werkzeuge nutzt.',
    },

    {
      typ: 'leo',
      leo: 'Leo ist 12. Er sagt: „Ich lerne immer voll viel für die Mathe-Schularbeit.“ Trotzdem läuft es nicht.',
      meta: 'Behalte Leo im Auge. Wir lösen seinen Fall am Ende.',
    },

    {
      typ: 'uebung',
      format: 'reihenfolge',
      id: 'reihenfolge',
      titel: 'Reihenfolge bilden',
      auftrag: 'Bring die Schritte einer guten Lernrunde in die richtige Reihenfolge:',
      // ENTWURF: Bedienhinweis
      bedienung: 'Zieh die Karten an die richtige Stelle. Oder: Tipp eine Karte an und dann die Stelle, an die sie soll.',
      pruefenKnopf: 'Reihenfolge prüfen',
      schritte: [
        // tipp = Hinweis, wenn die Karte an der falschen Stelle liegt (ENTWURF außer bei Schritt 4)
        { text: 'Ziel für heute festlegen', tipp: 'Woher weißt du, welches Werkzeug passt, wenn du dein Ziel noch nicht kennst?' },
        { text: 'Passendes Werkzeug auswählen', tipp: 'Das Werkzeug suchst du aus, bevor du loslegst, aber erst, wenn du dein Ziel kennst.' },
        { text: 'Loslegen', tipp: 'Bevor du loslegst, solltest du wissen, was du willst und womit.' },
        { text: 'Zwischendurch prüfen: Bin ich auf einem guten Weg?', tipp: 'Kann man prüfen, bevor man losgelegt hat?' },
        { text: 'Fertig machen', tipp: 'Fertig machst du erst, nachdem du zwischendurch geprüft hast.' },
        { text: 'Kurz zurückblicken: Was lief gut?', tipp: 'Zurückblicken kann man erst, wenn man fertig ist.' },
      ],
      // ENTWURF
      fehlerText: 'Noch nicht ganz. Die rot markierten Karten liegen an der falschen Stelle. Lies den Hinweis und probier es nochmal.',
      richtigText: 'Richtig! Zuerst planen (Ziel und Werkzeug), dann loslegen und zwischendurch beobachten, zum Schluss zurückblicken. Genau die drei Phasen aus der Fallakte.',
    },

    {
      typ: 'neugierige',
      text: '„Meta“ kommt aus dem Griechischen und bedeutet hier „über“. Eine Metakognition ist also ein Gedanke über einen Gedanken. Kannst du dir einen Gedanken über einen Gedanken über einen Gedanken vorstellen?',
    },

    {
      typ: 'reflexion',
      id: 'reflexion',
      // ENTWURF: Vorschläge für die freiwillige Notiz
      notizImpuls: 'Wann hast du zuletzt über dein eigenes Lernen nachgedacht?',
      notizVorschlaege: ['Beim Planen merke ich …', 'Während des Lernens frage ich mich …', 'Nach dem Lernen möchte ich …'],
      frage: 'Welche der drei Phasen machst du schon oft, ohne darüber nachzudenken?',
      mehrfach: true,
      optionen: ['Planen', 'Beobachten', 'Zurückblicken'],
      // Diese Antwort schließt die anderen aus:
      exklusiv: 'Ehrlich gesagt keine davon',
    },
  ],
};
