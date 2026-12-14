import { describe, expect, it } from 'vitest';
import { buildConfig, ensureContrast, perceptualLightness } from '../config';
import { HAIR_PALETTE } from '../palettes';

describe('buildConfig & contraste', () => {
  it('ne modifie aucun autre champ lorsqu’un champ est surchargé', () => {
    const base = buildConfig('shibuya-01');

    const withBg = buildConfig('shibuya-01', { bgColor: '#1A69BA' });
    expect(withBg.mode).toBe(base.mode);
    expect(withBg.gender).toBe(base.gender);
    expect(withBg.framing).toBe(base.framing);
    expect(withBg.style).toBe(base.style);
    expect(withBg.expression).toBe(base.expression);
    expect(withBg.glasses).toBe(base.glasses);
    expect(withBg.outfit).toBe(base.outfit);

    const withMode = buildConfig('shibuya-01', { mode: base.mode === 'anime' ? '3d' : 'anime' });
    expect(withMode.gender).toBe(base.gender);
    expect(withMode.framing).toBe(base.framing);
    expect(withMode.style).toBe(base.style);

    const withGender = buildConfig('shibuya-01', { gender: base.gender === 'homme' ? 'femme' : 'homme' });
    expect(withGender.mode).toBe(base.mode);
    expect(withGender.framing).toBe(base.framing);
    expect(withGender.style).toBe(base.style);
    expect(withGender.expression).toBe(base.expression);
    expect(withGender.glasses).toBe(base.glasses);
    expect(withGender.outfit).toBe(base.outfit);

    const withFraming = buildConfig('shibuya-01', { framing: base.framing === 'tete' ? 'buste' : 'tete' });
    expect(withFraming.gender).toBe(base.gender);
    expect(withFraming.style).toBe(base.style);
    expect(withFraming.expression).toBe(base.expression);
    expect(withFraming.glasses).toBe(base.glasses);
    expect(withFraming.outfit).toBe(base.outfit);

    const withExpr = buildConfig('shibuya-01', { expression: 'clin-doeil' });
    expect(withExpr.framing).toBe(base.framing);
    expect(withExpr.bgColor).toBe(base.bgColor);
    expect(withExpr.skinColor).toBe(base.skinColor);
    expect(withExpr.hairColor).toBe(base.hairColor);
    expect(withExpr.accentColor).toBe(base.accentColor);
    expect(withExpr.style).toBe(base.style);
    expect(withExpr.glasses).toBe(base.glasses);
    expect(withExpr.outfit).toBe(base.outfit);
  });

  it('bascule la couleur candidate si ΔL < 15 avec le fond', () => {
    const adjusted = ensureContrast('#B7CD48', '#B7CD48', HAIR_PALETTE);
    expect(adjusted).not.toBe('#B7CD48');
    expect(
      Math.abs(perceptualLightness('#B7CD48') - perceptualLightness(adjusted))
    ).toBeGreaterThanOrEqual(15);
  });

  it('garantit ΔL >= 15 sur peau, cheveux et accent sur 100 seeds', () => {
    for (let i = 0; i < 100; i += 1) {
      const cfg = buildConfig(`seed-contraste-${i}`);
      expect(
        Math.abs(perceptualLightness(cfg.bgColor) - perceptualLightness(cfg.skinColor))
      ).toBeGreaterThanOrEqual(15);
      expect(
        Math.abs(perceptualLightness(cfg.bgColor) - perceptualLightness(cfg.hairColor))
      ).toBeGreaterThanOrEqual(15);
      expect(
        Math.abs(perceptualLightness(cfg.bgColor) - perceptualLightness(cfg.accentColor))
      ).toBeGreaterThanOrEqual(15);
    }
  });
});
