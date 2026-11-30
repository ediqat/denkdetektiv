/*
  Übung „Reihenfolge bilden“ (Seite 2).
  Bedienung auf drei Wegen:
  - Ziehen (Maus überall, Finger am Griff ⠿)
  - Antippen: Karte antippen, dann die Karte an der Zielstelle antippen
  - Tastatur: Karte mit Enter wählen, mit Pfeil hoch/runter verschieben
*/

import { h, formatiere, mischen, fuellen } from '../dom.js';
import { metaSagt } from '../bausteine.js';

export function render(ziel, b, ctx) {
  const anzahl = b.schritte.length;
  const gespeichert = ctx.lesen();

  let reihenfolge = Array.isArray(gespeichert.reihenfolge) && gespeichert.reihenfolge.length === anzahl
    ? gespeichert.reihenfolge
    : gemischt();
  if (gespeichert.erledigt) reihenfolge = b.schritte.map((_, i) => i);

  function gemischt() {
    const richtig = b.schritte.map((_, i) => i);
    let r;
    do { r = mischen(richtig); } while (r.every((x, i) => x === i));
    return r;
  }

  const liste = h('ol', { class: 'reihe', 'aria-label': b.auftrag });
  const ansage = h('div', { class: 'nur-sr', 'aria-live': 'assertive' });
  const rueck = h('div', { class: 'rueckmeldung', 'aria-live': 'polite' });
  const pruefen = h('button', { class: 'knopf gold', type: 'button', onclick: auswerten }, b.pruefenKnopf);

  let gewaehlt = null;
  let fertig = Boolean(gespeichert.erledigt);

  const karten = reihenfolge.map((i) => {
    const li = h('li', { class: 'reihe-karte', tabindex: 0, 'data-i': i },
      h('span', { class: 'reihe-text' }, b.schritte[i].text, h('span', { class: 'reihe-tipp', hidden: true })),
      h('span', { class: 'griff', 'aria-hidden': 'true', title: 'Ziehen' }, '⠿'),
    );
    li.addEventListener('pointerdown', (e) => ziehStart(e, li));
    li.addEventListener('click', () => antippen(li));
    li.addEventListener('keydown', (e) => taste(e, li));
    return li;
  });
  liste.append(...karten);

  fuellen(ziel,
    h('p', { class: 'klein', html: formatiere(b.bedienung) }),
    liste,
    ansage,
    h('div', { class: 'knopfreihe' }, pruefen),
    rueck,
  );
  if (fertig) zeigeFertig(false);

  /* ----- Hilfsfunktionen ----- */

  function aktuelleKarten() { return [...liste.children]; }
  function stelle(li) { return aktuelleKarten().indexOf(li) + 1; }

  function geaendert() {
    aktuelleKarten().forEach((k) => {
      k.classList.remove('ist-falsch');
      k.querySelector('.reihe-tipp').hidden = true;
    });
    rueck.replaceChildren();
    ctx.speichern({ reihenfolge: aktuelleKarten().map((k) => Number(k.dataset.i)) });
  }

  function waehle(li) {
    gewaehlt?.classList.remove('gewaehlt');
    gewaehlt = li;
    li?.classList.add('gewaehlt');
  }

  function verschiebeAn(li, zielLi) {
    const alle = aktuelleKarten();
    const von = alle.indexOf(li);
    const nach = alle.indexOf(zielLi);
    if (von < nach) zielLi.after(li); else zielLi.before(li);
    ansagen(li);
    geaendert();
  }

  function ansagen(li) {
    ansage.textContent = `${b.schritte[li.dataset.i].text}: jetzt an Stelle ${stelle(li)}`;
  }

  let nachZiehen = false;
  function antippen(li) {
    if (fertig) return;
    if (nachZiehen) { nachZiehen = false; return; }
    if (!gewaehlt) { waehle(li); return; }
    if (gewaehlt === li) { waehle(null); return; }
    const bewegt = gewaehlt;
    verschiebeAn(bewegt, li);
    waehle(null);
    bewegt.focus();
  }

  function taste(e, li) {
    if (fertig) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      antippen(li);
    } else if ((e.key === 'ArrowUp' || e.key === 'ArrowDown') && gewaehlt === li) {
      e.preventDefault();
      const nachbar = e.key === 'ArrowUp' ? li.previousElementSibling : li.nextElementSibling;
      if (nachbar) { verschiebeAn(li, nachbar); li.focus(); }
    } else if (e.key === 'Escape') {
      waehle(null);
    }
  }

  function ziehStart(e, li) {
    if (fertig || e.button > 0) return;
    // Mit dem Finger nur am Griff ziehen, damit die Seite scrollbar bleibt.
    if (e.pointerType !== 'mouse' && !e.target.closest('.griff')) return;
    const startY = e.clientY;
    const versatz = e.clientY - li.getBoundingClientRect().top;
    let zieht = false;

    const bewegen = (ev) => {
      if (!zieht) {
        if (Math.abs(ev.clientY - startY) < 6) return;
        zieht = true;
        waehle(null);
        li.classList.add('zieht');
        try { li.setPointerCapture(ev.pointerId); } catch { /* egal */ }
      }
      ev.preventDefault();
      li.style.transform = '';
      let vor = li.previousElementSibling;
      while (vor && ev.clientY < mitte(vor)) { vor.before(li); vor = li.previousElementSibling; }
      let nach = li.nextElementSibling;
      while (nach && ev.clientY > mitte(nach)) { nach.after(li); nach = li.nextElementSibling; }
      const oben = li.getBoundingClientRect().top;
      li.style.transform = `translateY(${ev.clientY - versatz - oben}px)`;
    };
    const ende = () => {
      window.removeEventListener('pointermove', bewegen);
      window.removeEventListener('pointerup', ende);
      window.removeEventListener('pointercancel', ende);
      if (zieht) {
        li.classList.remove('zieht');
        li.style.transform = '';
        nachZiehen = true;
        setTimeout(() => { nachZiehen = false; }, 50);
        ansagen(li);
        geaendert();
      }
    };
    window.addEventListener('pointermove', bewegen, { passive: false });
    window.addEventListener('pointerup', ende);
    window.addEventListener('pointercancel', ende);
  }

  function mitte(el) {
    const r = el.getBoundingClientRect();
    return r.top + r.height / 2;
  }

  function auswerten() {
    waehle(null);
    const alle = aktuelleKarten();
    let fehler = 0;
    alle.forEach((k, pos) => {
      const i = Number(k.dataset.i);
      const tipp = k.querySelector('.reihe-tipp');
      if (i !== pos) {
        fehler++;
        k.classList.add('ist-falsch');
        tipp.textContent = b.schritte[i].tipp || '';
        tipp.hidden = !b.schritte[i].tipp;
      }
    });
    const versuche = (ctx.lesen().versuche || 0) + 1;
    if (fehler === 0) {
      fertig = true;
      ctx.fertig({ versuche, reihenfolge: alle.map((k) => Number(k.dataset.i)) });
      zeigeFertig(true);
    } else {
      ctx.speichern({ versuche });
      fuellen(rueck, metaSagt(b.fehlerText));
    }
  }

  function zeigeFertig(frisch) {
    liste.classList.add('fertig');
    aktuelleKarten().forEach((k) => {
      k.classList.add('ist-richtig');
      k.removeAttribute('tabindex');
      k.querySelector('.griff').hidden = true;
    });
    pruefen.hidden = true;
    fuellen(rueck, metaSagt(b.richtigText, { art: 'richtig' }));
    if (frisch) rueck.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}
