import { lienzo } from './lienzo';

/** Noche sobre una mina a tajo abierto. El suelo ocupa las últimas SUELO filas. */
export const ANCHO = 640;
export const ALTO = 200;
export const SUELO = 16;
const c = lienzo(ANCHO, ALTO);

// Cielo por franjas: las líneas de cada azul se ensanchan hasta tapar al anterior.
const cielos = ['#0b0d2a', '#101652', '#15247c', '#1b37a6'];
c.caja(0, 0, ANCHO, ALTO, cielos[0]!);
for (let i = 1; i < cielos.length; i++) {
  let y = 14 + i * 34;
  for (const grosor of [1, 1, 2, 3, 4]) {
    c.caja(0, y, ANCHO, grosor, cielos[i]!);
    y += grosor + 6 - grosor;
  }
  c.caja(0, y, ANCHO, ALTO - y, cielos[i]!);
}
let azar = 87;
const siguiente = () => (azar = (azar * 16807) % 2147483647) / 2147483647;
for (let i = 0; i < 90; i++) {
  const x = Math.floor(siguiente() * ANCHO);
  const y = Math.floor(siguiente() * 95);
  if (x > 160 && x < 330) continue; // Deja limpio el fondo del texto
  c.punto(x, y, i % 3 ? '#5a78d8' : '#e6ebff');
  if (i % 11 === 0) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) c.punto(x + dx!, y + dy!, '#5a78d8');
}

// Cordillera
for (let x = 0; x < ANCHO; x++) {
  const t = Math.floor(x / 4) * 4;
  const h = 34 + 15 * Math.sin(t / 41) + 9 * Math.sin(t / 17 + 2) + 5 * Math.sin(t / 7);
  c.caja(x, ALTO - SUELO - Math.round(h / 3) * 3, 1, 70, '#111b62');
}
// Tajo: bancos escalonados que bajan hacia el centro de cada tramo
for (let x = 0; x < ANCHO; x++) {
  const d = Math.abs((x % 320) - 160);
  const banco = Math.min(6, Math.floor(d / 24));
  const y = ALTO - SUELO - 2 - banco * 6;
  c.caja(x, y, 1, 60, '#0d1348');
  c.caja(x, y, 1, 1, '#2747b8');
  if (x % 24 === 11 && banco > 0) c.caja(x, y - 3, 2, 2, '#ffb81c');
}
// Pasarela del hangar
c.caja(0, ALTO - SUELO, ANCHO, SUELO, '#0b0d2a');
for (let x = 0; x < ANCHO; x += 16) {
  c.caja(x, ALTO - SUELO, 15, 15, '#2a3164');
  c.caja(x, ALTO - SUELO, 15, 2, '#8490cc');
  c.caja(x, ALTO - SUELO + 2, 2, 13, '#4c5792');
  c.caja(x + 4, ALTO - SUELO + 5, 8, 7, '#1a2050');
  c.caja(x + 4, ALTO - SUELO + 11, 8, 1, '#4c5792');
}
export const mina = c.trazados();
