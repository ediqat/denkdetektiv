/* =========================================================
   SEITE 5: Planen wie ein Profi
   ---------------------------------------------------------
   Was du ändern darfst: alle Texte zwischen ' … '
   Nicht ändern: Namen links vom Doppelpunkt, "id"-Werte.
   Das Ziel aus dem Ziel-Check wird auf Seite 11 vorgeschlagen.
   Formatierung:  **fett**   _kursiv_
   Texte mit ENTWURF stammen nicht aus lernpfad-inhalte.md.
   ========================================================= */

export default {
  nr: 5,
  titel: 'Planen wie ein Profi',

  bloecke: [
    {
      typ: 'einstieg',
      text: '„Ich lerne jetzt ein bisschen Englisch.“ Klingt gut, oder? Das Problem: Dein Gehirn weiß nicht, wohin die Reise geht und wann du angekommen bist. Ein gutes Ziel ist wie ein Navi. Heute baust du dir eines.',
    },

    {
      typ: 'fallakte',
      titel: 'WaWi-WaWo',
      einleitung: '**Die 4-W-Regel für Profi-Ziele.** Ein Profi-Ziel beantwortet vier W-Fragen. So wird aus „Ich lerne Englisch.“ Schritt für Schritt ein Profi-Ziel:',
      tabelle: {
        kopf: ['W-Frage', 'Antwort im Beispiel'],
        zeilen: [
          ['**Was** genau?', 'die Vokabeln von Unit 3'],
          ['**Wie viel** davon?', 'die ersten 20'],
          ['Bis **wann**?', 'bis Freitag'],
          ['**Woran** merke ich, dass ich fertig bin?', 'Ich kann alle 20 auswendig, auch von Deutsch auf Englisch.'],
        ],
      },
      lupen: ['Wa', 'Wi', 'Wa', 'Wo'],
      absaetze: [
        'Merkwort: **WaWi-WaWo** steht für **Wa**s genau? **Wi**e viel davon? Bis **wa**nn? **Wo**ran merke ich, dass ich fertig bin?',
        'Das fertige Profi-Ziel: **„Bis Freitag kann ich die ersten 20 Vokabeln von Unit 3 auswendig, auch von Deutsch auf Englisch.“**',
        'Ist ein Ziel zu groß, teile es auf: Statt „die ganze Schularbeit am Donnerstag“ lieber „heute die Bruchrechnungen, morgen die Textaufgaben“. Viermal 20 Minuten bringen meist mehr als drei Stunden am Abend davor.',
      ],
    },

    {
      typ: 'leo',
      id: 'leo',
      titel: 'Neues von Leo', // ENTWURF
      leo: 'Leos Plan: „Bis zur Schularbeit lerne ich alles.“',
      meta: 'Welche der 4 W hat Leo vergessen?',
      frage: {
        format: 'mehrfach',
        frage: 'Tipp alle W an, die Leo vergessen hat:', // ENTWURF
        optionen: [
          { text: 'Was genau?', richtig: true },
          { text: 'Wie viel davon?', richtig: true },
          { text: 'Bis wann?' },
          { text: 'Woran merke ich, dass ich fertig bin?', richtig: true },
        ],
        pruefenKnopf: 'Auflösen',
        // Auflösung laut Inhalten: Was? Wie viel? Woran? (Erklärung ENTWURF)
        aufloesung: 'Auflösung: **Was? Wie viel? Woran?** Nur das Wann hat Leo („bis zur Schularbeit“). „Alles“ ist kein genaues Was, keine Menge, und woran er merkt, dass er fertig ist, sagt er auch nicht.',
      },
    },

    {
      typ: 'uebung',
      format: 'entscheiden',
      id: 'zielwerkstatt',
      titel: 'Ziel-Werkstatt',
      auftrag: 'Welches Ziel ist ein Profi-Ziel? Tipp bei jedem Ziel „Profi“ oder „Noch nicht“ an.',
      optionen: [
        { id: 'profi', text: 'Profi' },
        { id: 'noch', text: 'Noch nicht' },
      ],
      // Unterschiedlich schwer: Mal fehlen drei W, mal zwei, mal nur eines. Die Lösung nennt jeweils, welche.
      aussagen: [
        {
          text: '„Heute lerne ich ein bisschen Mathe.“',
          richtig: 'noch',
          loesung: 'Noch nicht: Es fehlen **Was genau? Wie viel? Woran?** Nur das Wann (heute) ist da.',
        },
        {
          text: '„Bis Sonntag spiele ich die ersten 8 Takte des Liedes ohne Fehler.“',
          richtig: 'profi',
          loesung: 'Profi: Was (das Lied), wie viel (die ersten 8 Takte), wann (bis Sonntag), woran (ohne Fehler).',
        },
        {
          text: '„Bis Freitag lerne ich die ersten 20 Vokabeln von Unit 3.“',
          richtig: 'noch',
          loesung: 'Noch nicht: Es fehlt nur **Woran?** „Lernen“ sagt nicht, woran du merkst, dass du fertig bist. Besser: „… kann ich sie auswendig, auch von Deutsch auf Englisch.“',
        },
        {
          text: '„Bis Mittwoch übe ich Bruchrechnungen.“',
          richtig: 'noch',
          loesung: 'Noch nicht: Es fehlen **Wie viel?** und **Woran?** Wie viele Rechnungen, und woran merkst du, dass du es gut genug kannst?',
        },
        {
          text: '„Ich kann die Hauptstädte aller 9 Bundesländer auswendig.“',
          richtig: 'noch',
          loesung: 'Noch nicht: Es fehlt nur **Wann?** Ohne Termin kann man es immer auf morgen verschieben.',
        },
        {
          text: '„Bis morgen Abend kann ich die 12 Monate auf Englisch ohne Fehler aufschreiben.“',
          richtig: 'profi',
          loesung: 'Profi: Was (die Monate auf Englisch), wie viel (alle 12), wann (bis morgen Abend), woran (ohne Fehler aufschreiben).',
        },
      ],
    },

    {
      typ: 'uebung',
      format: 'zielcheck',
      id: 'zielcheck',
      titel: 'Ziel-Check',
      auftrag: 'Schreib ein eigenes Ziel in die vier Felder. Die Häkchen leuchten auf, sobald ein Feld ausgefüllt ist.', // ENTWURF
      felder: {
        was: { frage: 'Was genau?', kurz: 'Was?', beispiel: 'z. B. die Vokabeln von Unit 3' },
        wieViel: { frage: 'Wie viel davon?', kurz: 'Wie viel?', beispiel: 'z. B. die ersten 20' },
        wann: { frage: 'Bis wann?', kurz: 'Wann?', beispiel: 'z. B. bis Freitag' },
        woran: { frage: 'Woran merke ich, dass ich fertig bin?', kurz: 'Woran?', beispiel: 'z. B. Ich kann alle in beide Richtungen.' },
      },
      nachfrage: 'Schaffst du das wirklich?',
      nachfrageJa: 'Ja',
      nachfrageKleiner: 'Lieber kleiner machen',
      kleinerText: 'Dann ändere „Wie viel davon?“ so, dass du es sicher schaffst.', // ENTWURF
      knopf: 'Ziel speichern', // ENTWURF
      ergebnisTitel: 'Mein Profi-Ziel', // ENTWURF
      fertigText: 'Notiert! Auf Seite 11 kannst du daraus dein erstes Projekt machen.', // ENTWURF
    },

    {
      typ: 'neugierige',
      text: 'Profi-Sportler*innen setzen sich oft zwei Arten von Zielen: ein Ergebnis-Ziel („Ich will gewinnen“) und ein Tun-Ziel („Ich mache jeden Tag 10 Minuten Aufschlag-Training“). Welches hast du selbst in der Hand?',
    },

    {
      typ: 'reflexion',
      id: 'reflexion',
      // ENTWURF: Vorschläge für die freiwillige Notiz
      notizImpuls: 'Welches Ziel nimmst du dir als Nächstes vor?',
      notizVorschlaege: ['Mein nächstes Ziel ist …', 'Fertig bin ich, wenn …', 'Mein erster Schritt ist …'],
      frage: 'Welches W vergisst du bei deinen Zielen am häufigsten?',
      optionen: ['**Wa**s genau?', '**Wi**e viel davon?', 'Bis **wa**nn?', '**Wo**ran merke ich, dass ich fertig bin?'],
    },
  ],
};
