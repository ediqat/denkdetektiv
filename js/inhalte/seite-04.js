/* =========================================================
   SEITE 4: Der Werkzeugkasten
   ---------------------------------------------------------
   Was du ändern darfst: alle Texte zwischen ' … '
   Nicht ändern: Namen links vom Doppelpunkt, "id"-Werte,
   die Fach-Kennungen (ordnen, verknuepfen, abrufen).
   Formatierung:  **fett**   _kursiv_
   Texte mit ENTWURF stammen nicht aus lernpfad-inhalte.md.
   ========================================================= */

export default {
  nr: 4,
  titel: 'Der Werkzeugkasten',

  bloecke: [
    {
      typ: 'einstieg',
      text: 'Jede gute Detektivin hat einen Werkzeugkasten. Beim Lernen gibt es drei große Werkzeug-Fächer: Ordnen, Verknüpfen und Abrufen. Wer weiß, welches Werkzeug wofür gut ist, muss nicht wild herumprobieren.',
    },

    {
      typ: 'fallakte',
      punkte: [
        '**Ordnen:** Struktur sichtbar machen, z. B. mit Mindmap, Tabelle, Zeitstrahl oder Skizze.',
        '**Verknüpfen:** Neues mit etwas verbinden, das du schon kennst, z. B. mit Beispielen, Vergleichen oder Eselsbrücken.',
        '**Abrufen:** Wissen aus dem Kopf holen, z. B. mit Karteikarten, Selbsttest oder jemandem erklären.',
      ],
      schluessel: '**Faustregel:** Wenn du beim Lernen kaum nachdenken musst, lernst du wahrscheinlich wenig. Lesen allein ist ein schwaches Werkzeug.',
    },

    {
      typ: 'leo',
      id: 'leo',
      titel: 'Neues von Leo', // ENTWURF
      leo: 'Leo hat für die Schularbeit die Kapitel dreimal durchgelesen und die wichtigsten Formeln in einer Tabelle aufgeschrieben.',
      meta: 'Welches Werkzeug hat Leo benutzt, und welche hat er vergessen?',
      frage: {
        format: 'mehrfach',
        frage: 'Welche Werkzeug-Fächer hat Leo **vergessen**?', // ENTWURF
        optionen: [
          { text: 'Ordnen' },
          { text: 'Verknüpfen', richtig: true },
          { text: 'Abrufen', richtig: true },
          { text: 'Keins, dreimal lesen reicht' }, // ENTWURF
        ],
        pruefenKnopf: 'Auflösen',
        // ENTWURF
        aufloesung: 'Mit der Tabelle hat Leo geordnet, das ist gut. Vergessen hat er **Verknüpfen** und **Abrufen**. Und dreimal Lesen ist ein schwaches Werkzeug: Es fühlt sich vertraut an, aber ob er es wirklich kann, weiß er so nicht.',
      },
    },

    {
      typ: 'uebung',
      format: 'zuordnen',
      id: 'zuordnen',
      titel: 'Zuordnen',
      auftrag: 'In welches Werkzeug-Fach gehört das?', // ENTWURF
      bedienung: 'Zieh jede Karte in das passende Fach. Oder: Karte antippen, dann das Fach antippen.', // ENTWURF
      faecher: [
        { id: 'ordnen', name: 'Ordnen' },
        { id: 'verknuepfen', name: 'Verknüpfen' },
        { id: 'abrufen', name: 'Abrufen' },
      ],
      // erklaerung = Rückmeldung bei richtiger Antwort, tipp = bei falscher (ENTWURF außer dem Verknüpfen-Satz)
      karten: [
        {
          text: 'Für Bio alle Begriffe in eine Mindmap zeichnen',
          fach: 'ordnen',
          erklaerung: 'Richtig: Du machst Struktur sichtbar.',
          tipp: 'Eine Mindmap zeigt, wie Begriffe zusammenhängen. Welches Fach macht Struktur sichtbar?',
        },
        {
          text: '„Photosynthese ist wie eine Küche, in der mit Licht gekocht wird.“',
          fach: 'verknuepfen',
          erklaerung: 'Richtig: Du verbindest Neues mit etwas Bekanntem.',
          tipp: 'Hier wird etwas Neues mit etwas verglichen, das du schon kennst (einer Küche).',
        },
        {
          text: 'Sich von der Schwester mit Karteikarten abfragen lassen',
          fach: 'abrufen',
          erklaerung: 'Richtig: Du holst das Wissen aus dem Kopf.',
          tipp: 'Beim Abfragen musst du die Antwort selbst aus dem Kopf holen.',
        },
        {
          text: 'Ereignisse aus Geschichte auf einem Zeitstrahl einordnen',
          fach: 'ordnen',
          erklaerung: 'Richtig: Der Zeitstrahl bringt Ordnung in die Ereignisse.',
          tipp: 'Ein Zeitstrahl bringt Dinge in eine Reihenfolge. Welches Fach ist das?',
        },
        {
          text: 'Ohne Buch die Rechenschritte einer Aufgabe aufschreiben',
          fach: 'abrufen',
          erklaerung: 'Richtig: Ohne Buch holst du die Schritte aus dem Kopf.',
          tipp: '„Ohne Buch“ ist der Hinweis: Woher kommen die Rechenschritte?',
        },
        {
          text: 'Den Hebel aus Physik mit einer Wippe am Spielplatz vergleichen',
          fach: 'verknuepfen',
          erklaerung: 'Richtig: Du verbindest Neues mit etwas Bekanntem.',
          tipp: 'Die Wippe kennst du schon. Neues mit Bekanntem verbinden ist welches Fach?',
        },
      ],
      fertigText: 'Alle Karten sind im richtigen Fach. Jetzt weißt du, welches Werkzeug wofür gut ist.', // ENTWURF
    },

    {
      typ: 'uebung',
      art: 'challenge',
      format: 'freitext',
      id: 'eselsbruecke',
      titel: 'Eselsbrücken-Fabrik',
      auftrag: 'Schau dir zuerst ein paar Eselsbrücken an. Dann bist du dran.', // ENTWURF
      // ENTWURF: Beispiele aus verschiedenen Bereichen
      beispiele: [
        { bereich: 'Geografie', text: '„**N**ie **o**hne **S**eife **w**aschen“: Norden, Osten, Süden, Westen im Uhrzeigersinn.' },
        { bereich: 'Geschichte', text: '„**333** – bei Issos Keilerei“: 333 v. Chr. war die Schlacht bei Issos.' },
        { bereich: 'Deutsch', text: '„**Nämlich** kommt von **Name** – und Name schreibt man ohne h.“' },
        { bereich: 'Englisch', text: '„**He, she, it** – das s muss mit.“' },
        { bereich: 'Musik', text: '„**E**s **g**eht **h**urtig **d**urch **F**leiß“: die Noten auf den Linien im Violinschlüssel (E, G, H, D, F).' },
        { bereich: 'Weltall', text: '„**M**ein **V**ater **e**rklärt **m**ir **j**eden **S**onntag **u**nseren **N**achthimmel“: Merkur, Venus, Erde, Mars, Jupiter, Saturn, Uranus, Neptun.' },
        { bereich: 'Mathe', text: '„Bei **Summen** und **Differenzen** hat das Kürzen seine Grenzen.“ Kürzen darfst du nur, wenn Zähler und Nenner Produkte sind.' },
      ],
      eingabeTitel: 'Jetzt du: Nimm etwas, das du gerade lernst, und bau dafür eine Eselsbrücke, ein verrücktes Bild oder einen Merksatz. Je schräger, desto besser!',
      platzhalter: 'Meine Eselsbrücke …',
    },

    {
      typ: 'neugierige',
      // ENTWURF: Anleitung und Beispiel
      absaetze: [
        'Gedächtnissportler*innen merken sich hunderte Zahlen mit der **Gedächtnispalast**-Methode: Sie legen Bilder in Gedanken an Orten ab, die sie gut kennen, etwa in der eigenen Wohnung.',
        '**So geht’s:** 1. Wähl einen Weg, den du auswendig kennst. 2. Leg darauf feste Stationen in einer Reihenfolge fest. 3. Stell dir an jeder Station eine Sache als verrücktes Bild vor. 4. Geh den Weg später in Gedanken ab und „sammle“ die Bilder wieder ein.',
        '**Beispiel Einkaufsliste** (Milch, Eier, Bananen, Brot): An der **Haustür** rinnt Milch über die Türschnalle. In der **Garderobe** liegen Eier in deinen Schuhen. Auf dem **Küchentisch** tanzt eine Banane. Im **Bett** liegt ein riesiges Brot als Polster.',
        'Probier es mit deiner eigenen Einkaufsliste!',
      ],
    },

    {
      typ: 'reflexion',
      id: 'reflexion',
      // ENTWURF: Vorschläge für die freiwillige Notiz
      notizImpuls: 'Welches Werkzeug passt zu etwas, das du gerade lernst?',
      notizVorschlaege: ['Ich probiere Ordnen bei …', 'Ich verknüpfe … mit …', 'Ich frage mich selbst ab bei …'],
      frage: 'Welches Werkzeug-Fach willst du als Nächstes ausprobieren?',
      optionen: ['Ordnen', 'Verknüpfen', 'Abrufen'],
      exklusiv: 'Das nutze ich alles schon',
      mehrfach: true,
    },
  ],
};
