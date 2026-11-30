/* =========================================================
   Speicher: Alles bleibt auf diesem Gerät.
   1. localStorage (Schlüssel mit Versionsnummer, Migration)
   2. navigator.storage.persist() – Bitte an den Browser, nichts zu löschen
   3. Logbuch-Datei (File System Access API, nur Chrome/Edge am PC)
   4. Sicherungsdatei herunterladen / wieder einlesen (alle Browser)
   Jeder Zugriff ist abgesichert: Die App startet auch ohne Speicher.
   ========================================================= */

const SCHLUESSEL = 'denkdetektiv-v1';
const AKTUELLE_VERSION = 1;
const ERINNERUNG_TAGE = 7;

const jetzt = () => new Date().toISOString();

function leererZustand() {
  return {
    version: AKTUELLE_VERSION,
    erstelltAm: jetzt(),
    geaendertAm: jetzt(),
    profil: { name: '', selbstEinschaetzung: null, staerke: '', ausweisAm: null },
    seiten: {},          // "1": { besucht, erledigtAm, uebungen: { <id>: { erledigt, … } } }
    abzeichen: {},       // lehrling: Datum, ermittler: Datum, meister: Datum
    sicherung: { letzteAm: null, dateiName: null, erinnerungVerschobenAm: null },
    einstellungen: { tipps: true },
    logbuch: { freigeschaltet: null, projekte: [], notizen: [] },
  };
}

/** Bringt gespeicherte Daten älterer Versionen auf den aktuellen Stand. */
function migrieren(d) {
  if (!d || typeof d !== 'object') return leererZustand();
  // Hier kommen spätere Umbauten hin, z. B.:
  // if (d.version === 1) { …; d.version = 2; }
  const basis = leererZustand();
  for (const k of Object.keys(basis)) {
    if (d[k] === undefined || d[k] === null) d[k] = basis[k];
    else if (typeof basis[k] === 'object' && !Array.isArray(basis[k])) d[k] = { ...basis[k], ...d[k] };
  }
  d.version = AKTUELLE_VERSION;
  return d;
}

let zustand = leererZustand();
let lokalOk = false;
const beobachter = new Set();

export function laden() {
  try {
    const roh = localStorage.getItem(SCHLUESSEL);
    zustand = migrieren(roh ? JSON.parse(roh) : null);
    lokalOk = true;
  } catch (fehler) {
    console.warn('Speicher nicht lesbar, starte ohne gespeicherte Daten.', fehler);
    zustand = leererZustand();
    lokalOk = false;
  }
  return zustand;
}

export const daten = () => zustand;
export const lokalerSpeicherOk = () => lokalOk;

/** Ändert Daten und speichert sie sofort: aendern(z => { z.profil.name = 'Eule'; }) */
export function aendern(fn) {
  try {
    fn(zustand);
  } finally {
    zustand.geaendertAm = jetzt();
    schreiben();
    melden();
  }
}

/** Ruft fn bei jeder Änderung auf. Gibt eine Funktion zum Abmelden zurück. */
export function beobachten(fn) {
  beobachter.add(fn);
  return () => beobachter.delete(fn);
}

function melden() {
  for (const fn of beobachter) {
    try { fn(zustand); } catch (e) { console.error(e); }
  }
}

function schreiben() {
  try {
    localStorage.setItem(SCHLUESSEL, JSON.stringify(zustand));
    lokalOk = true;
  } catch (fehler) {
    console.warn('Konnte nicht in localStorage speichern.', fehler);
    lokalOk = false;
  }
  dateiSpaeterSchreiben();
}

/** Daten einer Seite (wird bei Bedarf angelegt). */
export function seitenDaten(nr) {
  const k = String(nr);
  if (!zustand.seiten[k]) zustand.seiten[k] = { besucht: null, erledigtAm: null, uebungen: {} };
  if (!zustand.seiten[k].uebungen) zustand.seiten[k].uebungen = {};
  return zustand.seiten[k];
}

/** Gespeicherter Stand einer Übung (oder leeres Objekt). */
export function uebungsDaten(nr, id) {
  return zustand.seiten[String(nr)]?.uebungen?.[id] ?? {};
}

/** Ergänzt den Stand einer Übung. */
export function uebungSpeichern(nr, id, teil) {
  aendern(() => {
    const s = seitenDaten(nr);
    s.uebungen[id] = { ...(s.uebungen[id] || {}), ...teil };
  });
}

/* ---------- Dauerhafter Speicher ---------- */

export async function dauerhaftAnfragen() {
  try {
    if (navigator.storage && navigator.storage.persist) {
      if (await navigator.storage.persisted()) return true;
      return await navigator.storage.persist();
    }
  } catch { /* egal */ }
  return false;
}

export async function istDauerhaft() {
  try {
    return navigator.storage && navigator.storage.persisted ? await navigator.storage.persisted() : false;
  } catch {
    return false;
  }
}

/* ---------- Sicherungsdatei (alle Browser) ---------- */

function alsDateiText() {
  return JSON.stringify({ app: 'denkdetektiv', exportiertAm: jetzt(), daten: zustand }, null, 2);
}

export function sicherungHerunterladen() {
  aendern((z) => { z.sicherung.letzteAm = jetzt(); });
  const blob = new Blob([alsDateiText()], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const tag = new Date().toISOString().slice(0, 10);
  const name = `denkdetektiv-sicherung-${tag}.json`;
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  return name;
}

function ausText(text) {
  let obj;
  try {
    obj = JSON.parse(text);
  } catch {
    throw new Error('Diese Datei kann ich nicht lesen.');
  }
  const d = obj && obj.app === 'denkdetektiv' ? obj.daten : obj;
  if (!d || typeof d !== 'object' || typeof d.seiten !== 'object') {
    throw new Error('Das scheint keine Denkdetektiv-Sicherung zu sein.');
  }
  return migrieren(d);
}

export async function sicherungEinlesen(datei) {
  const neu = ausText(await datei.text());
  zustand = neu;
  schreiben();
  melden();
}

/** Ist eine Erinnerung zum Sichern fällig? */
export function sicherungFaellig() {
  if (dateiStatus === 'verbunden') return false;
  const z = zustand;
  const hatDaten = Boolean(z.profil.ausweisAm) || Object.keys(z.seiten).length > 0;
  if (!hatDaten) return false;
  const bezug = z.sicherung.letzteAm || z.erstelltAm;
  const tage = (Date.now() - new Date(bezug).getTime()) / 86400000;
  const verschoben = z.sicherung.erinnerungVerschobenAm;
  const heuteVerschoben = verschoben && verschoben.slice(0, 10) === jetzt().slice(0, 10);
  return tage >= ERINNERUNG_TAGE && !heuteVerschoben;
}

export function erinnerungVerschieben() {
  aendern((z) => { z.sicherung.erinnerungVerschobenAm = jetzt(); });
}

/* ---------- Logbuch-Datei (File System Access API) ---------- */

let dateiHandle = null;
let dateiStatus = 'keine'; // keine | verbunden | braucht-erlaubnis | verweigert | fehler

// ENTWURF: wenn der Browser den Zugriff ganz ablehnt (nicht nur nachfragen will)
export const DATEI_VERWEIGERT = 'Dieser Browser lässt die App nicht in deine Datei speichern. Öffne die App direkt in Edge oder Chrome (nicht in einem Vorschaufenster eines anderen Programms) oder erlaube den Zugriff in den Website-Einstellungen. Oder lade eine Sicherungsdatei herunter.';

const statusZu = (erlaubnis) => ({ granted: 'verbunden', denied: 'verweigert' }[erlaubnis] || 'braucht-erlaubnis');
let dateiZeit = null;

export const dateiMoeglich = () =>
  typeof window !== 'undefined' && 'showSaveFilePicker' in window && window.isSecureContext && window.self === window.top;
export const dateiInfo = () => ({ status: dateiStatus, name: dateiHandle?.name ?? zustand.sicherung.dateiName, zuletzt: dateiZeit });

function idb(modus, aktion) {
  return new Promise((ok, fehler) => {
    const anfrage = indexedDB.open('denkdetektiv', 1);
    anfrage.onupgradeneeded = () => anfrage.result.createObjectStore('griffe');
    anfrage.onerror = () => fehler(anfrage.error);
    anfrage.onsuccess = () => {
      const db = anfrage.result;
      const tx = db.transaction('griffe', modus);
      const r = aktion(tx.objectStore('griffe'));
      tx.oncomplete = () => { db.close(); ok(r?.result); };
      tx.onerror = () => { db.close(); fehler(tx.error); };
    };
  });
}
const griffLesen = () => idb('readonly', (st) => st.get('logbuch'));
const griffMerken = (g) => idb('readwrite', (st) => st.put(g, 'logbuch'));
const griffVergessen = () => idb('readwrite', (st) => st.delete('logbuch'));

/** Beim Start: gemerkte Datei wieder aufnehmen (Erlaubnis evtl. neu nötig). */
export async function dateiStarten() {
  if (!dateiMoeglich()) return;
  try {
    const g = await griffLesen();
    if (!g) return;
    dateiHandle = g;
    const erlaubnis = await g.queryPermission({ mode: 'readwrite' });
    dateiStatus = statusZu(erlaubnis);
    if (dateiStatus === 'verbunden') await dateiSchreiben();
  } catch (e) {
    console.warn('Logbuch-Datei nicht verfügbar.', e);
    dateiStatus = 'fehler';
  }
  melden();
}

/** Neue Logbuch-Datei anlegen (muss durch einen Klick ausgelöst werden). */
export async function dateiNeuAnlegen() {
  const g = await window.showSaveFilePicker({
    suggestedName: 'denkdetektiv-logbuch.json',
    types: [{ description: 'Denkdetektiv-Logbuch', accept: { 'application/json': ['.json'] } }],
  });
  await dateiUebernehmen(g);
}

/** Vorhandene Logbuch-Datei öffnen: Inhalt wird geladen, danach wird dorthin gespeichert. */
export async function dateiOeffnen() {
  const [g] = await window.showOpenFilePicker({
    types: [{ description: 'Denkdetektiv-Logbuch', accept: { 'application/json': ['.json'] } }],
  });
  const neu = ausText(await (await g.getFile()).text());
  if ((await g.requestPermission({ mode: 'readwrite' })) !== 'granted') {
    throw new Error(DATEI_VERWEIGERT);
  }
  zustand = neu;
  try { localStorage.setItem(SCHLUESSEL, JSON.stringify(zustand)); } catch { /* egal */ }
  await dateiUebernehmen(g);
}

async function dateiUebernehmen(g) {
  dateiHandle = g;
  dateiStatus = 'verbunden';
  try { await griffMerken(g); } catch (e) { console.warn(e); }
  aendern((z) => { z.sicherung.dateiName = g.name; z.sicherung.letzteAm = jetzt(); });
  await dateiSchreiben();
}

/** Nach dem Neustart: Erlaubnis erneut holen (muss durch einen Klick ausgelöst werden). */
export async function dateiWiederVerbinden() {
  if (!dateiHandle) return false;
  try {
    dateiStatus = statusZu(await dateiHandle.requestPermission({ mode: 'readwrite' }));
  } catch (e) {
    if (e?.name !== 'NotAllowedError' && e?.name !== 'SecurityError') throw e;
    dateiStatus = 'verweigert';
  }
  if (dateiStatus === 'verbunden') await dateiSchreiben();
  melden();
  return dateiStatus === 'verbunden';
}

export async function dateiTrennen() {
  dateiHandle = null;
  dateiStatus = 'keine';
  try { await griffVergessen(); } catch { /* egal */ }
  aendern((z) => { z.sicherung.dateiName = null; });
}

async function dateiSchreiben() {
  if (!dateiHandle || dateiStatus !== 'verbunden') return;
  try {
    const w = await dateiHandle.createWritable();
    await w.write(alsDateiText());
    await w.close();
    dateiZeit = jetzt();
    melden();
  } catch (e) {
    console.warn('Konnte nicht in die Logbuch-Datei schreiben.', e);
    dateiStatus = e?.name === 'NotAllowedError' || e?.name === 'SecurityError' ? 'verweigert' : 'fehler';
    melden();
  }
}

let dateiTimer = null;
function dateiSpaeterSchreiben() {
  if (dateiStatus !== 'verbunden') return;
  clearTimeout(dateiTimer);
  dateiTimer = setTimeout(dateiSchreiben, 1000);
}

/* ---------- Alles löschen ---------- */

export async function allesLoeschen() {
  try { localStorage.removeItem(SCHLUESSEL); } catch { /* egal */ }
  try { await griffVergessen(); } catch { /* egal */ }
  dateiHandle = null;
  dateiStatus = 'keine';
  zustand = leererZustand();
  schreiben();
  melden();
}
