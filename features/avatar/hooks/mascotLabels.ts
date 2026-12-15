import { FRAMING_IDS, SHAPE_IDS } from '../engine/mascot/catalog';

export {
  BG_KIND_LABELS, COLOR_LABELS, EFFECT_LABELS, EXPRESSION_LABELS, EYEWEAR_LABELS,
  HEADWEAR_LABELS, NECKWEAR_LABELS, POSE_LABELS, PROP_LABELS, SKIN_LABELS, TILT_LABELS,
} from '../engine/mascot/labels';

/** Onglets du studio, libellés exacts du dépôt mère. */
export const MASCOT_TABS = [
  { id: 'corps', label: 'Corps' },
  { id: 'visage', label: 'Visage' },
  { id: 'pose', label: 'Pose' },
  { id: 'tenue', label: 'Tenue' },
  { id: 'tete', label: 'Tête' },
  { id: 'accessoires', label: 'Accessoires' },
  { id: 'fond', label: 'Fond' },
] as const;

export type MascotTabId = (typeof MASCOT_TABS)[number]['id'];

export const SHAPE_LABELS: Record<(typeof SHAPE_IDS)[number], string> = {
  square: 'Carré', rounded: 'Arrondi', circle: 'Cercle',
};

export const FRAMING_LABELS: Record<(typeof FRAMING_IDS)[number], string> = {
  full: 'Complet', bust: 'Buste',
};
