import { CREAM_COLOR, INK_COLOR, SMILEY_COLOR, WHITE_COLOR, getAccentShadow } from '../palettes';
import type { AvatarConfig } from '../types';

function renderDaisy(cx: number, cy: number): string {
  const pts = [0, 72, 144, 216, 288].map((d) => {
    const r = (d * Math.PI) / 180;
    const x = Math.round(cx + Math.sin(r) * 5.6);
    const y = Math.round(cy - Math.cos(r) * 5.6);
    return `M${x - 3} ${y}a3 3 0 1 0 6 0a3 3 0 1 0-6 0`;
  });
  return `<path d="${pts.join('')}" fill="${WHITE_COLOR}" stroke="${INK_COLOR}" stroke-width="1"/><circle cx="${cx}" cy="${cy}" r="4" fill="${SMILEY_COLOR}" stroke="${INK_COLOR}" stroke-width="1.2"/>`;
}

/**
 * Génère le bonnet streetwear tricoté avec patchs et épingles pour les styles à bonnet.
 * @param config Configuration résolue de l'avatar.
 * @returns Chaîne SVG du bonnet et de ses écussons.
 */
export function renderHeadwear(config: AvatarConfig): string {
  if (config.style !== 'bonnet-court' && config.style !== 'bonnet-long') return '';

  const shadow = getAccentShadow(config.accentColor);
  const is3d = config.mode === '3d';
  const fill = is3d ? 'url(#a)' : config.accentColor;
  const strokeAttr = is3d ? 'stroke="none"' : `stroke="${INK_COLOR}"`;
  const dome =
    `<g ${strokeAttr}>` +
    `<path d="M52 68C52 24 76 16 102 16 128 16 150 28 148 68Z" fill="${fill}" stroke-width="2.2"/>` +
    `<path d="M106 17C130 20 149 34 148 68H118C120 42 115 24 106 17Z" fill="${shadow}" stroke="none"${is3d ? ' opacity=".4"' : ''}/>` +
    `<path d="M50 64Q100 54 150 64L148 76Q100 66 52 76Z" fill="${fill}" stroke-width="2.2"/>` +
    `<path d="M118 60Q134 61 150 64L148 76Q133 72 117 70Z" fill="${shadow}" stroke="none"${is3d ? ' opacity=".45"' : ''}/>` +
    `<path d="M68 58v12M84 56v12M100 55v12M116 56v12M132 58v12" stroke="${is3d ? shadow : INK_COLOR}" stroke-width="1.6" opacity=".45"/></g>`;

  if (config.style === 'bonnet-court') {
    const patch = is3d ? '' :
      `<rect x="86" y="42" width="28" height="14" rx="5" fill="${INK_COLOR}" stroke="${CREAM_COLOR}" stroke-width="1.3"/>` +
      `<path d="M92 50L98 46 101 51 108 46" fill="none" stroke="${WHITE_COLOR}" stroke-width="2"/>`;
    return dome + (is3d ? '' : renderDaisy(100, 29)) + patch;
  }

  const pins = is3d ? '' :
    `<circle cx="118" cy="48" r="5.8" fill="${WHITE_COLOR}" stroke="${INK_COLOR}" stroke-width="1.4"/>` +
    `<path d="M116 47v.1M120 47v.1" stroke="${INK_COLOR}" stroke-width="2.1"/>` +
    `<path d="M122 57l14-4M123 61l12-3" stroke="${WHITE_COLOR}" stroke-width="1.8"/>`;
  return is3d ? dome : `<g transform="rotate(-5 100 50)">${dome + renderDaisy(112, 32) + pins}</g>`;
}
