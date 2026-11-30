/* =========================================================
   ALLGEMEINE TEXTE DER APP
   ---------------------------------------------------------
   Hier stehen Texte, die auf mehreren Seiten vorkommen.
   Du darfst alles zwischen den Anführungszeichen ändern.
   Bitte nicht ändern: die Namen links vom Doppelpunkt.

   Formatierung im Text:  **fett**   _kursiv_
   Platzhalter in {geschweiften Klammern} werden von der App
   ersetzt (z. B. {name}) – bitte stehen lassen.

   Texte mit dem Vermerk ENTWURF stammen nicht aus
   inhalte/lernpfad-inhalte.md und sollten geprüft werden.
   ========================================================= */

export const ALLGEMEIN = {
  appName: 'Denkdetektiv',
  untertitel: 'Metakognition: Denken über dein Denken',
  mentorin: 'Agentin Meta',

  // Neutrale Reaktion auf freie Eingaben (wird nie bewertet)
  notiert: 'Notiert!',

  // ENTWURF: Begrüßung auf der Übersichtsseite
  begruessungOhneName: 'Willkommen in der Denkdetektiv-Agentur! Hier liegen deine Fallakten. Öffne sie der Reihe nach.',
  begruessungMitName: 'Schön, dass du da bist, {name}! Hier liegen deine Fallakten.',
  ersteAkteKnopf: 'Los geht’s: Fallakte 1 öffnen',
  weiterKnopf: 'Weiter mit Fallakte {nr}',

  // ENTWURF: Gesamtfortschritt oben in jeder Fallakte
  gesamt: { titel: 'Dein Gesamtfortschritt' },

  // Status einer Fallakte
  status: {
    offen: 'offen',
    begonnen: 'begonnen',
    erledigt: 'erledigt',
    bald: 'in Vorbereitung',
  },

  // Abschnittsüberschriften auf jeder Seite
  ueberschriften: {
    einstieg: 'Einstieg',
    fallakte: 'Fallakte',
    uebung: 'Übung',
    challenge: 'Challenge (freiwillig)',
    experiment: 'Selbst-Experiment',
    neugierige: 'Für Neugierige',
    reflexion: 'Schnell-Reflexion',
    leo: 'Leo taucht auf',
  },

  notizHinweis: '📝 Möchtest du dir etwas notieren?',
  mehrfachHinweis: 'Du kannst mehrere antippen.', // ENTWURF
  vorlesenKnopf: '🔊 Vorlesen',
  vorlesenStopp: '⏸ Anhalten',

  // ENTWURF: wenn eine Fallakte fertig ist
  akteGeschlossen: 'Akte geschlossen',
  akteGeschlossenText: 'Stark! Fallakte {nr} ist erledigt.',

  // Abzeichen. "abSeiten" = Anzahl erledigter Fallakten.
  // ENTWURF: Die Schwelle für „Ermittler*in“ ist ein Vorschlag.
  abzeichen: {
    lehrling: { name: 'Lehrling', farbe: '#b0773b', text: 'Für deinen Detektiv-Ausweis.' },
    ermittler: { name: 'Ermittler*in', farbe: '#8a97a8', text: 'Für {abSeiten} geschlossene Fallakten.', abSeiten: 6 },
    meister: { name: 'Meisterdetektiv*in', farbe: '#d9a21b', text: 'Für das gelöste Meister*innen-Rätsel.' },
    // ENTWURF: Abzeichen fürs Logbuch
    ersterEintrag: { name: 'Erster Logbuch-Eintrag', farbe: '#2f7d6d', text: 'Für deinen ersten Check-in im Logbuch.' },
    projektFertig: { name: 'Projekt abgeschlossen', farbe: '#b3261e', text: 'Für dein erstes abgeschlossenes Projekt.' },
  },

  // Name, wenn auf dem Ausweis keiner eingetragen ist (ENTWURF)
  ohneName: 'Geheimagent*in',

  // ENTWURF: Erinnerung zum Sichern (wenn keine Logbuch-Datei verbunden ist)
  sicherungErinnerung: 'Deine letzte Sicherung ist schon eine Weile her. Magst du kurz eine Sicherungsdatei speichern?',
  logbuchSperre: 'Das Projekt-Logbuch wird in Fallakte 11 freigeschaltet.',
  logbuchOffen: 'Hier begleitest du deine eigenen Projekte.', // ENTWURF
};
