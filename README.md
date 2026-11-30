# Denkdetektiv – Metakognition: Denken über dein Denken

Eine Web-App für Kinder und Jugendliche von 10 bis 14 Jahren (5.–8. Schulstufe). Agentin Meta begleitet durch 12 Fallakten rund um das Thema „Denken über das eigene Denken“. Danach führen die Kinder ein eigenes Projekt-Logbuch.

Open Educational Resource, lizenziert unter **CC BY-SA 4.0** (siehe `LICENSE`).

> Stand: alle 12 Fallakten und das Projekt-Logbuch sind umgesetzt. Audioaufnahmen folgen.

## Datenschutz

- Keine Anmeldung, kein Konto, keine Datenübertragung, keine Tracker.
- Alle Eingaben bleiben im Browser des Geräts (`localStorage`).
- Am PC mit Chrome oder Edge kann das Kind zusätzlich eine **Logbuch-Datei** an einem selbst gewählten Ort verbinden. Die App speichert dann jede Änderung automatisch dorthin.
- In allen Browsern lässt sich eine **Sicherungsdatei** herunterladen und wieder einlesen (Menüpunkt „💾 Sichern“).
- Die App lädt nichts aus dem Internet nach (keine Schriften, keine Skripte von fremden Servern).

## Texte ändern

Alle Texte stehen im Ordner `js/inhalte/`:

| Datei | Inhalt |
| --- | --- |
| `allgemein.js` | Texte, die auf mehreren Seiten vorkommen (Knöpfe, Abzeichen, Begrüßung) |
| `seite-01.js` … `seite-12.js` | eine Datei pro Fallakte |
| `logbuch.js` | Texte des Projekt-Logbuchs |
| `vorlagen.js` | Projekt-Vorlagen mit ihren Schritten |
| `faktencheck.js` | Aussagen für den Faktencheck (Fallakte 1 und 9) |
| `tipps.js` | Tipps von Agentin Meta im Logbuch (feste Regeln) |
| `index.js` | Liste aller Fallakten |

So geht’s:

1. Datei mit einem einfachen Texteditor öffnen (z. B. Editor/Notepad, TextEdit, VS Code).
2. Nur den Text **zwischen den Anführungszeichen** ändern, z. B. `text: 'Hallo!'`.
3. Ein Apostroph im Text bitte als `’` schreiben, nicht als `'`.
4. `**so**` wird **fett**, `_so_` wird _kursiv_.
5. In `sw.js` die Zahl bei `VERSION` um eins erhöhen, damit Geräte die neue Fassung laden.

Texte mit dem Vermerk `ENTWURF` im Kommentar stammen nicht aus der Inhaltsvorlage und können frei angepasst werden.

## Audio

Vorlese-Aufnahmen kommen als `audio/seite-01.mp3` usw. in den Ordner `audio/`. Fehlt eine Datei, wird der Vorlese-Knopf ausgeblendet.

## Lokal testen

Unter Windows genügt ein Doppelklick auf **„Denkdetektiv starten.bat“** (liegt neben dem App-Ordner, braucht Python). Von Hand geht es so:

Im Projektordner einen kleinen Webserver starten:

```
python -m http.server 8000
```

(je nach Installation auch `python3` oder `py`). Dann im Browser `http://localhost:8000` öffnen. Ein direkter Doppelklick auf `index.html` funktioniert nicht, weil Browser JavaScript-Module nur über einen Webserver laden.

Auf `localhost` holt die App Dateien immer zuerst frisch vom Server, Änderungen sind also nach dem Neuladen sofort sichtbar. Offline funktioniert sie trotzdem.

## Aufbau

```
index.html               Grundgerüst der Seite
manifest.webmanifest     App-Angaben (Name, Icons) für „Zum Startbildschirm hinzufügen“
sw.js                    Service Worker (offline nutzbar)
css/app.css              Gestaltung
js/app.js                Start und Navigation (#/, #/seite/3, #/sicherung, #/logbuch)
js/speicher.js           Speichern, Logbuch-Datei, Sicherung
js/fortschritt.js        Fortschritt und Abzeichen
js/bausteine.js          Agentin Meta, Meldungen, Vorlesen, Notizfeld
js/ansichten/            Übersicht, Fallakte, Sicherungsseite
js/logbuch/              Projekt-Logbuch: Daten, Check-ins, Tipps, Rückfrage, Herzeigen
js/uebungen/             eine Datei pro Übungsformat
js/inhalte/              alle Texte
img/                     selbst erstellte Grafiken (SVG, PNG-Icons)
audio/                   Vorlese-Aufnahmen
```
