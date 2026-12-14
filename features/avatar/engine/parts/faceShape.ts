import type { HexColor } from '../types';

const FEMME_FACE =
  'M61 92C60 62 76 53 100 53C124 53 139 62 139 92C139 120 125 142 105 149Q100 152 95 149C75 142 61 120 61 92Z';
const HOMME_FACE =
  'M60 92C58 62 76 53 100 53C124 53 142 62 140 92V110Q139 132 116 148Q100 154 84 148Q61 132 60 110Z';

/** Contour crânien commun aux deux modes, mâchoire douce ou structurée. */
export function faceOutline(femme: boolean): string {
  return femme ? FEMME_FACE : HOMME_FACE;
}

/** Ombre portée du côté opposé à la source de lumière (haut-gauche). */
export function faceShadow(): string {
  return 'M118 56C132 64 136 78 136 94C136 122 125 142 104 147C115 137 122 120 122 102C122 81 121 66 118 56Z';
}

/** Zone de lumière rasante sur le front et la pommette gauche. */
export function faceLight(): string {
  return 'M69 74Q81 59 99 57Q84 68 76 90Q70 105 66 96Z';
}

/** Modelé du nez : arête éclairée, aile ombrée et pointe. */
export function noseModel(shadow: HexColor, light: HexColor, ink: HexColor): string {
  return (
    `<path d="M98 106Q96 115 93.5 119Q100 123 106 119" fill="none" stroke="${shadow}" stroke-width="1.9"/>` +
    `<path d="M98.5 108v7M97 119Q100 121.5 103 119" fill="none" stroke="${light}" stroke-width="1.5" opacity=".7"/>` +
    `<path d="M99 121h4" stroke="${ink}" stroke-width="1.1" opacity=".45"/>`
  );
}
