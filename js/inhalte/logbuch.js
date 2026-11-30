/* =========================================================
   TEXTE DES PROJEKT-LOGBUCHS
   ---------------------------------------------------------
   Du darfst alle Texte zwischen den Anführungszeichen ändern.
   Platzhalter in {geschweiften Klammern} bitte stehen lassen.
   Die Tipps stehen in tipps.js.

   Texte mit dem Vermerk ENTWURF stammen nicht aus
   inhalte/lernpfad-inhalte.md und sollten geprüft werden.
   ========================================================= */

export const LOGBUCH = {
  // ENTWURF
  titel: 'Mein Projekt-Logbuch',
  einleitung: 'Hier planst du deine echten Projekte: Wähle eine Vorlage, hake deine Schritte ab und lerne in kurzen Runden mit Timer.',
  gesperrt: 'Dein Logbuch wird in Fallakte 11 freigeschaltet.',
  keineProjekte: 'Noch kein Projekt. Leg dein erstes an!',
  neuesProjekt: '+ Neues Projekt',
  herzeigenKnopf: '🖨 Herzeigen',
  tippsSchalter: 'Tipps von Agentin Meta anzeigen',
  notizbuchTitel: 'Notizbuch',
  notizbuchLeer: 'Hier landen deine Schnell-Notizen, Fragen und Gedankenblitze.',

  status: { aktiv: 'läuft', pause: 'Pause', fertig: 'fertig' },

  // Projekt anlegen (Seite 11 und Logbuch)
  projektFormular: {
    name: 'Wie heißt dein Projekt?',
    nameBeispiel: 'z. B. Referat Vulkane',
    was: 'Was genau?',
    wieViel: 'Wie viel davon?',
    wann: 'Bis wann?',
    woran: 'Woran merkst du, dass du fertig bist?',
    woranHinweis: 'Tipp: Das ist das „Wo“ aus WaWi-WaWo (Fallakte 5).',
    werkzeug: 'Welches Werkzeug willst du ausprobieren?',
    werkzeuge: ['Ordnen', 'Verknüpfen', 'Abrufen'],
    vorschlag: 'Vorschlag aus deinem Ziel auf Seite 5. Du kannst alles ändern.',
    vorschlagWann: 'Auf Seite 5 hast du geschrieben: „{wann}“.',
    speichern: 'Projekt anlegen',
    aendern: 'Änderungen speichern',
    pflicht: 'Bitte gib deinem Projekt einen Namen.',
  },

  // ENTWURF: neues Projekt in drei Schritten
  assistent: {
    schritt1: '1. Was für ein Projekt ist es?',
    schritt2: '2. Name und Ziel',
    schritt3: '3. Welche Schritte brauchst du?',
    schritteHinweis: 'Nimm das Häkchen weg bei allem, was du nicht brauchst. Eigene Schritte kannst du ergänzen.',
    eigener: 'Eigener Schritt',
    eigenerBeispiel: 'Eigenen Schritt ergänzen …',
    eigenePhase: 'Eigene Schritte',
    dazuKnopf: 'Eingeben',
  },

  // ENTWURF: Lernrunde mit Timer
  runde: {
    titel: 'Jetzt lernen',
    naechster: 'Als Nächstes:',
    alleErledigt: 'Alle Schritte sind abgehakt. Du kannst trotzdem noch eine Runde machen oder das Projekt abschließen.',
    startKnopf: '▶ Lernrunde starten',
    checkTitel: 'Start-Check',
    checkUntertitel: 'Kurz einrichten, dann geht’s los.',
    schritt: 'Woran arbeitest du?',
    ohneSchritt: 'etwas anderes',
    ziel: 'Was willst du in dieser Runde schaffen?',
    zielBeispiel: 'z. B. Gliederung mit drei Punkten',
    umgebung: 'Passt die Umgebung? Hak ab, was erledigt ist.',
    umgebungen: ['Handy weg', 'Material da', 'Ruhiger Platz', 'Wasser steht bereit'],
    strategie: 'Wie lernst du heute?',
    dauer: 'Wie lange?',
    dauern: { 10: '10 Min.', 20: '20 Min.', 30: '30 Min.', 45: '45 Min.' },
    los: '▶ Timer starten',
    laeuft: 'Deine Lernrunde läuft',
    pausiert: 'Pause – der Timer steht',
    offen: 'Lernrunde offen',
    laeuftSchon: 'Es läuft schon eine Lernrunde.',
    pause: '⏸ Anhalten',
    weiter: '▶ Weiter',
    frueher: 'Fertig für diese Runde',
    verwerfen: 'Runde verwerfen',
    verwerfenFrage: 'Diese Lernrunde ohne Speichern verwerfen?',
    zeitUm: '⏰ Die Zeit ist um!',
    danachTitel: 'Wie ist es gelaufen?',
    danachText: 'Du hast {minuten} Min. gelernt.',
    weitergekommen: 'Bist du weitergekommen?',
    weitergekommenOptionen: ['Ja', 'Ein Stück', 'Noch nicht'],
    konzentration: 'Konntest du dich konzentrieren?',
    konzentrationOptionen: ['Gut', 'Mittel', 'Kaum'],
    flow: 'Wie schwer war es?',
    schrittFertig: 'Schritt erledigt:',
    notiz: 'Was nimmst du mit?',
    speichern: 'Speichern',
    gespeichert: 'Stand gespeichert',
    rueckmeldung: [
      'Du bist weitergekommen. Merk dir, was dir dabei geholfen hat.',
      'Ein Stück ist geschafft. Was wäre der nächste kleine Schritt?',
      'Noch nicht – das gehört dazu. Wo genau hakt es? Mach den Schritt kleiner oder hol dir Hilfe.',
    ],
    wieWeiter: 'Wie geht es weiter?',
    nochEine: '▶ Noch eine Runde',
    pauseSpeichern: '⏸ Pause machen',
    pauseGespeichert: 'Dein Stand ist gespeichert. Bis bald!',
  },

  // Check-ins (der Vorher-Check wird in Fallakte 11 verwendet)
  checkins: {
    vorher: {
      knopf: '🎯 Vorher',
      titel: 'Vorher-Check',
      untertitel: '30 Sekunden, bevor du loslegst',
      miniZiel: 'Mini-Ziel für diese Lernrunde',
      miniZielBeispiel: 'z. B. Gliederung fertig',
      dauer: 'Wie lange willst du lernen?',
      dauern: ['10 Min.', '20 Min.', '30 Min.', '45 Min.'],
      strategie: 'Wie lernst du heute?',
      strategien: ['Lesen', 'Abfragen', 'Ordnen', 'Verknüpfen', 'Üben'],
      ablenkung: 'Ablenkung weg?',
      ablenkungen: ['Handy weg', 'Material da', 'Ruhiger Platz'],
    },
    zwischen: {
      knopf: '🧭 Zwischendurch',
      titel: 'Zwischendurch-Check',
      untertitel: 'Kurz anhalten: Wie läuft es?',
      verstehen: 'Bin ich auf einem guten Weg?',
      verstehenOptionen: ['Ja', 'Teilweise', 'Nein'],
      flow: 'Flow-Kompass: Wie schwer ist es gerade?',
      flowOptionen: { leicht: 'zu leicht', richtig: 'genau richtig', schwer: 'zu schwer' },
      motivation: 'Motivation gerade (1–10)',
    },
    danach: {
      knopf: '🔁 Danach',
      titel: 'Danach-Check',
      untertitel: 'Kurzer Rückblick',
      gut: 'Was lief gut?',
      aendern: 'Was ändere ich nächstes Mal?',
    },
    speichern: 'Speichern',
    abbrechen: 'Abbrechen',
  },

  // Projektseite
  projekt: {
    schritte: 'Meine Schritte',
    schritteStand: '{fertig} von {alle} Schritten erledigt',
    keineSchritte: 'Dieses Projekt hat noch keine Schritte. Hol dir welche aus einer Vorlage oder schreib eigene:',
    starten: 'Lernrunde zu diesem Schritt starten',
    schrittLoeschen: 'Schritt löschen',
    lernzeit: 'Lernrunden: {runden} · zusammen {minuten} Min.',
    heute: 'heute',
    morgen: 'morgen',
    inTagen: 'in {tage} Tagen',
    vorbei: 'Termin vorbei',
    zurueck: '← Zum Logbuch',
    bearbeiten: 'Bearbeiten',
    pause: 'Pause machen',
    fortsetzen: 'Weitermachen',
    fertig: 'Projekt ist fertig',
    loeschen: 'Projekt löschen',
    loeschenFrage: 'Projekt „{name}“ mit allen Einträgen löschen?',
        verlauf: 'Verlauf',
    keineEintraege: 'Noch keine Einträge. Starte deine erste Lernrunde!',
    motivationskurve: 'Motivationskurve',
    erkenntnisse: 'Was ich über mein Lernen herausgefunden habe',
    keineErkenntnisse: 'Hier sammelt sich, was du aus deinen Lernrunden mitnimmst.',
    bis: 'bis {datum}',
  },

  // Rückfrage beim Öffnen (Texte aus lernpfad-inhalte.md, Folgefragen ENTWURF)
  rueckfrage: {
    text: 'Schön, dass du wieder da bist! Dein letzter Eintrag zu _{projekt}_ ist {tage} Tage her.',
    miniZiel: 'Dein Mini-Ziel war damals: „{miniZiel}“.',
    frage: 'Wie ist es weitergegangen?',
    termin: 'Dein Ziel war ‚bis {termin}‘. Wie ist es gelaufen?',
    antworten: {
      geklappt: 'Hat geklappt',
      teilweise: 'Teilweise',
      fest: 'Ich hänge fest',
      fertig: 'Projekt ist fertig',
      pause: 'Gerade Pause',
    },
    geklappt: { frage: 'Was hat geholfen?', neuesZiel: 'Und dein neues Mini-Ziel?' },
    teilweise: { frage: 'Woran lag es?', flow: 'Wie schwer war es?' },
    fest: 'Das gehört dazu. Mach es kleiner oder hol dir gezielt Hilfe: Was wäre ein erster kleiner Schritt?',
    pause: 'Alles klar. Ich frage erst wieder nach, wenn du das Projekt öffnest.',
    danke: 'Notiert!',
  },

  // Abschluss-Rückblick (ENTWURF)
  abschluss: {
    titel: 'Abschluss-Rückblick',
    fragen: [
      'Was lief bei diesem Projekt gut?',
      'Was hast du über dein Lernen herausgefunden?',
      'Was machst du beim nächsten Projekt genauso?',
    ],
    knopf: 'Projekt abschließen',
    fertig: 'Projekt abgeschlossen! Deine Antworten stehen jetzt in „Was ich über mein Lernen herausgefunden habe“.',
  },

  // Schnell-Notiz
  notiz: {
    knopf: '📝',
    knopfLabel: 'Schnell-Notiz',
    titel: 'Schnell-Notiz',
    platzhalter: 'Gedankenblitz, Frage, Idee …',
    projekt: 'Zu welchem Projekt? (freiwillig)',
    keinProjekt: 'kein bestimmtes',
    speichern: 'Notieren',
  },

  // Herzeige-Ansicht
  herzeigen: {
    titel: 'Herzeigen',
    einleitung: 'Du entscheidest, was du herzeigst. Wähle aus, was auf das Blatt soll, dann drucke es oder speichere es als PDF.',
    ausweis: 'Meinen Ausweis',
    notizen: 'Mein Notizbuch',
    drucken: '🖨 Drucken oder als PDF speichern',
    nichts: 'Wähle mindestens eine Sache aus.',
    blattTitel: 'Mein Projekt-Logbuch',
  },

  // Bezeichnungen der Einträge im Verlauf
  arten: {
    runde: 'Lernrunde',
    vorher: 'Vorher',
    zwischen: 'Zwischendurch',
    danach: 'Danach',
    rueckfrage: 'Rückfrage',
    abschluss: 'Abschluss',
  },
};
