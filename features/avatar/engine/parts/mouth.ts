import {
  BLUSH_COLOR,
  CREAM_COLOR,
  INK_COLOR,
  WHITE_COLOR,
  getSkinShadow,
} from '../palettes';
import type { AvatarConfig } from '../types';

/**
 * Génère la bouche expressive et les détails de lèvres selon l'expression.
 * @param config Configuration résolue de l'avatar.
 * @returns Chaîne SVG de la bouche et du piercing nasal optionnel.
 */
export function renderMouth(config: AvatarConfig): string {
  const shadow = getSkinShadow(config.skinColor);
  const lipShade = `<ellipse cx="100" cy="138" rx="6" ry="2" fill="${shadow}" opacity="0.7"/>`;

  switch (config.expression) {
    case 'sourire':
      return `<path d="M 88 132 Q 100 140 112 132" fill="none" stroke="${INK_COLOR}" stroke-width="2"/><path d="M 93 135 Q 100 139 107 135" fill="${BLUSH_COLOR}" opacity="0.55"/>`;
    case 'clin-doeil':
      return (
        `<path d="M 90 133 Q 100 137 111 130" fill="none" stroke="${INK_COLOR}" stroke-width="2"/>` +
        `<path d="M 98 134 C 98 143 108 142 107 132 Z" fill="${BLUSH_COLOR}" stroke="${INK_COLOR}" stroke-width="1.6"/>` +
        `<path d="M 102 134 L 103 138" stroke="${INK_COLOR}" stroke-width="1.2"/>` +
        `<path d="M 96 122 A 2.6 2.6 0 1 0 100 124" fill="none" stroke="${CREAM_COLOR}" stroke-width="1.5"/>`
      );
    case 'etoiles':
      return `<path d="M 89 131 Q 100 143 111 131 Z" fill="${BLUSH_COLOR}" stroke="${INK_COLOR}" stroke-width="1.8"/><path d="M 92 132 L 108 132" stroke="${WHITE_COLOR}" stroke-width="2"/>`;
    case 'detendu':
      return `<path d="M 91 134 Q 102 135 110 131" fill="none" stroke="${INK_COLOR}" stroke-width="2"/>${lipShade}`;
    case 'surpris':
      return `<ellipse cx="100" cy="135" rx="4.5" ry="5.5" fill="${BLUSH_COLOR}" stroke="${INK_COLOR}" stroke-width="1.8"/>`;
    case 'cool':
    default:
      return `<path d="M 92 134 Q 100 132 108 134" fill="none" stroke="${INK_COLOR}" stroke-width="2"/><path d="M 95 135 Q 100 138 105 135" fill="${BLUSH_COLOR}" opacity="0.5"/>${lipShade}`;
  }
}
