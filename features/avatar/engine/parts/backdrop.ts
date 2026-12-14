import type { AvatarConfig } from '../types';

/**
 * Génère un arrière-plan circulaire uni et épuré, sans halo parasite.
 * @param config Configuration résolue de l'avatar.
 * @returns Chaîne SVG du fond circulaire.
 */
export function renderBackdrop(config: AvatarConfig): string {
  const fill = config.mode === '3d' ? 'url(#b)' : config.bgColor;
  return `<circle cx="100" cy="100" r="100" fill="${fill}"/>`;
}
