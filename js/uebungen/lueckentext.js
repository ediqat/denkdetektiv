/*
  Lückentext mit eigenen Wörtern (z. B. „Mein Warum“). Wird nie bewertet.
  Daten: { saetze: ['Ich lerne gerade ___, weil ___.', …] }  –  ___ wird ein Eingabefeld.
  Gespeichert: { luecken: [[…], …], erledigt }
*/

import { h, fuellen } from '../dom.js';
import { metaSagt } from '../bausteine.js';
import { ALLGEMEIN } from '../inhalte/allgemein.js';

export function render(ziel, b, ctx) {
  const gespeichert = ctx.lesen().luecken || [];
  const felder = [];
  const rueck = h('div', { class: 'rueckmeldung', 'aria-live': 'polite' });

  const saetze = b.saetze.map((satz, s) => {
    const teile = satz.split('___');
    felder[s] = [];
    return h('p', { class: 'lueckensatz' }, teile.map((teil, i) => {
      if (i === teile.length - 1) return teil;
      const feld = h('input', { type: 'text', class: 'luecke', 'aria-label': `${satz.replace(/___/g, '…')} – Lücke ${i + 1}`, maxlength: 120 });
      feld.value = gespeichert[s]?.[i] || '';
      felder[s].push(feld);
      return [teil, feld];
    }));
  });

  fuellen(ziel, saetze,
    h('div', { class: 'knopfreihe' },
      h('button', {
        class: 'knopf', type: 'button',
        onclick: () => {
          const luecken = felder.map((r) => r.map((f) => f.value.trim()));
          if (luecken.flat().every((x) => !x)) { felder[0][0]?.focus(); return; }
          ctx.fertig({ luecken });
          fuellen(rueck, metaSagt(ALLGEMEIN.notiert, { art: 'leise', mitName: false }));
        },
      }, b.knopf || 'Notieren')),
    rueck);
}
