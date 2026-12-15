import { ANCHORS } from '../anchors';
import { SKIN_PALETTES, STATIC_COLORS } from '../catalog';
import { attr } from '../svg-utils';
import type { PartContext } from '../types';

function assertNever(val: never): never {
  throw new Error(`Expression non gérée : ${String(val)}`);
}

function glossyEye(cx: number, cy: number, doubleHighlight: boolean): string {
  const sclera = `<circle ${attr({ cx, cy, r: 24, fill: STATIC_COLORS.eyeHighlight })} />`;
  const iris = `<circle ${attr({ cx, cy: cy + 1, r: 18, fill: STATIC_COLORS.eyeDark })} />`;
  const shineMain = `<circle ${attr({ cx: cx - 6, cy: cy - 6, r: 6.2, fill: STATIC_COLORS.eyeHighlight })} />`;
  const shineSub = doubleHighlight
    ? `<circle ${attr({ cx: cx + 6, cy: cy + 6, r: 2.6, fill: STATIC_COLORS.eyeHighlight })} />`
    : '';
  return `${sclera}${iris}${shineMain}${shineSub}`;
}

function starIris(cx: number, cy: number, color: string): string {
  const d = [
    `M ${cx} ${cy - 16}`, `Q ${cx + 3} ${cy - 3} ${cx + 14} ${cy}`,
    `Q ${cx + 3} ${cy + 3} ${cx} ${cy + 16}`, `Q ${cx - 3} ${cy + 3} ${cx - 14} ${cy}`,
    `Q ${cx - 3} ${cy - 3} ${cx} ${cy - 16} Z`,
  ].join(' ');
  return `<ellipse ${attr({ cx, cy, rx: 21, ry: 25, fill: STATIC_COLORS.eyeHighlight })} /><path ${attr({ d, fill: color })} />`;
}

export function renderEyes(ctx: PartContext): string {
  const { expression, skin } = ctx.config;
  const { eyeLeft: l, eyeRight: r } = ANCHORS;
  const dark = STATIC_COLORS.eyeDark;
  const line = (d: string, w = 6.5, join = false) =>
    `<path ${attr({ d, stroke: dark, 'stroke-width': w, 'stroke-linecap': 'round', ...(join ? { 'stroke-linejoin': 'round' } : {}), fill: 'none' })} />`;
  switch (expression) {
    case 'joyeux':
      return glossyEye(l.cx, l.cy, true) + glossyEye(r.cx, r.cy, true);
    case 'confiant':
      return glossyEye(l.cx, l.cy, false) + glossyEye(r.cx, r.cy, false);
    case 'content':
      return line(`M ${l.cx - 15} ${l.cy + 4} Q ${l.cx} ${l.cy - 14} ${l.cx + 15} ${l.cy + 4}`) +
        line(`M ${r.cx - 15} ${r.cy + 4} Q ${r.cx} ${r.cy - 14} ${r.cx + 15} ${r.cy + 4}`);
    case 'cool':
      return line(`M ${l.cx - 15} ${l.cy} Q ${l.cx} ${l.cy + 3} ${l.cx + 15} ${l.cy}`) +
        line(`M ${r.cx - 15} ${r.cy} Q ${r.cx} ${r.cy + 3} ${r.cx + 15} ${r.cy}`);
    case 'wow': {
      const starColor = SKIN_PALETTES[skin].base;
      return starIris(l.cx, l.cy, starColor) + starIris(r.cx, r.cy, starColor);
    }
    case 'fache':
      return line(`M ${l.cx - 14} ${l.cy - 10} L ${l.cx + 10} ${l.cy + 2} L ${l.cx - 14} ${l.cy + 12}`, 7, true) +
        line(`M ${r.cx + 14} ${r.cy - 10} L ${r.cx - 10} ${r.cy + 2} L ${r.cx + 14} ${r.cy + 12}`, 7, true);
    default:
      return assertNever(expression);
  }
}
