# Technik

Wie die Seite gebaut ist. Was die Schule tut, steht in [Schule](schule.md), was Eltern sehen in [Eltern](eltern.md).

## In Kürze

- Statisches HTML, CSS und JavaScript als ES-Module, ohne Build-Schritt, ohne Framework, ohne Abhängigkeiten. Node.js ab 22 nur für die Tests.
- Läuft auf jedem statischen Webserver. `index.html` lädt `css/rahmen.css`, `css/schule.css` und `js/los.js`, das `starte()` aus `js/rahmen.js` aufruft.
- Web-App mit `eulentour.webmanifest` (Vollbild) und Service Worker `sw.js` für die Schule ohne Netz.
- Bilder sind SVG, als Text im Code erzeugt. Schriften liegen in `schrift/`. Ton kommt aus der Web Speech API des Geräts.

## Aufbau

```
index.html, sw.js, eulentour.webmanifest, symbol/, schrift/   die Seite, ohne Netz nutzbar
css/rahmen.css   Schrift, Papierknöpfe, Startseite, Tafeln, Formulare, Eltern-Blick, Drehen im Hochformat
css/schule.css   Klassenzimmer, Heft, Ziffernblock, Pause
js/los.js        Einstieg der Seite
js/rahmen.js     der Rahmen: Startseite, Papierknöpfe, Vollbild, Lage, Eltern-Blick, Profil ändern und löschen
js/startseite.js Startseite und „Schulkind hinzufügen“, dazu Bausteine für Formulare
js/eltern.js     Eltern-Blick: Übersicht, Seite eines Kindes, Profil bearbeiten, Hilfe & Infos
js/elterndaten.js  Sicherung, Löschen, Rückfragen
js/elternsperre.js die Rechenaufgabe vor dem Eltern-Blick
js/kinder.js     was ein Schulkind ist (rein)
js/speicher.js   localStorage, Übernahme aus der alten Eulentour, Sicherung als Datei
js/schule/       die Schule selbst (docs/schule.md#code)
js/basis/        Figuren, Stimmen, Sprechen und einige Bilder, übernommen aus der Vorschule (unten)
test/            node --test
docs/            diese Dokumente
```

Der Rahmen hängt ein `div#quer` an die Seite mit dem Hintergrund (`#buehne`, das leere Klassenzimmer), vier Papierknöpfen, der Tafel `#start` und der Seitenleiste `#eltern`. Die Schule zeichnet sich als `#schule` dazu, solange ein Kind im Klassenzimmer ist (`Schule` in `js/schule/schule.js`). Die Schule bekommt vom Rahmen nur, was sie braucht: Wurzel, Stand, Sprecher, Wachhalter, Zufall und `sichere`.

## Basis

`js/basis/` sind Kopien aus der [Eulentour Vorschule](https://ahaluma.github.io/eulentour-vs/) (Repository `eulentour-vs`), Stand der Trennung im Dezember 2026. Die Schule nutzt dieselben Figuren und Stimmen wie die Vorschule; die zehn Smileys sind die Mitschüler, die Eule ist Frau Eule.

| Datei | Wofür die Schule sie braucht | in der Vorschule |
| --- | --- | --- |
| `besetzung.js` | die zwanzig Figuren, wer der Spieler ist | `js/besetzung.js` |
| `figuren.js` | die Figuren als SVG-Text | `js/quer/figuren.js` |
| `stimmen.js` | eine Stimme je Figur | `js/stimmen.js` |
| `sprechen.js` | Sprachausgabe (`Sprecher`) | `js/quer/sprechen.js` |
| `sprache.js`, `sprachgruppe.js` | verbotene Laute, Sprechtempo | `js/sprache.js`, `js/sprachgruppe.js` |
| `bildkarte.js` | die runden Karten von „Doppelt“ in der Pause | `js/quer/bildkarte.js` |
| `hausdinge.js`, `picknickdinge.js`, `tafel.js` | Bilder für Memory und Doppelt | `js/quer/*.js` |
| `wachbleiben.js` | der Bildschirm bleibt während der Stunde an | `js/quer/wachbleiben.js` |
| `werkzeug.js` | Schalter der Adresse, Zufall mit Saat, Takt | `js/quer/werkzeug.js` |

Die Kopien gehören jetzt der Schule und dürfen sich unabhängig ändern. Manche Kommentare darin nennen noch Dateien der Vorschule; sie sind mit „in eulentour-vs“ gekennzeichnet.

## Speicher

### Schlüssel im `localStorage`

| Schlüssel | Inhalt |
| --- | --- |
| `eulentour-gs` | alles, was die Schule liest und schreibt |
| `eulentour-v3` | der gemeinsame Stand der alten Eulentour mit Vorschule und Schule in einer Seite; wird nur einmal gelesen (unten) |

```js
{ version: 1,
  profile: [{ schule }],      // bis zu sechs Schulkinder (js/kinder.js); schule: docs/schule.md#daten
  elternSchule: { … } | null } // Notenheft der Eltern, getrennt von den Kindern
```

Laden verzeiht: Was `lade` nicht versteht, gilt als „kein Stand“. Ohne Speicher (privater Modus) läuft die Schule weiter und merkt sich nichts. Ist der Speicher voll, kürzt `speichere` zuerst die ältesten Seiten zum Nachschauen (`kuerzeHefte`).

Profilbild, Alter und Klasse eines Notenhefts kommen aus dem Speicher oder einer Sicherungsdatei und landen in Bildern und Texten der Seite. `bereinige` (`js/kinder.js`) lässt beim Laden nur bekannte Werte stehen: Ein unbekanntes Bild und ein Alter außerhalb von 6 bis 10 fallen weg, eine unbekannte Klasse wird Klasse 3. So bricht eine veränderte Datei die Startseite nicht.

### Übernahme aus der alten Eulentour

Bis Dezember 2026 lagen Vorschule und Schule in einer Seite unter `ahaluma.github.io/eulentour/` und teilten sich `eulentour-v3`. Der Browser trennt den `localStorage` nach Domain, nicht nach Pfad: `/eulentour/`, `/eulentour-vs/` und `/eulentour-gs/` sehen denselben Speicher. Gibt es `eulentour-gs` noch nicht, liest `lade` einmal `eulentour-v3`, nimmt jedes Schulkind mit seinem Notenheft (ohne seinen Lernstand bei der Eule, der zur Vorschule gehört) und das Notenheft der Eltern, und speichert das gleich unter `eulentour-gs`. Das Geschlecht der Eltern stand früher beim Spielstand der Eulenwelt und zieht ins Notenheft der Eltern mit. `eulentour-v3` bleibt dabei unverändert, damit die Vorschule ihren Teil holen kann. „Konto löschen“ nimmt danach auch den Teil der Schule aus `eulentour-v3` und lässt `eulentour-gs` leer stehen, damit die Übernahme nicht noch einmal läuft.

## Ohne Netz

`sw.js` legt beim ersten Besuch alle Dateien in einen Vorrat (`VORRAT = 'eulentour-gs-<Nummer>'`). Mit Netz kommt jede Datei frisch und erneuert den Vorrat; ohne Netz oder nach drei Sekunden kommt sie aus dem Vorrat. Vorschule und Schule liegen auf derselben Domain und teilen sich den Speicher der Vorräte; darum räumt der Service Worker beim Aktivieren nur Vorräte mit dem Vorsatz `eulentour-gs-` weg. Wer eine Datei hinzufügt oder entfernt, trägt sie in `DATEIEN` ein und zählt die Nummer hoch; `test/ohne-netz.test.mjs` prüft die Liste.

## Aussehen

Die Seite steht quer. Hält jemand das Gerät hochkant, dreht CSS das Klassenzimmer um 90 Grad. Ausgenommen sind der Eltern-Blick, „Schulkind hinzufügen“ und das Heft: Dann trägt der Rahmen die Klasse `hochkant`, und die Seite steht aufrecht (`HOCHKANT` in `js/rahmen.js`). Auf dem Smartphone steht das Heft immer hochkant ([Schule](schule.md#eine-stunde)). Im Vollbild hält `halteLage()` die passende Lage fest.

## Adresse und Suchmaschinen

Die Seite liegt auf GitHub Pages unter `https://ahaluma.github.io/eulentour-gs/`. `index.html` trägt Titel, Beschreibung, kanonische Adresse, Open-Graph-Angaben und strukturierte Daten (`WebApplication`, Grundschule); `sitemap.xml` nennt nur die Startseite. `robots.txt` wirkt erst mit einer eigenen Domain. Zieht die Seite um, ändern sich die Adressen in `index.html`, `robots.txt` und `sitemap.xml` mit.

## Schalter in der Adresse

| Schalter | Wirkung |
| --- | --- |
| `?probe` | eine Stunde zum Ausprobieren; ohne Schulkind mit einem Probestand, der nicht bleibt |
| `?schnell` | alle Wartezeiten auf 3 % |
| `?seed=7` | fester Zufall |
| `?stumm` | ohne Sprachausgabe |
| `?ohnevorrat` | ohne Service Worker |

Mit `?probe` oder `?schnell` hängt der Rahmen als `globalThis.eulentour` an der Seite.

## Tests

`npm test` (Node.js ab 22, keine Pakete) läuft bei jedem Pull Request in GitHub Actions.

| Datei | Was sie prüft |
| --- | --- |
| `test/schule.test.mjs` | Aufgaben, Noten, offene Seiten, Fehlerseite, Klasse, Zeit, Heft, Speichern |
| `test/schule-hilfen.test.mjs` | jede Rechenart mit drei Hilfestufen, typische Fehler |
| `test/kinder.test.mjs` | Schulkinder, eigener Speicher, Übernahme aus der alten Eulentour, Konto löschen, Sicherung |
| `test/elternsperre.test.mjs` | die Rechenaufgabe vor dem Eltern-Blick |
| `test/wachbleiben.test.mjs` | der Bildschirm bleibt an |
| `test/ohne-netz.test.mjs` | Dateiliste des Service Workers, Manifest, eigener Vorsatz der Vorräte |
| `test/empfehlung.test.mjs` | was Frau Eule über viele Tage auswählt, mit Kindern aus `scripts/sim.mjs` |

### Bericht

`npm run bericht` zeigt, wie Frau Eule fünf feste Kinder über 100 Tage je Klasse begleitet (`scripts/bericht.mjs`, Ausgabe in Markdown). Die Kinder lernen: Jedes Thema beginnt bei einem Können je Kind (stark 85 %, normal 65 %, schwach 45 %, „einThema“ 65 % mit einem Thema auf 35 %, „ersteSeite“ 65 % und nimmt immer die erste Seite) und schließt nach jeder Seite einen Teil der Lücke zu 100 %, mehr nach einer Seite mit Fehlern als nach einer glatten. Ein neues Thema beginnt niedriger, wenn seine Grundlagen (`braucht`) noch nicht sicher sind. Die Zahlen stehen in `LERNEN` in `scripts/sim.mjs`; Tests und Bericht teilen dieselbe Simulation. Die Seiten baut ein eigener Zufall, getrennt von der Streuung des Kindes: So ändert ein anderer Bau der Aufgaben nicht, wie es dem Kind ergeht.

Je Klasse steht eine Zeile je Kind (Anteil Seiten mit 5 oder 6, schlechteste Woche, längste Folge desselben Themas, Themen auf ★★★, nie gesehene Themen, Sternseiten) und eine Tabelle je Thema (Seiten, Tag der ersten Seite, Niveau am Ende, Anteil 5 und 6, Seiten bis ★★★). Auswahl mit `npm run bericht -- --klasse 2 --kind schwach --tage 60`, nur die Zeilen je Kind mit `--kurz`. Ein Pull Request, der die Auswahl, das Niveau oder die Noten ändert, zeigt den Bericht vorher und nachher.

Im Browser: `python3 -m http.server 8000` im Projektordner, dann `http://localhost:8000/?probe`.
