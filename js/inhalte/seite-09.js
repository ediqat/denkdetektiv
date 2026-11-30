/* =========================================================
   SEITE 9: Zusammenfassung & großes Quiz
   ---------------------------------------------------------
   Was du ändern darfst: alle Texte zwischen ' … '
   Nicht ändern: Namen links vom Doppelpunkt, "id"-Werte.
   Quiz: Bei jeder Frage ist genau eine Antwort "richtig: true".
   Die App mischt die Reihenfolge der Antworten selbst.
   Formatierung:  **fett**   _kursiv_
   Texte mit ENTWURF stammen nicht aus lernpfad-inhalte.md.
   ========================================================= */

export default {
  nr: 9,
  titel: 'Zusammenfassung & großes Quiz',

  bloecke: [
    {
      typ: 'einstieg',
      text: 'Du hast jetzt einige wichtige Werkzeuge kennengelernt. Zeit für einen Blick auf das große Ganze und für eine Prüfung, bei der du nicht nur antwortest, sondern auch einschätzt, wie sicher du dir bist. Echte Detektivarbeit!',
    },

    {
      typ: 'zyklus',
      titel: 'Der Detektiv-Zyklus',
      stationen: [
        { name: 'Planen', text: 'Ziel + Werkzeug' },
        { name: 'Lernen', text: 'ordnen, verknüpfen, abrufen' },
        { name: 'Copilot-Check', text: 'Bin ich auf einem guten Weg?' },
        { name: 'Rückblick', text: 'Was ändere ich?' },
      ],
      text: 'Nach dem Rückblick geht es wieder zurück zum Planen.', // ENTWURF
    },

    {
      typ: 'uebung',
      art: 'experiment',
      format: 'woerterzwei',
      id: 'woerter2',
      titel: 'Selbst-Experiment, Teil 2',
      auftrag: 'Erinnerst du dich an die 10 Wörter von Seite 3? Schreib alle auf, die dir noch einfallen.',
      // aus den Inhalten (weniger); gleich/mehr und ohneTeil1: ENTWURF
      weniger: 'Damals {damals}, heute {heute}. Und das, obwohl du sie nur einmal gesehen und einmal abgerufen hast. Hättest du sie zwischendurch nochmal abgerufen, wären es wohl mehr.',
      gleich: 'Damals {damals}, heute {heute}. Dein Gehirn hat sie gut festgehalten, obwohl du sie nur einmal gesehen und einmal abgerufen hast. Das Abrufen auf Seite 3 hat geholfen.',
      mehr: 'Damals {damals}, heute {heute}. Spannend! Manchmal fällt einem später mehr ein, weil das Gehirn im Hintergrund weitersucht. Auch das ist Abrufen.',
      ohneTeil1: 'Teil 1 dieses Experiments ist auf Seite 3. Mach ihn zuerst, dann kannst du hier vergleichen.',
    },

    {
      typ: 'uebung',
      format: 'quiz',
      id: 'quiz',
      titel: 'Großes Quiz mit Sicherheits-Check',
      auftrag: '8 Fragen. Vor jeder Antwort wählst du: „Ich bin mir sicher“ oder „Ich rate eher“.',
      texte: {
        sicherFrage: 'Wie sicher bist du dir?',
        sicher: 'Ich bin mir sicher',
        raten: 'Ich rate eher',
        zuerstSicher: 'Wähle zuerst, wie sicher du bist.', // ENTWURF
        auswertungKnopf: 'Zur Auswertung',
        punkteText: 'Fragen richtig', // ENTWURF
        sicherheitTitel: 'Wie gut hat deine Einschätzung gestimmt?', // ENTWURF
        // aus den Inhalten (mit Platzhaltern):
        sicherZahl: 'Bei {n} Fragen warst du dir sicher, {r} davon hattest du richtig.',
        treffsicher: 'Deine Einschätzung ist schon sehr treffsicher!',
        geratenRichtig: 'Bei {g} Fragen hast du geraten und lagst trotzdem richtig. Du weißt mehr, als du denkst!',
        // ENTWURF:
        sicherDaneben: 'Bei {f} warst du dir sicher und lagst trotzdem daneben. Genau diese Stellen lohnt es sich, nochmal anzuschauen.',
        nieSicher: 'Du warst dir bei keiner Frage sicher. Schau dir die Erklärungen in Ruhe an, dann wächst auch deine Sicherheit.',
        nochmalKnopf: 'Quiz nochmal machen',
      },
      // Richtige Antworten aus den Inhalten; falsche Antworten und Erklärungen: ENTWURF
      fragen: [
        {
          frage: 'Was ist Metakognition?',
          optionen: [
            { text: 'Denken über das eigene Denken und Lernen', richtig: true, erklaerung: '„Meta“ heißt „über“: Du schaust deinem eigenen Denken zu und steuerst es.' },
            { text: 'Wissen darüber, wie das Gehirn aufgebaut ist', erklaerung: 'Das ist Biologie. Bei Metakognition geht es darum, wie _du_ denkst und lernst.' },
            { text: 'Sich besonders viel auf einmal merken können', erklaerung: 'Ein gutes Gedächtnis ist etwas anderes. Metakognition hilft dir, dein Lernen zu planen und zu steuern.' },
            { text: 'Gut nachdenken, bevor man etwas sagt', erklaerung: 'Klingt ähnlich, ist aber nur Nachdenken. Metakognition heißt: über dein eigenes Denken nachdenken.' },
          ],
        },
        {
          frage: 'Was hilft am meisten gegen Vergessen?',
          optionen: [
            { text: 'Verteilt wiederholen und sich selbst abfragen', richtig: true, erklaerung: 'Aus dem Kopf holen, verteilt über mehrere Tage: So wird die Vergessenskurve flacher.' },
            { text: 'Kurz vor dem Test alles noch einmal genau durchlesen', erklaerung: 'Fühlt sich sicher an, weil alles vertraut wirkt. Danach fällt die Kurve aber schnell wieder ab.' },
            { text: 'Einmal sehr lange und gründlich lernen', erklaerung: 'Eine lange Runde ist besser als nichts, aber mehrere kurze, verteilte Runden halten länger.' },
            { text: 'Das Wichtigste bunt markieren und mehrmals lesen', erklaerung: 'Markieren hilft beim Ordnen, aber dein Gehirn muss dabei kaum etwas aus dem Kopf holen.' },
          ],
        },
        {
          frage: 'Für Geschichte ordnest du Ereignisse auf einem Zeitstrahl. Welches Werkzeug-Fach ist das?',
          optionen: [
            { text: 'Ordnen', richtig: true, erklaerung: 'Der Zeitstrahl macht die Reihenfolge sichtbar: Struktur ist Ordnen.' },
            { text: 'Verknüpfen', erklaerung: 'Verknüpfen hieße, ein Ereignis mit etwas zu vergleichen, das du schon kennst.' },
            { text: 'Abrufen', erklaerung: 'Abrufen wäre es, wenn du den Zeitstrahl ohne Buch aus dem Kopf zeichnest.' },
            { text: 'Wiederholen', erklaerung: 'Wiederholen ist kein eigenes Fach. Und ein Zeitstrahl ist mehr als Wiederholen.' },
          ],
        },
        {
          frage: 'Du stellst dir den Stromkreis wie einen Wasserkreislauf vor. Welches Fach ist das?',
          optionen: [
            { text: 'Verknüpfen', richtig: true, erklaerung: 'Du verbindest Neues (Strom) mit etwas Bekanntem (Wasser).' },
            { text: 'Ordnen', erklaerung: 'Ordnen hieße, den Stromkreis z. B. in einer Skizze oder Tabelle zu strukturieren.' },
            { text: 'Abrufen', erklaerung: 'Abrufen wäre es, wenn du ohne Buch erklärst, wie der Stromkreis funktioniert.' },
            { text: 'Nur Fantasie, kein Lernwerkzeug', erklaerung: 'Doch, Vergleiche sind ein starkes Lernwerkzeug: Sie hängen Neues an Bekanntes.' },
          ],
        },
        {
          frage: 'Welches ist ein Profi-Ziel?',
          optionen: [
            { text: '„Bis Freitag kann ich die drei Teile eines Vulkans ohne Zettel erklären.“', richtig: true, erklaerung: 'Was (Vulkan erklären), wie viel (drei Teile), wann (Freitag) und woran (ohne Zettel).' },
            { text: '„Heute lerne ich 30 Minuten lang voll konzentriert alle meine Englischvokabeln.“', erklaerung: 'Es fehlt das Woran: 30 Minuten sagen, wie lange du sitzt, aber nicht, was du danach kannst.' },
            { text: '„Ich will die ersten 16 Takte auf der Flöte dreimal hintereinander ohne Fehler spielen.“', erklaerung: 'Es fehlt das Wann: Bis wann willst du das können?' },
            { text: '„Bis zur Schularbeit am Montag will ich in Mathe viel besser und sicherer werden.“', erklaerung: 'Was genau und wie viel? „Besser und sicherer“ kann man so nicht überprüfen.' },
          ],
        },
        {
          frage: 'Du lernst und merkst: „Das verstehe ich nicht.“ Was ist der beste erste Schritt?',
          optionen: [
            { text: 'Herausfinden, wo genau es hakt', richtig: true, erklaerung: 'Erst die Lücke finden, dann gezielt handeln. Das ist der Copilot-Check.' },
            { text: 'Sofort jemanden fragen, der es erklärt', erklaerung: 'Hilfe holen ist gut, aber zuerst solltest du wissen, _was_ genau du fragen willst.' },
            { text: 'Das ganze Kapitel noch einmal von vorne lesen', erklaerung: 'Kostet viel Zeit. Wenn du weißt, wo es hakt, reicht oft eine Stelle.' },
            { text: 'Eine lange Pause machen und morgen weiterlernen', erklaerung: 'Eine kurze Pause kann helfen, aber die Lücke ist morgen immer noch da.' },
          ],
        },
        {
          frage: 'Was ist ein Wachstums-Satz?',
          optionen: [
            { text: '„Ich kann das noch nicht. Was fehlt mir?“', richtig: true, erklaerung: 'Das „noch“ und die Frage öffnen die Tür zum nächsten Schritt.' },
            { text: '„Ich bin halt ein Mathe-Ass.“', erklaerung: 'Klingt positiv, ist aber auch ein fester Satz: Als ob man es nicht lernen müsste. Was passiert, wenn es einmal schwer wird?' },
            { text: '„Das schaffe ich schon irgendwie.“', erklaerung: 'Mutig, aber ohne Plan. Ein Wachstums-Satz fragt, was dir noch fehlt.' },
            { text: '„Für Mathe braucht man eben Talent.“', erklaerung: 'Das ist ein Stopp-Satz: Fähigkeiten kann man trainieren.' },
          ],
        },
        {
          frage: 'Was gehört in den Rückblick nach dem Lernen?',
          optionen: [
            { text: 'Was lief gut, was ändere ich nächstes Mal?', richtig: true, erklaerung: 'Genau aus diesen zwei Fragen wird dein nächster, besserer Plan.' },
            { text: 'Was ich alles noch nicht kann', erklaerung: 'Gehört dazu, ist aber nur die halbe Sache. Was gut lief, willst du wiederholen.' },
            { text: 'Wie lange ich gelernt habe', erklaerung: 'Die Zeit sagt wenig darüber, wie gut du gelernt hast.' },
            { text: 'Welche Note ich wohl bekomme', erklaerung: 'Darauf hast du im Rückblick keinen Einfluss mehr. Wichtiger ist, was du beim nächsten Mal anders machst.' },
          ],
        },
      ],
    },

    {
      typ: 'uebung',
      format: 'faktencheck',
      id: 'faktencheck',
      modus: 'nachher',
      titel: 'Faktencheck: Was hast du dazugelernt?', // ENTWURF
      // ENTWURF
      auftrag: 'Dieselben Aussagen wie in Fallakte 1. Was denkst du jetzt?',
      knopf: 'Auflösen und vergleichen',
      mehr: 'Du hast dazugelernt! Am Anfang hattest du **{damals} von {alle}** richtig, jetzt sind es **{jetzt}**.',
      alles: 'Alle **{alle}** richtig, am Anfang und jetzt. Da hast du schon viel gewusst!',
      gleich: 'Am Anfang: **{damals} von {alle}** richtig, jetzt: **{jetzt}**. Schau bei den Aussagen mit ✗ oder ? noch einmal nach.',
      ohneVorher: 'Du hast **{jetzt} von {alle}** richtig. Den Faktencheck in Fallakte 1 hast du nicht gemacht, darum gibt es keinen Vergleich.',
    },

    {
      typ: 'uebung',
      format: 'ausweisrueckblick',
      id: 'ausweisrueckblick',
      titel: 'Rückblick auf deinen Ausweis',
      frage: 'Auf Seite 1 hast du dir bei ‚Wie gut kennst du dein Lernen?‘ eine {wert} gegeben. Wie würdest du dich jetzt einschätzen?',
      frageOhne: 'Wie gut kennst du dein Lernen jetzt? Auf Seite 1 kannst du dir auch noch einen Ausweis anlegen.', // ENTWURF
    },

    {
      typ: 'uebersicht',
      titel: 'Fortschrittsübersicht',
    },

    {
      typ: 'reflexion',
      id: 'reflexion',
      // ENTWURF: Vorschläge für die freiwillige Notiz
      notizVorschlaege: ['Über mein Lernen weiß ich jetzt …', 'Überrascht hat mich …', 'Als Erstes probiere ich …'],
      frage: 'Welche Idee aus dem Lernpfad willst du als Erstes ausprobieren?',
      // ENTWURF: Auswahl aus den Werkzeugen der Seiten 3–8
      optionen: [
        'Mich selbst abfragen',
        'Verteilt wiederholen',
        'Mindmap oder Zeitstrahl',
        'Eine Eselsbrücke bauen',
        'Ein Ziel nach WaWi-WaWo',
        'Copilot-Check zwischendurch',
        'Handy weg beim Lernen',
        '„Noch nicht“ statt „nicht“ sagen',
        'Der Flow-Kompass',
      ],
      notizImpuls: 'Was ist das Wichtigste, das du über dein Lernen herausgefunden hast?',
    },
  ],
};
