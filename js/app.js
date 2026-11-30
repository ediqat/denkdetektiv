/*
  Start der App und Router.
  Routen (alles hinter dem #, damit die App unter jedem Unterpfad läuft):
    #/              Übersicht
    #/seite/3       Fallakte 3
    #/sicherung     Speichern & Sichern
    #/logbuch       Projekt-Logbuch (…/neu, …/p/<id>, …/herzeigen)
*/

import { laden, beobachten, dauerhaftAnfragen, dateiStarten, dateiInfo, dateiWiederVerbinden, DATEI_VERWEIGERT } from './speicher.js';
import { pruefen, anzahlErledigt } from './fortschritt.js';
import { SEITEN } from './inhalte/index.js';
import { ALLGEMEIN } from './inhalte/allgemein.js';
import { meldung } from './bausteine.js';
import { uebersichtAnzeigen } from './ansichten/uebersicht.js';
import { seiteAnzeigen } from './ansichten/seite.js';
import { sicherungAnzeigen } from './ansichten/sicherung.js';
import { logbuchAnzeigen, neuesProjektAnzeigen, projektAnzeigen, herzeigenAnzeigen } from './logbuch/ansichten.js';
import { istFreigeschaltet } from './logbuch/daten.js';
import { notizKnopfAktualisieren } from './logbuch/notizknopf.js';
import { rueckfragenStarten } from './logbuch/rueckfrage.js';

const main = document.getElementById('inhalt');
let aufraeumen = () => {};

function route() {
  const hash = location.hash || '#/';
  if (!hash.startsWith('#/')) return; // z. B. der Sprunglink „#inhalt“
  try { aufraeumen(); } catch { /* egal */ }

  const teile = hash.slice(2).split('/');
  if (teile[0] === 'seite' && teile[1]) {
    aufraeumen = seiteAnzeigen(main, Number(teile[1]));
  } else if (teile[0] === 'sicherung') {
    aufraeumen = sicherungAnzeigen(main);
  } else if (teile[0] === 'logbuch') {
    if (teile[1] === 'neu') aufraeumen = neuesProjektAnzeigen(main);
    else if (teile[1] === 'p' && teile[2]) aufraeumen = projektAnzeigen(main, teile[2]);
    else if (teile[1] === 'herzeigen') aufraeumen = herzeigenAnzeigen(main);
    else aufraeumen = logbuchAnzeigen(main);
  } else {
    aufraeumen = uebersichtAnzeigen(main);
  }
  window.scrollTo(0, 0);
  main.querySelector('h1')?.focus({ preventScroll: true });
  kopfAktualisieren();
}

function kopfAktualisieren() {
  const zahl = document.querySelector('#kopf-fortschritt .kopf-zahl');
  if (zahl) zahl.textContent = `${anzahlErledigt()}/${SEITEN.length}`;
  const logbuchLink = document.getElementById('kopf-logbuch');
  if (logbuchLink) logbuchLink.hidden = !istFreigeschaltet();
  notizKnopfAktualisieren();
}

function nachAenderung() {
  const neu = pruefen();
  for (const art of neu.abzeichen) {
    const a = ALLGEMEIN.abzeichen[art];
    meldung(`🏅 Neues Abzeichen: **${a.name}**`);
  }
  kopfAktualisieren();
}

function serviceWorker() {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  const hatteSchon = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.register('sw.js').catch((e) => console.warn('Service Worker nicht registriert.', e));
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (hatteSchon) {
      meldung('Eine neue Version ist da.', { dauer: 0, knopf: { text: 'Neu laden', aktion: () => location.reload() } });
    }
  });
}

laden();
pruefen();
beobachten(nachAenderung);
window.addEventListener('hashchange', route);
route();
dauerhaftAnfragen();
dateiStarten().then(() => {
  if (dateiInfo().status === 'verweigert') meldung(DATEI_VERWEIGERT, { dauer: 0 });
  if (dateiInfo().status === 'braucht-erlaubnis') {
    meldung('Willkommen zurück! Darf ich wieder in deine Logbuch-Datei speichern? (Der Browser fragt das nach jedem Neustart.)', {
      dauer: 0,
      knopf: {
        text: 'Ja, verbinden',
        aktion: () => dateiWiederVerbinden()
          .then((ok) => meldung(ok ? 'Verbunden! Ab jetzt speichere ich wieder in deine Datei.'
            : dateiInfo().status === 'verweigert' ? DATEI_VERWEIGERT : 'Nicht verbunden. Unter 💾 Sichern kannst du es nochmal versuchen.', ok ? {} : { dauer: 12000 }))
          .catch(() => meldung('Das hat nicht geklappt. Unter 💾 Sichern kannst du es nochmal versuchen.')),
      },
    });
  }
});
serviceWorker();
rueckfragenStarten();
