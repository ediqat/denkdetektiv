/*
  Selbst-Experiment „10 Wörter“ (Seite 3, Teil 1).
  Ablauf: Erklärung → Wörter 40 s zeigen → Wörter verschwinden → eintippen → Ergebnis.
  Gespeichert wird die Anzahl (für Seite 9). Die fehlenden Wörter werden absichtlich
  nicht verraten, damit Teil 2 auf Seite 9 fair bleibt.
*/

import { h, formatiere, fuellen } from '../dom.js';
import { metaSagt } from '../bausteine.js';

/** Vergleichsform: klein, ohne Umlaute, ohne Artikel und Satzzeichen. */
export function normalisiere(text) {
  return String(text).toLowerCase().trim()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/^(der|die|das|ein|eine|einen)\s+/, '')
    .replace(/[^a-z]/g, '');
}

function abstand(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
  }
  return d[a.length][b.length];
}

/** Findet das passende Listenwort (kleine Tippfehler und Mehrzahl sind erlaubt). */
export function finde(eingabe, woerter) {
  const n = normalisiere(eingabe);
  if (n.length < 3) return null;
  for (const w of woerter) {
    const z = normalisiere(w.wort);
    const erlaubt = z.length >= 7 ? 2 : z.length >= 4 ? 1 : 0;
    if (n === z || abstand(n, z) <= erlaubt || (n.startsWith(z) && n.length - z.length <= 2)) return w.wort;
  }
  return null;
}

export function render(ziel, b, ctx) {
  const gespeichert = ctx.lesen();
  if (gespeichert.erledigt) return zeigeErgebnis(gespeichert.anzahl);
  zeigeStart();

  function zeigeStart() {
    fuellen(ziel,
      metaSagt(b.vorher),
      h('div', { class: 'knopfreihe' }, h('button', { class: 'knopf gold', type: 'button', onclick: zeigeWoerter }, b.startKnopf)),
    );
  }

  function zeigeWoerter() {
    const balken = h('span');
    const rest = h('span', {}, `${b.sekunden} s`);
    fuellen(ziel,
      h('div', { class: 'uhr', role: 'timer', 'aria-live': 'off' },
        h('span', {}, '⏱'), h('div', { class: 'balken' }, balken), rest),
      h('p', { class: 'klein' }, b.waehrend),
      h('div', { class: 'wort-raster' },
        b.woerter.map((w) => h('div', { class: 'wort-kachel' }, h('img', { src: w.bild, alt: '' }), w.wort))),
    );
    ziel.closest('.karte')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const start = Date.now();
    const dauer = b.sekunden * 1000;
    balken.style.width = '100%';
    const takt = setInterval(() => {
      const uebrig = Math.max(0, dauer - (Date.now() - start));
      balken.style.width = `${(uebrig / dauer) * 100}%`;
      rest.textContent = `${Math.ceil(uebrig / 1000)} s`;
      if (uebrig <= 0 || !ziel.isConnected) {
        clearInterval(takt);
        if (ziel.isConnected) zeigeAbruf();
      }
    }, 250);
  }

  function zeigeAbruf() {
    const gefunden = new Set();
    const liste = h('div', { class: 'gefunden', 'aria-live': 'polite' });
    const zaehler = h('div', { class: 'zaehler' }, '0 / 10');
    const hinweis = h('div', { class: 'klein', 'aria-live': 'polite' });
    const feld = h('input', { type: 'text', id: 'woerter-eingabe', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'enter' });

    const dazu = () => {
      const roh = feld.value.trim();
      if (!roh) return;
      hinweis.textContent = '';
      const treffer = finde(roh, b.woerter);
      if (treffer && gefunden.has(treffer)) {
        hinweis.innerHTML = formatiere(b.schonDa, { wort: treffer });
      } else if (treffer) {
        gefunden.add(treffer);
        liste.append(h('span', { class: 'marke-wort' }, '✓ ', treffer));
      } else {
        liste.append(h('span', { class: 'marke-wort fremd' }, roh, ` (${b.nichtDabei})`));
      }
      zaehler.textContent = `${gefunden.size} / 10`;
      feld.value = '';
      feld.focus();
    };

    fuellen(ziel,
      metaSagt(b.abrufen),
      h('form', { onsubmit: (e) => { e.preventDefault(); dazu(); } },
        h('label', { class: 'feld', for: 'woerter-eingabe' }, b.eingabeLabel),
        h('div', { class: 'zeile' }, feld, h('button', { class: 'knopf', type: 'submit' }, b.dazuKnopf)),
      ),
      hinweis,
      liste,
      zaehler,
      h('div', { class: 'knopfreihe' },
        h('button', {
          class: 'knopf gold', type: 'button',
          onclick: () => {
            if (feld.value.trim()) dazu();
            ctx.fertig({ anzahl: gefunden.size, gefunden: [...gefunden], am: new Date().toISOString() });
            zeigeErgebnis(gefunden.size, [...gefunden]);
          },
        }, b.fertigKnopf)),
    );
    feld.focus();
  }

  function zeigeErgebnis(anzahl, gefunden = ctx.lesen().gefunden || []) {
    fuellen(ziel,
      metaSagt(b.ergebnis, { art: 'richtig', werte: { anzahl } }),
      gefunden.length ? h('div', { class: 'gefunden' }, gefunden.map((w) => h('span', { class: 'marke-wort' }, '✓ ', w))) : null,
    );
  }
}
