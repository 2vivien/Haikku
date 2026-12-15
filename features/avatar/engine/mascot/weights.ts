import type { WeightedItem } from './prng';
import type { BgKind, EffectId, ExpressionId, EyewearId, HeadwearId, NeckwearId, PropId, SkinId, TiltValue } from './types';

export const SKIN_WEIGHTS: readonly WeightedItem<SkinId>[] = [
  { item: 'mangue', weight: 35 }, { item: 'citron', weight: 10 },
  { item: 'menthe', weight: 9 }, { item: 'ciel', weight: 10 },
  { item: 'rose', weight: 9 }, { item: 'lavande', weight: 9 },
  { item: 'cacao', weight: 9 }, { item: 'neige', weight: 9 },
];

export const EXPRESSION_WEIGHTS: readonly WeightedItem<ExpressionId>[] = [
  { item: 'joyeux', weight: 22 }, { item: 'content', weight: 22 },
  { item: 'confiant', weight: 22 }, { item: 'cool', weight: 14 },
  { item: 'wow', weight: 12 }, { item: 'fache', weight: 8 },
];

export const TILT_WEIGHTS: readonly WeightedItem<TiltValue>[] = [
  { item: -8, weight: 10 }, { item: -4, weight: 20 }, { item: 0, weight: 40 },
  { item: 4, weight: 20 }, { item: 8, weight: 10 },
];

export const NECKWEAR_WEIGHTS: readonly WeightedItem<NeckwearId>[] = [
  { item: 'cravate', weight: 70 }, { item: 'noeud', weight: 12 },
  { item: 'echarpe', weight: 12 }, { item: 'aucun', weight: 6 },
];

export const HEADWEAR_WEIGHTS: readonly WeightedItem<HeadwearId>[] = [
  { item: 'aucun', weight: 60 }, { item: 'casquette', weight: 8 },
  { item: 'bonnet', weight: 8 }, { item: 'paille', weight: 8 },
  { item: 'couronne', weight: 8 }, { item: 'casque-audio', weight: 8 },
];

export const EYEWEAR_WEIGHTS: readonly WeightedItem<EyewearId>[] = [
  { item: 'aucun', weight: 60 }, { item: 'rondes', weight: 14 },
  { item: 'soleil', weight: 13 }, { item: 'monocle', weight: 13 },
];

export const PROP_WEIGHTS: readonly WeightedItem<PropId>[] = [
  { item: 'aucun', weight: 60 }, { item: 'etoile', weight: 14 },
  { item: 'coeur', weight: 13 }, { item: 'drapeau', weight: 13 },
];

export const EFFECT_WEIGHTS: readonly WeightedItem<EffectId>[] = [
  { item: 'auto', weight: 70 }, { item: 'aucun', weight: 10 },
  { item: 'etincelles', weight: 8 }, { item: 'vapeur', weight: 4 },
  { item: 'joie', weight: 8 },
];

export const BG_KIND_WEIGHTS: readonly WeightedItem<BgKind>[] = [
  { item: 'solid', weight: 40 }, { item: 'gradient', weight: 30 },
  { item: 'rays', weight: 15 }, { item: 'dots', weight: 15 },
];
