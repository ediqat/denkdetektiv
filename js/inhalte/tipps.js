/* =========================================================
   TIPPS VON AGENTIN META IM LOGBUCH (feste Regeln, keine KI)
   ---------------------------------------------------------
   Du darfst die Texte ändern und bei "seiten" andere
   Fallakten verlinken. Die Namen links (motivationNiedrig …)
   bitte nicht ändern, sie hängen an den Regeln in
   js/logbuch/tipps.js.

   Wann erscheint welcher Tipp?
   motivationNiedrig  Motivation unter 4 eingestellt
   festhaengen        „Ich hänge fest“ gewählt
   keinWoran          Projekt ohne „Woran?“
   nurLesen           dreimal hintereinander nur „Lesen“ als Strategie
   stoppSatz          ein Stopp-Satz geschrieben (siehe Liste unten)
   zuLeicht           „zu leicht“ im Flow-Kompass
   zuSchwer           „zu schwer“ im Flow-Kompass
   terminNah          Termin in höchstens 2 Tagen, wenige Check-ins
   lob                drei Check-ins in Folge
   ========================================================= */

export const TIPPS = {
  motivationNiedrig: { text: 'Mach das Ziel kleiner: Was schaffst du in 10 Minuten?', seiten: [5, 8] },
  festhaengen: { text: 'Wo genau hakt es? Versuch es jemandem zu erklären.', seiten: [6] },
  keinWoran: { text: 'Woran merkst du, dass du fertig bist?', seiten: [5] },
  nurLesen: { text: 'Probier mal Abfragen statt Lesen.', seiten: [3, 4] },
  stoppSatz: { text: 'Ergänze ein „noch“: Was fehlt dir noch?', seiten: [7] },
  zuLeicht: { text: 'Mach es dir schwerer: Zeitlimit, Extra-Regel oder jemandem erklären.', seiten: [8] },
  zuSchwer: { text: 'Mach es kleiner: ein Teilschritt, ein Beispiel oder gezielt Hilfe holen.', seiten: [8] },
  terminNah: { text: 'Plane zwei kurze Runden statt einer langen.', seiten: [3, 5] },
  lob: {
    // ENTWURF: konkretes Lob mit Bezug. {seit} = Wochentag und Datum, {von}/{auf} = Motivation
    gestiegen: 'Deine Motivation ist seit {seit} von {von} auf {auf} gestiegen.',
    dranbleiben: 'Schon wieder drei Einträge bei „{projekt}“. So lernst du dein Lernen richtig kennen.',
    seiten: [],
  },
};

// Stopp-Sätze (Seite 7). Kleinschreibung reicht. Steht „noch“ im Satz, gibt es keinen Tipp.
export const STOPP_SAETZE = [
  'kann ich nicht',
  'kann das nicht',
  'schaffe ich nie',
  'schaff ich nie',
  'gebe auf',
  'geb auf',
  'bin schlecht',
  'bin eben schlecht',
  'bin halt schlecht',
  'nicht mein ding',
  'checke ich nie',
  'versteh ich nie',
];

export const TIPP_TEXTE = {
  titel: 'Tipp von Agentin Meta',
  mehrDazu: 'Mehr dazu:',
  ausschalten: 'Tipps ausschalten',
};
