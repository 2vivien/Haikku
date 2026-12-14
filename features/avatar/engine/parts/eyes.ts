import {
  INK_COLOR, SMILEY_COLOR, STICKER_RED, WHITE_COLOR,
  getAccentShadow, getHairShadow, getSkinFlush, getSkinShadow,
} from '../palettes';
import type { AvatarConfig } from '../types';

const EYE_Y = 102;

/** Amande oculaire (corniche supérieure variable selon l'ouverture de la paupière). */
function almond(cx: number, top: number): string {
  return `M${cx - 11} ${EYE_Y}Q${cx} ${top} ${cx + 11} ${EYE_Y}Q${cx} ${EYE_Y + 9} ${cx - 11} ${EYE_Y}Z`;
}

function browPath(expression: AvatarConfig['expression'], femme: boolean): string {
  if (expression === 'surpris') return 'M69 85Q80 79 90 84M110 84Q120 79 131 85';
  if (expression === 'cool' || expression === 'detendu') return `M69 ${femme ? 88 : 90}Q80 ${femme ? 85 : 88} 90 ${femme ? 88 : 91}M131 ${femme ? 88 : 90}Q120 ${femme ? 85 : 88} 110 ${femme ? 88 : 91}`;
  return `M69 ${femme ? 88 : 89}Q80 ${femme ? 84 : 88} 90 91M131 ${femme ? 88 : 89}Q120 ${femme ? 84 : 88} 110 91`;
}

/**
 * Génère le regard : amandes sclérales, ombre de paupière, iris à reflets,
 * cils, sourcils expressifs et stickers selon le genre.
 */
export function renderEyes(config: AvatarConfig): string {
  const f = config.gender === 'femme';
  const wink = config.expression === 'clin-doeil';
  const half = config.expression === 'detendu' || config.expression === 'cool';
  const iris = config.accentColor;
  const dark = getAccentShadow(iris);
  const skinSh = getSkinShadow(config.skinColor);
  const centers = wink ? [80] : [80, 120];
  const top = EYE_Y - (half ? 5 : f ? 11 : 10);
  const iy = half ? 105 : 103;
  const r = half ? 5.2 : 6.4;
  const almonds = centers.map((cx) => almond(cx, top)).join('');
  const lidShade = centers
    .map((cx) => `M${cx - 11} ${EYE_Y}Q${cx} ${top} ${cx + 11} ${EYE_Y}Q${cx} ${top + 4} ${cx - 11} ${EYE_Y}Z`)
    .join('');
  const lids = centers
    .map((cx) => `M${cx - 11} ${EYE_Y - 1}Q${cx} ${top - 1} ${cx + 11} ${EYE_Y - 1}${cx < 100 ? (f ? 'm-21 1l-5-4m4 6l-4-1.5' : 'm-20 1l-3-3') : (f ? 'l5-4m-4 6l4-1.5' : 'l3-3')}`)
    .join('');
  const gaze =
    `<path d="${almonds}" fill="${WHITE_COLOR}"/>` +
    `<g fill="${iris}">${centers.map((cx) => `<circle cx="${cx}" cy="${iy}" r="${r}"/>`).join('')}</g>` +
    `<g fill="${dark}" opacity=".62"><path d="${centers.map((cx) => `M${cx - r} ${iy}A${r} ${r} 0 0 1 ${cx + r} ${iy}Z`).join('')}"/></g>` +
    `<g fill="${INK_COLOR}">${centers.map((cx) => `<circle cx="${cx}" cy="${iy}" r="${half ? 2.6 : 3.2}"/>`).join('')}</g>` +
    `<path d="${centers.map((cx) => `M${cx - 4.4} ${iy - 2.5}a2 2 0 1 0 4 0a2 2 0 1 0-4 0M${cx + 1.5} ${iy + 2}a1 1 0 1 0 2 0a1 1 0 1 0-2 0`).join('')}" fill="${WHITE_COLOR}"/>` +
    `<path d="${lidShade}" fill="${skinSh}" opacity=".18"/>` +
    `<path d="${lids}" fill="none" stroke="${INK_COLOR}" stroke-width="${f ? 2.4 : 2.6}"/>` +
    (half ? '' : `<path d="${centers.map((cx) => `M${cx - 6} ${EYE_Y + 9}Q${cx} ${EYE_Y + 11} ${cx + 6} ${EYE_Y + 9}`).join('')}" fill="none" stroke="${INK_COLOR}" stroke-width="1.1" opacity=".4"/>`);
  const brow = `<path d="${browPath(config.expression, f)}" fill="none" stroke="${config.expression === 'clin-doeil' ? getHairShadow(config.hairColor) : INK_COLOR}" stroke-width="${f ? 2.1 : 2.7}"/>`;
  const cheeks = config.expression === 'sourire'
    ? `<path d="M66 117a6 2.8 0 1 0 12 0a6 2.8 0 1 0-12 0M122 117a6 2.8 0 1 0 12 0a6 2.8 0 1 0-12 0" fill="${getSkinFlush(config.skinColor)}" opacity=".5"/>`
    : '';
  if (wink) {
    return cheeks + gaze + brow +
      `<path d="M110 104Q120 97 131 104${f ? 'l4-3' : ''}" fill="none" stroke="${INK_COLOR}" stroke-width="${f ? 2.5 : 2.8}"/>` +
      `<polygon points="126,113 128,117 131,117 128,119 129,123 126,120 123,123 124,119 121,117 124,117" fill="${STICKER_RED}"/>`;
  }
  const stars = config.expression === 'etoiles'
    ? `<path d="M80 96l2 4 4 2-4 1-2 4-2-4-4-1 4-2ZM120 96l2 4 4 2-4 1-2 4-2-4-4-1 4-2Z" fill="${SMILEY_COLOR}"/>`
    : '';
  return cheeks + gaze + brow + stars;
}
