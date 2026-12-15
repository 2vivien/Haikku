import {
  BG_KINDS, COLOR_IDS, EFFECT_IDS, EXPRESSION_IDS, EYEWEAR_IDS,
  FRAMING_IDS, HEADWEAR_IDS, NECKWEAR_IDS, POSE_IDS, PROP_IDS,
  SHAPE_IDS, SKIN_IDS, TILT_VALUES,
} from '../engine/mascot/catalog';
import type { MascotConfig } from '../engine/types';
import {
  BG_KIND_LABELS, COLOR_LABELS, EFFECT_LABELS, EXPRESSION_LABELS, EYEWEAR_LABELS,
  FRAMING_LABELS, HEADWEAR_LABELS, NECKWEAR_LABELS, POSE_LABELS, PROP_LABELS,
  SHAPE_LABELS, SKIN_LABELS, TILT_LABELS, type MascotTabId,
} from './mascotLabels';
import type { MascotSlot } from './mascotState';

export interface MascotOption<T extends string | number> {
  readonly value: T;
  readonly label: string;
}

export interface MascotOptionValues {
  readonly size: number;
  readonly framing: MascotConfig['framing'];
  readonly shape: MascotConfig['shape'];
  readonly transparent: boolean;
}

export type MascotOptionKey = keyof MascotOptionValues;

function opts<T extends string | number>(
  ids: readonly T[],
  labels: Record<T, string>
): readonly MascotOption<T>[] {
  return ids.map((value) => ({ value, label: labels[value] }));
}

export const SKIN_OPTS = opts(SKIN_IDS, SKIN_LABELS);
export const EXPRESSION_OPTS = opts(EXPRESSION_IDS, EXPRESSION_LABELS);
export const POSE_OPTS = opts(POSE_IDS, POSE_LABELS);
export const TILT_OPTS = opts(TILT_VALUES, TILT_LABELS);
export const NECKWEAR_OPTS = opts(NECKWEAR_IDS, NECKWEAR_LABELS);
export const HEADWEAR_OPTS = opts(HEADWEAR_IDS, HEADWEAR_LABELS);
export const EYEWEAR_OPTS = opts(EYEWEAR_IDS, EYEWEAR_LABELS);
export const PROP_OPTS = opts(PROP_IDS, PROP_LABELS);
export const EFFECT_OPTS = opts(EFFECT_IDS, EFFECT_LABELS);
export const BG_KIND_OPTS = opts(BG_KINDS, BG_KIND_LABELS);
export const COLOR_OPTS = opts(COLOR_IDS, COLOR_LABELS);
export const SHAPE_OPTS = opts(SHAPE_IDS, SHAPE_LABELS);
export const MASCOT_FRAMING_OPTS = opts(FRAMING_IDS, FRAMING_LABELS);

/** Slots verrouillables regroupés par onglet, comme dans le dépôt mère. */
export const MASCOT_TAB_SLOTS: Readonly<Record<MascotTabId, readonly MascotSlot[]>> = {
  corps: ['skin'],
  visage: ['expression', 'tilt'],
  pose: ['pose'],
  tenue: ['neckwear', 'neckColor'],
  tete: ['headwear', 'eyewear'],
  accessoires: ['prop', 'effects'],
  fond: ['bgKind', 'bgColor', 'bgColor2'],
};

export { MASCOT_TABS, type MascotTabId } from './mascotLabels';
