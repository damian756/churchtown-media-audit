/**
 * Churchtown village at dusk, drawn for the home page's opening (Damian, 7 Dec 2026: "get rid of the picture of
 * churchtown and create a new one like a drawing"; he picked view A, flat on). Flat shapes in the family palette, built
 * as a string on the server, so the page carries no image file and no script for it. Traced from Damian's own
 * photograph of the Hesketh Arms, with the spire of St Cuthbert's behind its shoulder. No words inside the drawing.
 * It has no sky of its own: it sits on the deep teal panel, which is the sky, and its road runs on past both ends.
 * The moon is the node, the dot Institrace's trace and Well Tendered's tick both end in.
 *
 * The seeds and numbers below are the drawing: change one and a tree or a window moves.
 */
const C = { deep: "#143F3B", teal: "#277370", pale: "#E4F0EF", mist: "#BFD9D6", straw: "#ECDCB0", brass: "#A9782B", ink: "#1A1A18", glow: "#194A45", sil: "#0B2A27", ground: "#0E322E", kerb: "#1D534D", bush: "#1F5F5A", shade: "#CFE1DE" };
const r1 = (n: number) => Math.round(n * 10) / 10;

function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A bare winter tree: a trunk that forks, each fork shorter and thinner, every stroke a slight curve. */
function tree(x: number, y: number, len: number, w: number, depth: number, seed: number, lean = 0, colour: string = C.sil): string {
  const rnd = rng(seed);
  const out: string[] = [];
  (function branch(x0: number, y0: number, a: number, l: number, sw: number, d: number) {
    const ex = x0 + Math.sin(a) * l, ey = y0 - Math.cos(a) * l;
    const bend = (rnd() - 0.5) * l * 0.28;
    const cx = (x0 + ex) / 2 + Math.cos(a) * bend, cy = (y0 + ey) / 2 + Math.sin(a) * bend;
    out.push(`<path d="M${r1(x0)} ${r1(y0)}Q${r1(cx)} ${r1(cy)} ${r1(ex)} ${r1(ey)}" stroke-width="${r1(sw)}"/>`);
    if (d <= 0) return;
    const n = d > 1 && rnd() < 0.22 ? 3 : 2;
    for (let i = 0; i < n; i++) {
      const spread = (i - (n - 1) / 2) * (0.66 + rnd() * 0.34) + (rnd() - 0.5) * 0.24;
      branch(ex, ey, (a + spread) * 0.9, l * (0.7 + rnd() * 0.12), Math.max(sw * 0.6, 1.2), d - 1);
    }
  })(x, y, lean, len, w, depth);
  return `<g fill="none" stroke="${colour}" stroke-linecap="round">${out.join("")}</g>`;
}

/** A sash window on a flat wall: a dark frame, a lit or unlit pane, glazing bars, a sill. */
function win(x: number, y: number, w: number, h: number, o: { lit?: boolean; cols?: number; rows?: number } = {}): string {
  const { lit = true, cols = 2, rows = 2 } = o;
  let bars = "";
  for (let i = 1; i < cols; i++) bars += `M${r1(x + (w * i) / cols)} ${y}V${y + h}`;
  for (let i = 1; i < rows; i++) bars += `M${x} ${r1(y + (h * i) / rows)}H${x + w}`;
  return `<rect x="${x - 2.5}" y="${y - 2.5}" width="${w + 5}" height="${h + 5}" rx="1.5" fill="${C.ink}"/>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${lit ? C.straw : C.teal}"/>` +
    `<path d="${bars}" stroke="${C.ink}" stroke-width="1.3" fill="none"/>` +
    `<rect x="${x - 5}" y="${y + h + 2.5}" width="${w + 10}" height="3" rx="1" fill="${C.ink}"/>`;
}

/** A chimney: a white stack, a dark cap, clay pots. */
function chimney(x: number, top: number, w: number, bottom: number, pots = 2): string {
  let p = "";
  const pw = Math.min(5, w / (pots + 1));
  for (let i = 0; i < pots; i++) p += `<rect x="${r1(x + ((i + 0.5) * w) / pots - pw / 2)}" y="${top - 6}" width="${r1(pw)}" height="7" rx="1" fill="${C.brass}"/>`;
  return `${p}<rect x="${x}" y="${top}" width="${w}" height="${bottom - top}" fill="${C.pale}"/><rect x="${x - 2}" y="${top}" width="${w + 4}" height="${Math.max(5, r1(w * 0.36))}" fill="${C.sil}"/>`;
}

const lantern = (x: number, y: number, side = 1) =>
  `<circle cx="${x + side * 13}" cy="${y + 10}" r="22" fill="${C.straw}" opacity="0.16"/>` +
  `<path d="M${x} ${y}H${x + side * 13}V${y + 3}" fill="none" stroke="${C.ink}" stroke-width="2" stroke-linecap="round"/>` +
  `<path d="M${x + side * 13 - 6} ${y + 4}H${x + side * 13 + 6}L${x + side * 13 + 4} ${y + 17}H${x + side * 13 - 4}Z" fill="${C.brass}"/>` +
  `<path d="M${x + side * 13 - 3.4} ${y + 6.5}H${x + side * 13 + 3.4}L${x + side * 13 + 2.4} ${y + 14.5}H${x + side * 13 - 2.4}Z" fill="${C.straw}"/>`;

const bush = (x: number, y: number, rx: number, ry: number, c: string = C.bush) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
const stars = (list: [number, number, number?][]) => list.map(([x, y, r = 1.3]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.straw}" opacity="0.7"/>`).join("");
/** The moon is the node: the dot Institrace's trace and Well Tendered's tick both end in. */
const moon = (x: number, y: number, r = 11) => `<circle cx="${x}" cy="${y}" r="${r * 2.3}" fill="${C.straw}" opacity="0.07"/><circle cx="${x}" cy="${y}" r="${r}" fill="${C.straw}"/>`;

/** St Cuthbert's, seen flat on: the tower and spire, the nave to the right. x is the tower's left, g the ground. */
function church(x: number, g: number, s = 1): string {
  const w = 44 * s, h = 128 * s, sp = 104 * s;
  return `<g fill="${C.sil}">` +
    `<polygon points="${x - 3 * s},${g - h} ${x + w / 2},${g - h - sp} ${x + w + 3 * s},${g - h}"/>` +
    `<rect x="${x}" y="${g - h}" width="${w}" height="${h}"/>` +
    `<polygon points="${x + w},${g - 62 * s} ${x + w + 12 * s},${g - 86 * s} ${x + w + 112 * s},${g - 86 * s} ${x + w + 122 * s},${g - 62 * s} ${x + w + 122 * s},${g} ${x + w},${g}"/>` +
    `<path d="M${x + w / 2} ${g - h - sp - 9 * s}V${g - h - sp + 4 * s}M${x + w / 2 - 4 * s} ${g - h - sp - 5 * s}H${x + w / 2 + 4 * s}" stroke="${C.sil}" stroke-width="${1.8 * s}" fill="none"/></g>` +
    `<rect x="${x + w / 2 - 5 * s}" y="${g - h + 24 * s}" width="${10 * s}" height="${10 * s}" rx="${5 * s}" fill="${C.straw}"/>` +
    [0, 1, 2].map((i) => `<path d="M${x + w + (28 + i * 30) * s} ${g - 16 * s}V${g - 40 * s}Q${x + w + (33 + i * 30) * s} ${g - 50 * s} ${x + w + (38 + i * 30) * s} ${g - 40 * s}V${g - 16 * s}Z" fill="${C.glow}"/>`).join("");
}

/** The Hesketh Arms seen flat on: the gable with its three stacks, the long range to the right. Origin: the gable's
 *  left foot on the ground. 490 wide, 212 tall to the top of the tall stack. */
function pubFront(): string {
  const eave = -122, upper = -106, lower = -52;
  let s = "";
  // Stacks stand behind the gable; the range's own stack on its ridge.
  s += chimney(18, -150, 18, -110) + chimney(50, -174, 18, -130) + chimney(78, -218, 24, -160, 3) + chimney(300, -178, 16, -150);
  s += `<path d="M90 -228Q82 -240 92 -250Q102 -260 94 -272" fill="none" stroke="${C.mist}" stroke-width="5" stroke-linecap="round" opacity="0.28"/>`;
  // The range's slate roof and the gable's verge.
  s += `<polygon points="170,${eave} 182,-158 492,-158 498,${eave}" fill="${C.teal}"/>`;
  s += `<polygon points="0,0 0,${eave} 90,-178 180,${eave} 180,0" fill="${C.pale}"/><rect x="180" y="${eave}" width="310" height="${-eave}" fill="${C.pale}"/>`;
  s += `<path d="M-9 ${eave + 6}L90 -182L189 ${eave + 6}" fill="none" stroke="${C.teal}" stroke-width="9" stroke-linejoin="miter"/>`;
  s += `<rect x="176" y="${eave - 2}" width="324" height="5" fill="${C.sil}"/>`;
  // The warm wash under the eaves lamps.
  s += `<defs><linearGradient id="lampfall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.straw}" stop-opacity="0.75"/><stop offset="1" stop-color="${C.straw}" stop-opacity="0"/></linearGradient></defs>`;
  for (const x of [190, 248, 306, 364, 422, 480]) s += `<path d="M${x - 1.5} ${eave + 6}L${x - 11} ${eave + 64}H${x + 11}L${x + 1.5} ${eave + 6}Z" fill="url(#lampfall)"/><circle cx="${x}" cy="${eave + 6}" r="2.2" fill="${C.straw}"/>`;
  // Windows.
  s += win(74, upper, 32, 36) + win(72, lower, 36, 38, { cols: 3 });
  for (let i = 0; i < 5; i++) s += win(205 + i * 58, upper, 28, 34, { lit: i !== 1 });
  s += `<rect x="198" y="-66" width="44" height="66" fill="${C.ink}"/><path d="M204 -42V-52Q220 -66 236 -52V-42Z" fill="${C.straw}"/><path d="M220 -60V-42M211 -55L214 -42M229 -55L226 -42" stroke="${C.ink}" stroke-width="1.2" fill="none"/><rect x="204" y="-38" width="32" height="38" fill="${C.deep}"/><circle cx="231" cy="-18" r="1.6" fill="${C.brass}"/>`;
  s += win(262, lower - 2, 78, 44, { cols: 5, rows: 3 });
  s += win(368, lower + 4, 22, 34) + win(410, lower + 4, 22, 34) + win(452, lower + 4, 22, 34, { lit: false });
  // The sign board (two ruled lines, no words) and the corner lantern.
  s += `<rect x="20" y="-104" width="32" height="26" rx="2" fill="${C.pale}" stroke="${C.ink}" stroke-width="2.4"/><path d="M27 -95H45M29 -87H43" stroke="${C.ink}" stroke-width="2" stroke-linecap="round"/>`;
  s += lantern(0, -72, -1);
  // Shrubs along the range.
  s += bush(356, -4, 20, 12) + bush(388, -6, 18, 15, C.teal) + bush(420, -3, 22, 11) + bush(470, -6, 22, 15, C.teal) + bush(124, -3, 18, 10) + bush(150, -5, 14, 12, C.teal);
  return s;
}

const fence = (x0: number, y: number, x1: number, h = 13) => `<path d="M${x0} ${y - h / 2}H${x1}" stroke="${C.pale}" stroke-width="${h}" stroke-dasharray="3.4 2.6" fill="none"/><path d="M${x0} ${y - h * 0.62}H${x1}" stroke="${C.pale}" stroke-width="1.6" fill="none"/>`;
/** The road runs on past both ends, so in a hero (overflow visible) the ground line crosses the whole panel. */
const road = (w: number, g: number, h: number) => `<rect x="-1400" y="${g}" width="${w + 2800}" height="${h - g}" fill="${C.ground}"/><rect x="-1400" y="${g}" width="${w + 2800}" height="7" fill="${C.kerb}"/>`;
const shine = (x: number, y: number, w: number) => `<rect x="${x}" y="${y}" width="${w}" height="3" rx="1.5" fill="${C.straw}" opacity="0.22"/>`;
const halo = (cx: number, cy: number, rx: number, ry: number) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${C.glow}"/>`;

/** A. Flat on: the pub square to us, the church behind its left shoulder, a tree at each end. 800 by 300. */
export function villageSvg(): string {
  const g = 252;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 300" role="img" aria-label="The Hesketh Arms in Churchtown at dusk, seen from the front">` +
    halo(400, g, 470, 170) + stars([[60, 40], [190, 76, 1], [248, 22], [520, 34, 1], [580, 78], [700, 30], [752, 92, 1], [336, 58, 1]]) + moon(660, 50) +
    tree(48, g, 60, 8, 5, 11, -0.05) + church(104, g) + tree(236, g, 30, 4, 4, 5, 0.1) +
    `<g transform="translate(262 ${g})">${pubFront()}</g>` + fence(196, g, 262) +
    tree(798, g, 62, 8.5, 5, 23, -0.2) +
    road(800, g, 300) + shine(330, g + 18, 60) + shine(470, g + 26, 110) + shine(560, g + 14, 44) + shine(640, g + 32, 70) +
    `</svg>`;
}
