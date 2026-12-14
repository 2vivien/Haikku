import { CREAM_COLOR, INK_COLOR, SMILEY_COLOR, WHITE_COLOR } from '../palettes';
import type { HexColor } from '../types';

/**
 * Génère les mèches arrière ébouriffées dépassant derrière les oreilles.
 * @param shadow Couleur d'ombre des cheveux.
 * @returns Chaîne SVG de la masse arrière.
 */
export function renderMessyHairBack(shadow: HexColor, is3d = false): string {
  const l = 'M68 62Q40 76 39 95Q46 90 51 90Q44 100 51 110Q59 102 68 98Z';
  const r = 'M132 62Q160 76 161 95Q154 90 149 90Q156 100 149 110Q141 102 132 98Z';
  return `<path d="${l}${r}" fill="${shadow}"${is3d ? '' : ` stroke="${INK_COLOR}" stroke-width="2"`}/>`;
}

/**
 * Génère la chevelure anime en désordre par mèches courbes superposées et clips streetwear.
 * @param hair Couleur principale des cheveux.
 * @param shadow Couleur d'ombre cel-shaded des cheveux.
 * @param is3d Active le rendu dégradé doux sans contour noir.
 * @returns Chaîne SVG complète de la coiffure frontale.
 */
export function renderMessyHairFront(hair: HexColor, shadow: HexColor, is3d = false): string {
  const crown =
    'M54 91C45 84 37 74 34 65Q43 67 49 64C38 56 33 46 37 38Q47 42 54 45' +
    'C48 35 50 24 60 19Q65 28 71 33C75 21 86 14 99 14Q96 24 100 29' +
    'C107 19 118 14 129 17Q122 25 125 32C133 25 144 23 153 28Q144 35 144 43' +
    'C153 41 162 45 166 53Q156 55 153 61C161 64 166 72 162 81Q153 82 147 91' +
    'Q142 78 134 69Q134 83 124 89Q121 75 112 65Q112 81 102 87Q99 74 95 66' +
    'Q90 81 78 88Q76 75 71 67Q66 82 54 91Z';
  const shade =
    'M126 17Q119 29 124 35Q138 26 151 29Q141 37 144 45Q156 44 164 53Q152 56 151 62' +
    'Q161 69 160 80Q150 82 146 89C141 72 128 52 108 38Q117 25 126 17Z' +
    'M56 87Q66 78 71 67Q76 75 78 86Q88 79 95 66Q99 75 102 85Q109 77 112 65' +
    'Q120 75 124 87Q131 79 134 69Q141 78 146 88C140 69 123 53 101 52C79 51 62 65 56 87Z';
  const layers = is3d
    ? `<path d="M97 33Q84 54 81 82M110 38Q119 57 123 83M87 34Q72 47 63 66" fill="none" stroke="${shadow}" stroke-width="1.6" opacity=".6"/>`
    : `<path d="M97 33Q84 54 81 82M102 36Q104 58 102 83M110 38Q119 57 123 83M87 34Q72 47 63 66M62 42Q50 50 45 60M119 37Q134 47 145 62" fill="none" stroke="${INK_COLOR}" stroke-width="1.6" opacity=".7"/>`;
  const cloudFill = hair === SMILEY_COLOR ? CREAM_COLOR : SMILEY_COLOR;
  const clips = is3d ? '' :
    `<path d="M92 27Q94 21 100 24Q107 22 107 29Q106 34 100 33Q92 35 92 27Z" fill="${cloudFill}" stroke="${WHITE_COLOR}" stroke-width="1.4"/>` +
    `<path d="M131 40L138 37 136 43 142 43 135 51 136 45 131 44Z" fill="${CREAM_COLOR}" stroke="${INK_COLOR}" stroke-width="1.2"/>` +
    `<path d="M50 47l10-3 2 6-10 3Z" fill="${WHITE_COLOR}" stroke="${INK_COLOR}" stroke-width="1.2"/>`;
  return `<path d="${crown}" fill="${is3d ? 'url(#h)' : hair}"${is3d ? '' : ` stroke="${INK_COLOR}" stroke-width="2.1"`}/><path d="${shade}" fill="${shadow}" opacity="${is3d ? '.4' : '.56'}"/>${layers}${clips}`;
}
