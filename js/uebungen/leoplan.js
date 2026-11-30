/*
  „Fall lösen“ (Seite 10): Leo einen besseren Plan von Montag bis Donnerstag bauen.
  1. Karte antippen, dann einen Tag antippen (oder die Karte auf den Tag ziehen).
  2. Bei jeder Karte im Plan ankreuzen, in welchen Bereich sie gehört.
  Karten mit Leos Fehlern werden erklärt und müssen wieder raus.

  Daten: {
    tage: ['Montag', …],
    taeglich: 'Jeden Tag',               // freiwillig: zusätzliches Feld für alles, was immer hilft
    bereiche: [{ id, name, erklaerung }],
    karten: [{ id, text, tage: [erlaubte Felder], tagTipp, bereich: ['id', …], tipp }  oder  { id, text, fehler: 'Erklärung' }],
    Ohne „tage“ passt eine Karte an jeden Tag.
    mindestensBereiche, …Texte
  }
  Gespeichert: { plan: { <Karten-id>: { tag, bereich } }, reihenfolge, erledigt }
*/

import { h, fuellen, formatiere, mischen } from '../dom.js';
import { metaSagt } from '../bausteine.js';
import { ziehbar } from './zuordnen.js';

export function render(ziel, b, ctx) {
  const plan = structuredClone(ctx.lesen().plan || {});
  const karte = (id) => b.karten.find((k) => k.id === id);
  let reihenfolge = ctx.lesen().reihenfolge;
  if (!reihenfolge || reihenfolge.some((id) => !karte(id))) {
    reihenfolge = mischen(b.karten.map((k) => k.id));
    ctx.speichern({ reihenfolge });
  }
  let gewaehlt = null;
  const felder = b.taeglich ? [...b.tage, b.taeglich] : [...b.tage];
  const tagPasst = (id) => !karte(id).tage || karte(id).tage.includes(plan[id].tag);
  // Karten aus älteren Fassungen (z. B. im früheren Feld „Jeden Tag“) zurück auf den Stapel legen
  const vorher = Object.keys(plan).length;
  for (const id of Object.keys(plan)) if (!karte(id) || !felder.includes(plan[id].tag)) delete plan[id];
  if (Object.keys(plan).length !== vorher) ctx.speichern({ plan });
  const ort = h('div');
  const ansage = h('div', { class: 'nur-sr', 'aria-live': 'polite' });
  const rueck = h('div', { class: 'rueckmeldung', 'aria-live': 'polite' });
  fuellen(ziel, b.bedienung ? h('p', { class: 'klein' }, b.bedienung) : null, ort, ansage, rueck);
  zeichnen();
  if (ctx.lesen().erledigt) fuellen(rueck, metaSagt(b.fertigText, { art: 'leise' }));

  function merken() {
    ctx.speichern({ plan });
    fuellen(rueck);
    zeichnen();
  }

  function legen(tag, id = gewaehlt) {
    if (!id) { ansage.textContent = 'Tipp zuerst eine Karte an.'; return; }
    plan[id] = { tag, bereich: plan[id]?.bereich ?? null };
    gewaehlt = null;
    ansage.textContent = `Karte liegt bei ${tag}.`;
    merken();
  }

  function raus(id) {
    delete plan[id];
    merken();
  }

  function offeneKarte(id) {
    const el = h('div', {
      class: `z-karte${gewaehlt === id ? ' gewaehlt' : ''}`,
      role: 'button', tabindex: 0, 'aria-pressed': String(gewaehlt === id),
      onclick: () => { if (el.dataset.gezogen) return; gewaehlt = gewaehlt === id ? null : id; zeichnen(); },
      onkeydown: (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); gewaehlt = gewaehlt === id ? null : id; zeichnen(); }
      },
      onpointerdown: (e) => ziehbar(e, el, '[data-tag]', (zielEl) => legen(zielEl.dataset.tag, id)),
    }, h('div', { class: 'z-zeile' },
      h('div', { class: 'z-text' }, karte(id).text),
      h('span', { class: 'griff', 'aria-hidden': 'true' }, '⠿')));
    return el;
  }

  function planKarte(id) {
    const k = karte(id);
    const wahl = plan[id].bereich;
    const falscherTag = !k.fehler && !tagPasst(id);
    const passt = !falscherTag && wahl && k.bereich?.includes(wahl);
    return h('div', { class: `z-karte plan-karte${k.fehler || falscherTag ? ' ist-falsch' : passt ? ' ist-richtig' : ''}` },
      h('div', { class: 'z-zeile' },
        h('div', { class: 'z-text' }, k.text),
        h('button', { class: 'plan-weg', type: 'button', 'aria-label': `„${k.text}“ aus dem Plan nehmen`, onclick: () => raus(id) }, '✕')),
      k.fehler || falscherTag
        ? h('div', { class: 'z-tipp' }, k.fehler || `${b.falscherTag} ${k.tagTipp}`)
        : [
          h('div', { class: 'plan-bereich-frage' }, b.bereichFrage),
          h('div', { class: 'chips klein-chips', role: 'group', 'aria-label': b.bereichFrage }, b.bereiche.map((be) => h('button', {
            class: 'chip', type: 'button', 'aria-pressed': String(wahl === be.id), title: be.erklaerung,
            onclick: () => { plan[id].bereich = be.id; merken(); },
          }, be.name))),
          passt ? h('div', { class: 'z-erklaerung' }, '✓ Tag und Bereich passen.') : null,
          wahl && !passt ? h('div', { class: 'z-tipp' }, k.tipp) : null,
        ]);
  }

  function zeichnen() {
    const offen = reihenfolge.filter((id) => !plan[id]);
    const imPlan = Object.keys(plan).filter(karte);
    const fehler = imPlan.filter((id) => karte(id).fehler);
    const amFalschenTag = imPlan.filter((id) => !karte(id).fehler && !tagPasst(id));
    const richtig = imPlan.filter((id) => !karte(id).fehler && tagPasst(id) && karte(id).bereich.includes(plan[id].bereich));
    const abgedeckt = new Set(richtig.map((id) => plan[id].bereich));
    const leereTage = felder.filter((t) => !imPlan.some((id) => plan[id].tag === t));
    const unsortiert = imPlan.length - fehler.length - amFalschenTag.length - richtig.length;
    const bereit = !leereTage.length && !fehler.length && !amFalschenTag.length && !unsortiert && abgedeckt.size >= b.mindestensBereiche;
    const fehlt = [
      leereTage.length ? `Noch leer: ${leereTage.join(', ')}.` : '',
      fehler.length ? 'Nimm Leos alte Fehler wieder aus dem Plan.' : '',
      amFalschenTag.length ? 'Verschieb die rot markierten Karten in ein passendes Feld.' : '',
      unsortiert ? `Bei ${unsortiert} ${unsortiert === 1 ? 'Karte fehlt' : 'Karten fehlt'} noch der passende Bereich.` : '',
      abgedeckt.size < b.mindestensBereiche ? `Mindestens ${b.mindestensBereiche} Bereiche sollen vorkommen.` : '',
    ].filter(Boolean).join(' ');

    fuellen(ort,
      h('h3', {}, b.kartenTitel),
      h('div', { class: 'stapel plan-stapel' }, offen.map(offeneKarte)),
      h('h3', {}, b.planTitel),
      h('div', { class: `plan-woche${gewaehlt ? ' waehlbar' : ''}` }, felder.map((tag) => h('div', { class: `fach${tag === b.taeglich ? ' taeglich' : ''}`, 'data-tag': tag },
        h('button', { class: 'fach-kopf', type: 'button', onclick: () => legen(tag) },
          h('span', {}, tag), h('span', { class: 'fach-hinweis' }, 'hierher legen')),
        imPlan.filter((id) => plan[id].tag === tag).map(planKarte)))),
      h('div', { class: 'plan-seite' },
        h('h3', {}, b.checkTitel),
        h('ul', { class: 'bereich-liste' }, b.bereiche.map((be) => h('li', { class: abgedeckt.has(be.id) ? 'da' : '' },
          h('span', { class: 'marke', 'aria-hidden': 'true' }, abgedeckt.has(be.id) ? '✓' : '○'),
          h('span', { html: `<strong>${formatiere(be.name)}:</strong> ${formatiere(be.erklaerung)}` }),
          h('span', { class: 'nur-sr' }, abgedeckt.has(be.id) ? ' (im Plan)' : ' (fehlt noch)')))),
        h('p', { class: 'klein', 'aria-live': 'polite' }, fehlt || b.bereitText)),
      h('div', { class: 'knopfreihe' }, h('button', {
        class: 'knopf gold', type: 'button', disabled: !bereit,
        onclick: () => { ctx.fertig({ plan }); fuellen(rueck, metaSagt(b.fertigText, { art: 'richtig' })); },
      }, b.knopf)));
  }
}
