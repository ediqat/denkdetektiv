/*
  Lernrunde mit Timer – der geführte Ablauf auf der Projektseite:
    1. Start-Check   (Schritt, Ziel, Dauer, passt die Umgebung?)
    2. Timer         (Pause möglich, läuft auch weiter, wenn man die Seite verlässt)
    3. Danach-Check  (weitergekommen? konzentriert? Schritt fertig?)
    4. Weitermachen oder Pause
  Der laufende Stand liegt in projekt.runde:
  { schrittId, miniZiel, minuten, umgebung, strategien, start, ende, rest, aus }
  „ende“ ist der Zeitpunkt (ms), an dem die Zeit um ist; bei Pause gilt „rest“.
*/

import { h, fuellen, formatiere } from '../dom.js';
import { metaSagt, meldung } from '../bausteine.js';
import { LOGBUCH } from '../inhalte/logbuch.js';
import { projekt, projektAendern, eintragHinzufuegen, schrittAbhaken, naechsterSchritt } from './daten.js';
import { chipGruppe } from './formulare.js';
import { tippsNachEintrag, tippsAnzeigen } from './tipps.js';

const R = LOGBUCH.runde;

const restMs = (r) => Math.max(0, r.rest ?? r.ende - Date.now());
const uhr = (ms) => {
  const s = Math.ceil(ms / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

/**
 * Baut den Bereich „Lernrunde“. beiAenderung() wird nach jedem Speichern aufgerufen.
 * Gibt { el, starten(schrittId), aufraeumen() } zurück.
 */
export function lernrunde(projektId, beiAenderung) {
  const el = h('section', { class: 'abschnitt karte runde' });
  let takt = null;
  const stoppen = () => { clearInterval(takt); takt = null; };
  const setzen = (runde) => { projektAendern(projektId, { runde }); beiAenderung(); };

  function zeigen() {
    stoppen();
    const p = projekt(projektId);
    if (!p) return;
    el.hidden = p.status === 'fertig' && !p.runde;
    if (!p.runde) bereit();
    else if (p.runde.aus || restMs(p.runde) <= 0) danach();
    else laeuft();
  }

  function bereit() {
    const naechster = naechsterSchritt(projekt(projektId));
    fuellen(el,
      h('h2', {}, R.titel),
      naechster
        ? h('p', {}, h('strong', {}, `${R.naechster} `), naechster.text)
        : projekt(projektId).schritte?.length ? h('p', {}, R.alleErledigt) : null,
      h('div', { class: 'knopfreihe' }, h('button', { class: 'knopf gold', type: 'button', onclick: () => startCheck(naechster?.id) }, R.startKnopf)));
  }

  function startCheck(schrittId = '') {
    stoppen();
    const p = projekt(projektId);
    if (p.runde) { zeigen(); meldung(R.laeuftSchon); return; }
    const offen = (p.schritte || []).filter((s) => !s.erledigt || s.id === schrittId);
    const wahl = h('select', { id: 'runde-schritt' },
      offen.map((s) => h('option', { value: s.id }, s.text)),
      h('option', { value: '' }, R.ohneSchritt));
    wahl.value = offen.some((s) => s.id === schrittId) ? schrittId : '';
    const ziel = h('input', { type: 'text', id: 'runde-ziel', maxlength: 200, placeholder: R.zielBeispiel });
    const umgebung = chipGruppe(R.umgebung, R.umgebungen, { mehrfach: true });
    const strategie = chipGruppe(R.strategie, LOGBUCH.checkins.vorher.strategien, { mehrfach: true });
    const dauer = chipGruppe(R.dauer, R.dauern, { start: 20 });

    fuellen(el,
      h('h2', {}, R.checkTitel),
      h('p', { class: 'klein' }, R.checkUntertitel),
      h('form', {
        class: 'logbuch-form',
        onsubmit: (e) => {
          e.preventDefault();
          const minuten = Number(dauer.wert()) || 20;
          setzen({
            schrittId: wahl.value,
            miniZiel: ziel.value.trim(),
            minuten,
            umgebung: umgebung.wert(),
            strategien: strategie.wert(),
            start: new Date().toISOString(),
            ende: Date.now() + minuten * 60000,
            rest: null,
          });
          zeigen();
        },
      },
        h('label', { class: 'feld', for: 'runde-schritt' }, R.schritt), wahl,
        h('label', { class: 'feld', for: 'runde-ziel' }, R.ziel, ' ', h('span', { class: 'feld-zusatz' }, '(freiwillig)')), ziel,
        umgebung.el,
        strategie.el,
        dauer.el,
        h('div', { class: 'knopfreihe' },
          h('button', { class: 'knopf gold', type: 'submit' }, R.los),
          h('button', { class: 'knopf zweit', type: 'button', onclick: zeigen }, LOGBUCH.checkins.abbrechen))));
    el.scrollIntoView({ block: 'start' });
    wahl.focus({ preventScroll: true });
  }

  function laeuft() {
    const r = projekt(projektId).runde;
    const schritt = (projekt(projektId).schritte || []).find((s) => s.id === r.schrittId);
    const pause = r.rest != null;
    const zahl = h('div', { class: 'timer-zahl', role: 'timer' }, uhr(restMs(r)));
    const balken = h('span');
    const aktualisieren = () => {
      const ms = restMs(projekt(projektId)?.runde ?? r);
      zahl.textContent = uhr(ms);
      balken.style.width = `${100 - (ms / (r.minuten * 60000)) * 100}%`;
    };
    fuellen(el,
      h('h2', {}, pause ? R.pausiert : R.laeuft),
      schritt ? h('p', {}, h('strong', {}, schritt.text)) : null,
      r.miniZiel ? h('p', {}, `🎯 ${r.miniZiel}`) : null,
      zahl,
      h('div', { class: 'balken', 'aria-hidden': 'true' }, balken),
      h('div', { class: 'knopfreihe' },
        h('button', {
          class: 'knopf zweit', type: 'button',
          onclick: () => {
            setzen(pause ? { ...r, rest: null, ende: Date.now() + r.rest } : { ...r, rest: restMs(r) });
            zeigen();
          },
        }, pause ? R.weiter : R.pause),
        h('button', {
          class: 'knopf gold', type: 'button',
          onclick: () => { setzen({ ...r, rest: restMs(r), aus: true }); zeigen(); },
        }, R.frueher),
        h('button', {
          class: 'link-knopf', type: 'button',
          onclick: () => { if (confirm(R.verwerfenFrage)) { setzen(null); zeigen(); } },
        }, R.verwerfen)));
    aktualisieren();
    if (!pause) {
      takt = setInterval(() => {
        if (!el.isConnected || !projekt(projektId)?.runde) { stoppen(); return; }
        aktualisieren();
        if (restMs(projekt(projektId).runde) <= 0) { meldung(R.zeitUm); zeigen(); }
      }, 500);
    }
  }

  function danach() {
    const r = projekt(projektId).runde;
    const schritt = (projekt(projektId).schritte || []).find((s) => s.id === r.schrittId);
    const gelernt = Math.max(1, Math.round((r.minuten * 60000 - restMs(r)) / 60000));
    const weiter = chipGruppe(R.weitergekommen, R.weitergekommenOptionen);
    const konzentration = chipGruppe(R.konzentration, R.konzentrationOptionen);
    const flow = chipGruppe(R.flow, LOGBUCH.checkins.zwischen.flowOptionen);
    const fertig = h('input', { type: 'checkbox', id: 'runde-fertig' });
    const notiz = h('textarea', { id: 'runde-notiz', rows: 2, maxlength: 1000 });

    fuellen(el,
      h('h2', {}, R.danachTitel),
      h('p', {}, formatiere(R.danachText, { minuten: gelernt }), r.miniZiel ? ` 🎯 ${r.miniZiel}` : ''),
      h('form', {
        class: 'logbuch-form',
        onsubmit: (e) => {
          e.preventDefault();
          const eintrag = eintragHinzufuegen(projektId, {
            art: 'runde',
            schrittId: r.schrittId,
            schritt: schritt?.text || '',
            miniZiel: r.miniZiel,
            minuten: gelernt,
            umgebung: r.umgebung,
            strategien: r.strategien,
            weiter: weiter.wert(),
            verstehen: weiter.wert() === R.weitergekommenOptionen[2] ? 'Nein' : '',
            konzentration: konzentration.wert(),
            flow: flow.wert(),
            notiz: notiz.value.trim(),
            schrittFertig: fertig.checked,
          });
          if (fertig.checked && schritt) schrittAbhaken(projektId, schritt.id, true);
          setzen(null);
          abschluss(eintrag);
        },
      },
        weiter.el, konzentration.el, flow.el,
        schritt ? h('label', { class: 'schalter', for: 'runde-fertig' }, fertig, `${R.schrittFertig} „${schritt.text}“`) : null,
        h('label', { class: 'feld', for: 'runde-notiz' }, R.notiz, ' ', h('span', { class: 'feld-zusatz' }, '(freiwillig)')), notiz,
        h('div', { class: 'knopfreihe' }, h('button', { class: 'knopf gold', type: 'submit' }, R.speichern))));
  }

  function abschluss(eintrag) {
    const p = projekt(projektId);
    const antwort = R.rueckmeldung[R.weitergekommenOptionen.indexOf(eintrag.weiter)] ?? R.gespeichert;
    const tippOrt = h('div');
    fuellen(el,
      h('h2', {}, R.gespeichert),
      metaSagt(antwort, { art: 'leise' }),
      tippOrt,
      h('p', {}, R.wieWeiter),
      h('div', { class: 'knopfreihe' },
        h('button', { class: 'knopf gold', type: 'button', onclick: () => startCheck(naechsterSchritt(projekt(projektId))?.id) }, R.nochEine),
        h('button', {
          class: 'knopf zweit', type: 'button',
          onclick: () => { projektAendern(projektId, { status: 'pause' }); meldung(R.pauseGespeichert); location.hash = '#/logbuch'; },
        }, R.pauseSpeichern)));
    tippsAnzeigen(tippOrt, tippsNachEintrag(p, eintrag));
  }

  zeigen();
  return { el, starten: startCheck, zeigen, aufraeumen: stoppen };
}
