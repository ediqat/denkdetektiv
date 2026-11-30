/* Kleine Helfer zum Bauen von HTML-Elementen. */

/**
 * Baut ein Element: h('p', { class: 'klein' }, 'Text', andereElemente)
 * - Attribute, die mit "on" beginnen und eine Funktion sind, werden Ereignisse (onclick …).
 * - html: setzt innerHTML (nur für bereits formatierten, sicheren Text verwenden).
 */
export function h(tag, attrs = {}, ...kinder) {
  const el = document.createElement(tag);
  setzeAttribute(el, attrs);
  anhaengen(el, kinder);
  return el;
}

/** Wie h(), aber für SVG-Elemente. */
export function s(tag, attrs = {}, ...kinder) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  setzeAttribute(el, attrs);
  anhaengen(el, kinder);
  return el;
}

function setzeAttribute(el, attrs) {
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.setAttribute('class', v);
    else if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (v === true) el.setAttribute(k, '');
    else el.setAttribute(k, v);
  }
}

function anhaengen(el, kinder) {
  for (const kind of kinder.flat(Infinity)) {
    if (kind == null || kind === false) continue;
    el.append(kind instanceof Node ? kind : String(kind));
  }
}

const ERSATZ = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/**
 * Wandelt Inhaltstext in sicheres HTML um.
 * **fett** wird fett, _kursiv_ wird kursiv, [Text](https://…) wird ein Link.
 * Platzhalter wie {name} werden ersetzt.
 */
export function formatiere(text, werte = {}) {
  let t = String(text ?? '').replace(/[&<>"']/g, (z) => ERSATZ[z]);
  t = t.replace(/\{(\w+)\}/g, (ganz, k) => (k in werte ? String(werte[k]).replace(/[&<>"']/g, (z) => ERSATZ[z]) : ganz));
  t = t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  t = t.replace(/(^|[\s(„"])_(.+?)_(?=$|[\s.,!?:;()“"])/g, '$1<em>$2</em>');
  // [Linktext](https://…) wird ein Link, der in einem neuen Tab öffnet
  t = t.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  return t;
}

/** Absatz mit formatiertem Text. */
export const absatz = (text, attrs = {}) => h('p', { ...attrs, html: formatiere(text) });

/** Mischt eine Liste (gibt eine neue Liste zurück). */
export function mischen(liste) {
  const a = [...liste];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Datum als „22.10.2026“. */
export function datumText(iso) {
  try {
    return new Date(iso).toLocaleDateString('de-AT', { day: '2-digit', month: '2-digit', year: 'numeric' });
  } catch {
    return '';
  }
}

/** Datum mit Uhrzeit als „22.10.2026, 14:32“. */
export function zeitText(iso) {
  try {
    return new Date(iso).toLocaleString('de-AT', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}

/** Ersetzt den Inhalt eines Elements; leere Werte (null, false) werden übersprungen. */
export function fuellen(el, ...kinder) {
  el.replaceChildren(...kinder.flat(Infinity).filter((k) => k != null && k !== false));
  return el;
}
