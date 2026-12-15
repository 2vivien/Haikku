import type { MascotConfig } from '../types';
import {
  BG_KINDS, COLOR_IDS, EFFECT_IDS, EYEWEAR_IDS, EXPRESSION_IDS,
  FRAMING_IDS, HEADWEAR_IDS, NECKWEAR_IDS, POSE_IDS, PROP_IDS,
  SHAPE_IDS, SKIN_IDS, TILT_VALUES,
} from './catalog';

export type MascotOverridesResult =
  | { readonly ok: true; readonly value: Partial<MascotConfig> }
  | { readonly ok: false; readonly error: string };

type FieldValue = string | number | boolean;
type FieldResult = { ok: true; value: FieldValue } | { ok: false; error: string };
type Validator = (key: string, value: unknown) => FieldResult;

const enumValidator = (allowed: readonly (string | number)[]): Validator => (key, value) =>
  typeof value === 'string' || typeof value === 'number'
    ? (allowed as readonly unknown[]).includes(value)
      ? { ok: true, value }
      : { ok: false, error: `Option mascotte « ${key} » invalide, valeurs autorisées : ${allowed.join(', ')}.` }
    : { ok: false, error: `Option mascotte « ${key} » invalide, valeurs autorisées : ${allowed.join(', ')}.` };

const boolValidator: Validator = (key, value) =>
  typeof value === 'boolean'
    ? { ok: true, value }
    : { ok: false, error: `Option mascotte « ${key} » doit être un booléen.` };

const VALIDATORS = new Map<string, Validator>([
  ['skin', enumValidator(SKIN_IDS)], ['expression', enumValidator(EXPRESSION_IDS)],
  ['pose', enumValidator(POSE_IDS)], ['tilt', enumValidator(TILT_VALUES)],
  ['neckwear', enumValidator(NECKWEAR_IDS)], ['neckColor', enumValidator(COLOR_IDS)],
  ['headwear', enumValidator(HEADWEAR_IDS)], ['eyewear', enumValidator(EYEWEAR_IDS)],
  ['prop', enumValidator(PROP_IDS)], ['effects', enumValidator(EFFECT_IDS)],
  ['bgKind', enumValidator(BG_KINDS)], ['bgColor', enumValidator(COLOR_IDS)],
  ['bgColor2', enumValidator(COLOR_IDS)], ['framing', enumValidator(FRAMING_IDS)],
  ['shape', enumValidator(SHAPE_IDS)], ['transparent', boolValidator],
]);

/** Liste blanche stricte des surcharges mascotte, sans recopie de l'entree. */
export function validateMascotOverrides(input: unknown): MascotOverridesResult {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    return { ok: false, error: 'L’option mascotte doit être un objet.' };
  }
  const raw = input as Record<string, unknown>;
  const value: Partial<MascotConfig> = {};
  for (const key of Object.keys(raw)) {
    const validator = VALIDATORS.get(key);
    if (!validator) return { ok: false, error: `Option mascotte « ${key} » inconnue.` };
    const result = validator(key, raw[key]);
    if (!result.ok) return { ok: false, error: result.error };
    Object.assign(value, { [key]: result.value });
  }
  return { ok: true, value };
}
