import { AMBER_LENS, CREAM_COLOR, INK_COLOR, LENS_TINT, WHITE_COLOR } from '../palettes';
import type { AvatarConfig } from '../types';

/**
 * Génère les lunettes streetwear (sur le nez ou relevées sur le front).
 * @param config Configuration résolue de l'avatar.
 * @returns Chaîne SVG des lunettes ou chaîne vide.
 */
export function renderGlasses(config: AvatarConfig): string {
  if (config.glasses === 'aucune') return '';
  const frame = config.mode === '3d' ? INK_COLOR : CREAM_COLOR;
  const lens = config.mode === '3d' ? 'rgba(255,255,255,0.14)' : LENS_TINT;

  if (config.glasses === 'sur-front') {
    return (
      `<path d="M59 58Q76 54 94 59 94 74 77 75 60 75 59 58ZM106 59Q124 54 141 58 140 75 123 75 106 74 106 59Z" fill="${config.mode === '3d' ? lens : AMBER_LENS}" stroke="${frame}" stroke-width="2.6"/>` +
      `<path d="M94 59Q100 57 106 59" fill="none" stroke="${frame}" stroke-width="2.6"/>` +
      `<path d="M67 61L74 71M114 61L121 71" stroke="${WHITE_COLOR}" stroke-width="1.6" opacity=".6"/>`
    );
  }

  return (
    `<path d="M61 95Q78 90 94 97 94 114 77 115 61 114 61 95ZM106 97Q122 90 139 95 139 114 123 115 106 114 106 97Z" fill="${lens}" stroke="${frame}" stroke-width="2.5"/>` +
    `<g fill="none"><path d="M94 98Q100 95 106 98" stroke="${frame}" stroke-width="2.4"/><path d="M58 97h4M138 97h4" stroke="${INK_COLOR}" stroke-width="2"/><path d="M68 98l8 12M112 98l8 12" stroke="${WHITE_COLOR}" stroke-width="1.8" opacity=".55"/></g>`
  );
}
