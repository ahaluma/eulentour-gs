// Bilder zu den Rechenwegen aus anderen Ländern (js/schule/lehrwege.js): die Division im Winkel (Russland,
// Frankreich, Iran) und unter dem Haken (USA, England, China, Japan), die Multiplikation untereinander. Das Ergebnis
// steht als „?“ da. Jede Funktion liefert SVG als Text. Rein: kein DOM.

const D = '#2b1a10', ROT = '#c0392b';
const svg = (b, h, inhalt, name) => `<svg class="hbild" viewBox="0 0 ${b} ${h}" role="img" aria-label="${name}">${inhalt}</svg>`;
const text = (x, y, t, { g = 30, f = D, w = 700, a = 'middle' } = {}) => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${g}" font-weight="${w}" fill="${f}">${t}</text>`;
const SP = 26; // Breite einer Ziffer
const ziffern = (x0, y, z, f) => [...String(z)].map((c, i) => text(x0 + (i + 0.5) * SP, y, c, { f })).join('');

// Im Winkel: 864 | 4, darunter ein Strich unter dem Teiler, das Ergebnis darunter.
export function teilenWinkel({ n, d }) {
  const ln = String(n).length, x1 = 14 + ln * SP + 12, ld = Math.max(String(d).length, 3), b = x1 + 14 + ld * SP + 20;
  let s = ziffern(14, 44, n);
  s += `<path d="M${x1} 14V130M${x1} 56H${b - 10}" stroke="${D}" stroke-width="3"/>`;
  s += ziffern(x1 + 14, 44, d) + text(x1 + 14 + SP, 94, '?', { f: ROT, w: 800 });
  return svg(b, 140, s, 'Division im Winkel');
}

// Unter dem Haken: oben das Ergebnis, darunter ein Strich, links der Teiler vor einer Klammer, rechts die Zahl.
export function teilenHaken({ n, d }) {
  const ld = String(d).length, ln = String(n).length, x1 = 14 + ld * SP + 10, b = x1 + 14 + ln * SP + 16;
  let s = text(x1 + 14 + (ln * SP) / 2, 34, '?', { f: ROT, w: 800 });
  s += `<path d="M${x1} 48H${b - 6}" stroke="${D}" stroke-width="3"/><path d="M${x1} 48Q${x1 + 12} 74 ${x1} 100" fill="none" stroke="${D}" stroke-width="3"/>`;
  s += ziffern(14, 86, d) + ziffern(x1 + 14, 86, n);
  return svg(b, 112, s, 'Division unter dem Haken');
}

// Untereinander: oben die erste Zahl, darunter × und die zweite, rechtsbündig, dann ein Strich und zwei leere Zeilen.
export function malUntereinander({ x, y }) {
  const stellen = String(x * y).length + 1, b = 20 + stellen * SP + 14, r = (z, yy, f) => ziffern(b - 14 - String(z).length * SP, yy, z, f);
  let s = r(x, 40) + r(y, 80) + text(26, 80, '×');
  s += `<path d="M14 94H${b - 8}" stroke="${D}" stroke-width="3"/>`;
  s += text(b - 14 - SP / 2, 130, '?', { f: ROT, w: 800 }) + text(b - 14 - SP / 2, 170, '0', { f: '#999' }) + text(b - 14 - 1.5 * SP, 170, '?', { f: ROT, w: 800 });
  s += `<path d="M14 184H${b - 8}" stroke="${D}" stroke-width="3"/>`;
  return svg(b, 196, s, 'Multiplikation untereinander');
}
