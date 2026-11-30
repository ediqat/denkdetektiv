/* Startseite: Begrüßung, Ausweis, Gesamtfortschritt und alle Fallakten. */

import { h, formatiere, fuellen } from '../dom.js';
import { ALLGEMEIN } from '../inhalte/allgemein.js';
import { SEITEN, seiteNr, istBereit } from '../inhalte/index.js';
import { daten, sicherungFaellig, sicherungHerunterladen, erinnerungVerschieben, dateiMoeglich } from '../speicher.js';
import { status, anzahlErledigt, naechsteSeite, alleAbzeichen } from '../fortschritt.js';
import { istFreigeschaltet } from '../logbuch/daten.js';
import { metaSagt, abzeichenBild } from '../bausteine.js';
import { ausweisKarte } from '../uebungen/ausweis.js';

export function uebersichtAnzeigen(main) {
  const z = daten();
  const name = z.profil.name?.trim();
  const erledigt = anzahlErledigt();
  const naechste = naechsteSeite();
  const prozent = Math.round((erledigt / SEITEN.length) * 100);
  const nieBegonnen = Object.keys(z.seiten).length === 0;

  const held = h('section', { class: 'held' },
    h('h1', { tabindex: -1, class: 'nur-sr' }, 'Deine Fallakten'),
    metaSagt(name ? ALLGEMEIN.begruessungMitName : ALLGEMEIN.begruessungOhneName, { art: 'gross', werte: { name } }),
    h('div', { class: 'balken', role: 'progressbar', 'aria-label': 'Gesamtfortschritt', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': prozent },
      h('span', { style: `width:${prozent}%` })),
    h('div', { class: 'fortschritt-text' }, `${erledigt} von ${SEITEN.length} Fallakten erledigt`),
    naechste
      ? h('div', { class: 'knopfreihe' },
        h('a', {
          class: 'knopf gold', href: `#/seite/${naechste.nr}`,
          html: nieBegonnen ? formatiere(ALLGEMEIN.ersteAkteKnopf) : formatiere(ALLGEMEIN.weiterKnopf, { nr: naechste.nr }),
        }))
      : null,
  );

  const erinnerung = sicherungFaellig()
    ? h('section', { class: 'abschnitt hinweis' },
      h('p', {}, ALLGEMEIN.sicherungErinnerung),
      h('div', { class: 'knopfreihe' },
        dateiMoeglich()
          ? h('a', { class: 'knopf klein', href: '#/sicherung' }, 'Logbuch-Datei verbinden')
          : h('button', { class: 'knopf klein', type: 'button', onclick: () => { sicherungHerunterladen(); uebersichtAnzeigen(main); } }, 'Sicherung speichern'),
        h('button', { class: 'knopf zweit klein', type: 'button', onclick: () => { erinnerungVerschieben(); uebersichtAnzeigen(main); } }, 'Später'),
      ))
    : null;

  const ausweisBlock = z.profil.ausweisAm
    ? h('section', { class: 'abschnitt' }, h('h2', {}, 'Dein Ausweis'), ausweisKarte(seiteNr(1).bloecke.find((b) => b.format === 'ausweis')))
    : null;

  const akten = h('section', { class: 'abschnitt' },
    h('h2', {}, 'Deine Fallakten'),
    h('div', { class: 'akten-raster' },
      SEITEN.map((s) => {
        const st = status(s.nr);
        const inhalt = [
          h('div', { class: 'nr' }, `Fallakte ${String(s.nr).padStart(2, '0')}`),
          h('div', { class: 'titel' }, s.titel),
          h('div', { class: 'status' }, ALLGEMEIN.status[st]),
          st === 'erledigt' ? h('span', { class: 'stempel', 'aria-hidden': 'true' }, 'erledigt') : null,
        ];
        if (!istBereit(s)) return h('div', { class: 'akten-karte bald' }, inhalt);
        return h('a', { class: `akten-karte${naechste?.nr === s.nr ? ' naechste' : ''}`, href: `#/seite/${s.nr}` }, inhalt);
      }),
      istFreigeschaltet()
        ? h('a', { class: 'akten-karte logbuch-karte', href: '#/logbuch' },
          h('div', { class: 'nr' }, '📓 Logbuch'),
          h('div', { class: 'titel' }, 'Projekt-Logbuch'),
          h('div', { class: 'status' }, ALLGEMEIN.logbuchOffen))
        : h('div', { class: 'akten-karte bald' },
          h('div', { class: 'nr' }, '🔒 Logbuch'),
          h('div', { class: 'titel' }, 'Projekt-Logbuch'),
          h('div', { class: 'status' }, ALLGEMEIN.logbuchSperre)),
    ),
  );

  const erreicht = alleAbzeichen();
  const abzeichenBlock = erreicht.length
    ? h('section', { class: 'abschnitt' },
      h('h2', {}, 'Deine Abzeichen'),
      h('ul', { class: 'abzeichen-liste' }, erreicht.map((a) => h('li', {},
        abzeichenBild(a),
        h('div', {}, h('strong', {}, ALLGEMEIN.abzeichen[a].name),
          h('div', { class: 'klein', html: formatiere(ALLGEMEIN.abzeichen[a].text, { abSeiten: ALLGEMEIN.abzeichen.ermittler.abSeiten }) }))))))
    : null;

  fuellen(main, held, erinnerung, ausweisBlock, abzeichenBlock, akten);
  return () => {};
}
