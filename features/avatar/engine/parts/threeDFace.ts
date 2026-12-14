import { INK_COLOR, WHITE_COLOR, getHairShadow, getSkinFlush, getSkinLight, getSkinShadow } from '../palettes';
import type { AvatarConfig } from '../types';
import { faceOutline, noseModel } from './faceShape';

/**
 * Génère les oreilles modelées sans contour noir, avec conque et lobe pour le rendu 3D.
 */
export function renderThreeDEars(config: AvatarConfig): string {
  const sh = getSkinShadow(config.skinColor);
  const ears =
    `<path d="M63 95C52 91 48 105 52 116Q56 124 64 121Z" fill="url(#s)"/>` +
    `<path d="M137 95C148 91 152 105 148 116Q144 124 136 121Z" fill="${sh}"/>` +
    `<path d="M58 103q-1 10 5 12M142 103q1 10-5 12" fill="none" stroke="${sh}" stroke-width="2" opacity=".7"/>`;
  if (config.gender === 'femme') {
    return ears + `<path d="M53 122a4 4 0 1 0 8 0a4 4 0 1 0-8 0M139 122a4 4 0 1 0 8 0a4 4 0 1 0-8 0" fill="none" stroke="${WHITE_COLOR}" stroke-width="2" opacity=".85"/>`;
  }
  return ears + `<circle cx="57" cy="117" r="2.7" fill="${INK_COLOR}"/><circle cx="143" cy="117" r="2.7" fill="${INK_COLOR}"/><circle cx="56" cy="116" r=".9" fill="${WHITE_COLOR}"/>`;
}

/**
 * Génère le visage modelé en volume : contour partagé avec le mode anime,
 * lumière de pommette, occlusion sous la frange et sous la mâchoire.
 */
export function renderThreeDHead(config: AvatarConfig): string {
  const sh = getSkinShadow(config.skinColor);
  const light = getSkinLight(config.skinColor);
  const flush = getSkinFlush(config.skinColor);
  const f = config.gender === 'femme';
  const base = faceOutline(f);
  const occlusion =
    `<path d="M68 86Q100 74 132 86Q100 78 68 86Z" fill="${sh}" opacity=".26"/>` +
    `<path d="M86 143Q100 150 114 143Q100 147 86 143Z" fill="${sh}" opacity=".4"/>`;
  const cheekGlow = `<path d="M65 116a8 4 0 1 0 16 0a8 4 0 1 0-16 0M119 116a8 4 0 1 0 16 0a8 4 0 1 0-16 0" fill="${flush}" opacity="${f ? '.32' : '.2'}"/>`;
  const beard = !f && (config.style === 'chignons' || config.style === 'casquette')
    ? `<path d="M64 112C66 132 80 147 100 149C120 147 134 132 136 112Q130 129 116 135Q100 130 84 135Q70 129 64 112Z" fill="${getHairShadow(config.hairColor)}" opacity=".9"/>`
    : '';
  return (
    `<path d="${base}" fill="url(#s)"/>` +
    `<circle cx="94" cy="78" r="22" fill="url(#l)"/><circle cx="78" cy="108" r="16" fill="url(#l)" opacity=".7"/>` +
    `${occlusion}${cheekGlow}${beard}${noseModel(sh, light, INK_COLOR)}`
  );
}
