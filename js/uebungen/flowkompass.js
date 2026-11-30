/*
  Flow-Kompass (Seite 8, auch im Logbuch): Punkt in eine Zone setzen, Agentin Meta antwortet mit Tipp.
  Waagrecht: Wie gut kann ich das schon?  Senkrecht: Wie schwer ist die Aufgabe?
  Daten: { zonen: { langeweile: { name, gefuehl, tipp }, lern: {…}, stress: {…} }, achseX, achseY, unterText }
  Gespeichert: { zone, x, y, erledigt }
*/

import { h, s, fuellen, formatiere } from '../dom.js';
import { metaSagt } from '../bausteine.js';

const B = 300;
const BAND = 0.2; // halbe Breite der Lernzone

/** Welche Zone liegt an Position x/y (0–1, y nach oben)? */
export function zoneAn(x, y) {
  const d = y - x;
  if (d > BAND) return 'stress';
  if (d < -BAND) return 'langeweile';
  return 'lern';
}

export const ZONEN_REIHE = ['langeweile', 'lern', 'stress'];

export function render(ziel, b, ctx) {
  const st = ctx.lesen();
  const punktOrt = s('g');
  const antwort = h('div', { class: 'rueckmeldung', 'aria-live': 'polite' });

  const px = (v) => 30 + v * (B - 40);
  const py = (v) => B - 30 - v * (B - 40);
  const flaeche = (pts, farbe) => s('polygon', { points: pts.map(([x, y]) => `${px(x)},${py(y)}`).join(' '), fill: farbe });

  const grafik = s('svg', {
    viewBox: `0 0 ${B} ${B}`, class: 'kompass-svg', role: 'img',
    'aria-label': 'Flow-Kompass. Oben links Stress-Zone, in der Mitte die Lernzone, unten rechts Langeweile-Zone.',
  },
    flaeche([[0, BAND], [0, 1], [1 - BAND, 1]], '#fbe1df'),
    flaeche([[0, 0], [0, BAND], [1 - BAND, 1], [1, 1], [1, 1 - BAND], [BAND, 0]], '#e5f4ec'),
    flaeche([[BAND, 0], [1, 0], [1, 1 - BAND]], '#eaf0fb'),
    s('text', { x: px(0.08), y: py(0.86), class: 'zonen-text' }, b.zonen.stress.name),
    s('text', { x: px(0.36), y: py(0.5), class: 'zonen-text', transform: `rotate(-45 ${px(0.36)} ${py(0.5)})` }, b.zonen.lern.name),
    s('text', { x: px(0.55), y: py(0.1), class: 'zonen-text' }, b.zonen.langeweile.name),
    s('line', { x1: px(0), y1: py(0), x2: px(1), y2: py(0), stroke: '#1c2333', 'stroke-width': 2 }),
    s('line', { x1: px(0), y1: py(0), x2: px(0), y2: py(1), stroke: '#1c2333', 'stroke-width': 2 }),
    s('text', { x: px(1), y: py(0) + 22, class: 'achsen-text', 'text-anchor': 'end' }, b.achseX + ' →'),
    s('text', { x: 14, y: py(1), class: 'achsen-text', transform: `rotate(-90 14 ${py(1)})`, 'text-anchor': 'end' }, b.achseY + ' →'),
    punktOrt,
  );
  grafik.addEventListener('click', (e) => {
    const r = grafik.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width * B - 30) / (B - 40);
    const y = (B - 30 - (e.clientY - r.top) / r.height * B) / (B - 40);
    if (x < 0 || x > 1 || y < 0 || y > 1) return;
    waehle(zoneAn(x, y), x, y);
  });

  const knoepfe = h('div', { class: 'chips', role: 'group', 'aria-label': 'Zone wählen' },
    ZONEN_REIHE.map((z) => h('button', {
      class: 'chip', type: 'button', 'data-zone': z,
      onclick: () => waehle(z, ...mitte(z)),
    }, b.zonen[z].name)));

  fuellen(ziel,
    b.frage ? h('p', { html: formatiere(b.frage) }) : null,
    grafik,
    h('ul', { class: 'zonen-legende' }, ZONEN_REIHE.map((z) => h('li', { class: `zone-${z}`, html: formatiere(`**${b.zonen[z].name}:** ${b.zonen[z].beschreibung}`) }))),
    h('p', { class: 'klein' }, b.knopfHinweis || 'Tipp in die Grafik oder wähl eine Zone:'),
    knoepfe,
    antwort,
    b.unterText ? h('p', { class: 'hinweis', html: formatiere(b.unterText) }) : null,
  );
  if (st.zone) zeige(st.zone, st.x, st.y);

  function mitte(z) {
    return z === 'stress' ? [0.2, 0.75] : z === 'langeweile' ? [0.75, 0.2] : [0.5, 0.5];
  }

  function waehle(zone, x, y) {
    ctx.fertig({ zone, x, y });
    zeige(zone, x, y);
  }

  function zeige(zone, x, y) {
    fuellen(punktOrt,
      s('circle', { cx: px(x), cy: py(y), r: 11, fill: '#e0a526', stroke: '#1c2333', 'stroke-width': 3 }));
    knoepfe.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.zone === zone)));
    const z = b.zonen[zone];
    fuellen(antwort, metaSagt(`**${z.name}:** ${z.tipp}`, {
      art: zone === 'lern' ? 'richtig' : 'leise',
      zusatz: h('p', { class: 'klein', html: formatiere(`So fühlt es sich an: ${z.gefuehl}`) }),
    }));
  }
}
