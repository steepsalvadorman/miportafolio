import { blue, flip, ink, navy, part, scene, tone, type Quad, type Vec } from '../tinta';

/** Buque tanque de ácido sulfúrico, con la proa hacia quien mira. */
const s = scene({ eye: [-17, 2, 13], target: [-1, 7.4, -7], focal: 1250, seed: 19 });
const { add, checker, face, hatch, poly, rail, random, solid } = s;

// Mar
s.ground(navy);

// Superestructura a popa
const house = solid([-5.5, 5.5, 6, 16, -34, -27]);
for (const y of [0.08, 0.26, 0.44, 0.62, 0.8])
  for (let i = 0; i < 6; i++) face(part(house.front, 0.06 + i * 0.155, 0.16 + i * 0.155, y, y + 0.09), blue, 2);
hatch(house.left, 30, 0.8);
const bridge = solid([-7, 7, 16, 18.8, -33, -26.5]);
face(part(bridge.front, 0.03, 0.97, 0.2, 0.65), ink, 3);
for (let i = 0; i < 9; i++) add(poly(part(bridge.front, 0.05 + i * 0.102, 0.12 + i * 0.102, 0.25, 0.6)), i % 4 === 1 ? tone.light : blue);
hatch(bridge.left, 16, 0.9);
const funnel = solid([-2.4, 2.4, 18.8, 24.6, -35, -31], tone.yellow, tone.pink);
checker(part(funnel.front, 0, 1, 0.3, 0.7), 8, 3, ink);
rail([[4.5, 18.8, -29], [4.5, 25, -29]], 4);
rail([[2.8, 22.6, -29], [6.2, 22.6, -29]], 3);

// Grúa de mangueras y palo de proa
rail([[0, 6, -15], [0, 13, -15]], 12, tone.yellow);
rail([[0, 12.6, -15], [-6.4, 14.6, -13]], 8, tone.yellow);
rail([[-6.2, 14.5, -13], [-6.2, 9, -13]], 2);
rail([[0, 7, -3], [0, 13, -3]], 6);
rail([[-1.6, 11.4, -3], [1.6, 11.4, -3]], 4);

// Casco: secciones desde la roda hacia popa
const sections = [
  { z: 4.6, deck: 0.15, keel: 0.1, y: 8.4, foot: 1.6 },
  { z: 3, deck: 2.4, keel: 0.35, y: 8.1, foot: 0.2 },
  { z: 0.5, deck: 4.4, keel: 1.5, y: 7.6, foot: -1.2 },
  { z: -3.5, deck: 5.8, keel: 3.4, y: 7, foot: -3 },
  { z: -9, deck: 6.2, keel: 5.2, y: 6.4, foot: -8 },
  { z: -20, deck: 6.2, keel: 6, y: 6.2, foot: -20 },
  { z: -36, deck: 6, keel: 5.6, y: 6.2, foot: -36 },
];
type Section = (typeof sections)[number];
const at = (section: Section, side: number, h: number): Vec => {
  const flare = h ** 1.5;
  return [side * (section.keel + (section.deck - section.keel) * flare), section.y * h, section.foot + (section.z - section.foot) * h];
};
const strake = (side: number, h0: number, h1: number, fill: string, width = 0) => {
  const rows = 6;
  const upper = sections.map((section) => at(section, side, h1));
  const fore = Array.from({ length: rows }, (_, i) => at(sections[0]!, side, h1 + ((h0 - h1) * i) / rows));
  const lower = sections.map((section) => at(section, side, h0)).reverse();
  face([...upper.reverse(), ...fore, ...lower.reverse()], fill, width);
};
const plate = (side: number, i: number, h0: number, h1: number): Quad => {
  const [a, b] = [sections[i + 1]!, sections[i]!];
  return [at(a, side, h1), at(b, side, h1), at(b, side, h0), at(a, side, h0)];
};

strake(1, 0, 1, tone.shade, 7);
strake(1, 0, 0.28, tone.pink);
for (let i = 0; i < 4; i++) hatch(plate(1, i, 0.1, 1), 14, 0.8);

strake(-1, 0, 1, blue, 7);
strake(-1, 0, 0.26, tone.pink, 4);
strake(-1, 0.26, 0.32, tone.light, 3);
strake(-1, 0.86, 1, tone.light, 4);
for (let i = 0; i < sections.length - 1; i++) {
  checker(plate(-1, i, 0.86, 1), [3, 3, 4, 6, 10, 12][i]!, 2, ink);
  hatch(plate(-1, i, 0.32, 0.86), [8, 10, 14, 18, 26, 30][i]!, 0.75);
  hatch(flip(plate(-1, i, 0, 0.26)), [6, 8, 10, 14, 20, 24][i]!, 0.8);
}
// Costuras de las planchas
for (const h of [0.5, 0.68]) add(s.line(sections.map((section) => at(section, -1, h))), undefined, ink, 2);

s.label([at(sections[5]!, -1, 0.84), at(sections[3]!, -1, 0.84), at(sections[3]!, -1, 0.36), at(sections[5]!, -1, 0.36)], 'H2SO4', 0.8, tone.light);

// Ancla
const anchor = plate(-1, 1, 0.5, 0.86);
face(part(anchor, 0.3, 0.75, 0.05, 0.4), ink, 4);
rail([at(sections[2]!, -1, 0.74), at(sections[2]!, -1, 0.5)], 7, tone.yellow);

// Baranda de proa
const edge = sections.slice(0, 5).map((section) => at(section, -1, 1));
for (const [x, y, z] of edge) rail([[x, y, z], [x, y + 1.1, z]], 3);
rail(edge.map(([x, y, z]) => [x, y + 1.1, z] as Vec), 4);

// Oleaje: la proa abre espuma y el agua se dibuja a trazos
let foam = '';
let swell = '';
for (let i = 0; i < 46; i++) {
  const t = i / 45;
  const section = sections[Math.min(6, Math.floor(t * 6.99))]!;
  const [x, , z] = at(section, -1, 0);
  const out = 0.3 + random() * 1.1;
  const zz = z - random() * 4 + 1;
  foam += poly([[x + 0.3, 0, zz + 1.4], [x - out * 0.4, 0.2 + random() * 0.7, zz], [x - out, 0, zz - 1.2]]);
}
for (let i = 0; i < 190; i++) {
  const z = 2 - random() ** 1.6 * 110;
  const x = -9 - random() * 50 + (i % 2) * (60 + random() * 60);
  // Fuera del casco y siempre delante de la cámara.
  if (Math.abs(x) < 8 || 0.62 * (x + 17) + 0.78 * (13 - z) < 9) continue;
  const w = 0.6 + random() * 2.6;
  swell += poly([[x - w, 0, z], [x, 0, z + 0.16 + random() * 0.2], [x + w, 0, z], [x, 0, z - 0.05]]);
}
add(swell, blue);
add(foam, tone.light);

export default s.shapes;
