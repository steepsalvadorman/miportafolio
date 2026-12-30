/** Lienzo de baja resolución: dibuja celdas y las exporta como trazados SVG. */
export type Punto = [x: number, y: number];
/** Tono base, luz (arriba a la izquierda) y sombra (abajo a la derecha). */
export type Tono = [base: string, luz: string, sombra: string];

export const tinta = '#0b0d2a';
export const tonos = {
  amarillo: ['#ffb81c', '#ffe57a', '#c8620a'],
  blanco: ['#e6ebff', '#ffffff', '#93a2d6'],
  acero: ['#4c5792', '#8490cc', '#2a3164'],
  rojo: ['#f0382c', '#ff9478', '#98142c'],
  azul: ['#2860f0', '#72b0ff', '#1636a0'],
  cian: ['#58e8ff', '#ffffff', '#1890e0'],
  verde: ['#38c860', '#a8f8a0', '#107848'],
  violeta: ['#8c50f0', '#c8a0ff', '#4c2098'],
  carton: ['#d89050', '#f8c890', '#905020'],
} satisfies Record<string, Tono>;

export function lienzo(ancho: number, alto: number) {
  const celdas: (string | undefined)[] = new Array(ancho * alto);
  const dentro = (x: number, y: number) => x >= 0 && y >= 0 && x < ancho && y < alto;
  const punto = (x: number, y: number, color: string) => {
    if (dentro(x, y)) celdas[y * ancho + x] = color;
  };

  const caja = (x: number, y: number, w: number, h: number, color: string) => {
    for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) punto(i, j, color);
  };

  const mascara = (puntos: Punto[]) => {
    const set = new Set<number>();
    for (let y = 0; y < alto; y++) {
      const cruces: number[] = [];
      puntos.forEach(([x1, y1], i) => {
        const [x2, y2] = puntos[(i + 1) % puntos.length]!;
        const cy = y + 0.5;
        if (y1 <= cy !== y2 <= cy) cruces.push(x1 + ((cy - y1) / (y2 - y1)) * (x2 - x1));
      });
      cruces.sort((a, b) => a - b);
      for (let k = 0; k + 1 < cruces.length; k += 2)
        for (let x = Math.round(cruces[k]!); x < Math.round(cruces[k + 1]!); x++) if (dentro(x, y)) set.add(y * ancho + x);
    }
    return set;
  };

  /** Pieza de armadura: contorno de tinta, canto iluminado y sombra dura. */
  const pieza = (puntos: Punto[], [base, luz, sombra]: Tono, grosor = 2) => {
    const m = mascara(puntos);
    const tiene = (x: number, y: number) => dentro(x, y) && m.has(y * ancho + x);
    for (const c of m) {
      const x = c % ancho;
      const y = (c - x) / ancho;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as Punto[]) if (!tiene(x + dx, y + dy)) punto(x + dx, y + dy, tinta);
    }
    for (const c of m) {
      const x = c % ancho;
      const y = (c - x) / ancho;
      const oscuro = !tiene(x + grosor, y) || !tiene(x, y + grosor);
      const claro = !tiene(x - 1, y) || !tiene(x, y - 1);
      celdas[c] = oscuro ? sombra : claro ? luz : base;
    }
  };

  const bloque = (x: number, y: number, w: number, h: number, tono: Tono, grosor = 2) =>
    pieza([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], tono, grosor);

  const disco = (cx: number, cy: number, r: number, color: string) => {
    for (let y = Math.floor(cy - r); y <= cy + r; y++)
      for (let x = Math.floor(cx - r); x <= cx + r; x++)
        if ((x + 0.5 - cx) ** 2 + (y + 0.5 - cy) ** 2 <= r * r) punto(x, y, color);
  };

  /** Dibujo a mano: una letra por celda y espacio para transparente. */
  const mapa = (x: number, y: number, filas: string[], colores: Record<string, string>) =>
    filas.forEach((fila, j) => [...fila].forEach((c, i) => colores[c] && punto(x + i, y + j, colores[c]!)));

  /** Une celdas vecinas en rectángulos y agrupa por color. */
  const trazados = () => {
    const usado = new Uint8Array(ancho * alto);
    const porColor = new Map<string, string>();
    for (let y = 0; y < alto; y++)
      for (let x = 0; x < ancho; x++) {
        const i = y * ancho + x;
        const color = celdas[i];
        if (!color || usado[i]) continue;
        const libre = (cx: number, cy: number) => dentro(cx, cy) && celdas[cy * ancho + cx] === color && !usado[cy * ancho + cx];
        let w = 1;
        while (libre(x + w, y)) w++;
        let h = 1;
        while (Array.from({ length: w }, (_, k) => libre(x + k, y + h)).every(Boolean)) h++;
        for (let j = 0; j < h; j++) usado.fill(1, (y + j) * ancho + x, (y + j) * ancho + x + w);
        porColor.set(color, `${porColor.get(color) ?? ''}M${x} ${y}h${w}v${h}h-${w}z`);
      }
    return [...porColor].map(([fill, d]) => ({ fill, d }));
  };

  return { ancho, alto, punto, caja, pieza, bloque, disco, mapa, trazados };
}
