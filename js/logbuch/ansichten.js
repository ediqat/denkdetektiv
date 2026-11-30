/*
  Ansichten des Logbuchs:
    #/logbuch              Übersicht: Projekte, Notizbuch, Tipps an/aus
    #/logbuch/neu          neues Projekt
    #/logbuch/p/<id>       ein Projekt mit Lernrunde, Schritten und Verlauf
    #/logbuch/herzeigen    Auswahl zum Drucken / als PDF
*/

import { h, s, fuellen, formatiere } from '../dom.js';
import { beobachten, daten } from '../speicher.js';
import { metaSagt, drucken, meldung } from '../bausteine.js';
import { LOGBUCH } from '../inhalte/logbuch.js';
import { ausweisKarte } from '../uebungen/ausweis.js';
import seite1 from '../inhalte/seite-01.js';
import {
  istFreigeschaltet, projekte, projekt, projektAendern, projektLoeschen, letzterEintrag, terminText, datumKurz, notizHinzufuegen, notizLoeschen, logbuch,
  tageBisTermin, neuerSchritt, schritteHinzufuegen, schrittAbhaken, schrittLoeschen, lernMinuten,
} from './daten.js';
import { projektFormular, projektAssistent, abschlussFormular } from './formulare.js';
import { lernrunde } from './runde.js';
import { VORLAGEN } from '../inhalte/vorlagen.js';
import { tippsFuersProjekt, tippsAnzeigen, tippsAn, tippsSchalten } from './tipps.js';

const L = LOGBUCH;

function gesperrt(main) {
  fuellen(main,
    h('h1', { tabindex: -1 }, L.titel),
    metaSagt(L.gesperrt),
    h('div', { class: 'knopfreihe' }, h('a', { class: 'knopf', href: '#/seite/11' }, '→ Fallakte 11')));
  return () => {};
}

/* ---------- Übersicht ---------- */

export function logbuchAnzeigen(main) {
  if (!istFreigeschaltet()) return gesperrt(main);
  const ort = h('div');
  fuellen(main,
    h('h1', { tabindex: -1 }, '📓 ', L.titel),
    metaSagt(L.einleitung),
    ort);

  const zeichnen = () => {
    const liste = [...projekte()].sort((a, b) => rang(a) - rang(b));
    const tippSchalter = h('input', { type: 'checkbox', id: 'tipps-schalter', onchange: (e) => tippsSchalten(e.target.checked) });
    tippSchalter.checked = tippsAn();

    fuellen(ort,
      h('div', { class: 'knopfreihe' },
        h('a', { class: 'knopf gold', href: '#/logbuch/neu' }, L.neuesProjekt),
        h('a', { class: 'knopf zweit', href: '#/logbuch/herzeigen' }, L.herzeigenKnopf)),
      h('section', { class: 'abschnitt' },
        liste.length
          ? h('div', { class: 'projekt-liste' }, liste.map(projektKarte))
          : h('p', { class: 'hinweis leise' }, L.keineProjekte)),
      notizbuch(),
      h('section', { class: 'abschnitt' },
        h('label', { class: 'schalter', for: 'tipps-schalter' }, tippSchalter, L.tippsSchalter)),
    );
  };
  zeichnen();
  return beobachten(zeichnen);
}

const rang = (p) => ({ aktiv: 0, pause: 1, fertig: 2 }[p.status] ?? 3);

function projektKarte(p) {
  const letzter = letzterEintrag(p);
  const v = VORLAGEN[p.vorlage];
  const alle = p.schritte?.length || 0;
  const fertig = (p.schritte || []).filter((s) => s.erledigt).length;
  return h('a', { class: `projekt-karte status-${p.status}`, href: `#/logbuch/p/${p.id}` },
    h('div', { class: 'projekt-name' }, v ? `${v.symbol} ` : '', p.name),
    h('div', { class: 'klein' },
      p.runde ? `⏱ ${L.runde.offen} · ` : '',
      L.status[p.status],
      p.wann ? ` · ${formatiere(L.projekt.bis, { datum: terminText(p.wann) })}` : '',
      letzter ? ` · letzter Eintrag: ${datumKurz(letzter.am)}` : ''),
    alle ? [
      h('div', { class: 'balken', 'aria-hidden': 'true' }, h('span', { style: `width:${(fertig / alle) * 100}%` })),
      h('div', { class: 'klein' }, schritteText(fertig, alle))] : null,
  );
}

const schritteText = (fertig, alle) => L.projekt.schritteStand.replace('{fertig}', fertig).replace('{alle}', alle);

function notizbuch() {
  const notizen = [...logbuch().notizen].reverse();
  const feld = h('textarea', { rows: 2, placeholder: L.notiz.platzhalter, 'aria-label': L.notiz.titel });
  return h('section', { class: 'abschnitt karte' },
    h('h2', {}, '📝 ', L.notizbuchTitel),
    h('form', {
      onsubmit: (e) => {
        e.preventDefault();
        if (!feld.value.trim()) return;
        notizHinzufuegen(feld.value.trim());
        meldung('Notiert!');
      },
    }, feld, h('div', { class: 'knopfreihe' }, h('button', { class: 'knopf klein', type: 'submit' }, L.notiz.speichern))),
    notizen.length
      ? h('ul', { class: 'notiz-liste' }, notizen.map((n) => h('li', {},
        h('div', { class: 'klein' }, datumKurz(n.am), n.projektId && projekt(n.projektId) ? ` · ${projekt(n.projektId).name}` : '', n.quelle ? ` · ${n.quelle}` : ''),
        h('div', { class: 'notiz-text' }, n.text),
        h('button', {
          class: 'link-knopf', type: 'button', 'aria-label': 'Notiz löschen',
          onclick: () => { if (confirm('Diese Notiz löschen?')) notizLoeschen(n.id); },
        }, 'löschen'))))
      : h('p', { class: 'klein' }, L.notizbuchLeer),
  );
}

/* ---------- Neues Projekt ---------- */

export function neuesProjektAnzeigen(main) {
  if (!istFreigeschaltet()) return gesperrt(main);
  fuellen(main,
    h('a', { class: 'link-zurueck', href: '#/logbuch' }, L.projekt.zurueck),
    h('h1', { tabindex: -1 }, L.neuesProjekt.replace('+ ', '')),
    h('div', { class: 'karte' }, projektAssistent({ beiFertig: (id) => { location.hash = `#/logbuch/p/${id}`; } })));
  return () => {};
}

/* ---------- Ein Projekt ---------- */

export function projektAnzeigen(main, id) {
  if (!istFreigeschaltet()) return gesperrt(main);
  const p0 = projekt(id);
  if (!p0) {
    fuellen(main, h('h1', { tabindex: -1 }, 'Projekt nicht gefunden'), h('a', { class: 'knopf', href: '#/logbuch' }, L.projekt.zurueck));
    return () => {};
  }
  // „Gerade Pause“ gilt, bis das Kind das Projekt wieder öffnet.
  if (p0.status === 'pause') projektAendern(id, { status: 'aktiv' });

  const P = L.projekt;
  const kopf = h('div');
  const hinweise = h('div');
  const schritteOrt = h('div');
  const aktionen = h('div');
  const abschlussOrt = h('div', { 'aria-live': 'polite' });
  const verlauf = h('div');
  let bearbeiten = false;

  const zeichnen = () => {
    const p = projekt(id);
    if (!p) return;
    const v = VORLAGEN[p.vorlage];
    const alle = p.schritte?.length || 0;
    const fertig = (p.schritte || []).filter((s) => s.erledigt).length;
    const tage = tageBisTermin(p);
    const runden = p.eintraege.filter((e) => e.art === 'runde').length;

    fuellen(kopf,
      h('div', { class: 'kicker' }, [v ? `${v.symbol} ${v.name}` : 'Projekt', L.status[p.status]].join(' · ')),
      h('h1', { tabindex: -1 }, p.name),
      bearbeiten
        ? h('div', { class: 'karte' }, projektFormular({ projektId: id, beiFertig: () => { bearbeiten = false; zeichnen(); } }))
        : h('div', { class: 'karte projekt-stand' },
          h('dl', { class: 'w-liste' },
            [['Mein Ziel', p.woran], ['Was?', p.was], ['Wie viel?', p.wieViel], ['Bis wann?', p.wann ? `${terminText(p.wann)}${tageText(tage, p.status)}` : ''], ['Werkzeug', p.werkzeug]]
              .filter(([, w]) => w).map(([k, w]) => [h('dt', {}, k), h('dd', {}, w)])),
          alle ? [
            h('div', { class: 'balken', role: 'progressbar', 'aria-label': 'Fortschritt im Projekt', 'aria-valuemin': 0, 'aria-valuemax': alle, 'aria-valuenow': fertig },
              h('span', { style: `width:${(fertig / alle) * 100}%` })),
            h('div', { class: 'fortschritt-text' }, schritteText(fertig, alle))] : null,
          runden ? h('div', { class: 'fortschritt-text' }, P.lernzeit.replace('{runden}', runden).replace('{minuten}', lernMinuten(p))) : null));

    const dauerTipps = tippsFuersProjekt(p);
    if (dauerTipps.length) tippsAnzeigen(hinweise, dauerTipps); else fuellen(hinweise);
    fuellen(schritteOrt, schritteKarte(p));
    fuellen(aktionen, h('div', { class: 'knopfreihe' },
      h('button', { class: 'knopf zweit klein', type: 'button', onclick: () => { bearbeiten = !bearbeiten; zeichnen(); if (bearbeiten) kopf.scrollIntoView(); } }, P.bearbeiten),
      p.status === 'fertig' ? null : h('button', { class: 'knopf zweit klein', type: 'button', onclick: () => { projektAendern(id, { status: 'pause' }); location.hash = '#/logbuch'; } }, P.pause),
      p.status === 'fertig'
        ? h('button', { class: 'knopf zweit klein', type: 'button', onclick: () => { projektAendern(id, { status: 'aktiv' }); zeichnen(); runde.zeigen(); } }, P.fortsetzen)
        : h('button', { class: 'knopf zweit klein', type: 'button', onclick: abschliessen }, P.fertig),
      h('button', {
        class: 'knopf gefahr klein', type: 'button',
        onclick: () => { if (confirm(P.loeschenFrage.replace('{name}', p.name))) { projektLoeschen(id); location.hash = '#/logbuch'; } },
      }, P.loeschen)));
    fuellen(verlauf, verlaufAnsicht(p));
  };

  const runde = lernrunde(id, zeichnen);

  function schritteKarte(p) {
    const schritte = p.schritte || [];
    const phasen = [...new Set(schritte.map((s) => s.phase))];
    const feld = h('input', { type: 'text', maxlength: 200, placeholder: L.assistent.eigenerBeispiel, 'aria-label': L.assistent.eigener });
    return h('section', { class: 'abschnitt karte' },
      h('h2', {}, P.schritte),
      schritte.length ? null : [
        h('p', {}, P.keineSchritte),
        h('div', { class: 'chips' }, Object.values(VORLAGEN).map((v) => h('button', {
          class: 'chip', type: 'button',
          onclick: () => {
            const neu = v.phasen.flatMap((ph) => ph.schritte.map((text) => neuerSchritt(text, ph.name)));
            projektAendern(id, { vorlage: p.vorlage || Object.keys(VORLAGEN).find((k) => VORLAGEN[k] === v) });
            schritteHinzufuegen(id, neu);
            zeichnen(); runde.zeigen();
          },
        }, `${v.symbol} ${v.name}`)))],
      phasen.map((phase) => h('div', { class: 'phase-block' },
        phase ? h('h3', {}, phase) : null,
        h('ul', { class: 'schritt-liste' }, schritte.filter((s) => s.phase === phase).map((s) => {
          const box = h('input', {
            type: 'checkbox', id: `s-${s.id}`,
            onchange: () => { schrittAbhaken(id, s.id, box.checked); zeichnen(); if (!projekt(id).runde) runde.zeigen(); },
          });
          box.checked = Boolean(s.erledigt);
          const minuten = lernMinuten(p, s.id);
          return h('li', { class: s.erledigt ? 'erledigt' : '' },
            h('label', { for: `s-${s.id}` }, box, h('span', {}, s.text, minuten ? h('span', { class: 'klein' }, ` · ${minuten} Min.`) : null)),
            s.erledigt || p.status === 'fertig' ? null : h('button', {
              class: 'schritt-knopf', type: 'button', title: P.starten, 'aria-label': `${P.starten}: ${s.text}`, onclick: () => runde.starten(s.id),
            }, '▶'),
            h('button', {
              class: 'schritt-knopf', type: 'button', title: P.schrittLoeschen, 'aria-label': `${P.schrittLoeschen}: ${s.text}`,
              onclick: () => { if (confirm(`${P.schrittLoeschen}: „${s.text}“?`)) { schrittLoeschen(id, s.id); zeichnen(); if (!projekt(id).runde) runde.zeigen(); } },
            }, '✕'));
        })))),
      h('form', {
        class: 'zeile',
        onsubmit: (e) => {
          e.preventDefault();
          if (!feld.value.trim()) { feld.focus(); return; }
          schritteHinzufuegen(id, [neuerSchritt(feld.value.trim(), L.assistent.eigenePhase)]);
          zeichnen(); if (!projekt(id).runde) runde.zeigen();
        },
      }, feld, h('button', { class: 'knopf zweit', type: 'submit' }, L.assistent.dazuKnopf)));
  }

  function abschliessen() {
    const form = abschlussFormular(id, {
      beiFertig: () => { zeichnen(); runde.zeigen(); fuellen(abschlussOrt, metaSagt(L.abschluss.fertig, { art: 'richtig' })); },
      abbrechen: () => fuellen(abschlussOrt),
    });
    fuellen(abschlussOrt, form);
    form.querySelector('textarea')?.focus();
  }

  fuellen(main,
    h('a', { class: 'link-zurueck', href: '#/logbuch' }, P.zurueck),
    kopf, hinweise, runde.el, schritteOrt, aktionen, abschlussOrt, verlauf);
  zeichnen();
  // Änderungen von außen (Rückfrage, Schnell-Notiz) anzeigen, ohne beim Tippen zu stören.
  const abmelden = beobachten(() => { if (!document.activeElement?.closest?.('.logbuch-form, .zeile, .runde')) zeichnen(); });
  return () => { abmelden(); runde.aufraeumen(); };
}

function tageText(tage, status) {
  if (tage == null || status === 'fertig') return '';
  if (tage < 0) return ` (${L.projekt.vorbei})`;
  if (tage === 0) return ` (${L.projekt.heute})`;
  return ` (${(tage === 1 ? L.projekt.morgen : L.projekt.inTagen.replace('{tage}', tage))})`;
}

function verlaufAnsicht(p) {
  const P = L.projekt;
  const eintraege = [...p.eintraege].reverse();
  const erkenntnisse = [];
  for (const e of p.eintraege) {
    if (e.art === 'runde' && e.notiz) erkenntnisse.push(`💡 ${e.notiz}`);
    if (e.art === 'danach') {
      if (e.gut) erkenntnisse.push(`👍 ${e.gut}`);
      if (e.aendern) erkenntnisse.push(`🔁 ${e.aendern}`);
    }
    if (e.art === 'rueckfrage' && e.geholfen) erkenntnisse.push(`💡 ${e.geholfen}`);
    if (e.art === 'abschluss') (e.antworten || []).filter(Boolean).forEach((a) => erkenntnisse.push(`🏁 ${a}`));
  }
  return [
    motivationsKurve(p),
    h('section', { class: 'abschnitt karte' },
      h('h2', {}, P.erkenntnisse),
      erkenntnisse.length ? h('ul', { class: 'erkenntnisse' }, erkenntnisse.map((t) => h('li', {}, t))) : h('p', { class: 'klein' }, P.keineErkenntnisse)),
    h('section', { class: 'abschnitt' },
      h('h2', {}, P.verlauf),
      eintraege.length
        ? h('ol', { class: 'zeitleiste' }, eintraege.map((e) => h('li', { class: `art-${e.art}` },
          h('div', { class: 'zeitleiste-kopf' }, h('strong', {}, L.arten[e.art] || e.art), ' · ', datumKurz(e.am)),
          eintragText(e))))
        : h('p', { class: 'klein' }, P.keineEintraege)),
  ];
}

export function eintragText(e) {
  const C = L.checkins;
  const zeilen = [];
  if (e.art === 'runde') {
    const R = L.runde;
    zeilen.push(`⏱ ${e.minuten} Min.${e.schritt ? `: ${e.schritt}` : ''}`);
    if (e.miniZiel) zeilen.push(`Mini-Ziel: ${e.miniZiel}`);
    if (e.umgebung?.length) zeilen.push(`✓ ${e.umgebung.join(', ')}`);
    if (e.strategien?.length) zeilen.push(`Strategie: ${e.strategien.join(', ')}`);
    if (e.weiter) zeilen.push(`${R.weitergekommen} ${e.weiter}`);
    if (e.konzentration) zeilen.push(`${R.konzentration} ${e.konzentration}`);
    if (e.flow) zeilen.push(`Flow-Kompass: ${C.zwischen.flowOptionen[e.flow]}`);
    if (e.schrittFertig) zeilen.push('✓ Schritt erledigt');
    if (e.notiz) zeilen.push(e.notiz);
  } else if (e.art === 'vorher') {
    if (e.miniZiel) zeilen.push(`Mini-Ziel: ${e.miniZiel}`);
    if (e.dauer) zeilen.push(`Dauer: ${e.dauer}`);
    if (e.strategien?.length) zeilen.push(`Strategie: ${e.strategien.join(', ')}`);
    if (e.ablenkung?.length) zeilen.push(`✓ ${e.ablenkung.join(', ')}`);
  } else if (e.art === 'zwischen') {
    if (e.verstehen) zeilen.push(`${C.zwischen.verstehen} ${e.verstehen}`);
    if (e.flow) zeilen.push(`Flow-Kompass: ${C.zwischen.flowOptionen[e.flow]}`);
    if (e.motivation != null) zeilen.push(`Motivation: ${e.motivation}/10`);
  } else if (e.art === 'danach') {
    if (e.gut) zeilen.push(`${C.danach.gut} ${e.gut}`);
    if (e.aendern) zeilen.push(`${C.danach.aendern} ${e.aendern}`);
  } else if (e.art === 'rueckfrage') {
    zeilen.push(L.rueckfrage.antworten[e.antwort] || '');
    if (e.geholfen) zeilen.push(`${L.rueckfrage.geklappt.frage} ${e.geholfen}`);
    if (e.miniZiel) zeilen.push(`Neues Mini-Ziel: ${e.miniZiel}`);
    if (e.woranLag) zeilen.push(`${L.rueckfrage.teilweise.frage} ${e.woranLag}`);
    if (e.flow) zeilen.push(`Flow-Kompass: ${C.zwischen.flowOptionen[e.flow]}`);
  } else if (e.art === 'abschluss') {
    L.abschluss.fragen.forEach((f, i) => { if (e.antworten?.[i]) zeilen.push(`${f} ${e.antworten[i]}`); });
  }
  return h('div', {}, zeilen.filter(Boolean).map((z) => h('div', {}, z)));
}

function motivationsKurve(p) {
  const werte = p.eintraege.filter((e) => e.motivation != null);
  if (!werte.length) return null;
  const B = 320, H = 150, L0 = 28, R0 = 12, O0 = 12, U0 = 26;
  const x = (i) => (werte.length === 1 ? (B + L0 - R0) / 2 : L0 + (i / (werte.length - 1)) * (B - L0 - R0));
  const y = (v) => O0 + (1 - (v - 1) / 9) * (H - O0 - U0);
  const pfad = werte.map((e, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(e.motivation).toFixed(1)}`).join(' ');
  return h('section', { class: 'abschnitt karte' },
    h('h2', {}, L.projekt.motivationskurve),
    s('svg', { viewBox: `0 0 ${B} ${H}`, class: 'motivations-svg', role: 'img', 'aria-label': `Motivation: ${werte.map((e) => e.motivation).join(', ')}` },
      [1, 5, 10].map((v) => [
        s('line', { x1: L0, x2: B - R0, y1: y(v), y2: y(v), stroke: '#e9e3d4' }),
        s('text', { x: L0 - 6, y: y(v) + 4, 'text-anchor': 'end', 'font-size': 11, fill: '#4a5468' }, String(v))]),
      s('path', { d: pfad, fill: 'none', stroke: '#1f2d4a', 'stroke-width': 3, 'stroke-linejoin': 'round' }),
      werte.map((e, i) => s('circle', { cx: x(i), cy: y(e.motivation), r: 5, fill: '#e0a526', stroke: '#1f2d4a', 'stroke-width': 2 })),
      werte.length > 1 ? [
        s('text', { x: L0, y: H - 6, 'font-size': 11, fill: '#4a5468' }, datumKurz(werte[0].am)),
        s('text', { x: B - R0, y: H - 6, 'font-size': 11, fill: '#4a5468', 'text-anchor': 'end' }, datumKurz(werte[werte.length - 1].am))] : null,
    ));
}

/* ---------- Herzeigen ---------- */

export function herzeigenAnzeigen(main) {
  if (!istFreigeschaltet()) return gesperrt(main);
  const H = L.herzeigen;
  const auswahl = { ausweis: false, notizen: false, projekte: new Set(), eintraege: new Set() };
  const vorschau = h('div', { class: 'herzeige-blatt' });
  const fehler = h('p', { class: 'hinweis warnung', hidden: true, role: 'alert' }, H.nichts);

  const box = (label, an, wechsel, klasse = '') => {
    const id = `hz-${Math.random().toString(36).slice(2, 8)}`;
    const c = h('input', { type: 'checkbox', id, onchange: (e) => { wechsel(e.target.checked); zeichneVorschau(); } });
    c.checked = an;
    return h('label', { class: `schalter ${klasse}`, for: id }, c, label);
  };

  const projektTeil = projekte().map((p) => {
    p.eintraege.forEach((e) => auswahl.eintraege.add(e.id)); // Einträge sind vorausgewählt
    const eintragOrt = h('div', { class: 'herzeige-eintraege', hidden: true },
      p.eintraege.map((e) => box(`${L.arten[e.art]} · ${datumKurz(e.am)}`, true, (an) => {
        if (an) auswahl.eintraege.add(e.id); else auswahl.eintraege.delete(e.id);
      }, 'klein')));
    return h('div', { class: 'herzeige-projekt' },
      box(h('strong', {}, p.name), false, (an) => {
        if (an) auswahl.projekte.add(p.id); else auswahl.projekte.delete(p.id);
        eintragOrt.hidden = !an;
      }),
      eintragOrt);
  });

  function blatt() {
    const z = daten();
    const teile = [];
    if (auswahl.ausweis && z.profil.ausweisAm) teile.push(ausweisKarte(seite1.bloecke.find((b) => b.format === 'ausweis')));
    for (const p of projekte().filter((x) => auswahl.projekte.has(x.id))) {
      teile.push(h('div', { class: 'herzeige-p' },
        h('h3', {}, p.name),
        h('div', { class: 'klein' }, [p.was, p.wieViel, p.wann ? terminText(p.wann) : '', p.woran].filter(Boolean).join(' · ')),
        p.schritte?.length ? h('ul', { class: 'blatt-schritte' }, p.schritte.map((s) => h('li', {}, `${s.erledigt ? '✓' : '○'} ${s.text}`))) : null,
        h('ol', { class: 'zeitleiste' }, p.eintraege.filter((e) => auswahl.eintraege.has(e.id)).map((e) => h('li', { class: `art-${e.art}` },
          h('div', { class: 'zeitleiste-kopf' }, h('strong', {}, L.arten[e.art]), ' · ', datumKurz(e.am)), eintragText(e))))));
    }
    if (auswahl.notizen && logbuch().notizen.length) {
      teile.push(h('div', { class: 'herzeige-p' }, h('h3', {}, L.notizbuchTitel),
        h('ul', {}, logbuch().notizen.map((n) => h('li', {}, `${datumKurz(n.am)}: ${n.text}`)))));
    }
    return teile;
  }

  function zeichneVorschau() {
    const teile = blatt();
    fehler.hidden = true;
    fuellen(vorschau, teile.length
      ? [h('h2', {}, H.blattTitel, z().profil.name ? ` · ${z().profil.name}` : ''), teile]
      : h('p', { class: 'klein' }, H.nichts));
  }
  const z = () => daten();

  fuellen(main,
    h('a', { class: 'link-zurueck', href: '#/logbuch' }, L.projekt.zurueck),
    h('h1', { tabindex: -1 }, H.titel),
    metaSagt(H.einleitung),
    h('section', { class: 'abschnitt karte herzeige-auswahl' },
      box(H.ausweis, false, (an) => { auswahl.ausweis = an; }),
      projektTeil,
      box(H.notizen, false, (an) => { auswahl.notizen = an; })),
    fehler,
    h('div', { class: 'knopfreihe' }, h('button', {
      class: 'knopf gold', type: 'button',
      onclick: () => {
        const teile = blatt();
        if (!teile.length) { fehler.hidden = false; return; }
        drucken(h('div', { class: 'herzeige-blatt' }, h('h2', {}, H.blattTitel, z().profil.name ? ` · ${z().profil.name}` : ''), teile));
      },
    }, H.drucken)),
    h('h2', {}, 'Vorschau'),
    vorschau);
  zeichneVorschau();
  return () => {};
}

