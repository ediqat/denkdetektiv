/* =========================================================
   SEITE 1: Willkommen in der Agentur
   ---------------------------------------------------------
   Was du ändern darfst:
   - alle Texte zwischen den Anführungszeichen ' … '
   - die Reihenfolge der Blöcke in "bloecke"
   Was du nicht ändern solltest:
   - die Namen links vom Doppelpunkt (typ, id, text …)
   - "id"-Werte, sonst gehen gespeicherte Antworten verloren

   Formatierung:  **fett**   _kursiv_
   Ein Apostroph im Text bitte als ’ schreiben (nicht ').
   Texte mit dem Vermerk ENTWURF stammen nicht aus
   inhalte/lernpfad-inhalte.md und sollten geprüft werden.
   ========================================================= */

export default {
  nr: 1,
  titel: 'Willkommen in der Agentur',

  bloecke: [
    {
      typ: 'einstieg',
      text: 'Hallo und willkommen in der Denkdetektiv-Agentur! Ich bin Agentin Meta. Unsere Agentur löst einen ganz besonderen Fall: den Fall deines eigenen Gehirns. Du findest heraus, wie du am besten lernst, und baust dir Werkzeuge, die dir bei jedem Projekt helfen. Bereit für deinen Detektiv-Ausweis?',
    },

    {
      typ: 'infokarten',
      titel: 'So funktioniert’s',
      karten: [
        { bild: 'img/symbole/akten.svg', text: '12 Fallakten, die du nacheinander öffnest. Dein Fortschritt wird gespeichert.' },
        { bild: 'img/symbole/lupe.svg', text: 'Bei jeder Akte gibt es etwas zu tun, zu entdecken und zu notieren.' },
        { bild: 'img/symbole/schloss.svg', text: 'Am Ende wartet das Meister*innen-Rätsel, und dein eigenes Projekt-Logbuch wird freigeschaltet.' },
      ],
    },

    {
      typ: 'uebung',
      format: 'ausweis',
      id: 'ausweis',
      titel: 'Detektiv-Ausweis anlegen',
      nameFrage: 'Dein Detektiv-Name',
      nameZusatz: '(darf auch ein Spitzname oder erfunden sein)',
      // ENTWURF: Würfel-Knopf für alle, die nicht tippen wollen. Liste darf erweitert werden.
      namenWuerfeln: '🎲 Namen würfeln',
      namenTeil1: ['Kluge', 'Flinke', 'Stille', 'Schlaue', 'Wache', 'Mutige', 'Neugierige', 'Listige'],
      namenTeil2: ['Eule', 'Lupe', 'Füchsin', 'Spürnase', 'Katze', 'Elster', 'Libelle', 'Spur'],
      skalaFrage: 'Wie gut kennst du dein eigenes Lernen? Schätze deinen aktuellen Wissensstand ein und schieb den Regler dorthin.',
      skalaLinks: '1 = kaum',      // ENTWURF
      skalaRechts: '10 = sehr gut', // ENTWURF
      knopf: 'Ausweis ausstellen',
      // ENTWURF: Texte rund um die fertige Ausweis-Karte
      ohneName: 'Geheimagent*in',
      ausweisKopf: 'Detektiv-Ausweis',
      ausweisAgentur: 'Denkdetektiv-Agentur',
      ausgestelltAm: 'Ausgestellt am {datum}',
      einschaetzungZeile: 'Mein Lernen kenne ich: {wert} von 10',
      fertigText: 'Willkommen in der Agentur! Dein Ausweis ist ausgestellt. Deine Einschätzung von {wert} hebe ich gut auf. Auf Seite 9 schauen wir wieder darauf.',
      aendernKnopf: 'Ausweis ändern',
    },

    {
      typ: 'uebung',
      format: 'faktencheck',
      id: 'faktencheck',
      modus: 'vorher',
      titel: 'Faktencheck: Was weißt du schon?', // ENTWURF
      // ENTWURF: Die Aussagen stehen in faktencheck.js
      auftrag: 'Das ist kein Test. Kreuz an, was du jetzt denkst. „Weiß ich noch nicht“ ist völlig in Ordnung. Die Auflösung bekommst du in Fallakte 9.',
      knopf: 'Antworten speichern',
      fertigText: 'Notiert! Ich verrate noch nichts. In Fallakte 9 schauen wir, was du dazugelernt hast.',
    },

    {
      typ: 'uebung',
      format: 'fragebogen',
      id: 'staerke',
      titel: 'Deine Stärke: Wie bist du so gut geworden?', // ENTWURF
      // ENTWURF: alle Fragen und Antworten
      auftrag: 'Denk an eine Sache, die du richtig gut kannst. Kreuz dann an, was auf dich zutrifft. Du kannst immer mehrere Antworten wählen.',
      teile: [
        {
          fragen: [
            { id: 'sache', art: 'text', frage: 'Was kannst du richtig gut?', hinweis: 'z. B. einen Sport, ein Instrument, Zeichnen oder Basteln, ein Spiel, ein Schulfach' },
            { id: 'start', frage: 'Wie hat es angefangen?', optionen: ['Ich war neugierig', 'Jemand hat es mir gezeigt', 'Freund*innen haben es auch gemacht', 'Ich habe es einfach ausprobiert', 'In einem Kurs oder Verein'] },
            { id: 'oft', frage: 'Wie oft hast du es gemacht?', optionen: ['Fast jeden Tag', 'Mehrmals pro Woche', 'Einmal pro Woche', 'Zeitweise sehr viel', 'Schon über Jahre', 'Selten', 'Fast nie'] },
            { id: 'hilfe', frage: 'Was hat dir geholfen, besser zu werden?', optionen: ['Viel üben', 'Vorbilder oder Videos anschauen', 'Tipps und Rückmeldungen', 'In kleinen Schritten vorgehen', 'Schwierige Stellen extra üben', 'Gemeinsam mit anderen'] },
            { id: 'fehler', frage: 'Was machst du, wenn etwas nicht klappt?', optionen: ['Noch einmal probieren', 'Langsamer machen', 'Etwas anders machen', 'Jemanden fragen', 'Pause machen und später weitermachen'] },
            { id: 'warum', frage: 'Warum bist du drangeblieben?', optionen: ['Es macht mir Spaß', 'Ich sehe, dass ich besser werde', 'Ich habe ein Ziel', 'Andere freuen sich mit mir', 'Ich will es unbedingt können'] },
          ],
        },
      ],
      mindestens: 4,
      knopf: 'Meine Erfolgsspuren zeigen',
      zusammen: [
        { id: 'sache', titel: 'Das kann ich gut' },
        { id: 'start', titel: 'Anfang' },
        { id: 'oft', titel: 'So oft' },
        { id: 'hilfe', titel: 'Das hat geholfen' },
        { id: 'fehler', titel: 'Wenn es hakt' },
        { id: 'warum', titel: 'Darum bleibe ich dran' },
      ],
      fertigText: 'Das sind deine Erfolgsspuren. Vieles davon funktioniert auch beim Lernen für die Schule. Welche Spur willst du dort ausprobieren?',
    },

    {
      typ: 'hinweis',
      titel: 'Für wen ist das?',
      text: 'Für neugierige Köpfe von 10 bis 14 Jahren (5.–8. Schulstufe). Gedacht als Enrichment-Angebot in der Schule, im Pluskurs oder zu Hause. Dauer: ca. 10–15 Minuten pro Fallakte, in beliebig vielen Etappen.',
    },

    {
      typ: 'hinweis',
      art: 'leise',
      titel: 'Hinweis für Erwachsene',
      text: 'Alle Eingaben bleiben auf diesem Gerät. Es gibt kein Konto und keine Datenübertragung.',
    },
  ],
};
