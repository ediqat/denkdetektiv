/*
  Multiple Choice. Erst eine Antwort antippen, dann „Antwort prüfen“.
  Danach werden ALLE Optionen mit ihrer Erklärung aufgedeckt:
  gute grün, „kommt drauf an“ gelb, gewählte umrandet.

  Daten: {
    situation (optional), frage,
    optionen: [{ text, erklaerung, richtig: true | teilweise: true | (nichts = eher nicht) }],
    nachher (optional): Satz von Agentin Meta nach dem Aufdecken
  }
  Mehrere Optionen dürfen "richtig" oder "teilweise" sein.
  Gespeichert: { gewaehlt: <Index>, erledigt: true }
*/

import { h, formatiere, fuellen } from '../dom.js';
import { metaSagt } from '../bausteine.js';

const STUFEN = {
  richtig: { klasse: 'ist-richtig', marke: '✓', sr: 'Gut: ' },
  teilweise: { klasse: 'ist-teilweise', marke: '≈', sr: 'Kommt drauf an: ' },
  falsch: { klasse: 'ist-falsch', marke: '✗', sr: 'Eher nicht: ' },
};
const stufe = (o) => (o.richtig ? 'richtig' : o.teilweise ? 'teilweise' : 'falsch');

/**
 * Antwortliste zum Auswählen und Prüfen (auch fürs Quiz).
 * optionen: Liste der Optionen, reihenfolge: Anzeige-Reihenfolge (Indizes)
 * Gibt { el, aufdecken(index), sperren(ja) } zurück.
 */
export function antwortListe(optionen, { reihenfolge = optionen.map((_, i) => i), knopfText = 'Antwort prüfen', beimPruefen }) {
  let auswahl = null;
  let gesperrt = false;
  const pruefKnopf = h('button', {
    class: 'knopf gold', type: 'button', disabled: true,
    onclick: () => { if (auswahl != null) beimPruefen(auswahl); },
  }, knopfText);
  const knoepfe = new Map();
  const liste = h('div', { class: 'optionen', role: 'radiogroup' }, reihenfolge.map((i) => {
    const k = h('button', {
      class: 'option', type: 'button', role: 'radio', 'aria-checked': 'false',
      onclick: () => waehle(i),
    }, h('span', { html: formatiere(optionen[i].text) }));
    knoepfe.set(i, k);
    return k;
  }));
  const knopfReihe = h('div', { class: 'knopfreihe' }, pruefKnopf);

  function waehle(i) {
    if (gesperrt) return;
    auswahl = i;
    for (const [j, k] of knoepfe) {
      k.classList.toggle('ausgewaehlt', j === i);
      k.setAttribute('aria-checked', String(j === i));
    }
    pruefKnopf.disabled = false;
  }

  function aufdecken(gewaehlt) {
    gesperrt = true;
    knopfReihe.hidden = true;
    for (const [i, k] of knoepfe) {
      const o = optionen[i];
      const s = STUFEN[stufe(o)];
      k.disabled = true;
      k.classList.remove('ausgewaehlt');
      k.classList.add(s.klasse);
      k.classList.toggle('gewaehlt', i === gewaehlt);
      fuellen(k,
        h('span', { class: 'marke', 'aria-hidden': 'true' }, s.marke),
        h('span', { class: 'nur-sr' }, s.sr),
        h('span', { html: formatiere(o.text) }),
        i === gewaehlt ? h('span', { class: 'gewaehlt-text' }, 'deine Wahl') : null,
        o.erklaerung ? h('span', { class: 'erklaerung', html: formatiere(o.erklaerung) }) : null,
      );
    }
  }

  function sperren(ja) {
    for (const k of knoepfe.values()) k.disabled = ja;
    if (ja) pruefKnopf.disabled = true; else pruefKnopf.disabled = auswahl == null;
  }

  return { el: h('div', {}, liste, knopfReihe), aufdecken, sperren };
}

export function render(ziel, f, ctx) {
  const nachherOrt = h('div', { class: 'rueckmeldung', 'aria-live': 'polite' });
  const liste = antwortListe(f.optionen, {
    beimPruefen: (i) => {
      ctx.fertig({ gewaehlt: i, richtig: Boolean(f.optionen[i].richtig) });
      zeigen(i);
    },
  });

  fuellen(ziel,
    f.situation ? h('p', { html: formatiere(f.situation) }) : null,
    h('p', { class: 'auswahl-frage', html: `<strong>${formatiere(f.frage)}</strong>` }),
    liste.el,
    nachherOrt,
  );

  const g = ctx.lesen().gewaehlt;
  if (Number.isInteger(g)) zeigen(g);

  function zeigen(i) {
    liste.aufdecken(i);
    if (f.nachher) fuellen(nachherOrt, metaSagt(f.nachher, { art: 'leise' }));
  }
}
