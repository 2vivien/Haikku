import { CREAM_COLOR, INK_COLOR, WHITE_COLOR, getAccentShadow } from '../palettes';
import type { HexColor } from '../types';

/**
 * Génère un hoodie streetwear oversize avec capuche en relief, cordons et poche kangourou.
 */
export function renderHoodie(accent: HexColor, neck: string, is3d = false): string {
  const shadow = getAccentShadow(accent);
  const fill = is3d ? 'url(#a)' : accent;
  const gAttr = is3d ? 'stroke="none"' : `stroke="${INK_COLOR}"`;
  return (
    neck +
    `<g ${gAttr}><path d="M24 202Q34 152 68 144h64Q166 152 176 202Z" fill="${fill}" stroke-width="2.2"/>` +
    `<path d="M108 144h24Q166 152 176 202h-66Z" fill="${shadow}" stroke="none"${is3d ? ' opacity=".35"' : ''}/>` +
    `<path d="M54 154Q46 178 44 202M146 154Q154 178 156 202" fill="none" stroke="${is3d ? shadow : INK_COLOR}" stroke-width="1.8" opacity=".55"/>` +
    `<path d="M68 182Q100 179 132 182l6 20H62Z" fill="${shadow}" stroke-width="1.8"${is3d ? ' opacity=".45"' : ''}/>` +
    `<path d="M66 138Q58 158 78 166Q100 174 122 166Q142 158 134 138Q100 150 66 138Z" fill="${fill}" stroke-width="2.2"/>` +
    `<path d="M74 140Q100 154 126 140Q100 148 74 140Z" fill="${shadow}" stroke-width="1.6"/></g>` +
    `<path d="M90 164v.1M110 164v.1" stroke="${INK_COLOR}" stroke-width="4.2"/>` +
    `<path d="M90 165l-2 21M110 165l2 21" stroke="${CREAM_COLOR}" stroke-width="2.5"/>`
  );
}

/**
 * Génère un blouson varsity / bomber ouvert sur un t-shirt col rond avec manches contrastées et poche.
 */
export function renderBomberJacket(accent: HexColor, neck: string, is3d = false): string {
  const shadow = getAccentShadow(accent);
  const fill = is3d ? 'url(#a)' : accent;
  const st = is3d ? '' : ` stroke="${INK_COLOR}" stroke-width="2.2"`;
  return (
    neck +
    `<path d="M24 202Q34 152 76 144h48Q166 152 176 202Z" fill="${WHITE_COLOR}"${st}/>` +
    `<path d="M83 144Q100 160 117 144" fill="none" stroke="${INK_COLOR}" stroke-width="2.2"${is3d ? ' opacity=".35"' : ''}/>` +
    `<path d="M24 202Q32 156 58 148l-4 54ZM176 202Q168 156 142 148l4 54Z" fill="${INK_COLOR}"/>` +
    `<g${st}><path d="M56 148l28-4-4 58H48Z" fill="${fill}"/><path d="M144 148l-28-4 4 58h32Z" fill="${shadow}"/></g>` +
    `<path d="M70 142Q78 149 85 147l-2-6ZM130 142Q122 149 115 147l2-6Z" fill="${shadow}"${is3d ? '' : ` stroke="${INK_COLOR}" stroke-width="1.8"`}/>` +
    (is3d ? '' : `<path d="M61 166h13v9H61Z" fill="${WHITE_COLOR}" stroke="${INK_COLOR}" stroke-width="1.4"/>`) +
    `<path d="M55 186l16-3M145 186l-16-3" stroke="${is3d ? shadow : INK_COLOR}" stroke-width="1.8" opacity=".6"/>`
  );
}
