import { CREAM_COLOR, INK_COLOR, SMILEY_COLOR, WHITE_COLOR, getAccentShadow } from '../palettes';
import type { AvatarConfig } from '../types';

function renderDaisy(cx: number, cy: number): string {
  const pts = [0, 72, 144, 216, 288].map((d) => {
    const r = (d * Math.PI) / 180;
    return `<circle cx="${Math.round(cx + Math.sin(r) * 5.6)}" cy="${Math.round(cy - Math.cos(r) * 5.6)}" r="3.4"/>`;
  });
  return (
    `<g fill="${WHITE_COLOR}" stroke="${INK_COLOR}" stroke-width="1">${pts.join('')}</g>` +
    `<circle cx="${cx}" cy="${cy}" r="4" fill="${SMILEY_COLOR}" stroke="${INK_COLOR}" stroke-width="1.2"/>`
  );
}

/**
 * Génère le bonnet streetwear tricoté avec patchs et épingles pour les styles à bonnet.
 * @param config Configuration résolue de l'avatar.
 * @returns Chaîne SVG du bonnet et de ses écussons.
 */
export function renderHeadwear(config: AvatarConfig): string {
  if (config.style !== 'bonnet-court' && config.style !== 'bonnet-long') return '';

  const shadow = getAccentShadow(config.accentColor);
  const dome =
    `<path d="M52 68C52 24 76 16 102 16 128 16 150 28 148 68Z" fill="${config.accentColor}" stroke="${INK_COLOR}" stroke-width="2.2"/>` +
    `<path d="M106 17C130 20 149 34 148 68H118C120 42 115 24 106 17Z" fill="${shadow}"/>` +
    `<path d="M50 64Q100 54 150 64L148 76Q100 66 52 76Z" fill="${config.accentColor}" stroke="${INK_COLOR}" stroke-width="2.2"/>` +
    `<path d="M118 60Q134 61 150 64L148 76Q133 72 117 70Z" fill="${shadow}"/>` +
    `<path d="M68 58v12M84 56v12M100 55v12M116 56v12M132 58v12" stroke="${INK_COLOR}" stroke-width="1.6" opacity=".45"/>`;

  if (config.style === 'bonnet-court') {
    const patch =
      `<rect x="86" y="42" width="28" height="14" rx="5" fill="${INK_COLOR}" stroke="${CREAM_COLOR}" stroke-width="1.3"/>` +
      `<path d="M92 50L98 46 101 51 108 46" fill="none" stroke="${WHITE_COLOR}" stroke-width="2"/>`;
    return dome + renderDaisy(100, 29) + patch;
  }

  const pins =
    `<circle cx="118" cy="48" r="5.8" fill="${WHITE_COLOR}" stroke="${INK_COLOR}" stroke-width="1.4"/>` +
    `<path d="M115 47a1 1 0 1 0 2 0a1 1 0 1 0-2 0M119 47a1 1 0 1 0 2 0a1 1 0 1 0-2 0" fill="${INK_COLOR}"/>` +
    `<path d="M122 57l14-4M123 61l12-3" stroke="${WHITE_COLOR}" stroke-width="1.8"/>`;
  return `<g transform="rotate(-5 100 50)">${dome + renderDaisy(112, 32) + pins}</g>`;
}
