import {
  BLUSH_COLOR,
  INK_COLOR,
  SMILEY_COLOR,
  STICKER_RED,
  WHITE_COLOR,
  getAccentShadow,
} from '../palettes';
import type { AvatarConfig } from '../types';

function openEye(cx: number, cy: number, iris: string, dark: string, half: boolean): string {
  const lash = half
    ? `M${cx - 11} ${cy - 2}Q${cx} ${cy - 4} ${cx + 11} ${cy - 2}`
    : `M${cx - 11} ${cy - 1}Q${cx} ${cy - 10} ${cx + 11} ${cy - 1}`;
  const wing = cx < 100 ? `M${cx - 10} ${cy - 1}l-3-3` : `M${cx + 10} ${cy - 1}l3-3`;
  return (
    `<ellipse cx="${cx}" cy="${cy + 1}" rx="10" ry="8.5" fill="${WHITE_COLOR}"/><circle cx="${cx}" cy="${cy + 1}" r="6.4" fill="${iris}"/>` +
    `<path d="M${cx - 6} ${cy + 1}A6.4 6.4 0 0 1 ${cx + 6} ${cy + 1}Z" fill="${dark}" opacity=".7"/><circle cx="${cx}" cy="${cy + 1}" r="3.2" fill="${INK_COLOR}"/>` +
    `<g fill="${WHITE_COLOR}"><circle cx="${cx - 2.4}" cy="${cy - 1.5}" r="2"/><circle cx="${cx + 2.5}" cy="${cy + 3}" r="1"/></g>` +
    `<g fill="none" stroke="${INK_COLOR}"><path d="${lash} ${wing}" stroke-width="2.6"/><path d="M${cx - 6} ${cy + 9}Q${cx} ${cy + 11} ${cx + 6} ${cy + 9}" stroke-width="1.2" opacity=".5"/></g>`
  );
}

/**
 * Génère les yeux anime, sourcils et stickers de joue selon l'expression.
 * @param config Configuration résolue de l'avatar.
 * @returns Chaîne SVG du regard et des sourcils.
 */
export function renderEyes(config: AvatarConfig): string {
  const iris = config.accentColor;
  const dark = getAccentShadow(iris);
  const brow = config.expression === 'clin-doeil' ? config.hairColor : INK_COLOR;
  const brows = config.expression === 'surpris'
    ? `<path d="M70 86Q80 80 89 85M111 85Q120 80 130 86" fill="none" stroke="${brow}" stroke-width="2.5"/>`
    : `<path d="M69 89Q80 88 90 92M131 89Q120 88 110 92" fill="none" stroke="${brow}" stroke-width="2.7"/>`;
  if (config.expression === 'clin-doeil') {
    const wink = `<path d="M110 104Q120 97 131 104" fill="none" stroke="${INK_COLOR}" stroke-width="2.8"/>`;
    const star = `<polygon points="126,113 128,117 131,117 128,119 129,123 126,120 123,123 124,119 121,117 124,117" fill="${STICKER_RED}"/>`;
    return brows + openEye(80, 102, iris, dark, false) + wink + star;
  }
  const cheeks = config.expression === 'sourire'
    ? `<path d="M66 117a6 2.8 0 1 0 12 0a6 2.8 0 1 0-12 0M122 117a6 2.8 0 1 0 12 0a6 2.8 0 1 0-12 0" fill="${BLUSH_COLOR}" opacity=".35"/>`
    : '';
  const half = config.expression === 'detendu' || config.expression === 'cool';
  const stars = config.expression === 'etoiles'
    ? `<path d="M80 96l2 4 4 2-4 1-2 4-2-4-4-1 4-2ZM120 96l2 4 4 2-4 1-2 4-2-4-4-1 4-2Z" fill="${SMILEY_COLOR}"/>`
    : '';
  return brows + cheeks + openEye(80, 102, iris, dark, half) + openEye(120, 102, iris, dark, half) + stars;
}
