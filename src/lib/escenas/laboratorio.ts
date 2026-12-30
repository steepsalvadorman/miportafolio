import { blue, flip, ink, navy, part, scene, tone, type Quad, type Vec } from '../tinta';

/** Mesa de laboratorio: bureta y balanza analítica conectadas al LIMS. */
const s = scene({ eye: [-6.2, 5.6, 12.5], target: [0.4, 3.5, 0], focal: 1150, seed: 43 });
const { add, checker, drum, face, hatch, label, line, poly, rail, solid } = s;

// Mesa
const table = solid([-14, 14, -2.2, 0, -5, 3.6], tone.light, tone.shade, tone.pink, 6);
checker(part(table.front, 0, 1, 0, 0.3), 60, 2, blue);
hatch([[-14, 0, -5], [14, 0, -5], [14, 0, 3.6], [-14, 0, 3.6]], 70, 0.35);

// Monitor con el LIMS
solid([4, 6.4, 0, 0.3, -3.4, -1.6]);
solid([4.9, 5.5, 0.3, 2.2, -2.8, -2.4], ink, ink);
const monitor = solid([1.4, 9, 1.9, 7.4, -2.6, -2.1], ink, tone.shade, tone.light, 7);
const display = part(monitor.front, 0.04, 0.96, 0.05, 0.94);
face(display, tone.light, 4);
face(part(display, 0, 1, 0, 0.2), blue, 4);
label(part(display, 0.03, 0.34, 0.02, 0.18), 'LIMS', 0.95, tone.light);
[['12,407 g', '✓'], ['24,85 ml', '✓'], ['8,113 g', '✓']].forEach(([value], i) => {
  const row = part(display, 0.04, 0.96, 0.25 + i * 0.245, 0.45 + i * 0.245);
  face(row, i === 0 ? tone.yellow : tone.cream, 3);
  label(part(row, 0.03, 0.62, 0, 1), value!, 0.62, ink);
  const tick = part(row, 0.76, 0.94, 0.12, 0.88);
  add(line([part(tick, 0.1, 1, 0.5, 1)[0], part(tick, 0.4, 1, 0.85, 1)[0], part(tick, 0.95, 1, 0.1, 1)[0]]), undefined, blue, 7);
});

// Soporte y bureta
const stand = -5.2;
solid([stand - 1.7, stand + 1.5, 0, 0.28, -1.6, 1.4], tone.yellow, tone.pink, tone.yellow);
rail([[stand - 1.1, 0.2, -0.8], [stand - 1.1, 8.9, -0.8]], 7, tone.shade);
for (const y of [7.4, 5.4]) rail([[stand - 1.1, y, -0.8], [stand + 0.1, y, 0]], 8, tone.yellow);
drum([stand + 0.1, 3.8, 0], [stand + 0.1, 9.3, 0], 0.3, 0.3, { shade: tone.shade, streaks: 0 });
drum([stand + 0.1, 3.8, 0], [stand + 0.1, 7.6, 0], 0.3, 0.3, { fill: blue, shade: navy, cap: tone.shade, streaks: 0, width: 4 });
let marks = '';
for (let i = 0; i < 22; i++) marks += line([[stand - 0.12, 4.1 + i * 0.23, 0.28], [stand + (i % 5 ? 0.06 : 0.24), 4.1 + i * 0.23, 0.28]]);
add(marks, undefined, tone.light, 2);
rail([[stand - 0.45, 3.55, 0.1], [stand + 0.65, 3.55, 0.1]], 8, tone.pink);
drum([stand + 0.1, 3, 0], [stand + 0.1, 3.8, 0], 0.07, 0.2, { fill: tone.light, streaks: 0, width: 4 });

// Matraz
drum([stand + 0.1, 0.28, 0], [stand + 0.1, 2, 0], 1.25, 0.4, { fill: tone.light, streaks: 0 });
drum([stand + 0.1, 0.32, 0], [stand + 0.1, 1.15, 0], 1.2, 0.8, { fill: tone.pink, shade: '#c4287a', cap: tone.light, streaks: 0.7, width: 4 });
drum([stand + 0.1, 2, 0], [stand + 0.1, 2.6, 0], 0.36, 0.4, { fill: tone.light, streaks: 0 });
add(poly([[stand + 0.02, 2.75, 0], [stand + 0.18, 2.75, 0], [stand + 0.1, 2.98, 0]]), blue, ink, 3);

// Balanza analítica con su cámara de vidrio
const [x0, x1, z0, z1] = [-2.7, 1.3, 0, 2.9];
const cage = s.box(x0 + 0.15, x1 - 0.15, 1.1, 4.4, z0 + 0.1, z1 - 0.9);
face(cage.front.map(([x, y]) => [x, y, z0 + 0.1]) as Quad, tone.shade, 5);
hatch(cage.front.map(([x, y]) => [x, y, z0 + 0.1]) as Quad, 24, 0.6, ink, 0.3);
const base = solid([x0, x1, 0, 1.1, z0, z1], tone.light, tone.shade, tone.light, 6);
hatch(flip(base.left), 18, 0.7);
drum([-0.7, 1.1, 1], [-0.7, 1.35, 1], 0.2, 0.2, { streaks: 0 });
drum([-0.7, 1.35, 1], [-0.7, 1.45, 1], 1.05, 1.05, { fill: tone.yellow, cap: tone.yellow, streaks: 0 });
drum([-0.7, 1.45, 1], [-0.7, 2.5, 1], 0.55, 0.55, { fill: tone.pink, shade: '#c4287a', cap: tone.light });
// Reflejos y aristas del vidrio
add(poly(part(cage.front, 0.08, 0.2, 0.05, 0.95)) + poly(part(cage.front, 0.25, 0.29, 0.05, 0.95)), 'rgb(255 255 255 / 0.75)');
for (const quad of [cage.left, cage.front]) add(poly(quad), undefined, ink, 5);
solid([x0, x1, 4.4, 4.75, z0, z1 - 0.8], blue, navy, tone.light, 5);
const readout = part(base.front, 0.08, 0.78, 0.14, 0.86);
face(readout, navy, 5);
label(readout, '12,407 g', 0.56, tone.yellow);
face(part(base.front, 0.83, 0.94, 0.3, 0.7), tone.pink, 4);

// Cables serie hasta el monitor
const cable = (points: Vec[]) => rail(points, 7, tone.yellow);
cable([[1.3, 0.4, 0.8], [2.6, 0.05, 0.9], [4.6, 0.05, 0.2], [5, 0.05, -1.6]]);
cable([[stand + 1.5, 0.12, 0.9], [-3.4, 0.05, 2.2], [-3, 0.05, 3.2], [2.4, 0.05, 3.2], [5.8, 0.05, 1.4], [5.8, 0.05, -1.6]]);

export default s.shapes;
