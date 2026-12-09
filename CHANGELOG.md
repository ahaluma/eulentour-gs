# Änderungen

Was sich für Kinder, Eltern und Mitarbeitende geändert hat, neueste zuerst. Die Seite hat keine Versionsnummern; die Abschnitte folgen den Tagen, an denen Pull Requests in `main` kamen. Bis zur Trennung im Dezember 2026 war die Schule ein Teil der Eulentour; ihre Geschichte steht in der Git-Geschichte dieses Repositorys und im CHANGELOG von `eulentour-vs` bis zu diesem Tag.

## Unveröffentlicht

### Keine Aufgabe zweimal auf einer Seite

- Auf einer Übungsseite steht dieselbe Rechnung nicht mehr zweimal, auch nicht in zwei verschiedenen Kästen (vorher kam etwa „4 · 3“, „die Hälfte von 60“ oder „70 + 20“ ab und zu doppelt). Das gilt für alle Klassen und Themen und auch für die Fehlerseite „Aufgaben von neulich“. Ein Test prüft außerdem, dass jede Frage genau eine Lösung hat.

### Eltern können ein Thema leichter machen

- Im Reiter „Themen“ steht unter den Sternen jedes Themas ein Knopf „leichter“. Er nimmt dem Thema einen Stern, die nächste Seite dazu ist dann leichter. Danach regelt Frau Eule wieder über die Noten: Eine Seite ab 90 % hebt das Thema gleich wieder. Der Reiter „Tipps“ nennt den Knopf bei „Die Aufgaben sind zu schwer“.

### Ein Reiter „Tipps“ hilft Eltern beim Einstellen

- Jedes Kind hat im Eltern-Blick einen neuen Reiter „Tipps“. Er geht von typischen Lagen aus, etwa „Das Kind sagt: Die Aufgaben sind zu schwer“, „zu leicht“, „ein Thema klappt nicht“ oder „die Noten machen traurig“, und sagt je Lage, was Frau Eule schon von selbst tut, was Eltern ändern können (mit einem Knopf zum passenden Reiter) und was sich heute nicht einstellen lässt. Darunter steht, welcher Regler worauf wirkt. Die Sätze passen sich an Klasse und Stand des Kindes an.

### Eltern sagen, welche Themen dran sind

- Im Eltern-Blick hat jedes Kind einen neuen Reiter „Themen“: Je Thema lässt sich „jetzt“, „normal“ oder „warten“ wählen. „Jetzt“ (höchstens drei) kommt als Nächstes; fehlt eine Grundlage, kommt zuerst sie, an der Tafel mit „Grundlage“. „Warten“ kommt noch nicht, Themen, die darauf aufbauen, warten mit. Frau Eule wählt weiter aus, was wackelt, kommt trotzdem zuerst.

### Ein neues Thema beginnt mit einem Beispiel

- Die erste Seite eines Themas, das das Kind noch nie hatte, zeigt vor Aufgabe 1 „So geht das“: eine gelöste Aufgabe mit dem Weg und der Lösung, wie sie sonst in der Korrektur stehen. „Jetzt ich“ führt zur ersten Aufgabe; über „?“ kommt das Kind jederzeit zurück. In Klasse 1 liest Frau Eule das Beispiel vor.
- War die erste Seite nicht sehr gut, kommt dasselbe Thema gleich als nächste normale Seite noch einmal, statt erst nach einigen anderen.

### Stufen statt Ziffernnoten in Klasse 1 und 2

- Ein Kind in Klasse 1 und 2 sieht nach jeder Seite, am Ende der Stunde und im Notenheft keine Ziffer mehr, sondern eine Stufe: „★★★ Super“, „★★★ Sicher“, „★★ Fast“, „★ Weiter üben“ oder „↻ Noch einmal üben“. Frau Eule sagt dazu Sätze ohne Notenwörter.
- Eltern sehen im Notenheft weiter die Ziffer, die Stufe daneben, und können im Profil umstellen („Was das Kind sieht“). Ab Klasse 3 bleibt es bei Noten.

### Rechenwege anderer Länder sind freiwillig

- Die Seiten mit Rechenwegen aus Japan, China, Frankreich, Russland und anderen Ländern kommen nur noch, wenn Eltern sie im Eltern-Blick einschalten („Rechenwege anderer Länder“, im Reiter „Themen“), und je Thema erst, wenn das Kind den Weg von hier sicher kann (★★★). Für alle Kinder, auch die schon angelegten, sind sie zunächst aus.
- Sie zählen nie zur Gesamtnote. Im Notenheft stehen sie nur, wenn sie dran sind oder schon geübt wurden.

### Ein Bericht zeigt, wie Frau Eule lernende Kinder begleitet

- Für Mitarbeitende: `npm run bericht` lässt fünf feste Kinder (stark, normal, schwach, eines mit einem schweren Thema, eines, das immer die erste Seite nimmt) 100 Tage je Klasse üben. Sie werden mit jeder Seite besser, mehr nach Seiten mit Fehlern. Der Bericht zeigt je Thema, wie oft und ab wann es kommt, wo es endet und wie viele Seiten mit 5 oder 6 es gab. Zwei neue Tests: Ein normales Kind bringt in 100 Tagen jedes Thema mindestens auf ★★, ein schwaches bekommt in keiner Woche mehr als ein Drittel Seiten mit 5 oder 6.

### Rechenwege aus anderen Ländern

- Fünf neue Seiten mit Aufgaben, die es schon gibt, auf dem Weg anderer Länder: Minus über die 10 vom Zehner aus wie in Japan und China (Klasse 1), schriftlich subtrahieren durch Ergänzen und Erweitern wie in Frankreich (Klasse 3), Uhrzeiten, wie England, Frankreich, Russland, China und Japan sie sagen (Klasse 3), schriftlich dividieren im Winkel und unter dem Haken mit dem Rest in anderer Schreibweise und schriftlich multiplizieren untereinander (Klasse 4).
- Jede dieser Fragen gibt es in mehreren Formulierungen; Frau Eule wählt jedes Mal eine.

### Der Eltern-Blick erklärt, was das Profil bewirkt

- Im Reiter „Profil“ steht unter jeder Einstellung, was sie genau bewirkt: Das Alter schlägt nur beim Anlegen die Klasse vor, die Klasse bestimmt Themen, Vorlesen und Sternseiten, der Start legt fest, wo jedes Thema beginnt, die Schulzeit, was gezählt wird, Geschlecht und Profilbild wirken nur auf Platz und Stimme.
- Darunter klappt „So wählt Frau Eule die Seiten aus“ auf: die drei Plätze an der Tafel, Notenschlüssel, wann ein Thema auf- und absteigt, was bei einem hakenden Thema passiert, Sternseiten, liegengelassene Seiten und die Tipps im Memory. Die Zahlen kommen aus dem Code, der sie wirklich benutzt.
- „Profil bearbeiten“ sagt dieselben Sätze bei Alter, Geschlecht und Profilbild.

### Memory zählt die Tipps

- Nach dem Memory steht, wie viele Tipps es waren und wie viele davon mehr als nötig (nötig sind zwei je Paar, also 16), dazu der beste Wert bisher. Die Zahl wird mit jedem Spiel gespeichert und steht im Notenheft hinter den letzten Zeiten.

### Frau Eule hilft bei hängenden Themen und stuft gerechter ein

- Hakt ein Thema schon auf einem Stern, übt das Kind abwechselnd die Grundlage dazu aus der Klasse davor, etwa „Plus und Minus bis 100“ für Kopfrechnen. An der Tafel steht dann „Grundlage“.
- Das Niveau richtet sich nach mehreren Seiten: Hinauf geht es auch nach drei Seiten hintereinander mit mindestens 80 %, hinab erst nach zwei schwachen Seiten (unter 40 % sofort) oder nach vier Seiten unter 80 %. Vorher entschied eine einzige Seite, und ein Kind mit sicheren 80 bis 89 % stieg nie auf.

### Frau Eule verteilt die Seiten gerechter

- Wiederholungen kommen gleichmäßig über alle Themen. Vorher kamen an Tagen mit vielen Seiten die Themen vorn im Buch fast doppelt so oft.
- Eine Seite, die das Kind liegen lässt, tauscht Frau Eule nach sechs anderen Seiten aus. Vorher blieb ihr Thema blockiert: Wer immer die erste Seite nahm, sah in Klasse 2 neun Themen nie, darunter das Einmaleins.
- Höchstens etwa die Hälfte der Seiten sind Sternseiten. Wer immer die Sternseite nimmt, übt trotzdem seine eigene Klasse.

### Was im Bildungsplan noch fehlte

- Klasse 1 hat zwei neue Themen: „Lage und Spiegeln“ (links, rechts, darüber, darunter im Plan, eine Figur am Spiegel) und „Daten und Zufall“ (Strichliste, Säulen, sicher, möglich, unmöglich).
- Klasse 2 hat das neue Thema „Lage und Spiegeln“. Dazu kommen gerade und ungerade Zahlen (bei Verdoppeln und Halbieren), Gewichte vergleichen mit der Waage („Längen und Gewichte“) und Zufall mit Kugeln und Würfel („Strichlisten, Diagramme und Zufall“).
- Klasse 4 hat das neue Thema „Spiegeln, Vergrößern, Verkleinern“. Beim schriftlichen Rechnen gilt es ab ★★, Rechenfehler zu finden und zu berichtigen, und bei den Größen kommt der Dezimeter dazu.

### Frau Eule empfiehlt besser

- Neue Themen kommen auch, wenn der Sternplatz schon offen ist: Auf dem normalen Platz wechseln sich Üben oder Wiederholen und Neues ab. Vorher sahen starke Kinder in Klasse 1 und 2 viele Themen ihrer Klasse nie, etwa Einmaleins, Geld und Uhr.
- Ein schwaches Thema kommt höchstens zweimal hintereinander, dann ist etwas anderes dran. Hakt ein Thema richtig (sechs Seiten hintereinander mit 3 oder schlechter), kommt es nur noch jede zweite Seite, die Sternseiten pausieren, und im Eltern-Blick steht ein Hinweis.
- „Bereit für Klasse 3“ ist jetzt erreichbar: Plus und Minus im Kopf aus Klasse 3 kommt auch als Sternseite, und damit Uhr und Zeit.
- Themen der nächsten Klasse beginnen auf dem Sternplatz auf ★ und gehen nur bis ★★★. Vorher begann ein Kind in Klasse 2 Stellenwerte auf ★★★ und stieg bis zu Zahlen bis zur Million.

### Neues Logo

- Das Logo zeigt jetzt Frau Eule im Klassenzimmer: Sie steht vor der Tafel und schreibt mit Kreide 1+2=3. Es gilt für das Symbol im Browser, auf dem Startbildschirm und beim Teilen der Seite.

### Kleine Korrekturen

- Auf einer Übungsseite steht keine Aufgabe mehr zweimal (vorher etwa bei vollen Stunden in Klasse 1 oder kleinen Flächen in Klasse 3).
- Eine Sicherungsdatei mit unbekanntem Profilbild, Alter oder unbekannter Klasse lädt jetzt sauber; die unbekannten Werte fallen weg, statt die Startseite anzuhalten.
- Die Beschreibung für Suchmaschinen und die Dokumentation nennen Klasse 1 bis 4.

### Klasse 1 und Vorlesen

- Klasse 1 ist da, mit 11 Themen bis 20: Zählen, Vergleichen, Zerlegen, Plus und Minus bis 10 und bis 20, Zahlenstrahl, Formen, Muster, Geld, volle Stunden und Rechengeschichten. Viele Aufgaben zeigen ein Zwanzigerfeld mit Plättchen.
- Frau Eule liest in Klasse 1 jede Aufgabe vor. In Klasse 2 gibt es dafür einen Knopf 🔊 vor der Aufgabe.
- Kinder in Klasse 1 bekommen Themen aus Klasse 2 auf den Sternplatz, sobald die passenden Themen sitzen. Mit 6 Jahren schlägt die Schule Klasse 1 vor.

### Klasse 2

- Klasse 2 ist da, mit 13 Themen: Zahlen bis 100, Plus und Minus bis 100, Ergänzen und Platzhalter, Verdoppeln und Halbieren, das Einmaleins, Zahlenstrahl, Geld, die Uhr, Zentimeter und Meter, Formen und Körper, Strichlisten und Diagramme, Zahlenmauern und Muster, Rechengeschichten. Kurze Sätze, alle mit Hilfe 1, Hilfe 2 und Lösung.
- Kinder in Klasse 2 bekommen Themen aus Klasse 3 auf den Sternplatz, sobald die passenden Themen der Klasse 2 auf drei Sternen mit Note 2 oder besser sitzen.
- Mit 7 Jahren schlägt die Schule beim Anlegen Klasse 2 vor.

### Klasse 4

- Klasse 4 ist da, mit 15 Themen: Zahlen bis zur Million, Runden und Überschlagen, Kopfrechnen mit großen Zahlen, schriftlich addieren, subtrahieren, multiplizieren und dividieren, Größen mit Komma, Liter und Tonnen, Zeitspannen, Brüche im Alltag, Umfang, Fläche und Maßstab, Körper, Sachaufgaben mit zwei Schritten, Daten und Chancen, Platzhalter und Tabellen.
- Kinder in Klasse 3 bekommen Themen aus Klasse 4 auf den Sternplatz, sobald die passenden Themen der Klasse 3 auf drei Sternen mit Note 2 oder besser sitzen.
- Eltern wählen Klasse 4 beim Anlegen (mit 9 oder 10 Jahren vorgeschlagen) oder wechseln unter „Profil bearbeiten“.

### Klasse 3: die einfachen und fehlenden Teile

- Acht neue Themen in Klasse 3: Zahlen bis 1000 vergleichen und zählen (mit <, > und = zum Tippen), Plus und Minus Schritt für Schritt, Einmaleins-Reihen, Sachaufgaben mit einem Schritt, Geld in Euro und Cent, Muster und Zuordnungen, Lage, Wege und Figuren im Plan, Zufall mit „sicher, möglich, unmöglich“. Alle mit Hilfe 1, Hilfe 2 und Lösung.
- Beim Anlegen wählen Eltern den Start: Leicht (alles mit einem Stern, zuerst die Grundlagen), Normal oder Stark. Schulkinder von früher bleiben bei Stark.
- Knöpfe zum Wählen stehen genau in der Lücke der Aufgabe.

### Klassen

- Die Schule kennt jetzt Klassen mit eigenen Aufgabentypen. Eltern wählen die Klasse beim Anlegen, das Alter (jetzt 6 bis 10) schlägt sie vor; unter „Profil bearbeiten“ lässt sie sich wechseln. Noten und offene Seiten der alten Klasse bleiben dabei. Das Kind wechselt die Klasse nicht selbst; Eltern, die selbst üben, wählen sie auf ihrem Start.
- Übergang für starke Kinder: Der Sternplatz holt Typen der nächsten Klasse, sobald ihre Vorläufer auf ★★★ mit Note 2 oder besser sitzen. Sitzen alle Sternthemen, schlägt der Eltern-Blick den Wechsel vor.
- Neue Antwortart zum Wählen: Knöpfe wie <, > und = statt Ziffern.
- Das Notenheft nennt die Klasse und zeigt ihre Typen und Seiten.

### Trennung von der Vorschule

- Die Schule ist jetzt eine eigene Seite, die Eulentour Schule, unter https://ahaluma.github.io/eulentour-gs/. Die Vorschule für Kinder von 3 bis 6 ist die [Eulentour Vorschule](https://ahaluma.github.io/eulentour-vs/) im Repository `eulentour-vs`.
- Beim ersten Start übernimmt die Schule alle Schulkinder mit ihren Notenheften und das Notenheft der Eltern aus der alten Eulentour. Der alte Stand bleibt dabei unverändert, damit die Vorschule ihren Teil holen kann.
- Neue Startseite „Eulentour Schule“ vor dem leeren Klassenzimmer, mit den Schulkindern und „Eltern“.
- Neuer Eltern-Blick nur für die Schule: Karten mit Klasse, Stunden und Gesamtnote; je Kind die Reiter Notenheft, Profil und Daten; „Schulkind hinzufügen“ und „Selbst üben“; Hilfe & Infos mit Verweis auf die Vorschule.
- Kein Link „Zur Eule (Vorschule)“ mehr im Klassenzimmer.
- Eigener Speicherschlüssel `eulentour-gs`, eigene Sicherungsdateien (`eulentour-schule-…json`); alte Sicherungen gehen weiter. „Konto löschen“ nimmt auch den Teil der Schule aus dem alten Stand. Der Service Worker räumt nur noch eigene Vorräte weg.
- `?probe` statt `?quer=schule` zum Ausprobieren (das alte geht weiter).
- Aufbau neu: `js/rahmen.js`, `js/startseite.js`, `js/eltern.js` im Wurzelordner von `js/`, was die Schule aus der Vorschule braucht in `js/basis/`. Dokumentation neu: [Schule](docs/schule.md), [Eltern](docs/eltern.md), [Technik](docs/technik.md), [Entscheidungen](docs/entscheidungen.md).
