import { INK_COLOR, getHairShadow } from '../palettes';
import type { AvatarConfig } from '../types';
import { renderCapHeadphonesBack, renderCapHeadphonesFront } from './capHeadphones';

/**
 * Génère la masse arrière des nouvelles coiffures (casquette, casque, tresses, chignons).
 */
export function renderExtraHairBack(c: AvatarConfig): string {
  if (c.style === 'casquette' || c.style === 'casque') return renderCapHeadphonesBack(c);
  const is3d = c.mode === '3d';
  const fill = is3d ? 'url(#h)' : c.hairColor;
  const sh = getHairShadow(c.hairColor);
  const st = is3d ? '' : ` stroke="${INK_COLOR}" stroke-width="2"`;
  const f = c.gender === 'femme';

  if (c.style === 'tresses') {
    return f
      ? `<path d="M56 76C45 94 42 112 52 120 43 128 43 138 53 144 45 152 46 160 54 166 59 158 60 150 56 144 61 136 60 126 56 120 62 110 61 92 61 78ZM144 76C155 94 158 112 148 120 157 128 157 138 147 144 155 152 154 160 146 166 141 158 140 150 144 144 139 136 140 126 144 120 138 110 139 92 139 78Z" fill="${fill}"${st}/><path d="M49 154h9M142 154h9" stroke="${c.accentColor}" stroke-width="3"/>`
      : `<path d="M56 76Q46 92 49 112Q56 108 60 98ZM144 76Q154 92 151 112Q144 108 140 98Z" fill="${sh}"${st}/>`;
  }
  return f
    ? `<path d="M39 49a18 18 0 1 0 36 0a18 18 0 1 0-36 0M125 49a18 18 0 1 0 36 0a18 18 0 1 0-36 0" fill="${fill}"${st}/><path d="M50 44a8 8 0 0 1 12 4M138 48a8 8 0 0 1 12-4" fill="none" stroke="${sh}" stroke-width="2"/>`
    : `<path d="M58 64L59 86 63 82ZM142 64L141 86 137 82Z" fill="${sh}"/>`;
}

/**
 * Génère les mèches avant pour les styles tresses et chignons (et délègue casquette/casque).
 */
export function renderExtraHairFront(c: AvatarConfig): string {
  if (c.style === 'casquette' || c.style === 'casque') return renderCapHeadphonesFront(c);
  const is3d = c.mode === '3d';
  const hFill = is3d ? 'url(#h)' : c.hairColor;
  const sh = getHairShadow(c.hairColor);
  const st = is3d ? '' : ` stroke="${INK_COLOR}" stroke-width="2"`;
  const f = c.gender === 'femme';

  if (c.style === 'tresses') {
    return f
      ? `<path d="M58 84C57 50 78 40 100 41 122 40 143 50 142 84Q132 68 100 64 68 68 58 84Z" fill="${hFill}"${st}/><path d="M100 41v23M68 60Q84 52 98 56M132 60Q116 52 102 56" fill="none" stroke="${sh}" stroke-width="2"/>`
      : `<path d="M58 84C58 49 77 41 100 41 123 41 142 49 142 84Q130 67 100 66 70 67 58 84Z" fill="${hFill}"${st}/><path d="M74 51v14M88 45v19M112 45v19M126 51v14" stroke="${sh}" stroke-width="2.4"/>`;
  }
  return f
    ? `<path d="M58 86C58 49 79 41 100 41 121 41 142 49 142 86Q134 72 100 64 66 72 58 86Z" fill="${hFill}"${st}/><path d="M61 78Q57 100 64 114M139 78Q143 100 136 114" fill="none" stroke="${c.hairColor}" stroke-width="2.8"/>`
    : `<path d="M59 84C58 58 66 44 74 37Q82 28 91 22Q96 29 102 18Q109 28 117 22Q124 31 134 40C140 50 142 64 141 84Q132 66 100 63 68 66 59 84Z" fill="${hFill}"${st}/><path d="M90 29Q94 46 94 59M110 28Q114 45 112 59" fill="none" stroke="${sh}" stroke-width="1.8" opacity=".6"/>`;
}
