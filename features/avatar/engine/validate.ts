import {
  EXPRESSIONS,
  FRAMINGS,
  GENDERS,
  GLASSES_STYLES,
  OUTFIT_STYLES,
  OUTPUT_FORMATS,
  PORTRAIT_STYLES,
  RENDER_MODES,
  type AvatarOverrides,
  type Expression,
  type Framing,
  type Gender,
  type GlassesStyle,
  type HexColor,
  type OutfitStyle,
  type OutputFormat,
  type PortraitStyle,
  type RenderMode,
} from './types';

const HEX_COLOR_PATTERN = /^#?[0-9a-fA-F]{6}$/;
const INTEGER_PATTERN = /^-?\d+$/;

export const MIN_AVATAR_SIZE = 16;
export const MAX_AVATAR_SIZE = 1024;
export const DEFAULT_AVATAR_SIZE = 256;
export const MAX_SEED_LENGTH = 64;

/** Paramètres validés et prêts pour la génération d'avatar. */
export interface ValidatedAvatarQuery {
  readonly seed: string;
  readonly hasExplicitSeed: boolean;
  readonly size: number;
  readonly format: OutputFormat;
  readonly overrides: AvatarOverrides;
}

/** Résultat d'une validation de requête API. */
export type ValidationResult =
  | { readonly ok: true; readonly data: ValidatedAvatarQuery }
  | { readonly ok: false; readonly error: string };

/**
 * Normalise une couleur hexadécimale (#RRGGBB ou RRGGBB) ou retourne null.
 * @param value Chaîne brute issue de la requête.
 * @returns Couleur normalisée en #RRGGBB majuscules ou null si invalide.
 */
export function normalizeHexColor(value: string): HexColor | null {
  if (!HEX_COLOR_PATTERN.test(value)) {
    return null;
  }
  const clean = value.startsWith('#') ? value.slice(1) : value;
  return `#${clean.toUpperCase()}` as HexColor;
}

function generateEphemeralSeed(): string {
  if (typeof globalThis.crypto?.randomUUID === 'function') {
    return globalThis.crypto.randomUUID().slice(0, 16);
  }
  return `anon-${Date.now().toString(36)}`;
}

function parseIntStrict(raw: string): number | null {
  if (!INTEGER_PATTERN.test(raw)) {
    return null;
  }
  return Number.parseInt(raw, 10);
}

function isOneOf<T extends string | number>(
  allowed: readonly T[],
  value: string | number
): value is T {
  return (allowed as readonly (string | number)[]).includes(value);
}

function parseColorParam(
  params: URLSearchParams,
  key: string
): { readonly ok: true; readonly value?: HexColor } | { readonly ok: false; readonly error: string } {
  const raw = params.get(key);
  if (raw === null) return { ok: true };
  const normalized = normalizeHexColor(raw);
  if (!normalized) {
    return { ok: false, error: `Le paramètre ${key} doit être un hexadécimal RRGGBB valide.` };
  }
  return { ok: true, value: normalized };
}

/**
 * Valide strictement les paramètres d'entrée de l'API avatar par liste blanche.
 * Aucun objet d'entrée brut n'est recopié par spread.
 * @param params Paramètres URLSearchParams de la requête HTTP.
 * @returns Objet typé validé ou message d'erreur explicite.
 */
export function validateAvatarParams(params: URLSearchParams): ValidationResult {
  const rawSeed = params.get('seed');
  let seed: string;
  let hasExplicitSeed = false;

  if (rawSeed !== null) {
    if (rawSeed.length < 1 || rawSeed.length > MAX_SEED_LENGTH) {
      return {
        ok: false,
        error: `Le paramètre seed doit contenir entre 1 et ${MAX_SEED_LENGTH} caractères.`,
      };
    }
    seed = rawSeed;
    hasExplicitSeed = true;
  } else {
    seed = generateEphemeralSeed();
  }

  let size = DEFAULT_AVATAR_SIZE;
  const rawSize = params.get('size');
  if (rawSize !== null) {
    const parsedSize = parseIntStrict(rawSize);
    if (parsedSize === null || parsedSize < MIN_AVATAR_SIZE || parsedSize > MAX_AVATAR_SIZE) {
      return {
        ok: false,
        error: `Le paramètre size doit être un entier entre ${MIN_AVATAR_SIZE} et ${MAX_AVATAR_SIZE}.`,
      };
    }
    size = parsedSize;
  }

  let format: OutputFormat = 'svg';
  const rawFormat = params.get('format');
  if (rawFormat !== null) {
    if (!isOneOf(OUTPUT_FORMATS, rawFormat)) {
      return { ok: false, error: "Le paramètre format doit valoir 'svg' ou 'png'." };
    }
    format = rawFormat;
  }

  let mode: RenderMode | undefined;
  const rawMode = params.get('mode');
  if (rawMode !== null) {
    if (!isOneOf(RENDER_MODES, rawMode)) {
      return { ok: false, error: "Le paramètre mode doit valoir 'anime' ou '3d'." };
    }
    mode = rawMode;
  }

  let gender: Gender | undefined;
  const rawGender = params.get('gender');
  if (rawGender !== null) {
    if (!isOneOf(GENDERS, rawGender)) {
      return { ok: false, error: "Le paramètre gender doit valoir 'homme' ou 'femme'." };
    }
    gender = rawGender;
  }

  let framing: Framing | undefined;
  const rawFraming = params.get('framing');
  if (rawFraming !== null) {
    if (!isOneOf(FRAMINGS, rawFraming)) {
      return { ok: false, error: "Le paramètre framing doit valoir 'tete' ou 'buste'." };
    }
    framing = rawFraming;
  }

  const bgRes = parseColorParam(params, 'bg');
  if (!bgRes.ok) return bgRes;
  const skinRes = parseColorParam(params, 'skin');
  if (!skinRes.ok) return skinRes;
  const hairRes = parseColorParam(params, 'hair');
  if (!hairRes.ok) return hairRes;
  const accentRes = parseColorParam(params, 'accent');
  if (!accentRes.ok) return accentRes;

  let style: PortraitStyle | undefined;
  const rawStyle = params.get('style');
  if (rawStyle !== null) {
    if (!isOneOf(PORTRAIT_STYLES, rawStyle)) {
      return { ok: false, error: 'Style de coiffure non autorisé.' };
    }
    style = rawStyle;
  }

  let expression: Expression | undefined;
  const rawExpr = params.get('expression');
  if (rawExpr !== null) {
    if (!isOneOf(EXPRESSIONS, rawExpr)) {
      return { ok: false, error: 'Expression non autorisée.' };
    }
    expression = rawExpr;
  }

  let glasses: GlassesStyle | undefined;
  const rawGlasses = params.get('glasses');
  if (rawGlasses !== null) {
    if (!isOneOf(GLASSES_STYLES, rawGlasses)) {
      return { ok: false, error: 'Style de lunettes non autorisé.' };
    }
    glasses = rawGlasses;
  }

  let outfit: OutfitStyle | undefined;
  const rawOutfit = params.get('outfit');
  if (rawOutfit !== null) {
    if (!isOneOf(OUTFIT_STYLES, rawOutfit)) {
      return { ok: false, error: 'Style de tenue non autorisé.' };
    }
    outfit = rawOutfit;
  }

  return {
    ok: true,
    data: {
      seed,
      hasExplicitSeed,
      size,
      format,
      overrides: {
        mode,
        gender,
        framing,
        bgColor: bgRes.value,
        skinColor: skinRes.value,
        hairColor: hairRes.value,
        accentColor: accentRes.value,
        style,
        expression,
        glasses,
        outfit,
        size,
      },
    },
  };
}
