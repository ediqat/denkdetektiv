/*
  Je Aussage eine von zwei (oder mehr) Antworten antippen, z. B. „Profi“ / „Noch nicht“ (Seite 5).
  Nach dem Antippen erscheint die Lösung mit Erklärung.
  Daten: { optionen: [{ id, text }], aussagen: [{ text, richtig: <id>, loesung }], fertigText }
  Gespeichert: { antworten: { <Nummer>: <id> }, erledigt }
*/

import { h, formatiere, fuellen } from '../dom.js';
import { metaSagt } from '../bausteine.js';

export function render(ziel, b, ctx) {
  const antworten = { ...(ctx.lesen().antworten || {}) };
  const rueck = h('div', { class: 'rueckmeldung', 'aria-live': 'polite' });
  const liste = h('div', { class: 'entscheiden' });
  fuellen(ziel, liste, rueck);
  zeichnen();

  function zeichnen() {
    fuellen(liste, b.aussagen.map((a, i) => {
      const gewaehlt = antworten[i];
      const beantwortet = gewaehlt != null;
      const richtig = gewaehlt === a.richtig;
      return h('div', { class: `entscheid${beantwortet ? (richtig ? ' ist-richtig' : ' ist-falsch') : ''}` },
        h('p', { class: 'entscheid-text', html: formatiere(a.text) }),
        h('div', { class: 'chips', role: 'group', 'aria-label': a.text },
          b.optionen.map((o) => h('button', {
            class: 'chip', type: 'button', 'aria-pressed': String(gewaehlt === o.id), disabled: beantwortet,
            onclick: () => {
              antworten[i] = o.id;
              ctx.speichern({ antworten });
              zeichnen();
            },
          }, o.text))),
        beantwortet
          ? h('p', { class: 'entscheid-loesung' },
            h('strong', {}, richtig ? '✓ Richtig. ' : '✗ Nicht ganz. '),
            h('span', { html: formatiere(a.loesung) }))
          : null,
      );
    }));
    if (b.aussagen.every((_, i) => antworten[i] != null)) {
      if (!ctx.lesen().erledigt) ctx.fertig({ antworten });
      fuellen(rueck, b.fertigText ? metaSagt(b.fertigText, { art: 'leise' }) : null);
    }
  }
}
