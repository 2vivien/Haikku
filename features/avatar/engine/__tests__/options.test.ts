import { describe, expect, it } from 'vitest';
import { validateAvatarOptions } from '../options';
import { createSeed, getSeedVersion, SEED_PREFIX, SEED_VERSION } from '../seed';
import { MAX_SEED_LENGTH } from '../validate';

function expectRejected(input: unknown): void {
  const result = validateAvatarOptions(input);
  expect(result.ok).toBe(false);
  if (!result.ok) expect(result.error.length).toBeGreaterThan(0);
}

describe('validateAvatarOptions', () => {
  it('accepte des options minimales', () => {
    const result = validateAvatarOptions({});
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.options).toEqual({});
  });

  it('accepte et normalise des options complètes sans recopier l’entrée', () => {
    const input = {
      seed: 'shibuya-01', size: 128, format: 'dataUri',
      mode: '3d', gender: 'femme', framing: 'buste', style: 'casquette',
      expression: 'clin-doeil', glasses: 'sur-front', outfit: 'blouson',
      bgColor: 'aabbcc', skinColor: '#D1A07A', hairColor: '#2B2B2B',
      accentColor: '#ff6600',
    };
    const result = validateAvatarOptions(input);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.options).not.toBe(input);
    expect(result.options).toEqual({
      seed: 'shibuya-01', size: 128, format: 'dataUri',
      mode: '3d', gender: 'femme', framing: 'buste', style: 'casquette',
      expression: 'clin-doeil', glasses: 'sur-front', outfit: 'blouson',
      bgColor: '#AABBCC', skinColor: '#D1A07A', hairColor: '#2B2B2B',
      accentColor: '#FF6600',
    });
  });

  it('rejette toute clé inconnue', () => {
    expectRejected({ seed: 'ok', inconnu: true });
    expectRejected({ constructor: 'inconnu' });
  });

  it('rejette une énumération invalide', () => {
    const keys = ['mode', 'gender', 'framing', 'style', 'expression', 'glasses', 'outfit', 'format'];
    for (const key of keys) expectRejected({ [key]: 'invalide' });
    expectRejected({ format: 'png' });
    expectRejected({ style: 42 });
  });

  it('rejette une couleur invalide', () => {
    for (const key of ['bgColor', 'skinColor', 'hairColor', 'accentColor']) {
      expectRejected({ [key]: 'ZZZZZZ' });
      expectRejected({ [key]: 42 });
    }
  });

  it('rejette une taille hors bornes ou non entière', () => {
    for (const size of [15, 1025, 128.5, NaN, Infinity, '128', null]) {
      expectRejected({ size });
    }
    expect(validateAvatarOptions({ size: 16 }).ok).toBe(true);
    expect(validateAvatarOptions({ size: 1024 }).ok).toBe(true);
  });

  it('rejette un seed vide, trop long ou d’un autre type', () => {
    expectRejected({ seed: '' });
    expectRejected({ seed: 'a'.repeat(MAX_SEED_LENGTH + 1) });
    expectRejected({ seed: 42 });
    expect(validateAvatarOptions({ seed: 'a'.repeat(MAX_SEED_LENGTH) }).ok).toBe(true);
  });

  it('rejette un input qui n’est pas un objet', () => {
    for (const input of [null, undefined, [], ['seed'], 'abc', 42, true]) {
      expectRejected(input);
    }
  });
});

describe('seeds versionnés', () => {
  it('crée une seed préfixée par la version courante', () => {
    const seed = createSeed();
    expect(seed.startsWith(SEED_PREFIX)).toBe(true);
    expect(seed.length).toBeGreaterThan(SEED_PREFIX.length);
    expect(getSeedVersion(seed)).toBe(SEED_VERSION);
    expect(validateAvatarOptions({ seed }).ok).toBe(true);
  });

  it('garde les seeds historiques non préfixées en version 1', () => {
    expect(getSeedVersion('shibuya-01')).toBe(1);
    expect(getSeedVersion('')).toBe(1);
    expect(getSeedVersion('v2-auteur')).toBe(2);
    expect(getSeedVersion('v10-abc')).toBe(10);
  });
});
