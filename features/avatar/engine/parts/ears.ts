import { CREAM_COLOR, INK_COLOR, WHITE_COLOR, getSkinShadow } from '../palettes';
import type { AvatarConfig } from '../types';

/**
 * Génère les oreilles stylisées avec écarteurs et anneaux streetwear.
 * @param config Configuration résolue de l'avatar.
 * @returns Chaîne SVG des oreilles et piercings.
 */
export function renderEars(config: AvatarConfig): string {
  const shadow = getSkinShadow(config.skinColor);
  return (
    `<path d="M63 97C50 93 49 119 63 121Z" fill="${config.skinColor}" stroke="${INK_COLOR}" stroke-width="2.2"/>` +
    `<path d="M137 97C150 93 151 119 137 121Z" fill="${shadow}" stroke="${INK_COLOR}" stroke-width="2.2"/>` +
    `<path d="M60 102C55 102 55 113 61 115M140 102C145 102 145 113 139 115" fill="none" stroke="${INK_COLOR}" stroke-width="1.5" opacity=".45"/>` +
    `<g fill="${INK_COLOR}" stroke="${CREAM_COLOR}" stroke-width="1.2"><circle cx="57" cy="117" r="3.1"/><circle cx="143" cy="117" r="3.1"/></g>` +
    `<circle cx="56" cy="116" r="1" fill="${WHITE_COLOR}"/>` +
    `<path d="M54 101A3 3 0 1 0 54 106M53 107A2.5 2.5 0 1 0 53 111.5" fill="none" stroke="${CREAM_COLOR}" stroke-width="1.5"/>`
  );
}
