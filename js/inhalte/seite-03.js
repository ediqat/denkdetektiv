/* =========================================================
   SEITE 3: Warum dein Gehirn vergisst
   ---------------------------------------------------------
   Was du ändern darfst:
   - alle Texte zwischen den Anführungszeichen ' … '
   - die Reihenfolge der Blöcke in "bloecke"
   Was du nicht ändern solltest:
   - die Namen links vom Doppelpunkt (typ, id, text …)
   - "id"-Werte, sonst gehen gespeicherte Antworten verloren
   - die 10 Wörter: Seite 9 vergleicht später mit dieser Liste

   Formatierung:  **fett**   _kursiv_
   Texte mit dem Vermerk ENTWURF stammen nicht aus
   inhalte/lernpfad-inhalte.md und sollten geprüft werden.
   ========================================================= */

export default {
  nr: 3,
  titel: 'Warum dein Gehirn vergisst',

  bloecke: [
    {
      typ: 'einstieg',
      text: 'Vergessen ist kein Fehler deines Gehirns. Es ist ganz normal! Dein Gehirn räumt ständig auf und behält vor allem das, was es oft braucht. Der Trick ist also: Zeig deinem Gehirn, dass etwas wichtig ist. Wie das geht, probierst du gleich selbst aus.',
    },

    {
      typ: 'uebung',
      art: 'experiment',
      format: 'woerter',
      id: 'woerter',
      titel: 'Selbst-Experiment, Teil 1',
      sekunden: 40,
      woerter: [
        { wort: 'Leuchtturm', bild: 'img/woerter/leuchtturm.svg' },
        { wort: 'Banane', bild: 'img/woerter/banane.svg' },
        { wort: 'Geige', bild: 'img/woerter/geige.svg' },
        { wort: 'Kaktus', bild: 'img/woerter/kaktus.svg' },
        { wort: 'Rakete', bild: 'img/woerter/rakete.svg' },
        { wort: 'Schal', bild: 'img/woerter/schal.svg' },
        { wort: 'Pinguin', bild: 'img/woerter/pinguin.svg' },
        { wort: 'Schlüssel', bild: 'img/woerter/schluessel.svg' },
        { wort: 'Vulkan', bild: 'img/woerter/vulkan.svg' },
        { wort: 'Trompete', bild: 'img/woerter/trompete.svg' },
      ],
      // ENTWURF: Anleitung und Bedientexte
      vorher: 'Ich zeige dir gleich 10 Wörter mit kleinen Bildern, 40 Sekunden lang. Schau sie dir gut an. Danach verschwinden sie, und du tippst alle Wörter ein, an die du dich erinnerst.',
      startKnopf: 'Start: Wörter zeigen',
      waehrend: 'Schau dir die Wörter gut an!',
      abrufen: 'Die Wörter sind weg. Welche fallen dir noch ein? Tipp jedes Wort einzeln ein und drück Enter (oder „Eingeben“).',
      eingabeLabel: 'Ein Wort, an das du dich erinnerst',
      dazuKnopf: 'Eingeben',
      fertigKnopf: 'Fertig, mehr fallen mir nicht ein',
      schonDa: '„{wort}“ hast du schon.',
      nichtDabei: 'nicht dabei',
      // aus den Inhalten:
      ergebnis: 'Du hast {anzahl} von 10 abgerufen. Merk dir dieses Experiment, wir kommen auf Seite 9 darauf zurück!',
    },

    {
      typ: 'fallakte',
      punkte: [
        'Ohne Wiederholung ist vieles nach einem Tag schon wieder weg. Das zeigt die **Vergessenskurve**.',
        'Am stärksten hilft **Abrufen**: Aus dem Kopf holen wirkt viel besser als nochmal lesen. Genau das hast du eben gemacht.',
        '**Verteilt wiederholen** (nach 1 Tag, 1 Woche, 1 Monat) und **ausreichend schlafen** (in deinem Alter etwa 9–11 Stunden) machen Erinnerungen stabil.',
      ],
    },

    {
      typ: 'uebung',
      format: 'vergessenskurve',
      id: 'kurve',
      titel: 'Interaktive Vergessenskurve',
      // ENTWURF: Anleitung, Achsen und Rückmeldung
      auftrag: 'Die Kurve zeigt, wie viel von etwas Neuem in deinem Kopf bleibt. Setz Wiederholungs-Punkte an Tag 1, Tag 7 und Tag 30 und schau, was mit der Kurve passiert.',
      tage: [1, 7, 30],
      knopfText: 'Wiederholen an Tag {tag}',
      achseOben: 'So viel weißt du noch',
      achseViel: 'viel',
      achseWenig: 'wenig',
      achseTag: 'Tag',
      heute: 'heute',
      legendeMit: 'mit deinen Wiederholungen',
      legendeOhne: 'ohne Wiederholen',
      allesGesetzt: 'Siehst du? Nach jeder Wiederholung fällt die Kurve langsamer ab. Dein Gehirn merkt: Das brauche ich öfter!',
      // aus den Inhalten:
      hinweis: 'Vereinfachte Darstellung, keine genauen Messwerte.',

      zusatzfrage: {
        frage: 'Was ist besser: 5-mal am Sonntag oder je 1-mal an 5 Tagen?',
        optionen: [
          {
            text: '5-mal am Sonntag',
            // ENTWURF
            erklaerung: 'Fühlt sich fleißig an. Aber beim zweiten bis fünften Mal ist alles noch frisch im Kopf, dein Gehirn muss kaum suchen. Danach fällt die Kurve wieder steil ab.',
          },
          {
            text: 'Je 1-mal an 5 Tagen',
            richtig: true,
            // ENTWURF
            erklaerung: 'Verteilt ist besser! Jedes Mal hast du schon ein bisschen vergessen und holst es wieder aus dem Kopf. Das zeigt deinem Gehirn: Das ist wichtig. So wird die Kurve jedes Mal flacher.',
          },
        ],
      },
    },

    {
      typ: 'uebung',
      format: 'abrufkarten',
      id: 'abrufkarten',
      titel: 'Abruf-Karten',
      // ENTWURF: Anleitung und Bedientexte
      auftrag: 'Drei Karten zum Inhalt dieser Seite. Überleg dir zuerst die Antwort im Kopf, dann dreh die Karte um.',
      vorneHinweis: 'Antippen zum Umdrehen',
      hintenHinweis: 'Antwort',
      frageHinweis: 'Frage',
      bewertungFrage: 'Hast du es gewusst?',
      bewertungen: { gewusst: 'gewusst', halb: 'halb', nicht: 'nicht gewusst' },
      karten: [
        { frage: 'Was hilft mehr als nochmal lesen?', antwort: 'Sich selbst abfragen (aus dem Kopf holen).' },
        { frage: 'Wann solltest du wiederholen?', antwort: 'Verteilt, z. B. nach 1 Tag, 1 Woche, 1 Monat.' },
        { frage: 'Was macht dein Gehirn im Schlaf?', antwort: 'Es sortiert und festigt das Gelernte.' },
      ],
      // ENTWURF
      fertigText: 'Gewusst: {gewusst} · halb: {halb} · nicht gewusst: {nicht}.',
      nochmalText: 'Karten, die noch nicht geklappt haben, kannst du gleich nochmal abrufen. Genau so trainierst du dein Gehirn.',
      nochmalKnopf: 'Diese Karten nochmal abrufen',
    },

    {
      typ: 'neugierige',
      text: 'Die Vergessenskurve geht auf Hermann Ebbinghaus zurück. Er lernte um 1880 tausende sinnlose Silben wie „BOK“ oder „DAX“ und prüfte an sich selbst, wie schnell er sie vergaß. Dinge, die einen Sinn ergeben, vergessen wir übrigens langsamer.',
    },

    {
      typ: 'reflexion',
      id: 'reflexion',
      // ENTWURF: Vorschläge für die freiwillige Notiz
      notizImpuls: 'Was hast du über dein Gedächtnis herausgefunden?',
      notizVorschlaege: ['Gemerkt habe ich mir vor allem …', 'Vergessen habe ich …', 'Beim nächsten Lernen wiederhole ich …'],
      frage: 'Wie lernst du für Tests meistens?',
      mehrfach: true,
      optionen: ['Nochmal lesen', 'Mich abfragen (lassen)', 'Am Abend davor alles auf einmal', 'Verteilt auf mehrere Tage'],
    },
  ],
};
