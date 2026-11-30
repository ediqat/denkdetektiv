/*
  Seite 11 „Mein erstes Projekt“: drei Schritte, die direkt ins Logbuch schreiben.
    sichern  – Logbuch-Datei verbinden (oder Hinweis auf den Sicherungs-Knopf)
    anlegen  – erstes Projekt anlegen (Name ist Pflicht), vorausgefüllt mit dem Ziel von Seite 5
    vorher   – erster Vorher-Check für dieses Projekt
*/

import { h, fuellen } from '../dom.js';
import { metaSagt, meldung } from '../bausteine.js';
import { dateiMoeglich, dateiInfo, dateiNeuAnlegen, dateiOeffnen, uebungsDaten, beobachten, DATEI_VERWEIGERT } from '../speicher.js';
import { projekt } from '../logbuch/daten.js';
import { projektAssistent, vorherFormular } from '../logbuch/formulare.js';
import { LOGBUCH } from '../inhalte/logbuch.js';

export const sichern = {
  render(ziel, b, ctx) {
    const zeichnen = () => {
      const info = dateiInfo();
      if (!dateiMoeglich()) {
        fuellen(ziel, metaSagt(b.ohneDatei), h('div', { class: 'knopfreihe' },
          h('a', { class: 'knopf zweit', href: '#/sicherung' }, '💾 Zum Sicherungs-Knopf'),
          ctx.lesen().erledigt ? null : h('button', { class: 'knopf', type: 'button', onclick: () => { ctx.fertig(); zeichnen(); } }, b.verstandenKnopf)));
        return;
      }
      if (info.status === 'verbunden') {
        if (!ctx.lesen().erledigt) ctx.fertig();
        fuellen(ziel, metaSagt(b.verbunden, { art: 'richtig', werte: { datei: info.name } }));
        return;
      }
      const versuch = (fn) => async () => {
        try {
          await fn();
          if (dateiInfo().status === 'verweigert') meldung(DATEI_VERWEIGERT, { dauer: 12000 });
          else { ctx.fertig(); meldung('Logbuch-Datei verbunden.'); }
        } catch (e) { if (e?.name !== 'AbortError') meldung(e?.message || 'Das hat nicht geklappt.'); }
        zeichnen();
      };
      fuellen(ziel,
        metaSagt(b.mitDatei),
        info.status === 'verweigert' ? h('p', { class: 'hinweis warnung', role: 'alert' }, DATEI_VERWEIGERT) : null,
        h('div', { class: 'knopfreihe' },
          h('button', { class: 'knopf gold', type: 'button', onclick: versuch(dateiNeuAnlegen) }, 'Neue Logbuch-Datei anlegen'),
          h('button', { class: 'knopf zweit', type: 'button', onclick: versuch(dateiOeffnen) }, 'Vorhandene Datei öffnen'),
          info.status === 'braucht-erlaubnis' ? h('a', { class: 'knopf zweit', href: '#/sicherung' }, 'Wieder verbinden') : null));
    };
    zeichnen();
  },
};

export const anlegen = {
  render(ziel, b, ctx) {
    const zeichnen = () => {
      const id = ctx.lesen().projektId;
      const p = id ? projekt(id) : null;
      if (p) {
        fuellen(ziel,
          metaSagt(b.angelegt, { art: 'richtig', werte: { name: p.name } }),
          h('div', { class: 'knopfreihe' }, h('a', { class: 'knopf zweit', href: `#/logbuch/p/${p.id}` }, '📓 Im Logbuch ansehen')));
        return;
      }
      const z5 = uebungsDaten(5, 'zielcheck');
      const vorschlag = z5.erledigt ? { name: z5.was, was: z5.was, wieViel: z5.wieViel, woran: z5.woran } : {};
      fuellen(ziel,
        z5.erledigt ? h('p', { class: 'hinweis' }, LOGBUCH.projektFormular.vorschlag) : null,
        projektAssistent({
          vorschlag,
          hinweisWann: z5.erledigt && z5.wann ? LOGBUCH.projektFormular.vorschlagWann.replace('{wann}', z5.wann) : '',
          beiFertig: (neueId) => { ctx.fertig({ projektId: neueId }); zeichnen(); },
        }));
    };
    zeichnen();
  },
};

export const vorher = {
  render(ziel, b, ctx) {
    const zeichnen = () => {
      const projektId = uebungsDaten(11, 'projekt').projektId;
      const p = projektId ? projekt(projektId) : null;
      if (!p) { fuellen(ziel, h('p', { class: 'hinweis leise' }, b.zuerstProjekt)); return; }
      if (ctx.lesen().erledigt) {
        fuellen(ziel, metaSagt(b.fertigText, { art: 'richtig' }));
        return;
      }
      fuellen(ziel, vorherFormular(p.id, { beiFertig: () => { ctx.fertig(); zeichnen(); } }));
    };
    zeichnen();
    // Sobald das Projekt im Schritt davor angelegt wird, erscheint das Formular.
    let warSichtbar = false;
    const ab = beobachten(() => {
      if (!ziel.isConnected) { if (warSichtbar) ab(); return; }
      warSichtbar = true;
      if (uebungsDaten(11, 'projekt').projektId && ziel.querySelector('.hinweis.leise')) zeichnen();
    });
  },
};
