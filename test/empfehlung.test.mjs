// Was Frau Eule empfiehlt, über viele Tage (docs/schule.md#was-die-lehrerin-auswählt): Ein Kind macht 40 Tage lang je
// sechs Seiten, abwechselnd von den offenen Plätzen. Wie gut es eine Seite schafft, hängt an seinem Können je Typ.
import test from 'node:test';
import assert from 'node:assert/strict';
import { neueSchule, fuelleSeiten, legeWeg, verbucheSeite, sternStand, sternTypen, haengendeTypen, planeStern, FOLGE_MAX, LIEGT_MAX } from '../js/schule/noten.js';
import { klasseVon, KLASSEN_DA, naechsteKlasse, klasseDesTyps } from '../js/schule/klassen.js';

const zufallMit = (saat) => { let a = saat >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// wahl: 'rund' nimmt die offenen Seiten reihum, 'erste' immer die erste (wie ein Tipp aufs Heft), 'stern' immer die
// Sternseite, wenn eine da ist.
function simuliere({ klasse, start = 'normal', koennen = 0.95, je = {}, tage = 40, proTag = 6, saat = 1, wahl = 'rund' }) {
  const z = zufallMit(saat), s = neueSchule('Sim', { klasse, angelegt: '2026-01-01', start });
  const log = [];
  for (let tag = 0, i = 0; tag < tage; tag += 1) {
    const datum = new Date(Date.UTC(2026, 0, 1 + tag)).toISOString().slice(0, 10);
    for (let n = 0; n < proTag; n += 1, i += 1) {
      fuelleSeiten(s, z);
      const seite = wahl === 'erste' ? s.offen[0] : wahl === 'stern' ? s.offen.find((o) => o.stern || o.niveau >= 4) ?? s.offen[0] : s.offen[i % s.offen.length];
      // Je Stern etwas schwerer, dazu ein wenig Streuung.
      const anteil = Math.max(0, Math.min(1, (je[seite.typ] ?? koennen) - 0.05 * (seite.niveau - 1) + (z() - 0.5) * 0.1));
      verbucheSeite(s, { typ: seite.typ, nr: seite.nr, niveau: seite.niveau, punkte: Math.round(anteil * 20), max: 20 }, datum);
      log.push({ typ: seite.typ, niveau: seite.niveau, platz: seite.platz, warum: seite.warum, stern: Boolean(seite.stern) || seite.niveau >= 4 });
      legeWeg(s, seite);
    }
  }
  const eigene = log.filter((l) => !l.stern && klasseVon(s).TYPEN[l.typ]).map((l) => l.typ);
  let lauf = 0, laengsterLauf = 0;
  eigene.forEach((t, i) => { lauf = t === eigene[i - 1] ? lauf + 1 : 1; laengsterLauf = Math.max(laengsterLauf, lauf); });
  const anzahl = Object.fromEntries(klasseVon(s).TYP_IDS.map((t) => [t, eigene.filter((x) => x === t).length]));
  return { s, log, nie: klasseVon(s).TYP_IDS.filter((t) => !log.some((l) => l.typ === t)), laengsterLauf, anzahl, eigene };
}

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
    const n = klasseVon(r.s).TYP_IDS.map((t) => spaeter.filter((x) => x === t).length);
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
  // Klasse 4 hat mit den Rechenwegen anderer Länder 18 Typen; 50 Tage zu je 6 Seiten reichen dann für alle.
  for (const klasse of [2, 4]) {
    const r = simuliere({ klasse, koennen: 0.85, tage: 50 }), { TYP_IDS } = klasseVon(r.s);
    assert.ok(TYP_IDS.every((t) => r.s.niveau[t] >= 2), `Klasse ${klasse}: ${JSON.stringify(r.s.niveau)}`);
    assert.deepEqual(haengendeTypen(r.s), [], `Klasse ${klasse}`);
  }
});
