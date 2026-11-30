/*
  Freie Eingabe (Challenges, Bonus-Frage). Wird NIE bewertet: Agentin Meta sagt nur „Notiert!“.
  Daten: { frage, beispiele: [{ bereich, text }], eingabeTitel, platzhalter, beispielKnopf, beispiel, knopf, antwort, insNotizbuch: true|false }
  Gespeichert: { text, erledigt }
*/

import { h, formatiere, fuellen } from '../dom.js';
import { metaSagt } from '../bausteine.js';
import { ALLGEMEIN } from '../inhalte/allgemein.js';
import { notizHinzufuegen } from '../logbuch/daten.js';

export function render(ziel, b, ctx) {
  const feld = h('textarea', { rows: 3, placeholder: b.platzhalter || '', 'aria-label': b.frage || b.titel, maxlength: 1000 });
  feld.value = ctx.lesen().text || '';
  const rueck = h('div', { class: 'rueckmeldung', 'aria-live': 'polite' });
  const beispielOrt = h('div');

  fuellen(ziel,
    b.frage ? h('p', { html: `<strong>${formatiere(b.frage)}</strong>` }) : null,
    b.beispiel
      ? h('button', {
        class: 'knopf zweit klein', type: 'button',
        onclick: (e) => { e.currentTarget.remove(); fuellen(beispielOrt, h('p', { class: 'hinweis', html: formatiere(b.beispiel) })); },
      }, b.beispielKnopf || 'Beispiel zeigen')
      : null,
    beispielOrt,
    b.beispiele
      ? h('ul', { class: 'beispiel-liste' }, b.beispiele.map((x) => h('li', {},
        h('span', { class: 'beispiel-bereich' }, x.bereich), h('span', { html: formatiere(x.text) }))))
      : null,
    b.eingabeTitel ? h('p', { html: `<strong>${formatiere(b.eingabeTitel)}</strong>` }) : null,
    feld,
    h('div', { class: 'knopfreihe' },
      h('button', {
        class: 'knopf', type: 'button',
        onclick: () => {
          const text = feld.value.trim();
          if (!text) { feld.focus(); return; }
          const neu = text !== (ctx.lesen().text || '');
          ctx.fertig({ text });
          if (b.insNotizbuch && neu) notizHinzufuegen(text, null, b.titel);
          fuellen(rueck, metaSagt(b.antwort || ALLGEMEIN.notiert, { art: 'leise' }));
        },
      }, b.knopf || 'Notieren')),
    rueck,
  );
}
