/* =========================================================
   SEITE 8: Motivation & Flow
   ---------------------------------------------------------
   Was du ändern darfst: alle Texte zwischen ' … '
   Nicht ändern: Namen links vom Doppelpunkt, "id"-Werte,
   die Zonen-Kennungen (langeweile, lern, stress).
   Der Flow-Kompass wird auch im Logbuch verwendet.
   Formatierung:  **fett**   _kursiv_
   Texte mit ENTWURF stammen nicht aus lernpfad-inhalte.md.
   ========================================================= */

export default {
  nr: 8,
  titel: 'Motivation & Flow',

  bloecke: [
    {
      typ: 'einstieg',
      text: 'Manchmal hat man einfach keine Lust. Das ist ganz normal! Aber Motivation ist nicht wie das Wetter, bei dem man nur abwarten kann, ob die Sonne kommt. Du kannst selbst etwas dafür tun: mit Neugier, mit kleinen Erfolgen und mit einem Grund, warum einem etwas wichtig ist.',
    },

    {
      typ: 'fallakte',
      punkte: [
        '**Neugier:** Was dich wirklich interessiert, hält länger an als Belohnung oder Druck. Kleine Belohnungen schaden trotzdem nicht.',
        '**Genau richtig schwer:** Am meisten lernst du bei Aufgaben, die du _noch_ nicht ganz allein kannst, aber mit Anstrengung oder ein bisschen Hilfe schaffst. Genau dort entsteht oft der **Flow**: Du bist so vertieft, dass du die Zeit vergisst.',
        '**Fortschritt sichtbar machen:** Wer sieht, was er schon geschafft hat, will weitermachen. Abhaken tut gut!',
        '**Fragen stellen:** Gute Fragen, auch knifflige, die über den Stoff hinausgehen, sind ein Zeichen von klugem Denken.',
      ],
    },

    {
      typ: 'uebung',
      format: 'batterie',
      id: 'batterie',
      titel: 'Motivations-Batterie',
      frage: 'Wie voll ist deine Lern-Batterie gerade?',
      reaktionen: [
        { bis: 3, text: 'Danke für deine Ehrlichkeit. Was wäre ein winziger erster Schritt?' },
        { bis: 7, text: 'Was könnte dir einen Extra-Schub geben?' },
        { bis: 10, text: 'Volle Kraft! Merk dir, was dich gerade so motiviert.' },
      ],
    },

    {
      typ: 'uebung',
      format: 'flowkompass',
      id: 'flowkompass',
      titel: 'Der Flow-Kompass',
      auftrag: 'Denk an eine Aufgabe, an der du gerade arbeitest, in der Schule oder in deiner Freizeit. Setz einen Punkt in die Zone, in der sie für dich gerade liegt. Agentin Meta antwortet mit einem passenden Tipp.',
      achseX: 'Das kann ich schon', // ENTWURF
      achseY: 'So schwer ist die Aufgabe', // ENTWURF
      zonen: {
        langeweile: {
          name: 'Langeweile-Zone',
          beschreibung: 'Kann ich schon, ganz ohne Nachdenken',
          gefuehl: 'Gähnen, Gedanken wandern ab',
          tipp: 'Mach es dir schwerer: Zeitlimit, Extra-Regel, schwierigere Variante suchen oder es jemandem erklären.',
        },
        lern: {
          name: 'Lernzone',
          beschreibung: 'Schaffe ich mit Anstrengung oder ein bisschen Hilfe',
          gefuehl: 'Gefordert, vertieft, die Zeit vergeht schnell',
          tipp: 'Genau richtig! Hier wächst dein Gehirn am meisten, und hier wartet der Flow.',
        },
        stress: {
          name: 'Stress-Zone',
          beschreibung: 'Schaffe ich noch nicht, auch nicht mit Hilfe',
          gefuehl: 'Kopf leer, Ärger, Aufgeben-Gedanken',
          tipp: 'Mach es kleiner: einen Teilschritt, ein Beispiel anschauen oder gezielt Hilfe holen.',
        },
      },
      unterText: 'Langeweile und Stress sind keine Schwächen. Sie sind Signale: Die Aufgabe passt gerade nicht zu dir. Und das kannst du ändern.',
    },

    {
      typ: 'uebung',
      art: 'challenge',
      format: 'fragebogen',
      id: 'warum',
      titel: 'Mein Warum',
      // ENTWURF: Auftrag, Beispiele, Fragen und Antworten
      auftrag: 'Vergleich zwei Fälle: Wo läuft das Lernen gerade gut, und wo ist es zäh? Schau dir zuerst die Beispiele an, wenn du magst.',
      beispiele: [
        { titel: 'Beispiel: Da läuft es gut', text: '**Mira lernt Gitarre.** Spaß macht ihr, dass sie schon ein ganzes Lied spielen kann. Es läuft gut, weil sie sich das Lied selbst ausgesucht hat und jeden Tag 10 Minuten übt.' },
        { titel: 'Beispiel: Da ist es zäh', text: '**Jonas lernt Englischvokabeln.** Er schiebt es vor sich her, weil die Liste so lang ist. Um in Schwung zu kommen, braucht er kleine Portionen (5 Wörter), jemanden, der ihn abfragt, und ein Häkchen für jede geschaffte Runde.' },
      ],
      teile: [
        {
          titel: '🌞 Da läuft es gerade gut',
          fragen: [
            { id: 'gut', art: 'text', frage: 'Was lernst oder übst du, wo es gut läuft?', platzhalter: 'z. B. Gitarre' },
            { id: 'spass', frage: 'Was macht dir dabei Spaß?', optionen: ['Etwas Neues entdecken', 'Sehen, dass ich besser werde', 'Etwas selbst machen', 'Knifflige Aufgaben', 'Mit anderen zusammen sein'] },
            { id: 'grund', frage: 'Warum läuft es gut?', optionen: ['Es interessiert mich', 'Ich habe es mir selbst ausgesucht', 'Es ist genau richtig schwer', 'Ich weiß, wofür ich es mache', 'Jemand unterstützt mich', 'Ich mache es regelmäßig'] },
          ],
        },
        {
          titel: '🌧 Da ist es gerade zäh',
          fragen: [
            { id: 'zaeh', art: 'text', frage: 'Was fällt dir gerade schwer zu lernen?', platzhalter: 'z. B. Vokabeln' },
            { id: 'bremst', frage: 'Was bremst dich?', optionen: ['Es ist zu schwer', 'Es ist zu leicht oder langweilig', 'Ich weiß nicht, wie ich anfangen soll', 'Es ist zu viel auf einmal', 'Ich verstehe nicht, wozu', 'Ablenkungen', 'Ich bin müde'] },
            { id: 'brauche', frage: 'Was brauchst du, um besser in Schwung zu kommen?', optionen: ['Einen kleinen ersten Schritt', 'Eine Erklärung oder Hilfe', 'Jemanden, der mit mir lernt', 'Ein klares Ziel', 'Eine Extra-Herausforderung', 'Einen ruhigen Platz', 'Eine feste Uhrzeit', 'Etwas zum Abhaken'] },
          ],
        },
      ],
      mindestens: 3,
      knopf: 'Vergleich anzeigen',
      zusammen: [
        { id: 'gut', titel: 'Läuft gut' },
        { id: 'spass', titel: 'Das macht Spaß' },
        { id: 'grund', titel: 'Weil' },
        { id: 'zaeh', titel: 'Ist zäh' },
        { id: 'bremst', titel: 'Es bremst' },
        { id: 'brauche', titel: 'Ich brauche' },
      ],
      fertigText: 'Schau dir beide Fälle an: Was hilft dir dort, wo es gut läuft? Nimm davon eine Sache mit zu dem Fall, der gerade zäh ist.',
    },

    {
      typ: 'uebung',
      art: 'challenge',
      format: 'freitext',
      id: 'neugierfrage',
      titel: 'Neugier-Frage',
      frage: 'Welche Frage würdest du gerne einmal beantwortet bekommen, egal zu welchem Thema?',
      insNotizbuch: true,
      antwort: 'Notiert! Deine Frage wartet im Notizbuch auf dich. Wenn du magst, kannst du ihr einmal in einem eigenen Projekt nachgehen.',
    },

    {
      typ: 'neugierige',
      text: 'Der Psychologe **Lew Wygotski** hat schon vor fast 100 Jahren beschrieben, dass wir am meisten bei Aufgaben lernen, die wir noch nicht allein, aber mit Unterstützung schaffen. Er nannte das die **Zone der nächsten Entwicklung**. Viel später erforschte **Mihály Csíkszentmihályi** den **Flow**: Er fand heraus, dass Menschen besonders vertieft sind, wenn Herausforderung und Können gut zusammenpassen. Übrigens: Motivation von innen (weil dich etwas interessiert) hält meist länger als Motivation von außen (Noten, Lob).',
    },

    {
      typ: 'reflexion',
      id: 'reflexion',
      // ENTWURF: Vorschläge für die freiwillige Notiz
      notizVorschlaege: ['Vertieft war ich beim …', 'Geholfen hat mir dabei …', 'Mehr Schwung habe ich, wenn …'],
      frage: 'Was gibt dir den meisten Schwung?',
      optionen: ['Neugier', 'Fortschritt sehen', 'Belohnung', 'Gemeinsam mit anderen'],
      notizImpuls: 'Wann warst du zuletzt so vertieft, dass du die Zeit vergessen hast?',
    },
  ],
};
