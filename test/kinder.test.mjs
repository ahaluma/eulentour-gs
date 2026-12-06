// Mehrere Schulkinder je Gerät, der eigene Speicher und die Übernahme aus der alten Eulentour (js/kinder.js,
// js/speicher.js, docs/technik.md#speicher).
import test from 'node:test';
import assert from 'node:assert/strict';
import { neueSchule } from '../js/schule/noten.js';
import { lade, speichere, leer, loescheAlles, sicherungText, leseSicherung, NAME, ALT_GEMEINSAM } from '../js/speicher.js';
import { kinderAus, pruefeKind, nameVon, KINDER_MAX } from '../js/kinder.js';

function lagerMit() {
  const m = new Map();
  return { m, getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) };
}

const heft = (name, mehr = {}) => ({ ...neueSchule(name, { angelegt: '2026-12-05', alter: 8 }), ...mehr });
// Ein Lernstand der Eulenwelt, wie ihn die alte Eulentour gespeichert hat. Die Schule liest ihn nicht.
const stand = (name) => ({ version: 2, profil: { name, alter: 6, figur: 'katze' }, wissen: {} });

test('Mehrere Schulkinder werden unter dem eigenen Schlüssel gespeichert und geladen', () => {
  const lager = lagerMit(), daten = leer();
  daten.profile.push({ schule: heft('Ben', { figur: 'fuchs' }) }, { schule: heft('Lea') });
  speichere(daten, lager);
  assert.deepEqual([...lager.m.keys()], [NAME]);
  assert.deepEqual(lade(lager).profile.map(nameVon), ['Ben', 'Lea']);
});

test('Unbrauchbare Einträge fallen weg, höchstens sechs Kinder', () => {
  assert.equal(pruefeKind(null), null);
  assert.equal(pruefeKind({ schule: { kaputt: 1 } }), null);
  assert.equal(pruefeKind({ stand: stand('Mia') }), null, 'ein Kind nur der Vorschule ist kein Schulkind');
  const viele = Array.from({ length: 9 }, (_, i) => ({ schule: heft(`K${i}`) }));
  assert.equal(kinderAus({ profile: viele }).length, KINDER_MAX);
});

test('Eine Sicherung mit unbekanntem Bild, Alter oder unbekannter Klasse lädt, die unbekannten Werte fallen weg', () => {
  const kaputt = heft('Ben', { figur: 'gibtsnicht', alter: '<b>8</b>', klasse: '<i>3</i>' });
  const datei = sicherungText({ version: 1, profile: [{ schule: kaputt }, { schule: heft('Lea', { figur: 'constructor', klasse: 4, alter: 9 }) }], elternSchule: heft('Papa', { figur: 'toString', klasse: 7 }) });
  const daten = leseSicherung(datei);
  const [ben, lea] = daten.profile.map((k) => k.schule);
  assert.equal(ben.figur, undefined, 'ein Bild, das es nicht gibt, fällt weg; das Kind wählt beim Start ein neues');
  assert.equal(ben.alter, undefined);
  assert.equal(ben.klasse, 3);
  assert.equal(lea.figur, undefined, 'Namen aus dem Prototyp sind keine Bilder');
  assert.equal(lea.klasse, 4);
  assert.equal(lea.alter, 9);
  assert.equal(daten.elternSchule.figur, undefined);
  assert.equal(daten.elternSchule.klasse, 3);
  assert.equal(pruefeKind({ schule: heft('Mo', { figur: 'fuchs', klasse: 2 }) }).schule.figur, 'fuchs', 'bekannte Werte bleiben');
});

test('Beim ersten Start übernimmt die Schule ihren Teil aus der alten Eulentour, der alte Stand bleibt unberührt', () => {
  const lager = lagerMit();
  const alt = {
    version: 3,
    profile: [{ stand: stand('Mia'), minuten: 15 }, { schule: heft('Ben', { figur: 'fuchs' }), stand: stand('Ben'), minuten: 10 }, { schule: heft('Lea') }],
    eltern: { stand: { ...stand('Papa'), profil: { name: 'Papa', geschlecht: 'junge' } } }, elternSchule: heft('Papa'), einstellungen: { minuten: 20 },
  };
  const text = JSON.stringify(alt);
  lager.setItem(ALT_GEMEINSAM, text);
  const daten = lade(lager);
  assert.deepEqual(daten.profile.map(nameVon), ['Ben', 'Lea'], 'Mia war nur in der Vorschule');
  assert.deepEqual(Object.keys(daten.profile[0]), ['schule'], 'der Lernstand bei der Eule bleibt in der Vorschule');
  assert.equal(daten.profile[0].schule.figur, 'fuchs');
  assert.equal(daten.elternSchule.name, 'Papa');
  assert.equal(daten.elternSchule.geschlecht, 'junge', 'die Stimme der Eltern bleibt');
  assert.equal(lager.getItem(ALT_GEMEINSAM), text, 'der alte Stand bleibt für die Vorschule, wie er war');
  assert.ok(lager.m.has(NAME), 'die Übernahme ist gleich gespeichert');
  lager.setItem(ALT_GEMEINSAM, JSON.stringify({ ...alt, profile: [] }));
  assert.deepEqual(lade(lager).profile.map(nameVon), ['Ben', 'Lea'], 'ein zweiter Start liest nur den eigenen Stand');
});

test('Ohne alten Stand beginnt die Schule leer', () => {
  assert.deepEqual(lade(lagerMit()), leer());
});

test('Konto löschen nimmt der Schule alles, lässt aber den Teil der Vorschule im alten Stand', () => {
  const lager = lagerMit();
  lager.setItem(ALT_GEMEINSAM, JSON.stringify({ version: 3, profile: [{ stand: stand('Mia') }, { schule: heft('Ben'), stand: stand('Ben') }, { schule: heft('Lea') }], eltern: null, elternSchule: heft('Papa') }));
  lade(lager);
  loescheAlles(lager);
  assert.deepEqual(lade(lager), leer(), 'und die Übernahme läuft nicht noch einmal');
  const rest = JSON.parse(lager.getItem(ALT_GEMEINSAM));
  assert.deepEqual(rest.profile, [{ stand: stand('Mia') }, { stand: stand('Ben') }]);
  assert.equal(rest.elternSchule, null);
  lager.setItem(ALT_GEMEINSAM, JSON.stringify({ version: 3, profile: [{ schule: heft('Lea') }], eltern: null, elternSchule: null }));
  loescheAlles(lager);
  assert.equal(lager.getItem(ALT_GEMEINSAM), null, 'gehört nichts mehr der Vorschule, verschwindet der alte Stand ganz');
});

test('Eine Sicherung, auch eine aus der alten Eulentour, bringt die Schulkinder zurück', () => {
  const daten = { ...leer(), profile: [{ schule: heft('Ben') }] };
  assert.deepEqual(leseSicherung(sicherungText(daten)).profile.map(nameVon), ['Ben']);
  const alt = JSON.stringify({ art: 'eulentour-sicherung', daten: { version: 3, profile: [{ stand: stand('Mia') }, { schule: heft('Lea') }] } });
  assert.deepEqual(leseSicherung(alt).profile.map(nameVon), ['Lea']);
  assert.equal(leseSicherung(JSON.stringify({ art: 'eulentour-sicherung', daten: { version: 3, profile: [{ stand: stand('Mia') }] } })), null, 'nur Vorschule: nichts für die Schule');
  assert.equal(leseSicherung('{kaputt'), null);
});
