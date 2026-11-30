/*
  Tipp-Logik: feste Regeln (siehe Tabelle in CLAUDE.md). Texte in js/inhalte/tipps.js.
*/

import { h, fuellen } from '../dom.js';
import { daten, aendern } from '../speicher.js';
import { metaSagt } from '../bausteine.js';
import { TIPPS, STOPP_SAETZE, TIPP_TEXTE } from '../inhalte/tipps.js';
import { checkins, tageBisTermin, datumKurz, CHECKIN_ARTEN } from './daten.js';

export const tippsAn = () => daten().einstellungen.tipps !== false;

export function tippsSchalten(an) {
  aendern((z) => { z.einstellungen.tipps = an; });
}

/** Enthält ein Text einen Stopp-Satz ohne „noch“? */
export function istStoppSatz(text) {
  const t = String(text || '').toLowerCase();
  if (!t || /\bnoch\b/.test(t)) return false;
  return STOPP_SAETZE.some((s) => t.includes(s));
}

/** Tipps nach einem neuen Eintrag. Gibt eine Liste von { schluessel, text, seiten } zurück. */
export function tippsNachEintrag(p, e) {
  const liste = [];
  if (e.motivation != null && e.motivation < 4) liste.push('motivationNiedrig');
  if (e.flow === 'leicht') liste.push('zuLeicht');
  if (e.flow === 'schwer') liste.push('zuSchwer');
  if (e.antwort === 'fest' || e.verstehen === 'Nein') liste.push('festhaengen');

  const texte = [e.miniZiel, e.gut, e.aendern, e.geholfen, e.woranLag, e.notiz, ...(e.antworten || [])];
  if (texte.some(istStoppSatz)) liste.push('stoppSatz');

  if (e.art === 'vorher' || e.art === 'runde') {
    const letzte = p.eintraege.filter((x) => x.art === 'vorher' || x.art === 'runde').slice(-3);
    if (letzte.length === 3 && letzte.every((x) => x.strategien?.length === 1 && x.strategien[0] === 'Lesen')) liste.push('nurLesen');
  }

  const tipps = [...new Set(liste)].map((k) => ({ schluessel: k, ...TIPPS[k] }));

  // Lob nach drei Check-ins in Folge
  const anzahl = checkins(p).length;
  if (CHECKIN_ARTEN.includes(e.art) && anzahl > 0 && anzahl % 3 === 0) {
    tipps.push({ schluessel: 'lob', text: lobText(p), seiten: [], lob: true });
  }
  return tipps;
}

function lobText(p) {
  const mitMotivation = p.eintraege.filter((x) => x.motivation != null);
  if (mitMotivation.length >= 2) {
    const erste = mitMotivation[0];
    const letzte = mitMotivation[mitMotivation.length - 1];
    if (letzte.motivation > erste.motivation) {
      return fuelle(TIPPS.lob.gestiegen, { seit: datumKurz(erste.am), von: erste.motivation, auf: letzte.motivation });
    }
  }
  return fuelle(TIPPS.lob.dranbleiben, { projekt: p.name });
}

/** Dauerhafte Hinweise auf der Projektseite. */
export function tippsFuersProjekt(p) {
  if (p.status === 'fertig') return [];
  const liste = [];
  if (!p.woran) liste.push('keinWoran');
  const bis = tageBisTermin(p);
  if (bis != null && bis >= 0 && bis <= 2 && checkins(p).length < 2) liste.push('terminNah');
  return liste.map((k) => ({ schluessel: k, ...TIPPS[k] }));
}

const fuelle = (text, werte) => text.replace(/\{(\w+)\}/g, (_, k) => werte[k] ?? '');

/** Zeigt Tipps als Sprechblasen. Bei ausgeschalteten Tipps: nichts. */
export function tippsAnzeigen(ziel, tipps) {
  if (!tippsAn() || !tipps.length) { fuellen(ziel); return; }
  fuellen(ziel, tipps.map((t) => metaSagt(t.lob ? t.text : `💡 ${t.text}`, {
    art: t.lob ? 'richtig' : 'leise',
    zusatz: h('div', { class: 'tipp-links' },
      t.seiten?.length
        ? h('span', {}, TIPP_TEXTE.mehrDazu, ' ', t.seiten.map((n, i) => [i ? ', ' : '', h('a', { href: `#/seite/${n}` }, `Fallakte ${n}`)]))
        : null,
      h('button', {
        class: 'link-knopf', type: 'button',
        onclick: () => { tippsSchalten(false); fuellen(ziel); },
      }, TIPP_TEXTE.ausschalten)),
  })));
}

