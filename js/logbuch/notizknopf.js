/* Schnell-Notiz-Knopf rechts unten: überall erreichbar, sobald das Logbuch freigeschaltet ist. */

import { h } from '../dom.js';
import { dialog, meldung } from '../bausteine.js';
import { LOGBUCH } from '../inhalte/logbuch.js';
import { istFreigeschaltet, projekte, notizHinzufuegen } from './daten.js';

const N = LOGBUCH.notiz;
let knopf = null;

export function notizKnopfAktualisieren() {
  const an = istFreigeschaltet();
  if (an && !knopf) {
    knopf = h('button', { class: 'notiz-knopf', type: 'button', 'aria-label': N.knopfLabel, title: N.knopfLabel, onclick: oeffnen }, N.knopf);
    document.body.append(knopf);
  }
  if (knopf) knopf.hidden = !an;
  document.body.classList.toggle('hat-notizknopf', an);
}

function oeffnen() {
  const feld = h('textarea', { rows: 4, id: 'schnell-notiz', placeholder: N.platzhalter });
  const auswahl = h('select', { id: 'schnell-projekt' },
    h('option', { value: '' }, N.keinProjekt),
    projekte().filter((p) => p.status !== 'fertig').map((p) => h('option', { value: p.id }, p.name)));
  const { schliessen } = dialog(N.titel, h('form', {
    onsubmit: (e) => {
      e.preventDefault();
      if (!feld.value.trim()) { feld.focus(); return; }
      notizHinzufuegen(feld.value.trim(), auswahl.value || null);
      schliessen();
      meldung('Notiert!');
    },
  },
    h('h2', {}, '📝 ', N.titel),
    h('label', { class: 'nur-sr', for: 'schnell-notiz' }, N.titel),
    feld,
    projekte().length ? [h('label', { class: 'feld', for: 'schnell-projekt' }, N.projekt), auswahl] : null,
    h('div', { class: 'knopfreihe' }, h('button', { class: 'knopf gold', type: 'submit' }, N.speichern))));
  setTimeout(() => feld.focus(), 30);
}
