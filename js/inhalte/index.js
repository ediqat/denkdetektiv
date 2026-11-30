/* =========================================================
   VERZEICHNIS ALLER FALLAKTEN
   ---------------------------------------------------------
   Fertige Seiten werden oben importiert und unten eingetragen.
   Seiten ohne Inhalt erscheinen in der Übersicht als
   „in Vorbereitung“. Die Titel darfst du ändern.
   ========================================================= */

import seite01 from './seite-01.js';
import seite02 from './seite-02.js';
import seite03 from './seite-03.js';
import seite04 from './seite-04.js';
import seite05 from './seite-05.js';
import seite06 from './seite-06.js';
import seite07 from './seite-07.js';
import seite08 from './seite-08.js';
import seite09 from './seite-09.js';
import seite10 from './seite-10.js';
import seite11 from './seite-11.js';
import seite12 from './seite-12.js';

export const SEITEN = [
  seite01,
  seite02,
  seite03,
  seite04,
  seite05,
  seite06,
  seite07,
  seite08,
  seite09,
  seite10,
  seite11,
  seite12,
];

export const seiteNr = (nr) => SEITEN.find((s) => s.nr === Number(nr));
export const istBereit = (seite) => Boolean(seite && Array.isArray(seite.bloecke));
