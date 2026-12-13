import { CREAM_COLOR, INK_COLOR, getHairShadow } from '../palettes';
import type { AvatarConfig } from '../types';

/**
 * Génère la chevelure arrière adaptée au cadrage (tête seule ou buste).
 * @param config Configuration résolue de l'avatar.
 * @returns Chaîne SVG de la masse capillaire arrière.
 */
export function renderHairBack(config: AvatarConfig): string {
  const shadow = getHairShadow(config.hairColor);
  if (config.style === 'bonnet-long') {
    const d = config.framing === 'tete'
      ? 'M52 72C45 112 48 148 70 158Q100 164 130 158C152 148 155 112 148 72Z'
      : 'M54 72C45 116 40 166 36 202H164C160 166 155 116 146 72Z';
    return `<path d="${d}" fill="${shadow}" stroke="${INK_COLOR}" stroke-width="2"/>`;
  }
  if (config.style === 'carre') {
    const d = config.framing === 'tete'
      ? 'M54 78C48 112 52 142 74 152Q100 158 126 152C148 142 152 112 146 78Z'
      : 'M58 76C51 108 53 136 75 144Q100 150 125 144C147 136 149 108 142 76Z';
    return `<path d="${d}" fill="${shadow}" stroke="${INK_COLOR}" stroke-width="2"/>`;
  }
  return '';
}

/**
 * Génère les mèches avant, la frange ou la couronne de pics anime cel-shaded.
 * @param config Configuration résolue de l'avatar.
 * @returns Chaîne SVG de la coiffure frontale.
 */
export function renderHairFront(config: AvatarConfig): string {
  const shadow = getHairShadow(config.hairColor);
  if (config.style === 'bonnet-long') {
    const tipY = config.framing === 'tete' ? 156 : 192;
    return `<path d="M53 68Q100 55 147 68L146 86Q122 87 104 85L100 81 96 85Q78 87 54 86Z" fill="${config.hairColor}" stroke="${INK_COLOR}" stroke-width="2"/><path d="M82 71v14M118 71v14" stroke="${shadow}" stroke-width="1.4"/><path d="M53 70C46 110 49 138 66 ${tipY}C63 132 63 108 65 78Z" fill="${config.hairColor}" stroke="${INK_COLOR}" stroke-width="1.8"/><path d="M147 70C154 110 151 138 134 ${tipY}C137 132 137 108 135 78Z" fill="${shadow}" stroke="${INK_COLOR}" stroke-width="1.8"/>`;
  }
  if (config.style === 'pics') {
    const spikes = 'M44 86L38 66 54 64 48 44 68 48 72 22 92 38 106 18 118 40 140 24 140 50 162 46 150 68 162 76 145 86Q135 74 127 80 116 66 100 82 86 66 74 80 64 72 54 86Z';
    const clips = `<path d="M64 52Q68 46 74 51 78 49 80 54 75 59 65 57ZM124 41Q129 35 134 40 139 38 140 43 135 48 125 46Z" fill="${CREAM_COLOR}" stroke="${INK_COLOR}" stroke-width="1.3"/>`;
    return `<path d="${spikes}" fill="${config.hairColor}" stroke="${INK_COLOR}" stroke-width="2.2"/><path d="M106 20L118 42 139 26 139 51 160 48 145 84 122 64Z" fill="${shadow}" opacity=".72"/>${clips}`;
  }
  if (config.style === 'carre') {
    return `<path d="M54 94C52 54 76 42 100 42 124 42 148 54 146 94Q134 82 122 72 108 86 100 84 90 74 78 74 66 82 54 94Z" fill="${config.hairColor}" stroke="${INK_COLOR}" stroke-width="2.2"/>`;
  }
  return `<path d="M55 86L56 64Q100 50 144 64L145 86Q132 72 122 86 112 72 100 86 88 70 76 86 66 72 55 86Z" fill="${config.hairColor}" stroke="${INK_COLOR}" stroke-width="2"/><path d="M55 82Q50 96 58 104L61 90ZM145 82Q150 96 142 104L139 90Z" fill="${shadow}" stroke="${INK_COLOR}" stroke-width="1.6"/>`;
}
