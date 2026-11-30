/*
  Ziel-Check (Seite 5, Pflicht): eigenes Ziel in vier Feldern (WaWi-WaWo) mit Live-Checkliste.
  Bei „Wie viel?“ fragt Agentin Meta nach, ob das wirklich schaffbar ist.
  Das Ziel wird auf Seite 11 als Vorschlag fürs erste Projekt angeboten.
  Gespeichert: { was, wieViel, wann, woran, schaffbar, erledigt }
*/

import { h, fuellen } from '../dom.js';
import { metaSagt } from '../bausteine.js';

const FELDER = ['was', 'wieViel', 'wann', 'woran'];

export function render(ziel, b, ctx) {
  const st = ctx.lesen();
  const eingaben = {};
  const haken = {};
  const nachfrageOrt = h('div', { 'aria-live': 'polite' });
  const ergebnis = h('div', { class: 'rueckmeldung', 'aria-live': 'polite' });
  let schaffbar = st.schaffbar || null; // 'ja' | 'kleiner'

  const speichernKnopf = h('button', { class: 'knopf gold', type: 'button', onclick: fertig }, b.knopf);

  const liste = h('ul', { class: 'w-checkliste', 'aria-label': 'Checkliste' },
    FELDER.map((k) => {
      haken[k] = h('li', {}, h('span', { class: 'w-haken', 'aria-hidden': 'true' }), b.felder[k].kurz);
      return haken[k];
    }));

  const formular = h('div', { class: 'zielcheck-felder' },
    FELDER.map((k) => {
      const f = h('input', { type: 'text', id: `ziel-${k}`, placeholder: b.felder[k].beispiel, maxlength: 160 });
      f.value = st[k] || '';
      f.addEventListener('input', () => {
        if (k === 'wieViel') schaffbar = null;
        aktualisieren();
      });
      if (k === 'wieViel') f.addEventListener('change', aktualisieren);
      eingaben[k] = f;
      return h('div', {},
        h('label', { class: 'feld', for: `ziel-${k}` }, b.felder[k].frage),
        f,
        k === 'wieViel' ? nachfrageOrt : null);
    }));

  fuellen(ziel,
    h('div', { class: 'zielcheck' }, formular, liste),
    h('div', { class: 'knopfreihe' }, speichernKnopf),
    ergebnis);
  aktualisieren();
  if (st.erledigt) zeigeErgebnis(false);

  function werte() {
    return Object.fromEntries(FELDER.map((k) => [k, eingaben[k].value.trim()]));
  }

  function aktualisieren() {
    const w = werte();
    for (const k of FELDER) haken[k].classList.toggle('an', Boolean(w[k]));
    speichernKnopf.disabled = !FELDER.every((k) => w[k]);

    if (w.wieViel && !schaffbar) {
      fuellen(nachfrageOrt, metaSagt(b.nachfrage, {
        art: 'leise',
        zusatz: h('div', { class: 'chips' },
          h('button', { class: 'chip', type: 'button', onclick: () => { schaffbar = 'ja'; aktualisieren(); } }, b.nachfrageJa),
          h('button', {
            class: 'chip', type: 'button',
            onclick: () => { schaffbar = 'kleiner'; aktualisieren(); eingaben.wieViel.focus(); eingaben.wieViel.select(); },
          }, b.nachfrageKleiner)),
      }));
    } else if (schaffbar === 'kleiner') {
      fuellen(nachfrageOrt, metaSagt(b.kleinerText, { art: 'leise' }));
    } else {
      fuellen(nachfrageOrt);
    }
    ctx.speichern({ ...w, schaffbar });
  }

  function fertig() {
    ctx.fertig({ ...werte(), schaffbar });
    zeigeErgebnis(true);
  }

  function zeigeErgebnis(frisch) {
    const w = werte();
    fuellen(ergebnis,
      h('div', { class: 'ziel-karte' },
        h('div', { class: 'kicker' }, b.ergebnisTitel),
        h('dl', {}, FELDER.map((k) => [h('dt', {}, b.felder[k].kurz), h('dd', {}, w[k])]))),
      metaSagt(b.fertigText, { art: frisch ? 'richtig' : 'leise' }));
  }
}

export { FELDER };
