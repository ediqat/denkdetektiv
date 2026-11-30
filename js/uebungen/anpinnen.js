/*
  „Spuren sichern“ (Seite 10): Fehler an die richtige Stelle im Tagebuch pinnen.
  Bedienung: Fehler antippen, dann die unterstrichene Stelle antippen,
  ODER den Fehler auf die Stelle ziehen. Passt er nicht, bleibt er nicht hängen.

  Daten: {
    tagebuch: [{ titel, text }],   // [kennung:Textstelle] markiert eine Stelle
    fehler: [{ id, name, erklaerung, tipp }],
    fertigText,
  }
  Gespeichert: { pins: [kennungen], erledigt }
*/

import { h, fuellen, mischen } from '../dom.js';
import { metaSagt } from '../bausteine.js';
import { ziehbar } from './zuordnen.js';

const STELLE = /\[(\w+):([^\]]+)\]/g;

export function render(ziel, b, ctx) {
  const pins = new Set(ctx.lesen().erledigt ? b.fehler.map((f) => f.id) : ctx.lesen().pins || []);
  const reihenfolge = mischen(b.fehler);
  let gewaehlt = null;
  const stapel = h('div', { class: 'pin-stapel', role: 'group', 'aria-label': 'Fehler zum Anpinnen' });
  const buch = h('div', { class: 'markier-text tagebuch beweis' });
  const antwort = h('div', { class: 'rueckmeldung', 'aria-live': 'polite' });

  fuellen(ziel,
    b.bedienung ? h('p', { class: 'klein' }, b.bedienung) : null,
    stapel, buch, antwort);
  zeichnen();
  if (pins.size === b.fehler.length) fuellen(antwort, metaSagt(b.fertigText, { art: 'richtig' }));

  function pinnen(stelle, id = gewaehlt) {
    if (!id) {
      fuellen(antwort, metaSagt(b.zuerstWaehlen, { art: 'leise', mitName: false }));
      return;
    }
    const fehler = b.fehler.find((f) => f.id === id);
    gewaehlt = null;
    if (id !== stelle) {
      zeichnen();
      fuellen(antwort, metaSagt(`**${fehler.name}** hält an dieser Stelle nicht. ${fehler.tipp}`, { art: 'leise' }));
      return;
    }
    pins.add(id);
    ctx.speichern({ pins: [...pins] });
    zeichnen();
    const alle = pins.size === b.fehler.length;
    fuellen(antwort, metaSagt(alle ? b.fertigText : `📌 **${fehler.name}:** ${fehler.erklaerung}`, { art: 'richtig' }));
    if (alle && !ctx.lesen().erledigt) ctx.fertig({ pins: [...pins] });
  }

  function fehlerKnopf(f) {
    const el = h('button', {
      class: 'chip pin-fehler', type: 'button', 'aria-pressed': String(gewaehlt === f.id),
      onclick: () => {
        if (el.dataset.gezogen) return;
        gewaehlt = gewaehlt === f.id ? null : f.id;
        fuellen(antwort);
        zeichnen();
      },
      onpointerdown: (e) => ziehbar(e, el, '[data-stelle]', (z) => pinnen(z.dataset.stelle, f.id)),
    }, f.name, h('span', { class: 'griff', 'aria-hidden': 'true' }, '⠿'));
    return el;
  }

  function absatzTeile(text) {
    const teile = [];
    let ende = 0;
    for (const t of text.matchAll(STELLE)) {
      const [ganz, kennung, worte] = t;
      teile.push(text.slice(ende, t.index));
      if (pins.has(kennung)) {
        teile.push(h('mark', { class: 'pin-stelle fest' }, worte),
          h('span', { class: 'pin' }, '📌 ', b.fehler.find((f) => f.id === kennung).name));
      } else {
        // span statt button, damit lange Stellen am Handy im Satz umbrechen
        teile.push(h('span', {
          class: `pin-stelle${gewaehlt ? ' bereit' : ''}`, role: 'button', tabindex: 0, 'data-stelle': kennung,
          onclick: () => pinnen(kennung),
          onkeydown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pinnen(kennung); } },
        }, worte));
      }
      ende = t.index + ganz.length;
    }
    teile.push(text.slice(ende));
    return teile;
  }

  function zeichnen() {
    fuellen(stapel, reihenfolge.filter((f) => !pins.has(f.id)).map(fehlerKnopf));
    stapel.hidden = !stapel.hasChildNodes();
    fuellen(buch, b.tagebuch.map((a) => h('p', {}, h('strong', {}, a.titel), ' ', absatzTeile(a.text))));
  }
}
