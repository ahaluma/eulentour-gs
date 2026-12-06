# Mitmachen

Der Leitfaden für alle, die an der Schule arbeiten, Menschen wie Claude.

## Arbeitsweise

- **Der Code ist die einzige Wahrheit.** Die Dokumente in `docs/` beschreiben, was gebaut ist. Wer Verhalten ändert, ändert im selben Pull Request das passende Dokument. Pläne gehören in den Pull Request oder ein Issue.
- **Kleine Pull Requests**, je ein Thema. Der Titel sagt in einem deutschen Satz, was sich für das Kind oder die Eltern ändert.
- **`main` ist immer grün** und nutzbar; GitHub Pages zeigt `main`.
- **Eine neue tragende Entscheidung** kommt mit Grund in [docs/entscheidungen.md](docs/entscheidungen.md).
- **Was sich für Nutzer ändert**, kommt in den Abschnitt „Unveröffentlicht“ in [CHANGELOG.md](CHANGELOG.md).

## Sprache im Projekt

Code, Kommentare, Tests, Commits und Dokumente sind auf Deutsch. Bezeichner sind deutsche Wörter ohne Umlaute (`zaehle`, `verbucheSeite`), Texte für Menschen mit Umlauten. Kommentare sagen, warum etwas so ist, nicht was die nächste Zeile tut.

## Regeln für den Code

1. Keine Abhängigkeiten, kein Build. Was im Browser läuft, ist ein ES-Modul, wie es im Repository liegt.
2. Aufgaben, Noten, Hilfen, Klasse und Zeit (`js/schule/*.js` außer `schule.js` und `einstieg.js`) sind rein: kein DOM, kein Speicher; Zeit und Zufall kommen von außen.
3. Der Stand eines Schulkinds (`schule`) ändert sich nur so, dass alte Stände weiter laden. Ändert sich die Form der Gerätedaten, steigt `VERSION` in `js/speicher.js`, und [Technik](docs/technik.md#speicher) beschreibt die neue Form.
4. `js/basis/` sind Kopien aus der Vorschule. Sie dürfen sich ändern; wer dort etwas ändert, prüft Klassenzimmer und Pause im Browser.
5. Wer eine Datei hinzufügt, umbenennt oder entfernt, die der Browser lädt, trägt sie in `DATEIEN` in `sw.js` ein und zählt die Nummer in `VORRAT` hoch (der Vorsatz `eulentour-gs-` bleibt, [Technik](docs/technik.md#ohne-netz)).
6. Jede neue Rechenart bekommt Hilfe 1, Hilfe 2 und Lösung ([Schule](docs/schule.md#hilfen)) und einen Test in `test/schule-hilfen.test.mjs`.

## Prüfliste für jeden Pull Request

- [ ] `npm test` ist grün (läuft auch in GitHub Actions).
- [ ] Ändert sich, welche Seiten Frau Eule wählt, wie das Niveau steigt oder wie Noten entstehen: `npm run bericht` vorher und nachher in der Beschreibung ([Technik](docs/technik.md#bericht)).
- [ ] Im Browser ausprobiert, wenn sich etwas Sichtbares oder Hörbares ändert, auf einem Handy quer und hochkant; bei Bildern ein Bildschirmfoto im Pull Request.
- [ ] Dokumente und CHANGELOG passen zum Code.
- [ ] Neue oder entfernte Dateien stehen in `sw.js`, die Nummer in `VORRAT` ist hochgezählt.
