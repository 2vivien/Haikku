import { renderMascotSvg } from './mascot/render';
import { renderBackdrop } from './parts/backdrop';
import { renderEars } from './parts/ears';
import { renderEyes } from './parts/eyes';
import { renderGlasses } from './parts/glasses';
import { renderHairBack, renderHairFront } from './parts/hair';
import { renderHead } from './parts/head';
import { renderHeadwear } from './parts/headwear';
import { renderMouth } from './parts/mouth';
import { renderOutfit } from './parts/outfit';
import { renderThreeDDefs } from './parts/threeDDefs';
import { renderThreeDEyes } from './parts/threeDEyes';
import { renderThreeDEars, renderThreeDHead } from './parts/threeDFace';
import { renderThreeDMouth } from './parts/threeDMouth';
import type { AvatarConfig } from './types';

const VIEWBOX_SIZE = 200;

/**
 * Assemble le portrait (2D anime ou 2D effet 3D, tête seule ou avec vêtement)
 * sous forme de chaîne SVG autonome sans polices, filtres ni images externes.
 * @param config Configuration complète et validée de l'avatar.
 * @returns Chaîne XML/SVG complète prête à être servie ou convertie en PNG.
 */
export function renderAvatarSvg(config: AvatarConfig): string {
  if (config.category === 'mascotte') return renderMascotSvg(config);
  const is3d = config.mode === '3d';
  const defs = `<defs><clipPath id="c"><circle cx="100" cy="100" r="100"/></clipPath>${is3d ? renderThreeDDefs(config) : ''}</defs>`;
  const backdrop = renderBackdrop(config);
  const isHeadOnly = config.framing === 'tete';
  const hairInHead = isHeadOnly || config.style !== 'bonnet-long';
  const hairBack = renderHairBack(config);
  const outfit = isHeadOnly ? '' : renderOutfit(config);

  const headParts =
    (hairInHead ? hairBack : '') +
    (is3d ? renderThreeDEars(config) : renderEars(config)) +
    (is3d ? renderThreeDHead(config) : renderHead(config)) +
    (is3d ? renderThreeDEyes(config) : renderEyes(config)) +
    (is3d ? renderThreeDMouth(config) : renderMouth(config)) +
    renderHairFront(config) +
    renderHeadwear(config) +
    renderGlasses(config);

  const headTransform = isHeadOnly
    ? 'translate(100 104) scale(1.04) translate(-100 -94)'
    : 'translate(100 84) scale(0.9) translate(-100 -94)';
  const headGroup = `<g transform="${headTransform}">${headParts}</g>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}" width="${config.size}" height="${config.size}" role="img" aria-label="Portrait">${defs}<g clip-path="url(#c)" stroke-linecap="round" stroke-linejoin="round">${backdrop}${hairInHead ? '' : hairBack}${outfit}${headGroup}</g></svg>`;
}
