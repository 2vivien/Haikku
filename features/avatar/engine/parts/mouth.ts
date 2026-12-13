import {
  BLUSH_COLOR,
  CREAM_COLOR,
  INK_COLOR,
  WHITE_COLOR,
  getSkinShadow,
} from '../palettes';
import type { AvatarConfig } from '../types';

/**
 * Génère la bouche expressive et les lèvres adaptées au genre et à l'expression.
 * @param config Configuration résolue de l'avatar.
 * @returns Chaîne SVG de la bouche et du piercing optionnel.
 */
export function renderMouth(config: AvatarConfig): string {
  const femme = config.gender === 'femme';
  const shadow = getSkinShadow(config.skinColor);
  const lipShade = femme
    ? `<path d="M94 134Q100 140 106 134Z" fill="${BLUSH_COLOR}" opacity=".68"/><circle cx="101" cy="136" r=".8" fill="${WHITE_COLOR}" opacity=".8"/>`
    : `<ellipse cx="100" cy="138" rx="6" ry="2" fill="${shadow}" opacity=".7"/>`;

  switch (config.expression) {
    case 'sourire':
      return `<path d="M88 132Q100 140 112 132" fill="none" stroke="${INK_COLOR}" stroke-width="2"/><path d="M93 135Q100 ${femme ? 141 : 139} 107 135" fill="${BLUSH_COLOR}" opacity="${femme ? '.75' : '.55'}"/>`;
    case 'clin-doeil':
      return (
        `<path d="M90 133Q100 137 111 130" fill="none" stroke="${INK_COLOR}" stroke-width="2"/>` +
        `<path d="M98 134C98 143 108 142 107 132Z" fill="${BLUSH_COLOR}" stroke="${INK_COLOR}" stroke-width="1.6"/>` +
        `<path d="M102 134L103 138" stroke="${INK_COLOR}" stroke-width="1.2"/>` +
        `<path d="M96 122A2.6 2.6 0 1 0 100 124" fill="none" stroke="${CREAM_COLOR}" stroke-width="1.5"/>`
      );
    case 'etoiles':
      return `<path d="M89 131Q100 143 111 131Z" fill="${BLUSH_COLOR}" stroke="${INK_COLOR}" stroke-width="1.8"/><path d="M92 132L108 132" stroke="${WHITE_COLOR}" stroke-width="2"/>`;
    case 'detendu':
      return `<path d="M91 134Q102 135 110 131" fill="none" stroke="${INK_COLOR}" stroke-width="2"/>${lipShade}`;
    case 'surpris':
      return `<ellipse cx="100" cy="135" rx="4.5" ry="5.5" fill="${BLUSH_COLOR}" stroke="${INK_COLOR}" stroke-width="1.8"/>`;
    case 'cool':
    default:
      return `<path d="M92 134Q100 132 108 134" fill="none" stroke="${INK_COLOR}" stroke-width="2"/><path d="M95 135Q100 138 105 135" fill="${BLUSH_COLOR}" opacity=".5"/>${lipShade}`;
  }
}
