import { describe, expect, it } from 'vitest';
import { createFieldRng, fnv1a32, mulberry32, pickFrom } from '../hash';
import { BG_PALETTE } from '../palettes';

describe('hash & PRNG', () => {
  it('produit toujours le même entier 32 bits pour une même seed', () => {
    expect(fnv1a32('vivien')).toBe(fnv1a32('vivien'));
    expect(fnv1a32('vivien')).not.toBe(fnv1a32('Vivien'));
    expect(fnv1a32('')).toBe(0x811c9dc5);
  });

  it('produit une séquence Mulberry32 parfaitement déterministe', () => {
    const a = mulberry32(fnv1a32('atlas-42'));
    const b = mulberry32(fnv1a32('atlas-42'));
    const seqA = Array.from({ length: 10 }, () => a());
    const seqB = Array.from({ length: 10 }, () => b());
    expect(seqA).toEqual(seqB);
    expect(seqA.every((n) => n >= 0 && n < 1)).toBe(true);
  });

  it('répartit chaque couleur de palette fond à ±15 % sur 10 000 seeds', () => {
    const counts = new Map<string, number>();
    for (const color of BG_PALETTE) counts.set(color, 0);

    const total = 10_000;
    for (let i = 0; i < total; i += 1) {
      const color = pickFrom(BG_PALETTE, createFieldRng(`user-${i}`, 'bgColor'));
      counts.set(color, (counts.get(color) ?? 0) + 1);
    }

    const expected = total / BG_PALETTE.length;
    const min = expected * 0.85;
    const max = expected * 1.15;

    for (const [, count] of counts.entries()) {
      expect(count).toBeGreaterThanOrEqual(min);
      expect(count).toBeLessThanOrEqual(max);
    }
  });
});
