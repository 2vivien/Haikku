/**
 * Fonctions de hachage FNV-1a 32 bits et générateur pseudo-aléatoire Mulberry32.
 * Garantit un déterminisme parfait sans utiliser Math.random().
 */

const FNV1A_OFFSET_BASIS = 0x811c9dc5;
const FNV1A_PRIME = 0x01000193;

/**
 * Calcule le hachage FNV-1a 32 bits non signé d'une chaîne de caractères.
 * @param input Chaîne source (ex. seed utilisateur).
 * @returns Entier non signé sur 32 bits (0 à 4294967295).
 */
export function fnv1a32(input: string): number {
  let hash = FNV1A_OFFSET_BASIS;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, FNV1A_PRIME);
  }
  return hash >>> 0;
}

/**
 * Crée un générateur pseudo-aléatoire Mulberry32 déterministe à partir d'un entier 32 bits.
 * @param initialSeed Graine numérique 32 bits.
 * @returns Fonction retournant un flottant uniforme dans [0, 1).
 */
export function mulberry32(initialSeed: number): () => number {
  let state = initialSeed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Crée un PRNG indépendant pour un champ donné afin qu'une surcharge
 * sur un autre champ ne décale jamais les tirages restants.
 * @param seed Seed principale de l'avatar.
 * @param fieldName Identifiant unique du champ tiré.
 * @returns Générateur Mulberry32 isolé pour ce champ.
 */
export function createFieldRng(seed: string, fieldName: string): () => number {
  const combinedHash = fnv1a32(`${seed}\u0000${fieldName}`);
  const rng = mulberry32(combinedHash);
  // Premier tour de chauffe pour décorréler les graines numériquement proches
  rng();
  return rng;
}

/**
 * Sélectionne un élément dans un tableau non vide à l'aide d'un PRNG.
 * @param items Liste immuable de valeurs candidates.
 * @param rng Générateur retournant un nombre dans [0, 1).
 * @returns Élément sélectionné de façon déterministe.
 */
export function pickFrom<T>(items: readonly T[], rng: () => number): T {
  const index = Math.floor(rng() * items.length);
  const clampedIndex = Math.min(Math.max(index, 0), items.length - 1);
  return items[clampedIndex];
}
