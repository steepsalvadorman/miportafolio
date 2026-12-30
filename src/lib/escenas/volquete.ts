import { blue, flip, ink, part, scene, tone, type Quad, type Vec } from '../tinta';

/** Volquete minero visto desde el suelo. */
const s = scene({ eye: [-5.2, 0.75, 5.7], target: [-0.5, 3.7, -1.2] });
const { add, box, checker, face, hatch, line, poly, rail, random } = s;

const tyre = (x0: number, x1: number, z: number, radius: number) => {
  const at = (x: number, angle: number, r = radius): Vec => [x, radius + r * Math.sin(angle), z + r * Math.cos(angle)];
  const { ring, belt } = s.drum([x0, radius, z], [x1, radius, z], radius, radius, { fill: ink, shade: ink, cap: ink, width: 8, streaks: 0 });
  // Banda de rodadura a cuadros
  belt(0, 1, 36, 4, blue);
  add(poly(ring(0, 0.97)), ink, blue, 3);
  let scratches = '';
  for (let i = 0; i < 90; i++) {
    const a = random() * Math.PI * 2;
    const r = radius * (0.66 + random() * 0.14);
    scratches += line([at(x0, a, r), at(x0, a + 0.03, r + radius * (0.05 + random() * 0.13))]);
  }
  add(scratches, undefined, blue, 2.5);
  add(poly(ring(0, 0.58)), tone.yellow, ink, 6);
  add(poly(ring(0, 0.47)), tone.light, ink, 3);
  add(poly(ring(0, 0.26)), tone.pink, ink, 5);
  let bolts = '';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    bolts += line([at(x0, a, radius * 0.34), at(x0, a, radius * 0.41)]);
  }
  add(bolts, undefined, ink, 7);
};

// Tolva
const side: Quad = [[-4.2, 8.4, -13], [-4.2, 7, -3.5], [-4.2, 4.6, -4.6], [-4.2, 4, -12.5]];
face(side, tone.shade, 6);
for (let i = 0; i < 6; i++) face(part(side, i / 6 + 0.03, i / 6 + 0.08, 0, 1), tone.light, 3);
hatch(side, 46, 0.7);

const canopy = box(-4.4, 4.4, 6.9, 7.5, -5, 0.5);
face(canopy.under, tone.under, 6);
hatch(flip(canopy.under), 60, 0.8);
hatch(canopy.under, 40, 0.35, blue, 0.5);
face(canopy.left, tone.shade, 5);
hatch(canopy.left, 24, 0.8);
face(canopy.front, tone.light, 7);
checker(canopy.front, 26, 2, blue);

// Cabina
const cab = box(0.7, 3.4, 4.4, 6.5, -3, -0.5);
face(cab.left, tone.shade, 5);
face(part(cab.left, 0.14, 0.88, 0.14, 0.62), ink, 4);
hatch(flip(cab.left), 22, 0.42);
face(cab.front, tone.light, 6);
const glass = part(cab.front, 0.08, 0.92, 0.12, 0.66);
face(glass, blue, 5);
hatch(glass, 26, 0.75);
add(poly(part(glass, 0.12, 0.24, 0, 1)) + poly(part(glass, 0.29, 0.33, 0, 1)), tone.light);
add(poly(part(cab.front, 0, 1, 0.9, 1)), tone.pink);

// Indicador de carga
const panel = box(-3.8, -0.1, 4.4, 6.4, -1.6, 0.35);
face(panel.left, tone.shade, 5);
hatch(panel.left, 14, 0.9);
face(panel.front, ink, 7);
const screen = part(panel.front, 0.05, 0.95, 0.08, 0.72);
face(screen, '#08104a', 3);

// Plataforma
const deck = box(-4.4, 4.4, 3.95, 4.4, -4, 0.4);
face(deck.under, tone.under, 6);
hatch(deck.under, 60, 0.7);
face(deck.left, tone.shade, 5);
face(deck.front, tone.yellow, 6);
hatch(deck.front, 70, 0.6);

tyre(2.1, 4.1, -9.5, 1.95);
tyre(-4.1, -2.1, -9.5, 1.95);
tyre(2.3, 4.1, -2.3, 1.95);

// Radiador
const grille = box(-1.9, 1.9, 1.7, 3.95, -3.5, 0);
face(grille.left, tone.shade, 5);
hatch(grille.left, 30, 0.9);
face(grille.front, tone.light, 6);
const core = part(grille.front, 0.08, 0.92, 0.1, 0.92);
face(core, ink, 4);
for (let i = 0; i < 9; i++) add(poly(part(core, 0.03, 0.97, i / 9 + 0.03, i / 9 + 0.065)), i % 3 ? blue : tone.light);

tyre(-4.1, -2.3, -2.3, 1.95);

// Parachoques, faros y escalera
const bumper = box(-2.5, 2.9, 0.75, 1.75, -0.6, 0.5);
face(bumper.left, tone.shade, 5);
face(bumper.front, tone.light, 7);
checker(part(bumper.front, 0.24, 0.76, 0, 1), 10, 4, blue);
hatch(flip(bumper.front), 50, 0.3);
for (const u of [0.03, 0.13, 0.79, 0.89]) {
  const lamp = part(bumper.front, u, u + 0.08, 0.2, 0.72);
  face(lamp, tone.yellow, 5);
  add(poly(part(lamp, 0.2, 0.8, 0.2, 0.8)), tone.light);
}
const stairs: Quad = [[0.9, 4, 0.55], [2, 4, 0.55], [0.2, 1.75, 0.7], [-0.9, 1.75, 0.7]];
face(stairs, tone.pink, 6);
for (let i = 1; i < 9; i++) add(poly(part(stairs, 0.08, 0.92, i / 9, i / 9 + 0.045)), ink);

// Barandas
for (const x of [2.1, 3.2, 4.3]) rail([[x, 4.4, 0.35], [x, 4.95, 0.35]], 3);
rail([[2.1, 4.95, 0.35], [4.3, 4.95, 0.35]], 4);
rail([[0.9, 5, 0.6], [-0.9, 2.6, 0.75]], 4);
rail([[2, 5, 0.6], [0.2, 2.6, 0.75]], 4);

s.label(screen, '46,8 t', 0.53, tone.yellow);

export default s.shapes;
