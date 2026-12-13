/**
 * Limiteur de débit en mémoire pour la route de rendu PNG (v1).
 * Protège l'endpoint public contre les abus sans bloquer les requêtes légitimes.
 */

interface RateBucket {
  count: number;
  resetAt: number;
}

const WINDOW_MS = 60_000;
const MAX_PNG_REQUESTS_PER_WINDOW = 60;
const MAX_TRACKED_KEYS = 2_000;

const buckets = new Map<string, RateBucket>();

function pruneExpiredBuckets(now: number): void {
  if (buckets.size < MAX_TRACKED_KEYS) {
    return;
  }
  for (const [key, bucket] of buckets.entries()) {
    if (bucket.resetAt <= now) {
      buckets.delete(key);
    }
  }
  if (buckets.size >= MAX_TRACKED_KEYS) {
    buckets.clear();
  }
}

/**
 * Vérifie et incrémente le quota de rendu PNG pour une clé client (IP).
 * @param clientKey Identifiant anonymisé du client (ex. adresse IP).
 * @param now Horodatage courant en millisecondes (injectable pour les tests).
 * @returns true si la requête est autorisée, false si le quota est dépassé.
 */
export function checkPngRateLimit(
  clientKey: string,
  now: number = Date.now()
): boolean {
  pruneExpiredBuckets(now);

  const existing = buckets.get(clientKey);
  if (!existing || existing.resetAt <= now) {
    buckets.set(clientKey, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }

  if (existing.count >= MAX_PNG_REQUESTS_PER_WINDOW) {
    return false;
  }

  existing.count += 1;
  return true;
}

/** Réinitialise les compteurs en mémoire (utile pour les tests unitaires). */
export function resetPngRateLimits(): void {
  buckets.clear();
}
