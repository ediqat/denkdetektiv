/*
  Wörter markieren (Seite 7: Stopp-Wörter, Seite 10: Leos Spuren).
  Jedes Wort lässt sich antippen. Die Lösung steht im Text in eckigen Klammern:
    'Ich bin eben [schlecht] in Mathe.'
  Gehören zwei Stellen zur selben Spur, bekommen sie dieselbe Nummer:
    'Hab das Kapitel [3:dreimal durchgelesen]. Kam mir alles bekannt vor, [3:also kann ich’s].'
  Ohne Nummer zählt jede Klammer als neue Spur (1, 2, 3 …).
  Eine Spur gilt als gefunden, wenn mindestens ein Wort daraus markiert ist.

  Daten: {
    absaetze: [{ titel (optional), text }],
    spuren: [{ name, erklaerung }],        // in derselben Reihenfolge wie die Nummern
    stil: 'tagebuch' (optional),
    nachher: { meta, umschreiben: ['Satz', …], label } (optional, Seite 7)
  }
  Gespeichert: { markiert: [Wortnummern], geprueft, geloest, umschreiben: [], erledigt }
*/

import { h, formatiere, fuellen } from '../dom.js';
import { metaSagt } from '../bausteine.js';
import { ALLGEMEIN } from '../inhalte/allgemein.js';

/** Zerlegt die Absätze in Wörter mit Spur-Nummer (oder null). */
function zerlege(absaetze) {
  const woerter = [];
  let naechste = 1;
  const absatzListe = absaetze.map((a) => {
    const teile = [];
    const muster = /\[(?:(\d+):)?([^\]]+)\]/g;
    let rest = 0;
    let m;
    const plain = (text) => text.split(/(\s+)/).forEach((w) => {
      if (!w) return;
      if (/^\s+$/.test(w)) teile.push(w);
      else { teile.push(woerter.length); woerter.push({ wort: w, spur: null }); }
    });
    while ((m = muster.exec(a.text))) {
      plain(a.text.slice(rest, m.index));
      const spur = m[1] ? Number(m[1]) : naechste;
      naechste = Math.max(naechste, spur + 1);
      m[2].split(/(\s+)/).forEach((w) => {
        if (!w) return;
        if (/^\s+$/.test(w)) teile.push(w);
        else { teile.push(woerter.length); woerter.push({ wort: w, spur }); }
      });
      rest = m.index + m[0].length;
    }
    plain(a.text.slice(rest));
    return { titel: a.titel, teile };
  });
  return { woerter, absatzListe };
}

export function render(ziel, b, ctx) {
  const { woerter, absatzListe } = zerlege(b.absaetze);
  const spurNummern = [...new Set(woerter.filter((w) => w.spur).map((w) => w.spur))].sort((x, y) => x - y);
  let markiert = new Set(ctx.lesen().markiert || []);

  const textOrt = h('div', { class: `markier-text${b.stil ? ` ${b.stil}` : ''}` });
  const ergebnis = h('div', { class: 'rueckmeldung', 'aria-live': 'polite' });
  const knoepfe = h('div', { class: 'knopfreihe' });
  const nachherOrt = h('div');
  fuellen(ziel, textOrt, knoepfe, ergebnis, nachherOrt);
  zeichnen();

  function gefundeneSpuren() {
    return spurNummern.filter((n) => woerter.some((w, i) => w.spur === n && markiert.has(i)));
  }

  function zeichnen() {
    const st = ctx.lesen();
    const zeigen = Boolean(st.geprueft);
    const geloest = Boolean(st.geloest);
    const gefunden = gefundeneSpuren();
    const abgeschlossen = geloest || (zeigen && gefunden.length === spurNummern.length);

    fuellen(textOrt, absatzListe.map((a) => h('p', {},
      a.titel ? h('strong', { class: 'markier-titel' }, a.titel, ' ') : null,
      a.teile.map((t) => {
        if (typeof t === 'string') return t;
        const w = woerter[t];
        let klasse = 'wort';
        if (markiert.has(t)) klasse += ' markiert';
        if (zeigen && w.spur && (gefunden.includes(w.spur) || geloest)) klasse += ' spur';
        if (zeigen && !w.spur && markiert.has(t)) klasse += ' daneben';
        return h('button', {
          class: klasse, type: 'button', 'aria-pressed': String(markiert.has(t)), disabled: abgeschlossen,
          onclick: () => {
            if (markiert.has(t)) markiert.delete(t); else markiert.add(t);
            ctx.speichern({ markiert: [...markiert], geprueft: false });
            zeichnen();
          },
        }, w.wort);
      }))));

    fuellen(knoepfe,
      abgeschlossen ? null : h('button', { class: 'knopf gold', type: 'button', onclick: pruefen, disabled: markiert.size === 0 }, b.pruefenKnopf || 'Prüfen'),
      zeigen && !geloest && gefunden.length < spurNummern.length
        ? h('button', { class: 'knopf zweit', type: 'button', onclick: loesungZeigen }, 'Lösung zeigen')
        : null,
    );

    if (zeigen || geloest) {
      const daneben = [...markiert].filter((i) => !woerter[i].spur).length;
      const alle = gefunden.length === spurNummern.length;
      fuellen(ergebnis,
        metaSagt(
          alle ? (b.alleText || 'Alle Spuren gesichert!')
            : geloest ? (b.loesungText || 'Hier sind alle Spuren.')
              : (b.teilText || 'Du hast {gefunden} von {alle} gefunden. Such weiter!'),
          { art: alle ? 'richtig' : 'leise', werte: { gefunden: gefunden.length, alle: spurNummern.length } }),
        daneben && !alle ? h('p', { class: 'klein' }, b.danebenText || 'Grau durchgestrichene Wörter gehören zu keiner Spur.') : null,
        h('ul', { class: 'spur-liste' }, spurNummern
          .filter((n) => gefunden.includes(n) || geloest)
          .map((n) => {
            const s = b.spuren?.[n - 1] || {};
            const zitat = woerter.filter((w) => w.spur === n).map((w) => w.wort).join(' ');
            return h('li', {},
              h('strong', {}, gefunden.includes(n) ? '✓ ' : '→ '),
              `„${s.name || zitat}“`,
              s.erklaerung ? h('span', { html: ': ' + formatiere(s.erklaerung) }) : null);
          })),
      );
      if (alle || geloest) zeigeNachher();
    } else {
      fuellen(ergebnis);
    }
  }

  function pruefen() {
    const alle = gefundeneSpuren().length === spurNummern.length;
    if (alle) ctx.fertig({ markiert: [...markiert], geprueft: true });
    else ctx.speichern({ markiert: [...markiert], geprueft: true });
    zeichnen();
  }

  function loesungZeigen() {
    ctx.fertig({ geprueft: true, geloest: true });
    zeichnen();
  }

  function zeigeNachher() {
    if (!b.nachher || nachherOrt.hasChildNodes()) return;
    const n = b.nachher;
    const gespeichert = ctx.lesen().umschreiben || [];
    const felder = n.umschreiben.map((satz, i) => {
      const f = h('input', { type: 'text', 'aria-label': `${n.label} „${satz}“`, maxlength: 200 });
      f.value = gespeichert[i] || '';
      return { satz, f };
    });
    const notiert = h('div', { class: 'speicher-hinweis', 'aria-live': 'polite' });
    fuellen(nachherOrt,
      h('div', { class: 'rueckmeldung' }, metaSagt(n.meta)),
      h('p', { class: 'klein' }, n.anleitung),
      felder.map(({ satz, f }) => h('label', { class: 'feld' }, h('span', { class: 'feld-zusatz' }, `„${satz}“ →`), f)),
      h('div', { class: 'knopfreihe' }, h('button', {
        class: 'knopf zweit klein', type: 'button',
        onclick: () => {
          ctx.speichern({ umschreiben: felder.map(({ f }) => f.value.trim()) });
          notiert.textContent = ALLGEMEIN.notiert;
        },
      }, 'Notieren')),
      notiert,
    );
  }
}
