import { validateMascotOverrides } from './mascot/schema';
import { EXPRESSIONS, FRAMINGS, GENDERS, GLASSES_STYLES, HAIR_STYLES, OUTFIT_STYLES, RENDER_MODES, AVATAR_CATEGORIES } from './types';
import type { AvatarCategory, Expression, Framing, Gender, GlassesStyle, HairStyle, HexColor, MascotConfig, OutfitStyle, RenderMode } from './types';
import { MAX_AVATAR_SIZE, MAX_SEED_LENGTH, MIN_AVATAR_SIZE, normalizeHexColor } from './validate';

/** Options publiques de génération d'avatar, toutes optionnelles. */
export interface AvatarOptions {
  readonly seed?: string;
  readonly size?: number;
  readonly format?: 'svg' | 'dataUri';
  readonly mode?: RenderMode;
  readonly gender?: Gender;
  readonly framing?: Framing;
  readonly style?: HairStyle;
  readonly expression?: Expression;
  readonly glasses?: GlassesStyle;
  readonly outfit?: OutfitStyle;
  readonly bgColor?: HexColor;
  readonly skinColor?: HexColor;
  readonly hairColor?: HexColor;
  readonly accentColor?: HexColor;
  readonly category?: AvatarCategory;
  readonly mascot?: Partial<MascotConfig>;
}

/** Résultat d'une validation d'options publiques. */
export type ValidateOptionsResult =
  | { readonly ok: true; readonly options: AvatarOptions }
  | { readonly ok: false; readonly error: string };

type FieldValue = string | number | boolean | Partial<MascotConfig>;
type FieldResult = { readonly ok: true; readonly value: FieldValue } | { readonly ok: false; readonly error: string };
type FieldValidator = (key: string, value: unknown) => FieldResult;

const ok = (value: FieldValue): FieldResult => ({ ok: true, value });
const err = (error: string): FieldResult => ({ ok: false, error });
const invalid = (key: string, allowed: readonly string[]): FieldResult =>
  err(`Option « ${key} » invalide, valeurs autorisées : ${allowed.join(', ')}.`);
const enumValidator = (allowed: readonly string[]): FieldValidator => (key, value) =>
  typeof value === 'string' && allowed.includes(value) ? ok(value) : invalid(key, allowed);
const colorValidator: FieldValidator = (key, value) => {
  const color = typeof value === 'string' ? normalizeHexColor(value) : null;
  return color ? ok(color) : err(`Option « ${key} » doit être un hexadécimal RRGGBB valide.`);
};
const sizeValidator: FieldValidator = (key, value) =>
  typeof value === 'number' && Number.isInteger(value) &&
  value >= MIN_AVATAR_SIZE && value <= MAX_AVATAR_SIZE
    ? ok(value)
    : err(`Option « ${key} » doit être un entier entre ${MIN_AVATAR_SIZE} et ${MAX_AVATAR_SIZE}.`);
const seedValidator: FieldValidator = (key, value) =>
  typeof value === 'string' && value.length > 0 && value.length <= MAX_SEED_LENGTH
    ? ok(value)
    : err(`Option « ${key} » doit contenir entre 1 et ${MAX_SEED_LENGTH} caractères.`);
const mascotValidator: FieldValidator = (_key, value) => {
  const result = validateMascotOverrides(value);
  return result.ok ? ok(result.value) : err(result.error);
};

/** `dataUri` est propre à l'API publique ; `png` reste réservé à la route HTTP. */
const PUBLIC_FORMATS = ['svg', 'dataUri'] as const;
const VALIDATORS = new Map<string, FieldValidator>([
  ['seed', seedValidator], ['size', sizeValidator], ['format', enumValidator(PUBLIC_FORMATS)],
  ['mode', enumValidator(RENDER_MODES)], ['gender', enumValidator(GENDERS)],
  ['framing', enumValidator(FRAMINGS)], ['style', enumValidator(HAIR_STYLES)],
  ['expression', enumValidator(EXPRESSIONS)], ['glasses', enumValidator(GLASSES_STYLES)],
  ['outfit', enumValidator(OUTFIT_STYLES)], ['bgColor', colorValidator],
  ['skinColor', colorValidator], ['hairColor', colorValidator], ['accentColor', colorValidator],
  ['category', enumValidator(AVATAR_CATEGORIES)], ['mascot', mascotValidator],
]);

/** Valide à l'exécution les options publiques (liste blanche stricte, sans spread de l'entrée). */
export function validateAvatarOptions(input: unknown): ValidateOptionsResult {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    return { ok: false, error: 'Les options doivent être un objet.' };
  }
  const raw = input as Record<string, unknown>;
  const options: AvatarOptions = {};
  for (const key of Object.keys(raw)) {
    const validator = VALIDATORS.get(key);
    if (!validator) return { ok: false, error: `Option « ${key} » inconnue.` };
    const result = validator(key, raw[key]);
    if (!result.ok) return { ok: false, error: result.error };
    Object.assign(options, { [key]: result.value });
  }
  return { ok: true, options };
}
