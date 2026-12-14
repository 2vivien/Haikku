import { getAccentShadow, getHairShadow } from '../palettes';
import type { AvatarConfig, PortraitStyle } from '../types';

/** Mèches d'ombre par coiffure : [femme, homme]. */
const DEPTH: Partial<Record<PortraitStyle, readonly [string, string]>> = {
  'bonnet-court': ['M66 78Q82 68 96 72M110 70Q126 68 136 78', 'M66 78Q82 70 96 74M110 72Q126 70 136 80'],
  carre: [
    'M66 82Q82 70 100 76M112 74Q130 72 138 86M62 98Q59 122 66 138M138 98Q141 122 134 138',
    'M64 84Q82 70 98 78M112 76Q130 74 138 88',
  ],
  tresses: [
    'M60 98l9 5M57 112l10 5M140 98l-9 5M143 112l-10 5M74 54Q88 48 98 52M126 54Q112 48 102 52',
    'M74 54Q88 48 98 52M126 54Q112 48 102 52M84 48v14M116 48v14',
  ],
  chignons: [
    'M44 42a13 13 0 0 1 20-6M136 36a13 13 0 0 1 20 8M70 58Q84 48 98 52M130 58Q116 48 102 52',
    'M70 58Q84 48 98 52M130 58Q116 48 102 52M90 30Q94 46 94 58M110 28Q114 45 112 58',
  ],
  casquette: [
    'M100 24v38M62 40Q80 30 98 32M102 32Q122 30 140 40M58 76Q100 62 142 76',
    'M100 24v40M64 38Q82 30 98 32M102 32Q120 30 136 38M58 76Q100 62 142 76',
  ],
  casque: [
    'M62 60Q80 48 100 50M120 50Q138 54 142 66M48 90v22M152 90v22',
    'M62 60Q80 48 100 50M120 50Q138 54 142 66M48 90v22M152 90v22',
  ],
};

const ACCENT_STYLES = new Set(['casquette', 'casque']);

/**
 * Génère les mèches d'ombre internes qui donnent du volume à la masse capillaire,
 * dessinées entre la masse et les reflets spéculaires.
 */
export function renderHairDepth(config: AvatarConfig): string {
  const variants = DEPTH[config.style];
  if (!variants) return '';
  const stroke = ACCENT_STYLES.has(config.style)
    ? getAccentShadow(config.accentColor)
    : getHairShadow(config.hairColor);
  const d = config.gender === 'femme' ? variants[0] : variants[1];
  return `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="2.4" opacity="${config.mode === '3d' ? '.45' : '.55'}"/>`;
}
