/*
  Service Worker: macht die App nach dem ersten Öffnen offline nutzbar.

  WICHTIG nach jeder Änderung an Texten oder Code:
  VERSION unten um eins erhöhen. Sonst sehen Geräte, die die App schon
  kennen, weiterhin die alte Fassung.
  Neue Dateien zusätzlich in die Liste DATEIEN eintragen.
*/

const VERSION = 10;
const CACHE = `denkdetektiv-v${VERSION}`;

const DATEIEN = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/app.css',
  'js/app.js',
  'js/bausteine.js',
  'js/dom.js',
  'js/fortschritt.js',
  'js/speicher.js',
  'js/ansichten/seite.js',
  'js/ansichten/sicherung.js',
  'js/ansichten/uebersicht.js',
  'js/inhalte/allgemein.js',
  'js/inhalte/faktencheck.js',
  'js/inhalte/vorlagen.js',
  'js/inhalte/index.js',
  'js/inhalte/logbuch.js',
  'js/inhalte/seite-01.js',
  'js/inhalte/seite-02.js',
  'js/inhalte/seite-03.js',
  'js/inhalte/seite-04.js',
  'js/inhalte/seite-05.js',
  'js/inhalte/seite-06.js',
  'js/inhalte/seite-07.js',
  'js/inhalte/seite-08.js',
  'js/inhalte/seite-09.js',
  'js/inhalte/seite-10.js',
  'js/inhalte/seite-11.js',
  'js/inhalte/seite-12.js',
  'js/inhalte/tipps.js',
  'js/logbuch/ansichten.js',
  'js/logbuch/daten.js',
  'js/logbuch/formulare.js',
  'js/logbuch/notizknopf.js',
  'js/logbuch/rueckfrage.js',
  'js/logbuch/runde.js',
  'js/logbuch/tipps.js',
  'js/uebungen/ablenkung.js',
  'js/uebungen/anpinnen.js',
  'js/uebungen/abrufkarten.js',
  'js/uebungen/auswahl.js',
  'js/uebungen/ausweis.js',
  'js/uebungen/ausweisrueckblick.js',
  'js/uebungen/batterie.js',
  'js/uebungen/entscheiden.js',
  'js/uebungen/faktencheck.js',
  'js/uebungen/fragebogen.js',
  'js/uebungen/flowkompass.js',
  'js/uebungen/freitext.js',
  'js/uebungen/index.js',
  'js/uebungen/leoplan.js',
  'js/uebungen/lueckentext.js',
  'js/uebungen/markieren.js',
  'js/uebungen/mehrfach.js',
  'js/uebungen/projektstart.js',
  'js/uebungen/quiz.js',
  'js/uebungen/reflexion.js',
  'js/uebungen/reihenfolge.js',
  'js/uebungen/vergessenskurve.js',
  'js/uebungen/woerter.js',
  'js/uebungen/woerterzwei.js',
  'js/uebungen/zielcheck.js',
  'js/uebungen/zuordnen.js',
  'img/agentin-meta.svg',
  'img/icon-192.png',
  'img/icon-512.png',
  'img/icon.svg',
  'img/leo.svg',
  'img/symbole/akten.svg',
  'img/symbole/fingerabdruck.svg',
  'img/symbole/lupe-klein.svg',
  'img/symbole/lupe.svg',
  'img/symbole/schloss.svg',
  'img/woerter/banane.svg',
  'img/woerter/geige.svg',
  'img/woerter/kaktus.svg',
  'img/woerter/leuchtturm.svg',
  'img/woerter/pinguin.svg',
  'img/woerter/rakete.svg',
  'img/woerter/schal.svg',
  'img/woerter/schluessel.svg',
  'img/woerter/trompete.svg',
  'img/woerter/vulkan.svg',
];

// Beim lokalen Testen (localhost) zuerst das Netz fragen, damit Änderungen
// sofort sichtbar sind. Offline greift trotzdem der Zwischenspeicher.
const LOKAL = ['localhost', '127.0.0.1', '[::1]'].includes(self.location.hostname);

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(DATEIEN)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((namen) => Promise.all(namen.filter((n) => n.startsWith('denkdetektiv-') && n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const anfrage = e.request;
  if (anfrage.method !== 'GET') return;
  const url = new URL(anfrage.url);
  if (url.origin !== self.location.origin) return;
  if (anfrage.headers.has('range')) return; // Audio-Teilstücke direkt laden

  e.respondWith(LOKAL ? netzZuerst(anfrage) : speicherZuerst(anfrage));
});

async function speicherZuerst(anfrage) {
  const treffer = await caches.match(anfrage, { ignoreSearch: true });
  if (treffer) return treffer;
  try {
    const antwort = await fetch(anfrage);
    if (antwort.ok && antwort.type === 'basic') {
      const c = await caches.open(CACHE);
      c.put(anfrage, antwort.clone());
    }
    return antwort;
  } catch (fehler) {
    if (anfrage.mode === 'navigate') return caches.match('index.html');
    throw fehler;
  }
}

async function netzZuerst(anfrage) {
  try {
    const antwort = await fetch(anfrage, { cache: 'no-store' });
    if (antwort.ok && antwort.type === 'basic') {
      const c = await caches.open(CACHE);
      c.put(anfrage, antwort.clone());
    }
    return antwort;
  } catch (fehler) {
    const treffer = await caches.match(anfrage, { ignoreSearch: true });
    if (treffer) return treffer;
    if (anfrage.mode === 'navigate') return caches.match('index.html');
    throw fehler;
  }
}
