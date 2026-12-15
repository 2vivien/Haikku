import { ANCHORS } from './anchors';
import { attr } from './svg-utils';
import type { MascotRenderOptions } from './types';

/** Resultat de la decoupe finale : definitions et attribut du groupe englobant. */
export interface ShapeClip {
  defs: string;
  clipAttr: Record<string, string>;
}

/** Construit le clipPath `circle` ou `rounded` sur le viewBox courant. */
export function buildShapeClip(options: MascotRenderOptions, prefix: string): ShapeClip {
  if (options.shape === 'square') return { defs: '', clipAttr: {} };
  const bounds = options.framing === 'bust' ? ANCHORS.bustBounds : ANCHORS.fullBounds;
  const clipId = `${prefix}_shape_clip`;

  if (options.shape === 'circle') {
    const r = bounds.width / 2;
    const cx = bounds.x + r;
    const cy = bounds.y + bounds.height / 2;
    return {
      defs: `<defs><clipPath ${attr({ id: clipId })}><circle ${attr({ cx, cy, r })} /></clipPath></defs>`,
      clipAttr: { 'clip-path': `url(#${clipId})` },
    };
  }

  const rx = Math.round(bounds.width * 0.18);
  return {
    defs: `<defs><clipPath ${attr({ id: clipId })}><rect ${attr({
      x: bounds.x, y: bounds.y, width: bounds.width, height: bounds.height, rx,
    })} /></clipPath></defs>`,
    clipAttr: { 'clip-path': `url(#${clipId})` },
  };
}
