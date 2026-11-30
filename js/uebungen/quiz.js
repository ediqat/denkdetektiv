/*
  Großes Quiz mit Sicherheits-Check (Seite 9).
  Pro Frage: 1. „Ich bin mir sicher“ oder „Ich rate eher“ wählen,
  2. eine Antwort antippen, 3. „Antwort prüfen“.
  Dann werden ALLE Optionen mit Erklärung aufgedeckt.
  Am Ende: Punktzahl und Auswertung, wie gut die Einschätzung gestimmt hat.

  Daten: { fragen: [{ frage, optionen: [{ text, richtig, erklaerung }] }], texte: {…} }
  Gespeichert: { antworten: [{ sicher: true|false, gewaehlt: Nummer }], reihenfolgen, erledigt }
*/

import { h, formatiere, fuellen, mischen } from '../dom.js';
import { metaSagt } from '../bausteine.js';
import { antwortListe } from './auswahl.js';

export function render(ziel, b, ctx) {
  const st = ctx.lesen();
  let reihenfolgen = st.reihenfolgen;
  if (!Array.isArray(reihenfolgen) || reihenfolgen.length !== b.fragen.length) {
    reihenfolgen = b.fragen.map((f) => mischen(f.optionen.map((_, i) => i)));
    ctx.speichern({ reihenfolgen });
  }
  let antworten = Array.isArray(st.antworten) ? [...st.antworten] : [];
  const aktuell = Math.min(antworten.filter((a) => a?.gewaehlt != null).length, b.fragen.length - 1);

  if (st.erledigt) auswertung(); else frage(aktuell, false);

  /** Neue Frage aufbauen. Danach wird nur noch in dieser Ansicht aktualisiert, damit nichts springt. */
  function frage(i, scrollen = true) {
    const f = b.fragen[i];
    const t = b.texte;
    const a = { ...(antworten[i] || {}) };
    const letzte = i === b.fragen.length - 1;

    const fortschritt = h('span');
    const hinweis = h('p', { class: 'klein' }, t.zuerstSicher);
    const weiter = h('div', { class: 'knopfreihe', hidden: true },
      h('button', {
        class: 'knopf gold', type: 'button',
        onclick: () => {
          if (!letzte) return frage(i + 1);
          ctx.fertig({ antworten });
          auswertung();
          karteZeigen();
        },
      }, letzte ? t.auswertungKnopf : 'Nächste Frage →'));

    const liste = antwortListe(f.optionen, {
      reihenfolge: reihenfolgen[i],
      beimPruefen: (o) => {
        a.gewaehlt = o;
        antworten[i] = { ...a };
        ctx.speichern({ antworten });
        zeigeAufgedeckt();
      },
    });

    const sicherKnoepfe = [[true, t.sicher], [false, t.raten]].map(([wert, text]) => h('button', {
      class: 'chip', type: 'button', 'aria-pressed': String(a.sicher === wert),
      onclick: () => {
        a.sicher = wert;
        antworten[i] = { ...a };
        ctx.speichern({ antworten });
        sicherKnoepfe.forEach((k, j) => k.setAttribute('aria-pressed', String((j === 0) === wert)));
        liste.sperren(false);
        hinweis.hidden = true;
      },
    }, text));

    fuellen(ziel,
      h('div', { class: 'quiz-kopf' },
        h('span', { class: 'kicker' }, `Frage ${i + 1} von ${b.fragen.length}`),
        h('div', { class: 'balken' }, fortschritt)),
      h('p', { class: 'quiz-frage', html: formatiere(f.frage) }),
      h('p', { class: 'klein' }, t.sicherFrage),
      h('div', { class: 'chips', role: 'group', 'aria-label': t.sicherFrage }, sicherKnoepfe),
      h('div', { class: 'quiz-optionen' }, hinweis, liste.el),
      i > 0 ? h('div', { class: 'knopfreihe' }, h('button', { class: 'knopf zweit klein', type: 'button', onclick: () => frage(i - 1) }, '← Zurück')) : null,
      weiter,
    );

    fortschritt.style.width = `${(i / b.fragen.length) * 100}%`;
    if (a.gewaehlt != null) zeigeAufgedeckt();
    else if (a.sicher != null) { liste.sperren(false); hinweis.hidden = true; }
    else liste.sperren(true);
    if (scrollen) karteZeigen();

    function zeigeAufgedeckt() {
      liste.aufdecken(a.gewaehlt);
      sicherKnoepfe.forEach((k) => { k.disabled = true; });
      hinweis.hidden = true;
      weiter.hidden = false;
      fortschritt.style.width = `${((i + 1) / b.fragen.length) * 100}%`;
    }
  }

  function karteZeigen() {
    // Zur neuen Frage springen (Kopfleiste wird über scroll-padding berücksichtigt)
    ziel.scrollIntoView({ block: 'start' });
  }

  function auswertung() {
    const t = b.texte;
    const daten = b.fragen.map((f, i) => {
      const a = antworten[i] || {};
      return { sicher: a.sicher, richtig: Boolean(f.optionen[a.gewaehlt]?.richtig) };
    });
    const richtig = daten.filter((d) => d.richtig).length;
    const sicher = daten.filter((d) => d.sicher);
    const sicherRichtig = sicher.filter((d) => d.richtig).length;
    const geratenRichtig = daten.filter((d) => !d.sicher && d.richtig).length;

    const fuelle = (text, werte) => text.replace(/\{(\w+)\}/g, (_, k) => werte[k]);
    const saetze = [];
    if (sicher.length) {
      saetze.push(fuelle(t.sicherZahl, { n: sicher.length, r: sicherRichtig }));
      saetze.push(sicherRichtig / sicher.length >= 0.8 ? t.treffsicher : fuelle(t.sicherDaneben, { f: sicher.length - sicherRichtig }));
    } else {
      saetze.push(t.nieSicher);
    }
    if (geratenRichtig) saetze.push(fuelle(t.geratenRichtig, { g: geratenRichtig }));

    fuellen(ziel,
      h('div', { class: 'quiz-punkte' }, h('strong', {}, `${richtig} von ${b.fragen.length}`), h('span', {}, t.punkteText)),
      h('h3', {}, t.sicherheitTitel),
      metaSagt(saetze.join(' '), { art: 'richtig' }),
      h('details', { class: 'notiz' }, h('summary', {}, 'Meine Antworten ansehen'),
        h('ol', { class: 'quiz-rueckblick' }, b.fragen.map((f, i) => {
          const a = antworten[i] || {};
          const opt = f.optionen[a.gewaehlt];
          return h('li', {},
            h('div', { html: formatiere(f.frage) }),
            h('div', { class: 'klein' }, `${opt?.richtig ? '✓' : '✗'} ${opt?.text ?? '–'} · ${a.sicher ? t.sicher : t.raten}`));
        }))),
      h('div', { class: 'knopfreihe' }, h('button', {
        class: 'knopf zweit klein', type: 'button',
        onclick: () => {
          antworten = [];
          reihenfolgen = b.fragen.map((f) => mischen(f.optionen.map((_, i) => i)));
          ctx.speichern({ antworten, reihenfolgen });
          frage(0);
        },
      }, t.nochmalKnopf)),
    );
  }
}
