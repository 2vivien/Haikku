import type { AvatarConfig, MascotConfig } from '../types';
import { ANCHORS } from './anchors';
import { LAYER_ORDER } from './catalog';
import {
  renderArms, renderBackground, renderBody, renderBrows, renderCheeks,
  renderEars, renderEffects, renderEyes, renderEyewear, renderHead,
  renderHeadwear, renderLegs, renderMouth, renderNeckwear, renderProps, renderShadow,
} from './parts';
import { mascotSeedToConfig } from './seedToConfig';
import { buildShapeClip } from './shapeClip';
import { attr, g, hashConfigShort } from './svg-utils';
import type { MascotAvatarConfig, MascotRenderOptions, PartContext } from './types';

const HEAD_LAYERS = [
  'head-base', 'ears', 'cheeks', 'brows', 'eyes', 'mouth', 'eyewear', 'headwear',
] as const;

/** Convertit la configuration plate publique en configuration interne du depot mere. */
function toInternalConfig(m: MascotConfig): MascotAvatarConfig {
  return {
    v: 1, skin: m.skin, expression: m.expression, pose: m.pose, tilt: m.tilt,
    neckwear: m.neckwear, neckColor: m.neckColor, headwear: m.headwear,
    eyewear: m.eyewear, prop: m.prop, effects: m.effects,
    bg: { kind: m.bgKind, color: m.bgColor, color2: m.bgColor2 },
  };
}

/** Assemble les 17 couches du catalogue (plus le groupe de decoupe) en SVG autonome. */
export function renderMascotInternal(config: MascotAvatarConfig, options: MascotRenderOptions): string {
  const prefix = hashConfigShort(config, options);
  const ctx: PartContext = { config, options, prefix };
  const viewBox = options.framing === 'bust' ? ANCHORS.viewBoxBust : ANCHORS.viewBoxFull;
  const arms = renderArms(ctx);
  const headTilt = config.tilt !== 0
    ? { transform: `rotate(${config.tilt} ${ANCHORS.head.pivotX} ${ANCHORS.head.pivotY})` }
    : {};

  const parts: Record<(typeof LAYER_ORDER)[number], string> = {
    background: renderBackground(ctx), shadow: renderShadow(ctx), 'arms-back': arms.back,
    legs: renderLegs(ctx), body: renderBody(ctx), neckwear: renderNeckwear(ctx),
    'arms-front': arms.front, 'head-base': renderHead(ctx), ears: renderEars(ctx),
    cheeks: renderCheeks(ctx), brows: renderBrows(ctx), eyes: renderEyes(ctx),
    mouth: renderMouth(ctx), eyewear: renderEyewear(ctx), headwear: renderHeadwear(ctx),
    props: renderProps(ctx), effects: renderEffects(ctx),
  };
  const headContent = HEAD_LAYERS.map((layer) => parts[layer]).join('');

  let allLayers = '';
  for (const layer of LAYER_ORDER) {
    if (layer === 'head-base') allLayers += g(headContent, headTilt);
    if ((HEAD_LAYERS as readonly string[]).includes(layer)) continue;
    allLayers += parts[layer];
  }

  const { defs, clipAttr } = buildShapeClip(options, prefix);
  const body = Object.keys(clipAttr).length > 0 ? g(allLayers, clipAttr) : allLayers;
  return `<svg ${attr({
    xmlns: 'http://www.w3.org/2000/svg', viewBox, width: options.size, height: options.size,
    role: 'img', 'aria-label': `Avatar mascotte, expression ${config.expression}`,
  })}>${defs}${body}</svg>`;
}

/** Point d'entree du moteur Haikku pour la categorie mascotte. */
export function renderMascotSvg(config: AvatarConfig): string {
  const mascot = config.mascot ?? mascotSeedToConfig('default');
  return renderMascotInternal(toInternalConfig(mascot), {
    size: config.size, framing: mascot.framing, shape: mascot.shape,
    transparent: mascot.transparent,
  });
}
