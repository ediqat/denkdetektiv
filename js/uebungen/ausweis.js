/* Übung „Detektiv-Ausweis anlegen“ (Seite 1): Name und Schieberegler. */

import { h, formatiere, datumText, fuellen } from '../dom.js';
import { daten, aendern } from '../speicher.js';
import { metaSagt, abzeichenZeile } from '../bausteine.js';
import { hoechstesAbzeichen } from '../fortschritt.js';

export function ausweisKarte(b, profil = daten().profil) {
  const name = profil.name?.trim() || b.ohneName;
  return h('div', { class: 'ausweis' },
    h('div', { class: 'ausweis-kopf' }, h('span', {}, b.ausweisKopf), h('span', {}, b.ausweisAgentur)),
    h('div', { class: 'ausweis-koerper' },
      h('div', { class: 'ausweis-foto' }, h('img', { src: 'img/symbole/fingerabdruck.svg', alt: '' })),
      h('div', {},
        h('div', { class: 'ausweis-name' }, name),
        profil.ausweisAm ? h('div', { class: 'ausweis-zeile', html: formatiere(b.ausgestelltAm, { datum: datumText(profil.ausweisAm) }) }) : null,
        profil.selbstEinschaetzung ? h('div', { class: 'ausweis-zeile', html: formatiere(b.einschaetzungZeile, { wert: profil.selbstEinschaetzung }) }) : null,
        abzeichenZeile(hoechstesAbzeichen() ?? 'lehrling'),
      ),
    ),
  );
}

export function render(ziel, b, ctx) {
  const zeigeFormular = () => {
    const p = daten().profil;
    const name = h('input', { type: 'text', id: 'ausweis-name', autocomplete: 'off', maxlength: 40 });
    name.value = p.name || '';
    const wuerfel = h('button', {
      class: 'knopf zweit', type: 'button',
      onclick: () => {
        const zufall = (l) => l[Math.floor(Math.random() * l.length)];
        name.value = `${zufall(b.namenTeil1)} ${zufall(b.namenTeil2)}`;
      },
    }, b.namenWuerfeln);

    const startWert = p.selbstEinschaetzung ?? 5;
    const ausgabe = h('output', { for: 'ausweis-skala' }, String(startWert));
    const skala = h('input', {
      type: 'range', id: 'ausweis-skala', min: 1, max: 10, step: 1, value: startWert,
      oninput: () => { ausgabe.textContent = skala.value; },
    });

    const form = h('form', {
      onsubmit: (e) => {
        e.preventDefault();
        aendern((z) => {
          z.profil.name = name.value.trim();
          z.profil.selbstEinschaetzung = Number(skala.value);
          if (!z.profil.ausweisAm) z.profil.ausweisAm = new Date().toISOString();
        });
        ctx.fertig();
        zeigeAusweis(true);
      },
    },
      h('label', { class: 'feld', for: 'ausweis-name' }, b.nameFrage, ' ', h('span', { class: 'feld-zusatz' }, b.nameZusatz)),
      h('div', { class: 'zeile' }, name, wuerfel),
      h('label', { class: 'feld', for: 'ausweis-skala' }, b.skalaFrage),
      h('div', { class: 'regler' }, skala, ausgabe),
      h('div', { class: 'regler-enden', 'aria-hidden': 'true' }, h('span', {}, b.skalaLinks), h('span', {}, b.skalaRechts)),
      h('div', { class: 'knopfreihe' }, h('button', { class: 'knopf gold', type: 'submit' }, b.knopf)),
    );
    fuellen(ziel, form);
  };

  const zeigeAusweis = (neu) => {
    const p = daten().profil;
    fuellen(ziel,
      ausweisKarte(b, p),
      neu ? h('div', { class: 'rueckmeldung' }, metaSagt(b.fertigText, { art: 'richtig', werte: { wert: p.selbstEinschaetzung } })) : null,
      h('div', { class: 'knopfreihe' }, h('button', { class: 'knopf zweit klein', type: 'button', onclick: zeigeFormular }, b.aendernKnopf)),
    );
  };

  if (ctx.lesen().erledigt && daten().profil.ausweisAm) zeigeAusweis(false);
  else zeigeFormular();
}
