/*
  Mehrere Antworten antippen, dann auflösen (z. B. „Welche der 4 W hat Leo vergessen?“).
  Daten: { frage, optionen: [{ text, richtig: true|undefined }], pruefenKnopf, aufloesung }
  Gespeichert: { gewaehlt: [Nummern], erledigt }
*/

import { h, formatiere, fuellen } from '../dom.js';
import { metaSagt } from '../bausteine.js';

export function render(ziel, b, ctx) {
  let gewaehlt = new Set(ctx.lesen().gewaehlt || []);
  const aufgeloest = () => Boolean(ctx.lesen().erledigt);
  const ort = h('div');
  fuellen(ziel, ort);
  zeichnen();

  function zeichnen() {
    const fertig = aufgeloest();
    fuellen(ort,
      h('p', { html: `<strong>${formatiere(b.frage)}</strong>` }),
      h('div', { class: 'chips', role: 'group', 'aria-label': b.frage },
        b.optionen.map((o, i) => {
          let klasse = 'chip';
          if (fertig) klasse += o.richtig ? ' chip-richtig' : gewaehlt.has(i) ? ' chip-falsch' : ' chip-aus';
          return h('button', {
            class: klasse, type: 'button', 'aria-pressed': String(gewaehlt.has(i)), disabled: fertig,
            onclick: () => {
              if (gewaehlt.has(i)) gewaehlt.delete(i); else gewaehlt.add(i);
              ctx.speichern({ gewaehlt: [...gewaehlt] });
              zeichnen();
            },
          }, fertig ? `${o.richtig ? '✓' : '✗'} ${o.text}` : o.text);
        })),
      fertig
        ? h('div', { class: 'rueckmeldung' }, metaSagt(b.aufloesung, { art: 'leise' }))
        : h('div', { class: 'knopfreihe' },
          h('button', {
            class: 'knopf gold klein', type: 'button', disabled: gewaehlt.size === 0,
            onclick: () => { ctx.fertig({ gewaehlt: [...gewaehlt] }); zeichnen(); },
          }, b.pruefenKnopf || 'Auflösen')),
    );
  }
}
