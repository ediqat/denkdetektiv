/*
  Eine Fallakte anzeigen. Jede Seite besteht aus "Blöcken" (siehe js/inhalte/seite-XX.js):
  einstieg · fallakte · leo · infokarten · uebung · neugierige · extra · reflexion · hinweis
  text · meta · zyklus · uebersicht · urkunde
*/

import { h, s, formatiere, absatz, fuellen } from '../dom.js';
import { ALLGEMEIN } from '../inhalte/allgemein.js';
import { SEITEN, seiteNr, istBereit } from '../inhalte/index.js';
import { daten, aendern, beobachten, seitenDaten, uebungsDaten, uebungSpeichern } from '../speicher.js';
import { schritte, erledigteSchritte, status } from '../fortschritt.js';
import { metaSagt, vorleseKnopf, tabelle, drucken } from '../bausteine.js';
import { FORMATE } from '../uebungen/index.js';
import { freischalten } from '../logbuch/daten.js';

const T = ALLGEMEIN.ueberschriften;

export function seiteAnzeigen(main, nr) {
  const seite = seiteNr(nr);
  if (!istBereit(seite)) {
    fuellen(main,
      h('h1', {}, seite ? `Fallakte ${nr}: ${seite.titel}` : 'Diese Seite gibt es nicht.'),
      h('p', {}, seite ? 'Diese Fallakte ist noch in Vorbereitung.' : ''),
      h('a', { class: 'knopf', href: '#/' }, 'Zur Übersicht'),
    );
    return () => {};
  }

  aendern(() => {
    const s = seitenDaten(nr);
    if (!s.besucht) s.besucht = new Date().toISOString();
  });
  if (seite.logbuchFreischalten) freischalten();

  const aufraeumen = [];
  const erledigtMarken = new Map(); // id → Element
  const beiAenderung = []; // Blöcke, die sich bei Änderungen neu zeichnen

  /* ----- Kopf mit Fortschritt ----- */
  const hatAufgaben = schritte(seite).length > 0;
  const balken = h('span');
  const fortschrittText = h('div', { class: 'fortschritt-text' });
  const kopfStempel = h('span');
  const kopf = h('header', { class: 'seitenkopf' },
    h('div', { class: 'kopf-zeile' },
      h('div', { class: 'kicker' }, `Fallakte ${String(nr).padStart(2, '0')} von ${SEITEN.length}`),
      kopfStempel),
    h('h1', { tabindex: -1 }, seite.titel),
    hatAufgaben ? h('div', { class: 'balken', role: 'progressbar', 'aria-label': 'Fortschritt dieser Fallakte', 'aria-valuemin': 0, 'aria-valuemax': 100 }, balken) : null,
    hatAufgaben ? fortschrittText : null,
  );
  const gesamt = h('nav', { class: 'gesamt', 'aria-label': ALLGEMEIN.gesamt.titel });

  /* ----- Blöcke ----- */
  const kontext = { nr, aufraeumen, erledigtMarken, beiAenderung };
  const inhalt = seite.bloecke.map((b) => {
    const bau = BAUSTEINE[b.typ];
    if (!bau) return h('p', { class: 'hinweis warnung' }, `Unbekannter Block-Typ: ${b.typ}`);
    return h('section', { class: 'abschnitt' }, bau(b, kontext));
  });

  /* ----- Abschluss & Navigation ----- */
  const abschlussOrt = h('div');
  const vor = SEITEN.find((s) => s.nr === nr - 1);
  const nach = SEITEN.find((s) => s.nr === nr + 1);
  const nav = h('nav', { class: 'seiten-nav', 'aria-label': 'Fallakten blättern' },
    vor ? h('a', { class: 'knopf zweit', href: `#/seite/${vor.nr}` }, `← Fallakte ${vor.nr}`) : h('a', { class: 'knopf zweit', href: '#/' }, '← Übersicht'),
    nach && istBereit(nach)
      ? h('a', { class: 'knopf', href: `#/seite/${nach.nr}` }, `Fallakte ${nach.nr} →`)
      : h('a', { class: 'knopf', href: '#/' }, 'Zur Übersicht →'),
  );

  fuellen(main, kopf, gesamt, ...inhalt, abschlussOrt, nav);

  /* ----- Live-Aktualisierung ----- */
  let warErledigt = status(nr) === 'erledigt';
  const aktualisieren = (erstesMal = false) => {
    const alle = schritte(seite);
    const fertig = erledigteSchritte(nr);
    const prozent = alle.length ? Math.round((fertig.length / alle.length) * 100) : 0;
    balken.style.width = `${prozent}%`;
    balken.parentElement?.setAttribute('aria-valuenow', String(prozent));
    fortschrittText.textContent = `${fertig.length} von ${alle.length} Aufgaben erledigt`;
    for (const [id, el] of erledigtMarken) el.hidden = !fertig.includes(id);
    beiAenderung.forEach((f) => f());
    fuellen(gesamt, gesamtBalken(nr));

    const jetztErledigt = status(nr) === 'erledigt';
    if (hatAufgaben && jetztErledigt && (erstesMal || !warErledigt)) {
      const frisch = !erstesMal;
      fuellen(kopfStempel, h('span', { class: `stempel${frisch ? ' knall' : ''}` }, 'erledigt'));
      fuellen(abschlussOrt, abschluss(nr, nach, frisch));
    }
    warErledigt = jetztErledigt;
  };
  aktualisieren(true);
  aufraeumen.push(beobachten(() => aktualisieren(false)));

  return () => aufraeumen.forEach((f) => { try { f(); } catch { /* egal */ } });
}

/** Gesamtfortschritt: ein Feld pro Fallakte, gefüllt nach erledigten Aufgaben. */
function gesamtBalken(aktuell) {
  const stand = SEITEN.map((s) => ({ s, alle: schritte(s).length, fertig: erledigteSchritte(s.nr).length }))
    .filter((x) => x.alle > 0);
  const alle = stand.reduce((n, x) => n + x.alle, 0);
  const fertig = stand.reduce((n, x) => n + x.fertig, 0);
  const akten = stand.filter((x) => x.fertig === x.alle).length;
  return [
    h('div', { class: 'gesamt-kopf' },
      h('strong', {}, ALLGEMEIN.gesamt.titel),
      h('span', {}, `${Math.round((fertig / alle) * 100)} %`)),
    h('ol', { class: 'gesamt-felder', style: `grid-template-columns:repeat(${stand.length}, 1fr)` }, stand.map((x) => h('li', {},
      h('a', {
        href: `#/seite/${x.s.nr}`,
        class: `${x.fertig === x.alle ? 'erledigt' : ''}${x.s.nr === aktuell ? ' aktuell' : ''}`,
        'aria-current': x.s.nr === aktuell ? 'page' : null,
        'aria-label': `Fallakte ${x.s.nr}, ${x.s.titel}: ${x.fertig} von ${x.alle} Aufgaben erledigt`,
        title: `${x.s.nr}. ${x.s.titel}: ${x.fertig} von ${x.alle}`,
      },
        h('span', { class: 'fuellung', style: `height:${(x.fertig / x.alle) * 100}%` }),
        h('span', { class: 'zahl' }, x.fertig === x.alle ? '✓' : String(x.s.nr)))))),
    h('div', { class: 'fortschritt-text' }, `${fertig} von ${alle} Aufgaben erledigt · ${akten} von ${stand.length} Fallakten fertig`),
  ];
}

function abschluss(nr, nach, frisch) {
  return h('section', { class: 'abschnitt karte abschluss' },
    h('div', { class: `stempel gross${frisch ? ' knall' : ''}` }, ALLGEMEIN.akteGeschlossen),
    h('p', { html: formatiere(ALLGEMEIN.akteGeschlossenText, { nr }) }),
    nach && istBereit(nach)
      ? h('a', { class: 'knopf gold', href: `#/seite/${nach.nr}`, html: formatiere(ALLGEMEIN.weiterKnopf, { nr: nach.nr }) })
      : h('a', { class: 'knopf gold', href: '#/' }, 'Zur Übersicht'),
  );
}

/** Rendert ein Übungsformat in einen Container (mit Fehlerschutz). */
function formatRendern(ziel, b, nr) {
  const format = FORMATE[b.format];
  if (!format) {
    ziel.append(h('p', { class: 'hinweis warnung' }, `Unbekanntes Übungsformat: ${b.format}`));
    return;
  }
  try {
    format.render(ziel, b, uebungsKontext(nr, b.id));
  } catch (e) {
    console.error(e);
    ziel.append(h('p', { class: 'hinweis warnung' }, 'Diese Übung konnte nicht geladen werden.'));
  }
}

/* ---------- Bausteine je Block-Typ ---------- */

const BAUSTEINE = {
  einstieg(b, { nr, aufraeumen }) {
    const knopf = vorleseKnopf(nr);
    aufraeumen.push(() => knopf._audio?.pause());
    return [
      h('h2', { class: 'nur-sr' }, T.einstieg),
      metaSagt(b.text, { art: 'gross', zusatz: knopf }),
    ];
  },

  fallakte(b) {
    return h('div', { class: 'akte', 'data-reiter': b.titel || T.fallakte },
      h('h2', { class: 'nur-sr' }, b.titel || T.fallakte),
      b.einleitung ? absatz(b.einleitung) : null,
      b.punkte ? h('ul', {}, b.punkte.map((p) => h('li', { html: formatiere(p) }))) : null,
      b.tabelle ? tabelle(b.tabelle) : null,
      b.lupen ? lupenReihe(b.lupen) : null,
      (b.absaetze || []).map((t) => absatz(t)),
      b.schluessel ? h('div', { class: 'schluessel', html: formatiere(b.schluessel) }) : null,
    );
  },

  leo(b, { nr, erledigtMarken }) {
    let frage = null;
    if (b.frage) {
      const marke = h('span', { class: 'erledigt-marke', hidden: true }, '✓');
      erledigtMarken.set(b.id, marke);
      frage = h('div', { class: 'leo-frage' }, marke);
      formatRendern(frage, { ...b.frage, id: b.id }, nr);
    }
    return h('div', { class: 'leo' },
      h('h2', { class: 'leo-titel' }, b.titel || T.leo),
      h('div', { class: 'leo-felder' },
        h('div', { class: 'leo-feld' },
          h('img', { src: 'img/leo.svg', alt: '' }),
          h('div', {}, h('div', { class: 'wer' }, 'Leo'), absatz(b.leo))),
        h('div', { class: 'leo-feld' },
          h('img', { src: 'img/agentin-meta.svg', alt: '' }),
          h('div', {}, h('div', { class: 'wer' }, ALLGEMEIN.mentorin), absatz(`„${b.meta}“`))),
      ),
      frage,
    );
  },

  infokarten(b) {
    return [
      b.titel ? h('h2', {}, b.titel) : null,
      h('div', { class: 'infokarten' },
        b.karten.map((k) => h('div', { class: 'infokarte' },
          k.bild ? h('img', { src: k.bild, alt: '' }) : h('div', { class: 'infokarte-symbol', 'aria-hidden': 'true' }, k.symbol),
          k.titel ? h('h3', {}, k.titel) : null,
          absatz(k.text)))),
    ];
  },

  uebung(b, { nr, erledigtMarken }) {
    const art = b.art === 'experiment' ? T.experiment : b.art === 'challenge' ? T.challenge : (b.kicker || T.uebung);
    const marke = h('span', { class: 'erledigt-marke', hidden: true }, '✓ erledigt');
    if (b.art !== 'challenge') erledigtMarken.set(b.id, marke);
    const koerper = h('div');
    const karte = h('div', { class: `karte uebung${b.art === 'challenge' ? ' challenge' : ''}` },
      h('div', { class: 'kicker' }, art),
      h('h2', {}, h('span', { html: formatiere(b.titel) }), marke),
      b.auftrag ? h('p', { class: 'auftrag', html: formatiere(b.auftrag) }) : null,
      koerper,
    );
    formatRendern(koerper, b, nr);
    return karte;
  },

  reflexion(b, { nr, erledigtMarken }) {
    const marke = h('span', { class: 'erledigt-marke', hidden: true }, '✓');
    erledigtMarken.set(b.id, marke);
    const koerper = h('div');
    FORMATE.reflexion.render(koerper, b, uebungsKontext(nr, b.id));
    return h('div', { class: 'karte' },
      h('div', { class: 'kopf-zeile' }, h('h2', { class: 'kicker' }, '⚡ ', T.reflexion), marke),
      koerper,
    );
  },

  neugierige(b) {
    return h('details', { class: 'aufklapp' },
      h('summary', {}, h('span', { 'aria-hidden': 'true' }, '🔎'), b.titel || T.neugierige),
      h('div', { class: 'aufklapp-inhalt' }, (b.absaetze || [b.text]).map((t) => absatz(t))),
    );
  },

  extra(b) {
    return h('details', { class: 'aufklapp extra' },
      h('summary', {}, h('span', { 'aria-hidden': 'true' }, '📂'), b.titel),
      h('div', { class: 'aufklapp-inhalt' }, b.absaetze.map((t) => absatz(t))),
    );
  },

  hinweis(b) {
    return h('div', { class: `hinweis ${b.art || ''}` },
      b.titel ? h('h2', { style: 'font-size:1rem; margin-bottom:4px' }, b.titel) : null,
      absatz(b.text),
    );
  },

  /** Allgemeiner Textblock: kicker, titel, zitat (Agentin Meta), absaetze, beispiel, punkte, tabelle, nachher */
  text(b) {
    return h('div', { class: b.karte === false ? '' : 'karte' },
      b.kicker ? h('div', { class: 'kicker' }, b.kicker) : null,
      b.titel ? h('h2', {}, b.titel) : null,
      b.zitat ? metaSagt(b.zitat, { art: 'leise' }) : null,
      (b.absaetze || []).map((t) => absatz(t)),
      b.beispiel ? h('blockquote', { class: 'beispiel', html: formatiere(b.beispiel) }) : null,
      b.punkte ? h('ul', { class: b.liste || '' }, b.punkte.map((p) => h('li', { html: formatiere(p) }))) : null,
      b.tabelle ? tabelle(b.tabelle) : null,
      (b.nachher || []).map((t) => absatz(t)),
    );
  },

  /** Agentin Meta spricht, optional mit Knopf */
  meta(b) {
    return metaSagt(b.text, {
      art: 'gross',
      zusatz: b.knopf ? h('div', { class: 'knopfreihe' }, h('a', { class: 'knopf gold', href: b.knopf.ziel }, b.knopf.text)) : null,
    });
  },

  zyklus(b) {
    return h('div', { class: 'karte' }, h('h2', {}, b.titel), zyklusGrafik(b.stationen), b.text ? absatz(b.text, { class: 'klein' }) : null);
  },

  uebersicht(b, { beiAenderung }) {
    const ort = h('div');
    const zeichnen = () => fuellen(ort,
      h('h2', {}, b.titel),
      h('div', { class: 'tabelle-huelle' },
        h('table', { class: 'tabelle' },
          h('thead', {}, h('tr', {}, h('th', {}, 'Fallakte'), h('th', {}, 'Aufgaben'), h('th', {}, 'Status'))),
          h('tbody', {}, SEITEN.map((s) => {
            const alle = schritte(s).length;
            const st = status(s.nr);
            return h('tr', {},
              h('td', {}, istBereit(s) ? h('a', { href: `#/seite/${s.nr}` }, `${s.nr}. ${s.titel}`) : `${s.nr}. ${s.titel}`),
              h('td', {}, alle ? `${erledigteSchritte(s.nr).length} / ${alle}` : '–'),
              h('td', {}, h('span', { class: `status-text ${st}` }, ALLGEMEIN.status[st])));
          })))),
    );
    zeichnen();
    beiAenderung.push(zeichnen);
    return h('div', { class: 'karte' }, ort);
  },

  urkunde(b, { nr, beiAenderung }) {
    const ort = h('div');
    const zeichnen = () => {
      if (status(nr) !== 'erledigt') {
        fuellen(ort, h('p', { class: 'hinweis leise' }, b.gesperrt));
        return;
      }
      const name = daten().profil.name?.trim() || ALLGEMEIN.ohneName;
      const am = daten().seiten[String(nr)]?.erledigtAm || new Date().toISOString();
      const blatt = () => urkundeBlatt(b, name, am);
      fuellen(ort,
        absatz(b.text),
        blatt(),
        h('div', { class: 'knopfreihe' }, h('button', { class: 'knopf gold', type: 'button', onclick: () => drucken(blatt()) }, b.druckKnopf)),
      );
    };
    zeichnen();
    beiAenderung.push(zeichnen);
    return h('div', { class: 'karte' }, h('h2', {}, b.titel), ort);
  },
};

function lupenReihe(silben) {
  return h('div', { class: 'lupen', role: 'img', 'aria-label': silben.join(' ') },
    silben.map((s) => h('div', { class: 'lupe-silbe' }, h('span', {}, s))));
}

function zyklusGrafik(stationen) {
  // vier Stationen im Kreis, im Uhrzeigersinn
  const pos = [[50, 12], [86, 50], [50, 88], [14, 50]];
  // Pfeile als Bögen: von der Seite der oberen/unteren Station zur Ober-/Unterkante
  // der seitlichen Station (und umgekehrt), damit sie keine Kästchen verdecken
  const boegen = [
    'M71 12 Q84 14 85.5 30',
    'M86 67 Q85 83 74 87.3',
    'M29 88 Q16 86 14.5 70',
    'M14 33 Q15 17 26 12.7',
  ].map((d) =>
    `<path d="${d}" fill="none" stroke="#e0a526" stroke-width="2.5" marker-end="url(#spitze)"/>`).join('');
  return h('div', { class: 'zyklus', role: 'img', 'aria-label': stationen.map((s) => s.name).join(' → ') + ' → zurück zu ' + stationen[0].name },
    s('svg', { viewBox: '0 0 100 100', class: 'zyklus-pfeile', 'aria-hidden': 'true', html:
      '<defs><marker id="spitze" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3" markerHeight="3" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#e0a526"/></marker></defs>'
      + boegen }),
    stationen.map((s, i) => h('div', { class: 'zyklus-station', style: `left:${pos[i][0]}%; top:${pos[i][1]}%` },
      h('strong', {}, s.name), h('span', {}, s.text))),
  );
}

function urkundeBlatt(b, name, am) {
  return h('div', { class: 'urkunde' },
    h('div', { class: 'urkunde-kopf' }, b.agentur),
    h('div', { class: 'urkunde-titel' }, b.ueberschrift),
    h('p', {}, b.vorName),
    h('div', { class: 'urkunde-name' }, name),
    h('p', { html: formatiere(b.begruendung) }),
    h('div', { class: 'urkunde-fuss' },
      h('span', {}, new Date(am).toLocaleDateString('de-AT', { day: 'numeric', month: 'long', year: 'numeric' })),
      h('span', { class: 'stempel' }, b.stempel),
      h('span', {}, ALLGEMEIN.mentorin)),
  );
}

function uebungsKontext(nr, id) {
  return {
    seite: nr,
    lesen: () => uebungsDaten(nr, id),
    speichern: (teil) => uebungSpeichern(nr, id, teil),
    fertig: (teil = {}) => uebungSpeichern(nr, id, { ...teil, erledigt: true }),
  };
}
