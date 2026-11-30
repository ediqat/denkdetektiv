/*
  Zuordnen in Fächer (Seite 4, 7, 10).
  Bedienung: Karte in ein Fach ziehen (Maus überall, Finger am Griff ⠿)
  ODER Karte antippen und dann das Fach antippen.

  Daten:
  {
    faecher: [{ id, name }],
    karten: [{
      text,
      fach: 'id' oder ['id1', 'id2'],          // mehrere richtige Fächer möglich
      erklaerung: 'Text' oder { id1: 'Text' },  // erscheint, wenn richtig
      tipp: 'Text',                             // erscheint, wenn falsch
    }],
    fertigText,
  }
  Gespeichert: { zuordnung: { <Kartennummer>: <Fach-id> }, erledigt }
*/

import { h, formatiere, fuellen, mischen } from '../dom.js';
import { metaSagt } from '../bausteine.js';

export function render(ziel, b, ctx) {
  const zuordnung = { ...(ctx.lesen().zuordnung || {}) };
  const passt = (i, fach) => [].concat(b.karten[i].fach).includes(fach);
  const erklaerung = (i, fach) => {
    const e = b.karten[i].erklaerung;
    return typeof e === 'string' ? e : e?.[fach] ?? '';
  };

  const reihenfolge = ctx.lesen().reihenfolge || mischen(b.karten.map((_, i) => i));
  if (!ctx.lesen().reihenfolge) ctx.speichern({ reihenfolge });

  const ansage = h('div', { class: 'nur-sr', 'aria-live': 'polite' });
  const stapel = h('div', { class: 'stapel', 'aria-label': 'Karten, die noch einsortiert werden' });
  const faecherOrt = h('div', { class: `faecher anzahl-${b.faecher.length}` });
  const rueck = h('div', { class: 'rueckmeldung', 'aria-live': 'polite' });
  let gewaehlt = null;
  const falsch = {}; // Kartennummer → Fach-id des letzten falschen Versuchs

  const fachEls = {};
  for (const f of b.faecher) {
    const liste = h('div', { class: 'fach-karten' });
    const kopf = h('button', { class: 'fach-kopf', type: 'button', onclick: () => ablegen(f.id) },
      h('span', { class: 'fach-name' }, f.name),
      h('span', { class: 'fach-hinweis' }, 'hierher legen'));
    const el = h('div', { class: 'fach', 'data-fach': f.id }, kopf,
      f.erklaerung ? h('p', { class: 'fach-erklaerung', html: formatiere(f.erklaerung) }) : null, liste);
    fachEls[f.id] = { el, liste };
    faecherOrt.append(el);
  }

  const beweis = b.tagebuch
    ? h('div', { class: 'markier-text tagebuch beweis' }, b.tagebuch.map((a) => h('p', {},
      h('strong', {}, a.titel), ' ', a.text)))
    : null;

  fuellen(ziel,
    beweis,
    b.bedienung ? h('p', { class: 'klein', html: formatiere(b.bedienung) }) : null,
    stapel, faecherOrt, ansage, rueck);
  zeichnen();

  function zeichnen() {
    fuellen(stapel, reihenfolge.filter((i) => zuordnung[i] == null).map((i) => karteEl(i)));
    stapel.hidden = !stapel.hasChildNodes();
    for (const f of b.faecher) {
      fuellen(fachEls[f.id].liste, reihenfolge.filter((i) => zuordnung[i] === f.id).map((i) =>
        h('div', { class: 'z-karte ist-richtig' },
          h('div', { html: formatiere(b.karten[i].text) }),
          erklaerung(i, f.id) ? h('div', { class: 'z-erklaerung', html: '✓ ' + formatiere(erklaerung(i, f.id)) }) : null)));
    }
    faecherOrt.classList.toggle('waehlbar', gewaehlt != null);
    const fertig = b.karten.every((_, i) => zuordnung[i] != null);
    if (fertig) {
      fuellen(rueck, metaSagt(b.fertigText, { art: 'richtig' }));
      if (!ctx.lesen().erledigt) ctx.fertig({ zuordnung });
    }
  }

  function karteEl(i) {
    const el = h('div', {
      class: `z-karte${gewaehlt === i ? ' gewaehlt' : ''}${falsch[i] ? ' ist-falsch' : ''}`,
      role: 'button', tabindex: 0, 'aria-pressed': String(gewaehlt === i),
      onclick: () => { if (el.dataset.gezogen) return; waehle(gewaehlt === i ? null : i); },
      onkeydown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); waehle(gewaehlt === i ? null : i); } },
      onpointerdown: (e) => ziehbar(e, el, '.fach', (fachEl) => ablegen(fachEl.dataset.fach, i)),
    },
      h('div', { class: 'z-zeile' },
        h('div', { class: 'z-text', html: formatiere(b.karten[i].text) }),
        h('span', { class: 'griff', 'aria-hidden': 'true' }, '⠿')),
      falsch[i] ? h('div', { class: 'z-tipp', html: formatiere(b.karten[i].tipp || 'Passt noch nicht ganz. Probier ein anderes Fach.') }) : null,
    );
    return el;
  }

  function waehle(i) {
    gewaehlt = i;
    zeichnen();
    if (i != null) {
      ansage.textContent = 'Karte gewählt. Tipp jetzt auf ein Fach.';
      stapel.querySelector('.z-karte.gewaehlt')?.focus();
    }
  }

  function ablegen(fach, i = gewaehlt) {
    if (i == null) {
      ansage.textContent = 'Tipp zuerst eine Karte an.';
      return;
    }
    gewaehlt = null;
    if (passt(i, fach)) {
      zuordnung[i] = fach;
      delete falsch[i];
      ctx.speichern({ zuordnung });
      ansage.textContent = `Richtig: ${b.faecher.find((f) => f.id === fach).name}.`;
    } else {
      falsch[i] = fach;
      ansage.textContent = 'Passt noch nicht. Lies den Hinweis an der Karte.';
    }
    zeichnen();
    if (!passt(i, fach)) stapel.querySelector('.z-karte.ist-falsch')?.focus();
  }
}

/**
 * Ziehen einer Karte (Maus überall, Finger am Griff ⠿) auf ein Ziel.
 * Während und kurz nach dem Ziehen trägt die Karte data-gezogen, damit kein Klick folgt.
 */
export function ziehbar(e, el, zielWahl, abgelegt) {
  if (e.button > 0) return;
  if (e.pointerType !== 'mouse' && !e.target.closest('.griff')) return;
  const start = { x: e.clientX, y: e.clientY };
  let geist = null;
  let ueber = null;

  const bewegen = (ev) => {
    if (!geist) {
      if (Math.hypot(ev.clientX - start.x, ev.clientY - start.y) < 6) return;
      const r = el.getBoundingClientRect();
      geist = el.cloneNode(true);
      geist.classList.add('z-geist');
      geist.style.width = `${r.width}px`;
      document.body.append(geist);
      el.classList.add('wird-gezogen');
      el.dataset.gezogen = '1';
    }
    ev.preventDefault();
    // Am Bildschirmrand mitscrollen, damit man auch zu weiter unten liegenden Zielen kommt.
    if (ev.clientY > window.innerHeight - 70) window.scrollBy(0, 14);
    else if (ev.clientY < 90) window.scrollBy(0, -14);
    geist.style.left = `${ev.clientX - 20}px`;
    geist.style.top = `${ev.clientY - 20}px`;
    geist.hidden = true;
    const zielEl = document.elementFromPoint(ev.clientX, ev.clientY)?.closest(zielWahl);
    geist.hidden = false;
    if (ueber !== zielEl) {
      ueber?.classList.remove('drueber');
      zielEl?.classList.add('drueber');
      ueber = zielEl;
    }
  };
  const ende = () => {
    window.removeEventListener('pointermove', bewegen);
    window.removeEventListener('pointerup', ende);
    window.removeEventListener('pointercancel', ende);
    if (!geist) return;
    geist.remove();
    el.classList.remove('wird-gezogen');
    ueber?.classList.remove('drueber');
    setTimeout(() => { delete el.dataset.gezogen; }, 50);
    if (ueber) abgelegt(ueber);
  };
  window.addEventListener('pointermove', bewegen, { passive: false });
  window.addEventListener('pointerup', ende);
  window.addEventListener('pointercancel', ende);
}
