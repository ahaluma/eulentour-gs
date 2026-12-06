// Bilder zu Raum und Form (docs/schule.md): Kästchengitter mit Figur und Spiegelachse, Formen mit Achsen,
// Bauplan, Würfelgebäude, Würfelnetz und Körper. Jede Funktion liefert SVG als Text. Rein: kein DOM.

const D = '#2b1a10', ROT = '#c0392b', BLAU = '#1f5fa8';
const svg = (b, h, inhalt, name) => `<svg class="hbild" viewBox="0 0 ${b} ${h}" role="img" aria-label="${name}">${inhalt}</svg>`;
const text = (x, y, t, { g = 24, f = D, w = 700 } = {}) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${g}" font-weight="${w}" fill="${f}">${t}</text>`;

export function gitter({ breite, hoehe, felder, achse = null }) {
  const k = 34, x0 = 10, y0 = achse != null ? 34 : 10;
  let s = achse != null ? [...Array(breite).keys()].map((i) => text(x0 + i * k + k / 2, 24, i + 1, { g: 16, w: 600 })).join('') : '';
  for (const [x, y] of felder) s += `<rect x="${x0 + x * k}" y="${y0 + y * k}" width="${k}" height="${k}" fill="#7fb3e0"/>`;
  for (let i = 0; i <= breite; i++) s += `<path d="M${x0 + i * k} ${y0}V${y0 + hoehe * k}" stroke="#9ab" stroke-width="1"/>`;
  for (let j = 0; j <= hoehe; j++) s += `<path d="M${x0} ${y0 + j * k}H${x0 + breite * k}" stroke="#9ab" stroke-width="1"/>`;
  if (achse != null) s += `<path d="M${x0 + achse * k} ${y0 - 6}V${y0 + hoehe * k + 6}" stroke="${ROT}" stroke-width="4"/>`;
  return svg(breite * k + 20, hoehe * k + y0 + 10, s, 'Kästchengitter');
}

// Ein Plan mit nummerierten Feldern, Reihe für Reihe von links oben. start: ein Feld, das markiert ist.
export function plan({ breite, hoehe, start = null }) {
  const k = 52;
  let s = '';
  for (let y = 0; y < hoehe; y++) for (let x = 0; x < breite; x++) {
    const n = y * breite + x + 1, an = n === start;
    s += `<rect x="${10 + x * k}" y="${10 + y * k}" width="${k}" height="${k}" fill="${an ? '#ffe28a' : '#fff'}" stroke="#7a8a9a" stroke-width="2"/>${text(10 + x * k + k / 2, 10 + y * k + k / 2 + 8, n, { g: 22, w: an ? 800 : 600, f: an ? ROT : D })}`;
  }
  return svg(breite * k + 20, hoehe * k + 20, s, 'Plan mit Feldern');
}

// Eine Pizza in n gleiche Stücke geteilt, k davon gegessen (hell).
export function pizza({ n, k }) {
  const r = 90, cx = 110, cy = 110;
  let s = '';
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2, gross = 1 / n > 0.5 ? 1 : 0;
    s += `<path d="M${cx} ${cy}L${(cx + r * Math.cos(a0)).toFixed(1)} ${(cy + r * Math.sin(a0)).toFixed(1)}A${r} ${r} 0 ${gross} 1 ${(cx + r * Math.cos(a1)).toFixed(1)} ${(cy + r * Math.sin(a1)).toFixed(1)}Z" fill="${i < k ? '#f6efe2' : '#f4b942'}" stroke="${D}" stroke-width="3"${i < k ? ' stroke-dasharray="6 5"' : ''}/>`;
  }
  return svg(220, 220, s, 'Pizza');
}

// Ein Rechteck auf Zentimeterpapier, l lang und b breit.
export function rechteck({ l, b }) {
  const k = 34, x0 = 14, y0 = 14;
  let s = `<rect x="${x0}" y="${y0}" width="${l * k}" height="${b * k}" fill="#cfe3f7" stroke="${D}" stroke-width="3"/>`;
  for (let i = 1; i < l; i++) s += `<path d="M${x0 + i * k} ${y0}v${b * k}" stroke="#7a9cc0" stroke-width="1"/>`;
  for (let j = 1; j < b; j++) s += `<path d="M${x0} ${y0 + j * k}h${l * k}" stroke="#7a9cc0" stroke-width="1"/>`;
  s += text(x0 + (l * k) / 2, y0 + b * k + 26, `${l} cm`, { g: 20 }) + text(x0 + l * k + 34, y0 + (b * k) / 2 + 7, `${b} cm`, { g: 20 });
  return svg(x0 + l * k + 70, y0 + b * k + 36, s, 'Rechteck');
}

const FORM = {
  Quadrat: ['M60 60H200V200H60Z', ['M130 40V220', 'M40 130H220', 'M50 50L210 210', 'M210 50L50 210']],
  Rechteck: ['M30 80H230V180H30Z', ['M130 60V200', 'M10 130H250']],
  Dreieck: ['M130 30L230 203H30Z', ['M130 20V215', 'M30 203L180 116', 'M230 203L80 116']],
  Herz: ['M130 210C40 150 30 90 70 65C100 45 125 65 130 85C135 65 160 45 190 65C230 90 220 150 130 210Z', ['M130 30V225']],
  Sechseck: ['M80 43H180L230 130L180 217H80L30 130Z', ['M30 130H230', 'M80 43L180 217', 'M180 43L80 217', 'M130 30V230', 'M55 87L205 173', 'M205 87L55 173']],
  Kreis: ['M130 30A100 100 0 1 1 129.9 30Z', ['M130 20V240', 'M20 130H240']],
  Raute: ['M130 30L210 130L130 230L50 130Z', ['M130 20V240', 'M40 130H220']],
};
export function form({ name, achsen = false }) {
  const [pfad, l] = FORM[name];
  return svg(260, 250, `<path d="${pfad}" fill="#f4c542" stroke="${D}" stroke-width="4"/>${achsen ? l.map((p) => `<path d="${p}" stroke="${ROT}" stroke-width="3" stroke-dasharray="8 6"/>`).join('') : ''}`, name);
}

export function bauplan({ hoehen }) {
  const k = 60;
  let s = '';
  hoehen.forEach((reihe, y) => reihe.forEach((h, x) => { s += `<rect x="${10 + x * k}" y="${10 + y * k}" width="${k}" height="${k}" fill="#fff" stroke="${D}" stroke-width="3"/>${text(10 + x * k + k / 2, 10 + y * k + k / 2 + 10, h, { g: 30, f: BLAU })}`; }));
  s += text(10 + (hoehen[0].length * k) / 2, 30 + hoehen.length * k, 'vorn', { g: 18, w: 600 });
  return svg(hoehen[0].length * k + 20, hoehen.length * k + 42, s, 'Bauplan von oben');
}

// Würfelgebäude schräg von vorn: Reihe 0 hinten, Reihe 1 vorn.
export function gebaeude({ hoehen }) {
  const a = 40;
  let s = '';
  const order = [];
  hoehen.forEach((reihe, y) => reihe.forEach((h, x) => order.push([x, y, h])));
  for (const [x, y, h] of order) for (let z = 0; z < h; z++) {
    const px = 30 + x * a + (1 - y) * 24, py = 40 + 3 * a - z * a + y * 24;
    s += `<path d="M${px} ${py}l24 -24h${a}l-24 24Z" fill="#cfe3f5" stroke="${D}" stroke-width="2"/><path d="M${px + a} ${py}l24 -24v${a}l-24 24Z" fill="#5f97cc" stroke="${D}" stroke-width="2"/><rect x="${px}" y="${py}" width="${a}" height="${a}" fill="#8fbde6" stroke="${D}" stroke-width="2"/>`;
  }
  return svg(hoehen[0].length * a + 90, 4 * a + 90, s, 'Würfelgebäude');
}

export function netz({ felder }) {
  const k = 56, b = Math.max(...felder.map(([x]) => x)) + 1, h = Math.max(...felder.map(([, y]) => y)) + 1;
  return svg(b * k + 20, h * k + 20, felder.map(([x, y, z]) => `<rect x="${10 + x * k}" y="${10 + y * k}" width="${k}" height="${k}" fill="#fff6d8" stroke="${D}" stroke-width="3"/>${text(10 + x * k + k / 2, 10 + y * k + k / 2 + 10, z, { g: 30, f: BLAU })}`).join(''), 'Würfelnetz');
}

// Körper als Drahtmodell, verdeckte Kanten gestrichelt.
const KOERPER = {
  Würfel: [['M40 90H140V190H40Z', 'M40 90L90 40H190L140 90', 'M140 190L190 140V40'], ['M40 190L90 140H190', 'M90 140V40']],
  Quader: [['M30 110H190V190H30Z', 'M30 110L80 60H240L190 110', 'M190 190L240 140V60'], ['M30 190L80 140H240', 'M80 140V60']],
  Pyramide: [['M40 180L150 200L220 160', 'M40 180L130 40L150 200', 'M130 40L220 160'], ['M40 180L110 140L220 160', 'M110 140L130 40']],
  Prisma: [['M30 190H150L90 90Z', 'M90 90L170 50L230 150H150', 'M150 190L230 150'], ['M30 190L110 150L230 150', 'M110 150L170 50']],
};
export function koerper({ name }) {
  const [sicht, verdeckt] = KOERPER[name];
  return svg(260, 220, `${sicht.map((p) => `<path d="${p}" fill="none" stroke="${D}" stroke-width="4" stroke-linejoin="round"/>`).join('')}${verdeckt.map((p) => `<path d="${p}" fill="none" stroke="${D}" stroke-width="2.5" stroke-dasharray="8 7"/>`).join('')}`, name);
}
