/*
  Selbst-Experiment „Die Ablenkungs-Falle“ (Seite 6).
  Runde 1: 10 Kopfrechnungen, die Zeit läuft.
  Runde 2: 10 gleich schwere Rechnungen, dazwischen ploppen „Nachrichten“ auf.
  Gespeichert: { runde1: { sekunden, fehler }, runde2: { sekunden, fehler }, erledigt }
*/

import { h, fuellen } from '../dom.js';
import { metaSagt } from '../bausteine.js';

const zufall = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

/** Gleich schwere Aufgaben: plus/minus mit Zehnerübergang und kleines Einmaleins. */
function aufgaben(anzahl) {
  const liste = [];
  for (let i = 0; i < anzahl; i++) {
    const art = i % 3;
    if (art === 0) {
      const a = zufall(14, 68); const b = zufall(4, 9);
      liste.push({ text: `${a} + ${b}`, loesung: a + b });
    } else if (art === 1) {
      const a = zufall(32, 91); const b = zufall(4, 9);
      liste.push({ text: `${a} − ${b}`, loesung: a - b });
    } else {
      const a = zufall(3, 9); const b = zufall(3, 9);
      liste.push({ text: `${a} · ${b}`, loesung: a * b });
    }
  }
  return liste;
}

const ergebnisText = (r) => `${r.sekunden} ${r.sekunden === 1 ? 'Sekunde' : 'Sekunden'}, ${r.fehler} Fehler`;

export function render(ziel, b, ctx) {
  const st = ctx.lesen();
  if (st.erledigt) return auswertung();
  start();

  function start() {
    fuellen(ziel,
      metaSagt(b.anleitung),
      h('div', { class: 'knopfreihe' }, h('button', { class: 'knopf gold', type: 'button', onclick: () => runde(1) }, b.runde1Knopf)));
  }

  function runde(nr) {
    const liste = aufgaben(b.anzahl || 10);
    const popupBei = nr === 2 ? (b.popupNach || [2, 5, 8]) : [];
    let index = 0;
    let fehler = 0;
    const beginn = Date.now();

    const zaehler = h('div', { class: 'klein' });
    const aufgabe = h('div', { class: 'rechnung', 'aria-live': 'polite' });
    const feld = h('input', { type: 'text', inputmode: 'numeric', pattern: '[0-9]*', autocomplete: 'off', class: 'rechen-feld', 'aria-label': 'Ergebnis' });
    const formular = h('form', {
      class: 'rechen-form',
      onsubmit: (e) => {
        e.preventDefault();
        if (feld.value.trim() === '') return;
        if (Number(feld.value.trim()) !== liste[index].loesung) fehler++;
        index++;
        feld.value = '';
        if (index >= liste.length) return fertig();
        if (popupBei.includes(index)) nachricht(popupBei.indexOf(index));
        zeige();
      },
    }, aufgabe, h('span', { 'aria-hidden': 'true' }, '='), feld, h('button', { class: 'knopf', type: 'submit' }, 'OK'));

    fuellen(ziel, h('div', { class: 'kicker' }, nr === 1 ? b.runde1Titel : b.runde2Titel), zaehler, formular);
    ziel.closest('.karte')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    zeige();

    function zeige() {
      zaehler.textContent = `Rechnung ${index + 1} von ${liste.length}`;
      aufgabe.textContent = liste[index].text;
      feld.focus();
    }

    function nachricht(i) {
      const n = b.nachrichten[i % b.nachrichten.length];
      feld.disabled = true;
      const weg = h('button', {
        class: 'knopf klein', type: 'button',
        onclick: () => { box.remove(); feld.disabled = false; feld.focus(); },
      }, 'Wegklicken');
      const box = h('div', { class: 'popup-nachricht', role: 'alertdialog', 'aria-label': 'Nachricht' },
        h('div', { class: 'popup-absender' }, n.von), h('div', {}, n.text), weg);
      ziel.append(box);
      setTimeout(() => weg.focus(), 30);
    }

    function fertig() {
      const ergebnis = { sekunden: Math.round((Date.now() - beginn) / 1000), fehler };
      if (nr === 1) {
        ctx.speichern({ runde1: ergebnis, runde2: null });
        fuellen(ziel,
          metaSagt(b.zwischenText, { art: 'leise', werte: ergebnis }),
          h('div', { class: 'knopfreihe' }, h('button', { class: 'knopf gold', type: 'button', onclick: () => runde(2) }, b.runde2Knopf)));
      } else {
        ctx.fertig({ runde2: ergebnis });
        auswertung();
      }
    }
  }

  function auswertung() {
    const { runde1: r1, runde2: r2 } = ctx.lesen();
    fuellen(ziel,
      h('div', { class: 'ergebnis-tabelle' },
        h('div', {}, h('strong', {}, b.runde1Titel), h('span', {}, ergebnisText(r1))),
        h('div', {}, h('strong', {}, b.runde2Titel), h('span', {}, ergebnisText(r2)))),
      metaSagt(b.auswertung, { art: 'richtig' }),
      h('div', { class: 'knopfreihe' }, h('button', {
        class: 'knopf zweit klein', type: 'button',
        onclick: () => runde(1),
      }, b.nochmalKnopf)));
  }
}
