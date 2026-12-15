/** Point d'entree du port mascotte du depot mere. */
export { ANCHORS } from './anchors';
export * from './catalog';
export * from './labels';
export { mascotSeedToConfig, applyCoherenceRules } from './seedToConfig';
export { renderMascotSvg, renderMascotInternal } from './render';
export { validateMascotOverrides } from './schema';
export * from './prng';
export type * from './types';
