/* =========================================================
   SEITE 7: Fehler sind Hinweise
   ---------------------------------------------------------
   Was du ändern darfst: alle Texte zwischen ' … '
   Nicht ändern: Namen links vom Doppelpunkt, "id"-Werte,
   die Schubladen-Kennungen (wachstum, stopp).
   Wörter markieren: Die Lösung steht in [eckigen Klammern].
   Formatierung:  **fett**   _kursiv_
   Texte mit ENTWURF stammen nicht aus lernpfad-inhalte.md.
   ========================================================= */

export default {
  nr: 7,
  titel: 'Fehler sind Hinweise',

  bloecke: [
    {
      typ: 'einstieg',
      text: 'Gute Detektive und Detektivinnen lieben Spuren. Und ein Fehler ist eine Spur! Er zeigt dir genau, was dir noch fehlt. Wer einen Fehler untersucht, weiß danach mehr als vorher. Wer ihn nur bereut, weiß gleich viel und fühlt sich schlechter.',
    },

    {
      typ: 'fallakte',
      punkte: [
        '**Stopp-Satz:** „Ich kann das nicht.“ Damit ist das Lernen zu Ende.',
        '**Wachstums-Satz:** „Ich kann das _noch_ nicht. Was fehlt mir?“ Damit geht eine Tür auf.',
        '**Rückblick-Frage nach jedem Fehler:** Was genau ist passiert, und was mache ich nächstes Mal anders?',
      ],
    },

    {
      typ: 'uebung',
      format: 'markieren',
      id: 'markieren',
      titel: 'Wörter markieren',
      auftrag: 'Markiere in jedem Satz das Wort oder die Wörter, die eine Tür zusperren. Tipp die Wörter an.',
      absaetze: [
        { text: '„Ich bin eben [schlecht] in Mathe.“' },
        { text: '„Das schaffe ich [nie].“' },
        { text: '„Schon wieder falsch. Ich [gebe auf].“' },
        { text: '„Die anderen sind halt [einfach klüger].“' },
      ],
      // ENTWURF: kurze Erklärungen zu jeder gesperrten Tür
      spuren: [
        { name: 'schlecht', erklaerung: 'klingt, als wäre das für immer so.' },
        { name: 'nie', erklaerung: 'schließt jede Chance aus, auch für später.' },
        { name: 'gebe auf', erklaerung: 'beendet das Lernen, bevor du die Spur untersucht hast.' },
        { name: 'einfach klüger', erklaerung: 'vergleicht dich mit anderen, statt zu fragen, was dir noch fehlt.' },
      ],
      pruefenKnopf: 'Prüfen',
      alleText: 'Alle gesperrten Türen gefunden!', // ENTWURF
      teilText: 'Du hast {gefunden} von {alle} Türen gefunden. Such weiter!', // ENTWURF
      loesungText: 'Hier sind alle gesperrten Türen.', // ENTWURF
      danebenText: 'Grau durchgestrichene Wörter sperren keine Tür zu.', // ENTWURF
      nachher: {
        // ENTWURF: Meta schreibt den ersten Satz um
        meta: 'Ich mach den ersten Satz zum Wachstums-Satz: „Mathe fällt mir _noch_ schwer. Was fehlt mir genau?“',
        anleitung: 'Probier die anderen selbst, wenn du magst (freiwillig).',
        label: 'Wachstums-Satz für',
        umschreiben: ['Das schaffe ich nie.', 'Schon wieder falsch. Ich gebe auf.', 'Die anderen sind halt einfach klüger.'],
      },
    },

    {
      typ: 'uebung',
      format: 'zuordnen',
      id: 'schubladen',
      titel: 'Zwei Schubladen',
      auftrag: 'Sortiere die Sätze: Stopp oder Wachstum?', // ENTWURF
      bedienung: 'Zieh jeden Satz in die passende Schublade. Oder: Satz antippen, dann die Schublade antippen.', // ENTWURF
      faecher: [
        { id: 'stopp', name: '🚫 Stopp' },
        { id: 'wachstum', name: '🌱 Wachstum' },
      ],
      // ENTWURF: Erklärungen und Tipps
      karten: [
        {
          text: '„Das war zu schwer für mich. Was fehlt mir noch?“',
          fach: 'wachstum',
          erklaerung: 'Die Frage „Was fehlt mir noch?“ öffnet die Tür.',
          tipp: 'Lies den zweiten Satz genau: Da wird nach dem nächsten Schritt gefragt.',
        },
        {
          text: '„Ich kann das einfach nicht.“',
          fach: 'stopp',
          erklaerung: 'Ohne „noch“ ist hier das Lernen zu Ende.',
          tipp: 'Fehlt hier ein „noch“? Geht danach eine Tür auf?',
        },
        {
          text: '„Diesmal hat meine Lernmethode nicht gepasst. Nächstes Mal frage ich mich selbst ab.“',
          fach: 'wachstum',
          erklaerung: 'Der Fehler wird untersucht, und es gibt einen Plan fürs nächste Mal.',
          tipp: 'Hier steht schon, was beim nächsten Mal anders wird.',
        },
        {
          text: '„Aha, genau das habe ich übersehen!“',
          fach: 'wachstum',
          erklaerung: 'Der Fehler wird zur Spur: Jetzt ist klar, was fehlt.',
          tipp: 'Wer „Aha!“ sagt, hat gerade etwas herausgefunden.',
        },
        {
          text: '„Bevor ich einen Fehler mache, probiere ich es lieber gar nicht.“',
          fach: 'stopp',
          erklaerung: 'Wer es gar nicht probiert, kann auch nichts Neues lernen.',
          tipp: 'Wird hier etwas ausprobiert, oder bleibt die Tür zu?',
        },
      ],
      fertigText: 'Alles einsortiert! Wachstums-Sätze erkennst du daran, dass es danach weitergeht.', // ENTWURF
    },

    {
      typ: 'extra',
      titel: 'Extra-Akte: Wenn dir vieles leichtfällt',
      absaetze: [
        'Manche Kinder mussten anfangs in der Schule kaum lernen. Sie haben etwas einmal gehört und konnten es schon. Das klingt toll, hat aber einen Haken: Sie hatten nie Gelegenheit, Lernwerkzeuge zu üben. Wenn es dann einmal richtig schwierig wird, denken sie: „Ich bin doch nicht so gut.“ Das stimmt aber nicht! Wenn du dich anstrengen musst, heißt das nur: Endlich hast du eine Aufgabe gefunden, an der du wachsen kannst.',
        'Manche Kinder probieren schwierige Aufgaben lieber gar nicht erst, weil sie Angst vor Fehlern haben. Das ist verständlich, aber so lernt man nichts Neues. Besser ist es, klein anzufangen und sich zu trauen. Jeder Fehler zeigt dir, was du als Nächstes üben kannst.',
      ],
    },

    {
      typ: 'neugierige',
      text: 'Die Psychologin Carol Dweck nennt die Haltung „Fähigkeiten sind trainierbar“ ein Growth Mindset. Die Forschung dazu ist nicht ganz einheitlich, aber eines ist klar: Wer Fehler untersucht, lernt aus ihnen.',
    },

    {
      typ: 'reflexion',
      id: 'reflexion',
      // ENTWURF: Vorschläge für die freiwillige Notiz
      notizVorschlaege: ['Mein Fehler war …', 'Daran habe ich gemerkt …', 'Nächstes Mal mache ich …'],
      frage: 'Was machst du meistens nach einem Fehler?',
      optionen: ['Mich ärgern', 'Aufgeben', 'Nachschauen, was falsch war', 'Kommt drauf an'],
      notizImpuls: 'Was hat dir ein Fehler zuletzt verraten?',
    },
  ],
};
