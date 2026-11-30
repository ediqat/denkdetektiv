/*
  Rückblick auf den Ausweis (Seite 9): Einschätzung von Seite 1 und jetzt nebeneinander.
  Gespeichert: { jetzt, erledigt }
*/

import { h, fuellen } from '../dom.js';
import { daten } from '../speicher.js';
import { metaSagt } from '../bausteine.js';
import { ALLGEMEIN } from '../inhalte/allgemein.js';

export function render(ziel, b, ctx) {
  const anfang = daten().profil.selbstEinschaetzung;
  const start = ctx.lesen().jetzt ?? anfang ?? 5;
  const balken = h('div', { class: 'vergleich-balken' });
  const ausgabe = h('output', { for: 'rueckblick-regler' }, String(start));
  const regler = h('input', {
    type: 'range', id: 'rueckblick-regler', min: 1, max: 10, step: 1, value: start,
    'aria-label': 'Wie gut kennst du dein Lernen jetzt?',
    oninput: () => zeichnen(),
  });
  const rueck = h('div', { class: 'rueckmeldung', 'aria-live': 'polite' });

  fuellen(ziel,
    metaSagt(anfang ? b.frage : b.frageOhne, { werte: { wert: anfang } }),
    h('div', { class: 'regler' }, regler, ausgabe),
    balken,
    h('div', { class: 'knopfreihe' }, h('button', {
      class: 'knopf', type: 'button',
      onclick: () => {
        ctx.fertig({ jetzt: Number(regler.value) });
        fuellen(rueck, metaSagt(ALLGEMEIN.notiert, { art: 'leise', mitName: false }));
      },
    }, 'Speichern')),
    rueck);
  zeichnen();

  function zeichnen() {
    const jetzt = Number(regler.value);
    ausgabe.textContent = String(jetzt);
    const zeile = (titel, wert) => h('div', { class: 'vb-zeile' },
      h('span', { class: 'vb-titel' }, titel),
      h('div', { class: 'balken' }, h('span', { style: `width:${wert * 10}%` })),
      h('strong', {}, wert ? `${wert}` : '–'));
    fuellen(balken,
      zeile('Seite 1', anfang || 0),
      zeile('Jetzt', jetzt));
  }
}

