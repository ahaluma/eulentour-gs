# Eulentour Schule

Ein Übungsplatz für Mathe der Grundschule. Das Kind sitzt in einem Klassenzimmer, Frau Eule ist die Lehrerin, zehn Smileys sind die Mitschüler. Es löst Übungsseiten mit einem Ziffernblock, gibt sie ab, bekommt Hilfen in drei Stufen, eine Korrektur und Noten. Nach zehn Minuten Arbeit ist fünf Minuten Pause, mit Memory und „Doppelt“ auf Zeit. Es gibt Klasse 1 bis 4, ausgerichtet am Hamburger Bildungsplan Mathematik Grundschule; starke Kinder bekommen Sternseiten aus der nächsten Klasse. In Klasse 1 liest Frau Eule die Aufgaben vor.

Es läuft im Browser auf Handy und Tablet, ohne Server, ohne Konto und auch ohne Netz. Die Notenhefte bleiben auf dem Gerät. Geübt wird unter https://ahaluma.github.io/eulentour-gs/.

Für Kinder von 3 bis 6 Jahren gibt es das Spiel mit der Eule: die [Eulentour Vorschule](https://ahaluma.github.io/eulentour-vs/) (Repository `eulentour-vs`). Bis Dezember 2026 waren beide eine Seite unter `/eulentour/`; die Schule übernimmt beim ersten Start die Schulkinder von dort ([Technik](docs/technik.md#übernahme-aus-der-alten-eulentour)).

## Ausprobieren

Die Seite ist statisch. Jeder einfache Webserver im Projektordner reicht:

```sh
python3 -m http.server 8000
# dann http://localhost:8000 öffnen, oder http://localhost:8000/?probe für eine Stunde ohne Anlegen
```

Die Startseite zeigt die Schulkinder des Geräts und „Eltern“; dort legen Eltern Schulkinder an.

## Prüfen

Benötigt Node.js ab Version 22, keine weiteren Pakete.

```sh
npm test
npm run bericht   # wie Frau Eule fünf lernende Kinder über 100 Tage begleitet
```

Läuft bei jedem Pull Request in GitHub Actions.

## Aufbau

```
index.html, sw.js, eulentour.webmanifest, symbol/, schrift/   die Seite, ohne Netz nutzbar
css/          rahmen.css (Startseite, Eltern-Blick), schule.css (Klassenzimmer, Heft)
js/           Rahmen, Startseite, Eltern-Blick, Elternsperre, Daten, Kinder, Speicher
js/schule/    die Schule: Aufgabentypen, Hilfen, Noten, Klasse, Zeit, Klassenzimmer, Pause
js/basis/     Figuren, Stimmen, Sprechen und Bilder, übernommen aus der Vorschule
test/         node --test
scripts/      Simulation eines lernenden Kindes und der Bericht dazu
docs/         Dokumentation
```

## Dokumentation

| Dokument | Worum es geht |
| --- | --- |
| [Schule](docs/schule.md) | Eine Stunde, Zeit und Pausen, Aufgabentypen, Noten, Hilfen, was die Lehrerin auswählt, Klasse 4, Notenheft, Fehlerseite, Daten, weitere Klassen, Code |
| [Eltern](docs/eltern.md) | Startseite, Elternsperre, Schulkinder anlegen, Eltern-Blick, selbst üben, Daten sichern und löschen |
| [Technik](docs/technik.md) | Aufbau, Basis aus der Vorschule, Speicher und Übernahme, ohne Netz, Aussehen, Adresse, Schalter, Tests |
| [Entscheidungen](docs/entscheidungen.md) | Die tragenden Entscheidungen mit Grund |
| [Mitmachen](CONTRIBUTING.md) | Arbeitsweise und Regeln |
| [Änderungen](CHANGELOG.md) | Was sich wann geändert hat |

Der Code ist die einzige Wahrheit; die Dokumente beschreiben ihn und werden mit ihm geändert.
