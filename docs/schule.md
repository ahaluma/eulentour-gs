# Schule

Der Übungsplatz: Mathe üben im Klassenzimmer, mit Frau Eule als Lehrerin, zehn Smileys als Mitschülern, Übungsseiten, Hilfen, Noten und Pausen nach der Uhr. Es gibt Klasse 1 bis 4; starke Kinder bekommen Sternseiten aus der nächsten Klasse. Abgeleitet aus `js/schule/`. Wie Eltern Schulkinder anlegen und begleiten, steht in [Eltern](eltern.md); wie die Seite gebaut ist, in [Technik](technik.md).

## Für wen

Für die Grundschule, Klasse für Klasse; Klasse 1 bis 4 sind da. Die Aufgaben richten sich am [Hamburger Bildungsplan Mathematik Grundschule (2022)](https://epub.sub.uni-hamburg.de/epub/volltexte/2023/144943/pdf/mathematik_gs_2022.pdf) aus, im Zahlenraum der Klasse: bis 20 in Klasse 1, bis 100 in Klasse 2, bis 1000 in Klasse 3 und bis zur Million in Klasse 4. Schwerpunkte sind, was bei starken Kindern oft noch hakt: Aufgaben genau lesen, Zahlenstrahl mit ungewohnter Skala, systematisch alle Möglichkeiten finden.

## Start

- Eltern legen ein Schulkind im Eltern-Blick mit „Schulkind hinzufügen“ an ([Eltern](eltern.md#anlegen)). Ein Tipp auf seine Karte auf der Startseite führt ins Klassenzimmer.
- Der Start zeigt das Klassenzimmer mit dem Profilbild, die Klasse, wie viel Schulzeit heute noch bleibt, „Los geht’s“, „Notenheft“, „Meine Seiten“, „Anderes Bild“ und „Zur Startseite“ (`zeigeSchulStart` in `js/schule/einstieg.js`). Ist die Schulzeit für heute um, ist „Los geht’s“ grau. Die Klasse wechselt das Kind nicht selbst; das machen die Eltern ([Klassen](#klassen)). Nur Eltern, die selbst üben, wählen sie hier, sobald es mehr als eine Klasse gibt.
- **Profilbild:** Jedes Schulkind hat eins, eins der neun Tiere (`SCHUL_FIGUREN` in `js/schule/einstieg.js`; die zehn Smileys sind schon die Mitschüler). Eltern wählen es beim Anlegen und unter „Profil bearbeiten“. Wer noch keins hat, wählt es vor dem ersten Start selbst (`zeigeBildWahl`); ohne Bild geht es nicht in die Schule. Es steht in `schule.figur`.
- **Eltern** können selbst üben: im Eltern-Blick „Selbst üben“, mit eigenem Notenheft (`daten.elternSchule`), das für kein Kind zählt ([Eltern](eltern.md#selbst-üben)).
- **Start:** Eltern wählen beim Anlegen, wo das Kind anfängt (`schule.start`, `STARTS` in `js/schule/noten.js`): „Leicht“ beginnt jeden Typ auf ★ und bringt die Grundlagen zuerst (Vergleichen und Zählen, Schritt für Schritt, Einmaleins-Reihen, Sachaufgaben mit einem Schritt). „Normal“ beginnt höchstens auf ★★. „Stark“ beginnt mit dem Startniveau jedes Typs, die Grundlagen kommen dann zuletzt als Wiederholung. Ein Schulkind von früher, ohne `start`, gilt als stark. Danach richtet sich jeder Typ nach den Noten.
- **Zum Ausprobieren:** `?probe` spielt eine Stunde, ohne Schulkind mit einem Probestand, der nicht gespeichert wird.

## Eine Stunde

1. **Klassenzimmer.** Die zehn Smileys aus der Eulentour Vorschule sitzen an ihren Tischen (`MITSCHUELER` in `js/schule/klasse.js`), gezeichnet mit denselben Figuren (`js/basis/figuren.js`, eine Kopie aus der Vorschule). Jeder hat einen Namen und eine Art, die zu seinem Smiley passt: Fiete (Zauberer) vergisst alles, Ida (Königin) weiß alles, Kerem (Koch) hat Hunger, Lotta (Clown) malt heimlich, Ben (Schlafmütze) ist müde, Malia (Sportlerin) spielt Fußball, Jonte (Smiley mit Sonnenbrille) macht Witze, Yusuf (Pirat) sammelt Karten, Pia (Taucherin) flüstert, Emil (Astronautin) zählt die Minuten. Der Platz des Spielers ist vorn in der Mitte: Dort sitzt das Kind selbst mit seinem Profilbild, Heft und Bleistift vor sich auf dem Tisch.
2. **Tafel.** Die Lehrerin ist die Eule (Frau Eule). Sie geht zur Tafel, schreibt Datum und die offenen Seiten an (bis zu drei, hinter jeder „neu“, „üben“, „★ Klasse 4“ oder „noch einmal“), sagt sie und setzt sich an den Computer. Danach spricht sie nur, wenn es nötig ist, dann streng, aber lustig (`LEHRERIN_SAGT` in `js/schule/klasse.js`): Sie bittet um Ruhe („Ruhe bitte. Ich bin eine Eule. Ich höre sogar eine Maus flüstern.“), beendet Gespräche während der Arbeit, sagt „Jetzt nicht“, wer in der Stille fragt, legt fertige Seiten nach, gibt jeder korrigierten Seite einen kurzen Satz zur Note und sagt Pause, Pausenende, Ende der Schulzeit und Schluss an.
3. **Gemurmel.** Ab und zu sagt ein Mitschüler etwas (drei Sätze je Kind), oder er fragt einen anderen mit einer der drei Fragen, und der antwortet (`plauderei`). Geredet wird nur über Fußballkarten (Ronaldo oder Messi), Bleistifte und Radiergummis. Alles, was in der Klasse gesagt wird, steht in einer Sprechblase und wird vorgelesen: jeder Mitschüler mit der Stimme seines Smileys, Frau Eule mit der Stimme der Eule (`js/stimmen.js`), im Tempo der Sprachgruppe „schule“. Die Sätze kommen nacheinander, eine Blase bleibt, bis ihr Satz gesprochen ist. Der Ton-Knopf oben rechts schaltet das ab. Öffnet das Kind das Heft, hört das Sprechen sofort auf. Jeder Satz macht es lauter, mit der Zeit wird es leiser. Ab der Grenze bittet die Lehrerin um Ruhe, danach ist es 45 Sekunden still (`LAERM`). Beim Lösen ist Ruhe: Solange das Heft offen ist, sagt niemand etwas.
4. **Fragen.** Solange das Heft zu ist, bei der Arbeit und in der Pause, kann das Kind einen Mitschüler antippen und ihm eine von genau drei Fragen stellen (`FRAGEN` in `js/schule/klasse.js`): „Hast du Ronaldo oder Messi?“, „Darf ich bitte deinen Bleistift?“ und „Hast du einen Radiergummi?“. Unter den Seitenknöpfen steht der Hinweis dazu. Danach folgt ein kurzes Gespräch (`GESPRAECHE`): Der Mitschüler antwortet nach seiner Art, das Kind sagt etwas dazu (ohne weitere Frage), der Mitschüler antwortet noch einmal. Bei etwa jeder zweiten Frage mischt sich ein anderes Kind ein (`EINWURF`), und während der Arbeit beendet Frau Eule das Gespräch, streng, aber lustig (`SCHLUSS`); in der Pause nicht. Danach ist es bei der Arbeit 15 Sekunden still (`LAERM.stilleNachGespraechMs`); wer dann fragt, bekommt von Frau Eule ein Nein (`jetztNicht`). Das Gemurmel wartet, solange ein Gespräch läuft. Was das Kind sagt, steht in einer Blase über seinem Platz und wird mit seiner eigenen Stimme vorgelesen: der Stimme seiner Figur, nach dem Geschlecht wie ein Junge oder ein Mädchen (`js/stimmen.js`, wie der Spieler in der Eulenwelt).
5. **Gefragt werden.** Einmal je Stunde, nach der ersten fertigen Seite, fragt jemand das Kind, meist der Sitznachbar, mit einer der drei Fragen. Bei Bleistift und Radiergummi sind „Ja, hier“ und „Nein“ beide in Ordnung; bei den Karten antwortet das Kind „Ronaldo“, „Messi“ oder „Keinen“. Das Kind sagt seine Antwort mit eigener Stimme, der Mitschüler antwortet darauf. Das Spiel merkt sich je Kind die letzte Antwort (`schule.leihen`) und lässt es beim nächsten Mal darauf anspielen. Wer etwas geliehen hat, gibt es am Ende der Stunde zurück.
6. **Drei offene Übungsseiten: normal, Stern, Fehler.** Es liegen bis zu drei Seiten zum Üben offen (`schule.offen`, `PLAETZE` in `js/schule/noten.js`), jede auf ihrem Platz: eine normale Seite aus Klasse 3, eine Sternseite mit Stoff aus Klasse 4 und eine Fehlerseite mit genau den Aufgaben, die zuletzt auch nach drei Abgaben nicht stimmten (siehe [Fehlerseite](#fehlerseite)). Gibt es noch keinen Typ auf Niveau 4, liegt auf dem Sternplatz eine zweite normale Seite. Gibt es nichts nachzuholen, bleibt der Fehlerplatz leer, bis wieder etwas dazukommt. Unter dem eigenen Platz steht für jede ein Knopf (Seite und Thema, eine angefangene mit „angefangen“). Das Kind wählt selbst, welche es macht, und darf zwischendurch wechseln. Eine Seite geht erst weg, wenn sie ganz abgearbeitet ist: Jeder Teil ist richtig, im ersten Versuch oder nach einer Verbesserung, oder hat nach der dritten Abgabe die Lösung. Dann legt Frau Eule sofort eine neue Seite auf denselben Platz (`fuelleSeiten`), schreibt die offenen Seiten an die Tafel und sagt es („Seite 12 ist fertig. Dafür gibt es jetzt Seite 11.“). Eine angefangene Seite bleibt mit allen Antworten, Versuchen, Hilfen und Abgaben gespeichert, über Pause, Stundenende und Schulschluss hinweg, und geht beim nächsten Öffnen genau dort weiter. Eine Stunde ist vorbei, wenn drei Seiten fertig sind oder die Zeit um ist. Im Heft steht immer nur eine Aufgabe, oben springen nummerierte Knöpfe zu jeder Aufgabe, „Nächste Aufgabe“ führt weiter. Oben rechts im Heft führt „Klassenzimmer“ zurück in die Klasse; die Seite bleibt dabei, wie sie ist, und unter dem eigenen Platz lassen sich wieder alle offenen Seiten wählen. Rechts der Ziffernblock (eine echte Tastatur geht auch); Vollbild und Eltern-Blick liegen in der Schule oben rechts. Ein Antwortfeld nimmt bis zu sieben Ziffern (`MAX_ZIFFERN` in `js/schule/schule.js`), genug für die Zahlen bis 1 000 000 auf den Sternseiten. Das grüne Häkchen (✓) unten rechts am Ziffernblock bestätigt eine Antwort und springt zum nächsten Feld; ob sie stimmt, sagt es nicht. Bis zum Abgeben lässt sich jede Antwort ändern. Sind alle Felder ausgefüllt, kommt „Abgeben“, dann die Korrektur, siehe [Hilfen](#hilfen). Sind alle Teile erledigt, kommt „Fertig“.

   **Auf dem Smartphone steht das Heft immer hochkant** (`#quer.hochkant` in `css/schule.css`): oben das Blatt über die ganze Breite, darunter Flüstern und Ziffernblock, gut mit dem Daumen zu erreichen; das Klassenzimmer ist so lange weg. Hält das Kind das Telefon quer (Höhe bis 520 Pixel), dreht sich das Heft um 90 Grad zurück, sodass es zum Rechnen das Telefon hochkant nimmt. Das Klassenzimmer bleibt quer, Tablets bleiben, wie sie sind. Lange Zahlwörter wie „einhundertneunundsiebzigtausenddreiundvierzig“ trennen an tausend, hundert und „und“ (`zahlwortHtml` in `js/schule/heftansicht.js`), statt unter das Antwortfeld zu laufen. Eine Lücke ist nur ein „?“ für sich; ein Fragezeichen am Satzende bleibt Satzzeichen.
7. **Wertung.** Punkte je Aufgabe am Rand, unten Punkte, Note und ein kurzer Satz der Lehrerin.
8. **Pause.** Siehe [Zeit und Pausen](#zeit-und-pausen). In der Pause spielt das Kind, wenn es will, ein Spiel allein auf Zeit: Memory (8 Paare) oder Doppelt (10 Runden, genau ein Bild auf beiden Karten, jeder falsche Tipp kostet 2 Sekunden; die Karten sind so groß wie möglich, und die Bilder liegen wie bei „Gleiches Bild finden“, `js/quer/bildkarte.js`). Bestzeit, die letzten 20 Zeiten und Fehler werden gespeichert. Beim Memory zählt das Spiel außerdem jeden Tipp auf eine Karte und vergleicht mit dem Minimum von zwei Tipps je Paar (16 bei 8 Paaren, `mehrTipps` in `js/schule/spiele.js`): Nach dem Spiel steht etwa „40 Tipps, 24 mehr als nötig (mindestens 16)“ und der beste Wert bisher, im Notenheft steht die Zahl in Klammern hinter den letzten Zeiten.
9. **Schluss.** Die Lehrerin verabschiedet sich, die Noten der Stunde stehen auf einer Karte, dazu „Notenheft“ und „Noch eine Stunde“. Ist die Schulzeit für heute um, steht dort „Schulzeit für heute um“ und nur „Notenheft“.

## Zeit und Pausen

`js/schule/zeit.js` zählt, wie lange das Kind heute in der Schule war (`schule.zeit = { tag, ms }`, an einem neuen Tag wieder null). Gezählt wird, solange eine Stunde läuft; zwischen zwei Takten der Uhr höchstens fünf Sekunden, damit ein schlafendes Gerät nicht mitzählt.

- **Pausen nach der Uhr:** Nach zehn Minuten Arbeit kommen fünf Minuten Pause, immer wieder: Pause ist in Minute 10 bis 15, 25 bis 30, 40 bis 45 und so weiter (`istPause`). Es klingelt, Frau Eule sagt es, und das Heft geht zu; was darin steht, bleibt. Das Kind entscheidet selbst, wo und wie es die Pause verbringt: weiter üben („Weiter üben“ öffnet das Heft wieder, sonst der Knopf unter dem eigenen Platz), Memory oder Doppelt spielen, so oft es will, oder im Klassenzimmer bleiben und die anderen etwas fragen (kein „Ruhe bitte“, mehr Gemurmel). Oben links steht „Pause in 7 Min.“ oder „Pause: noch 3:12“ mit „Weiter üben“ und „Spielen“. Ist die Pause um, geht das Heft wieder auf; ein Spiel, das gerade läuft, darf zu Ende gespielt werden.
- **Schulzeit pro Tag:** Eltern stellen sie beim Anlegen und unter „Profil bearbeiten“ ein, 30 Minuten bis 3 Stunden (`SCHULZEIT`, Vorschlag 1 Stunde, `schule.proTag`). Ist sie um, sagt es Frau Eule; eine angefangene Seite darf noch fertig werden, dann ist für heute Schluss. Eltern in der Schule haben keine Grenze, die Pausen gelten auch für sie.

## Aufgabentypen

`js/schule/aufgaben.js` baut jede Seite neu aus dem Zufall. Eine Seite hat einen Typ und ein Niveau (ein bis drei Sterne, bei vier Typen ein viertes, siehe [Übergang zu Klasse 4](#übergang-in-die-nächste-klasse)) und bis zu fünf Aufgaben mit mehreren Teilen. „Start“ ist das Niveau eines neuen Schulkinds, „Braucht“ die Grundlagen, die sitzen müssen, bevor der Typ neu dazukommt (`TYPEN[t].start` und `TYPEN[t].braucht`).

| Typ | Inhalt | Start | Braucht |
| --- | --- | --- | --- |
| Stellenwerte und Bündeln | Zahl aus H, Z, E, auch gebündelt (16H 4Z 21E) und durcheinander; Umrechnen; Zahlwörter; wie viele Zehner insgesamt | ★★★ | – |
| Rechnen mit Zehnern, Hundertern, Tausendern | volle Zehner, Hunderter und Tausender plus, minus, ergänzen, Lücken, mal und geteilt (3 · 200, 800 : 4, 700 : 100), dazu ein Päckchen 3 + 4, 30 + 40, 300 + 400; ★ nur Zehner bis 100, ★★ Hunderter bis 1000 (dazu 80 + 50), ★★★ Tausender bis 10 000 (dazu 700 + 500). Hilfen rechnen in Einheiten („4 Hunderter − 2 Hunderter“), mit Bild | ★ | – |
| Nachbarn, Runden, Mitte | Vorgänger, Nachfolger, Nachbarzehner und -hunderter, Runden, Mitte; auf drei Sternen gemischt, damit man genau liest | ★★★ | Stellenwerte |
| Zahlenstrahl | Ausschnitt mit 20 Strichen, Schrittgröße 1 bis 50, Pfeile ablesen; Schrittgröße bestimmen | ★★ | Stellenwerte |
| Plus und Minus im Kopf | bis 1000, Ergänzen, Platzhalter, geschickt rechnen | ★★ | Stellenwerte, Zehner/Hunderter/Tausender |
| Schriftlich addieren | zwei oder drei Zahlen untereinander, mit Übertrag; Überschlag | ★★ | Kopfrechnen |
| Schriftlich subtrahieren | Abziehen mit Entbündeln (Tauschen): ★ ohne Tauschen, ★★ einmal, ★★★ zweimal, auch über die Null (503 − 248) und 1000 − …; Überschlag | ★ | Kopfrechnen, schriftlich addieren |
| Mal und Geteilt | Einmaleins, Platzhalter, Teilen mit Rest, Zehnereinmaleins, zerlegen | ★★ | – |
| Mal und Geteilt mit großen Zahlen | halbschriftlich: 37 · 6 als 30 · 6 + 7 · 6 (Malkreuz), 72 : 4 als 40 : 4 + 32 : 4; ★★★ auch dreistellig (243 · 4, 894 : 6); Sachaufgaben und Platzhalter | ★ | Einmaleins, Kopfrechnen |
| Zahlenrätsel | Bedingungen an H, Z, E („doppelt so viele Zehner“), Zahl denken, Ziffernkarten | ★★ | Stellenwerte, Einmaleins |
| Alle Möglichkeiten finden | Ziffernkarten, Plättchen in der Stellentafel, ein Plättchen wegnehmen | ★★ | Stellenwerte |
| Sachaufgaben | Geld in Cent, Längen in Zentimetern, Teilen in Gruppen; ab drei Sternen mit einer Angabe zu viel | ★★ | Kopfrechnen, Einmaleins |
| Uhr und Zeit | Uhr lesen (★ Viertelstunden, ★★ Fünfminuten, ★★★ jede Minute nach halb), Ende einer Zeitspanne, Dauer in Minuten, h, min und s umrechnen, Kalender (Wochen, Monatstage, Datum über das Monatsende) | ★ | Einmaleins, Kopfrechnen |
| Zahlenmauern und Vergleichen | Zahlenmauern mit drei oder vier Reihen (★★ und ★★★ auch nach unten rechnen), Rechendreiecke (★★★ innen alles gesucht), größte, kleinste und zweite Zahl beim Ordnen | ★ | Kopfrechnen |
| Diagramme und Zufall | Säulendiagramm lesen (★★ ein Kästchen sind 2 Kinder), Tabelle, „wie viele mehr“, Kugeln im Sack: wie viele ziehen, damit es sicher passt | ★ | Kopfrechnen |
| Symmetrie und Flächen | Figur an der Spiegelachse ergänzen (Kästchen zählen, Spalte des Spiegelbilds), Spiegelachsen von Formen, Fläche und Rand in Kästchen (★★★ L-Form) | ★ | Einmaleins |
| Würfel und Körper | Bauplan und Würfelgebäude (★★ wie viele fehlen zum Quader, ★★★ nur das Bild), Würfelnetz falten (gegenüber), Ecken, Kanten und Flächen von Würfel, Quader, Pyramide und Prisma, Augen eines Spielwürfels | ★ | Kopfrechnen |
| Gewicht und Länge | g und kg, mm, cm, m und km umrechnen, auch gemischt (2 kg 450 g); Äpfel im Korb, Runden auf dem Sportplatz | ★ | Stellenwerte, Einmaleins |
| Zahlen bis 1000 vergleichen und zählen | <, > und = mit Knöpfen (★★ vertauschte Ziffern wie 472 und 427, ★★★ links eine Rechnung), in Schritten weiterzählen, Nachbarn im Tausenderbuch (darüber, darunter, links, rechts), kleinste und größte Zahl | ★ | – |
| Plus und Minus Schritt für Schritt | halbschriftlich: erst die Hunderter, dann „dann + 30“, „dann + 4“, zuletzt das Ergebnis; ★ ohne Übergang, ★★ Übergang bei den Einern, ★★★ auch bei den Zehnern; Ergänzen bis zum vollen Hunderter | ★ | – |
| Einmaleins-Reihen | Kernaufgaben (2, 5, 10 mal), Tauschaufgaben (7 · 3 = 3 · ?), Umkehraufgaben, ★★ Nachbaraufgaben (von 5 · 7 zu 6 · 7), ★★★ Verdoppeln | ★ | – |
| Sachaufgaben mit einem Schritt | kurz, eine Rechnung, keine Angabe zu viel: dazu, weg, je Reihe, gerecht verteilt; ★★★ mit Zehnern | ★ | – |
| Geld: Euro und Cent | Euro und Cent umrechnen, ★★ Kommaschreibweise (3,45 €), Einkaufen und Rückgeld in Euro und Cent (zwei Felder), Münzen wechseln | ★ | Stellenwerte |
| Muster und Zuordnungen | Zahlenfolgen (★ gleiche Schritte, ★★ wachsende Schritte, ★★★ zwei Regeln im Wechsel, Verdoppeln), Preistabelle (★★★ erst den Preis für eins finden), wachsende Plättchenfiguren | ★ | – |
| Lage, Wege und Figuren | Wege im Plan mit nummerierten Feldern (je Stern ein Zug mehr), Nachbarfelder, Ecken, Seiten und ★★ rechte Winkel von Dreieck, Quadrat, Rechteck, Sechseck und Raute | ★ | – |
| Zufall: sicher, möglich, unmöglich | Kugeln im Sack und Spielwürfel mit Knöpfen „sicher“, „möglich“, „unmöglich“, ★★ welche Farbe eher, ★★★ wie viele herausnehmen, damit es sicher wird | ★ | – |

Die letzten acht Typen sind dazugekommen, weil Klasse 3 zuerst für ein starkes Kind gebaut war. Die ersten vier sind die Grundlagen (`einfach: true`, `js/schule/einfach.js`), die anderen vier Themen des Bildungsplans, die noch fehlten (`js/schule/weitere.js`). Die Hilfen stehen in `hilfen-einfach.js` und `hilfen-weitere.js`, das Bild des Plans in `raumbilder.js` (`plan`).

## Noten

- **Je Seite:** nach Punkten. Ab 95 % eine 1, ab 80 % eine 2, ab 65 % eine 3, ab 50 % eine 4, ab 25 % eine 5, sonst eine 6 (`SCHLUESSEL` in `js/schule/noten.js`).
- **Je Aufgabentyp:** Durchschnitt der letzten fünf Seiten dieses Typs, eine Stelle nach dem Komma.
- **Gesamt:** Durchschnitt der Typen, sodass jeder Typ gleich zählt.
- **Was das Kind sieht:** In Klasse 1 und 2 Stufen statt Ziffern (`anzeigeVon`, `bewertung` in `js/schule/noten.js`): 1 „★★★ Super“, 2 „★★★ Sicher“, 3 „★★ Fast“, 4 „★ Weiter üben“, 5 und 6 „↻ Noch einmal üben“; ein Schnitt wird dafür gerundet. Ab Klasse 3 Noten. Eltern können es im Profil umstellen (`schule.anzeige`: `'stufen'` oder `'noten'`; fehlt das Feld, gilt die Klasse). Das gilt für die Korrektur einer Seite (große Stufe statt großer Ziffer, Frau Eule sagt dazu Sätze ohne Notenwörter, `korrekturStufen` in `js/schule/klasse.js`), die Karte am Ende der Stunde, das Notenheft des Kindes und „Meine Seiten“. Gerechnet wird immer mit Noten; Niveau und Auswahl ändern sich nicht. Im Eltern-Blick steht die Ziffer und bei Stufen die Stufe daneben (`notenheftHtml(schule, { fuerEltern: true })`).
- **Je Teil nach Versuchen:** richtig im 1. Versuch 1 Punkt, im 2. ½, im 3. ¼, nach der Lösung 0 (`PUNKTE` in `js/schule/hilfen.js`). Bei „Alle Möglichkeiten“ zählt jede Zahl der Liste einen Punkt, mal derselbe Faktor.

## Hilfen

Wie bei einer Klassenarbeit wird erst nach dem Abgeben geprüft. Beim Lösen sieht das Kind kein Richtig und kein Falsch, auch die Aufgabenknöpfe oben werden nur blau, nicht grün. Nach dem Abgeben kommt die Korrektur: Jede Antwort wird grün und fest oder rot durchgestrichen, und das Heft springt zur ersten Aufgabe mit etwas Rotem. Die abgegebene Antwort ist der 1. Versuch.

**Richtig:** Neben „Richtig.“ stehen die Knöpfe „Hilfe 1“ und „Hilfe 2“. Beide lassen sich sofort und in beliebiger Reihenfolge aufklappen (Hilfe 2 mit Bild, wo es eins gibt).

**Falsch:** Unter der roten Antwort steht Hilfe 1. Das Kind verbessert, bestätigt mit dem Häkchen und gibt noch einmal ab („Nochmal abgeben (2. Mal)“). Ist die Antwort wieder rot, kommt Hilfe 2 und eine dritte Abgabe. Insgesamt wird dreimal abgegeben; ist es dann noch rot, steht die Lösung, und der Teil ist nur noch zum Ansehen. Geprüft werden bei jeder Abgabe nur die Teile, die noch nicht grün sind.

1. Nach der 1. Abgabe mit Fehler steht unter der Aufgabe **Hilfe 1**: der Weg, ohne Ergebnis. Erkennt das Spiel einen typischen Fehler, steht davor ein gezielter Satz, etwa „Lies nochmal: Gefragt ist der Nachbarzehner, nicht der Nachbarhunderter“, „Übertrag vergessen?“ oder „Fast. Du liegst um eins daneben“.
2. Nach der 2. kommt **Hilfe 2**: der erste Schritt mit den echten Zahlen der Aufgabe, der letzte bleibt offen. Dazu, wo Zahlen allein nicht reichen, ein Bild.
3. Nach der 3. steht die **Lösung**: der kurze Rechenweg in einer Zeile, am Ende das Ergebnis. Der Teil ist dann erledigt.

Die Texte stehen nicht bei jeder Aufgabe, sondern je Rechenart (gut 100, `HILFEN` in `js/schule/hilfen.js`). Jeder Teil einer Aufgabe trägt in `teil.hilfe` seine Rechenart und seine Zahlen, die Vorlagen setzen sie ein. Effizient und knapp: kein Lob, kein Gerede, nur Mathematik.

Die Bilder (`js/schule/hilfbilder.js`): Hunderterplatten, Zehnerstangen und Einerwürfel für Stellenwerte und Bündeln, ein kurzer Zahlenstrahl für Nachbarn, Runden und Mitte, der Zahlenstrahl der Aufgabe mit gezählten Schritten, der Rechenstrich mit Sprüngen für Plus, Minus und Ergänzen, die Stellentafel mit rotem Übertrag für schriftliches Rechnen, ein Punktefeld für Mal und Geteilt (der Rest rot daneben), Plättchen in der Stellentafel für „Alle Möglichkeiten“. Vor der Lösung steht am letzten Schritt „?“.

Tests (`test/schule-hilfen.test.mjs`): Jede Rechenart hat alle drei Stufen, Hilfe 1 nennt nie das Ergebnis, die Lösung endet mit ihm, typische Fehler werden erkannt.

## Was die Lehrerin auswählt

Die Seiten werden zur Laufzeit erzeugt, nicht fest vorgegeben: Die Lehrerin wählt den Typ aus den Noten des Kindes, dann baut `baueSeite` in `js/schule/aufgaben.js` die Aufgaben mit Zufallszahlen neu. Sobald eine Seite offen liegt, ist sie mit ihren Aufgaben gespeichert und bleibt gleich, bis sie fertig ist.

- **Keine Frage zweimal auf einer Seite:** Bei kleinen Zahlenräumen (kleines Einmaleins, volle Zehner, Halbieren, Uhr) träfe der Zufall sonst ab und zu dieselbe Rechnung zweimal, auch in zwei verschiedenen Kästen, etwa „4 · 3“ oben und unten. `ohneDoppelte` in `js/schule/bausteine.js` baut die Seite dann neu, bis keine Aufgabe und keine Frage doppelt dasteht (`hatDoppelte`). Gleich ist eine Frage, wenn Text, Einheit und die Zahlen dahinter (`hilfe`) gleich sind (`frageSchluessel`); „Pfeil A“ an zwei verschiedenen Zahlenstrahlen oder „Wie viele Ecken?“ bei zwei Formen sind verschiedene Fragen. Ein Test prüft alle Typen aller Klassen auf allen Niveaus: keine doppelte Frage, in einem Kasten keine zwei gleichen Zeilen, bei Knöpfen genau ein richtiger, bei „alle finden“ keine Lösung doppelt.

`planeSeiten` in `js/schule/noten.js` wählt die zwei besten Typen in der besten Reihenfolge: erst üben, dann Neues. Für den normalen Platz nimmt `planeNaechste` davon einen, der nicht schon offen liegt und keine Sternseite ist; passt keiner, den am längsten nicht geübten erlaubten Typ. Für den Sternplatz nimmt `planeStern` einen Typ auf Niveau 4 oder einen der nächsten Klasse: was dort wackelt zuerst, sonst den am längsten nicht geübten.

- **Eltern steuern Themen** (`schule.themen`, `themaVon`, `planbareTypen`, `setzeThema` in `js/schule/noten.js`, [Eltern](eltern.md#themen)): Ein Thema auf „jetzt“ geht in `planeSeiten` beim Neuen und beim Wiederholen vor; fehlt ihm eine Grundlage (`fehlendeGrundlagen`), kommt zuerst sie, mit `grundlage` an der Seite, an der Tafel „Grundlage“. Ein Thema auf „warten“ fehlt in `planbareTypen`, außer es ist geübt und wackelt; was darauf aufbaut, wird dann nie bereit. `planbareTypen` gilt für die normale Seite, Niveau 4 auf dem Sternplatz und hängende Themen. Mit „leichter“ (`machLeichter`) senken Eltern das Niveau eines Themas um eins; unberührte offene Seiten dazu gehen weg (außer in der laufenden Stunde), danach regelt `verbucheSeite` wie immer.
- **Neues einführen:** Die erste Seite eines Themas, das das Kind noch nie hatte, bringt ein gelöstes Beispiel mit (`seite.beispiel` aus `baueTypSeite`): eine Aufgabe desselben Typs und Niveaus mit eigenen Zahlen. Im Heft steht es vor Aufgabe 1 als „So geht das“ (Knopf „?“ vor der 1): die Aufgabe mit eingetragenen Antworten, darunter Hilfe 2 („So rechnest du:“) und die Lösung aus denselben Vorlagen wie in der Korrektur, mit Bild, wo es eins gibt (`beispielHtml` in `js/schule/heftansicht.js`). Kein Antwortfeld, keine Punkte; „Jetzt ich“ führt zu Aufgabe 1. In Klasse 1 liest Frau Eule das Beispiel mit der Lösung vor, in Klasse 2 auf Knopfdruck. Eine angefangene Seite öffnet ohne Beispiel, es bleibt über den Knopf „?“ erreichbar. War diese erste Seite nicht sehr gut (Note 2 oder schlechter), ist dasselbe Thema die nächste normale Seite, bis es zwei Seiten hat (`EINSTIEG`), auch gegen das Abwechseln.
- **Abwechseln:** War die letzte normale Seite nicht neu (Üben oder Wiederholen), kommt auf dem normalen Platz zuerst Neues, wenn es welches gibt; nach einer neuen Seite wieder Üben oder Wiederholen. So kommen alle Themen der Klasse dran, auch wenn der Sternplatz schon Stoff der nächsten Klasse trägt und nur ein normaler Platz bleibt.
- **Höchstens zweimal hintereinander** kommt derselbe Typ auf eine normale Seite (`FOLGE_MAX`), auch wenn er wackelt. Danach ist ein anderer dran, so blockiert ein schwaches Thema nicht alle anderen.
- **Am längsten nicht geübt** zählt nach der Reihenfolge der fertigen Seiten (`reihe` in `typStand`), nicht nach dem Tag: An einem Tag werden viele Seiten fertig, und sonst gewönne immer der Typ, der im Buch vorn steht.
- **Liegengelassene Seiten:** Eine Seite, die niemand angefangen hat, während sechs andere fertig wurden (`LIEGT_MAX`), tauscht Frau Eule aus (`raeumeLiegengebliebene`). Auf ihren Platz kommt ein anderer Typ, ihr eigener ist dann für den anderen Platz frei. Sonst bliebe ihr Thema belegt, solange das Kind sie liegen lässt, etwa wenn es immer aufs Heft tippt und damit die erste Seite nimmt, und was darauf aufbaut, käme nie. Angefangene Seiten und die Fehlerseite bleiben.
- **Sternplatz im Gleichgewicht:** Waren von den letzten sechs fertigen Seiten mehr als drei Sternseiten (`zuVieleSterne`), kommt auf den Sternplatz eine normale Seite. So bleibt die eigene Klasse dran, auch wenn ein Kind immer die Sternseite nimmt.
- **Hängt ein Thema** (die letzten sechs Seiten alle mit 3 oder schlechter, `HAENGT_AB`, `haengendeTypen`), kommt es nur noch jede zweite Seite, der Sternplatz pausiert und trägt eine zweite normale Seite, und im Eltern-Blick steht über dem Notenheft ein Hinweis ([Eltern](eltern.md#die-seite-eines-kindes)). Themen, die darauf aufbauen, warten weiter. Sobald eine Seite wieder besser als 3 ist, ist der Hinweis weg.
- **Brücke zur Klasse davor:** Hängt ein Thema schon auf ★, hilft leichter nicht mehr. Dann kommt jedes zweite Mal statt seiner ein Vorläufer aus der Klasse davor (`TYPEN[t].aus`, `bruecke`), etwa „Plus und Minus bis 100“ für Kopfrechnen, an der Tafel mit „Grundlage“ (`warum: 'grundlage'`). Er beginnt auf ★★ und passt sich an. Typ und Vorläufer zählen zusammen wie ein Typ: Höchstens einer liegt offen, und sie kommen nie zweimal hintereinander. Klasse 1 hat keine Klasse davor.

- **Erste Seite:** Was wackelt (schlechteste Note ab 2,5). Wackelt auch eine Grundlage davon, kommt zuerst die Grundlage, denn dort liegt meist der Fehler: Wackelt schriftlich subtrahieren und auch Minus im Kopf, übt das Kind zuerst Minus im Kopf. Wackelt nichts, kommt der am längsten nicht geübte Typ zur Wiederholung.
- **Zweite Seite:** Neues in der Reihenfolge des Buchs, aber nur, wenn alle Grundlagen sitzen (`TYPEN[t].braucht`, Spalte „Braucht“ in [Aufgabentypen](#aufgabentypen), Note besser als 2,5). So kommt etwa Plus und Minus im Kopf erst, wenn Stellenwerte und das Rechnen mit Zehnern, Hundertern, Tausendern sitzen, und schriftlich subtrahieren erst nach Kopfrechnen und schriftlich addieren. Gibt es nichts Neues, kommt der nächste am längsten nicht geübte Typ.
- An der Tafel steht hinter der Seite „neu“ oder „üben“, und Frau Eule sagt es dazu („Zuerst übt ihr Seite 34. Auf Seite 48 kommt dann etwas Neues.“). Die Wahl ist fest, ohne Zufall.

Ein neues Schulkind mit Start „Stark“ beginnt mit Stellenwerten (★★★) auf dem normalen Platz und dem Rechnen mit Zehnern auf ★ auf dem Sternplatz, der dann noch eine normale Seite trägt; so fängt das Rechnen klein an, nicht gleich mit großen Zahlen. Das Niveau des Typs steigt nach einer Seite mit mindestens 90 % oder nach drei Seiten hintereinander auf diesem Niveau mit je mindestens 80 % (`HOCH`, `STABIL`). Es sinkt nach einer Seite unter 40 %, nach zwei hintereinander unter 60 % oder nach vier hintereinander unter 80 % (`SEHR_RUNTER`, `RUNTER`, `DAUER_SEITEN`). So kommt ein Kind, das sicher 80 bis 89 % schafft, weiter, ein einzelner Ausrutscher wirft es nicht zurück, und wer ein Niveau zu früh erreicht hat, geht zurück, statt dort festzuhängen. Die Seitenzahl kommt aus dem Kapitel des Typs und dem Niveau, wie in einem Schulbuch.

## Übergang in die nächste Klasse

Starke Kinder bekommen Aufgaben der nächsten Klasse, Thema für Thema, auf dem Sternplatz. Dafür gibt es zwei Wege, beide in `planeStern` und `sternTypen` (`js/schule/noten.js`):

- **Typen der nächsten Klasse:** Jeder Typ einer Klasse kann in `TYPEN[t].aus` seine Vorläufer in der Klasse davor nennen. Stehen alle Vorläufer auf ★★★ und sitzen mit Note 2 oder besser (`UEBERGANG_NOTE`), und sitzen seine Grundlagen in der eigenen Klasse (`braucht`), liegt er als Sternseite bereit (`stern: true` an der Seite, gebaut mit dem Bauer seiner Klasse). Was einmal als Sternseite geübt wurde, bleibt frei. Als Sternseite beginnt ein Typ auf ★, auch wenn die nächste Klasse ihn höher starten lässt, und geht höchstens bis ★★★: Sein viertes Niveau wäre Stoff der übernächsten Klasse. Jede Grundlage (`braucht`) eines solchen Typs nennt selbst Vorläufer, sonst könnte er nie frei werden (Test in `test/empfehlung.test.mjs`). Niveau und Noten gehören dem Typ: Wechselt das Kind später in die Klasse, macht es dort weiter, wo es auf dem Sternplatz stand.
- **Niveau 4:** Einige Typen haben ein viertes Niveau mit Stoff der nächsten Klasse (bisher Klasse 3, siehe unten).

Auf dem Sternplatz kommt zuerst, was wackelt, dann ein neuer Typ der nächsten Klasse in der Reihenfolge ihres Buchs, sonst der am längsten nicht geübte. An der Tafel steht „★ Klasse 4“ (die nächste Klasse, in Klasse 2 „★ Klasse 3“), Frau Eule sagt es dazu. Sitzen alle Sternthemen (Niveau 4 erreicht oder Typ der nächsten Klasse geübt, jeweils mit Note 2 oder besser), steht im Notenheft „Bereit für Klasse 4“ (`sternStand`), und gibt es die Klasse schon, schlägt der Eltern-Blick „In Klasse 4 wechseln“ vor. Klasse 1 und 2 haben kein Niveau 4; ihre Sternseiten sind Typen der nächsten Klasse. Klasse 4 hat keine nächste Klasse und damit keinen Sternplatz; dort liegt eine zweite normale Seite.

### Niveau 4 in Klasse 3

Klasse 3 wächst so in Klasse 4 hinein:

- **Niveau 4 (Sternseiten):** Stellenwerte, Plus und Minus im Kopf, schriftlich addieren und schriftlich subtrahieren haben ein viertes Niveau mit Stoff aus Klasse 4 (`js/schule/vorgriff.js`): Zahlen bis 1 000 000 mit HT, ZT und T, Zahlwörter bis 999 999, Runden auf Tausender, Kopfrechnen mit Tausendern, Ergänzen bis 10 000, schriftlich mit vierstelligen Zahlen. Die Hilfen dazu stehen in `js/schule/hilfen-vorgriff.js`.
- **Nur wenn es sitzt:** Von Niveau 3 auf 4 geht es nur nach den Regeln für jedes Steigen (eine Seite ab 90 % oder drei ab 80 %) und wenn der Typ insgesamt mit Note 2 oder besser sitzt.
- **Ein Sternplatz:** Von den offenen Seiten liegt eine Sternseite auf dem Sternplatz, nie eine zweite. Die normale Seite ist immer eine Übung aus Klasse 3. Ist noch kein Typ auf Niveau 4, liegt auf dem Sternplatz eine zweite normale Seite. An der Tafel steht „★ Klasse 4“, Frau Eule sagt es dazu.
- **Seitenzahlen:** Sternseiten stehen hinten im Buch, ab Seite 200.
- **Notenheft:** „Auf dem Weg zu Klasse 4: 2 von 4 Sternthemen sitzen.“ Sitzen alle, steht dort „Bereit für Klasse 4“ (`sternStand` in `js/schule/noten.js`).

## Notenheft und Eltern-Blick

**Korrigierte Seiten zum Nachschauen:** Jede korrigierte Seite bleibt mit Aufgaben, Antworten und Versuchen in `schule.hefte` (`verbucheHeft`, bis zu 1000 Seiten, etwa 1,5 bis 2,5 KB je Seite, zusammen etwa 2 MB). Im Notenheft, für Kind und Eltern, steht jede als aufklappbare Zeile, und das Kind kommt über den Knopf „Meine Seiten“ auf dem Schulstart direkt dorthin (`zeigeMeineSeiten`, `heftSeitenHtml`); der Inhalt wird erst beim Aufklappen gebaut (`js/schule/heftansicht.js`). Richtige Antworten zeigen darunter Hilfe 1 und 2 als Weg, falsche alle Hilfen bis zur Lösung. Wird der Speicher des Browsers knapp, kürzt `speichere` (`js/speicher.js`) zuerst die ältesten gespeicherten Seiten; Noten und Lernstand bleiben.

**Richtige Antworten:** Im Heft lassen sich nach einer richtigen Antwort Hilfe 1 und Hilfe 2 über zwei Knöpfe aufklappen (`hilfeKnoepfeHtml`); im Notenheft stehen sie offen („Richtig. So geht der Weg:“), mit Bild, wo es eins gibt.

Das Notenheft zeigt Gesamtnote, Note, Niveau, Seiten und den Anteil richtiger Antworten im 1. Versuch je Typ, die letzten zehn Seiten und die Rekorde der Pause. Das Kind sieht es selbst (Start und Schluss der Stunde), die Eltern im Eltern-Blick auf der Seite des Kindes im Reiter „Notenheft“.

## Ton

Trocken, frech, aus dem Schulalltag einer dritten Klasse, mit eigenen Namen und Sprüchen. Die Satzregeln der Vorschule für Drei- bis Sechsjährige (keine Rechenzeichen, Zahlen als Wort, keine Wertung) gelten hier nicht, die Liste der verbotenen Laute schon (`VERBOTENE_LAUTE` in `js/basis/sprache.js`).

## Fehlerseite

Auf dem Fehlerplatz liegen genau die Aufgaben, die zuletzt auch nach der dritten Abgabe nicht stimmten, mit denselben Zahlen wie damals (`sammleFehler`, `FEHLER_MAX` in `js/schule/noten.js`). Sie kommen aus den korrigierten Seiten in `schule.hefte`, die neuesten zuerst, höchstens fünf. Eine Aufgabe, die schon auf einer Fehlerseite stand, merkt sich die Heftseite (`nachgeholt`), damit sie nicht zweimal kommt. Stimmt sie auf der Fehlerseite wieder nicht, steht sie dort als neuer Fehler im Heft und kommt noch einmal.

- **Nichts doppelt:** Auch auf der Fehlerseite steht keine Frage zweimal. Dieselbe Aufgabe von zwei Seiten (etwa die feste Plättchenaufgabe) kommt nur einmal und gilt für beide Seiten als nachgeholt. Eine Aufgabe, die nur eine Frage mit einer schon gewählten teilt, wartet auf die nächste Fehlerseite.

- **Seitenzahl:** Fehlerseiten stehen im Übungsteil hinten, ab Seite 401. Über der Seite steht „Aufgaben von neulich“, an der Tafel „noch einmal“.
- **Noten:** Die Fehlerseite bekommt eine Note und steht im Notenheft, ändert aber kein Niveau und zählt für keinen Typ: Ihre Aufgaben gehören zu verschiedenen Themen. Ihre Sterne sind die höchsten ihrer Aufgaben, höchstens drei, damit sie nicht als Sternseite gilt.
- **Leer:** Gibt es nichts nachzuholen, bleibt der Platz leer. Sobald eine fertige Seite einen Fehler hat, legt Frau Eule gleich die Fehlerseite dazu.

## Daten

```js
daten.profile[i].schule = { version: 1, name, klasse: 3, start: 'normal', angelegt, alter, geschlecht,  // start: leicht, normal, stark
  niveau: { stellen: 3, … },                       // je Typ 1 bis 3, Typen mit Vorgriff bis 4; Typen aller Klassen
  seiten: [{ typ, klasse, nr, niveau, punkte, max, note, datum, erste }],   // höchstens 300; erste: Anteil im 1. Versuch;
                                                   // klasse: in welcher Klasse geübt (fehlt bei alten Seiten: 3)
  hefte: [{ typ, klasse, nr, niveau, datum, note, punkte, max, aufgaben, eingaben, versuche,
    nachgeholt }],                                 // korrigierte Seiten; nachgeholt: Aufgaben, die schon auf einer Fehlerseite standen
  fertig,                                          // wie viele Seiten insgesamt fertig wurden (fehlt bei alten Ständen)
  offen: [{ platz, typ, klasse, nr, niveau, warum, stern, gelegt, aufgaben, // bis zu drei offene Seiten mit ihren Aufgaben;
                                                   // gelegt: Stand von fertig, als die Seite dazukam;
                                                   // platz: normal, stern oder fehler; typ der Fehlerseite: 'fehler';
                                                   // stern: true bei einem Typ der nächsten Klasse
  geparkt: { 3: [ … ] },                           // offene Seiten einer Klasse, aus der das Kind gewechselt ist
    eingaben, stand, abgaben }],                   // was schon darin steht (erst, wenn sie geöffnet wurde)
  stunden, leihen: { Fiete: { ja, nein, zuletzt } },
  figur,                                           // Profilbild, eins der neun Tiere
  proTag, zeit: { tag, ms },                       // Schulzeit pro Tag in Minuten, heute schon in der Schule
  spiele: { memory: { zeiten: [{ ms, fehler, zuege, tipps, mehrTipps, datum }], best, gespielt }, doppelt: { … } } }
```

Eltern, die selbst üben, haben denselben Stand unter `daten.elternSchule`; für sie gilt keine Schulzeit pro Tag. Wie die Gerätedaten darum herum aussehen, steht in [Technik](technik.md#speicher).

## Klassen

Jede Klasse bringt ihre Aufgabentypen mit; `js/schule/klassen.js` wählt sie nach `schule.klasse` (`klasseVon`). Es gibt Klasse 1 (`js/schule/klasse1.js`, siehe [Klasse 1](#klasse-1)), Klasse 2 (`js/schule/klasse2.js`, siehe [Klasse 2](#klasse-2)), Klasse 3 (`js/schule/aufgaben.js`) und Klasse 4 (`js/schule/klasse4.js`, siehe [Klasse 4](#klasse-4)). Fehlt eine Klasse, steht sie als grauer Knopf mit „bald“ da (`klassenWahl` in `js/schule/einstieg.js`).

- **Eine Datei je Klasse** mit `TYPEN`, `TYP_IDS`, `baueSeite` und `maxNiveau` in derselben Form wie `aufgaben.js`; jeder Teil trägt `teil.hilfe = { art, … }`. Sie wird in `DA` in `klassen.js` eingetragen. Die Namen der Typen sind über alle Klassen eindeutig, damit `niveau` und `seiten` flach bleiben und nichts gemischt wird (Test in `test/klassen.test.mjs`).
- **Alles andere ist geteilt:** Klassenzimmer, Lehrerin, Pause, Noten, Notenheft, Hilfen und ihre Bilder.
- **Klasse wählen:** Eltern wählen sie beim Anlegen; das Alter schlägt sie vor (6 → 1, 7 → 2, 8 → 3, 9 und 10 → 4, `klasseZumAlter`), solange es die Klasse gibt, sonst Klasse 3. Ein Kind wechselt sie nicht selbst.
- **Klasse wechseln:** Eltern unter „Profil bearbeiten“ oder mit „In Klasse … wechseln“, wenn alle Sternthemen sitzen ([Übergang](#übergang-in-die-nächste-klasse)). `wechsleKlasse` behält Noten, Niveaus und korrigierte Seiten; die offenen Seiten der alten Klasse warten in `schule.geparkt` und liegen beim Zurückwechseln wieder da. Das Notenheft zeigt die Typen und Seiten der jetzigen Klasse; die Fehlerseite nimmt nur Aufgaben aus ihr.
- **Antworten zum Wählen** (`art: 'wahl'`, `waehle` in `js/schule/bausteine.js`): Statt Ziffern stehen Knöpfe da, etwa <, > und = oder „sicher“, „möglich“, „unmöglich“. `antwort` ist der richtige Knopf als Text, gewertet wie eine Zahl: ein Punkt, drei Abgaben, Hilfen wie sonst.
- **Vorlesen** (`js/schule/vorlesen.js`, `vorlesen` in `klassen.js`): In Klasse 1 liest Frau Eule jede Aufgabe vor, sobald sie im Heft erscheint; in Klasse 2 steht vor dem Titel ein Knopf 🔊 dafür. `vorleseText` macht aus Titel und Teilen einen Satz fürs Ohr: Rechenzeichen werden Wörter („plus“, „gleich“), die Lücke „?“ wird „wie viel“, „1Z 4E“ wird „1 Zehner 4 Einer“, Knöpfe zum Wählen werden genannt („Tippe kleiner, größer oder gleich“). Ohne Ton bleibt es still; die Aufgabe steht ja da.

## Klasse 1

`js/schule/klasse1.js`, Hilfen in `js/schule/hilfen-klasse1.js`. Zahlenraum bis 20, Zerlegen, Plus und Minus bis 10 und über die 10, Lage und Spiegeln, Daten und Zufall, wie es der Bildungsplan für das Ende der Klasse 1 nennt. Weil Kinder noch nicht sicher lesen, liest Frau Eule jede Aufgabe vor ([Vorlesen](#klassen)), die Sätze sind ganz kurz, eine Seite hat höchstens vier Aufgaben, und viele Aufgaben zeigen das Zwanzigerfeld (`zwanzig` in `js/schule/aufgbilder.js`: zwei Reihen zu zehn, blau, was da ist, rot, was dazukommt, durchgestrichen, was weggeht). Alle Antworten bleiben bis 20 (Test). Die Sternseiten kommen aus Klasse 2.

| Typ | Inhalt | Braucht | Führt in Klasse 2 zu |
| --- | --- | --- | --- |
| Zählen bis 20 | Plättchen im Zwanzigerfeld zählen, Zahl davor und danach, ★★ 1Z 4E, ★★★ rückwärts zählen | – | Zahlen bis 100 |
| Größer, kleiner, gleich | zwei Reihen Plättchen vergleichen, Zahlen mit <, > und = (Knöpfe), ★★ größte und kleinste Zahl | – | Zahlen bis 100 |
| Zahlen zerlegen | 7 = 3 + ? mit Bild, verliebte Zahlen bis 10, ★★★ bis 20 | – | Ergänzen und Platzhalter |
| Plus und Minus bis 10 | dazu und weg mit Bild, gemischte Päckchen, ★★ Platzhalter, ★★★ ? − 3 = 4 | – | – |
| Plus und Minus bis 20 | 13 + 4 mit der kleinen Aufgabe, Verdoppeln und Fast-Verdoppeln, ★★ über die 10 mit Bild, ★★★ 13 − 5 | Plus und Minus bis 10, Zahlen zerlegen | Plus und Minus bis 100, Verdoppeln und Halbieren |
| Zahlenstrahl bis 20 | Pfeile ablesen (★ bis 10), Sprünge vor und zurück (★★★ Zweiersprünge) | Zählen bis 20 | Zahlenstrahl bis 100 |
| Formen | Dreieck, Quadrat, Rechteck, Kreis erkennen (Knöpfe), Ecken zählen, ★★ Form zur Beschreibung | – | Formen und Körper |
| Muster und Reihen | Reihen vor und zurück (★★ in Zweier- und Fünferschritten), Plättchenmuster | Zählen bis 20 | Zahlenmauern und Muster |
| Geld bis 20 | Cent-Münzen zusammenzählen, wie viele Euro nach dem Einkauf bleiben, ★★ zwei Preise | Plus und Minus bis 10 | Geld: Euro und Cent |
| Volle Stunden | volle Stunden ablesen, ★★ eine Stunde später, Pause nach ein paar Stunden | – | Die Uhr |
| Rechengeschichten | dazu und weg mit Bild, ★★ gleich viele je Kind | Plus und Minus bis 10 | Rechengeschichten |
| Lage und Spiegeln | im Plan mit Zahlen: was steht links, rechts, darüber, darunter (★ nur links und rechts), ★★★ ein Schritt im Plan; eine Figur am Spiegel: wie viele Kästchen mit dem Spiegelbild, ★★ in welcher Spalte es liegt | – | Lage und Spiegeln |
| Daten und Zufall | Strichliste und Säulen lesen, ★★ alle zusammen und wie viele mehr; Kugeln im Sack mit „sicher“, „möglich“, „unmöglich“ (★ eine Farbe, ★★ zwei), ★★★ welche Farbe eher | – | Strichlisten, Diagramme und Zufall |

## Klasse 2

`js/schule/klasse2.js`, Hilfen in `js/schule/hilfen-klasse2.js`. Zahlenraum bis 100, Plus und Minus mit Zehnerübergang, das ganze Einmaleins, Geld, Uhr und Längen, wie es der Bildungsplan für das Ende der Klasse 2 nennt. Kurze Sätze, weil das Lesen noch neu ist. Jeder Typ beginnt auf ★, ★★★ ist das Ende der Klasse 2. Bei Geld und Länge gehen Cent und Zentimeter über 100, sonst bleiben alle Zahlen bis 100 (Test). Die Sternseiten kommen aus Klasse 3: Jeder Typ dort nennt seine Vorläufer in Klasse 2.

| Typ | Inhalt | Braucht | Führt in Klasse 3 zu |
| --- | --- | --- | --- |
| Zahlen bis 100 | Zehner und Einer (★★ andersherum, ★★★ gebündelt: 3Z 14E), Zahlwörter, Vorgänger, Nachfolger, Nachbarzehner, Vergleichen mit Knöpfen | – | Stellenwerte, Zahlen bis 1000 vergleichen |
| Plus und Minus bis 100 | ★ ohne Übergang, ★★ mit Übergang an einer Einerzahl, ★★★ zwei zweistellige Zahlen; in zwei Schritten über den Zehner | Zahlen bis 100 | Rechnen mit Zehnern, Plus und Minus Schritt für Schritt, Plus und Minus im Kopf |
| Ergänzen und Platzhalter | bis 100 und bis zum Zehner, ? − 7 = 25, 63 − ? = 48, ? + 12 = 40, Tausch- und Umkehraufgabe | Plus und Minus bis 100 | Plus und Minus Schritt für Schritt, Plus und Minus im Kopf |
| Verdoppeln und Halbieren | Doppelte und Hälfte, ★★★ auch ungerade Zehner (Hälfte von 70), Fast-Verdoppeln, gerade oder ungerade (Knöpfe) | – | – |
| Das Einmaleins | ★ 2, 5, 10, ★★ dazu 3 und 4, ★★★ 6 bis 9; Teilen mit der Malaufgabe, Punktebild, Tauschaufgaben | Verdoppeln | Mal und Geteilt, Einmaleins-Reihen |
| Zahlenstrahl bis 100 | Pfeile ablesen in Einer-, Zweier- und Fünferschritten, weiterzählen vorwärts und rückwärts | Zahlen bis 100 | – |
| Geld: Euro und Cent | Münzen zusammenzählen, 1 € = 100 ct, Rückgeld (★★★ von 1 €), zwei Preise | Plus und Minus bis 100 | Geld |
| Die Uhr | volle und halbe Stunden (★★ Viertel, ★★★ Fünfminuten), Minuten in Stunde, halber und Viertelstunde, Ende nach ganzen Stunden | – | Uhr und Zeit |
| Längen und Gewichte | 1 m = 100 cm, ★★ 1 m 40 cm, wie viel länger, cm oder m mit Knöpfen; was ist schwerer (Knöpfe), ★★ die Waage mit Würfeln: welche Seite ist schwerer, wie viele fehlen | – | Gewicht und Länge |
| Formen und Körper | Ecken und Seiten von Dreieck, Quadrat, Rechteck, Sechseck; Form wählen; was rollt; ★★ der Würfel | – | Lage, Wege und Figuren |
| Strichlisten, Diagramme und Zufall | Strichliste mit Fünferbündeln, Säulen mit einem Kind je Kästchen, ★★ wie viele mehr, Hosen und T-Shirts kombinieren; Kugeln im Sack mit „möglich“ und „unmöglich“, ★★★ Spielwürfel mit „sicher“ | – | Zufall |
| Zahlenmauern und Muster | Zahlenmauer mit drei Steinen unten (★★★ von oben nach unten), Rechendreieck, Päckchen mit Muster | Plus und Minus bis 100 | Muster und Zuordnungen |
| Rechengeschichten | dazu, weg, je, ★★ gerecht verteilen | Plus und Minus bis 100 | Sachaufgaben mit einem Schritt |
| Lage und Spiegeln | Wege im Plan (je Stern ein Zug mehr), Nachbarfelder (darüber, darunter, links, rechts), Figur an der Spiegelachse ergänzen: wie viele Kästchen, ★★ Spalte des Spiegelbilds | – | Lage, Wege und Figuren |

## Klasse 4

`js/schule/klasse4.js`, Hilfen in `js/schule/hilfen-klasse4.js`. Zahlenraum bis zur Million, schriftliche Verfahren in allen vier Grundrechenarten, Größen mit Komma und Hohlmaße, wie es der Bildungsplan für das Ende der Klasse 4 nennt. Jeder Typ beginnt auf ★; „Vorläufer“ sind die Typen der Klasse 3, die sitzen müssen, damit er für ein Kind in Klasse 3 auf den Sternplatz kommt ([Übergang](#übergang-in-die-nächste-klasse)). Klasse 4 hat keine nächste Klasse und keinen Sternplatz.

| Typ | Inhalt | Braucht | Vorläufer in Klasse 3 |
| --- | --- | --- | --- |
| Zahlen bis zur Million | HT, ZT, T, H, Z, E (★ bis 100 000, ★★★ durcheinander), Zahlwörter, Nachbartausender, Vergleichen mit Knöpfen | – | Stellenwerte |
| Runden und Überschlagen | auf Hunderter bis Hunderttausender, Überschlag auf Tausender, ★★ „Kann das stimmen?“ mit Ja/Nein | Zahlen bis zur Million | Nachbarn, Runden, Mitte |
| Kopfrechnen mit großen Zahlen | Tausender plus und minus, mal und geteilt mit Nullen (40 · 300, 24 000 : 6), Ergänzen bis 10 000 (★★★ bis 100 000) | Zahlen bis zur Million | Plus und Minus im Kopf, Rechnen mit Zehnern, Hundertern, Tausendern |
| Schriftlich addieren und subtrahieren | vier- (★) und fünfstellig, ★★★ drei Zahlen und über Nullen, Probe mit Plus; ★★ Rechenfehler finden und berichtigen: Stimmt die Rechnung eines Kindes (Übertrag vergessen, kleinere von größerer Ziffer abgezogen, etwa jede vierte stimmt), und was ist richtig? | Kopfrechnen mit großen Zahlen | Schriftlich addieren, Schriftlich subtrahieren |
| Schriftlich multiplizieren | ★ dreistellig mal einstellig, ★★ vierstellig, ★★★ mal zweistellig (Zehner und Einer getrennt); Überschlag | Kopfrechnen mit großen Zahlen | Mal und Geteilt mit großen Zahlen |
| Schriftlich dividieren | durch einstellige Zahlen, ★★★ mit Rest; Probe mit Mal | Schriftlich multiplizieren | Mal und Geteilt mit großen Zahlen, Mal und Geteilt |
| Größen mit Komma | €, m, kg, km mit Komma in die kleine Einheit (★★★ mit Null nach dem Komma: 2,05 m), zurück, Einkauf in Cent, Brett absägen; Dezimeter: dm in cm, m in dm, ★★ cm in dm | – | Gewicht und Länge, Geld |
| Liter, Milliliter und Tonnen | l, ml, t, kg; ½ l, ¼ l, ¾ l; Gläser füllen; ★★ Lastwagen | – | Gewicht und Länge |
| Zeitspannen | h, min, s, Tage, ★★★ Jahre und Monate; Dauer über volle Stunden; Ende eines Films | – | Uhr und Zeit |
| Brüche im Alltag | Pizza in Stücken (Bild), Hälfte, Viertel, Dreiviertel und Zehntel von 1 h, 1 kg, 1 m, 1 l, 20 €; ★★ Bruchteile vergleichen | – | Mal und Geteilt, Uhr und Zeit |
| Umfang, Fläche und Maßstab | Rechteck auf Zentimeterpapier: Umfang und Fläche; Quadrat; ★ doppelt so groß, ★★ Maßstab 1 : 10 und 1 : 100; ★★★ Seite aus dem Umfang | – | Symmetrie und Flächen |
| Körper und Netze | Ecken, Kanten und Flächen (★★ auch Zylinder und Kegel), welche Körper rollen, Quader aus Würfeln | – | Würfel und Körper |
| Sachaufgaben mit zwei Schritten | Einkauf mit Rückgeld, Eintritt für mehrere Klassen, Seiten pro Tag; ★★ mit einer Angabe zu viel | Kopfrechnen mit großen Zahlen | Sachaufgaben |
| Daten, Kombinieren und Chancen | Hosen und Pullis, ★★ zwei Eissorten ohne Reihenfolge, Säulendiagramm mit 10, 50 oder 100 je Kästchen, Glücksrad mit „sicher, möglich, unmöglich“ und „was eher“ | – | Diagramme und Zufall, Alle Möglichkeiten finden, Zufall |
| Regeln, Tabellen und Platzhalter | 3 · ? + 5 = 26, Weg-Zeit-Tabelle, große Zahlenfolgen | – | Muster und Zuordnungen, Zahlenrätsel |
| Spiegeln, Vergrößern, Verkleinern | Figur an der Spiegelachse ergänzen (Kästchen, Spalte des Spiegelbilds), Rechteck doppelt (★), dreimal (★★) oder bis viermal so groß zeichnen, ★★★ mit Fläche; Linie halb so groß, ★★★ ein Viertel oder ein Zehntel | – | Symmetrie und Flächen |

Bilder: Pizza und Rechteck auf Zentimeterpapier (`pizza`, `rechteck` in `js/schule/raumbilder.js`). Schriftlich addieren und subtrahieren zeigen bis zu sechs Stellen (ZT, HT).


## Rechenwege aus anderen Ländern

`js/schule/lehrwege.js`, Hilfen in `js/schule/hilfen-lehrwege.js`, Bilder in `js/schule/wegebilder.js`. Aufgaben, die es in der Schule schon gibt, die Kinder in Russland, China, Iran, den USA, Japan, Frankreich und England aber auf einem ganz anderen Weg lernen. Neue Themen gibt es dafür nicht: Was nur andere Länder lernen (Dezimalzahlen, Winkel in Grad und Ähnliches), kommt bewusst nicht dazu. Die Aufgaben stehen auf Deutsch, der Weg ist der des anderen Landes, und der Titel nennt das Land. Jede Frage hat eine Liste gleichwertiger Formulierungen; der Zufall wählt eine (`sag`).

| Klasse | Typ | Bei uns | Anderer Weg | Woher |
| --- | --- | --- | --- | --- |
| 1 | Minus über die 10: der Zehner-Weg | 13 − 8: erst bis zur 10 (13 − 3), dann weiter (10 − 5) | von der 10 abziehen, dann die Einer dazu: 10 − 8 = 2, 2 + 3 = 5; das Zwanzigerfeld streicht in der ersten Reihe (`wegAb`); ★★★ beide Wege nebeneinander | Japan, China |
| 3 | Schriftlich subtrahieren: Ergänzen und Erweitern | Abziehen mit Entbündeln (Tauschen) | Ergänzen von unten nach oben und Abziehen mit Erweitern: oben 10 mehr, unten an der nächsten Stelle 1 mehr; ★ einmal, ★★ zweimal, ★★★ über die Null | Frankreich, andere Bundesländer, Österreich |
| 3 | Uhrzeit: wie andere Länder sie sagen | halb vier, Viertel vor vier | „halb nach drei“ (England), „drei Uhr halb“ (China, Japan), „vier Uhr weniger ein Viertel“ (Frankreich), „ohne ein Viertel vier“ (Russland), ★★★ „viertel vier“, „dreiviertel vier“ und 15 Uhr 30; Minuten tippen, unsere Sprechweise wählen | England, USA, China, Japan, Frankreich, Russland, Sachsen und Bayern |
| 4 | Schriftlich dividieren: Winkel und Haken | in einer Zeile: 864 : 4 = 216 | im Winkel, Ergebnis unter dem Teiler (`teilenWinkel`), und unter dem Haken, Ergebnis oben (`teilenHaken`); ★★ der Rest als 17 = 5 · 3 + 2 oder 17 : 5 = 3 …… 2 | Russland, Frankreich, Iran; USA, England, China, Japan |
| 4 | Schriftlich multiplizieren: untereinander | Faktoren nebeneinander, erst mit der Zehnerziffer, Zeilen nach rechts | untereinander, erst die Einer, die zweite Zeile mit 0 nach links (`malUntereinander`); ★★★ der Vergleich mit unserem Weg | USA, England, Russland, China, Japan |

Die Typen stehen hinten im Buch ihrer Klasse und brauchen den Weg von bei uns als Grundlage (`braucht`). Die Klasse-4-Typen nennen `halbschriftlich` als Vorläufer und kommen so auch als Sternseiten.

**Freiwillig:** Jeder dieser Typen trägt `wege: true` und in `nach` den Weg von bei uns. Frau Eule wählt nur aus `aktiveTypen` (`js/schule/klassen.js`): Dort fehlen sie, solange Eltern sie im Eltern-Blick (Reiter „Themen“) nicht einschalten (`schule.wege`, fehlt das Feld, sind sie aus), und eingeschaltet je Typ, bis sein Weg von bei uns auf ★★★ steht. Ein schon geübter Typ bleibt, solange der Schalter an ist. Das gilt für die normale Seite, den Sternplatz (auch die Typen der nächsten Klasse), hängende Themen und die Gesamtnote; zur Gesamtnote zählen sie auch eingeschaltet nie (`notenTypen`). Im Notenheft stehen sie nur, wenn sie dran sind oder schon geübt wurden, mit dem Zusatz „andere Länder, ohne Gesamtnote“. Eine Seite, die beim Ausschalten schon an der Tafel liegt, bleibt, bis sie fertig ist oder nach sechs anderen getauscht wird.

## Code

| Datei | Inhalt |
| --- | --- |
| `js/schule/klassen.js` | Die Klassen und ihre Typen, Klasse zum Alter, Namen der Seiten (rein) |
| `js/schule/aufgaben.js` | Aufgabentypen der Klasse 3, Seiten bauen, werten (rein) |
| `js/schule/einfach.js` | Die Grundlagen der Klasse 3: Vergleichen und Zählen, Schritt für Schritt, Einmaleins-Reihen, Sachaufgaben mit einem Schritt (rein) |
| `js/schule/hilfen-einfach.js` | Hilfen dazu (rein) |
| `js/schule/klasse1.js` | Die Typen der Klasse 1 (rein) |
| `js/schule/hilfen-klasse1.js` | Hilfen dazu (rein) |
| `js/schule/vorlesen.js` | Aufgaben als Satz fürs Ohr (rein) |
| `js/schule/klasse2.js` | Die Typen der Klasse 2 (rein) |
| `js/schule/hilfen-klasse2.js` | Hilfen dazu (rein) |
| `js/schule/klasse4.js` | Die Typen der Klasse 4 (rein) |
| `js/schule/hilfen-klasse4.js` | Hilfen dazu (rein) |
| `js/schule/weitere.js` | Geld, Muster und Zuordnungen, Lage und Wege, Zufall (rein) |
| `js/schule/hilfen-weitere.js` | Hilfen dazu (rein) |
| `js/schule/rechnen.js` | Schriftlich subtrahieren und halbschriftlich mal und geteilt (rein) |
| `js/schule/bausteine.js` | Zufall, Teile, Stellen beim Subtrahieren, Zerlegen zum Teilen (rein) |
| `js/schule/hilfen-rechnen.js` | Hilfen zu den Typen aus `rechnen.js` (rein) |
| `js/schule/groessen.js` | Uhr und Zeit, Gewicht und Länge (rein) |
| `js/schule/hilfen-groessen.js` | Hilfen zu den Größen (rein) |
| `js/schule/mauern.js` | Zahlenmauern, Rechendreiecke, Vergleichen, Diagramme und Zufall (rein) |
| `js/schule/hilfen-mauern.js` | Hilfen dazu (rein) |
| `js/schule/raum.js` | Symmetrie, Flächen, Würfelgebäude, Würfelnetze (falten mit `gegenueber`), Körper (rein) |
| `js/schule/hilfen-raum.js` | Hilfen dazu (rein) |
| `js/schule/raumbilder.js` | Bilder dazu: Gitter, Formen, Bauplan, Gebäude, Netz, Körper (rein) |
| `js/schule/heftansicht.js` | Aufgabenbild, Hilfe-Zeile und korrigierte Seiten zum Nachschauen als HTML (rein bis auf einen Hörer zum Aufklappen) |
| `js/schule/glatt.js` | Rechnen mit Zehnern, Hundertern, Tausendern, je Niveau eine Stufe (rein) |
| `js/schule/hilfen-glatt.js` | Hilfen dazu; das Bild `einheiten` in `hilfbilder.js` (rein) |
| `js/schule/vorgriff.js` | Niveau 4: Sternseiten mit Stoff aus Klasse 4 (rein) |
| `js/schule/hilfen-vorgriff.js` | Hilfen dazu (rein) |
| `js/schule/aufgbilder.js` | Bilder dazu: Mauer, Dreieck, Säulen, Tabelle, Kugeln (rein) |
| `js/schule/noten.js` | Stand, Noten, Wahl der Seiten, Rekorde (rein) |
| `js/schule/klasse.js` | Mitschüler, Lehrerin, die drei Fragen und Gespräche, Lärm, Leihen (rein) |
| `js/schule/zeit.js` | Schulzeit des Tages, Pausen, Grenze (rein) |
| `js/schule/hilfen.js` | Hilfe 1, Hilfe 2, Lösung je Rechenart, Fehler erkennen, Punkte nach Versuchen (rein) |
| `js/schule/hilfbilder.js` | Bilder der Hilfen als SVG-Text |
| `js/schule/spiele.js` | Karten für Memory und Doppelt (rein) |
| `js/schule/bilder.js` | Mitschüler und Eule aus `js/basis/figuren.js`, Klassenzimmer, Zahlenstrahl, Stellentafel als SVG-Text |
| `js/schule/schule.js` | Bild und Bedienung einer Stunde |
| `js/schule/notenheft.js` | Notenheft als HTML-Text |
| `js/schule/einstieg.js` | Anlegen, Start, Bildwahl, Notenheft und Eltern im Rahmen (`js/rahmen.js`) |
| `css/schule.css` | Aussehen; der Raum ist immer 16 zu 9, Größen in `cqh` |
| `test/schule.test.mjs`, `test/schule-hilfen.test.mjs`, `test/klassen.test.mjs` | Tests der reinen Teile, der Hilfen und der Klassen |
