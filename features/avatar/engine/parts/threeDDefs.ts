import {
  WHITE_COLOR,
  getAccentShadow,
  getBgHalo,
  getBgShade,
  getHairShadow,
  getSkinLight,
  getSkinShadow,
} from '../palettes';
import type { AvatarConfig } from '../types';

/**
 * Génère les dégradés volumétriques (peau, cheveux, cou, accent, fond) pour
 * simuler un éclairage 3D doux avec une seule source en haut à gauche.
 */
export function renderThreeDDefs(config: AvatarConfig): string {
  const sSh = getSkinShadow(config.skinColor);
  const hSh = getHairShadow(config.hairColor);
  const aSh = getAccentShadow(config.accentColor);
  const halo = getBgHalo(config.bgColor);
  const neck = config.framing === 'buste'
    ? `<linearGradient id="n" x2="0" y2="1"><stop offset="0" stop-color="${sSh}"/><stop offset=".45" stop-color="${config.skinColor}"/></linearGradient>`
    : '';
  return (
    `<radialGradient id="b" cx="44%" cy="38%" r="64%"><stop offset="0" stop-color="${halo}"/><stop offset=".72" stop-color="${config.bgColor}"/><stop offset="1" stop-color="${getBgShade(config.bgColor)}"/></radialGradient>` +
    `<radialGradient id="s" cx="42%" cy="34%" r="68%"><stop offset=".4" stop-color="${getSkinLight(config.skinColor)}"/><stop offset=".74" stop-color="${config.skinColor}"/><stop offset="1" stop-color="${sSh}"/></radialGradient>${neck}` +
    `<linearGradient id="h" x1=".2" y1="0" x2=".8" y2="1"><stop offset=".5" stop-color="${config.hairColor}"/><stop offset="1" stop-color="${hSh}"/></linearGradient>` +
    `<linearGradient id="a" x2="1" y2="1"><stop offset=".5" stop-color="${config.accentColor}"/><stop offset="1" stop-color="${aSh}"/></linearGradient>` +
    `<radialGradient id="l" stop-color="${WHITE_COLOR}"><stop stop-opacity=".22"/><stop offset="1" stop-opacity="0"/></radialGradient>`
  );
}
