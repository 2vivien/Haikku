import { fnv1a32 } from './hash';

/** Les 24 graines poétiques figées de la galerie mascotte. */
export const POETIC_SEEDS = [
  'brise-calme', 'lune-pur', 'cerisier-radieux', 'nuage-fluide',
  'feuille-serein', 'onde-sage', 'pluie-lointain', 'etoile-ambre',
  'matin-frais', 'bambou-secret', 'riviere-neuf', 'neige-dore',
  'ombre-libre', 'fleur-profond', 'vent-clair', 'source-tendre',
  'colline-joyeux', 'eclat-tranquille', 'aube-vif', 'mousse-subtil',
  'galet-lent', 'pivoine-leger', 'lotus-paisible', 'horizon-doux',
] as const;

/**
 * Dérive une variante reproductible d'une graine poétique pour une génération.
 * @param base Graine poétique de départ.
 * @param generation Index de génération, 0 retournant la graine de base.
 * @returns Seed déterministe de 64 caractères maximum.
 */
export function mascotVariantSeed(base: string, generation: number): string {
  if (generation === 0) return base;
  return fnv1a32(`${base}\0mascotte\0${generation}`).toString(36);
}

/**
 * Produit la galerie de 24 graines pour une génération donnée.
 * La génération 0 rend les graines de base, les suivantes leurs variantes.
 * @param generation Index de génération (>= 0).
 * @returns Les 24 seeds de la galerie, déterministes et reproductibles.
 */
export function mascotGallery(generation = 0): readonly string[] {
  return POETIC_SEEDS.map((base) => mascotVariantSeed(base, generation));
}
