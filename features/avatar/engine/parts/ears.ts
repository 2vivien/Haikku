import { CREAM_COLOR, INK_COLOR, WHITE_COLOR, getSkinLight, getSkinShadow } from '../palettes';
import type { AvatarConfig } from '../types';

/**
 * Génère les oreilles avec helix, conque et lobe, éclairées depuis le haut-gauche,
 * puis les accessoires streetwear (anneaux ou clous).
 */
export function renderEars(config: AvatarConfig): string {
  const sh = getSkinShadow(config.skinColor);
  const light = getSkinLight(config.skinColor);
  const ears =
    `<g stroke="${INK_COLOR}" stroke-width="2.2"><path d="M63 95C52 91 48 105 52 116Q56 124 64 121Z" fill="${config.skinColor}"/>` +
    `<path d="M137 95C148 91 152 105 148 116Q144 124 136 121Z" fill="${sh}"/></g>` +
    `<path d="M59 101C54 103 54 113 61 116M141 101C146 103 146 113 139 116" fill="none" stroke="${sh}" stroke-width="1.6" opacity=".7"/>` +
    `<path d="M55 118q4 3 7-1" fill="none" stroke="${light}" stroke-width="1.4" opacity=".8"/>`;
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
    `<circle cx="56" cy="116" r="1" fill="${WHITE_COLOR}"/>`
  );
}
