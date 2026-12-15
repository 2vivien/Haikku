import { createAvatar, type AvatarResult } from './index';
import { fnv1a32 } from '../../../features/avatar/engine/hash';
import { validateAvatarOptions, type AvatarOptions } from '../../../features/avatar/engine/options';
import { createSeed, SEED_PREFIX } from '../../../features/avatar/engine/seed';

/** Options d'un lot : celles d'un avatar, plus le nombre d'avatars à générer. */
export interface AvatarBatchOptions extends AvatarOptions {
  readonly count: number;
}

const MAX_BATCH_SIZE = 100;
const ALLOWED_KEYS = new Set<string>([
  'seed', 'size', 'format', 'mode', 'gender', 'framing', 'style',
  'expression', 'glasses', 'outfit', 'bgColor', 'skinColor', 'hairColor',
  'accentColor', 'category', 'mascot', 'count',
]);

/** Génère un lot d'avatars déterministes à partir d'une seule seed de base. */
export function createAvatarBatch(input: unknown = {}): AvatarResult[] {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) {
    throw new TypeError('Haikku: les options du lot doivent être un objet.');
  }
  const raw = input as Record<string, unknown>;
  for (const key of Object.keys(raw)) {
    if (!ALLOWED_KEYS.has(key)) throw new TypeError(`Haikku: option « ${key} » inconnue.`);
  }
  const count = raw.count;
  if (typeof count !== 'number' || !Number.isInteger(count) || count < 1 || count > MAX_BATCH_SIZE) {
    throw new TypeError(`Haikku: « count » doit être un entier entre 1 et ${MAX_BATCH_SIZE}.`);
  }
  const avatarInput: Record<string, unknown> = { ...raw };
  delete avatarInput.count;
  const result = validateAvatarOptions(avatarInput);
  if (!result.ok) throw new TypeError(`Haikku: ${result.error}`);

  const options = result.options;
  const baseSeed = options.seed ?? createSeed();
  const avatars: AvatarResult[] = [];
  for (let i = 0; i < count; i += 1) {
    const seed = `${SEED_PREFIX}${fnv1a32(`${baseSeed}\0batch\0${i}`).toString(36)}`;
    avatars.push(createAvatar({ ...options, seed }));
  }
  return avatars;
}
