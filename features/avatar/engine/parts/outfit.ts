import { INK_COLOR, getSkinShadow } from '../palettes';
import type { AvatarConfig } from '../types';
import { renderBomberJacket, renderHoodie } from './jackets';
import { renderTankTop, renderTshirt } from './shirts';

/**
 * Génère le cou anatomique et la tenue streetwear sélectionnée.
 * @param config Configuration résolue de l'avatar.
 * @returns Chaîne SVG de la tenue complète.
 */
export function renderOutfit(config: AvatarConfig): string {
  const femme = config.gender === 'femme';
  const is3d = config.mode === '3d';
  if (config.outfit === 'debardeur') {
    return renderTankTop(config.skinColor, config.accentColor, femme, is3d);
  }

  const skinShadow = getSkinShadow(config.skinColor);
  const neck = is3d
    ? `<path d="M90 124v26h20v-26Z" fill="url(#n)"/>`
    : `<path d="M90 124v26h20v-26Z" fill="${config.skinColor}" stroke="${INK_COLOR}" stroke-width="2.2"/><path d="M91 129Q100 141 109 129v12Q100 146 91 138Z" fill="${skinShadow}"/>`;

  if (config.outfit === 'tshirt') return renderTshirt(config.skinColor, config.accentColor, neck, femme, is3d);
  if (config.outfit === 'capuche') return renderHoodie(config.accentColor, neck, is3d);
  return renderBomberJacket(config.accentColor, neck, is3d);
}
