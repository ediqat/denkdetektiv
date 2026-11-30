/* Verzeichnis der Übungsformate. Neues Format: Datei anlegen und hier eintragen. */

import * as ausweis from './ausweis.js';
import * as reihenfolge from './reihenfolge.js';
import * as woerter from './woerter.js';
import * as vergessenskurve from './vergessenskurve.js';
import * as abrufkarten from './abrufkarten.js';
import * as auswahl from './auswahl.js';
import * as reflexion from './reflexion.js';
import * as zuordnen from './zuordnen.js';
import * as freitext from './freitext.js';
import * as lueckentext from './lueckentext.js';
import * as entscheiden from './entscheiden.js';
import * as mehrfach from './mehrfach.js';
import * as markieren from './markieren.js';
import * as zielcheck from './zielcheck.js';
import * as ablenkung from './ablenkung.js';
import * as batterie from './batterie.js';
import * as flowkompass from './flowkompass.js';
import * as woerterzwei from './woerterzwei.js';
import * as quiz from './quiz.js';
import * as ausweisrueckblick from './ausweisrueckblick.js';
import * as leoplan from './leoplan.js';
import * as faktencheck from './faktencheck.js';
import * as fragebogen from './fragebogen.js';
import * as anpinnen from './anpinnen.js';
import * as projektstart from './projektstart.js';

export const FORMATE = {
  ausweis,
  reihenfolge,
  woerter,
  vergessenskurve,
  abrufkarten,
  auswahl,
  reflexion,
  zuordnen,
  freitext,
  lueckentext,
  entscheiden,
  mehrfach,
  markieren,
  zielcheck,
  ablenkung,
  batterie,
  flowkompass,
  woerterzwei,
  quiz,
  ausweisrueckblick,
  leoplan,
  faktencheck,
  fragebogen,
  anpinnen,
  logbuchsichern: projektstart.sichern,
  projektanlegen: projektstart.anlegen,
  vorhercheck: projektstart.vorher,
};
