import { describe, expect, it } from 'vitest';
import { buildConfig } from '../config';
import { renderAvatarSvg } from '../render';
import { EXPRESSIONS, FRAMINGS, GENDERS, GLASSES_STYLES, OUTFIT_STYLES, PORTRAIT_STYLES, RENDER_MODES } from '../types';

describe('renderAvatarSvg', () => {
  it('rend toutes les variantes (anime & 3D, homme/femme, tête seule et avec vêtement) droites et sous 6 Ko', () => {
    for (const mode of RENDER_MODES) {
      for (const gender of GENDERS) {
        for (const framing of FRAMINGS) {
          for (const style of PORTRAIT_STYLES) {
            for (const expression of EXPRESSIONS) {
              for (const glasses of GLASSES_STYLES) {
                for (const outfit of OUTFIT_STYLES) {
                  const config = buildConfig('snapshot-ref', {
                    mode,
                    gender,
                    framing,
                    style,
                    expression,
                    glasses,
                    outfit,
                  });
                  const svg = renderAvatarSvg(config);

                  expect(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"')).toBe(true);
                  expect(svg.endsWith('</svg>')).toBe(true);
                  expect(svg).toContain('viewBox="0 0 200 200"');
                  expect(svg).toMatch(/translate\(100 (104|84)\) scale\((1\.04|0\.9)\) translate\(-100 -94\)/);

                  const lower = svg.toLowerCase();
                  expect(lower).not.toContain('<image');
                  expect(lower).not.toContain('filter');
                  expect(lower).not.toContain('<script');
                  expect(lower).not.toContain('font');
                  expect(lower).not.toContain('javascript:');

                  expect(Buffer.byteLength(svg, 'utf8')).toBeLessThan(6000);
                }
              }
            }
          }
        }
      }
    }
    expect(renderAvatarSvg(buildConfig('g-diff', { gender: 'homme' }))).not.toBe(
      renderAvatarSvg(buildConfig('g-diff', { gender: 'femme' }))
    );
    expect(renderAvatarSvg(buildConfig('m-diff', { mode: 'anime' }))).not.toBe(
      renderAvatarSvg(buildConfig('m-diff', { mode: '3d' }))
    );
  });

  it('omet le cou et les vêtements en mode tête seule et les inclut avec vêtement', () => {
    const headOnly = renderAvatarSvg(buildConfig('shibuya-01', { framing: 'tete', outfit: 'blouson' }));
    const withOutfit = renderAvatarSvg(buildConfig('shibuya-01', { framing: 'buste', outfit: 'blouson' }));

    expect(headOnly).toContain('translate(100 104)');
    expect(headOnly).not.toContain('M90 124v26h20v-26Z');
    expect(withOutfit).toContain('translate(100 84)');
    expect(withOutfit).toContain('M90 124v26h20v-26Z');
    expect(Buffer.byteLength(headOnly, 'utf8')).toBeLessThan(Buffer.byteLength(withOutfit, 'utf8'));
  });

  it('est strictement déterministe octet pour octet sur 100 seeds', () => {
    for (let i = 0; i < 100; i += 1) {
      const s = `deterministe-${i}`;
      expect(renderAvatarSvg(buildConfig(s))).toBe(renderAvatarSvg(buildConfig(s)));
    }
  });

  it('génère un SVG en moins de 2 ms en moyenne', () => {
    const start = performance.now();
    for (let i = 0; i < 200; i += 1) {
      renderAvatarSvg(buildConfig(`perf-${i}`));
    }
    const avgMs = (performance.now() - start) / 200;
    expect(avgMs).toBeLessThan(2);
  });
});
