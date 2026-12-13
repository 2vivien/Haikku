import { CREAM_COLOR, INK_COLOR, WHITE_COLOR, getSkinShadow } from '../palettes';
import type { AvatarConfig } from '../types';

/**
 * Génère les oreilles stylisées avec accessoires streetwear (anneaux ou créoles).
 * @param config Configuration résolue de l'avatar.
 * @returns Chaîne SVG des oreilles et boucles.
 */
export function renderEars(config: AvatarConfig): string {
  const shadow = getSkinShadow(config.skinColor);
  const ears =
    `<path d="M63 97C50 93 49 119 63 121Z" fill="${config.skinColor}" stroke="${INK_COLOR}" stroke-width="2.2"/>` +
    `<path d="M137 97C150 93 151 119 137 121Z" fill="${shadow}" stroke="${INK_COLOR}" stroke-width="2.2"/>` +
    `<path d="M60 102C55 102 55 113 61 115M140 102C145 102 145 113 139 115" fill="none" stroke="${INK_COLOR}" stroke-width="1.5" opacity=".45"/>`;
  if (config.gender === 'femme') {
    return (
      ears +
      `<path d="M53 122a4 4 0 1 0 8 0a4 4 0 1 0-8 0M139 122a4 4 0 1 0 8 0a4 4 0 1 0-8 0" fill="none" stroke="${CREAM_COLOR}" stroke-width="1.8"/>` +
      `<path d="M56 117v.1M144 117v.1" stroke="${WHITE_COLOR}" stroke-width="3"/>`
    );
  }
  return (
    ears +
    `<g fill="${INK_COLOR}" stroke="${CREAM_COLOR}" stroke-width="1.2"><circle cx="57" cy="117" r="3.1"/><circle cx="143" cy="117" r="3.1"/></g>` +
    `<circle cx="56" cy="116" r="1" fill="${WHITE_COLOR}"/>` +
    `<path d="M54 101A3 3 0 1 0 54 106M53 107A2.5 2.5 0 1 0 53 111.5" fill="none" stroke="${CREAM_COLOR}" stroke-width="1.5"/>`
  );
}
