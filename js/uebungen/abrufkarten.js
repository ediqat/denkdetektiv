/*
  Abruf-Karten (Seite 3): Karte antippen → Antwort erscheint → selbst bewerten.
  Gespeichert: { bewertung: { 0: 'gewusst' | 'halb' | 'nicht', … }, erledigt }
*/

import { h, formatiere, fuellen } from '../dom.js';
import { metaSagt } from '../bausteine.js';

export function render(ziel, b, ctx) {
  let bewertung = { ...(ctx.lesen().bewertung || {}) };
  const zusammenfassung = h('div', { class: 'rueckmeldung', 'aria-live': 'polite' });
  const liste = h('div', { class: 'abruf-liste' });

  fuellen(ziel, liste, zusammenfassung);
  aufbauen(b.karten.map((_, i) => i).filter((i) => !bewertung[i]));

  /** offen = Karten, die (noch) verdeckt sein sollen */
  function aufbauen(offen) {
    fuellen(liste, ...b.karten.map((k, i) => karte(k, i, !offen.includes(i))));
    zusammenfassen();
  }

  function karte(k, i, umgedreht) {
    const bewertungsKnoepfe = h('div', { class: 'abruf-bewertung', role: 'group', 'aria-label': b.bewertungFrage, hidden: !umgedreht },
      Object.entries(b.bewertungen).map(([wert, text]) =>
        h('button', {
          class: 'chip', type: 'button', 'aria-pressed': String(bewertung[i] === wert),
          onclick: (e) => {
            bewertung[i] = wert;
            [...e.currentTarget.parentElement.children].forEach((c) => c.setAttribute('aria-pressed', String(c === e.currentTarget)));
            ctx.speichern({ bewertung });
            zusammenfassen();
          },
        }, text)),
    );

    const huelle = h('div', { class: `abruf${umgedreht ? ' umgedreht' : ''}` });
    const dreh = h('button', {
      class: 'abruf-dreh', type: 'button', 'aria-expanded': String(umgedreht),
      onclick: () => {
        if (huelle.classList.contains('umgedreht')) return;
        huelle.classList.add('umgedreht');
        dreh.setAttribute('aria-expanded', 'true');
        bewertungsKnoepfe.hidden = false;
      },
    },
      h('div', { class: 'abruf-seite abruf-vorne' },
        h('div', { class: 'klein' }, `${b.frageHinweis} ${i + 1}`),
        h('div', { class: 'abruf-frage', html: formatiere(k.frage) }),
        h('div', { class: 'klein' }, '↻ ', b.vorneHinweis)),
      h('div', { class: 'abruf-seite abruf-hinten' },
        h('div', { class: 'klein' }, b.hintenHinweis),
        h('div', { html: formatiere(k.antwort) })),
    );
    huelle.append(dreh, bewertungsKnoepfe);
    return huelle;
  }

  function zusammenfassen() {
    const werte = b.karten.map((_, i) => bewertung[i]);
    if (werte.some((w) => !w)) { zusammenfassung.replaceChildren(); return; }
    if (!ctx.lesen().erledigt) ctx.fertig({ bewertung });
    const zahl = (art) => werte.filter((w) => w === art).length;
    const offen = b.karten.map((_, i) => i).filter((i) => bewertung[i] !== 'gewusst');
    fuellen(zusammenfassung, metaSagt(b.fertigText, {
      art: 'leise',
      werte: { gewusst: zahl('gewusst'), halb: zahl('halb'), nicht: zahl('nicht') },
      zusatz: offen.length
        ? h('div', {},
          h('p', { html: formatiere(b.nochmalText) }),
          h('button', {
            class: 'knopf zweit klein', type: 'button',
            onclick: () => {
              for (const i of offen) delete bewertung[i];
              ctx.speichern({ bewertung });
              aufbauen(offen);
              liste.querySelector('.abruf:not(.umgedreht) .abruf-dreh')?.focus();
            },
          }, b.nochmalKnopf))
        : null,
    }));
  }
}
