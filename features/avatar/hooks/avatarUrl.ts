import type { AvatarOverrides } from '../engine/types';

/** Drapeaux indiquant quelles parties sont forcées manuellement par l'utilisateur. */
export interface ForcedParts {
  readonly mode: boolean;
  readonly gender: boolean;
  readonly framing: boolean;
  readonly bgColor: boolean;
  readonly skinColor: boolean;
  readonly hairColor: boolean;
  readonly accentColor: boolean;
  readonly style: boolean;
  readonly expression: boolean;
  readonly glasses: boolean;
  readonly outfit: boolean;
  readonly category: boolean;
}

/**
 * Convertit une chaîne SVG autonome en Data URI sûre pour une balise <img>.
 * @param svg Chaîne SVG générée par le moteur.
 * @returns Data URI encodée UTF-8.
 */
export function svgToDataUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

/**
 * Construit le chemin relatif `/api/avatar?...` avec la seed et les surcharges actives.
 * @param seed Seed courante (1 à 64 caractères).
 * @param overrides Surcharges manuelles actives.
 * @param forced Drapeaux de forçage par partie.
 * @param size Taille de sortie en pixels.
 * @param format Format optionnel ('svg' ou 'png').
 */
export function buildAvatarApiPath(
  seed: string,
  overrides: AvatarOverrides,
  forced: ForcedParts,
  size: number,
  format?: 'svg' | 'png'
): string {
  const params = new URLSearchParams();
  const safeSeed = seed.trim().slice(0, 64) || 'mascotte';
  params.set('seed', safeSeed);

  if (size !== 256) params.set('size', String(size));
  if (format === 'png') params.set('format', 'png');
  if (forced.mode && overrides.mode) params.set('mode', overrides.mode);
  if (forced.gender && overrides.gender) params.set('gender', overrides.gender);
  if (forced.framing && overrides.framing) params.set('framing', overrides.framing);
  if (forced.bgColor && overrides.bgColor) params.set('bg', overrides.bgColor.slice(1));
  if (forced.skinColor && overrides.skinColor) params.set('skin', overrides.skinColor.slice(1));
  if (forced.hairColor && overrides.hairColor) params.set('hair', overrides.hairColor.slice(1));
  if (forced.accentColor && overrides.accentColor) params.set('accent', overrides.accentColor.slice(1));
  if (forced.style && overrides.style) params.set('style', overrides.style);
  if (forced.expression && overrides.expression) params.set('expression', overrides.expression);
  if (forced.glasses && overrides.glasses) params.set('glasses', overrides.glasses);
  if (forced.outfit && overrides.outfit) params.set('outfit', overrides.outfit);
  if (forced.category && overrides.category) params.set('category', overrides.category);

  return `/api/avatar?${params.toString()}`;
}

/** Déclenche le téléchargement navigateur d'un Blob sous un nom de fichier donné. */
export function saveBlobAsFile(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
