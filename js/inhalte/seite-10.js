/* =========================================================
   SEITE 10: Meister*innen-Rätsel – Der Fall Leo
   ---------------------------------------------------------
   Was du ändern darfst: alle Texte zwischen ' … '
   Nicht ändern: Namen links vom Doppelpunkt, "id"-Werte,
   die Fach-Kennungen (planen, werkzeug, copilot …).
   Formatierung:  **fett**   _kursiv_
   Texte mit ENTWURF stammen nicht aus lernpfad-inhalte.md.
   ========================================================= */

export default {
  nr: 10,
  titel: 'Meister*innen-Rätsel – Der Fall Leo',

  bloecke: [
    {
      typ: 'einstieg',
      text: 'Jetzt wird’s ernst. Leo hat für seine Mathe-Schularbeit viel Zeit investiert und trotzdem nur ein Genügend bekommen. Er versteht die Welt nicht mehr. Hier ist sein Lerntagebuch. Findest du heraus, was schiefgelaufen ist?',
    },

    {
      typ: 'uebung',
      format: 'anpinnen',
      id: 'spurensuche',
      kicker: 'Beweisstück: Leos Lerntagebuch',
      titel: 'Schritt 1: Spuren sichern',
      auftrag: 'Pinne jeden Fehler an die Stelle im Tagebuch, an der er passiert.', // ENTWURF
      bedienung: 'Fehler antippen, dann die unterstrichene Stelle antippen. Oder den Fehler auf die Stelle ziehen.', // ENTWURF
      zuerstWaehlen: 'Tipp zuerst oben einen Fehler an.', // ENTWURF
      // [kennung:Textstelle] ist eine Stelle, an die der Fehler mit dieser Kennung gehört
      tagebuch: [
        { titel: 'Montag:', text: 'Schularbeit ist erst am Freitag. Hab mit Freunden gezockt, [plan:geht sich schon aus].' },
        { titel: 'Dienstag:', text: 'Wollte lernen, aber das [ablenkung:Handy lag neben dem Heft]. Nach einer Stunde hatte ich zwei Aufgaben.' },
        { titel: 'Mittwoch:', text: 'Hab das Kapitel über Brüche dreimal durchgelesen. [illusion:Kam mir alles bekannt vor, also kann ich’s].' },
        { titel: 'Donnerstag:', text: 'Am Abend wollte ich [portion:ALLES nochmal machen], [schlaf:bis 23 Uhr]. Bei einer Übungsaufgabe kam was anderes raus als im Lösungsheft. Egal, [stopp:Brüche sind eh nicht mein Ding].' },
        { titel: 'Freitag:', text: 'Bei der Schularbeit war ich voll müde. Die Textaufgaben waren ganz anders als im Buch.' },
      ],
      // ENTWURF: Namen, Erklärungen und Tipps
      fehler: [
        { id: 'plan', name: 'Kein Plan, kein Ziel', erklaerung: 'Leo legt weder fest, was er lernt, noch wann.', tipp: 'Wo schiebt Leo das Lernen einfach weg?' },
        { id: 'ablenkung', name: 'Ablenkung nicht weggeräumt', erklaerung: 'Das Handy zieht Aufmerksamkeit ab.', tipp: 'Wo liegt etwas, das beim Lernen stört?' },
        { id: 'illusion', name: 'Illusion des Wissens', erklaerung: 'Bekannt ist nicht dasselbe wie gekonnt.', tipp: 'Wo glaubt Leo, etwas zu können, ohne es auszuprobieren?' },
        { id: 'portion', name: 'Zu große Portion', erklaerung: 'Alles an einem Abend ist zu viel. Besser auf mehrere Tage verteilen.', tipp: 'Wo nimmt sich Leo zu viel auf einmal vor?' },
        { id: 'schlaf', name: 'Zu wenig Schlaf', erklaerung: 'Im Schlaf festigt sich das Gelernte, und ausgeschlafen denkt es sich leichter.', tipp: 'Wo geht Leos Schlaf verloren?' },
        { id: 'stopp', name: 'Stopp-Satz', erklaerung: 'Statt den Fehler zu untersuchen, gibt Leo auf.', tipp: 'Wo sagt Leo einen Satz, mit dem das Lernen zu Ende ist?' },
      ],
      fertigText: 'Alle Spuren gesichert! Weiter mit Schritt 2.', // ENTWURF
    },

    {
      typ: 'uebung',
      format: 'zuordnen',
      id: 'benennen',
      titel: 'Schritt 2: Fehler benennen',
      auftrag: 'Ordne jede Spur dem passenden Begriff zu. Mehrere Zuordnungen können stimmen.',
      bedienung: 'Zieh jede Spur zu einem Begriff. Oder: Spur antippen, dann den Begriff antippen.', // ENTWURF
      faecher: [
        { id: 'planen', name: 'Planen', erklaerung: 'Vor dem Lernen: ein Ziel setzen und einteilen, wann du was machst.' },
        { id: 'werkzeug', name: 'Werkzeug', erklaerung: 'Wie du lernst: ordnen, verknüpfen oder abrufen.' },
        { id: 'copilot', name: 'Copilot-Check', erklaerung: 'Während des Lernens prüfen: Verstehe ich das wirklich? Wo hakt es?' },
        { id: 'konzentration', name: 'Konzentration', erklaerung: 'Bei der Sache bleiben und Ablenkungen wegräumen.' },
        { id: 'rueckblick', name: 'Rückblick', erklaerung: 'Nach dem Lernen oder nach einem Fehler: Was ist passiert, was mache ich anders?' },
      ],
      // ENTWURF: welche Begriffe als sinnvoll gelten und warum
      karten: [
        {
          text: '„geht sich schon aus“',
          fach: ['planen'],
          erklaerung: { planen: 'Leo hat kein Ziel und keinen Plan, wann er was lernt.' },
          tipp: 'Leo verschiebt das Lernen einfach. Was fehlt ihm vorher?',
        },
        {
          text: '„Handy lag neben dem Heft“',
          fach: ['konzentration', 'planen'],
          erklaerung: {
            konzentration: 'Das Handy lenkt ab, jede Unterbrechung kostet Zeit.',
            planen: 'Auch richtig: „Ablenkung weg“ gehört schon in den Plan vor dem Lernen.',
          },
          tipp: 'Was macht ein Handy neben dem Heft mit deiner Aufmerksamkeit?',
        },
        {
          text: '„dreimal durchgelesen … also kann ich’s“',
          fach: ['werkzeug', 'copilot'],
          erklaerung: {
            werkzeug: 'Lesen allein ist ein schwaches Werkzeug. Abrufen wäre besser gewesen.',
            copilot: 'Auch richtig: Leo hat nicht geprüft, ob er es wirklich kann. Das ist die Illusion des Wissens.',
          },
          tipp: 'Wie hat Leo gelernt, und hat er geprüft, ob er es wirklich kann?',
        },
        {
          text: '„ALLES nochmal, bis 23 Uhr“',
          fach: ['planen'],
          erklaerung: { planen: 'Alles auf einmal statt verteilt, und zu wenig Schlaf. Ein guter Plan verteilt das Lernen.' },
          tipp: 'Wann und wie lange lernt Leo? Was hätte er vorher anders einteilen können?',
        },
        {
          text: '„Brüche sind eh nicht mein Ding“',
          fach: ['rueckblick', 'copilot'],
          erklaerung: {
            rueckblick: 'Statt den Fehler zu untersuchen, sagt Leo einen Stopp-Satz.',
            copilot: 'Auch richtig: Der Copilot hätte gefragt, wo genau es hakt.',
          },
          tipp: 'Leo hat einen Fehler entdeckt und winkt ab. In welchem Bereich schaut man sich Fehler an und fragt: Was ist passiert?',
        },
      ],
      fertigText: 'Alle Spuren benannt. Jetzt weißt du, was schiefgelaufen ist. Zeit, den Fall zu lösen!', // ENTWURF
    },

    {
      typ: 'uebung',
      format: 'leoplan',
      id: 'wochenplan',
      titel: 'Schritt 3: Fall lösen',
      // ENTWURF: alle Texte, Karten und Bereiche dieser Übung
      auftrag: 'Bau Leo einen besseren Plan von Montag bis Donnerstag. Die Schularbeit ist am Freitag. Manche Karten gehören an einen bestimmten Tag, andere passen an jeden Tag. Leg auf jeden Tag mindestens eine Karte. Kreuz dann an, in welchen Bereich jede Karte fällt. Vorsicht: Manche Karten sind Leos alte Fehler.',
      bedienung: 'Karte antippen, dann den Tag antippen. Oder die Karte auf einen Tag ziehen.',
      tage: ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag'],
      kartenTitel: 'Karten zur Auswahl',
      planTitel: 'Leos neuer Plan',
      falscherTag: 'Passt hier nicht.',
      bereichFrage: 'In welchen Bereich fällt das?',
      checkTitel: 'Das steckt schon in deinem Plan',
      bereiche: [
        { id: 'planen', name: 'Planen', erklaerung: 'Ziel setzen und Lernen einteilen.' },
        { id: 'werkzeug', name: 'Werkzeug', erklaerung: 'Ordnen, verknüpfen oder abrufen.' },
        { id: 'copilot', name: 'Copilot-Check', erklaerung: 'Prüfen, was klappt und wo es hakt.' },
        { id: 'konzentration', name: 'Konzentration', erklaerung: 'Bei der Sache bleiben.' },
        { id: 'schlaf', name: 'Schlaf & Pausen', erklaerung: 'Erholen, damit das Gelernte bleibt.' },
      ],
      karten: [
        { id: 'ziel', tage: ['Montag'], tagTipp: 'Ein Ziel braucht Leo gleich am Anfang.', text: 'Ziel aufschreiben: Bis Donnerstag löse ich 10 Bruchaufgaben ohne Hilfe.', bereich: ['planen'], tipp: 'Hier wird festgelegt, wohin es gehen soll.' },
        { id: 'teilen', tage: ['Montag'], tagTipp: 'Eingeteilt wird, bevor das Lernen losgeht.', text: 'Den Stoff in vier kleine Teile für vier Tage aufteilen', bereich: ['planen'], tipp: 'Hier wird eingeteilt, wann was drankommt.' },
        { id: 'ordnen', tage: ['Montag'], tagTipp: 'Die Übersicht kommt an den Anfang, damit Leo danach damit üben kann.', text: 'Eine Übersicht zeichnen: Welche Rechenart geht wie?', bereich: ['werkzeug'], tipp: 'Das ist eine Art zu lernen: Struktur sichtbar machen.' },
        // Diese Karten passen an jeden Tag (kein „tage“):
        { id: 'abfragen', text: 'Aufgaben ohne Lösungsheft rechnen', bereich: ['werkzeug', 'copilot'], tipp: 'Leo holt Wissen aus dem Kopf und merkt dabei, was er kann.' },
        { id: 'haken', text: 'Anhalten und markieren: Welche Aufgaben kann ich noch nicht?', bereich: ['copilot'], tipp: 'Hier prüft Leo, wo es hakt.' },
        { id: 'fehler', text: 'Bei falschem Ergebnis den Lösungsweg vergleichen oder nachfragen', bereich: ['copilot'], tipp: 'Hier untersucht Leo, wo es hakt.' },
        { id: 'handy', text: 'Das Handy in ein anderes Zimmer legen', bereich: ['konzentration'], tipp: 'Was stört, kommt weg. Worum geht es dabei?' },
        { id: 'pause', text: '20 Minuten lernen, dann 5 Minuten Pause', bereich: ['schlaf', 'konzentration', 'planen'], tipp: 'Hier geht es ums Erholen und Dranbleiben.' },
        { id: 'wiederholen', tage: ['Dienstag', 'Mittwoch', 'Donnerstag'], tagTipp: 'Am Montag gibt es noch kein Gestern zum Wiederholen.', text: 'Zuerst aus dem Kopf wiederholen, was gestern dran war', bereich: ['werkzeug'], tipp: 'Leo holt Wissen aus dem Kopf und verteilt das Wiederholen über mehrere Tage.' },
        // Diese Karten gehören an den letzten Tag:
        { id: 'endcheck', tage: ['Donnerstag'], tagTipp: 'Ob Leo alles kann, prüft er am Schluss, am Tag vor der Schularbeit.', text: 'Abschluss-Check: gemischte Aufgaben, auch Textaufgaben, ohne Lösungen rechnen und erst danach vergleichen. Kann ich alles?', bereich: ['copilot', 'werkzeug'], tipp: 'Leo prüft wie in der echten Schularbeit, ob er wirklich alles kann.' },
        { id: 'frueh', tage: ['Donnerstag'], tagTipp: 'Besonders wichtig ist die Nacht vor der Schularbeit.', text: 'Am Abend vor der Schularbeit früh schlafen gehen', bereich: ['schlaf'], tipp: 'Hier geht es ums Erholen.' },
        { id: 'nacht', text: 'Alles auf einmal bis spät in die Nacht lernen', fehler: 'Das war Leos Fehler: zu große Portion und zu wenig Schlaf.' },
        { id: 'lesen', text: 'Das Kapitel nur noch einmal durchlesen', fehler: 'Das erzeugt die Illusion des Wissens. Besser ist abrufen.' },
        { id: 'nebenbei', text: 'Mit dem Handy neben dem Heft lernen', fehler: 'Das war Leos Fehler: Die Ablenkung liegt direkt daneben.' },
      ],
      mindestensBereiche: 4,
      bereitText: 'Dein Plan ist vollständig. Du kannst den Fall lösen.',
      knopf: 'Fall lösen',
      fertigText: 'Fall gelöst! Es gibt mehrere gute Pläne. Wichtig ist, dass du weißt, warum deiner besser ist.',
    },

    {
      typ: 'uebung',
      art: 'challenge',
      format: 'freitext',
      id: 'bonus',
      titel: 'Bonus-Frage',
      frage: 'Welcher von Leos Fehlern passiert dir selbst am ehesten, und was wäre dein Gegenmittel?',
    },

    {
      typ: 'urkunde',
      titel: 'Belohnung',
      // ENTWURF: Texte der Urkunde
      text: 'Abzeichen „Meisterdetektiv*in“ und eine Urkunde mit deinem Detektiv-Namen zum Ausdrucken.',
      gesperrt: 'Die Urkunde erscheint, sobald du alle drei Schritte geschafft hast.',
      agentur: 'Denkdetektiv-Agentur',
      ueberschrift: 'Urkunde',
      vorName: 'Hiermit wird',
      begruendung: 'zur **Meisterdetektiv*in** ernannt – für das Lösen des Falls Leo.',
      stempel: 'Fall gelöst',
      druckKnopf: '🖨 Urkunde drucken',
    },
  ],
};
