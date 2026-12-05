# Änderungen

Was sich für Kinder, Eltern und Mitarbeitende geändert hat, neueste zuerst. Die Seite hat keine Versionsnummern; die Abschnitte folgen den Tagen, an denen Pull Requests in `main` kamen. Bis zur Trennung im Dezember 2026 war die Schule ein Teil der Eulentour; ihre Geschichte steht in der Git-Geschichte dieses Repositorys und im CHANGELOG von `eulentour-vs` bis zu diesem Tag.

## Unveröffentlicht

### Trennung von der Vorschule

- Die Schule ist jetzt eine eigene Seite, die Eulentour Schule, unter https://ahaluma.github.io/eulentour-gs/. Die Vorschule für Kinder von 3 bis 6 ist die [Eulentour Vorschule](https://ahaluma.github.io/eulentour-vs/) im Repository `eulentour-vs`.
- Beim ersten Start übernimmt die Schule alle Schulkinder mit ihren Notenheften und das Notenheft der Eltern aus der alten Eulentour. Der alte Stand bleibt dabei unverändert, damit die Vorschule ihren Teil holen kann.
- Neue Startseite „Eulentour Schule“ vor dem leeren Klassenzimmer, mit den Schulkindern und „Eltern“.
- Neuer Eltern-Blick nur für die Schule: Karten mit Klasse, Stunden und Gesamtnote; je Kind die Reiter Notenheft, Profil und Daten; „Schulkind hinzufügen“ und „Selbst üben“; Hilfe & Infos mit Verweis auf die Vorschule.
- Kein Link „Zur Eule (Vorschule)“ mehr im Klassenzimmer.
- Eigener Speicherschlüssel `eulentour-gs`, eigene Sicherungsdateien (`eulentour-schule-…json`); alte Sicherungen gehen weiter. „Konto löschen“ nimmt auch den Teil der Schule aus dem alten Stand. Der Service Worker räumt nur noch eigene Vorräte weg.
- `?probe` statt `?quer=schule` zum Ausprobieren (das alte geht weiter).
- Aufbau neu: `js/rahmen.js`, `js/startseite.js`, `js/eltern.js` im Wurzelordner von `js/`, was die Schule aus der Vorschule braucht in `js/basis/`. Dokumentation neu: [Schule](docs/schule.md), [Eltern](docs/eltern.md), [Technik](docs/technik.md), [Entscheidungen](docs/entscheidungen.md).
