import {
  INK_COLOR, SMILEY_COLOR, STICKER_RED, WHITE_COLOR,
  getAccentShadow, getHairShadow, getSkinFlush, getSkinShadow,
} from '../palettes';
import type { AvatarConfig } from '../types';

const EYE_Y = 101;

function browPath(expression: AvatarConfig['expression'], femme: boolean): string {
  if (expression === 'surpris') return 'M68 85Q80 79 91 84M109 84Q120 79 132 85';
  if (expression === 'cool' || expression === 'detendu') return `M68 ${femme ? 88 : 90}Q80 ${femme ? 85 : 88} 91 ${femme ? 88 : 91}M132 ${femme ? 88 : 90}Q120 ${femme ? 85 : 88} 109 ${femme ? 88 : 91}`;
  return `M68 ${femme ? 88 : 89}Q79 ${femme ? 84 : 87} 91 90M132 ${femme ? 88 : 89}Q121 ${femme ? 84 : 87} 109 90`;
}

/** Génère les yeux 3D doux : orbites ombrées, iris à reflets, paupières modelées. */
export function renderThreeDEyes(config: AvatarConfig): string {
  const f = config.gender === 'femme';
  const wink = config.expression === 'clin-doeil';
  const half = config.expression === 'detendu' || config.expression === 'cool';
  const iris = config.accentColor;
  const dark = getAccentShadow(iris);
  const sh = getSkinShadow(config.skinColor);
  const centers = wink ? [80] : [80, 120];
  const top = EYE_Y - (half ? 5 : f ? 15 : 13);
  const iy = half ? EYE_Y + 2.5 : EYE_Y + 1.5;
  const r = half ? 4.2 : 5.2;
  const sclera = centers
    .map((cx) => `M${cx - 10} ${EYE_Y + 1}Q${cx} ${top} ${cx + 10} ${EYE_Y + 1}Q${cx} ${EYE_Y + (f ? 11 : 10)} ${cx - 10} ${EYE_Y + 1}Z`)
    .join('');
  const sockets = centers.map((cx) => `M${cx - 12} ${EYE_Y}a12 9 0 1 0 24 0a12 9 0 1 0-24 0`).join('');
  const lids = centers.map((cx) => `M${cx - 10} ${EYE_Y + 1}Q${cx} ${top} ${cx + 10} ${EYE_Y + 1}`).join('');
  const gaze =
    `<path d="${sockets}" fill="${sh}" opacity=".22"/>` +
    `<path d="${sclera}" fill="${WHITE_COLOR}"/>` +
    `<g fill="${iris}">${centers.map((cx) => `<circle cx="${cx}" cy="${iy}" r="${r}"/>`).join('')}</g>` +
    `<g fill="${dark}" opacity=".55"><path d="${centers.map((cx) => `M${cx - r} ${iy}A${r} ${r} 0 0 1 ${cx + r} ${iy}Z`).join('')}"/></g>` +
    `<g fill="${INK_COLOR}">${centers.map((cx) => `<circle cx="${cx}" cy="${iy}" r="2.4"/>`).join('')}</g>` +
    `<path d="${centers.map((cx) => `M${cx - 3.2} ${iy - 1.6}a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0M${cx + 1.2} ${iy + 1.4}a.7 .7 0 1 0 1.4 0a.7 .7 0 1 0-1.4 0`).join('')}" fill="${WHITE_COLOR}"/>` +
    `<path d="${centers.map((cx) => `M${cx - 10} ${EYE_Y + 1}Q${cx} ${top} ${cx + 10} ${EYE_Y + 1}Q${cx} ${top + 5} ${cx - 10} ${EYE_Y + 1}Z`).join('')}" fill="${sh}" opacity=".2"/>` +
    `<path d="${lids}" fill="none" stroke="${dark}" stroke-width="${f ? 2.1 : 1.7}" opacity=".9"/>`;
  const brow = `<path d="${browPath(config.expression, f)}" fill="none" stroke="${getHairShadow(config.hairColor)}" stroke-width="${f ? 2.5 : 3.6}"/>`;
  const cheeks = config.expression === 'sourire'
    ? `<path d="M65 116a7 3.5 0 1 0 14 0a7 3.5 0 1 0-14 0M121 116a7 3.5 0 1 0 14 0a7 3.5 0 1 0-14 0" fill="${getSkinFlush(config.skinColor)}" opacity=".45"/>`
    : '';
  if (wink) {
    return cheeks + gaze + brow +
      `<path d="M110 103Q120 97 131 103" fill="none" stroke="${INK_COLOR}" stroke-width="2.4"/>` +
      `<polygon points="126,113 128,117 131,117 128,119 129,123 126,120 123,123 124,119 121,117 124,117" fill="${STICKER_RED}"/>`;
  }
  const stars = config.expression === 'etoiles'
    ? `<path d="M80 96l1.8 3.6 3.6 1.8-3.6 1.2-1.8 3.6-1.8-3.6-3.6-1.2 3.6-1.8ZM120 96l1.8 3.6 3.6 1.8-3.6 1.2-1.8 3.6-1.8-3.6-3.6-1.2 3.6-1.8Z" fill="${SMILEY_COLOR}"/>`
    : '';
  return cheeks + gaze + brow + stars;
}
