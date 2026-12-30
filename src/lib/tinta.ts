/**
 * Dibujo a tinta en perspectiva. Cada escena se modela con cajas y cilindros, se proyecta
 * con una cámara gran angular al compilar y llega a la página como trazos SVG.
 *
 * Ejes: x hacia la derecha, y hacia arriba, z hacia quien mira. Se pinta de atrás hacia delante.
 */
export type Vec = [number, number, number];
export type Point = [number, number];
export type Quad = [Vec, Vec, Vec, Vec];

export interface Shape {
  d?: string;
  fill?: string;
  stroke?: string;
  width?: number;
  /** Rótulo tumbado sobre una cara. */
  text?: string;
  matrix?: string;
  size?: number;
}

export const ink = '#0b0a14';
export const blue = '#0a3cff';
export const navy = '#0a0733';
export const tone = { light: '#ffffff', shade: '#b9b4ff', pink: '#ff9ccb', yellow: '#ffd21f', cream: '#fff6d6', under: '#1a1f8f' };

const sub = (a: Vec, b: Vec): Vec => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: Vec, b: Vec): Vec => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: Vec): Vec => a.map((n) => n / Math.hypot(...a)) as Vec;
const mix = (a: Vec, b: Vec, t: number): Vec => a.map((n, i) => n + (b[i]! - n) * t) as Vec;

/** Punto de una cara: u de izquierda a derecha, v de arriba abajo. */
export const on = ([a, b, c, d]: Quad, u: number, v: number) => mix(mix(a, b, u), mix(d, c, u), v);
export const part = (quad: Quad, u0: number, u1: number, v0: number, v1: number): Quad => [
  on(quad, u0, v0),
  on(quad, u1, v0),
  on(quad, u1, v1),
  on(quad, u0, v1),
];
/** La misma cara con el rayado naciendo desde abajo. */
export const flip = (quad: Quad) => part(quad, 0, 1, 1, 0);

const hull = (points: Point[]) => {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list: Point[]) => {
    const out: Point[] = [];
    for (const p of list) {
      while (out.length > 1) {
        const [a, b] = [out[out.length - 2]!, out[out.length - 1]!];
        if ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) > 0) break;
        out.pop();
      }
      out.push(p);
    }
    return out.slice(0, -1);
  };
  return [...half(sorted), ...half(sorted.reverse())];
};

interface Camera {
  eye: Vec;
  target: Vec;
  focal?: number;
  stroke?: number;
  seed?: number;
}

export const scene = ({ eye, target, focal = 1150, stroke = 1.5, seed = 7 }: Camera) => {
  const forward = unit(sub(target, eye));
  const right = unit(cross(forward, [0, 1, 0]));
  const up = cross(right, forward);
  const shapes: Shape[] = [];

  /** Azar con semilla: el trazo a mano sale igual en cada compilación. */
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };

  const project = (p: Vec): Point => {
    const ray = sub(p, eye);
    const depth = dot(ray, forward);
    return [(focal * dot(ray, right)) / depth, (-focal * dot(ray, up)) / depth];
  };
  const path = (points: Point[]) => points.map(([x, y], i) => `${i ? 'L' : 'M'}${Math.round(x)} ${Math.round(y)}`).join('');
  const line = (points: Vec[]) => path(points.map(project));
  const poly = (points: Vec[]) => `${line(points)}Z`;
  const add = (d: string, fill?: string, color?: string, width?: number) =>
    shapes.push({ d, fill, stroke: color, width: width && width * stroke });
  /** Suelo o mar hasta el horizonte. */
  const ground = (fill: string) => {
    const y = Math.round(project([eye[0] + forward[0] * 1e6, 0, eye[2] + forward[2] * 1e6])[1]);
    add(`M-4000 ${y}H4000V4000H-4000Z`, fill, ink, 3);
  };
  const face = (points: Vec[], fill: string, width = 5) => add(poly(points), fill, ink, width);

  /** Rayado: trazos en cuña que nacen en el borde superior de la cara y se cortan a distinta altura. */
  const hatch = (quad: Quad, count: number, reach: number, color = ink, thick = 0.4) => {
    let d = '';
    for (let i = 0; i < count; i++) {
      const u = (i + random() * 0.8) / count;
      const end = reach * (0.45 + random() * 0.55);
      const w = (thick * (0.5 + random())) / count;
      d += poly([on(quad, u, 0), on(quad, Math.min(1, u + w), 0), on(quad, Math.min(1, u + 0.05), end)]);
    }
    add(d, color);
  };

  const checker = (quad: Quad, columns: number, rows: number, color = ink) => {
    let d = '';
    for (let i = 0; i < columns; i++)
      for (let j = i % 2; j < rows; j += 2) d += poly(part(quad, i / columns, (i + 1) / columns, j / rows, (j + 1) / rows));
    add(d, color);
  };

  const box = (x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => ({
    front: [[x0, y1, z1], [x1, y1, z1], [x1, y0, z1], [x0, y0, z1]] as Quad,
    left: [[x0, y1, z0], [x0, y1, z1], [x0, y0, z1], [x0, y0, z0]] as Quad,
    right: [[x1, y1, z1], [x1, y1, z0], [x1, y0, z0], [x1, y0, z1]] as Quad,
    top: [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]] as Quad,
    under: [[x0, y0, z1], [x1, y0, z1], [x1, y0, z0], [x0, y0, z0]] as Quad,
  });

  /** Caja con las caras que ve la cámara ya pintadas. */
  const solid = (bounds: [number, number, number, number, number, number], front: string = tone.light, side: string = tone.shade, top: string = tone.light, width = 5) => {
    const quads = box(...bounds);
    if (eye[1] > bounds[3]) face(quads.top, top, width);
    if (eye[1] < bounds[2]) face(quads.under, tone.under, width);
    if (eye[0] < bounds[0]) face(quads.left, side, width);
    if (eye[0] > bounds[1]) face(quads.right, side, width);
    face(quads.front, front, width);
    return quads;
  };

  const rail = (points: Vec[], width: number, color: string = tone.light) => {
    add(line(points), undefined, ink, width + 5);
    add(line(points), undefined, color, width);
  };

  /** Cilindro o cono truncado entre dos centros, con sombra y rayado en el lado opuesto a la luz. */
  const drum = (
    a: Vec,
    b: Vec,
    ra: number,
    rb: number,
    { fill = tone.light, shade = tone.shade, cap = tone.light, width = 5, streaks = 0.5 }: { fill?: string; shade?: string; cap?: string; width?: number; streaks?: number } = {},
  ) => {
    const axis = unit(sub(b, a));
    const side = unit(cross(axis, Math.abs(axis[1]) > 0.9 ? [0, 0, 1] : [0, 1, 0]));
    const other = cross(side, axis);
    const normal = (angle: number) => side.map((n, i) => n * Math.cos(angle) + other[i]! * Math.sin(angle)) as Vec;
    const at = (t: number, angle: number, scale = 1): Vec => {
      const radius = (ra + (rb - ra) * t) * scale;
      const dir = normal(angle);
      return mix(a, b, t).map((n, i) => n + dir[i]! * radius) as Vec;
    };
    const steps = 48;
    const ring = (t: number, scale = 1) => Array.from({ length: steps }, (_, i) => at(t, (i / steps) * Math.PI * 2, scale));
    add(`${path(hull([...ring(0), ...ring(1)].map(project)))}Z`, fill, ink, width);

    const light = unit([-0.75, 0.55, 0.35]);
    let dark = '';
    let marks = '';
    for (let i = 0; i < steps; i++) {
      const [p, q] = [(i / steps) * Math.PI * 2, ((i + 1) / steps) * Math.PI * 2];
      const n = normal((p + q) / 2);
      if (dot(n, sub(eye, at(0.5, (p + q) / 2))) < 0 || dot(n, light) > -0.05) continue;
      dark += poly([at(0, p), at(1, p), at(1, q), at(0, q)]);
      if (random() < streaks) {
        const end = 0.25 + random() * 0.6;
        marks += poly([at(0, p), at(0, q), at(end, (p + q) / 2)]);
      }
    }
    add(dark, shade);
    add(marks, ink);
    add(`${path(hull([...ring(0), ...ring(1)].map(project)))}Z`, undefined, ink, width);
    for (const [t, centre, sign] of [[0, a, -1], [1, b, 1]] as const)
      if ((ra + (rb - ra) * t) > 0.01 && dot(axis, sub(eye, centre)) * sign > 0) add(poly(ring(t)), cap, ink, width);

    /** Banda de cuadros alrededor del cilindro, entre dos alturas. */
    const belt = (t0: number, t1: number, columns: number, rows: number, color = ink) => {
      let d = '';
      for (let i = 0; i < columns; i++) {
        const [p, q] = [(i / columns) * Math.PI * 2, ((i + 1) / columns) * Math.PI * 2];
        if (dot(normal((p + q) / 2), sub(eye, at(t0, (p + q) / 2))) < 0) continue;
        for (let j = i % 2; j < rows; j += 2) {
          const [s0, s1] = [t0 + ((t1 - t0) * j) / rows, t0 + ((t1 - t0) * (j + 1)) / rows];
          d += poly([at(s0, p), at(s1, p), at(s1, q), at(s0, q)]);
        }
      }
      add(d, color);
    };
    return { ring, at, belt };
  };

  /** Texto centrado en una cara; `size` es la fracción de su altura. */
  const label = (quad: Quad, text: string, size: number, color: string) => {
    const [centre, east, west, north, south] = [[0.5, 0.5], [0.8, 0.5], [0.2, 0.5], [0.5, 0.2], [0.5, 0.8]].map(([u, v]) => project(on(quad, u!, v!))) as [Point, Point, Point, Point, Point];
    const across = Math.hypot(...sub(quad[1], quad[0]));
    const down = Math.hypot(...sub(quad[3], quad[0]));
    const k = 100 / down;
    const matrix = [
      (east[0] - west[0]) / (0.6 * across * k),
      (east[1] - west[1]) / (0.6 * across * k),
      (south[0] - north[0]) / 60,
      (south[1] - north[1]) / 60,
      ...centre,
    ];
    shapes.push({ text, fill: color, size: size * 100, matrix: matrix.map((value) => value.toFixed(3)).join(' ') });
  };

  return { shapes, eye, random, line, poly, add, ground, face, hatch, checker, box, solid, rail, drum, label };
};
