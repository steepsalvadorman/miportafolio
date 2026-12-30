import { blue, flip, ink, part, scene, tone, type Quad } from '../tinta';

/** Concentradora (molino de bolas y faja) y planta de óxidos (tanques y cátodos), con la auditoría en primer plano. */
const s = scene({ eye: [-8, 2.6, 13], target: [1.4, 4.8, -3], focal: 1000, seed: 31 });
const { add, box, checker, drum, face, hatch, label, line, poly, rail, solid } = s;

// Suelo
s.ground(tone.under);
hatch([[-12, 0, -6], [24, 0, -6], [14, 0, 5], [-9, 0, 5]], 60, 0.8, ink, 0.25);

// Nave de la concentradora
const hall = solid([-15, -1, 0, 11, -26, -18]);
for (let i = 1; i < 14; i++) add(line([[-15 + i, 0, -18], [-15 + i, 11, -18]]), undefined, ink, 2);
face(part(hall.front, 0.1, 0.9, 0.12, 0.26), blue, 4);
hatch(flip(hall.front), 50, 0.5);

// Faja transportadora hasta la tolva
const belt: Quad = [[-16, 6, -12], [3.6, 13.4, -12], [3.6, 12.2, -12], [-16, 4.8, -12]];
for (const x of [-10, -4]) rail([[x, 0, -12], [x, 7.4 + (x + 10) * 0.38, -12]], 7, tone.shade);
face(belt, tone.yellow, 6);
checker(part(belt, 0, 1, 0.3, 0.7), 34, 2, ink);
drum([4.6, 8, -12.5], [4.6, 13, -12.5], 1, 3.1, { cap: tone.pink });

// Planta de óxidos: tanques de lixiviación y extracción por solventes
for (const [x, z, r, h] of [[39, -15, 5.4, 15], [25, -10, 4.6, 12]] as const) {
  const tank = drum([x, 0, z], [x, h, z], r, r, { shade: tone.shade });
  tank.belt(0.8, 0.95, 40, 2, blue);
  add(line(tank.ring(0.98)), undefined, ink, 3);
  rail([[x - r * 0.72, 0, z + r * 0.74], [x - r * 0.72, h + 0.8, z + r * 0.74]], 3);
}
rail([[21, 3, -7.6], [17, 3, -7.6], [17, 0.1, -7]], 11, tone.pink);

// Molino de bolas
for (const x of [-7.6, 3.4]) {
  const base = solid([x - 0.9, x + 0.9, 0, 2.7, -5, -1.4]);
  hatch(base.front, 14, 0.8);
}
drum([4.9, 3.9, -3.2], [2.6, 3.9, -3.2], 0.9, 1.1, { fill: tone.yellow, shade: tone.pink });
drum([3.1, 3.9, -3.2], [1.9, 3.9, -3.2], 1.2, 3, { fill: tone.shade });
const shell = drum([1.9, 3.9, -3.2], [-6, 3.9, -3.2], 3, 3, { fill: blue, shade: '#0a0733', cap: tone.shade, width: 7, streaks: 0.8 });
for (const t of [0.24, 0.48, 0.72]) add(line(shell.ring(t).slice(0, 48)), undefined, ink, 2);
const gear = drum([-5, 3.9, -3.2], [-6, 3.9, -3.2], 3.6, 3.6, { fill: tone.yellow, shade: tone.pink, cap: tone.yellow, width: 6, streaks: 0 });
gear.belt(0, 1, 60, 1, ink);
add(poly(gear.ring(1, 0.84)), tone.light, ink, 5);
drum([-6, 3.9, -3.2], [-7, 3.9, -3.2], 2.6, 1.3, { fill: tone.light, cap: tone.shade });
drum([-7, 3.9, -3.2], [-8.8, 3.9, -3.2], 1.1, 1.1, { fill: tone.pink, cap: ink });

// Cátodos de cobre apilados
for (let i = 0; i < 6; i++) solid([-5.6 + (i % 2) * 0.12, -2.2 + (i % 2) * 0.12, i * 0.26, i * 0.26 + 0.2, 1.4, 4], tone.pink, '#c4287a', tone.cream, 3);
for (const x of [-4.8, -3]) face(box(x, x + 0.2, 0, 1.6, 1.4, 4.06).front, ink, 2);

// Tablero de auditoría
const board: Quad = [[-1.4, 5.1, 4], [2.6, 5.1, 4.6], [2.6, 0.2, 5], [-1.4, 0.2, 4.4]];
face(board.map(([x, y, z]) => [x + 0.22, y - 0.12, z - 0.25]) as Quad, ink, 6);
face(board, tone.yellow, 7);
face(part(board, 0.07, 0.93, 0.1, 0.95), tone.light, 5);
face(part(board, 0.3, 0.7, -0.05, 0.08), ink, 5);
checker(part(board, 0.33, 0.67, -0.02, 0.05), 8, 2, tone.light);
[['ISO 9001', 0.17], ['ISO 37001', 0.38]].forEach(([text, v]) => {
  const row = part(board, 0.1, 0.9, v as number, (v as number) + 0.17);
  label(part(row, 0, 0.76, 0, 1), text as string, 0.4, ink);
  face(part(row, 0.8, 0.98, 0.12, 0.88), blue, 4);
  const tick = part(row, 0.8, 0.98, 0.12, 0.88);
  add(line([part(tick, 0.22, 1, 0.5, 1)[0], part(tick, 0.44, 1, 0.74, 1)[0], part(tick, 0.8, 1, 0.24, 1)[0]]), undefined, tone.light, 7);
});
for (let i = 0; i < 4; i++) {
  const row = part(board, 0.14, 0.88, 0.62 + i * 0.075, 0.65 + i * 0.075);
  add(poly(part(row, 0, 0.1, 0, 1)), tone.pink, ink, 2);
  add(poly(part(row, 0.16, 0.94 - (i % 2) * 0.22, 0.2, 0.8)), ink);
}

export default s.shapes;
