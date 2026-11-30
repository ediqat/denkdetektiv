/*
  Fragebogen zum Ankreuzen (Fallakte 1 „Deine Stärke“, Fallakte 8 „Mein Warum“).
  Alle Textfelder sind freiwillig, nichts wird bewertet.

  Daten: {
    beispiele: [{ titel, text }],      // aufklappbar (optional)
    teile: [{
      titel,                           // optional
      fragen: [
        { id, frage, art: 'text', platzhalter, vorschlaege: [...] },
        { id, frage, optionen: [...] },        // mehrere ankreuzbar, eigene Antwort möglich
      ],
    }],
    mindestens: so viele Ankreuz-Fragen müssen beantwortet sein,
    knopf, fertigText, aendernKnopf,
    zusammen: [{ id, titel }],         // was nach dem Fertigwerden gezeigt wird
  }
  Gespeichert: { werte: { <id>: 'Text' | [Auswahl] }, erledigt }
*/

import { h, formatiere, fuellen, absatz } from '../dom.js';
import { metaSagt } from '../bausteine.js';

export function render(ziel, b, ctx) {
  const werte = structuredClone(ctx.lesen().werte || {});
  const wahlFragen = b.teile.flatMap((t) => t.fragen).filter((f) => f.art !== 'text');
  const noetig = b.mindestens ?? wahlFragen.length;
  let offen = !ctx.lesen().erledigt;
  zeichnen();

  function zeichnen() {
    if (!offen) { ergebnis(); return; }
    const knopf = h('button', {
      class: 'knopf gold', type: 'button',
      onclick: () => {
        ziel.querySelectorAll('.eigene-antwort').forEach((z) => { if (z.querySelector('input').value.trim()) z.querySelector('button').click(); });
        offen = false; ctx.fertig({ werte }); zeichnen();
      },
    }, b.knopf);
    const stand = h('p', { class: 'klein', 'aria-live': 'polite' });
    const pruefe = () => {
      const n = wahlFragen.filter((f) => werte[f.id]?.length).length;
      knopf.disabled = n < noetig;
      stand.textContent = n < noetig ? `Kreuz bei mindestens ${noetig} Fragen etwas an (${n} von ${noetig}).` : '';
    };
    const merken = () => { ctx.speichern({ werte }); pruefe(); };
    fuellen(ziel,
      (b.beispiele || []).map((bsp) => h('details', { class: 'aufklapp' },
        h('summary', {}, h('span', { 'aria-hidden': 'true' }, '💡'), bsp.titel),
        h('div', { class: 'aufklapp-inhalt' }, absatz(bsp.text)))),
      b.teile.map((t) => h('div', { class: t.titel ? 'fragen-teil' : '' },
        t.titel ? h('h3', { html: formatiere(t.titel) }) : null,
        t.fragen.map((f) => frageEl(f, merken)))),
      stand,
      h('div', { class: 'knopfreihe' }, knopf));
    pruefe();
  }

  function frageEl(f, merken) {
    if (f.art === 'text') {
      const id = `fb-${b.id}-${f.id}`;
      const feld = h('input', { type: 'text', id, maxlength: 300, placeholder: f.platzhalter || '' });
      feld.value = werte[f.id] || '';
      feld.addEventListener('input', () => { werte[f.id] = feld.value; merken(); });
      return h('div', {},
        h('label', { class: 'feld', for: id }, f.frage, ' ', h('span', { class: 'feld-zusatz' }, '(freiwillig)')),
        f.hinweis ? h('p', { class: 'klein' }, f.hinweis) : null,
        feld,
        f.vorschlaege ? h('div', { class: 'chips vorschlaege' }, f.vorschlaege.map((v) => h('button', {
          class: 'chip', type: 'button', onclick: () => { feld.value = v; werte[f.id] = v; merken(); },
        }, v))) : null);
    }
    const auswahl = new Set(werte[f.id] || []);
    const chips = h('div', { class: 'chips' });
    const chip = (o) => {
      const k = h('button', {
        class: 'chip', type: 'button', 'aria-pressed': String(auswahl.has(o)),
        onclick: () => {
          if (auswahl.has(o)) auswahl.delete(o); else auswahl.add(o);
          k.setAttribute('aria-pressed', String(auswahl.has(o)));
          werte[f.id] = [...auswahl];
          merken();
        },
      }, o);
      return k;
    };
    // Vorgegebene Antworten und alles, was schon selbst eingetippt wurde
    const alle = [...f.optionen, ...[...auswahl].filter((o) => !f.optionen.includes(o))];
    chips.append(...alle.map(chip));

    const eigen = h('input', { type: 'text', maxlength: 120, placeholder: 'Eigene Antwort …', 'aria-label': `Eigene Antwort: ${f.frage}` });
    const eingeben = () => {
      const text = eigen.value.trim();
      if (!text) { eigen.focus(); return; }
      const schon = [...chips.children].find((k) => k.textContent.toLowerCase() === text.toLowerCase());
      if (!schon) { auswahl.add(text); chips.append(chip(text)); } else if (schon.getAttribute('aria-pressed') !== 'true') schon.click();
      werte[f.id] = [...auswahl];
      eigen.value = '';
      merken();
    };
    eigen.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); eingeben(); } });

    return h('fieldset', { class: 'chip-feld' },
      h('legend', {}, f.frage),
      chips,
      h('div', { class: 'zeile eigene-antwort' }, eigen, h('button', { class: 'knopf zweit klein', type: 'button', onclick: eingeben }, 'Eingeben')));
  }

  function ergebnis() {
    const zeilen = (b.zusammen || [])
      .map((z) => [z.titel, [].concat(werte[z.id] || []).join(', ')])
      .filter(([, w]) => w.trim());
    fuellen(ziel,
      zeilen.length ? h('dl', { class: 'w-liste' }, zeilen.map(([k, w]) => [h('dt', {}, k), h('dd', {}, w)])) : null,
      h('div', { class: 'rueckmeldung' }, metaSagt(b.fertigText, { art: 'richtig' })),
      h('div', { class: 'knopfreihe' }, h('button', { class: 'knopf zweit klein', type: 'button', onclick: () => { offen = true; zeichnen(); } }, b.aendernKnopf || 'Antworten ändern')));
  }
}
