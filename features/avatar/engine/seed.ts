/**
 * Seeds versionnés du moteur d'avatar.
 *
 * Le préfixe `v1-` est une métadonnée de version : il n'est ni consommé ni
 * modifié par `buildConfig`, qui traite la seed comme une chaîne opaque.
 * Les seeds historiques non préfixées restent rattachées à la version 1,
 * ce qui garantit la compatibilité ascendante des avatars déjà générés.
 */

/** Version courante du format de seed. */
export const SEED_VERSION = 1;

/** Préfixe portant la version d'une seed nouvellement créée. */
export const SEED_PREFIX = 'v1-';

/**
 * Crée une seed éphémère préfixée par sa version.
 * Utilise un UUID tronqué à 16 caractères quand l'environnement le fournit,
 * sinon un repli déterministe dérivé de `Date.now()`.
 * @returns Seed toujours de la forme `${SEED_PREFIX}...`.
 */
export function createSeed(): string {
  if (typeof globalThis.crypto?.randomUUID === 'function') {
    return `${SEED_PREFIX}${globalThis.crypto.randomUUID().slice(0, 16)}`;
  }
  return `${SEED_PREFIX}${Date.now().toString(36)}`;
}

/**
 * Extrait la version d'une seed depuis son préfixe `vN-`.
 * @param seed Seed versionnée ou seed historique sans préfixe.
 * @returns Numéro de version, 1 pour les seeds non préfixées.
 */
export function getSeedVersion(seed: string): number {
  const match = /^v(\d+)-/.exec(seed);
  return match ? Number.parseInt(match[1], 10) : SEED_VERSION;
}
