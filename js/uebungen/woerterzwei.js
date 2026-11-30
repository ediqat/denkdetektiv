/*
  Selbst-Experiment, Teil 2 (Seite 9): Die 10 Wörter von Seite 3 nochmal abrufen und vergleichen.
  Die Wortliste kommt aus js/inhalte/seite-03.js, der alte Wert aus dem Speicher.
  Gespeichert: { anzahl, gefunden, erledigt }
*/

import { h, formatiere, fuellen } from '../dom.js';
import { metaSagt } from '../bausteine.js';
import { uebungsDaten } from '../speicher.js';
import seite3 from '../inhalte/seite-03.js';
import { finde } from './woerter.js';

export function render(ziel, b, ctx) {
  const woerter = seite3.bloecke.find((x) => x.format === 'woerter').woerter;
  const damals = uebungsDaten(3, 'woerter');
  const st = ctx.lesen();
  if (st.erledigt) return ergebnis(st.anzahl, st.gefunden || []);

  if (!damals.erledigt) {
    fuellen(ziel,
      metaSagt(b.ohneTeil1),
      h('div', { class: 'knopfreihe' }, h('a', { class: 'knopf zweit', href: '#/seite/3' }, '→ Fallakte 3')));
    return;
  }

  const gefunden = new Set();
  const liste = h('div', { class: 'gefunden', 'aria-live': 'polite' });
  const zaehler = h('div', { class: 'zaehler' }, '0 / 10');
  const hinweis = h('div', { class: 'klein', 'aria-live': 'polite' });
  const feld = h('input', { type: 'text', id: 'woerter2-eingabe', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'enter' });

  const dazu = () => {
    const roh = feld.value.trim();
    if (!roh) return;
    hinweis.textContent = '';
    const treffer = finde(roh, woerter);
    if (treffer && gefunden.has(treffer)) {
      hinweis.innerHTML = formatiere('„{wort}“ hast du schon.', { wort: treffer });
    } else if (treffer) {
      gefunden.add(treffer);
      liste.append(h('span', { class: 'marke-wort' }, '✓ ', treffer));
    } else {
      liste.append(h('span', { class: 'marke-wort fremd' }, roh, ' (nicht dabei)'));
    }
    zaehler.textContent = `${gefunden.size} / 10`;
    feld.value = '';
    feld.focus();
  };

  fuellen(ziel,
    h('form', { onsubmit: (e) => { e.preventDefault(); dazu(); } },
      h('label', { class: 'feld', for: 'woerter2-eingabe' }, 'Ein Wort, an das du dich erinnerst'),
      h('div', { class: 'zeile' }, feld, h('button', { class: 'knopf', type: 'submit' }, 'Eingeben'))),
    hinweis, liste, zaehler,
    h('div', { class: 'knopfreihe' }, h('button', {
      class: 'knopf gold', type: 'button',
      onclick: () => {
        if (feld.value.trim()) dazu();
        ctx.fertig({ anzahl: gefunden.size, gefunden: [...gefunden] });
        ergebnis(gefunden.size, [...gefunden]);
      },
    }, 'Fertig, mehr fallen mir nicht ein')),
  );

  function ergebnis(heute, liste2) {
    const alt = damals.anzahl ?? 0;
    const text = heute < alt ? b.weniger : heute === alt ? b.gleich : b.mehr;
    fuellen(ziel,
      h('div', { class: 'vergleich' },
        h('div', {}, h('span', { class: 'klein' }, 'Seite 3'), h('strong', {}, `${alt}`)),
        h('div', {}, h('span', { class: 'klein' }, 'heute'), h('strong', {}, `${heute}`))),
      metaSagt(text, { art: 'richtig', werte: { damals: alt, heute } }),
      liste2.length ? h('div', { class: 'gefunden' }, liste2.map((w) => h('span', { class: 'marke-wort' }, '✓ ', w))) : null,
      h('details', { class: 'notiz' }, h('summary', {}, 'Alle 10 Wörter anzeigen'),
        h('p', {}, woerter.map((w) => w.wort).join(', '))),
    );
  }
}
