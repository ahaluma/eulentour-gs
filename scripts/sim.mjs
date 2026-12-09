// Ein Schulkind im Zeitraffer (docs/technik.md#bericht): Es macht Tag für Tag Seiten von den offenen Plätzen, und wie
// gut es eine Seite schafft, hängt an seinem Können je Typ. Tests (test/empfehlung.test.mjs) und der Bericht
// (scripts/bericht.mjs) teilen sich diese Datei, damit beide dasselbe Kind sehen. Nur Node, keine Pakete.
import { neueSchule, fuelleSeiten, legeWeg, verbucheSeite } from '../js/schule/noten.js';
import { klasseVon, ALLE_TYPEN, aktiveTypen } from '../js/schule/klassen.js';

export const zufallMit = (saat) => { let a = saat >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

// Wie ein lernendes Kind besser wird: Nach jeder Seite eines Typs schließt es einen Teil der Lücke zu 100 %, mehr
// nach einer Seite mit Fehlern (es hat die Korrektur und die Hilfen gesehen), weniger nach einer glatten. Ein neuer
// Typ beginnt um WACKLIGE_GRUNDLAGE niedriger je Grundlage (braucht), die es selbst noch nicht sicher kann.
export const LERNEN = { mitFehlern: 0.08, glatt: 0.03, glattAb: 0.9, sicher: 0.75, wackligeGrundlage: 0.1, hoechstens: 0.98 };

// Die festen Kinder des Berichts. koennen: Können zu Beginn, je: abweichendes Können je Typ, wahl: welche Seite es nimmt.
export const KINDER = {
  stark: { koennen: 0.85 },
  normal: { koennen: 0.65 },
  schwach: { koennen: 0.45 },
  einThema: { koennen: 0.65, schwachIn: 0.35 },
  ersteSeite: { koennen: 0.65, wahl: 'erste' },
};
// Das Thema, das dem Kind „einThema“ schwerfällt: der zweite Typ mit Grundlage im Buch, damit es früh kommt und
// etwas darauf aufbaut.
export const schweresThema = (klasse) => klasseVon({ klasse }).TYP_IDS.filter((t) => !ALLE_TYPEN[t].wege && (ALLE_TYPEN[t].braucht ?? []).length)[1];

// wahl: 'rund' nimmt die offenen Seiten reihum, 'erste' immer die erste (wie ein Tipp aufs Heft), 'stern' immer die
// Sternseite, wenn eine da ist. lernt: false hält das Können fest (das alte Modell), true lässt es nach LERNEN wachsen.
// wege: true schaltet die Rechenwege anderer Länder ein, themen setzt „jetzt“ und „warten“, wie Eltern im Eltern-Blick. Liefert die Schule am Ende, das
// Protokoll aller Seiten und daraus einige Zahlen; nie und anzahl zählen die Typen, aus denen Frau Eule am Ende wählt.
export function simuliere({ klasse, start = 'normal', koennen = 0.95, je = {}, tage = 40, proTag = 6, saat = 1, wahl = 'rund', lernt = false, wege = false, themen = null, schule = null }) {
  // Zwei Zufälle: einer baut die Seiten, einer streut, wie gut das Kind ist. So ändert ein anderer Bau der Aufgaben
  // (etwa ein neuer Versuch gegen doppelte Fragen) nicht, wie es dem Kind ergeht.
  const z = zufallMit(saat), seitenZufall = zufallMit(saat + 0x9E3779B9), s = schule ?? neueSchule('Sim', { klasse, angelegt: '2026-01-01', start });
  if (wege) s.wege = true;
  if (themen) s.themen = { ...themen };
  const kann = {};
  const koennenVon = (typ) => {
    if (!lernt) return je[typ] ?? koennen;
    if (kann[typ] == null) {
      const wacklig = (ALLE_TYPEN[typ]?.braucht ?? []).filter((b) => (kann[b] ?? je[b] ?? koennen) < LERNEN.sicher).length;
      kann[typ] = Math.max(0, (je[typ] ?? koennen) - LERNEN.wackligeGrundlage * wacklig);
    }
    return kann[typ];
  };
  const log = [];
  for (let tag = 0, i = 0; tag < tage; tag += 1) {
    const datum = new Date(Date.UTC(2026, 0, 1 + tag)).toISOString().slice(0, 10);
    for (let n = 0; n < proTag; n += 1, i += 1) {
      fuelleSeiten(s, seitenZufall);
      const seite = wahl === 'erste' ? s.offen[0] : wahl === 'stern' ? s.offen.find((o) => o.stern || o.niveau >= 4) ?? s.offen[0] : s.offen[i % s.offen.length];
      // Je Stern etwas schwerer, dazu ein wenig Streuung.
      const anteil = Math.max(0, Math.min(1, koennenVon(seite.typ) - 0.05 * (seite.niveau - 1) + (z() - 0.5) * 0.1));
      const punkte = Math.round(anteil * 20);
      const note = verbucheSeite(s, { typ: seite.typ, nr: seite.nr, niveau: seite.niveau, punkte, max: 20 }, datum);
      if (lernt && ALLE_TYPEN[seite.typ]) {
        const k = koennenVon(seite.typ), schritt = punkte / 20 < LERNEN.glattAb ? LERNEN.mitFehlern : LERNEN.glatt;
        kann[seite.typ] = Math.min(LERNEN.hoechstens, k + schritt * (1 - k));
      }
      log.push({ tag, typ: seite.typ, niveau: seite.niveau, niveauDanach: s.niveau[seite.typ], note, platz: seite.platz, warum: seite.warum, stern: Boolean(seite.stern) || seite.niveau >= 4 });
      legeWeg(s, seite);
    }
  }
  const eigene = log.filter((l) => !l.stern && klasseVon(s).TYPEN[l.typ]).map((l) => l.typ);
  let lauf = 0, laengsterLauf = 0;
  eigene.forEach((t, i) => { lauf = t === eigene[i - 1] ? lauf + 1 : 1; laengsterLauf = Math.max(laengsterLauf, lauf); });
  const anzahl = Object.fromEntries(aktiveTypen(s).map((t) => [t, eigene.filter((x) => x === t).length]));
  return { s, log, kann, nie: aktiveTypen(s).filter((t) => !log.some((l) => l.typ === t)), laengsterLauf, anzahl, eigene };
}

// Ein Kind aus KINDER, lernend, über tage Tage in einer Klasse.
export function simuliereKind(name, klasse, { tage = 100, saat = 1, ...mehr } = {}) {
  const k = KINDER[name], je = k.schwachIn != null ? { [schweresThema(klasse)]: k.schwachIn } : {};
  return simuliere({ klasse, koennen: k.koennen, je, wahl: k.wahl ?? 'rund', tage, saat, lernt: true, ...mehr });
}

// Was der Bericht je Typ zeigt: Seiten, Tag der ersten Seite (ab 1), Niveau am Ende, Anteil Seiten mit 5 oder 6 und
// wie viele Seiten des Typs es bis ★★★ brauchte (null: nie).
export function typZahlen(r, typ) {
  const seiten = r.log.filter((l) => l.typ === typ);
  const bisDrei = seiten.findIndex((l) => (l.niveauDanach ?? 0) >= 3);
  return {
    seiten: seiten.length,
    ersterTag: seiten.length ? seiten[0].tag + 1 : null,
    niveau: r.s.niveau[typ] ?? null,
    schlecht: seiten.length ? seiten.filter((l) => l.note >= 5).length / seiten.length : null,
    bisDrei: bisDrei >= 0 ? bisDrei + 1 : null,
  };
}

// Anteil Seiten mit 5 oder 6 je Woche (7 Tage), nur Wochen mit Seiten.
export function schlechtJeWoche(r) {
  const wochen = [];
  for (const l of r.log) {
    const w = (wochen[Math.floor(l.tag / 7)] ??= { seiten: 0, schlecht: 0 });
    w.seiten += 1;
    if (l.note >= 5) w.schlecht += 1;
  }
  return wochen.filter(Boolean).map((w) => w.schlecht / w.seiten);
}
