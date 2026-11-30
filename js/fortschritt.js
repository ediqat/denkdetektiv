/* Fortschritt: Welche Aufgaben einer Seite zählen, Status der Seiten, Abzeichen. */

import { SEITEN, seiteNr, istBereit } from './inhalte/index.js';
import { ALLGEMEIN } from './inhalte/allgemein.js';
import { daten, aendern, seitenDaten } from './speicher.js';

/** Alle Aufgaben-IDs einer Seite, die für den Fortschritt zählen. Notizen zählen nie. */
export function schritte(seite) {
  if (!istBereit(seite)) return [];
  return seite.bloecke
    .filter((b) => ['uebung', 'reflexion', 'leo'].includes(b.typ) && b.id && b.zaehlt !== false && b.art !== 'challenge')
    .map((b) => b.id);
}

export function erledigteSchritte(nr) {
  const seite = seiteNr(nr);
  const gespeichert = daten().seiten[String(nr)]?.uebungen ?? {};
  return schritte(seite).filter((id) => gespeichert[id]?.erledigt);
}

/** offen | begonnen | erledigt | bald */
export function status(nr) {
  const seite = seiteNr(nr);
  if (!istBereit(seite)) return 'bald';
  const alle = schritte(seite);
  const fertig = erledigteSchritte(nr);
  const s = daten().seiten[String(nr)];
  if (alle.length > 0 && fertig.length === alle.length) return 'erledigt';
  if (alle.length === 0 && s?.besucht) return 'erledigt'; // reine Leseseiten (z. B. Quellen)
  return s?.besucht || fertig.length > 0 ? 'begonnen' : 'offen';
}

export const anzahlErledigt = () => SEITEN.filter((s) => status(s.nr) === 'erledigt').length;

/** Erste bereite Seite, die noch nicht erledigt ist. */
export function naechsteSeite() {
  return SEITEN.find((s) => istBereit(s) && status(s.nr) !== 'erledigt') ?? null;
}

/**
 * Prüft nach jeder Änderung, ob eine Seite neu fertig ist oder ein Abzeichen dazukommt.
 * Gibt zurück, was neu ist, damit die Oberfläche es feiern kann.
 */
export function pruefen() {
  const neu = { seiten: [], abzeichen: [] };
  const z = daten();
  for (const seite of SEITEN) {
    if (status(seite.nr) === 'erledigt' && !z.seiten[String(seite.nr)]?.erledigtAm) neu.seiten.push(seite.nr);
  }
  const ab = ALLGEMEIN.abzeichen;
  const erledigt = anzahlErledigt();
  const wuensche = [];
  if (z.profil.ausweisAm && !z.abzeichen.lehrling) wuensche.push('lehrling');
  if (erledigt >= ab.ermittler.abSeiten && !z.abzeichen.ermittler) wuensche.push('ermittler');
  if (status(10) === 'erledigt' && !z.abzeichen.meister) wuensche.push('meister');
  const projekte = z.logbuch?.projekte ?? [];
  if (projekte.some((p) => p.eintraege?.length) && !z.abzeichen.ersterEintrag) wuensche.push('ersterEintrag');
  if (projekte.some((p) => p.status === 'fertig') && !z.abzeichen.projektFertig) wuensche.push('projektFertig');
  neu.abzeichen = wuensche;

  if (neu.seiten.length || neu.abzeichen.length) {
    const zeit = new Date().toISOString();
    aendern(() => {
      for (const nr of neu.seiten) seitenDaten(nr).erledigtAm = zeit;
      for (const a of neu.abzeichen) z.abzeichen[a] = zeit;
    });
  }
  return neu;
}

/** Alle erreichten Abzeichen in der Reihenfolge aus allgemein.js. */
export function alleAbzeichen() {
  const a = daten().abzeichen;
  return Object.keys(ALLGEMEIN.abzeichen).filter((k) => a[k]);
}

/** Höchstes erreichtes Abzeichen (für den Ausweis). */
export function hoechstesAbzeichen() {
  const a = daten().abzeichen;
  if (a.meister) return 'meister';
  if (a.ermittler) return 'ermittler';
  if (a.lehrling) return 'lehrling';
  return null;
}
