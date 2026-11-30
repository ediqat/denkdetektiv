/*
  Faktencheck: Aussagen mit „Stimmt / Stimmt nicht / Weiß ich noch nicht“.
    modus: 'vorher'  (Fallakte 1)  speichert nur, ohne Auflösung
    modus: 'nachher' (Fallakte 9)  vergleicht mit vorher und löst auf
  Gespeichert: { antworten: { <Nummer>: 'ja'|'nein'|'offen' }, erledigt }
*/

import { h, formatiere, fuellen } from '../dom.js';
import { metaSagt, tabelle } from '../bausteine.js';
import { uebungsDaten } from '../speicher.js';
import { FAKTEN } from '../inhalte/faktencheck.js';

const WAHL = [['ja', 'Stimmt'], ['nein', 'Stimmt nicht'], ['offen', 'Weiß ich noch nicht']];
const richtig = (f, a) => a === (f.stimmt ? 'ja' : 'nein');
const anzahlRichtig = (antworten) => FAKTEN.filter((f, i) => richtig(f, antworten?.[i])).length;

export function render(ziel, b, ctx) {
  const nachher = b.modus === 'nachher';
  const antworten = { ...(ctx.lesen().antworten || {}) };
  zeichnen();

  function zeichnen() {
    if (ctx.lesen().erledigt) {
      if (nachher) aufloesung();
      else fuellen(ziel, metaSagt(b.fertigText, { art: 'richtig' }));
      return;
    }
    const knopf = h('button', {
      class: 'knopf gold', type: 'button',
      onclick: () => { ctx.fertig({ antworten }); zeichnen(); },
    }, b.knopf);
    const stand = h('p', { class: 'klein', 'aria-live': 'polite' });
    const pruefe = () => {
      const n = FAKTEN.filter((_, i) => antworten[i]).length;
      knopf.disabled = n < FAKTEN.length;
      stand.textContent = `${n} von ${FAKTEN.length} beantwortet`;
    };
    fuellen(ziel,
      h('ol', { class: 'fragen-liste' }, FAKTEN.map((f, i) => {
        const knoepfe = WAHL.map(([wert, text]) => h('button', {
          class: 'chip', type: 'button', 'aria-pressed': String(antworten[i] === wert),
          onclick: () => {
            antworten[i] = wert;
            knoepfe.forEach((k, j) => k.setAttribute('aria-pressed', String(WAHL[j][0] === wert)));
            ctx.speichern({ antworten });
            pruefe();
          },
        }, text));
        return h('li', {}, h('p', { html: formatiere(f.text) }), h('div', { class: 'chips', role: 'group', 'aria-label': f.text }, knoepfe));
      })),
      stand,
      h('div', { class: 'knopfreihe' }, knopf));
    pruefe();
  }

  function aufloesung() {
    const vorher = uebungsDaten(1, 'faktencheck');
    const hatVorher = Boolean(vorher.erledigt);
    const jetzt = anzahlRichtig(antworten);
    const damals = hatVorher ? anzahlRichtig(vorher.antworten) : 0;
    const zeichen = (f, a) => (!a ? '–' : a === 'offen' ? '?' : richtig(f, a) ? '✓' : '✗');
    const satz = !hatVorher ? b.ohneVorher
      : jetzt > damals ? b.mehr
        : jetzt === FAKTEN.length ? b.alles : b.gleich;
    fuellen(ziel,
      metaSagt(satz, { art: 'richtig', werte: { jetzt, damals, alle: FAKTEN.length } }),
      tabelle({
        kopf: ['Aussage', 'Anfang', 'Jetzt'],
        zeilen: FAKTEN.map((f, i) => [
          `${f.text} **${f.stimmt ? 'Stimmt.' : 'Stimmt nicht.'}** ${f.erklaerung}`,
          zeichen(f, hatVorher ? vorher.antworten?.[i] : null),
          zeichen(f, antworten[i]),
        ]),
      }),
      h('p', { class: 'klein' }, '✓ richtig · ✗ noch nicht richtig · ? wusste ich noch nicht'));
  }
}
