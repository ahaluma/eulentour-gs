// Was Frau Eule empfiehlt, über viele Tage (docs/schule.md#was-die-lehrerin-auswählt): Ein Kind macht 40 Tage lang je
// sechs Seiten, abwechselnd von den offenen Plätzen. Wie gut es eine Seite schafft, hängt an seinem Können je Typ;
// ein lernendes Kind wird mit jeder Seite besser (scripts/sim.mjs, dieselbe Simulation wie npm run bericht).
import test from 'node:test';
import assert from 'node:assert/strict';
import { neueSchule, fuelleSeiten, legeWeg, verbucheSeite, sternStand, sternTypen, haengendeTypen, planeStern, planeNaechste, gesamtNote, setzeThema, planbareTypen, FOLGE_MAX, LIEGT_MAX, EINSTIEG } from '../js/schule/noten.js';
import { klasseVon, KLASSEN_DA, naechsteKlasse, klasseDesTyps, aktiveTypen, ALLE_TYPEN } from '../js/schule/klassen.js';
import { simuliere, simuliereKind, zufallMit, schlechtJeWoche } from '../scripts/sim.mjs';

test('Ein starkes Kind in Klasse 1 und 2 bekommt alle Themen seiner Klasse, auch wenn der Sternplatz offen ist', () => {
  for (const klasse of [1, 2]) for (const start of ['stark', 'normal']) {
    const r = simuliere({ klasse, start, koennen: 1 });
    assert.ok(r.log.some((l) => l.stern), `Klasse ${klasse}: keine Sternseite`);
    assert.deepEqual(r.nie, [], `Klasse ${klasse} ${start}: nie gesehen`);
  }
});

test('Ein schwaches Thema blockiert nicht alles: höchstens zweimal hintereinander, hängt es, Hinweis und Pause für Sterne', () => {
  const r = simuliere({ klasse: 3, je: { kopf: 0.55 } });
  assert.ok(r.laengsterLauf <= FOLGE_MAX, `${r.laengsterLauf} Seiten desselben Themas hintereinander`);
  // Was nicht (über Grundlagen) auf Kopfrechnen aufbaut, kommt trotzdem dran.
  const { TYPEN } = klasseVon(r.s);
  const baut = (t) => t === 'kopf' || (TYPEN[t].braucht ?? []).some(baut);
  assert.deepEqual(r.nie.filter((t) => !baut(t)), []);
  // Kopfrechnen hängt: die Eltern bekommen einen Hinweis, der Sternplatz pausiert, und es kommt nur jede zweite Seite.
  assert.deepEqual(haengendeTypen(r.s).map((h) => h.typ), ['kopf']);
  assert.equal(planeStern(r.s), null);
  const letzte = r.log.slice(-60).filter((l) => !l.stern);
  assert.ok(letzte.filter((l) => l.typ === 'kopf').length <= Math.ceil(letzte.length / 2));
  letzte.forEach((l, i) => assert.ok(!(l.typ === 'kopf' && letzte[i - 1]?.typ === 'kopf')));
  // Sitzt es wieder, ist der Hinweis weg.
  for (let i = 0; i < 3; i += 1) verbucheSeite(r.s, { typ: 'kopf', nr: 1, niveau: 1, punkte: 10, max: 10 }, '2026-03-01');
  assert.deepEqual(haengendeTypen(r.s), []);
});

test('Wer stark ist, wird in Klasse 1, 2 und 3 bereit für die nächste Klasse; Sternseiten bleiben im Stoff der nächsten', () => {
  for (const klasse of [1, 2, 3]) {
    const r = simuliere({ klasse, start: 'stark', koennen: 1 });
    const st = sternStand(r.s);
    assert.ok(st.bereit, `Klasse ${klasse}: ${st.sitzt} von ${st.von} Sternthemen`);
    for (const l of r.log.filter((x) => x.stern)) {
      const k = klasseDesTyps(l.typ).klasse;
      if (k > klasse) assert.ok(l.niveau <= 3, `Klasse ${klasse}: ${l.typ} auf Niveau ${l.niveau}`);
    }
  }
  // Ein Typ der nächsten Klasse beginnt auf ★, auch wenn er dort auf ★★★ startet.
  const r = simuliere({ klasse: 2, start: 'stark', koennen: 1 });
  assert.equal(r.log.find((l) => l.typ === 'stellen').niveau, 1);
});

test('Jeder Typ auf dem Weg in die nächste Klasse ist erreichbar: Seine Grundlagen kommen selbst auf den Sternplatz', () => {
  for (const k of KLASSEN_DA) {
    const n = naechsteKlasse({ klasse: k });
    if (!n) continue;
    const { naechste } = sternTypen({ klasse: k, niveau: {}, seiten: [] });
    for (const t of naechste) for (const b of n.TYPEN[t].braucht ?? []) assert.ok(naechste.includes(b), `Klasse ${k}: ${t} braucht ${b}, das nie Sternseite wird`);
  }
});

test('Wiederholungen verteilen sich gleichmäßig, auch wenn an einem Tag viele Seiten fertig werden', () => {
  // Ein Kind, bei dem nichts wackelt: Jede Seite ist Neues oder Wiederholung. Gezählt wird die zweite Hälfte, wenn alle
  // Themen eingeführt sind. Klasse 3 nicht: Dort wandern Typen auf Niveau 4 auf den Sternplatz.
  for (const klasse of [1, 2, 4]) {
    const r = simuliere({ klasse, koennen: 1 }), spaeter = r.eigene.slice(r.eigene.length / 2);
    const n = aktiveTypen(r.s).map((t) => spaeter.filter((x) => x === t).length);
    assert.ok(Math.max(...n) - Math.min(...n) <= 2, `Klasse ${klasse}: ${n.join(', ')}`);
  }
});

test('Liegengelassene Seiten blockieren nichts: Wer immer die erste Seite nimmt, bekommt alle Themen; wer immer die Sternseite nimmt, auch seine Klasse', () => {
  const erste = simuliere({ klasse: 2, start: 'stark', koennen: 1, wahl: 'erste' });
  assert.deepEqual(erste.nie, []);
  assert.ok(Math.max(...Object.values(erste.anzahl)) <= 30, JSON.stringify(erste.anzahl));
  const stern = simuliere({ klasse: 2, start: 'stark', koennen: 1, wahl: 'stern' });
  assert.deepEqual(stern.nie, []);
  assert.ok(stern.eigene.length >= 0.4 * stern.log.length, `nur ${stern.eigene.length} eigene Seiten`);
  assert.ok(sternStand(stern.s).bereit);
});

test('Eine unberührte Seite wird nach LIEGT_MAX anderen ausgetauscht, eine angefangene bleibt', () => {
  const s = neueSchule('Mia', { klasse: 3, angelegt: '2026-12-01' }), z = zufallMit(3);
  fuelleSeiten(s, z);
  const [vorn, liegt] = s.offen;
  const fertig = (seite) => { verbucheSeite(s, { typ: seite.typ, nr: seite.nr, niveau: seite.niveau, punkte: 10, max: 10 }, '2026-12-02'); legeWeg(s, seite); fuelleSeiten(s, z); };
  for (let i = 0; i < LIEGT_MAX - 1; i += 1) fertig(s.offen[0]);
  assert.ok(s.offen.includes(liegt), 'zu früh ausgetauscht');
  fertig(s.offen[0]);
  assert.ok(!s.offen.includes(liegt), 'nicht ausgetauscht');
  const neu = s.offen.find((o) => o.platz === liegt.platz);
  assert.notEqual(neu.typ, liegt.typ);
  assert.notEqual(vorn, s.offen[0]);
  // Eine angefangene Seite bleibt liegen, so lange es dauert.
  neu.eingaben = neu.aufgaben.map((a) => a.teile.map(() => ''));
  neu.eingaben[0][0] = '7';
  for (let i = 0; i < 2 * LIEGT_MAX; i += 1) fertig(s.offen.find((o) => o !== neu));
  assert.ok(s.offen.includes(neu));
});

test('Hängt ein Thema auf ★, kommt abwechselnd seine Grundlage aus der Klasse davor', () => {
  const r = simuliere({ klasse: 3, je: { kopf: 0.55 } });
  const normal = r.log.filter((l) => !l.stern), kette = (l) => l.typ === 'kopf' || l.warum === 'grundlage';
  const bruecken = normal.filter((l) => l.warum === 'grundlage');
  assert.ok(bruecken.length >= 10, `nur ${bruecken.length} Grundlagen`);
  for (const b of bruecken) {
    assert.ok(['plus100', 'ergaenzen100'].includes(b.typ), b.typ);
    assert.ok(b.niveau >= 1 && b.niveau <= 3);
  }
  // Typ und Grundlage zusammen nehmen nicht mehr Platz ein als vorher der Typ allein: nie zweimal hintereinander.
  const ab = normal.slice(normal.findIndex((l) => l.warum === 'grundlage'));
  ab.forEach((l, i) => assert.ok(!(kette(l) && ab[i - 1] && kette(ab[i - 1])), `Seite ${i}: zweimal hintereinander`));
  assert.ok(ab.filter(kette).length <= ab.length / 2 + 1);
  // Klasse 1 hat keine Klasse davor: keine Grundlage.
  assert.ok(!simuliere({ klasse: 1, je: { plus10: 0.55 } }).log.some((l) => l.warum === 'grundlage'));
});

test('Wer sicher 80 bis 89 % schafft, steigt auf; wer ein Niveau zu früh erreicht, geht zurück, statt festzuhängen', () => {
  // Das Kind schafft auf ★ 85 %, auf ★★ 80 %, auf ★★★ 75 % (je Stern 5 % weniger).
  // Mit den Rechenwegen anderer Länder hat Klasse 4 18 Typen; 50 Tage zu je 6 Seiten reichen dann für alle.
  for (const klasse of [2, 4]) {
    const r = simuliere({ klasse, koennen: 0.85, tage: 50, wege: true }), TYP_IDS = aktiveTypen(r.s);
    assert.ok(TYP_IDS.every((t) => r.s.niveau[t] >= 2), `Klasse ${klasse}: ${JSON.stringify(r.s.niveau)}`);
    assert.deepEqual(haengendeTypen(r.s), [], `Klasse ${klasse}`);
  }
});

test('Ein lernendes normales Kind erreicht in 100 Tagen jedes Thema seiner Klasse mindestens auf ★★', () => {
  for (const klasse of KLASSEN_DA) {
    const r = simuliereKind('normal', klasse), TYP_IDS = aktiveTypen(r.s);
    const unten = TYP_IDS.filter((t) => (r.s.niveau[t] ?? 0) < 2 || !r.log.some((l) => l.typ === t));
    assert.deepEqual(unten, [], `Klasse ${klasse}`);
  }
});

test('Ein lernendes schwaches Kind bekommt in keiner Woche mehr als ein Drittel Seiten mit 5 oder 6', () => {
  for (const klasse of KLASSEN_DA) {
    const wochen = schlechtJeWoche(simuliereKind('schwach', klasse));
    wochen.forEach((x, w) => assert.ok(x <= 1 / 3 + 1e-9, `Klasse ${klasse}, Woche ${w + 1}: ${Math.round(x * 100)} %`));
  }
});

test('Rechenwege anderer Länder kommen nur, wenn Eltern sie einschalten, und erst, wenn der eigene Weg auf ★★★ steht', () => {
  for (const klasse of KLASSEN_DA) {
    const ohne = simuliereKind('stark', klasse);
    assert.deepEqual(ohne.log.filter((l) => ALLE_TYPEN[l.typ]?.wege).map((l) => l.typ), [], `Klasse ${klasse}: ohne Schalter`);
    const mit = simuliereKind('stark', klasse, { wege: true });
    for (const t of new Set(mit.log.filter((l) => ALLE_TYPEN[l.typ]?.wege).map((l) => l.typ))) {
      const i = mit.log.findIndex((l) => l.typ === t), nach = ALLE_TYPEN[t].nach;
      const vorher = mit.log.slice(0, i).findLast((l) => l.typ === nach);
      assert.ok(vorher && vorher.niveauDanach >= 3, `Klasse ${klasse}: ${t} kam vor ★★★ in ${nach}`);
    }
  }
  // Ein starkes Kind in Klasse 3 mit Schalter bekommt sie auch wirklich.
  const mit = simuliereKind('stark', 3, { wege: true });
  assert.ok(mit.log.some((l) => l.typ === 'minusErgaenzen') && mit.log.some((l) => l.typ === 'uhrWorte'));
});

test('Rechenwege anderer Länder zählen nie zur Gesamtnote', () => {
  const s = { ...neueSchule('Mia', { klasse: 3, angelegt: '2026-12-01' }), wege: true };
  verbucheSeite(s, { typ: 'abziehen', nr: 1, niveau: 3, punkte: 10, max: 10 }, '2026-12-02');
  const vorher = gesamtNote(s);
  verbucheSeite(s, { typ: 'minusErgaenzen', nr: 1, niveau: 1, punkte: 2, max: 10 }, '2026-12-02');
  assert.equal(gesamtNote(s), vorher);
  assert.equal(vorher, 1);
});

test('aktiveTypen lässt Rechenwege weg, bis sie eingeschaltet und frei sind', () => {
  const s = neueSchule('Mia', { klasse: 3, angelegt: '2026-12-01' });
  assert.ok(!aktiveTypen(s).includes('minusErgaenzen'));
  s.wege = true;
  assert.ok(!aktiveTypen(s).includes('minusErgaenzen'), 'schriftlich subtrahieren noch nicht auf ★★★');
  s.niveau.abziehen = 3;
  assert.ok(aktiveTypen(s).includes('minusErgaenzen'));
  // Schon geübt bleibt er, solange der Schalter an ist, auch wenn der eigene Weg wieder sinkt.
  verbucheSeite(s, { typ: 'minusErgaenzen', nr: 1, niveau: 1, punkte: 10, max: 10 }, '2026-12-02');
  s.niveau.abziehen = 2;
  assert.ok(aktiveTypen(s).includes('minusErgaenzen'));
  s.wege = false;
  assert.ok(!aktiveTypen(s).includes('minusErgaenzen'));
  // Auf dem Sternplatz von Klasse 3 kommen die Rechenwege aus Klasse 4 ebenso nur mit Schalter.
  assert.ok(!sternTypen(s).naechste.includes('teilenWege'));
});

test('Ein neues Thema beginnt mit einem gelösten Beispiel, nur beim ersten Mal', () => {
  const s = neueSchule('Mia', { klasse: 2, angelegt: '2026-12-01' }), z = zufallMit(4);
  fuelleSeiten(s, z);
  const neu = s.offen.filter((o) => o.warum === 'neu');
  assert.ok(neu.length);
  for (const o of neu) {
    assert.equal(o.beispiel?.typ, o.typ);
    assert.ok(o.beispiel.teile.length);
  }
  const erste = neu[0];
  verbucheSeite(s, { typ: erste.typ, nr: erste.nr, niveau: erste.niveau, punkte: 10, max: 10 }, '2026-12-02');
  legeWeg(s, erste);
  for (let i = 0; i < 20; i += 1) {
    const o = s.offen.find((x) => x.typ === erste.typ);
    if (o) assert.equal(o.beispiel, undefined, 'zweites Beispiel');
    const x = s.offen[0];
    verbucheSeite(s, { typ: x.typ, nr: x.nr, niveau: x.niveau, punkte: 10, max: 10 }, '2026-12-02');
    legeWeg(s, x);
    fuelleSeiten(s, z);
  }
});

test('Ein neues Thema kommt gleich danach noch einmal, wenn die erste Seite nicht sehr gut war', () => {
  for (const [punkte, wieder] of [[7, true], [8, true], [10, false]]) {
    const s = neueSchule('Mia', { klasse: 2, angelegt: '2026-12-01' });
    // Zahlen bis 100 sitzt, Plus und Minus bis 100 ist neu.
    for (let i = 0; i < 2; i += 1) verbucheSeite(s, { typ: 'zahlen100', nr: 6, niveau: 1, punkte: 10, max: 10 }, '2026-12-02');
    verbucheSeite(s, { typ: 'plus100', nr: 12, niveau: 1, punkte, max: 10 }, '2026-12-02');
    const p = planeNaechste(s, []);
    assert.equal(p.typ === 'plus100', wieder, `${punkte} von 10: ${p.typ}`);
    if (wieder) {
      assert.equal(p.warum, 'ueben');
      // Nach der zweiten Seite gilt wieder das Abwechseln.
      verbucheSeite(s, { typ: 'plus100', nr: 12, niveau: 1, punkte, max: 10 }, '2026-12-03');
      assert.ok(EINSTIEG === 2 && planeNaechste(s, []).warum === 'neu');
    }
  }
});

test('Ein Thema auf „warten“ kommt nie neu; eines, das schon wackelt, wird weiter geübt', () => {
  for (const klasse of KLASSEN_DA) {
    const { TYP_IDS, TYPEN } = klasseVon({ klasse });
    // Ein Thema mitten im Buch, auf dem etwas aufbaut, wenn es eins gibt.
    const t = TYP_IDS.find((x, i) => i > 2 && TYP_IDS.some((y) => (TYPEN[y].braucht ?? []).includes(x))) ?? TYP_IDS[3];
    const r = simuliereKind('normal', klasse, { themen: { [t]: 'warten' } });
    assert.ok(!r.log.some((l) => l.typ === t), `Klasse ${klasse}: ${t} kam trotz „warten“`);
    // Was darauf aufbaut, wartet mit.
    for (const y of TYP_IDS.filter((x) => (TYPEN[x].braucht ?? []).includes(t))) assert.ok(!r.log.some((l) => l.typ === y), `Klasse ${klasse}: ${y} baut auf ${t} auf`);
  }
  const s = neueSchule('Mia', { klasse: 2, angelegt: '2026-12-01' });
  for (let i = 0; i < 2; i += 1) verbucheSeite(s, { typ: 'zahlen100', nr: 6, niveau: 1, punkte: 4, max: 10 }, '2026-12-02');
  assert.ok(setzeThema(s, 'zahlen100', 'warten'));
  assert.ok(planbareTypen(s).includes('zahlen100'), 'wackelt, also weiter üben');
  for (let i = 0; i < 5; i += 1) verbucheSeite(s, { typ: 'zahlen100', nr: 6, niveau: 1, punkte: 10, max: 10 }, '2026-12-03');
  assert.ok(!planbareTypen(s).includes('zahlen100'), 'sitzt, also warten');
});

test('Ein Thema auf „jetzt“ kommt in den nächsten zwei normalen Seiten; fehlt eine Grundlage, kommt zuerst sie', () => {
  const s = neueSchule('Mia', { klasse: 2, angelegt: '2026-12-01' });
  for (let i = 0; i < 3; i += 1) for (const typ of ['zahlen100', 'plus100']) verbucheSeite(s, { typ, nr: 6, niveau: 1, punkte: 10, max: 10 }, '2026-12-02');
  // Das Einmaleins braucht Verdoppeln, das noch nie dran war: erst Verdoppeln, als Grundlage.
  assert.ok(setzeThema(s, 'einmaleins2', 'jetzt'));
  const zwei = () => { const l = []; for (let i = 0; i < 2; i += 1) { const p = planeNaechste(s, []); l.push(p); verbucheSeite(s, { typ: p.typ, nr: 1, niveau: 1, punkte: 10, max: 10 }, '2026-12-04'); } return l; };
  const vorher = zwei();
  const g = vorher.find((p) => p.typ === 'verdoppeln');
  assert.ok(g, JSON.stringify(vorher));
  assert.equal(g.grundlage, 'einmaleins2');
  verbucheSeite(s, { typ: 'verdoppeln', nr: 24, niveau: 1, punkte: 10, max: 10 }, '2026-12-04');
  assert.ok(zwei().some((p) => p.typ === 'einmaleins2'));
  // Höchstens drei auf „jetzt“.
  assert.ok(setzeThema(s, 'verdoppeln', 'jetzt'));
  assert.ok(setzeThema(s, 'ergaenzen100', 'jetzt'));
  assert.equal(setzeThema(s, 'plus100', 'jetzt'), false);
  assert.ok(setzeThema(s, 'verdoppeln', 'normal'));
  assert.ok(setzeThema(s, 'plus100', 'jetzt'));
  assert.equal(setzeThema(s, 'stellen', 'jetzt'), false, 'kein Typ dieser Klasse');
});
