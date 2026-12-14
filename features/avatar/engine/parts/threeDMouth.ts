import { BLUSH_COLOR, INK_COLOR, WHITE_COLOR, getSkinShadow } from '../palettes';
import type { AvatarConfig } from '../types';

/**
 * Génère les lèvres volumétriques douces adaptées à chaque expression en mode 3D.
 * @param config Configuration résolue de l'avatar.
 * @returns Chaîne SVG de la bouche en relief.
 */
export function renderThreeDMouth(config: AvatarConfig): string {
  const f = config.gender === 'femme';
  const sh = getSkinShadow(config.skinColor);
  const chin = `<path d="M95 141Q100 144 105 141Q100 142.5 95 141Z" fill="${sh}" opacity=".7"/>`;
  const lip = `<path d="M90 133Q96 130 100 132 104 130 110 133Q100 140 90 133Z" fill="${BLUSH_COLOR}" opacity="${f ? '.78' : '.42'}"/><ellipse cx="100" cy="136.5" rx="3.2" ry=".9" fill="${WHITE_COLOR}" opacity=".4"/>`;
  switch (config.expression) {
    case 'sourire':
      return `${chin}<path d="M88 132Q100 138 112 132Q100 142 88 132Z" fill="${BLUSH_COLOR}" opacity="${f ? '.8' : '.5'}"/><path d="M88 132Q100 138 112 132" fill="none" stroke="${sh}" stroke-width="1.6"/>`;
    case 'clin-doeil':
      return `${chin}<path d="M90 133Q100 137 111 130" fill="none" stroke="${sh}" stroke-width="1.8"/><path d="M98 134C98 142 107 141 106 132Z" fill="${BLUSH_COLOR}"/>`;
    case 'etoiles':
      return `${chin}<path d="M89 131Q100 143 111 131Z" fill="${BLUSH_COLOR}"/><path d="M91 132L109 132" stroke="${WHITE_COLOR}" stroke-width="2.2"/>`;
    case 'surpris':
      return `${chin}<ellipse cx="100" cy="135" rx="4.2" ry="5" fill="${BLUSH_COLOR}"/><ellipse cx="100" cy="135" rx="2.4" ry="3.2" fill="${INK_COLOR}" opacity=".55"/>`;
    default:
      return `${chin}${lip}<path d="M91 133.5Q100 135 109 133.5" fill="none" stroke="${sh}" stroke-width="1.4" opacity=".85"/>`;
  }
}
