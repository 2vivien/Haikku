import { INK_COLOR, WHITE_COLOR, getSkinShadow } from '../palettes';
import type { AvatarConfig } from '../types';

/**
 * Génère le visage anime cel-shaded avec ombre latérale marquée et nez stylisé.
 * @param config Configuration résolue de l'avatar.
 * @returns Chaîne SVG du contour de tête, de l'ombre et du nez.
 */
export function renderHead(config: AvatarConfig): string {
  const shadow = getSkinShadow(config.skinColor);
  const base =
    `M 60 92 C 58 126 75 148 100 151 C 125 148 142 126 140 92 C 140 64 124 54 100 54 C 76 54 60 64 60 92 Z`;
  const celShadow =
    `M 118 58 C 133 65 139 79 139 94 C 140 124 124 146 100 150 C 113 144 123 128 123 103 C 123 82 121 67 118 58 Z`;
  const nose =
    `<path d="M 97 112 L 94 121 Q 99 124 104 121" fill="none" stroke="${shadow}" stroke-width="2"/>` +
    `<path d="M 96 121.5 L 101 122" fill="none" stroke="${INK_COLOR}" stroke-width="1.4" opacity="0.65"/>` +
    `<circle cx="101" cy="118.5" r="1.4" fill="${WHITE_COLOR}" opacity="0.55"/>`;

  return `<path d="${base}" fill="${config.skinColor}"/><path d="${celShadow}" fill="${shadow}"/><path d="${base}" fill="none" stroke="${INK_COLOR}" stroke-width="2.2"/>${nose}`;
}
