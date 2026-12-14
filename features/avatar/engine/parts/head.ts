import { INK_COLOR, getHairShadow, getSkinFlush, getSkinLight, getSkinShadow } from '../palettes';
import type { AvatarConfig } from '../types';
import { faceLight, faceOutline, faceShadow, noseModel } from './faceShape';

/**
 * Génère le visage anime cel-shaded : modelé doux à source lumineuse unique,
 * pommettes, arête du nez et mâchoire adaptée au genre.
 */
export function renderHead(config: AvatarConfig): string {
  const f = config.gender === 'femme';
  const sh = getSkinShadow(config.skinColor);
  const light = getSkinLight(config.skinColor);
  const flush = getSkinFlush(config.skinColor);
  const base = faceOutline(f);
  const modeling =
    `<path d="${faceShadow()}" fill="${sh}" opacity=".6"/>` +
    `<path d="${faceLight()}M93 141Q100 146 107 141Q100 144 93 141Z" fill="${light}" opacity=".45"/>` +
    `<path d="M68 116a7 3.4 0 1 0 14 0a7 3.4 0 1 0-14 0M118 116a7 3.4 0 1 0 14 0a7 3.4 0 1 0-14 0" fill="${flush}" opacity="${f ? '.34' : '.18'}"/>`;
  const beard = !f && (config.style === 'chignons' || config.style === 'casquette')
    ? `<path d="M64 112C66 132 80 147 100 149C120 147 134 132 136 112Q130 129 116 135Q100 130 84 135Q70 129 64 112Z" fill="${getHairShadow(config.hairColor)}" opacity=".85"/><path d="M89 130Q100 126 111 130" fill="none" stroke="${INK_COLOR}" stroke-width="1.4" opacity=".65"/>`
    : '';
  return (
    `<path d="${base}" fill="${config.skinColor}" stroke="${INK_COLOR}" stroke-width="2.2"/>` +
    `${modeling}${beard}${noseModel(sh, light, INK_COLOR)}`
  );
}
