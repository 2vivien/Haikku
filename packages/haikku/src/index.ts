import { buildConfig } from '../../../features/avatar/engine/config';
import { validateAvatarOptions } from '../../../features/avatar/engine/options';
import { renderAvatarSvg } from '../../../features/avatar/engine/render';
import { createSeed } from '../../../features/avatar/engine/seed';
import type { AvatarConfig } from '../../../features/avatar/engine/types';

export type { AvatarOptions, ValidateOptionsResult } from '../../../features/avatar/engine/options';
export { validateAvatarOptions } from '../../../features/avatar/engine/options';
export { createSeed, getSeedVersion, SEED_VERSION, SEED_PREFIX } from '../../../features/avatar/engine/seed';
export { buildConfig, ensureContrast, perceptualLightness } from '../../../features/avatar/engine/config';
export { renderAvatarSvg } from '../../../features/avatar/engine/render';
export * from '../../../features/avatar/engine/types';
export { fnv1a32, mulberry32, createFieldRng, pickFrom } from '../../../features/avatar/engine/hash';
export {
  MASCOT_ACCENT_PALETTE,
  MASCOT_BG_PALETTE,
  MASCOT_SKIN_PALETTE,
} from '../../../features/avatar/engine/palettes';
export { POETIC_SEEDS, mascotVariantSeed, mascotGallery } from '../../../features/avatar/engine/mascotSeeds';
export { mascotSeedToConfig, applyCoherenceRules } from '../../../features/avatar/engine/mascot/seedToConfig';
export { renderMascotSvg, renderMascotInternal } from '../../../features/avatar/engine/mascot/render';
export { validateMascotOverrides } from '../../../features/avatar/engine/mascot/schema';
export { ANCHORS } from '../../../features/avatar/engine/mascot/anchors';
export * from '../../../features/avatar/engine/mascot/catalog';
export * from '../../../features/avatar/engine/mascot/labels';
export { createAvatarBatch, type AvatarBatchOptions } from './batch';

/** Résultat complet d'une génération d'avatar. */
export interface AvatarResult {
  readonly seed: string;
  readonly config: AvatarConfig;
  readonly svg: string;
  readonly dataUri: string;
  readonly output: string;
}

/**
 * Génère un avatar déterministe à partir d'options publiques validées.
 * @param input Options partielles (liste blanche stricte).
 * @returns Seed, configuration résolue, SVG, data URI et sortie au format demandé.
 */
export function createAvatar(input: unknown = {}): AvatarResult {
  const result = validateAvatarOptions(input);
  if (!result.ok) throw new TypeError(`Haikku: ${result.error}`);

  const { seed: providedSeed, format, ...overrides } = result.options;
  const seed = providedSeed ?? createSeed();
  const config = buildConfig(seed, overrides);
  const svg = renderAvatarSvg(config);
  const dataUri = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  const output = format === 'dataUri' ? dataUri : svg;

  return { seed, config, svg, dataUri, output };
}
