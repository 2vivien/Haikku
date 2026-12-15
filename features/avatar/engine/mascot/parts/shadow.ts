import { ANCHORS } from '../anchors';
import { STATIC_COLORS } from '../catalog';
import { attr } from '../svg-utils';
import type { PartContext } from '../types';
export function renderShadow(ctx: PartContext): string {
  if (ctx.options.framing === 'bust') return '';
  const { cx, cy, rx, ry } = ANCHORS.groundShadow;
  return `<ellipse ${attr({
    cx,
    cy,
    rx,
    ry,
    fill: STATIC_COLORS.groundShadow,
    opacity: '0.85',
  })} />`;
}
