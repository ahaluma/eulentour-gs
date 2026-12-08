# Eltern

Was Eltern sehen und einstellen können. Abgeleitet aus `js/rahmen.js`, `js/startseite.js`, `js/eltern.js`, `js/elternprofil.js`, `js/elternrat.js`, `js/elterndaten.js`, `js/elternsperre.js`, `js/kinder.js` und `js/speicher.js`.

## Grundsätze

- **Das Kind sieht davon nichts.** Der Eltern-Blick ist eine Seitenleiste hinter der Karte „Eltern“ und dem Papierknopf mit dem i.
- **Alles bleibt auf dem Gerät.** Es gibt kein Konto auf einem Server. Eltern können eine Sicherung als Datei herunterladen.
- **Für Schulkinder.** Die Schule ist für Kinder der Grundschule, 6 bis 10 Jahre. Für Kinder von 3 bis 6 gibt es die [Eulentour Vorschule](https://ahaluma.github.io/eulentour-vs/); „Hilfe & Infos“ verweist darauf.

## Startseite

Hinter der Startseite steht das leere Klassenzimmer. Davor eine Tafel „Eulentour Schule“ mit „Wer übt heute?“ und je Schulkind einer Karte mit Profilbild, Name und Klasse, daneben eine Karte „Eltern“. Ohne Kind steht dort nur „Eltern“.

- **Ein Schulkind antippen:** Es kommt in sein Klassenzimmer ([Schule](schule.md#start)). Hat es noch kein Profilbild, wählt es zuerst eins.
- **Eltern:** öffnet nach der [Elternsperre](#elternsperre) den Eltern-Blick. Dort wird auch angelegt.

Mit dem Haus geht es von überall zurück zur Startseite, auch mitten in der Stunde; was gelöst ist, ist schon gespeichert. Im Eltern-Blick steht oben „Zur Startseite“, wenn dahinter nicht schon die Startseite liegt.

## Elternsperre

Vor dem Eltern-Blick steht eine geschriebene Rechenaufgabe aus dem kleinen Einmaleins: „Wie viel ist 7 mal 6?“, zwei Zahlen von 3 bis 9 (`js/elternsperre.js`). Schulkinder, die das Einmaleins können, kommen damit hinein; das ist so gewollt, damit die Aufgabe für Eltern schnell bleibt, und im Eltern-Blick gibt es nichts, was ein Kind kaputt machen könnte, ohne dass eine Rückfrage kommt. Die Antwort kommt über einen Ziffernblock oder die Tastatur. Eine falsche Antwort bringt eine neue Aufgabe. Danach bleibt der Eltern-Blick fünf Minuten offen (`OFFEN_MS`).

## Schulkinder

Auf einem Gerät können bis zu sechs Schulkinder üben (`KINDER_MAX` in `js/kinder.js`). Jedes hat sein eigenes Notenheft mit Name, Alter, Geschlecht, Profilbild und Schulzeit pro Tag (`daten.profile[i].schule`, [Schule](schule.md#daten)).

## Anlegen

**Schulkind hinzufügen** in der Übersicht öffnet das Formular:

| Feld | Werte | Wirkung |
| --- | --- | --- |
| Name des Kindes | Pflicht, höchstens 20 Zeichen, Buchstaben, Bindestrich, Leerzeichen | So heißt das Kind in der Klasse und im Notenheft |
| Das Kind ist ein | Mädchen, Junge oder nichts | wie die Stimme des Kindes klingt, wenn es in der Klasse etwas sagt |
| Alter | 6 bis 10 | schlägt beim Anlegen die Klasse vor (6 → 1, 7 → 2, 8 → 3, 9 und 10 → 4), solange die Eltern sie nicht selbst drücken; die Klasse bestimmt die Aufgaben |
| Schulzeit pro Tag | 30 Minuten bis 3 Stunden | so lange darf das Kind am Tag in die Schule |
| Start | Leicht, Normal (Vorschlag), Stark | wo das Kind anfängt: Leicht mit einem Stern überall und den Grundlagen zuerst, Stark mit schweren Seiten von Anfang an ([Start](schule.md#start)); später richtet sich jedes Thema nach den Noten |
| Klasse | 1 bis 4 | [Klassen](schule.md#klassen); in Klasse 1 liest Frau Eule die Aufgaben vor; später unter „Profil bearbeiten“ zu wechseln, Noten und offene Seiten der alten Klasse bleiben |
| Profilbild | eins der neun Tiere | damit sitzt das Kind an seinem Platz; Pflicht |

„Hinzufügen“ geht erst mit Namen und Profilbild. Danach steht das Kind auf der Startseite, und ein Hinweis sagt das.

## Der Eltern-Blick

### Alle Kinder

1. **Schulkinder**: je Kind eine Karte mit Profilbild, Name, Alter und Klasse, darunter wie viele Stunden es geübt hat und die Gesamtnote. Ein Tipp öffnet die Seite des Kindes.
2. **Schulkind hinzufügen** (nur ohne laufende Stunde, höchstens sechs Kinder).
3. **Selbst üben** (nur ohne laufende Stunde), siehe unten.
4. **Hilfe & Infos** zum Aufklappen: Über die Schule, Gut zu wissen, Datenschutz und Sicherung und Konto. Ohne Kind ist „Sicherung und Konto“ offen, weil „Sicherung laden“ dann das Einzige zum Tun ist.

### Die Seite eines Kindes

Oben Profilbild, Name, Alter und Klasse, darunter fünf Reiter. Der gewählte Reiter bleibt, solange es um dasselbe Kind geht.

- **Notenheft**: Gesamtnote, Note (sieht das Kind Stufen, steht die Stufe neben der Ziffer), Niveau und Seiten je Aufgabentyp, der Weg in die nächste Klasse (sitzen alle Sternthemen und gibt es die Klasse, darüber „In Klasse … wechseln“), darüber ein Hinweis, wenn ein Thema hakt (sechs Seiten hintereinander mit 3 oder schlechter, [Schule](schule.md#was-die-lehrerin-auswählt)), die Rekorde der Pause und die korrigierten Seiten zum Aufklappen ([Schule](schule.md#notenheft-und-eltern-blick)).
- **Profil**: Name, Alter, Klasse, Start, Profilbild, Schulzeit, „Was das Kind sieht“ (Stufen oder Noten, Umschalten direkt in der Zeile), Geschlecht und Stunden, unter jedem Wert ein Satz, was er bewirkt ([Was das Profil bewirkt](#was-das-profil-bewirkt)), darunter zum Aufklappen „So wählt Frau Eule die Seiten aus“. Mit „Profil bearbeiten“ (dieselben Felder wie beim Anlegen außer dem Start; gespeichert wird erst mit „Speichern“).
- **Themen**: je Thema der Klasse „jetzt“, „normal“ oder „warten“, darunter die Rechenwege anderer Länder mit ihrem Schalter ([Themen](#themen)).
- **Tipps**: was Eltern in typischen Lagen einstellen können, etwa wenn das Kind sagt, die Aufgaben seien zu schwer ([Tipps](#tipps)).
- **Daten**: Sicherung und, solange das Kind nicht gerade übt, „Notenheft zurücksetzen“ und „Kind entfernen“.

### Was das Profil bewirkt

Die Sätze stehen in `js/elternprofil.js` und nehmen ihre Zahlen aus den Konstanten, die die Schule benutzt (`js/schule/noten.js`, `js/schule/zeit.js`, `js/schule/klassen.js`). Ändert sich dort eine Regel, ändert sich der Text mit; ändert sich die Art der Regel, muss der Satz nachgezogen werden (`test/elternprofil.test.mjs` prüft einige davon).

| Einstellung | Was sie bewirkt |
| --- | --- |
| Name | Startseite, Los-Knopf, Notenheft. Keine Wirkung auf Aufgaben. |
| Alter | Schlägt beim Anlegen die Klasse vor. Sonst keine Wirkung; ein neues Alter unter „Profil bearbeiten“ ändert die Klasse nicht. |
| Klasse | Die Themen der Klasse; Klasse 1 liest jede Aufgabe vor, Klasse 2 hat einen Vorleseknopf; Sternseiten aus der nächsten Klasse (Klasse 4 keine). Ein Wechsel behält Noten, offene Seiten warten. |
| Start | Leicht: alle Themen auf ★, Grundlagen zuerst. Normal: höchstens ★★, Reihenfolge des Buchs. Stark: Startniveau des Buchs, Grundlagen zuletzt. Gilt auch für eine neue Klasse und nach dem Zurücksetzen; nicht änderbar. |
| Profilbild | Platz im Klassenzimmer; ohne Geschlecht auch die Stimme des Kindes. Das Kind kann es selbst ändern. |
| Schulzeit | Höchstgrenze am Tag; Pausen zählen mit, Schlaf des Geräts nicht; 10 Minuten Arbeit, 5 Minuten Pause; neu am nächsten Tag nach der Uhr des Geräts. |
| Was das Kind sieht | Stufen (★★★ Super bis ↻ Noch einmal üben) oder Noten 1 bis 6, in der Korrektur, am Ende der Stunde und im Notenheft des Kindes. Ohne Wahl in Klasse 1 und 2 Stufen, ab Klasse 3 Noten. Gerechnet wird immer mit Noten; Sie sehen beide. |
| Rechenwege anderer Länder (Reiter „Themen“) | Aus, bis Sie sie einschalten, auch für Kinder von früher. Eingeschaltet kommt jedes dieser Themen erst, wenn der Weg von hier auf ★★★ steht; der Satz nennt die Themen der Klasse. Nie in der Gesamtnote. Eine Seite, die schon an der Tafel liegt, bleibt. |
| Geschlecht | Nur die Stimme des Kindes (passende Gerätestimme oder Tonhöhe). |
| Stunden | Zählt Stunden mit drei fertigen Seiten. |

### Themen

Der Reiter „Themen“ (`themenHtml` in `js/elternprofil.js`, gespeichert in `schule.themen`) zeigt jedes Thema der Klasse in der Reihenfolge des Buchs mit Niveau, dem Knopf „leichter“, Note und drei Knöpfen. Frau Eule wählt weiter aus ([Schule](schule.md#was-die-lehrerin-auswählt)); die Knöpfe verschieben nur ihre Reihenfolge.

| Wahl | Was sie bewirkt |
| --- | --- |
| jetzt | Kommt als Neues vor allen anderen Themen und bei der Wiederholung vor „am längsten nicht geübt“. Sitzt eine Grundlage dazu noch nicht, kommt zuerst sie, an der Tafel mit „Grundlage“; die Zeile nennt sie. Höchstens drei Themen gleichzeitig (`JETZT_MAX`), ein viertes weist der Knopf mit einem Hinweis ab. |
| normal | Wie bisher. Ohne Wahl ist jedes Thema „normal“. |
| warten | Kommt nicht, weder neu noch zur Wiederholung. Ist es schon geübt und wackelt, wird es weiter geübt (die Zeile sagt „Wackelt noch“). Themen, die darauf aufbauen, warten mit, solange es nicht sitzt; die Zeile nennt sie. |

**leichter** (`machLeichter` in `js/schule/noten.js`) nimmt einem Thema einen Stern, bis ★; auf ★ ist der Knopf grau. Unberührte offene Seiten des Themas gehen weg, damit die nächste Seite schon leichter ist; angefangene bleiben. Übt das Kind gerade, bleiben alle offenen Seiten, und erst die nächste neue Seite ist leichter. Danach regeln wieder die Noten: Eine Seite ab 90 % hebt das Thema gleich wieder. Ein Hinweis sagt, wo es jetzt steht. Gedacht für „Das ist zu schwer“, wenn die Noten das Thema noch nicht von selbst gesenkt haben.

Was wackelt, kommt weiter zuerst, und ein Thema kommt erst, wenn seine Grundlagen sitzen. Darunter stehen die Rechenwege anderer Länder mit ihrem Schalter (vorher im Profil) und, wenn er an ist, mit denselben Knöpfen.

### Tipps

Der Reiter „Tipps“ (`ratHtml` in `js/elternrat.js`) hilft beim Einstellen. Er geht von dem aus, was Eltern hören, und sagt je Lage in drei kurzen Listen: was Frau Eule schon von selbst tut, was Sie ändern können, und was sich heute nicht einstellen lässt. Hinter jedem Vorschlag steht ein Knopf zum Reiter, in dem man es einstellt, oder zu „Profil bearbeiten“. Die erste Lage ist offen.

| Lage | Vorschläge |
| --- | --- |
| „Die Aufgaben sind zu schwer.“ | Im Notenheft nachsehen, was wackelt (die Zeile nennt bis zu drei Themen); das Thema mit „leichter“ einen Stern senken; neue Themen auf „warten“; die Grundlage auf „jetzt“; eine Klasse zurück (nicht in Klasse 1); Stufen statt Ziffern (nur, wenn das Kind Ziffern sieht); Rechenwege anderer Länder aus (nur, wenn an); gemeinsam eine korrigierte Seite ansehen. Fehlt: den Start nachträglich auf „Leicht“ stellen. |
| „Das ist zu leicht.“ | Neue Themen auf „jetzt“; eine Klasse vor (nicht in Klasse 4); Rechenwege anderer Länder ein (nur, wenn die Klasse welche hat). Fehlt: Niveau von Hand erhöhen, Start nachträglich „Stark“. |
| Ein Thema klappt nicht | Was „hakt“ heißt und welches Thema gerade hakt; korrigierte Seite gemeinsam ansehen; das Thema auf „jetzt“, damit die Grundlage zuerst kommt; „leichter“; „warten“ hilft bei einem wackelnden Thema nicht. |
| In der Schule ist etwas anderes dran | Was dort dran ist, auf „jetzt“, was noch nicht, auf „warten“; bei einer ganzen Klasse die Klasse umstellen. |
| Das Kind ist wegen der Noten traurig | Stufen statt Ziffern; kürzere Schulzeit. |
| Zu lange oder zu kurz | Schulzeit pro Tag. Fehlt: Länge von Arbeit und Pause, Zahl der Aufgaben je Seite. |
| Das Kind liest noch langsam | Was die Klasse vorliest; Ton an, Beispiel „So geht das“. Fehlt ab Klasse 3: ein Vorleseknopf. |

Darunter „Welcher Regler worauf wirkt“: Klasse, Themen „leichter“, „jetzt“ und „warten“, Rechenwege anderer Länder, Schulzeit, Was das Kind sieht, Start und Notenheft zurücksetzen, je mit einem Satz, ob er Stoff, Reihenfolge, Menge oder nur die Anzeige ändert. Was Frau Eule ohne Regler selbst regelt (Niveau steigen und sinken lassen, Auswahl, Sternseiten, Hilfen, Notenschlüssel), steht in einem Satz darunter. Die Zahlen kommen aus `js/schule/noten.js` und `js/schule/zeit.js`; `test/elternrat.test.mjs` prüft einige Sätze und dass jeder Knopf ein Ziel hat.

## Selbst üben

Eltern können die Schule ausprobieren, ohne ein Kind zu berühren: „Selbst üben“ öffnet die „Schule für Eltern“ mit eigenem Notenheft unter `daten.elternSchule`. Es entsteht beim ersten Mal unter dem Namen „Eltern“. Für Eltern gilt keine Schulzeit pro Tag; Stunden, Noten und Rekorde zählen nur für dieses Notenheft.

## Daten

Abgeleitet aus `js/elterndaten.js` und `js/speicher.js`. Alles liegt im `localStorage` des Browsers unter `eulentour-gs` ([Technik](technik.md#speicher)).

- **Dauerhaft speichern:** Der Abschnitt sagt, ob der Browser die Daten dauerhaft behält (`navigator.storage.persisted()`), und bittet auf Knopfdruck darum (`persist()`). Der Browser entscheidet selbst.
- **Sicherung herunterladen:** eine Datei `eulentour-schule-<Namen>-<Datum>.json` mit allen Schulkindern und dem Notenheft der Eltern. Geht auch während einer Stunde.
- **Sicherung laden:** nur ohne laufende Stunde. Sicherungen aus der alten Eulentour gehen auch; darin zählen nur die Schulkinder. Eine Datei ohne Schulkind wird abgelehnt. Vor dem Laden fragt der Eltern-Blick nach, denn die Sicherung ersetzt alles auf dem Gerät.
- **Notenheft zurücksetzen:** Das Kind beginnt mit leerem Notenheft. Name, Alter, Geschlecht, Profilbild und Schulzeit bleiben.
- **Kind entfernen:** löscht ein Kind mit seinem Notenheft. Die anderen bleiben.
- **Konto löschen:** löscht alles, was die Schule im Browser abgelegt hat, auch ihren Teil im alten gemeinsamen Stand `eulentour-v3`. Was dort der Vorschule gehört, bleibt.

Jede Löschung und das Laden fragen einmal in der Seitenleiste nach, mit „Abbrechen“ und einem roten Knopf.
