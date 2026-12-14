import { INK_COLOR, WHITE_COLOR, getAccentShadow, getHairShadow } from '../palettes';
import type { AvatarConfig } from '../types';

/**
 * Génère la masse arrière pour les styles casquette et casque audio.
 */
export function renderCapHeadphonesBack(c: AvatarConfig): string {
  if (c.gender !== 'femme') return '';
  const sh = getHairShadow(c.hairColor);
  const st = c.mode === '3d' ? '' : ` stroke="${INK_COLOR}" stroke-width="2"`;
  if (c.style === 'casquette') {
    return `<path d="M54 68C48 100 50 138 66 150Q60 120 62 76ZM146 68C152 100 150 138 134 150Q140 120 138 76Z" fill="${sh}"${st}/>`;
  }
  return `<path d="M53 72C47 104 49 138 70 148Q100 154 130 148C151 138 153 104 147 72Z" fill="${sh}"${st}/>`;
}

/**
 * Génère la casquette streetwear ou le casque audio studio avec coussinets et micro.
 */
export function renderCapHeadphonesFront(c: AvatarConfig): string {
  const is3d = c.mode === '3d';
  const hFill = is3d ? 'url(#h)' : c.hairColor;
  const aFill = is3d ? 'url(#a)' : c.accentColor;
  const aSh = getAccentShadow(c.accentColor);
  const st = is3d ? '' : ` stroke="${INK_COLOR}" stroke-width="2"`;
  const f = c.gender === 'femme';

  if (c.style === 'casquette') {
    const locks = f ? `<path d="M57 74Q54 95 62 114L63 82ZM143 74Q146 95 138 114L137 82Z" fill="${hFill}"${st}/>` : '';
    return locks + `<path d="M55 71C54 27 78 20 100 20 122 20 146 27 145 71Z" fill="${aFill}"${st}/><path d="M100 21v43" stroke="${aSh}" stroke-width="1.4" opacity=".6"/><path d="M54 69Q100 53 148 70Q154 76 144 79Q100 66 56 78Q48 74 54 69Z" fill="${aSh}"${st}/><path d="M58 70Q100 56 142 71" fill="none" stroke="${c.accentColor}" stroke-width="2"/>`;
  }

  const hair = f
    ? `<path d="M56 88C55 48 78 39 100 39 122 39 145 48 144 88Q138 118 130 132 136 96 132 74 114 68 97 78 76 68 65 78 62 102 69 132 60 116 56 88Z" fill="${hFill}"${st}/>`
    : `<path d="M58 84C58 49 77 41 100 41 123 41 142 49 142 84Q138 70 124 65 100 61 76 65 62 70 58 84Z" fill="${hFill}"${st}/>`;
  const mic = f ? '' : `<path d="M52 117Q64 134 86 136" fill="none" stroke="${INK_COLOR}" stroke-width="2.5"/><circle cx="87" cy="136" r="2.5" fill="${INK_COLOR}"/>`;
  const cups = `<path d="M44 88a7 7 0 0 1 14 0v26a7 7 0 0 1-14 0ZM142 88a7 7 0 0 1 14 0v26a7 7 0 0 1-14 0Z" fill="${aFill}"${st}/><path d="M54 88a3.5 3.5 0 0 1 7 0v26a3.5 3.5 0 0 1-7 0ZM139 88a3.5 3.5 0 0 1 7 0v26a3.5 3.5 0 0 1-7 0Z" fill="${INK_COLOR}"/>`;
  return hair + `<path d="M52 84C50 40 72 28 100 28 128 28 150 40 148 84" fill="none" stroke="${INK_COLOR}" stroke-width="6"/><path d="M75 29Q100 25 125 29" fill="none" stroke="${aSh}" stroke-width="7"/>` + cups + `<path d="M48 89v22M152 89v22" stroke="${WHITE_COLOR}" stroke-width="1.4" opacity=".4"/>` + mic;
}
