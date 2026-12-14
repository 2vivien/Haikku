import { BLUSH_COLOR, INK_COLOR, SMILEY_COLOR, STICKER_RED, WHITE_COLOR, getAccentShadow, getHairShadow, getSkinShadow } from '../palettes';
import type { AvatarConfig } from '../types';

function eye3D(cx: number, cy: number, iris: string, dark: string, sh: string, half: boolean, f: boolean): string {
  const topY = half ? cy - 5 : cy - (f ? 15 : 13);
  const lid = `M${cx - 10} ${cy + 1}Q${cx} ${topY} ${cx + 10} ${cy + 1}`;
  const sclera = `${lid}Q${cx} ${cy + (f ? 11 : 10)} ${cx - 10} ${cy + 1}Z`;
  const r = half ? 4.2 : 5.2;
  const iy = half ? cy + 2.5 : cy + 1.5;
  return (
    `<path d="M${cx - 12} ${cy}a12 9 0 1 0 24 0a12 9 0 1 0-24 0" fill="${sh}" opacity=".25"/><path d="${sclera}" fill="${WHITE_COLOR}"/>` +
    `<path d="M${cx - r} ${iy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0-${r * 2} 0" fill="${iris}"/>` +
    `<path d="M${cx - 2.4} ${iy}a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0-4.8 0" fill="${INK_COLOR}"/>` +
    `<path d="M${cx - 3.2} ${iy - 1.6}a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0M${cx + 1.2} ${iy + 1.4}a.7 .7 0 1 0 1.4 0a.7 .7 0 1 0-1.4 0" fill="${WHITE_COLOR}"/>` +
    `<path d="${lid}" fill="none" stroke="${dark}" stroke-width="${f ? 2.1 : 1.7}" opacity=".9"/>`
  );
}

/** Génère les yeux 3D doux, paupières ombrées et sourcils modelés. */
export function renderThreeDEyes(config: AvatarConfig): string {
  const f = config.gender === 'femme';
  const iris = config.accentColor;
  const dark = getAccentShadow(iris);
  const sh = getSkinShadow(config.skinColor);
  const brow = getHairShadow(config.hairColor);
  const brows = config.expression === 'surpris'
    ? `<path d="M68 85Q80 79 91 84M109 84Q120 79 132 85" fill="none" stroke="${brow}" stroke-width="${f ? 2.6 : 3.6}"/>`
    : `<path d="M68 ${f ? 88 : 89}Q79 ${f ? 84 : 87} 91 90M132 ${f ? 88 : 89}Q121 ${f ? 84 : 87} 109 90" fill="none" stroke="${brow}" stroke-width="${f ? 2.5 : 3.6}"/>`;
  if (config.expression === 'clin-doeil') {
    const wink = `<path d="M110 103Q120 97 131 103" fill="none" stroke="${INK_COLOR}" stroke-width="2.4"/>`;
    const star = `<polygon points="126,113 128,117 131,117 128,119 129,123 126,120 123,123 124,119 121,117 124,117" fill="${STICKER_RED}"/>`;
    return brows + eye3D(80, 101, iris, dark, sh, false, f) + wink + star;
  }
  const cheeks = config.expression === 'sourire'
    ? `<path d="M65 116a7 3.5 0 1 0 14 0a7 3.5 0 1 0-14 0M121 116a7 3.5 0 1 0 14 0a7 3.5 0 1 0-14 0" fill="${BLUSH_COLOR}" opacity=".28"/>` : '';
  const half = config.expression === 'detendu' || config.expression === 'cool';
  const stars = config.expression === 'etoiles'
    ? `<path d="M80 96l1.8 3.6 3.6 1.8-3.6 1.2-1.8 3.6-1.8-3.6-3.6-1.2 3.6-1.8ZM120 96l1.8 3.6 3.6 1.8-3.6 1.2-1.8 3.6-1.8-3.6-3.6-1.2 3.6-1.8Z" fill="${SMILEY_COLOR}"/>` : '';
  return brows + cheeks + eye3D(80, 101, iris, dark, sh, half, f) + eye3D(120, 101, iris, dark, sh, half, f) + stars;
}
