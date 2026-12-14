import { BLUSH_COLOR, CREAM_COLOR, INK_COLOR, WHITE_COLOR, getHairShadow, getSkinShadow } from '../palettes';
import type { AvatarConfig } from '../types';

/**
 * Génère les oreilles modelées sans contour noir pour le rendu 2D effet 3D.
 */
export function renderThreeDEars(config: AvatarConfig): string {
  const sh = getSkinShadow(config.skinColor);
  const ears =
    `<path d="M63 96C50 92 49 119 63 121Z" fill="url(#s)"/><path d="M137 96C150 92 151 119 137 121Z" fill="${sh}"/>` +
    `<path d="M60 101C54 102 54 114 61 116M140 101C146 102 146 114 139 116" fill="none" stroke="${sh}" stroke-width="2" opacity=".7"/>`;
  if (config.gender === 'femme') {
    return ears + `<path d="M53 122a4 4 0 1 0 8 0a4 4 0 1 0-8 0M139 122a4 4 0 1 0 8 0a4 4 0 1 0-8 0" fill="none" stroke="${CREAM_COLOR}" stroke-width="2"/>`;
  }
  return ears + `<circle cx="57" cy="117" r="2.7" fill="${INK_COLOR}"/><circle cx="143" cy="117" r="2.7" fill="${INK_COLOR}"/><circle cx="56" cy="116" r=".9" fill="${WHITE_COLOR}"/>`;
}

/**
 * Génère le visage modelé en volume 3D doux, avec nez sculpté, reflets subtils et barbe optionnelle.
 */
export function renderThreeDHead(config: AvatarConfig): string {
  const sh = getSkinShadow(config.skinColor);
  const f = config.gender === 'femme';
  const base = f
    ? 'M61 92C60 123 77 146 100 150C123 146 139 123 139 92C139 64 124 54 100 54C76 54 61 64 61 92Z'
    : 'M60 92C58 126 75 148 100 151C125 148 142 126 140 92C140 64 124 54 100 54C76 54 60 64 60 92Z';
  const cheekGlow = `<path d="M65 116a8 4 0 1 0 16 0a8 4 0 1 0-16 0M119 116a8 4 0 1 0 16 0a8 4 0 1 0-16 0" fill="${BLUSH_COLOR}" opacity="${f ? '.2' : '.1'}"/>`;
  const nose =
    `<path d="M98 105Q97 113 94 118Q100 123 106 118Q103 113 102 105Z" fill="${sh}" opacity=".35"/>` +
    `<path d="M94 118Q100 123 106 118Q100 121.5 94 118Z" fill="${sh}" opacity=".8"/><path d="M97.5 116.5a2.5 1.5 0 1 0 5 0a2.5 1.5 0 1 0-5 0" fill="${WHITE_COLOR}" opacity=".2"/>`;
  const beard = !f && (config.style === 'chignons' || config.style === 'casquette')
    ? `<path d="${config.style === 'chignons' ? 'M63 108C64 134 78 152 100 154C122 152 136 134 137 108Q134 124 120 127Q100 122 80 127Q66 124 63 108ZM86 128Q100 123 114 128Q100 130 86 128Z' : 'M65 114C66 136 80 150 100 152C120 150 134 136 135 114Q132 134 117 139L112 127Q100 124 88 127L83 139Q68 134 65 114Z'}" fill="${getHairShadow(config.hairColor)}" opacity=".9"/>`
    : '';
  return `<path d="${base}" fill="url(#s)"/><circle cx="94" cy="78" r="22" fill="url(#l)"/>${cheekGlow}${beard}${nose}`;
}
