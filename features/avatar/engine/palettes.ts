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

/** Palette des carnations de peau (cel-shading). */
export const SKIN_PALETTE: Palette = [
  '#F4D8CC',
  '#E5D2C4',
  '#E1C7C5',
  '#D9B097',
  '#BA8362',
  '#85553E',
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
] as const;

const SKIN_SHADOWS: Record<string, HexColor> = {
  '#F4D8CC': '#D89E90',
  '#E5D2C4': '#B29484',
  '#E1C7C5': '#9E7E9B',
  '#D9B097': '#B37E63',
  '#BA8362': '#8B583D',
  '#85553E': '#5B3423',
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

/** Retourne l'ombre cel-shading associée à une carnation de peau. */
export function getSkinShadow(skin: HexColor): HexColor {
  return SKIN_SHADOWS[skin] ?? shadeHex(skin, 0.72);
}

/** Retourne l'ombre cel-shading associée à une couleur de cheveux. */
export function getHairShadow(hair: HexColor): HexColor {
  return HAIR_SHADOWS[hair] ?? shadeHex(hair, 0.68);
}

/** Retourne l'ombre cel-shading associée à une couleur d'accent. */
export function getAccentShadow(accent: HexColor): HexColor {
  return ACCENT_SHADOWS[accent] ?? shadeHex(accent, 0.65);
}

/** Retourne la teinte de halo secondaire pop-art associée au fond. */
export function getBgHalo(bg: HexColor): HexColor {
  return BG_ACCENTS[bg] ?? '#349CE1';
}
