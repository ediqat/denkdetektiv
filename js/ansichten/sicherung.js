/*
  Seite „Speichern & Sichern“ (#/sicherung).
  ENTWURF: Die Texte auf dieser Seite stammen nicht aus lernpfad-inhalte.md.
*/

import { h, zeitText, fuellen } from '../dom.js';
import {
  daten, beobachten, lokalerSpeicherOk, istDauerhaft,
  sicherungHerunterladen, sicherungEinlesen,
  dateiMoeglich, dateiInfo, dateiNeuAnlegen, dateiOeffnen, dateiWiederVerbinden, dateiTrennen,
  allesLoeschen, DATEI_VERWEIGERT,
} from '../speicher.js';
import { meldung, metaSagt } from '../bausteine.js';

/** iPad/iPhone im Safari-Tab (nicht vom Home-Bildschirm gestartet)? */
function istIosOhneHomeBildschirm() {
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  return ios && !navigator.standalone && !matchMedia('(display-mode: standalone)').matches;
}

export function sicherungAnzeigen(main) {
  const ort = h('div');
  fuellen(main,
    h('h1', { tabindex: -1 }, 'Speichern & Sichern'),
    metaSagt('Alles, was du hier machst, bleibt auf diesem Gerät. Niemand sonst kann es sehen. Damit nichts verloren geht, kannst du hier eine Sicherung anlegen.'),
    ort,
  );

  const zeichnen = async () => {
    const z = daten();
    const datei = dateiInfo();
    const dauerhaft = await istDauerhaft();

    const punkt = (art) => h('span', { class: `status-punkt ${art}` });

    const verbunden = datei.status === 'verbunden';

    // Ob der Browser die Daten dauerhaft aufhebt, fragt die App beim Start automatisch an.
    const geraet = h('section', { class: 'abschnitt karte' },
      h('h2', {}, 'Auf diesem Gerät'),
      h('p', { class: 'status-zeile' }, punkt(lokalerSpeicherOk() ? 'gut' : 'achtung'),
        lokalerSpeicherOk() ? 'Dein Fortschritt wird im Browser gespeichert.' : 'Der Browser erlaubt gerade kein Speichern. Bitte leg eine Sicherung an.'),
      h('p', { class: 'status-zeile' }, punkt(dauerhaft || verbunden ? 'gut' : 'achtung'),
        dauerhaft ? 'Der Browser hebt deine Daten dauerhaft auf.'
          : verbunden ? 'Der Browser darf seinen Speicher aufräumen. Kein Problem: Deine Logbuch-Datei hat alles.'
            : 'Der Browser darf deine Daten löschen, wenn der Platz knapp wird. Leg darum ab und zu eine Sicherungsdatei an.'),
      istIosOhneHomeBildschirm()
        ? h('p', { class: 'hinweis' },
          'Tipp für iPad und iPhone: Füge die App zum Home-Bildschirm hinzu (Teilen-Symbol, dann „Zum Home-Bildschirm“). ',
          'Sonst löscht Safari deine Daten, wenn du die App etwa eine Woche lang nicht benutzt.')
        : null,
    );

    let dateiTeil;
    if (dateiMoeglich()) {
      dateiTeil = h('section', { class: 'abschnitt karte' },
        h('h2', {}, 'Logbuch-Datei'),
        h('p', {}, 'Wähle einen Ort, z. B. Dokumente oder OneDrive. Ab dann speichert die App jede Änderung automatisch in diese Datei.'),
        h('p', { class: 'status-zeile' }, punkt(verbunden ? 'gut' : datei.status === 'keine' ? '' : 'achtung'),
          verbunden ? `Verbunden mit „${datei.name}“.${datei.zuletzt ? ` Zuletzt gespeichert: ${zeitText(datei.zuletzt)}` : ''}`
            : datei.status === 'braucht-erlaubnis' ? `„${datei.name}“ ist noch verbunden, wartet aber auf dein OK.`
              : datei.status === 'verweigert' ? `Kein Zugriff auf „${datei.name}“.`
              : datei.status === 'fehler' ? 'Die Datei konnte nicht beschrieben werden.'
                : 'Noch keine Datei verbunden.'),
        datei.status === 'braucht-erlaubnis'
          ? h('p', { class: 'hinweis' },
            'Das ist kein Fehler. Aus Sicherheitsgründen fragt der Browser nach jedem Neustart nochmal, ob die App in deine Datei schreiben darf. ',
            'Tipp auf „Wieder verbinden“ und dann im Fenster des Browsers auf „Bearbeitungen zulassen“ (oder „Bei jedem Besuch zulassen“, dann fragt er nicht mehr). ',
            'Bis dahin ist trotzdem alles im Browser gespeichert.')
          : null,
        datei.status === 'verweigert'
          ? h('p', { class: 'hinweis warnung', role: 'alert' }, DATEI_VERWEIGERT, ' Dein Stand ist trotzdem in diesem Browser gespeichert.')
          : null,
        h('div', { class: 'knopfreihe' },
          ['braucht-erlaubnis', 'fehler', 'verweigert'].includes(datei.status)
            ? h('button', { class: 'knopf', type: 'button', onclick: wiederVerbinden }, 'Wieder verbinden')
            : null,
          verbunden ? null : h('button', { class: 'knopf', type: 'button', onclick: versuch(dateiNeuAnlegen, 'Logbuch-Datei angelegt.') }, 'Neue Datei anlegen'),
          verbunden ? null : h('button', { class: 'knopf zweit', type: 'button', onclick: versuch(dateiOeffnen, 'Logbuch-Datei geladen.') }, 'Vorhandene Datei öffnen'),
          datei.status !== 'keine' ? h('button', { class: 'knopf zweit klein', type: 'button', onclick: versuch(dateiTrennen, 'Getrennt.') }, 'Trennen') : null,
        ),
      );
    }

    const eingabe = h('input', {
      type: 'file', accept: '.json,application/json', class: 'nur-sr', id: 'sicherung-datei',
      onchange: async () => {
        const f = eingabe.files?.[0];
        if (!f) return;
        if (!confirm('Die Sicherung ersetzt deinen jetzigen Stand auf diesem Gerät. Weiter?')) { eingabe.value = ''; return; }
        try {
          await sicherungEinlesen(f);
          meldung('Sicherung geladen!');
        } catch (e) {
          meldung(e.message || 'Das hat nicht geklappt.');
        }
        eingabe.value = '';
      },
    });

    const sicherungsInhalt = [
      h('p', {}, verbunden
        ? 'Lade eine Sicherungsdatei herunter und öffne sie auf dem neuen Gerät mit „Sicherung laden“. Am PC mit Edge oder Chrome kannst du dort auch einfach deine Logbuch-Datei öffnen.'
        : 'Lade ab und zu eine Sicherungsdatei herunter. Ich erinnere dich, wenn die letzte länger als 7 Tage her ist.'),
      h('p', { class: 'klein' }, z.sicherung.letzteAm ? `Letzte Sicherung: ${zeitText(z.sicherung.letzteAm)}` : 'Noch keine Sicherung angelegt.'),
      h('div', { class: 'knopfreihe' },
        h('button', { class: 'knopf', type: 'button', onclick: herunterladen }, '⬇ Sicherung herunterladen'),
        h('label', { class: 'knopf zweit', for: 'sicherung-datei', tabindex: 0, onkeydown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); eingabe.click(); } } }, '⬆ Sicherung laden'),
        eingabe,
      ),
      antwortSicherung ? h('p', { class: 'hinweis', role: 'status' }, antwortSicherung) : null,
    ];

    // Mit verbundener Logbuch-Datei ist die Sicherungsdatei nur noch für den Umzug nötig.
    const sicherungsTeil = verbunden
      ? h('section', { class: 'abschnitt' },
        h('details', { class: 'aufklapp', open: Boolean(antwortSicherung) },
          h('summary', {}, 'Auf ein anderes Gerät umziehen'),
          h('div', { class: 'aufklapp-inhalt' }, sicherungsInhalt)))
      : h('section', { class: 'abschnitt karte' }, h('h2', {}, 'Sicherungsdatei'), sicherungsInhalt);

    const loeschen = h('section', { class: 'abschnitt' },
      h('details', { class: 'aufklapp' },
        h('summary', {}, 'Alles löschen und neu anfangen'),
        h('div', { class: 'aufklapp-inhalt' },
          h('p', {}, 'Damit löschst du deinen Ausweis, alle Antworten und Notizen auf diesem Gerät. Eine Logbuch-Datei oder Sicherungsdatei bleibt erhalten.'),
          h('button', {
            class: 'knopf gefahr', type: 'button',
            onclick: async () => {
              if (!confirm('Wirklich alles auf diesem Gerät löschen?')) return;
              await allesLoeschen();
              meldung('Alles gelöscht. Du kannst neu anfangen.');
              location.hash = '#/';
            },
          }, 'Alles löschen'),
        ),
      ),
    );

    fuellen(ort, geraet, dateiTeil, sicherungsTeil, loeschen);
  };

  // Rückmeldungen bleiben in der Karte stehen, bis die Seite verlassen wird.
  let antwortSicherung = '';

  function herunterladen() {
    const name = sicherungHerunterladen();
    antwortSicherung = `✓ Sicherung gespeichert als „${name}“. Du findest sie in deinem Download-Ordner. Heb sie gut auf, z. B. in OneDrive oder auf einem USB-Stick.`;
    meldung('Sicherung heruntergeladen.');
    zeichnen();
  }

  async function wiederVerbinden() {
    try {
      const ok = await dateiWiederVerbinden();
      meldung(ok ? 'Verbunden! Ab jetzt speichere ich wieder in deine Datei.'
        : dateiInfo().status === 'verweigert' ? DATEI_VERWEIGERT : 'Nicht verbunden. Du kannst es jederzeit nochmal versuchen.', ok ? {} : { dauer: 12000 });
    } catch (e) {
      meldung(e?.message || 'Das hat nicht geklappt.');
    }
    zeichnen();
  }

  function versuch(fn, erfolg) {
    return async () => {
      try {
        await fn();
        if (dateiInfo().status === 'verweigert') meldung(DATEI_VERWEIGERT, { dauer: 12000 });
        else meldung(erfolg);
      } catch (e) {
        if (e?.name !== 'AbortError') meldung(e?.message || 'Das hat nicht geklappt.');
      }
      zeichnen();
    };
  }

  zeichnen();
  const ab = beobachten(() => zeichnen());
  return ab;
}
