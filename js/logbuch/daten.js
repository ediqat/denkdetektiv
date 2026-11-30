/*
  Daten des Projekt-Logbuchs (liegen im selben Speicher wie der Lernpfad).

  logbuch: {
    freigeschaltet: Datum | null,
    projekte: [{
      id, name, was, wieViel, wann (JJJJ-MM-TT), woran, werkzeug,
      vorlage: Kennung aus inhalte/vorlagen.js,
      schritte: [{ id, text, phase, erledigt: Datum | null }],
      runde: laufende Lernrunde (siehe runde.js) | null,
      status: 'aktiv' | 'pause' | 'fertig',
      erstelltAm, terminGefragt,
      eintraege: [{ id, art: 'runde' | 'vorher' | 'zwischen' | 'danach' | 'rueckfrage' | 'abschluss', am, … }],
    }],
    notizen: [{ id, am, text, projektId, quelle }],
  }
*/

import { daten, aendern } from '../speicher.js';

const jetzt = () => new Date().toISOString();
export const neueId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

export function logbuch() {
  const z = daten();
  if (!z.logbuch) z.logbuch = { freigeschaltet: null, projekte: [], notizen: [] };
  z.logbuch.projekte ||= [];
  z.logbuch.notizen ||= [];
  return z.logbuch;
}

export const istFreigeschaltet = () => Boolean(logbuch().freigeschaltet);

export function freischalten() {
  if (istFreigeschaltet()) return;
  aendern(() => { logbuch().freigeschaltet = jetzt(); });
}

export const projekte = () => logbuch().projekte;
export const projekt = (id) => projekte().find((p) => p.id === id);

export function projektAnlegen(felder) {
  const p = {
    id: neueId(),
    name: '', was: '', wieViel: '', wann: '', woran: '', werkzeug: '',
    vorlage: '', schritte: [], runde: null,
    ...felder,
    status: 'aktiv',
    erstelltAm: jetzt(),
    eintraege: [],
  };
  aendern(() => { logbuch().projekte.push(p); });
  return p.id;
}

export function projektAendern(id, teil) {
  aendern(() => { Object.assign(projekt(id), teil); });
}

export function projektLoeschen(id) {
  aendern(() => {
    const lb = logbuch();
    lb.projekte = lb.projekte.filter((p) => p.id !== id);
    lb.notizen = lb.notizen.filter((n) => n.projektId !== id);
  });
}

export function eintragHinzufuegen(id, eintrag) {
  const e = { id: neueId(), am: jetzt(), ...eintrag };
  aendern(() => {
    const p = projekt(id);
    p.eintraege.push(e);
    if (p.status === 'pause') p.status = 'aktiv';
  });
  return e;
}

export const letzterEintrag = (p) => p.eintraege[p.eintraege.length - 1] ?? null;

/** Letztes Mini-Ziel (aus Vorher-Check oder Rückfrage). */
export function letztesMiniZiel(p) {
  for (let i = p.eintraege.length - 1; i >= 0; i--) {
    const e = p.eintraege[i];
    if (e.miniZiel) return e.miniZiel;
  }
  return '';
}

/** Tage seit dem letzten Eintrag (oder seit dem Anlegen). */
export function tageSeit(p) {
  const bezug = letzterEintrag(p)?.am || p.erstelltAm;
  return Math.floor((Date.now() - new Date(bezug).getTime()) / 86400000);
}

/** Termin (Wann?) schon vorbei? */
export function terminVorbei(p) {
  if (!p.wann) return false;
  const ende = new Date(`${p.wann}T23:59:59`);
  return !Number.isNaN(ende.getTime()) && ende.getTime() < Date.now();
}

/** Tage bis zum Termin (negativ = vorbei, null = keiner). */
export function tageBisTermin(p) {
  if (!p.wann) return null;
  const heute = new Date(); heute.setHours(0, 0, 0, 0);
  const t = new Date(`${p.wann}T00:00:00`);
  if (Number.isNaN(t.getTime())) return null;
  return Math.round((t - heute) / 86400000);
}

export const CHECKIN_ARTEN = ['runde', 'vorher', 'zwischen', 'danach'];
export const checkins = (p) => p.eintraege.filter((e) => CHECKIN_ARTEN.includes(e.art));

export function notizHinzufuegen(text, projektId = null, quelle = '') {
  aendern(() => { logbuch().notizen.push({ id: neueId(), am: jetzt(), text, projektId, quelle }); });
}

export function notizLoeschen(id) {
  aendern(() => {
    const lb = logbuch();
    lb.notizen = lb.notizen.filter((n) => n.id !== id);
  });
}

export function datumKurz(iso) {
  try {
    return new Date(iso).toLocaleDateString('de-AT', { weekday: 'short', day: 'numeric', month: 'numeric' });
  } catch {
    return '';
  }
}

export function terminText(wann) {
  try {
    return new Date(`${wann}T12:00:00`).toLocaleDateString('de-AT', { weekday: 'long', day: 'numeric', month: 'numeric' });
  } catch {
    return wann;
  }
}

/* ---------- Schritte eines Projekts ---------- */

export const neuerSchritt = (text, phase = '') => ({ id: neueId(), text, phase, erledigt: null });

export const naechsterSchritt = (p) => (p?.schritte || []).find((s) => !s.erledigt) ?? null;

export function schritteHinzufuegen(id, neue) {
  aendern(() => { const p = projekt(id); p.schritte = [...(p.schritte || []), ...neue]; });
}

export function schrittAbhaken(id, schrittId, an) {
  aendern(() => {
    const s = projekt(id).schritte?.find((x) => x.id === schrittId);
    if (s) s.erledigt = an ? jetzt() : null;
  });
}

export function schrittLoeschen(id, schrittId) {
  aendern(() => { const p = projekt(id); p.schritte = p.schritte.filter((s) => s.id !== schrittId); });
}

/** Gelernte Minuten aus allen Lernrunden (oder nur zu einem Schritt). */
export const lernMinuten = (p, schrittId = null) => p.eintraege
  .filter((e) => e.art === 'runde' && (!schrittId || e.schrittId === schrittId))
  .reduce((n, e) => n + (e.minuten || 0), 0);
