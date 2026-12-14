import {
  WHITE_COLOR,
  getAccentShadow,
  getBgHalo,
  getHairShadow,
  getSkinShadow,
} from '../palettes';
import type { AvatarConfig } from '../types';

/**
 * Génère les dégradés 2D volumétriques (peau, cheveux, cou, accent, fond) pour simuler un éclairage 3D doux.
 * @param config Configuration résolue de l'avatar.
 * @returns Chaîne SVG de définitions `<radialGradient>` et `<linearGradient>`.
 */
export function renderThreeDDefs(config: AvatarConfig): string {
  const sSh = getSkinShadow(config.skinColor);
  const hSh = getHairShadow(config.hairColor);
  const aSh = getAccentShadow(config.accentColor);
  const halo = getBgHalo(config.bgColor);
  const neck = config.framing === 'buste'
    ? `<linearGradient id="n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sSh}"/><stop offset=".45" stop-color="${config.skinColor}"/></linearGradient>`
    : '';
  return (
    `<radialGradient id="b" cx="44%" cy="38%" r="64%"><stop offset="0" stop-color="${halo}"/><stop offset=".72" stop-color="${config.bgColor}"/></radialGradient>` +
    `<radialGradient id="s" cx="42%" cy="34%" r="68%"><stop offset=".52" stop-color="${config.skinColor}"/><stop offset="1" stop-color="${sSh}"/></radialGradient>${neck}` +
    `<linearGradient id="h" x1=".2" y1="0" x2=".8" y2="1"><stop offset=".5" stop-color="${config.hairColor}"/><stop offset="1" stop-color="${hSh}"/></linearGradient>` +
    `<linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset=".5" stop-color="${config.accentColor}"/><stop offset="1" stop-color="${aSh}"/></linearGradient>` +
    `<radialGradient id="l"><stop offset="0" stop-color="${WHITE_COLOR}" stop-opacity=".22"/><stop offset="1" stop-color="${WHITE_COLOR}" stop-opacity="0"/></radialGradient>`
  );
}
