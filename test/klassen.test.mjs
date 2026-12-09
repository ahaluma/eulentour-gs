// Die Klassen der Schule (docs/schule.md#klassen): Typen je Klasse, Klassenwechsel, Antworten zum Wählen.
import test from 'node:test';
import assert from 'node:assert/strict';
import { KLASSEN, KLASSEN_DA, klasseVon, klasseDa, klasseZumAlter, seitenName, ALLE_TYPEN, klasseDesTyps } from '../js/schule/klassen.js';
import { neueSchule, wechsleKlasse, fuelleSeiten, verbucheSeite, verbucheHeft, sammleFehler, sternStand, sternTypen } from '../js/schule/noten.js';
import { werteTeil } from '../js/schule/aufgaben.js';
import { waehle, zahl, frageSchluessel, hatDoppelte, ohneDoppelte } from '../js/schule/bausteine.js';
import { pruefe, werteVersuche } from '../js/schule/hilfen.js';

const zufallMit = (saat) => { let a = saat >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

test('Die Typen aller Klassen haben eigene Namen, und jede Klasse kennt ihre Typen', () => {
  assert.deepEqual(KLASSEN, [1, 2, 3, 4]);
  assert.ok(KLASSEN_DA.includes(3));
  const ids = KLASSEN_DA.flatMap((k) => klasseVon({ klasse: k }).TYP_IDS);
  assert.equal(new Set(ids).size, ids.length, 'ein Typname kommt in zwei Klassen vor');
  for (const t of ids) assert.ok(ALLE_TYPEN[t].name && seitenName(t) === ALLE_TYPEN[t].name);
  for (const k of KLASSEN_DA) for (const t of klasseVon({ klasse: k }).TYP_IDS) {
    assert.equal(klasseDesTyps(t).klasse, k);
    for (const b of ALLE_TYPEN[t].braucht ?? []) assert.ok(klasseVon({ klasse: k }).TYPEN[b], `${t} braucht ${b} aus einer anderen Klasse`);
    for (const a of ALLE_TYPEN[t].aus ?? []) assert.ok(klasseVon({ klasse: k - 1 }).TYPEN[a], `${t}: Vorläufer ${a} fehlt in Klasse ${k - 1}`);
  }
  assert.equal(seitenName('fehler'), 'Aufgaben von neulich');
  // Ein Stand ohne Klasse übt Klasse 3.
  assert.equal(klasseVon({}).klasse, 3);
});

test('Das Alter schlägt eine Klasse vor, die es gibt', () => {
  for (const alter of [6, 7, 8, 9, 10, null]) assert.ok(klasseDa(klasseZumAlter(alter)));
  assert.equal(klasseZumAlter(8), 3);
});

test('Ein neues Schulkind bekommt die Typen seiner Klasse, eine Klasse, die es nicht gibt, wird Klasse 3', () => {
  for (const k of KLASSEN_DA) {
    const s = neueSchule('Mia', { klasse: k, angelegt: '2026-12-01' });
    assert.equal(s.klasse, k);
    assert.deepEqual(Object.keys(s.niveau), klasseVon(s).TYP_IDS);
  }
  const fremd = neueSchule('Mia', { klasse: 7, angelegt: '2026-12-01' });
  assert.equal(fremd.klasse, 3);
});

test('Verbuchte Seiten und Heftseiten tragen die Klasse; die Fehlerseite nimmt nur Aufgaben der jetzigen Klasse', () => {
  const s = neueSchule('Mia', { klasse: 3, angelegt: '2026-12-01' }), z = zufallMit(3);
  fuelleSeiten(s, z);
  const seite = s.offen[0];
  verbucheSeite(s, { typ: seite.typ, nr: seite.nr, niveau: seite.niveau, punkte: 1, max: 4 }, '2026-12-01');
  const w = { punkte: 0, max: 1, eingaben: [], aufgaben: seite.aufgaben.map((a) => ({ teile: a.teile.map(() => ({ fehlversuche: 3, richtig: false })) })) };
  verbucheHeft(s, seite, w, 6, '2026-12-01');
  assert.equal(s.seiten.at(-1).klasse, 3);
  assert.equal(s.hefte.at(-1).klasse, 3);
  assert.ok(sammleFehler(s).length > 0);
  s.hefte.at(-1).klasse = 2;
  assert.equal(sammleFehler(s).length, 0);
});

test('Ein Klassenwechsel behält Noten und parkt die offenen Seiten der alten Klasse', () => {
  const s = neueSchule('Mia', { klasse: 3, angelegt: '2026-12-01' });
  fuelleSeiten(s, zufallMit(1));
  const offen = s.offen;
  assert.equal(wechsleKlasse(s, 3), false, 'dieselbe Klasse ändert nichts');
  assert.equal(wechsleKlasse(s, 9), false, 'eine Klasse, die es nicht gibt, ändert nichts');
  const andere = KLASSEN_DA.find((k) => k !== 3);
  if (!andere) return;
  assert.equal(wechsleKlasse(s, andere), true);
  assert.equal(s.klasse, andere);
  assert.deepEqual(s.offen, []);
  for (const t of klasseVon(s).TYP_IDS) assert.ok(s.niveau[t] >= 1);
  wechsleKlasse(s, 3);
  assert.equal(s.offen, offen, 'zurück in Klasse 3 liegen die alten Seiten wieder offen');
});

test('Sternthemen: Klasse 3 zählt ihre Typen mit Niveau 4 und die Typen der nächsten Klasse mit Vorläufern', () => {
  const s = neueSchule('Mia', { klasse: 3, angelegt: '2026-12-01' });
  const st = sternStand(s), { eigene, naechste } = sternTypen(s);
  assert.equal(st.naechste, 4);
  assert.equal(st.von, eigene.length + naechste.length);
  assert.equal(st.bereit, false);
  assert.deepEqual(sternTypen(s).frei, [], 'am Anfang ist kein Sternthema frei');
});

test('Antworten zum Wählen: ein Knopf ist die Antwort, ein Punkt', () => {
  const t = waehle('347 ? 374', ['<', '>', '='], '<', { art: 'vergleich', x: 347, y: 374 });
  assert.equal(t.art, 'wahl');
  assert.deepEqual(werteTeil(t, '<'), { punkte: 1, max: 1 });
  assert.deepEqual(werteTeil(t, '>'), { punkte: 0, max: 1 });
  assert.deepEqual(werteTeil(t, ''), { punkte: 0, max: 1 });
  assert.equal(pruefe(t, '<').richtig, true);
  assert.equal(pruefe(t, '=').richtig, false);
  const w = werteVersuche({ aufgaben: [{ teile: [t] }] }, [[{ fehlversuche: 1, richtig: true }]]);
  assert.equal(w.punkte, 0.5);
});

test('Start leicht, normal, stark: Niveau zu Beginn und was zuerst drankommt', async () => {
  const { planeSeiten, startNiveau } = await import('../js/schule/noten.js');
  const { TYPEN } = await import('../js/schule/aufgaben.js');
  assert.deepEqual(['leicht', 'normal', 'stark'].map((s) => startNiveau(s, 3)), [1, 2, 3]);
  const leicht = neueSchule('Mia', { klasse: 3, angelegt: '2026-12-01', start: 'leicht' });
  assert.ok(Object.values(leicht.niveau).every((n) => n === 1));
  const [erste, zweite] = planeSeiten(leicht);
  assert.ok(TYPEN[erste.typ].einfach && TYPEN[zweite.typ].einfach, `${erste.typ}, ${zweite.typ}`);
  const stark = neueSchule('Mia', { klasse: 3, angelegt: '2026-12-01', start: 'stark' });
  assert.equal(stark.niveau.stellen, 3);
  assert.ok(!TYPEN[planeSeiten(stark)[0].typ].einfach);
  // Ein alter Stand ohne Start bekommt die Grundlagen zuletzt, wie ein starkes Kind.
  const alt = neueSchule('Mia', { klasse: 3, angelegt: '2026-12-01' });
  delete alt.start;
  assert.ok(!TYPEN[planeSeiten(alt)[1].typ].einfach);
});

test('Typische Fehler der neuen Typen bekommen einen gezielten Satz', async () => {
  const { hilfeNach } = await import('../js/schule/hilfen.js');
  const teil = (art, w, antwort) => ({ text: '', antwort, art: 'zahl', hilfe: { art, ...w } });
  const fehler = (t, x) => hilfeNach(t, 1, x).fehler ?? '';
  assert.match(fehler(teil('tausenderbuch', { n: 347, wort: 'unter', d: 10 }, 357), 348), /10 mehr/);
  assert.match(fehler(teil('euroCent', { e: 3, c: 45 }, 345), 75), /100 Cent/);
  assert.match(fehler(teil('sach1', { op: '−', a: 80, b: 25, wort: 'weg' }, 55), 105), /minus/);
  assert.match(fehler(teil('tausch', { x: 7, y: 3 }, 7), 21), /fehlt/);
  assert.match(fehler(teil('figurFolge', { a: 3, d: 2, n: 6 }, 13), 15), /Schritte/);
});

test('Wege im Plan bleiben im Plan und landen auf dem richtigen Feld', async () => {
  const { baueSeite } = await import('../js/schule/aufgaben.js');
  for (let saat = 1; saat <= 30; saat += 1) for (const n of [1, 2, 3]) {
    for (const a of baueSeite('lage', n, zufallMit(saat)).aufgaben) for (const t of a.teile) {
      if (t.hilfe.art !== 'planWeg') continue;
      assert.ok(t.antwort >= 1 && t.antwort <= 20);
      assert.equal(t.hilfe.zuege.length, n);
    }
  }
});

test('Jede Seite jeder Klasse ist lösbar: ganze Zahlen oder ein Knopf, höchstens sieben Ziffern', async () => {
  const { werteSeite } = await import('../js/schule/aufgaben.js');
  for (const k of KLASSEN_DA) {
    const kl = klasseVon({ klasse: k });
    for (let saat = 1; saat <= 40; saat += 1) for (const typ of kl.TYP_IDS) for (const niveau of [1, 2, 3]) {
      const seite = kl.baueSeite(typ, niveau, zufallMit(saat * 31 + niveau));
      assert.ok(seite.aufgaben.length >= 2 && seite.aufgaben.length <= 5, `${typ} ${niveau}: ${seite.aufgaben.length} Aufgaben`);
      for (const a of seite.aufgaben) {
        assert.ok(a.titel && a.teile.length, `${typ} ${niveau}: leere Aufgabe`);
        for (const t of a.teile) {
          assert.ok(!/undefined|NaN|null/.test(t.text + a.titel), `${typ} ${niveau}: ${a.titel} ${t.text}`);
          if (t.art === 'wahl') assert.ok(t.wahl.includes(t.antwort), `${typ}: ${t.text}`);
          else for (const w of [].concat(t.antwort)) assert.ok(Number.isInteger(w) && w >= 0 && String(w).length <= 7, `${typ} ${niveau}: ${t.text} → ${w}`);
        }
      }
      const w = werteSeite(seite, seite.aufgaben.map((a) => a.teile.map((t) => t.antwort)));
      assert.equal(w.punkte, w.max);
    }
  }
});

test('Übergang: Sitzt Stellenwerte auf ★★★, liegt „Zahlen bis zur Million“ aus Klasse 4 auf dem Sternplatz', async () => {
  const { planeStern, fuelleSeiten } = await import('../js/schule/noten.js');
  const s = neueSchule('Mia', { klasse: 3, angelegt: '2026-12-01', start: 'stark' });
  assert.equal(planeStern(s), null);
  s.niveau.stellen = 3;
  verbucheSeite(s, { typ: 'stellen', nr: 12, niveau: 3, punkte: 9, max: 10 }, '2026-12-02');
  s.niveau.stellen = 3;
  assert.deepEqual(planeStern(s), { typ: 'millionen', warum: 'neu' });
  fuelleSeiten(s, zufallMit(2));
  const stern = s.offen.find((x) => x.platz === 'stern');
  assert.equal(stern.typ, 'millionen');
  assert.equal(stern.stern, true);
  assert.ok(stern.nr > 200);
  // Wechselt das Kind in Klasse 4, gehört der Typ zu seiner Klasse; Klasse 4 hat keinen Sternplatz mehr.
  wechsleKlasse(s, 4);
  assert.equal(planeStern(s), null);
  assert.equal(sternStand(s).naechste, null);
});

test('Klasse 2 bleibt im Zahlenraum bis 100, und ihre typischen Fehler bekommen einen gezielten Satz', async () => {
  const { hilfeNach } = await import('../js/schule/hilfen.js');
  const kl = klasseVon({ klasse: 2 });
  // Geld und Länge rechnen in Cent und Zentimetern um, alles andere bleibt bis 100.
  for (let saat = 1; saat <= 40; saat += 1) for (const typ of kl.TYP_IDS.filter((t) => !['geld2', 'laenge2'].includes(t))) for (const n of [1, 2, 3]) {
    for (const a of kl.baueSeite(typ, n, zufallMit(saat)).aufgaben) for (const t of a.teile) {
      if (t.art !== 'wahl') assert.ok(t.antwort <= 100, `${typ} ${n}: ${t.text} → ${t.antwort}`);
      for (const z of `${a.titel} ${t.text}`.match(/\d+/g) ?? []) assert.ok(Number(z) <= 100, `${typ} ${n}: ${a.titel} ${t.text}`);
    }
  }
  const teil = (art, w, antwort) => ({ text: '', antwort, art: 'zahl', hilfe: { art, ...w } });
  const fehler = (t, x) => hilfeNach(t, 1, x).fehler ?? '';
  assert.match(fehler(teil('zehnerEiner', { z: 7, e: 4, dreh: true }, 74), 47), /Zehner kommen nach vorn/);
  assert.match(fehler(teil('zahlwort100', { n: 43 }, 43), 34), /Zahlendreher/);
  assert.match(fehler(teil('halbieren', { n: 30 }, 15), 60), /Doppelte/);
  assert.match(fehler(teil('platzPlus', { t: 12, s: 40 }, 28), 52), /minus/);
  assert.match(fehler(teil('rueck2', { preis: 35, bezahlt: 50 }, 15), 35), /minus/);
});

test('Übergang: Sitzt „Zahlen bis 100“ in Klasse 2, kommen Zahlen bis 1000 aus Klasse 3 auf den Sternplatz', async () => {
  const { planeStern, fuelleSeiten } = await import('../js/schule/noten.js');
  const s = neueSchule('Ole', { klasse: 2, angelegt: '2026-12-01', start: 'stark' });
  assert.equal(planeStern(s), null);
  s.niveau.zahlen100 = 3;
  verbucheSeite(s, { typ: 'zahlen100', nr: 6, niveau: 3, punkte: 10, max: 10 }, '2026-12-02');
  s.niveau.zahlen100 = 3;
  const plan = planeStern(s);
  assert.ok(['stellen', 'ordnen'].includes(plan.typ), plan.typ);
  fuelleSeiten(s, zufallMit(4));
  const stern = s.offen.find((x) => x.platz === 'stern');
  assert.equal(stern.stern, true);
  assert.equal(klasseDesTyps(stern.typ).klasse, 3);
  assert.equal(sternStand(s).naechste, 3);
});

test('Klasse 1 bleibt bis 20, hat höchstens vier Aufgaben je Seite und kommt in Klasse 2 auf den Sternplatz', async () => {
  const { planeStern } = await import('../js/schule/noten.js');
  const kl = klasseVon({ klasse: 1 });
  assert.equal(kl.vorlesen, 'immer');
  for (let saat = 1; saat <= 40; saat += 1) for (const typ of kl.TYP_IDS) for (const n of [1, 2, 3]) {
    const seite = kl.baueSeite(typ, n, zufallMit(saat));
    assert.ok(seite.aufgaben.length <= 4);
    for (const a of seite.aufgaben) for (const t of a.teile) if (t.art !== 'wahl') assert.ok(t.antwort <= 20, `${typ} ${n}: ${t.text} → ${t.antwort}`);
  }
  const s = neueSchule('Ida', { klasse: 1, angelegt: '2026-12-01', start: 'stark' });
  s.niveau.plus20 = 3;
  verbucheSeite(s, { typ: 'plus20', nr: 20, niveau: 3, punkte: 10, max: 10 }, '2026-12-02');
  s.niveau.plus20 = 3;
  assert.ok(['plus100', 'verdoppeln'].includes(planeStern(s).typ), planeStern(s).typ);
  assert.equal(klasseZumAlter(6), 1);
});

test('Vorlesen: Rechenzeichen werden Wörter, die Lücke wird „wie viel“, Knöpfe werden genannt', async () => {
  const { sprechbar, vorleseText } = await import('../js/schule/vorlesen.js');
  assert.equal(sprechbar('8 + ? = 10'), '8 plus wie viel gleich 10');
  assert.equal(sprechbar('1Z 4E'), '1 Zehner 4 Einer');
  assert.equal(sprechbar('Ein Eis kostet 35 ct.'), 'Ein Eis kostet 35 Cent.');
  assert.equal(vorleseText({ titel: 'Rechne.', teile: [{ art: 'zahl', text: '7 − 3' }, { art: 'zahl', text: 'Es ist', einheit: 'Uhr' }] }), 'Rechne. 7 minus 3 gleich? Es ist wie viel Uhr?');
  assert.equal(vorleseText({ titel: 'Vergleiche. Tippe <, > oder =.', teile: [waehle('5 ? 9', ['<', '>', '='], '<')] }), 'Vergleiche. Tippe kleiner, größer oder gleich. 5 Lücke 9. Tippe kleiner, größer oder gleich.');
  // Jede Aufgabe der Klassen 1 und 2 ergibt einen Satz ohne Zeichen, die die Stimme nicht spricht.
  for (const k of [1, 2]) {
    const kl = klasseVon({ klasse: k });
    for (const typ of kl.TYP_IDS) for (const n of [1, 2, 3]) for (const a of kl.baueSeite(typ, n, zufallMit(n)).aufgaben) {
      const satz = vorleseText(a);
      assert.doesNotMatch(satz, /(^|\s)[+−·<>=](\s|$)|undefined/, `${typ}: ${satz}`);
    }
  }
});

test('Die Hilfen der Klassen überschreiben einander nicht', async () => {
  const fs = await import('node:fs');
  const dateien = fs.readdirSync(new URL('../js/schule/', import.meta.url)).filter((f) => /^hilfen-.*\.js$/.test(f));
  const quelle = fs.readFileSync(new URL('../js/schule/hilfen.js', import.meta.url), 'utf8');
  const eigene = [...quelle.slice(quelle.indexOf('export const HILFEN = {'), quelle.indexOf('  ...HILFEN_')).matchAll(/^ {2}(\w+): /gm)].map((m) => m[1]);
  const wo = new Map(eigene.map((k) => [k, 'hilfen.js']));
  for (const f of dateien) {
    const m = await import(`../js/schule/${f}`);
    for (const k of Object.keys(Object.values(m).find((v) => v && typeof v === 'object' && !Array.isArray(v)) ?? {})) {
      assert.ok(!wo.has(k), `${k} steht in ${wo.get(k)} und ${f}`);
      wo.set(k, f);
    }
  }
});

test('Auf keiner Seite steht dieselbe Aufgabe oder dieselbe Frage zweimal, und jede Frage hat genau eine Lösung', () => {
  for (const k of KLASSEN_DA) {
    const kl = klasseVon({ klasse: k });
    for (const typ of kl.TYP_IDS) {
      for (let niveau = 1; niveau <= kl.maxNiveau(typ); niveau += 1) {
        for (let saat = 1; saat <= 150; saat += 1) {
          const seite = kl.baueSeite(typ, niveau, zufallMit(saat * 31 + niveau)), wo = `Klasse ${k}, ${typ}, Niveau ${niveau}, Saat ${saat}`;
          const ganze = seite.aufgaben.map((a) => JSON.stringify(a));
          assert.equal(new Set(ganze).size, ganze.length, `${wo}: eine Aufgabe doppelt`);
          const fragen = seite.aufgaben.flatMap((a) => a.teile.map((t) => [frageSchluessel(a, t), t.text]));
          const doppelt = fragen.find(([f], i) => fragen.findIndex(([g]) => g === f) !== i);
          assert.ok(!doppelt, `${wo}: „${doppelt?.[1]}“ steht zweimal da`);
          assert.ok(!hatDoppelte(seite.aufgaben), wo);
          for (const a of seite.aufgaben) {
            // In einem Kasten hat jede Zeile einen eigenen Text, sonst weiß das Kind nicht, welche Lösung wohin gehört.
            const texte = a.teile.map((t) => `${t.text}|${t.einheit ?? ''}`);
            assert.equal(new Set(texte).size, texte.length, `${wo}: zwei gleiche Zeilen in „${a.titel}“`);
            for (const t of a.teile) {
              if (t.art === 'wahl') {
                assert.equal(new Set(t.wahl.map(String)).size, t.wahl.length, `${wo}: Knöpfe doppelt bei „${t.text}“`);
                assert.equal(t.wahl.filter((w) => String(w) === String(t.antwort)).length, 1, `${wo}: „${t.text}“`);
              } else if (t.art === 'alle') {
                assert.ok(t.antwort.length > 0 && new Set(t.antwort).size === t.antwort.length, `${wo}: „${t.text}“`);
              } else assert.ok(Number.isFinite(t.antwort), `${wo}: „${t.text}“ → ${t.antwort}`);
            }
          }
        }
      }
    }
  }
});

test('Dieselbe Frage zählt als doppelt, auch in zwei Kästen; gleicher Text zu anderen Zahlen nicht', () => {
  const mal = (x, y) => zahl(`${x} · ${y}`, x * y, null, { art: 'mal', x, y });
  const kasten = (...teile) => ({ typ: 't', titel: 'Rechne.', teile });
  assert.ok(hatDoppelte([kasten(mal(4, 3), mal(6, 7)), kasten(mal(8, 2), mal(4, 3))]));
  assert.ok(!hatDoppelte([kasten(mal(4, 3), mal(6, 7)), kasten(mal(8, 2), mal(3, 4))]));
  // „Pfeil A“ an zwei verschiedenen Zahlenstrahlen ist zweimal eine andere Frage.
  const pfeil = (start) => ({ typ: 'strahl', titel: 'Welche Zahlen gehören zu den Pfeilen?', teile: [zahl('Pfeil A', start + 30, null, { art: 'pfeil', start, schritt: 10, i: 3 })] });
  assert.ok(!hatDoppelte([pfeil(100), pfeil(500)]));
  assert.ok(hatDoppelte([pfeil(100), pfeil(100)]));
  // Ohne Rechenart hängt die Frage an ihrem Kasten.
  const ecken = (form) => ({ typ: 'lage', titel: `Das ist ein ${form}.`, teile: [{ text: 'Wie viele Ecken?', antwort: 4, art: 'zahl' }] });
  assert.ok(!hatDoppelte([ecken('Quadrat'), ecken('Rechteck')]));
  // Gibt es nur doppelte Seiten, bleibt es nach den Versuchen beim letzten Bau, statt endlos zu bauen.
  let gebaut = 0;
  const immerDoppelt = () => { gebaut += 1; return [kasten(mal(2, 2)), kasten(mal(2, 2))]; };
  assert.equal(ohneDoppelte(immerDoppelt, 7).length, 2);
  assert.equal(gebaut, 7);
});

test('Auf der Fehlerseite steht keine Frage doppelt: Gleiches kommt einmal, Überschneidendes beim nächsten Mal', () => {
  const s = neueSchule('Mia', { klasse: 3, angelegt: '2026-12-01' });
  const mal = (x, y) => zahl(`${x} · ${y}`, x * y, null, { art: 'mal', x, y });
  const kasten = (...teile) => ({ typ: 'einmaleins', titel: 'Rechne.', teile });
  const falsch = (auf) => auf.map((a) => a.teile.map(() => [3, false]));
  const heft = (aufgaben) => ({ typ: 'einmaleins', klasse: 3, niveau: 2, nr: 56, aufgaben, versuche: falsch(aufgaben) });
  const gleich = kasten(mal(4, 3), mal(6, 7));
  const alt = heft([gleich, kasten(mal(8, 9), mal(5, 5))]);
  const neu = heft([kasten(mal(2, 9)), structuredClone(gleich), kasten(mal(5, 5), mal(3, 3))]);
  s.hefte = [alt, neu];
  const l = sammleFehler(s);
  const texte = l.map(({ heft: h, a }) => h.aufgaben[a].teile.map((t) => t.text).join(', '));
  // Neueste zuerst; der gleiche Kasten nur einmal; „5 · 5, 3 · 3“ und „8 · 9, 5 · 5“ teilen sich „5 · 5“.
  assert.deepEqual(texte, ['2 · 9', '4 · 3, 6 · 7', '5 · 5, 3 · 3']);
  assert.deepEqual(l[1].auch.map(({ heft: h, a }) => [h === alt, a]), [[true, 0]]);
  // Auf der Fehlerseite gilt der gleiche Kasten von beiden Seiten als nachgeholt, „8 · 9, 5 · 5“ kommt beim nächsten Mal.
  fuelleSeiten(s, zufallMit(3));
  const fehler = s.offen.find((x) => x.platz === 'fehler');
  assert.ok(fehler && !hatDoppelte(fehler.aufgaben));
  assert.deepEqual(alt.nachgeholt, [0]);
  assert.deepEqual(sammleFehler(s).map(({ heft: h, a }) => [h === alt, a]), [[true, 1]]);
});

test('Die Themen des Bildungsplans sind da: Lage, Spiegeln, Daten, Zufall, gerade und ungerade, Gewichte, dm, Fehler finden', async () => {
  const { typischerFehler } = await import('../js/schule/klasse4.js');
  // Welche Rechenarten auf den Seiten eines Typs vorkommen, über viele Seiten und alle Niveaus.
  const arten = (klasse, typ, niveaus = [1, 2, 3]) => {
    const kl = klasseVon({ klasse }), l = new Set();
    for (let saat = 1; saat <= 30; saat += 1) for (const n of niveaus) for (const a of kl.baueSeite(typ, n, zufallMit(saat)).aufgaben) for (const t of a.teile) l.add(t.hilfe.art);
    return l;
  };
  const hat = (klasse, typ, liste, niveaus) => { const l = arten(klasse, typ, niveaus); for (const art of liste) assert.ok(l.has(art), `Klasse ${klasse}, ${typ}: ${art} fehlt`); };
  hat(1, 'lage1', ['lageNachbar', 'planWeg', 'spiegelKaestchen', 'spiegelSpalte']);
  hat(1, 'daten1', ['strichliste', 'ablesen', 'chance', 'eher']);
  hat(2, 'lage2', ['planWeg', 'planNachbar', 'spiegelKaestchen', 'spiegelSpalte']);
  hat(2, 'daten2', ['chance', 'wuerfelChance']);
  hat(2, 'verdoppeln', ['geradeUngerade'], [1]);
  hat(2, 'laenge2', ['schwerer'], [1]);
  hat(2, 'laenge2', ['waageSeite', 'waageAusgleich'], [2]);
  hat(4, 'spiegeln4', ['spiegelKaestchen', 'spiegelSpalte', 'vergroessern', 'verkleinern', 'flaecheVergroessert']);
  hat(4, 'kommaGroessen', ['umrechnenGr', 'zurueckGr'], [2]);
  hat(4, 'addSub4', ['rechnungPruefen'], [2]);
  // Gerade und ungerade, die Waage und das Finden von Fehlern stimmen.
  const k2 = klasseVon({ klasse: 2 }), k4 = klasseVon({ klasse: 4 });
  for (let saat = 1; saat <= 30; saat += 1) {
    for (const a of k2.baueSeite('verdoppeln', 3, zufallMit(saat)).aufgaben) for (const t of a.teile) if (t.hilfe.art === 'geradeUngerade') assert.equal(t.antwort, Number(t.text) % 2 ? 'ungerade' : 'gerade');
    for (const a of k2.baueSeite('laenge2', 2, zufallMit(saat)).aufgaben) for (const t of a.teile) if (t.hilfe.art === 'waageAusgleich') assert.ok(t.antwort > 0 && t.antwort === Math.abs(t.hilfe.li - t.hilfe.re));
    for (const a of k4.baueSeite('addSub4', 3, zufallMit(saat)).aufgaben) {
      const [p, r] = a.teile;
      if (p.hilfe.art !== 'rechnungPruefen') continue;
      assert.equal(p.antwort, p.hilfe.gezeigt === r.antwort ? 'stimmt' : 'falsch');
    }
  }
  // Typische Fehler: Übertrag vergessen, beim Minus die kleinere von der größeren Ziffer abgezogen.
  assert.equal(typischerFehler(17146, 17923, '+'), 24069);
  assert.equal(typischerFehler(503, 248, '−'), 345);
  assert.notEqual(typischerFehler(1234, 4321, '+'), 5555);
});
