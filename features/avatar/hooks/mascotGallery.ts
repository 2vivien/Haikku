import { buildConfig } from '../engine/config';
import { mascotVariantSeed } from '../engine/mascotSeeds';
import { renderAvatarSvg } from '../engine/render';
import { svgToDataUri } from './avatarUrl';

/** Les 24 graines poétiques demandées, dans l'ordre de la galerie. */
export const MASCOT_SEEDS = [
  'brise-calme', 'lune-pur', 'cerisier-radieux', 'nuage-fluide',
  'feuille-serein', 'onde-sage', 'pluie-lointain', 'etoile-ambre',
  'matin-frais', 'bambou-secret', 'riviere-neuf', 'neige-dore',
  'ombre-libre', 'fleur-profond', 'vent-clair', 'source-tendre',
  'colline-joyeux', 'eclat-tranquille', 'aube-vif', 'mousse-subtil',
  'galet-lent', 'pivoine-leger', 'lotus-paisible', 'horizon-doux',
] as const;

export interface MascotPreview {
  readonly seed: string;
  readonly dataUri: string;
}

/** Galerie autonome des graines poétiques, sans identifiant de groupe. */
export interface MascotGalleryData {
  readonly title: string;
  readonly items: readonly MascotPreview[];
}

const TITLE = 'Galerie haïku - 24 graines poétiques';

/** Rend les 24 vignettes de la génération demandée. */
export function buildMascotGroup(seeds: readonly string[], generation: number): MascotGalleryData {
  return {
    title: TITLE,
    items: seeds.map((base) => {
      const seed = mascotVariantSeed(base, generation);
      const svg = renderAvatarSvg(buildConfig(seed, { category: 'mascotte', size: 96 }));
      return { seed, dataUri: svgToDataUri(svg) };
    }),
  };
}
