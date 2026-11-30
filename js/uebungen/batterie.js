/*
  Motivations-Batterie (Seite 8): Schieberegler 1–10, Agentin Meta reagiert je nach Wert.
  Daten: { frage, reaktionen: [{ bis: 3, text }, { bis: 7, text }, { bis: 10, text }], knopf }
  Gespeichert: { wert, erledigt }
*/

import { h, s, fuellen } from '../dom.js';
import { metaSagt } from '../bausteine.js';

export function batterieBild(wert) {
  const farbe = wert <= 3 ? '#d23c32' : wert <= 7 ? '#e0a526' : '#1f7a4d';
  return s('svg', { viewBox: '0 0 120 50', class: 'batterie-bild', role: 'img', 'aria-label': `Batterie ${wert} von 10` },
    s('rect', { x: 2, y: 4, width: 104, height: 42, rx: 8, fill: '#fff', stroke: '#1c2333', 'stroke-width': 3 }),
    s('rect', { x: 107, y: 16, width: 9, height: 18, rx: 3, fill: '#1c2333' }),
    Array.from({ length: 10 }, (_, i) => s('rect', {
      x: 8 + i * 9.8, y: 10, width: 7.6, height: 30, rx: 2,
      fill: i < wert ? farbe : '#eee8da',
    })),
  );
}

export function render(ziel, b, ctx) {
  const start = ctx.lesen().wert ?? 5;
  const bildOrt = h('div', { class: 'batterie' });
  const reaktion = h('div', { class: 'rueckmeldung', 'aria-live': 'polite' });
  const ausgabe = h('output', { for: 'batterie-regler' }, String(start));
  const regler = h('input', {
    type: 'range', id: 'batterie-regler', min: 1, max: 10, step: 1, value: start,
    'aria-label': b.frage,
    oninput: () => zeichnen(Number(regler.value)),
    onchange: () => ctx.fertig({ wert: Number(regler.value) }),
  });

  fuellen(ziel,
    h('p', { html: `<strong>${b.frage}</strong>` }),
    bildOrt,
    h('div', { class: 'regler' }, regler, ausgabe),
    h('div', { class: 'regler-enden', 'aria-hidden': 'true' }, h('span', {}, '1 = leer'), h('span', {}, '10 = voll')),
    reaktion);
  zeichnen(start, Boolean(ctx.lesen().erledigt));

  function zeichnen(wert, zeigeReaktion = true) {
    ausgabe.textContent = String(wert);
    fuellen(bildOrt, batterieBild(wert));
    const r = b.reaktionen.find((x) => wert <= x.bis);
    fuellen(reaktion, zeigeReaktion && r ? metaSagt(r.text, { art: 'leise' }) : null);
  }
}
