import type { HexColor, Palette } from './types';

/**
 * Palettes de couleurs officielles inspirées directement des trois portraits
 * streetwear / pop-art de référence.
 * Toute couleur rendue dans le SVG provient exclusivement de ce module.
 */

/** Palette des fonds circulaires pop-art. */
export const BG_PALETTE: Palette = [
  '#EB5991',
  '#1A69BA',
  '#14121D',
  '#403F7D',
  '#B7CD48',
  '#FF5A36',
  '#00A896',
  '#8F6DB0',
  '#E8A838',
  '#D71A40',
] as const;

/** Palette des carnations de peau, du porcelain au brun profond (chaudes et froides). */
export const SKIN_PALETTE: Palette = [
  '#F4D8CC',
  '#E5D2C4',
  '#E1C7C5',
  '#D9B097',
  '#BA8362',
  '#85553E',
  '#F0C9AE',
  '#C99170',
  '#A26645',
  '#6E402B',
  '#D3AFA7',
] as const;

/** Palette des couleurs de cheveux. */
export const HAIR_PALETTE: Palette = [
  '#ECE6DF',
  '#FCEEE8',
  '#D71A40',
  '#242030',
  '#403F7D',
  '#B7CD48',
  '#FF6B3D',
  '#56C9A9',
  '#9B6B4F',
  '#D8A24A',
  '#4FC3D6',
] as const;

/** Palette des couleurs d'accent (bonnet, col, verres, patchs). */
export const ACCENT_PALETTE: Palette = [
  '#B7CD48',
  '#8F6DB0',
  '#BC995B',
  '#D71A40',
  '#349CE1',
  '#EB5991',
  '#2B2838',
  '#FF7043',
  '#F0C05A',
  '#3FC6A8',
  '#E8DCC8',
] as const;

const SKIN_SHADOWS: Record<string, HexColor> = {
  '#F4D8CC': '#DDA99B',
  '#E5D2C4': '#BD9A88',
  '#E1C7C5': '#A8879B',
  '#D9B097': '#B98466',
  '#BA8362': '#8F5C40',
  '#85553E': '#5B3423',
  '#F0C9AE': '#CE9578',
  '#C99170': '#9C6549',
  '#A26645': '#74402B',
  '#6E402B': '#4A2719',
  '#D3AFA7': '#A88381',
};

const SKIN_LIGHTS: Record<string, HexColor> = {
  '#F4D8CC': '#FFF0E4',
  '#E5D2C4': '#F8E7D7',
  '#E1C7C5': '#F7E1DC',
  '#D9B097': '#EFC9A9',
  '#BA8362': '#D6A27C',
  '#85553E': '#A97353',
  '#F0C9AE': '#FFE1C4',
  '#C99170': '#E2AC86',
  '#A26645': '#BE825E',
  '#6E402B': '#8D5B3F',
  '#D3AFA7': '#EBC9BC',
};

const HAIR_SHADOWS: Record<string, HexColor> = {
  '#ECE6DF': '#C4BAB0',
  '#FCEEE8': '#CBB5C4',
  '#D71A40': '#96122C',
  '#242030': '#12101A',
  '#403F7D': '#272652',
  '#B7CD48': '#7A8D26',
  '#FF6B3D': '#BD421D',
  '#56C9A9': '#318D74',
  '#9B6B4F': '#63402E',
  '#D8A24A': '#9B6C24',
  '#4FC3D6': '#228C9F',
};

/** Reflets froids sur cheveux sombres, chauds sur cheveux clairs. */
const HAIR_LIGHTS: Record<string, HexColor> = {
  '#ECE6DF': '#FFFBF4',
  '#FCEEE8': '#FFF8F6',
  '#D71A40': '#FF6A73',
  '#242030': '#6E6489',
  '#403F7D': '#8582C4',
  '#B7CD48': '#E2F08C',
  '#FF6B3D': '#FFB182',
  '#56C9A9': '#9BE8CF',
  '#9B6B4F': '#CE9871',
  '#D8A24A': '#F8D083',
  '#4FC3D6': '#9CE6EE',
};

const ACCENT_SHADOWS: Record<string, HexColor> = {
  '#B7CD48': '#3E3D18',
  '#8F6DB0': '#403F7D',
  '#BC995B': '#7D6030',
  '#D71A40': '#881128',
  '#349CE1': '#1A69BA',
  '#EB5991': '#A93260',
  '#2B2838': '#15131E',
  '#FF7043': '#B8421F',
  '#F0C05A': '#9C7322',
  '#3FC6A8': '#1F7E6C',
  '#E8DCC8': '#A99A80',
};

const ACCENT_LIGHTS: Record<string, HexColor> = {
  '#B7CD48': '#E8F49C',
  '#8F6DB0': '#CDB5E2',
  '#BC995B': '#E8CE9B',
  '#D71A40': '#FF7B85',
  '#349CE1': '#8FD0F5',
  '#EB5991': '#FFA9C3',
  '#2B2838': '#6C6684',
  '#FF7043': '#FFB08E',
  '#F0C05A': '#FFE4A1',
  '#3FC6A8': '#9BEAD4',
  '#E8DCC8': '#FFF9EC',
};

const BG_ACCENTS: Record<string, HexColor> = {
  '#EB5991': '#F38AB2',
  '#1A69BA': '#349CE1',
  '#14121D': '#252236',
  '#403F7D': '#5E5CA6',
  '#B7CD48': '#CEE06E',
  '#FF5A36': '#FF876B',
  '#00A896': '#34C9B8',
  '#8F6DB0': '#AD8ECC',
  '#E8A838': '#F4C46B',
  '#D71A40': '#EE4C6E',
};

/** Couleur principale des traits d'encrage anime. */
export const INK_COLOR: HexColor = '#191622';

/** Blanc pur des reflets oculaires, sclère et montures. */
export const WHITE_COLOR: HexColor = '#FAF7F5';

/** Crème claire pour les patchs et boutons. */
export const CREAM_COLOR: HexColor = '#F4D8CC';

/** Rose tendre pour les joues et la langue. */
export const BLUSH_COLOR: HexColor = '#EB6D88';

/** Jaune pop pour le centre du patch marguerite. */
export const SMILEY_COLOR: HexColor = '#B7CD48';

/** Rouge vif pour l'autocollant étoile sur la joue. */
export const STICKER_RED: HexColor = '#D71A40';

/** Ombre portée semi-transparente. */
export const SOFT_SHADOW = 'rgba(20,16,32,0.16)';

/** Verres teintés semi-transparents pour lunettes sur le nez. */
export const LENS_TINT = 'rgba(42,38,24,0.48)';

/** Verres ambrés translucides pour lunettes sur le front. */
export const AMBER_LENS = 'rgba(188,153,91,0.78)';

function shadeHex(hex: HexColor, ratio: number): HexColor {
  const n = (o: number) => Math.max(0, Math.round(parseInt(hex.slice(o, o + 2), 16) * ratio)).toString(16).padStart(2, '0');
  return `#${n(1)}${n(3)}${n(5)}`.toUpperCase() as HexColor;
}

function lightHex(hex: HexColor, ratio: number, tint: HexColor): HexColor {
  const n = (o: number) =>
    Math.min(255, Math.round(parseInt(hex.slice(o, o + 2), 16) * (1 - ratio) + parseInt(tint.slice(o, o + 2), 16) * ratio))
      .toString(16)
      .padStart(2, '0');
  return `#${n(1)}${n(3)}${n(5)}`.toUpperCase() as HexColor;
}

/** Retourne l'ombre cel-shading associée à une carnation de peau. */
export function getSkinShadow(skin: HexColor): HexColor {
  return SKIN_SHADOWS[skin] ?? shadeHex(skin, 0.72);
}

/** Retourne la zone éclairée (lumière haut-gauche) d'une carnation. */
export function getSkinLight(skin: HexColor): HexColor {
  return SKIN_LIGHTS[skin] ?? lightHex(skin, 0.32, '#FFF0E4');
}

/** Retourne un rougissement chaud dérivé de la carnation. */
export function getSkinFlush(skin: HexColor): HexColor {
  return lightHex(skin, 0.2, BLUSH_COLOR);
}

/** Retourne l'ombre cel-shading associée à une couleur de cheveux. */
export function getHairShadow(hair: HexColor): HexColor {
  return HAIR_SHADOWS[hair] ?? shadeHex(hair, 0.68);
}

/** Retourne le reflet spéculaire d'une couleur de cheveux. */
export function getHairLight(hair: HexColor): HexColor {
  return HAIR_LIGHTS[hair] ?? lightHex(hair, 0.42, WHITE_COLOR);
}

/** Retourne l'ombre cel-shading associée à une couleur d'accent. */
export function getAccentShadow(accent: HexColor): HexColor {
  return ACCENT_SHADOWS[accent] ?? shadeHex(accent, 0.65);
}

/** Retourne le reflet clair d'une couleur d'accent. */
export function getAccentLight(accent: HexColor): HexColor {
  return ACCENT_LIGHTS[accent] ?? lightHex(accent, 0.4, WHITE_COLOR);
}

/** Retourne la teinte de halo secondaire pop-art associée au fond. */
export function getBgHalo(bg: HexColor): HexColor {
  return BG_ACCENTS[bg] ?? '#349CE1';
}

/** Retourne la teinte sombre utilisée pour le vignettage du fond. */
export function getBgShade(bg: HexColor): HexColor {
  return shadeHex(bg, 0.62);
}
