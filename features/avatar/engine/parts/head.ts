import { BLUSH_COLOR, INK_COLOR, WHITE_COLOR, getHairShadow, getSkinShadow } from '../palettes';
import type { AvatarConfig } from '../types';

/**
 * Génère le visage anime cel-shaded adapté au genre (mâchoire structurée ou adoucie),
 * avec ombre latérale marquée et nez stylisé.
 * @param config Configuration résolue de l'avatar.
 * @returns Chaîne SVG du contour de tête, de l'ombre et du nez.
 */
export function renderHead(config: AvatarConfig): string {
  const shadow = getSkinShadow(config.skinColor);
  const femme = config.gender === 'femme';
  const base = femme
    ? 'M61 92C60 123 77 146 100 150C123 146 139 123 139 92C139 64 124 54 100 54C76 54 61 64 61 92Z'
    : 'M60 92C58 126 75 148 100 151C125 148 142 126 140 92C140 64 124 54 100 54C76 54 60 64 60 92Z';
  const celShadow =
    'M118 58C133 65 139 79 139 94C139 124 124 146 100 150C113 144 123 128 123 103C123 82 121 67 118 58Z';
  const blush = femme
    ? `<path d="M68 117a5 2 0 1 0 10 0a5 2 0 1 0-10 0M122 117a5 2 0 1 0 10 0a5 2 0 1 0-10 0" fill="${BLUSH_COLOR}" opacity=".2"/>`
    : '';
  const beard = !femme && (config.style === 'chignons' || config.style === 'casquette')
    ? `<path d="${config.style === 'chignons' ? 'M63 108C64 134 78 152 100 154C122 152 136 134 137 108Q134 124 120 127Q100 122 80 127Q66 124 63 108ZM86 128Q100 123 114 128Q100 130 86 128Z' : 'M65 114C66 136 80 150 100 152C120 150 134 136 135 114Q132 134 117 139L112 127Q100 124 88 127L83 139Q68 134 65 114Z'}" fill="${getHairShadow(config.hairColor)}" stroke="${INK_COLOR}" stroke-width="1.5"/>`
    : '';
  const nose =
    `<path d="M97 112L94 121Q99 124 104 121" fill="none" stroke="${shadow}" stroke-width="2"/>` +
    `<path d="M96 121.5L101 122" fill="none" stroke="${INK_COLOR}" stroke-width="1.4" opacity=".6"/>` +
    `<circle cx="101" cy="118.5" r="1.4" fill="${WHITE_COLOR}" opacity=".5"/>`;
  return `<path d="${base}" fill="${config.skinColor}"/><path d="${celShadow}" fill="${shadow}"/><path d="${base}" fill="none" stroke="${INK_COLOR}" stroke-width="2.2"/>${beard}${blush}${nose}`;
}
