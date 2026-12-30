import { lienzo, tinta, tonos } from './lienzo';

const { amarillo, blanco, acero, rojo, azul, cian, verde, violeta, carton } = tonos;
const LED = '#7dff8a';

/** Un retrato de 32 × 32 por proyecto, según lo que hace. */
const dibujos: Record<number, (c: ReturnType<typeof lienzo>) => void> = {
  // WeighFlow IoT: una balanza industrial con la lectura por ojos
  1: (c) => {
    c.bloque(3, 5, 26, 4, blanco, 1);
    c.bloque(13, 9, 6, 4, acero, 1);
    c.pieza([[6, 13], [26, 13], [29, 27], [3, 27]], amarillo);
    c.caja(7, 15, 18, 8, tinta);
    for (const x of [9, 18]) c.mapa(x, 16, ['####', '#  #', '#  #', '#  #', '####'], { '#': LED });
    c.caja(14, 20, 2, 2, LED);
    c.caja(12, 25, 8, 1, tinta);
    c.bloque(1, 28, 8, 3, acero, 1);
    c.bloque(23, 28, 8, 3, acero, 1);
  },
  // DaiBot: un monitor en directo
  2: (c) => {
    for (let i = 0; i < 6; i++) {
      c.punto(9 + i, 2 + i, blanco[0]);
      c.punto(22 - i, 2 + i, blanco[0]);
    }
    c.caja(7, 1, 3, 3, rojo[0]);
    c.caja(22, 1, 3, 3, rojo[0]);
    c.bloque(3, 8, 26, 19, violeta);
    c.caja(6, 11, 20, 12, tinta);
    c.mapa(8, 13, ['#', '###', '#####', '###', '#'], { '#': LED });
    c.mapa(18, 13, ['#', '###', '#####', '###', '#'], { '#': LED });
    c.caja(11, 20, 10, 1, LED);
    c.caja(6, 24, 3, 2, rojo[0]);
    c.bloque(9, 28, 14, 3, acero, 1);
  },
  // E-commerce: una caja principal y sus servicios
  3: (c) => {
    c.bloque(2, 3, 8, 7, azul, 1);
    c.bloque(12, 1, 8, 7, verde, 1);
    c.bloque(22, 3, 8, 7, rojo, 1);
    c.bloque(4, 12, 24, 18, carton);
    c.caja(14, 12, 4, 5, blanco[0]);
    c.caja(7, 18, 6, 4, tinta);
    c.caja(19, 18, 6, 4, tinta);
    c.caja(9, 19, 2, 2, cian[0]);
    c.caja(21, 19, 2, 2, cian[0]);
    c.caja(11, 25, 10, 1, tinta);
    for (const x of [12, 15, 18]) c.caja(x, 24, 1, 3, tinta);
  },
  // Evaluador ROSA: una cámara que vigila la postura
  4: (c) => {
    c.bloque(12, 21, 8, 10, acero);
    for (const y of [23, 26, 29]) c.caja(12, y, 8, 1, tinta);
    c.bloque(4, 4, 24, 17, blanco);
    c.disco(16, 12.5, 7, tinta);
    c.disco(16, 12.5, 5, azul[0]);
    c.disco(16, 12.5, 2.5, cian[0]);
    c.caja(13, 9, 2, 2, '#ffffff');
    c.caja(24, 6, 2, 2, rojo[0]);
  },
  // Balanzas TI420: el volquete que se pesa
  5: (c) => {
    c.pieza([[2, 4], [30, 4], [28, 12], [4, 12]], amarillo);
    c.bloque(6, 12, 20, 13, amarillo);
    c.bloque(8, 13, 16, 5, cian, 1);
    for (const x of [11, 14, 17, 20]) c.caja(x, 20, 1, 4, tinta);
    c.caja(7, 21, 3, 2, '#ffffff');
    c.caja(22, 21, 3, 2, '#ffffff');
    c.bloque(1, 18, 5, 12, acero, 1);
    c.bloque(26, 18, 5, 12, acero, 1);
    c.bloque(8, 26, 16, 3, rojo, 1);
  },
  // SAGA: dos servicios que bailan al mismo evento
  6: (c) => {
    for (const [x, y, tono] of [[1, 3, azul], [17, 14, rojo]] as const) {
      c.bloque(x + 1, y, 12, 14, tono);
      c.caja(x + 3, y + 4, 9, 4, tinta);
      c.caja(x + 4, y + 5, 2, 2, '#ffffff');
      c.caja(x + 9, y + 5, 2, 2, '#ffffff');
      c.caja(x + 5, y + 10, 5, 1, tinta);
    }
    c.mapa(17, 4, ['########', '       #', '       #', '     # # #', '      ###', '       #'], { '#': amarillo[0] });
    c.mapa(4, 20, ['  #', ' ###', '# # #', '  #', '  #', '  #########'], { '#': amarillo[0] });
  },
  // CodeCraft Peru: una llama con audífonos
  7: (c) => {
    c.bloque(8, 2, 4, 8, blanco, 1);
    c.bloque(20, 2, 4, 8, blanco, 1);
    c.pieza([[9, 8], [23, 8], [25, 14], [24, 31], [8, 31], [7, 14]], blanco);
    c.bloque(11, 17, 10, 8, carton, 1);
    c.caja(10, 13, 3, 3, tinta);
    c.caja(19, 13, 3, 3, tinta);
    c.caja(14, 18, 4, 2, tinta);
    c.caja(15, 20, 1, 3, tinta);
    c.bloque(4, 12, 4, 7, rojo, 1);
    c.bloque(24, 12, 4, 7, rojo, 1);
    c.caja(9, 27, 15, 1, rojo[0]);
    c.caja(9, 28, 15, 1, amarillo[0]);
    c.caja(9, 29, 15, 1, azul[0]);
  },
};

export const jefe = (id: number) => {
  const c = lienzo(32, 32);
  dibujos[id]?.(c);
  return c.trazados();
};
