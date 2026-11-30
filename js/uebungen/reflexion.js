/*
  Schnell-Reflexion: antippen statt schreiben, danach freiwillige Notiz.
  Daten: { frage, optionen: [...], mehrfach: true|false, exklusiv: 'Text' (optional), notizImpuls (optional) }
  Gespeichert: { auswahl: [Texte], notiz, erledigt }
*/

import { h, formatiere, fuellen } from '../dom.js';
import { metaSagt, notizFeld } from '../bausteine.js';
import { ALLGEMEIN } from '../inhalte/allgemein.js';

export function render(ziel, b, ctx) {
  let auswahl = new Set(ctx.lesen().auswahl || []);
  const alle = b.exklusiv ? [...b.optionen, b.exklusiv] : [...b.optionen];
  const reaktion = h('div', { class: 'rueckmeldung', 'aria-live': 'polite' });

  const chips = alle.map((text) => h('button', {
    class: 'chip', type: 'button', 'aria-pressed': String(auswahl.has(text)),
    onclick: () => waehlen(text),
    html: formatiere(text),
  }));

  fuellen(ziel,
    h('p', { html: `<strong>${formatiere(b.frage)}</strong>` }),
    b.mehrfach ? h('p', { class: 'klein' }, ALLGEMEIN.mehrfachHinweis) : null,
    h('div', { class: 'chips', role: 'group', 'aria-label': b.frage }, chips),
    reaktion,
    notizFeld({
      wert: ctx.lesen().notiz || '',
      impuls: b.notizImpuls || '',
      vorschlaege: b.notizVorschlaege || [],
      speichern: (notiz) => ctx.speichern({ notiz }),
    }),
  );

  function waehlen(text) {
    if (!b.mehrfach) {
      auswahl = new Set(auswahl.has(text) ? [] : [text]);
    } else if (text === b.exklusiv) {
      auswahl = new Set(auswahl.has(text) ? [] : [text]);
    } else {
      auswahl.delete(b.exklusiv);
      if (auswahl.has(text)) auswahl.delete(text); else auswahl.add(text);
    }
    chips.forEach((c, i) => c.setAttribute('aria-pressed', String(auswahl.has(alle[i]))));
    const liste = alle.filter((t) => auswahl.has(t));
    if (liste.length) {
      ctx.fertig({ auswahl: liste });
      fuellen(reaktion, metaSagt(ALLGEMEIN.notiert, { art: 'leise', mitName: false }));
    } else {
      ctx.speichern({ auswahl: [], erledigt: false });
      reaktion.replaceChildren();
    }
  }
}
