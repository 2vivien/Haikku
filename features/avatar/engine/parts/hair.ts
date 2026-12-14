import { INK_COLOR, getHairShadow } from '../palettes';
import type { AvatarConfig } from '../types';
import { renderExtraHairBack, renderExtraHairFront } from './extraHair';
import { renderHairDepth } from './hairDepth';
import { renderHairSheen } from './hairSheen';
import { renderMessyHairBack, renderMessyHairFront } from './messyHair';

const EXTRA_STYLES = new Set(['casquette', 'casque', 'tresses', 'chignons']);

/** Génère la chevelure arrière adaptée au genre et au cadrage. */
export function renderHairBack(config: AvatarConfig): string {
  if (EXTRA_STYLES.has(config.style)) return renderExtraHairBack(config);
  const shadow = getHairShadow(config.hairColor);
  const is3d = config.mode === '3d';
  if (config.style === 'pics') return renderMessyHairBack(shadow, is3d);
  const f = config.gender === 'femme';
  const st = is3d ? '' : ` stroke="${INK_COLOR}" stroke-width="2"`;
  if (config.style === 'bonnet-long') {
    const d = config.framing === 'tete'
      ? `M52 72C45 112 48 ${f ? 156 : 148} 70 ${f ? 166 : 158}Q100 ${f ? 172 : 164} 130 ${f ? 166 : 158}C152 ${f ? 156 : 148} 155 112 148 72Z`
      : 'M54 72C45 116 40 166 36 202H164C160 166 155 116 146 72Z';
    return `<path d="${d}" fill="${shadow}"${st}/>`;
  }
  if (config.style === 'carre') {
    const d = config.framing === 'tete'
      ? `M54 78C47 114 ${f ? 50 : 52} ${f ? 150 : 142} 74 ${f ? 160 : 152}Q100 ${f ? 166 : 158} 126 ${f ? 160 : 152}C${f ? 150 : 148} ${f ? 150 : 142} 153 114 146 78Z`
      : `M58 76C50 112 ${f ? 51 : 53} ${f ? 148 : 136} 75 ${f ? 156 : 144}Q100 ${f ? 162 : 150} 125 ${f ? 156 : 144}C${f ? 149 : 147} ${f ? 148 : 136} 150 112 142 76Z`;
    return `<path d="${d}" fill="${shadow}"${st}/>`;
  }
  return '';
}

/** Assemble la chevelure frontale et ses reflets spéculaires. */
export function renderHairFront(config: AvatarConfig): string {
  return renderHairMass(config) + renderHairDepth(config) + renderHairSheen(config);
}

/** Génère les mèches avant, la frange ou la chevelure ébouriffée selon le genre. */
function renderHairMass(config: AvatarConfig): string {
  if (EXTRA_STYLES.has(config.style)) return renderExtraHairFront(config);
  const shadow = getHairShadow(config.hairColor);
  const is3d = config.mode === '3d';
  const fill = is3d ? 'url(#h)' : config.hairColor;
  const st = is3d ? '' : ` stroke="${INK_COLOR}" stroke-width="2"`;
  const f = config.gender === 'femme';
  if (config.style === 'bonnet-long') {
    const tipY = config.framing === 'tete' ? 156 : 192;
    return `<path d="M53 68Q100 55 147 68L146 86Q122 87 104 85L100 81 96 85Q78 87 54 86Z" fill="${fill}"${st}/><path d="M82 71v14M118 71v14" stroke="${shadow}" stroke-width="1.4"/><path d="M53 70C46 110 49 138 66 ${tipY}C63 132 63 108 65 78Z" fill="${fill}"${st}/><path d="M147 70C154 110 151 138 134 ${tipY}C137 132 137 108 135 78Z" fill="${shadow}"${st}/>`;
  }
  if (config.style === 'pics') return renderMessyHairFront(config.hairColor, shadow, is3d);
  if (config.style === 'carre') {
    const path = f ? 'M53 98C51 52 75 41 100 41 125 41 149 52 147 98Q142 128 133 142 137 110 135 80 118 71 100 84 82 71 65 80 63 110 67 142 58 128 53 98Z' : 'M54 94C52 54 76 42 100 42 124 42 148 54 146 94Q134 82 122 72 108 86 100 84 90 74 78 74 66 82 54 94Z';
    return `<path d="${path}" fill="${fill}"${is3d ? '' : ` stroke="${INK_COLOR}" stroke-width="2.2"`}/>`;
  }
  const side = f ? `M55 80Q46 110 61 132L63 98ZM145 80Q154 110 139 132L137 98Z` : `M55 82Q50 96 58 104L61 90ZM145 82Q150 96 142 104L139 90Z`;
  return `<path d="M55 86L56 64Q100 50 144 64L145 86Q132 72 122 86 112 72 100 86 88 70 76 86 66 72 55 86Z" fill="${fill}"${st}/><path d="${side}" fill="${shadow}"${is3d ? '' : ` stroke="${INK_COLOR}" stroke-width="1.6"`}/>`;
}
