/*
  Formulare des Logbuchs: neues Projekt (mit Vorlage), Projekt ändern,
  erster Vorher-Check (Fallakte 11) und Abschluss-Rückblick.
  Die Lernrunde mit Timer steht in runde.js.
  Alle Textfelder sind freiwillig – außer dem Projektnamen.
*/

import { h, fuellen } from '../dom.js';
import { VORLAGEN } from '../inhalte/vorlagen.js';
import { LOGBUCH } from '../inhalte/logbuch.js';
import { projektAnlegen, projektAendern, eintragHinzufuegen, projekt, neuerSchritt, naechsterSchritt } from './daten.js';

const L = LOGBUCH;

/** Gruppe von Chips. mehrfach: mehrere wählbar. Gibt { el, wert() } zurück. */
export function chipGruppe(label, optionen, { mehrfach = false, start = null } = {}) {
  let auswahl = new Set([].concat(start ?? []).filter((x) => x != null && x !== ''));
  const eintraege = Array.isArray(optionen) ? optionen.map((o) => [o, o]) : Object.entries(optionen);
  const knoepfe = eintraege.map(([wert, text]) => h('button', {
    class: 'chip', type: 'button', 'aria-pressed': String(auswahl.has(wert)),
    onclick: () => {
      if (mehrfach) { if (auswahl.has(wert)) auswahl.delete(wert); else auswahl.add(wert); } else auswahl = new Set(auswahl.has(wert) ? [] : [wert]);
      knoepfe.forEach((k, i) => k.setAttribute('aria-pressed', String(auswahl.has(eintraege[i][0]))));
    },
  }, text));
  const el = h('fieldset', { class: 'chip-feld' }, h('legend', {}, label), h('div', { class: 'chips' }, knoepfe));
  return { el, wert: () => (mehrfach ? [...auswahl] : [...auswahl][0] ?? '') };
}

function textFeld(id, label, { wert = '', platzhalter = '', zeilen = 0, typ = 'text', zusatz = null } = {}) {
  const f = zeilen
    ? h('textarea', { id, rows: zeilen, placeholder: platzhalter, maxlength: 1000 })
    : h('input', { id, type: typ, placeholder: platzhalter, maxlength: 200 });
  f.value = wert || '';
  return { el: h('div', {}, h('label', { class: 'feld', for: id }, label), zusatz, f), f };
}

let zaehler = 0;
const eindeutig = (s) => `${s}-${++zaehler}`;

/** Projekt ändern (Name, Termin, die 4 W, Werkzeug). */
export function projektFormular({ projektId, beiFertig }) {
  const p = projekt(projektId);
  const F = L.projektFormular;
  const fehler = h('p', { class: 'hinweis warnung', hidden: true, role: 'alert' }, F.pflicht);
  const name = textFeld(eindeutig('p-name'), F.name, { wert: p.name });
  const was = textFeld(eindeutig('p-was'), F.was, { wert: p.was });
  const wieViel = textFeld(eindeutig('p-wieviel'), F.wieViel, { wert: p.wieViel });
  const wann = textFeld(eindeutig('p-wann'), F.wann, { wert: p.wann, typ: 'date' });
  const woran = textFeld(eindeutig('p-woran'), F.woran, { wert: p.woran, zusatz: h('p', { class: 'klein' }, F.woranHinweis) });
  const werkzeug = chipGruppe(F.werkzeug, F.werkzeuge, { start: p.werkzeug });

  return h('form', {
    class: 'logbuch-form',
    onsubmit: (e) => {
      e.preventDefault();
      const felder = {
        name: name.f.value.trim(),
        was: was.f.value.trim(),
        wieViel: wieViel.f.value.trim(),
        wann: wann.f.value,
        woran: woran.f.value.trim(),
        werkzeug: werkzeug.wert(),
      };
      if (!felder.name) { fehler.hidden = false; name.f.focus(); return; }
      projektAendern(projektId, felder);
      beiFertig?.(projektId);
    },
  },
    name.el, was.el, wieViel.el, wann.el, woran.el, werkzeug.el,
    fehler,
    h('div', { class: 'knopfreihe' }, h('button', { class: 'knopf gold', type: 'submit' }, F.aendern)),
  );
}

/**
 * Neues Projekt in drei Schritten: Vorlage wählen, Name und Ziel, Schritte auswählen.
 * vorschlag: Werte aus dem Ziel von Fallakte 5 (name, was, wieViel, woran)
 */
export function projektAssistent({ vorschlag = {}, hinweisWann = '', beiFertig }) {
  const A = L.assistent;
  const F = L.projektFormular;
  const rest = h('div');
  let art = '';
  const eingaben = { name: vorschlag.name || '', wann: '', woran: vorschlag.woran || '' };
  const karten = Object.entries(VORLAGEN).map(([k, v]) => h('button', {
    class: 'vorlage', type: 'button', 'aria-pressed': 'false',
    onclick: () => { art = k; karten.forEach((el, i) => el.setAttribute('aria-pressed', String(Object.keys(VORLAGEN)[i] === k))); weiter(); },
  },
    h('span', { class: 'vorlage-symbol', 'aria-hidden': 'true' }, v.symbol),
    h('strong', {}, v.name),
    h('span', { class: 'klein' }, v.kurz)));

  function weiter() {
    const v = VORLAGEN[art];
    const fehler = h('p', { class: 'hinweis warnung', hidden: true, role: 'alert' }, F.pflicht);
    const name = textFeld(eindeutig('n-name'), F.name, { wert: eingaben.name, platzhalter: v.nameBeispiel });
    const wann = textFeld(eindeutig('n-wann'), F.wann, {
      wert: eingaben.wann, typ: 'date', zusatz: hinweisWann ? h('p', { class: 'klein' }, hinweisWann) : null,
    });
    const woran = textFeld(eindeutig('n-woran'), F.woran, { wert: eingaben.woran, platzhalter: v.zielBeispiel });
    for (const [k, feld] of Object.entries({ name, wann, woran })) {
      feld.f.addEventListener('input', () => { eingaben[k] = feld.f.value; });
    }

    const auswahl = []; // { box, text, phase }
    const eintrag = (text, phase) => {
      const id = eindeutig('n-schritt');
      const box = h('input', { type: 'checkbox', id });
      box.checked = true;
      auswahl.push({ box, text, phase });
      return h('label', { class: 'schalter', for: id }, box, h('span', {}, text));
    };
    const eigene = h('div');
    const eigenesFeld = h('input', { type: 'text', maxlength: 200, placeholder: A.eigenerBeispiel, 'aria-label': A.eigener });
    const dazu = () => {
      const text = eigenesFeld.value.trim();
      if (!text) { eigenesFeld.focus(); return; }
      eigene.append(eintrag(text, A.eigenePhase));
      eigenesFeld.value = '';
      eigenesFeld.focus();
    };
    eigenesFeld.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); dazu(); } });

    fuellen(rest, h('form', {
      class: 'logbuch-form',
      onsubmit: (e) => {
        e.preventDefault();
        if (!name.f.value.trim()) { fehler.hidden = false; name.f.focus(); return; }
        const id = projektAnlegen({
          name: name.f.value.trim(),
          was: vorschlag.was || '',
          wieViel: vorschlag.wieViel || '',
          wann: wann.f.value,
          woran: woran.f.value.trim(),
          vorlage: art,
          schritte: auswahl.filter((x) => x.box.checked).map((x) => neuerSchritt(x.text, x.phase)),
        });
        beiFertig?.(id);
      },
    },
      h('h3', {}, A.schritt2),
      name.el, wann.el, woran.el,
      h('h3', {}, A.schritt3),
      h('p', { class: 'klein' }, A.schritteHinweis),
      v.phasen.map((ph) => h('fieldset', { class: 'phase' }, h('legend', {}, ph.name), ph.schritte.map((text) => eintrag(text, ph.name)))),
      eigene,
      h('div', { class: 'zeile' }, eigenesFeld, h('button', { class: 'knopf zweit', type: 'button', onclick: dazu }, A.dazuKnopf)),
      fehler,
      h('div', { class: 'knopfreihe' }, h('button', { class: 'knopf gold', type: 'submit' }, F.speichern))));
  }

  return h('div', {},
    h('h3', {}, A.schritt1),
    h('div', { class: 'vorlagen' }, karten),
    rest);
}

/** Vorher-Check */
export function vorherFormular(projektId, { beiFertig, abbrechen } = {}) {
  const C = L.checkins.vorher;
  const miniZiel = textFeld(eindeutig('v-ziel'), C.miniZiel, {
    wert: naechsterSchritt(projekt(projektId))?.text, platzhalter: C.miniZielBeispiel,
  });
  const dauer = chipGruppe(C.dauer, C.dauern);
  const strategie = chipGruppe(C.strategie, C.strategien, { mehrfach: true });
  const ablenkung = chipGruppe(C.ablenkung, C.ablenkungen, { mehrfach: true });
  return checkinRahmen(C, [miniZiel.el, dauer.el, strategie.el, ablenkung.el], () => eintragHinzufuegen(projektId, {
    art: 'vorher',
    miniZiel: miniZiel.f.value.trim(),
    dauer: dauer.wert(),
    strategien: strategie.wert(),
    ablenkung: ablenkung.wert(),
  }), { beiFertig, abbrechen });
}

/** Abschluss-Rückblick (3 Fragen), setzt das Projekt auf „fertig“. */
export function abschlussFormular(projektId, { beiFertig, abbrechen } = {}) {
  const A = L.abschluss;
  const felder = A.fragen.map((frage, i) => textFeld(eindeutig(`a-${i}`), frage, { zeilen: 2 }));
  return checkinRahmen({ titel: A.titel, untertitel: '' }, felder.map((f) => f.el), () => {
    const e = eintragHinzufuegen(projektId, { art: 'abschluss', antworten: felder.map((f) => f.f.value.trim()) });
    projektAendern(projektId, { status: 'fertig' });
    return e;
  }, { beiFertig, abbrechen, knopf: A.knopf });
}

function checkinRahmen(C, inhalt, speichern, { beiFertig, abbrechen, knopf } = {}) {
  const form = h('form', {
    class: 'logbuch-form checkin',
    onsubmit: (e) => {
      e.preventDefault();
      const eintrag = speichern();
      beiFertig?.(eintrag);
    },
  },
    h('h3', {}, C.titel),
    C.untertitel ? h('p', { class: 'klein' }, C.untertitel) : null,
    inhalt,
    h('div', { class: 'knopfreihe' },
      h('button', { class: 'knopf gold', type: 'submit' }, knopf || L.checkins.speichern),
      abbrechen ? h('button', { class: 'knopf zweit', type: 'button', onclick: abbrechen }, L.checkins.abbrechen) : null),
  );
  return form;
}

