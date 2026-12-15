import type { AvatarConfig } from '../engine/types';
import type { ForcedParts } from './avatarUrl';

/** Champ du portrait pouvant être tiré à partir de la seed. */
export type PartField = keyof ForcedParts;

/** Une partie fine (un champ) ou un groupe de champs mélangeables ensemble. */
export type PartKey = PartField | 'rendu' | 'visage' | 'cheveux' | 'accessoires' | 'couleurs' | 'tenue';

/** Champs résolus concernés par chaque partie (une partie peut en couvrir plusieurs). */
export const PART_FIELDS: Readonly<Record<PartKey, readonly PartField[]>> = {
  mode: ['mode'],
  framing: ['framing'],
  gender: ['gender'],
  expression: ['expression'],
  style: ['style'],
  glasses: ['glasses'],
  outfit: ['outfit'],
  bgColor: ['bgColor'],
  skinColor: ['skinColor'],
  hairColor: ['hairColor'],
  accentColor: ['accentColor'],
  category: ['category'],
  rendu: ['mode', 'framing'],
  visage: ['gender', 'style', 'expression', 'glasses'],
  cheveux: ['style', 'hairColor'],
  accessoires: ['glasses'],
  couleurs: ['bgColor', 'skinColor', 'hairColor', 'accentColor'],
  tenue: ['outfit'],
};

/** Signature comparable des seuls champs d'une partie dans une configuration résolue. */
export function partSignature(config: AvatarConfig, fields: readonly PartField[]): string {
  return fields.map((field) => String(config[field])).join('|');
}
