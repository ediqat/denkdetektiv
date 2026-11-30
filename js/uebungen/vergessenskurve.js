/*
  Interaktive Vergessenskurve (Seite 3) mit Zusatzfrage.
  Vereinfachtes Modell, keine echten Messwerte:
  Behalten = e^(-Zeit seit letzter Wiederholung / Stabilität).
  Jede Wiederholung setzt die Kurve auf 100 % und macht sie stabiler (flacher).
*/

import { h, s, formatiere, fuellen } from '../dom.js';
import { metaSagt } from '../bausteine.js';
import { render as auswahlRender } from './auswahl.js';

const STABILITAET = [0.8, 8, 60, 300]; // nach 0, 1, 2, 3 Wiederholungen (in Tagen)
const LETZTER_TAG = 36;

// Zeichenfläche
const B = 360, H = 230;
const L = 46, R = 14, O = 28, U = 40;
const x = (t) => L + (B - L - R) * Math.sqrt(t / LETZTER_TAG); // Wurzel-Skala: die ersten Tage sind besser sichtbar
const y = (wert) => O + (H - O - U) * (1 - wert);

function kurvenPfad(wiederholungen) {
  const wdh = [...wiederholungen].sort((a, b) => a - b);
  const punkte = [];
  const schritte = 240;
  let stufe = 0;
  let letzte = 0;
  for (let k = 0; k <= schritte; k++) {
    const t = LETZTER_TAG * (k / schritte) ** 2;
    while (stufe < wdh.length && t >= wdh[stufe]) {
      // Kurz vor der Wiederholung: letzter Wert, dann senkrecht hinauf auf 100 %
      const tw = wdh[stufe];
      punkte.push([x(tw), y(Math.exp(-(tw - letzte) / STABILITAET[stufe]))]);
      punkte.push([x(tw), y(1)]);
      letzte = tw;
      stufe++;
    }
    punkte.push([x(t), y(Math.exp(-(t - letzte) / STABILITAET[stufe]))]);
  }
  return 'M' + punkte.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(' L');
}

export function render(ziel, b, ctx) {
  let gesetzt = new Set(ctx.lesen().wiederholungen || []);

  const linie = s('path', { class: 'kurve-linie' });
  const ohne = s('path', { class: 'kurve-ohne', d: kurvenPfad([]) });
  const punktGruppe = s('g');
  const knopfReihe = h('div', { class: 'kurve-knoepfe' });
  const meldungsOrt = h('div', { class: 'rueckmeldung', 'aria-live': 'polite' });
  const frageOrt = h('div', { class: 'rueckmeldung' });

  const achsen = s('g', {},
    s('line', { x1: L, y1: O - 6, x2: L, y2: H - U, stroke: '#9a917f', 'stroke-width': 1.5 }),
    s('line', { x1: L, y1: H - U, x2: B - R + 4, y2: H - U, stroke: '#9a917f', 'stroke-width': 1.5 }),
    s('text', { x: 6, y: 16, 'font-size': 13, 'font-weight': 700 }, b.achseOben),
    s('text', { x: L - 6, y: y(1) + 4, 'font-size': 12, 'text-anchor': 'end' }, b.achseViel),
    s('text', { x: L - 6, y: y(0.05), 'font-size': 12, 'text-anchor': 'end' }, b.achseWenig),
    [0, 1, 2, 7, 14, 30].map((t) => s('g', {},
      s('line', { x1: x(t), y1: H - U, x2: x(t), y2: H - U + 5, stroke: '#9a917f' }),
      s('text', { x: x(t), y: H - U + 19, 'font-size': 12, 'text-anchor': 'middle' }, t === 0 ? b.heute : String(t)),
    )),
    s('text', { x: B - R, y: H - 6, 'font-size': 12, 'text-anchor': 'end' }, `${b.achseTag} →`),
  );

  const grafik = s('svg', {
    class: 'kurve-svg', viewBox: `0 0 ${B} ${H}`, role: 'img',
    'aria-label': 'Vergessenskurve: Ohne Wiederholen fällt sie steil ab. Jede Wiederholung hebt sie wieder an und macht sie flacher.',
  }, achsen, ohne, linie, punktGruppe);

  fuellen(ziel,
    grafik,
    h('div', { class: 'kurve-legende', 'aria-hidden': 'true' },
      h('span', {}, b.legendeMit), h('span', { class: 'ohne' }, b.legendeOhne)),
    h('p', { class: 'klein' }, b.hinweis),
    knopfReihe,
    meldungsOrt,
    frageOrt,
  );

  zeichnen(false);

  function umschalten(tag) {
    if (gesetzt.has(tag)) gesetzt.delete(tag); else gesetzt.add(tag);
    ctx.speichern({ wiederholungen: [...gesetzt] });
    zeichnen(true);
    pruefeFertig();
  }

  function zeichnen(neu) {
    linie.setAttribute('d', kurvenPfad([...gesetzt]));
    ohne.style.display = gesetzt.size ? '' : 'none';

    fuellen(punktGruppe, ...b.tage.map((tag) => {
      const an = gesetzt.has(tag);
      const g = s('g', {
        class: `kurve-punkt${an ? ' an' : ''}`, tabindex: -1,
        'aria-hidden': 'true',
      },
        s('circle', { cx: x(tag), cy: H - U, r: 16, fill: 'transparent' }),
        s('circle', { class: 'ring', cx: x(tag), cy: H - U, r: 7 }),
      );
      g.addEventListener('click', () => umschalten(tag));
      return g;
    }));

    fuellen(knopfReihe, ...b.tage.map((tag) =>
      h('button', {
        class: `chip`, type: 'button', 'aria-pressed': String(gesetzt.has(tag)),
        onclick: () => umschalten(tag),
        html: formatiere(b.knopfText, { tag }),
      })));

    const alle = b.tage.every((t) => gesetzt.has(t));
    fuellen(meldungsOrt, alle ? metaSagt(b.allesGesetzt, { art: neu ? 'richtig' : 'leise' }) : '');
    if (alle && !frageOrt.hasChildNodes()) zeigeFrage();
  }

  function zeigeFrage() {
    const unter = {
      lesen: () => ctx.lesen().frage || {},
      speichern: (teil) => ctx.speichern({ frage: { ...(ctx.lesen().frage || {}), ...teil } }),
      fertig: (teil = {}) => {
        ctx.speichern({ frage: { ...(ctx.lesen().frage || {}), ...teil, erledigt: true } });
        pruefeFertig();
      },
    };
    auswahlRender(frageOrt, b.zusatzfrage, unter);
  }

  function pruefeFertig() {
    const st = ctx.lesen();
    const alle = b.tage.every((t) => gesetzt.has(t));
    if (alle && st.frage?.erledigt && !st.erledigt) ctx.fertig();
  }
}
