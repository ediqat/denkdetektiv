/* Wiederkehrende Bausteine: Agentin Meta, Abzeichen, Meldungen, Vorlesen. */

import { h, s, formatiere } from './dom.js';
import { ALLGEMEIN } from './inhalte/allgemein.js';

/**
 * Sprechblase von Agentin Meta.
 * art: '' | 'gross' | 'leise' | 'richtig'
 */
export function metaSagt(text, { art = '', werte = {}, zusatz = null, mitName = true } = {}) {
  return h('div', { class: `meta ${art}` },
    h('img', { class: 'meta-bild', src: 'img/agentin-meta.svg', alt: '', width: 56, height: 56 }),
    h('div', { class: 'blase' },
      mitName ? h('div', { class: 'wer' }, ALLGEMEIN.mentorin) : null,
      h('div', { html: formatiere(text, werte) }),
      zusatz,
    ),
  );
}

/** Rundes Abzeichen mit Lupe (Farbe je Stufe). */
export function abzeichenBild(art) {
  const farbe = ALLGEMEIN.abzeichen[art]?.farbe ?? '#999';
  return s('svg', { viewBox: '0 0 40 40', 'aria-hidden': 'true' },
    s('circle', { cx: 20, cy: 20, r: 18, fill: farbe }),
    s('circle', { cx: 20, cy: 20, r: 14.5, fill: 'none', stroke: '#fff', 'stroke-width': 1.5, 'stroke-dasharray': '2 2' }),
    s('circle', { cx: 17.5, cy: 17.5, r: 6, fill: '#fff', 'fill-opacity': .35, stroke: '#fff', 'stroke-width': 2.5 }),
    s('line', { x1: 22, y1: 22, x2: 28, y2: 28, stroke: '#fff', 'stroke-width': 3.5, 'stroke-linecap': 'round' }),
  );
}

export function abzeichenZeile(art) {
  if (!art) return null;
  return h('div', { class: 'abzeichen' }, abzeichenBild(art), ALLGEMEIN.abzeichen[art].name);
}

/** Kurze Meldung unten am Bildschirm. knopf: { text, aktion } */
export function meldung(text, { dauer = 4500, knopf = null } = {}) {
  const ziel = document.getElementById('meldungen');
  if (!ziel) return;
  const el = h('div', { class: 'meldung', role: 'status' },
    h('div', { style: 'flex:1', html: formatiere(text) }),
    knopf ? h('button', { class: 'knopf gold', type: 'button', onclick: () => { el.remove(); knopf.aktion(); } }, knopf.text) : null,
    h('button', { class: 'knopf zweit klein', type: 'button', 'aria-label': 'Meldung schließen', onclick: () => el.remove() }, '✕'),
  );
  ziel.append(el);
  if (dauer) setTimeout(() => el.remove(), dauer);
}

/**
 * Vorlese-Knopf für den Einstiegstext. Er erscheint nur,
 * wenn die Datei audio/seite-0N.mp3 tatsächlich vorhanden ist.
 */
export function vorleseKnopf(nr) {
  const datei = `audio/seite-${String(nr).padStart(2, '0')}.mp3`;
  const audio = new Audio();
  audio.preload = 'metadata';
  const knopf = h('button', { class: 'knopf zweit klein vorlesen', type: 'button', hidden: true }, ALLGEMEIN.vorlesenKnopf);
  audio.addEventListener('loadedmetadata', () => { knopf.hidden = false; });
  audio.addEventListener('error', () => { knopf.hidden = true; });
  audio.addEventListener('ended', () => { knopf.textContent = ALLGEMEIN.vorlesenKnopf; });
  knopf.addEventListener('click', () => {
    if (audio.paused) {
      audio.play().catch(() => { knopf.hidden = true; });
      knopf.textContent = ALLGEMEIN.vorlesenStopp;
    } else {
      audio.pause();
      knopf.textContent = ALLGEMEIN.vorlesenKnopf;
    }
  });
  audio.src = datei;
  knopf._audio = audio;
  return knopf;
}

/** Freiwilliges Notizfeld hinter „📝 Möchtest du dir etwas notieren?“ */
export function notizFeld({ wert = '', impuls = '', vorschlaege = [], speichern }) {
  const hinweis = h('div', { class: 'speicher-hinweis', 'aria-live': 'polite' });
  let timer = null;
  const feld = h('textarea', {
    'aria-label': impuls || 'Deine Notiz',
    placeholder: impuls || '',
    oninput: () => {
      clearTimeout(timer);
      hinweis.textContent = '';
      timer = setTimeout(() => { speichern(feld.value); hinweis.textContent = ALLGEMEIN.notiert; }, 600);
    },
  });
  feld.value = wert;
  return h('details', { class: 'notiz', open: wert ? true : null },
    h('summary', {}, ALLGEMEIN.notizHinweis),
    impuls ? h('p', { class: 'klein' }, impuls) : null,
    vorschlaege.length
      ? h('div', { class: 'chips notiz-vorschlaege', role: 'group', 'aria-label': 'Vorschläge zum Antippen' }, vorschlaege.map((v) => h('button', {
        class: 'chip', type: 'button',
        onclick: () => {
          const davor = feld.value.trimEnd();
          feld.value = `${davor}${davor ? '\n' : ''}${v.replace(/…$/, '')}`;
          feld.dispatchEvent(new Event('input'));
          feld.focus();
        },
      }, v)))
      : null,
    feld,
    hinweis,
  );
}

/** Tabelle aus { kopf: ['…', …], zeilen: [['…', …], …] }. Zellen dürfen **fett** enthalten. */
export function tabelle(t) {
  return h('div', { class: 'tabelle-huelle' },
    h('table', { class: 'tabelle' },
      t.kopf ? h('thead', {}, h('tr', {}, t.kopf.map((k) => h('th', { scope: 'col', html: formatiere(k) })))) : null,
      h('tbody', {}, t.zeilen.map((z) => h('tr', {}, z.map((zelle) => h('td', { html: formatiere(zelle) }))))),
    ));
}

/**
 * Druckt nur das übergebene Element (Urkunde, Herzeige-Ansicht).
 * Im Druckdialog kann man auch „Als PDF speichern“ wählen.
 */
export function drucken(element) {
  let ort = document.getElementById('druckbereich');
  if (!ort) {
    ort = h('div', { id: 'druckbereich' });
    document.body.append(ort);
  }
  ort.replaceChildren(element);
  document.body.classList.add('drucken');
  const fertig = () => {
    document.body.classList.remove('drucken');
    ort.replaceChildren();
    window.removeEventListener('afterprint', fertig);
  };
  window.addEventListener('afterprint', fertig);
  setTimeout(() => window.print(), 50);
}

/** Dialog über der Seite (für Rückfragen und Schnell-Notiz). Gibt { el, schliessen } zurück. */
export function dialog(titel, inhalt, { beimSchliessen } = {}) {
  const zuvor = document.activeElement;
  const schliessen = () => {
    huelle.remove();
    document.removeEventListener('keydown', taste);
    zuvor?.focus?.();
    beimSchliessen?.();
  };
  const taste = (e) => { if (e.key === 'Escape') schliessen(); };
  const kasten = h('div', { class: 'dialog', role: 'dialog', 'aria-modal': 'true', 'aria-label': titel, tabindex: -1 },
    h('button', { class: 'dialog-zu', type: 'button', 'aria-label': 'Schließen', onclick: schliessen }, '✕'),
    inhalt,
  );
  const huelle = h('div', { class: 'dialog-huelle', onclick: (e) => { if (e.target === huelle) schliessen(); } }, kasten);
  document.body.append(huelle);
  document.addEventListener('keydown', taste);
  kasten.focus();
  return { el: kasten, schliessen };
}
