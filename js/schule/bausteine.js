// Kleine Bausteine für die Aufgabentypen der Schule (js/schule/aufgaben.js, js/schule/rechnen.js).
// Rein: kein DOM, der Zufall kommt von außen.

export const ganz = (zufall, a, b) => a + Math.floor(zufall() * (b - a + 1));
export const aus = (zufall, l) => l[Math.floor(zufall() * l.length)];
export function mische(l, zufall) {
  const m = [...l];
  for (let i = m.length - 1; i > 0; i -= 1) {
    const j = Math.floor(zufall() * (i + 1));
    [m[i], m[j]] = [m[j], m[i]];
  }
  return m;
}
// hilfe: welche Rechenart dahintersteckt und mit welchen Zahlen (js/schule/hilfen.js baut daraus Hilfe 1, Hilfe 2, Lösung).
export const zahl = (text, antwort, einheit, hilfe) => ({ text, antwort, art: 'zahl', ...(einheit ? { einheit } : {}), ...(hilfe ? { hilfe } : {}) });
export const mit = (hilfe, teil) => ({ ...teil, hilfe });
// Woran man eine Frage auf der Seite erkennt: Text, Einheit und die Zahlen dahinter (hilfe). So gelten „Pfeil A“ an
// zwei Zahlenstrahlen oder „Wie viele Ecken?“ bei zwei Formen als verschieden, „4 · 3“ in zwei Kästen aber als gleich.
// Ohne hilfe hängt die Frage am Titel und Bild ihrer Aufgabe.
export const frageSchluessel = (aufgabe, teil) => JSON.stringify(teil.hilfe
  ? [teil.text, teil.einheit ?? null, teil.hilfe]
  : [aufgabe.titel, aufgabe.bild ?? null, teil.text, teil.einheit ?? null]);
// Ob auf einer Seite eine Aufgabe oder eine einzelne Frage doppelt steht.
export function hatDoppelte(aufgaben) {
  const ganze = aufgaben.map((a) => JSON.stringify(a));
  if (new Set(ganze).size < ganze.length) return true;
  const fragen = aufgaben.flatMap((a) => a.teile.map((t) => frageSchluessel(a, t)));
  return new Set(fragen).size < fragen.length;
}
// Baut die Aufgaben einer Seite, bis keine Aufgabe und keine Frage doppelt dasteht: Bei kleinen Zahlenräumen (kleines
// Einmaleins, volle Zehner, volle Stunden) trifft der Zufall sonst ab und zu zweimal dieselbe Rechnung, auch in zwei
// verschiedenen Kästen. Nach vielen Versuchen bleibt es beim letzten Bau; die Tests sorgen dafür, dass das nicht vorkommt.
export function ohneDoppelte(baue, versuche = 100) {
  let aufgaben = baue();
  for (let v = 1; v < versuche && hatDoppelte(aufgaben); v += 1) aufgaben = baue();
  return aufgaben;
}
// Ein Teil zum Wählen statt Tippen: Knöpfe wie <, >, = oder „sicher“, „möglich“, „unmöglich“. antwort ist einer davon.
export const waehle = (text, wahl, antwort, hilfe) => ({ text, antwort, art: 'wahl', wahl, ...(hilfe ? { hilfe } : {}) });
// Ob eine einzelne Antwort stimmt: bei 'wahl' der gewählte Knopf, sonst die getippte Zahl.
export const stimmt = (teil, eingabe) => eingabe != null && eingabe !== '' && (teil.art === 'wahl' ? String(eingabe) === String(teil.antwort) : Number(eingabe) === teil.antwort);

const STELLEN = { 1: 'Einer', 10: 'Zehner', 100: 'Hunderter', 1000: 'Tausender', 10000: 'Zehntausender', 100000: 'Hunderttausender' };

// Schriftlich subtrahieren mit Entbündeln: je Stelle { stelle, vorher (Ziffer oben), oben (nach dem Tauschen),
// unten, getauscht (10 dazugeholt), ziffer }. Ist oben zu wenig, wird 1 aus der nächsten Stelle in 10 getauscht.
export function stellenDifferenzen(x, y) {
  const l = [];
  let geborgt = 0;
  for (let st = 1; st <= x; st *= 10) {
    const vorher = Math.floor(x / st) % 10, unten = Math.floor(y / st) % 10;
    let oben = vorher - geborgt;
    const getauscht = oben < unten;
    if (getauscht) oben += 10;
    geborgt = getauscht ? 1 : 0;
    l.push({ stelle: STELLEN[st], vorher, oben, unten, getauscht, ziffer: oben - unten });
  }
  return l;
}

// Ein Faktor oder eine Zahl in ihre Stellen zerlegt: 236 → [200, 30, 6], ohne Nullen.
export const stellenTeile = (x) => [1000, 100, 10, 1].map((st) => Math.floor((x % (st * 10)) / st) * st).filter((t) => t > 0);

// Halbschriftlich teilen: n in Teile zerlegen, die sich leicht durch d teilen lassen (Hunderter, Zehner, Rest aus
// der Reihe von d). 636 : 3 → [600, 30, 6], 72 : 4 → [40, 32].
export function teilbareTeile(n, d) {
  const l = [];
  let rest = n;
  for (const g of [100, 10, 1]) {
    const t = Math.floor(rest / (d * g)) * d * g;
    if (t > 0) { l.push(t); rest -= t; }
  }
  return l;
}

// Die Schritte beim schriftlichen Multiplizieren mit einer einstelligen Zahl, von rechts: je Stelle Produkt,
// Übertrag dazu, Ziffer und neuer Übertrag.
export function malSchritte(x, y) {
  const l = [];
  let u = 0;
  for (const c of [...String(x)].reverse()) {
    const p = Number(c) * y, s = p + u;
    l.push({ ziffer: Number(c), produkt: p, mitUebertrag: u, summe: s, schreibe: s % 10, uebertrag: Math.floor(s / 10) });
    u = Math.floor(s / 10);
  }
  return l;
}

// Die Schritte beim schriftlichen Dividieren durch eine einstellige Zahl: je Schritt die Teilzahl, wie oft d hineinpasst, und der Rest.
export function teilSchritte(n, d) {
  const l = [];
  let rest = 0;
  for (const c of String(n)) {
    const teil = rest * 10 + Number(c), q = Math.floor(teil / d);
    if (l.length || q > 0 || teil >= d) l.push({ teil, q, rest: teil - q * d });
    rest = teil - q * d;
  }
  return l.length ? l : [{ teil: n, q: 0, rest: n }];
}

