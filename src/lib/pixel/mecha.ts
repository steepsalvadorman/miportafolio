import { lienzo, tinta, tonos, type Punto } from './lienzo';

/** Mecha minero: casco con lámpara, cabina de excavadora, taladro y cañón. Un lienzo por pieza que se mueve. */
export const ANCHO = 148;
export const ALTO = 122;
const { amarillo, blanco, acero, rojo, azul, cian } = tonos;
const eje = 60;
const nuevo = () => lienzo(ANCHO, ALTO);
const espejo = (puntos: Punto[]) => puntos.map(([x, y]) => [eje * 2 - x, y] as Punto);

const piernas = nuevo();
for (const lado of [(p: Punto[]) => p, espejo]) {
  piernas.pieza(lado([[43, 72], [56, 72], [55, 88], [42, 88]]), acero);
  piernas.pieza(lado([[36, 92], [55, 92], [57, 110], [32, 110]]), blanco, 3);
  piernas.pieza(lado([[39, 83], [54, 83], [56, 92], [47, 98], [37, 92]]), amarillo);
  piernas.pieza(lado([[31, 108], [56, 108], [58, 121], [25, 121], [25, 115]]), azul, 3);
  piernas.pieza(lado([[39, 102], [51, 102], [51, 106], [39, 106]]), rojo, 1);
}
for (const x of [28, 64]) piernas.caja(x + 1, 117, 25, 1, tinta);
piernas.pieza([[44, 66], [76, 66], [79, 76], [68, 78], [60, 86], [52, 78], [41, 76]], acero);
piernas.pieza([[54, 68], [66, 68], [65, 79], [60, 84], [55, 79]], rojo);

const torso = nuevo();
for (const x of [29, 83]) {
  torso.bloque(x, 16, 8, 20, acero);
  torso.caja(x + 1, 20, 6, 2, tinta);
}
torso.pieza([[46, 58], [74, 58], [72, 69], [48, 69]], acero);
torso.caja(49, 62, 22, 1, tinta);
torso.caja(49, 65, 22, 1, tinta);
torso.pieza([[36, 33], [84, 33], [90, 44], [81, 62], [39, 62], [30, 44]], amarillo, 3);
torso.pieza([[46, 37], [74, 37], [70, 50], [50, 50]], cian, 2);
for (let i = 0; i < 9; i++) torso.caja(60 - i, 39 + i, 3, 1, '#ffffff');
for (const x of [38, 75]) for (let i = 0; i < 3; i++) torso.caja(x, 47 + i * 3, 7, 1, tinta);
torso.caja(47, 54, 26, 6, tinta);
for (let y = 0; y < 4; y++) for (let x = 0; x < 24; x++) if ((x + y) % 8 < 4) torso.punto(48 + x, 55 + y, amarillo[1]);

const cabeza = nuevo();
cabeza.caja(75, 5, 1, 18, tinta);
cabeza.caja(74, 2, 3, 4, rojo[0]);
cabeza.bloque(46, 20, 5, 11, acero);
cabeza.bloque(69, 20, 7, 11, acero);
cabeza.pieza([[52, 13], [68, 13], [72, 19], [72, 30], [66, 36], [54, 36], [48, 30], [48, 19]], blanco, 3);
cabeza.pieza([[53, 12], [67, 12], [71, 19], [49, 19]], amarillo, 2);
cabeza.bloque(56, 8, 8, 6, cian, 1);
cabeza.caja(50, 21, 21, 7, tinta);
cabeza.pieza([[56, 30], [64, 30], [63, 36], [57, 36]], rojo, 1);
const visor = nuevo();
visor.caja(51, 22, 19, 5, cian[2]);
visor.caja(51, 22, 19, 3, cian[0]);
visor.caja(54, 23, 5, 2, '#ffffff');

const brazoTaladro = nuevo();
brazoTaladro.bloque(17, 48, 14, 16, acero);
brazoTaladro.pieza([[13, 27], [34, 27], [37, 34], [36, 49], [12, 52], [9, 38]], amarillo, 3);
// Unidad 87
brazoTaladro.mapa(16, 34, ['### ###', '# #   #', '###   #', '# #   #', '###   #'], { '#': tinta });
brazoTaladro.pieza([[11, 61], [35, 61], [37, 80], [9, 80]], blanco, 3);
brazoTaladro.bloque(15, 65, 15, 5, rojo, 1);
brazoTaladro.bloque(11, 79, 24, 5, acero, 1);

/** Dos cuadros del taladro: al alternarlos parece que gira. */
const taladro = [0, 3].map((fase) => {
  const c = nuevo();
  c.pieza([[11, 85], [35, 85], [24, 114], [22, 114]], blanco, 3);
  for (let y = 86; y < 112; y++) {
    const medio = 11.5 * (1 - (y - 85) / 29);
    for (let x = Math.ceil(23 - medio); x < 23 + medio; x++)
      if ((((y * 2 - x + fase * 2) % 12) + 12) % 12 < 4) c.punto(x, y, acero[x > 24 ? 2 : 0]);
  }
  return c;
});

const brazoCanon = nuevo();
brazoCanon.bloque(90, 47, 13, 14, acero);
brazoCanon.pieza([[86, 27], [107, 27], [111, 38], [108, 52], [84, 49], [83, 34]], amarillo, 3);
brazoCanon.pieza([[90, 57], [120, 57], [124, 62], [124, 73], [119, 77], [94, 77], [88, 71]], azul, 3);
brazoCanon.bloque(98, 61, 14, 5, rojo, 1);
brazoCanon.bloque(123, 60, 7, 15, acero);
brazoCanon.bloque(130, 58, 7, 19, blanco);
brazoCanon.caja(137, 63, 2, 9, cian[0]);

export const luna = (() => {
  const c = lienzo(116, 116);
  c.disco(58, 58, 57, '#3f86f8');
  c.disco(58, 58, 52, '#7cc0ff');
  for (const [x, y, r] of [[30, 34, 8], [84, 26, 5], [92, 58, 9], [22, 70, 5], [60, 14, 4]] as const) {
    c.disco(x, y, r, '#3f86f8');
    c.disco(x + 1, y + 1, r - 2, '#5aa2ff');
  }
  return c.trazados();
})();

export const bala = (() => {
  const c = lienzo(20, 14);
  c.disco(12, 7, 7, cian[2]);
  c.disco(13, 7, 5, cian[0]);
  c.disco(14, 7, 3, '#ffffff');
  c.caja(0, 6, 5, 2, cian[0]);
  return c.trazados();
})();

export const mecha = {
  piernas: piernas.trazados(),
  torso: torso.trazados(),
  cabeza: cabeza.trazados(),
  visor: visor.trazados(),
  brazoTaladro: brazoTaladro.trazados(),
  taladro: taladro.map((c) => c.trazados()),
  brazoCanon: brazoCanon.trazados(),
};
