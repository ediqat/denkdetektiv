/*
  Rückfrage beim Öffnen (statt Push-Nachrichten).
  Für jedes laufende Projekt, dessen letzter Eintrag mindestens 3 Tage alt ist
  (oder dessen Termin vorbei ist), fragt Agentin Meta nach, wie es weitergegangen ist.
  Höchstens einmal pro Öffnen und Projekt, jederzeit wegklickbar.
*/

import { h, fuellen } from '../dom.js';
import { metaSagt, dialog } from '../bausteine.js';
import { LOGBUCH } from '../inhalte/logbuch.js';
import { render as flowRender } from '../uebungen/flowkompass.js';
import {
  istFreigeschaltet, projekte, projekt, projektAendern, eintragHinzufuegen,
  letztesMiniZiel, tageSeit, terminVorbei, terminText,
} from './daten.js';
import { abschlussFormular } from './formulare.js';
import { tippsNachEintrag, tippsAnzeigen } from './tipps.js';
import seite8 from '../inhalte/seite-08.js';

const R = LOGBUCH.rueckfrage;
const MINDEST_TAGE = 3;
const schonGefragt = new Set(); // pro Öffnen der App

function faellig() {
  return projekte().filter((p) => {
    if (p.status !== 'aktiv' || p.runde || schonGefragt.has(p.id)) return false;
    const termin = terminVorbei(p) && p.terminGefragt !== p.wann;
    return termin || (p.eintraege.length > 0 && tageSeit(p) >= MINDEST_TAGE);
  });
}

/** Beim Start aufrufen: zeigt nacheinander die fälligen Rückfragen. */
export function rueckfragenStarten() {
  if (!istFreigeschaltet()) return;
  const naechste = faellig()[0];
  if (naechste) frage(naechste.id);
}

function frage(id) {
  schonGefragt.add(id);
  const p = projekt(id);
  const termin = terminVorbei(p) && p.terminGefragt !== p.wann;
  if (termin) projektAendern(id, { terminGefragt: p.wann });

  const inhalt = h('div');
  const mini = letztesMiniZiel(p);
  const text = termin
    ? R.termin.replace('{termin}', terminText(p.wann))
    : [R.text.replace('{projekt}', p.name).replace('{tage}', tageSeit(p)), mini ? R.miniZiel.replace('{miniZiel}', mini) : '', R.frage].filter(Boolean).join(' ');

  const { schliessen } = dialog('Rückfrage zu deinem Projekt', inhalt, { beimSchliessen: rueckfragenStarten });

  fuellen(inhalt,
    h('div', { class: 'kicker' }, `📓 ${p.name}`),
    metaSagt(text),
    h('div', { class: 'chips rueckfrage-antworten' },
      Object.entries(R.antworten).map(([k, label]) => h('button', { class: 'chip', type: 'button', onclick: () => antwort(k) }, label))));

  function antwort(k) {
    const ort = h('div');
    fuellen(inhalt, h('div', { class: 'kicker' }, `📓 ${p.name} · ${R.antworten[k]}`), ort);

    if (k === 'geklappt') {
      const geholfen = h('textarea', { rows: 2, id: 'rf-geholfen' });
      const ziel = h('input', { type: 'text', id: 'rf-ziel' });
      fuellen(ort, h('form', {
        onsubmit: (e) => {
          e.preventDefault();
          speichernUndDanke({ antwort: k, geholfen: geholfen.value.trim(), miniZiel: ziel.value.trim() });
        },
      },
        h('label', { class: 'feld', for: 'rf-geholfen' }, R.geklappt.frage), geholfen,
        h('label', { class: 'feld', for: 'rf-ziel' }, R.geklappt.neuesZiel), ziel,
        h('div', { class: 'knopfreihe' }, h('button', { class: 'knopf gold', type: 'submit' }, 'Speichern'))));
    } else if (k === 'teilweise') {
      const lag = h('textarea', { rows: 2, id: 'rf-lag' });
      const flowOrt = h('div');
      let flowZone = '';
      flowRender(flowOrt, { ...kompassDaten(), frage: R.teilweise.flow }, {
        lesen: () => ({}), speichern: () => {}, fertig: ({ zone }) => { flowZone = zone; },
      });
      fuellen(ort, h('form', {
        onsubmit: (e) => {
          e.preventDefault();
          const flow = { langeweile: 'leicht', lern: 'richtig', stress: 'schwer' }[flowZone] || '';
          speichernUndDanke({ antwort: k, woranLag: lag.value.trim(), flow });
        },
      },
        h('label', { class: 'feld', for: 'rf-lag' }, R.teilweise.frage), lag,
        flowOrt,
        h('div', { class: 'knopfreihe' }, h('button', { class: 'knopf gold', type: 'submit' }, 'Speichern'))));
    } else if (k === 'fest') {
      const e = eintragHinzufuegen(id, { art: 'rueckfrage', antwort: k });
      const tippOrt = h('div');
      fuellen(ort, metaSagt(R.fest), tippOrt, schliessKnopf());
      tippsAnzeigen(tippOrt, tippsNachEintrag(projekt(id), e));
    } else if (k === 'fertig') {
      fuellen(ort, abschlussFormular(id, {
        beiFertig: () => {
          eintragHinzufuegen(id, { art: 'rueckfrage', antwort: k });
          fuellen(ort, metaSagt(LOGBUCH.abschluss.fertig, { art: 'richtig' }), schliessKnopf());
        },
      }));
    } else if (k === 'pause') {
      eintragHinzufuegen(id, { art: 'rueckfrage', antwort: k });
      projektAendern(id, { status: 'pause' });
      fuellen(ort, metaSagt(R.pause), schliessKnopf());
    }
    ort.querySelector('textarea, input, button')?.focus();

    function speichernUndDanke(eintrag) {
      const e = eintragHinzufuegen(id, { art: 'rueckfrage', ...eintrag });
      const tippOrt = h('div');
      fuellen(ort, metaSagt(R.danke, { art: 'leise' }), tippOrt, schliessKnopf());
      tippsAnzeigen(tippOrt, tippsNachEintrag(projekt(id), e));
    }
  }

  function schliessKnopf() {
    return h('div', { class: 'knopfreihe' }, h('button', { class: 'knopf', type: 'button', onclick: schliessen }, 'Weiter'));
  }
}

function kompassDaten() {
  return seite8.bloecke.find((b) => b.format === 'flowkompass');
}
