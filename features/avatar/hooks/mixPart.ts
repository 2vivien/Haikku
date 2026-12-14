import { buildConfig } from '../engine/config';
import { fnv1a32, mulberry32 } from '../engine/hash';
import type { AvatarConfig, AvatarOverrides } from '../engine/types';
import type { ForcedParts } from './avatarUrl';
import { PART_FIELDS, partSignature, type PartKey } from './partKeys';
import { SEED_WORDS } from './seedWords';

const MAX_MIX_ATTEMPTS = 32;

/** Seed lisible dérivé de l'état courant, sans Math.random, reproductible. */
function deriveSeed(seed: string, key: PartKey, attempt: number): string {
  const rng = mulberry32(fnv1a32(`${seed}\u0000${key}\u0000${attempt}`));
  rng();
  const word = SEED_WORDS[Math.floor(rng() * SEED_WORDS.length)];
  const suffix = Math.floor(rng() * 9000) + 1000;
  return `${word}-${suffix}`;
}

/**
 * Mélange ciblé par nouveau seed complet (boucle bornée).
 * `buildConfig` isole chaque champ par `createFieldRng(seed, champ)` : changer
 * un seul champ imposerait de figer les autres en surcharges. On dérive donc un
 * seed jusqu'à ce qu'au moins un champ déverrouillé de la partie change ; les
 * surcharges forcées restent appliquées et les autres champs libres suivent le
 * nouveau seed. Les candidats sont déterministes et la boucle est bornée.
 * @returns Nouveau seed, ou null si toute la partie est verrouillée.
 */
export function findMixedSeed(
  seed: string,
  key: PartKey,
  config: AvatarConfig,
  overrides: AvatarOverrides,
  forced: ForcedParts
): string | null {
  const fields = PART_FIELDS[key].filter((field) => !forced[field]);
  if (fields.length === 0) return null;
  const signature = partSignature(config, fields);

  let fallback: string | null = null;
  for (let attempt = 0; attempt < MAX_MIX_ATTEMPTS; attempt += 1) {
    const candidate = deriveSeed(seed, key, attempt);
    if (candidate === seed) continue;
    fallback ??= candidate;
    if (partSignature(buildConfig(candidate, overrides), fields) !== signature) return candidate;
  }
  return fallback;
}
