import { createFieldRng, pickFrom } from './hash';
import {
  ACCENT_PALETTE,
  BG_PALETTE,
  HAIR_PALETTE,
  SKIN_PALETTE,
} from './palettes';
import {
  EXPRESSIONS,
  FRAMINGS,
  GENDERS,
  GLASSES_STYLES,
  OUTFIT_STYLES,
  PORTRAIT_STYLES,
  RENDER_MODES,
  type AvatarConfig,
  type AvatarOverrides,
  type HexColor,
  type Palette,
} from './types';

const DEFAULT_AVATAR_SIZE = 256;
const MIN_CONTRAST_DELTA_L = 15;

/**
 * Calcule la clarté perceptuelle CIELAB L* (0 à 100) d'une couleur #RRGGBB.
 * @param hex Couleur hexadécimale valide.
 * @returns Clarté L* comprise entre 0 (noir) et 100 (blanc).
 */
export function perceptualLightness(hex: HexColor): number {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;

  const linearize = (channel: number): number =>
    channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;

  const luminance =
    0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);

  return luminance > 0.008856
    ? 116 * Math.cbrt(luminance) - 16
    : 903.3 * luminance;
}

/**
 * Garantit un contraste perceptuel minimal (ΔL >= 15) entre le fond et un élément clé.
 * Si l'écart est insuffisant, sélectionne la teinte la plus contrastée de la palette.
 * @param bgColor Couleur de fond résolue.
 * @param candidate Couleur candidate tirée par le PRNG.
 * @param palette Palette de repli autorisée.
 * @returns Couleur garantissant la lisibilité sur le fond.
 */
export function ensureContrast(
  bgColor: HexColor,
  candidate: HexColor,
  palette: Palette
): HexColor {
  const bgLightness = perceptualLightness(bgColor);
  if (Math.abs(bgLightness - perceptualLightness(candidate)) >= MIN_CONTRAST_DELTA_L) {
    return candidate;
  }

  let bestColor = palette[0];
  let bestDelta = -1;
  for (const item of palette) {
    const delta = Math.abs(bgLightness - perceptualLightness(item));
    if (delta > bestDelta) {
      bestDelta = delta;
      bestColor = item;
    }
  }
  return bestColor;
}

/**
 * Construit la configuration complète d'un portrait à partir d'une seed et
 * de surcharges optionnelles. Chaque champ utilise un PRNG indépendant
 * afin qu'une surcharge ne modifie jamais les autres attributs tirés.
 * @param seed Chaîne de seed déterministe.
 * @param overrides Surcharges optionnelles par attribut.
 * @returns Configuration complète prête pour le rendu SVG.
 */
export function buildConfig(
  seed: string,
  overrides: AvatarOverrides = {}
): AvatarConfig {
  const mode =
    overrides.mode ?? pickFrom(RENDER_MODES, createFieldRng(seed, 'mode'));

  const gender =
    overrides.gender ?? pickFrom(GENDERS, createFieldRng(seed, 'gender'));

  const framing =
    overrides.framing ?? pickFrom(FRAMINGS, createFieldRng(seed, 'framing'));

  const bgColor =
    overrides.bgColor ?? pickFrom(BG_PALETTE, createFieldRng(seed, 'bgColor'));

  const rawSkin =
    overrides.skinColor ?? pickFrom(SKIN_PALETTE, createFieldRng(seed, 'skinColor'));
  const skinColor = overrides.skinColor
    ? rawSkin
    : ensureContrast(bgColor, rawSkin, SKIN_PALETTE);

  const rawHair =
    overrides.hairColor ?? pickFrom(HAIR_PALETTE, createFieldRng(seed, 'hairColor'));
  const hairColor = overrides.hairColor
    ? rawHair
    : ensureContrast(bgColor, rawHair, HAIR_PALETTE);

  const rawAccent =
    overrides.accentColor ??
    pickFrom(ACCENT_PALETTE, createFieldRng(seed, 'accentColor'));
  const accentColor = overrides.accentColor
    ? rawAccent
    : ensureContrast(bgColor, rawAccent, ACCENT_PALETTE);

  const style =
    overrides.style ?? pickFrom(PORTRAIT_STYLES, createFieldRng(seed, 'style'));

  const expression =
    overrides.expression ??
    pickFrom(EXPRESSIONS, createFieldRng(seed, 'expression'));

  const glasses =
    overrides.glasses ??
    pickFrom(GLASSES_STYLES, createFieldRng(seed, 'glasses'));

  const outfit =
    overrides.outfit ??
    pickFrom(OUTFIT_STYLES, createFieldRng(seed, 'outfit'));

  const size = overrides.size ?? DEFAULT_AVATAR_SIZE;

  return {
    mode,
    gender,
    framing,
    bgColor,
    skinColor,
    hairColor,
    accentColor,
    style,
    expression,
    glasses,
    outfit,
    size,
  };
}
