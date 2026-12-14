import { getHairLight } from '../palettes';
import type { AvatarConfig, PortraitStyle } from '../types';

/** Mèches de reflet spéculaire par coiffure, distinctes selon le genre. */
const SHEEN: Record<PortraitStyle, readonly [string, string]> = {
  'bonnet-court': ['M62 82Q78 66 96 68M108 66Q126 64 138 80', 'M64 80Q80 70 94 70M108 68Q124 68 136 80'],
  'bonnet-long': ['M58 92Q55 124 62 142M140 92Q144 124 137 142', 'M58 92Q55 116 60 132M141 92Q144 116 139 132'],
  pics: ['M72 30Q84 23 96 30M112 28Q126 32 134 44', 'M74 32Q86 26 96 32M112 30Q124 34 132 44'],
  carre: ['M70 58Q84 47 100 50M112 52Q128 56 136 68', 'M72 60Q84 50 98 52M112 54Q126 58 134 68'],
  casquette: ['M60 84Q57 98 62 110M140 84Q143 98 138 110', 'M60 84Q58 96 61 106M140 84Q142 96 139 106'],
  casque: ['M60 90Q58 104 64 118M140 90Q142 104 136 118', 'M60 90Q58 100 62 112M140 90Q142 100 138 112'],
  tresses: ['M70 54Q84 46 98 50M110 50Q124 48 134 58', 'M72 56Q84 50 96 52M112 52Q124 50 132 58'],
  chignons: ['M70 56Q84 48 98 52M110 52Q124 50 134 60', 'M72 58Q84 52 96 54M112 54Q124 52 132 60'],
};

/**
 * Génère les reflets de mèches dessinés au-dessus de la masse capillaire,
 * orientés par la source de lumière unique (haut-gauche).
 */
export function renderHairSheen(config: AvatarConfig): string {
  if (config.style === 'casquette' && config.gender !== 'femme') return '';
  const [femme, homme] = SHEEN[config.style];
  const d = config.gender === 'femme' ? femme : homme;
  return `<path d="${d}" fill="none" stroke="${getHairLight(config.hairColor)}" stroke-width="2.2" opacity="${config.mode === '3d' ? '.55' : '.5'}"/>`;
}
