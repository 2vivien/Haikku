import { describe, expect, it } from 'vitest';
import { createAvatar, createSeed, getSeedVersion } from '../src/index';

describe('createAvatar', () => {
  it('produit le même SVG et le même data URI octet pour octet pour les mêmes entrées', () => {
    const input = { seed: 'v1-shibuya', size: 128, framing: 'buste' };
    const first = createAvatar(input);
    const second = createAvatar(input);

    expect(first.svg).toBe(second.svg);
    expect(first.dataUri).toBe(second.dataUri);
    expect(first.dataUri).toBe(
      'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(first.svg)
    );
    expect(first.seed).toBe('v1-shibuya');
    expect(first.config.size).toBe(128);
  });

  it('produit des SVG différents pour des seeds différentes', () => {
    expect(createAvatar({ seed: 'v1-alpha' }).svg).not.toBe(
      createAvatar({ seed: 'v1-beta' }).svg
    );
  });

  it('applique les options complètes (cadrage, mode, couleurs, taille)', () => {
    const result = createAvatar({
      seed: 'v1-shibuya',
      size: 128,
      mode: 'anime',
      gender: 'femme',
      framing: 'buste',
      style: 'casquette',
      expression: 'clin-doeil',
      glasses: 'sur-front',
      outfit: 'blouson',
      bgColor: 'aabbcc',
      skinColor: '#D1A07A',
      hairColor: '#2B2B2B',
      accentColor: '#ff6600',
    });

    expect(result.config).toEqual({
      mode: 'anime',
      gender: 'femme',
      framing: 'buste',
      style: 'casquette',
      expression: 'clin-doeil',
      glasses: 'sur-front',
      outfit: 'blouson',
      bgColor: '#AABBCC',
      skinColor: '#D1A07A',
      hairColor: '#2B2B2B',
      accentColor: '#FF6600',
      size: 128,
    });
    expect(result.svg).toContain('width="128" height="128"');
    expect(result.svg).toContain('translate(100 84)');
    expect(result.svg).toContain('#AABBCC');
    expect(result.output).toBe(result.svg);
  });

  it('renvoie le data URI comme sortie quand format vaut dataUri', () => {
    const result = createAvatar({ seed: 'v1-shibuya', format: 'dataUri' });
    expect(result.output).toBe(result.dataUri);
    expect(result.output.startsWith('data:image/svg+xml;charset=utf-8,')).toBe(true);
    expect(createAvatar({ seed: 'v1-shibuya', format: 'svg' }).output).toBe(result.svg);
  });

  it('génère une seed quand aucune seed n’est fournie', () => {
    const first = createAvatar();
    const second = createAvatar();
    expect(first.seed.startsWith('v1-')).toBe(true);
    expect(first.svg).toContain('<svg');
    expect(first.seed).not.toBe(second.seed);
  });

  it('lève une TypeError avec un message français sur toute entrée invalide', () => {
    expect(() => createAvatar({ inconnu: true })).toThrow(TypeError);
    expect(() => createAvatar({ inconnu: true })).toThrow(/Haikku: .*inconnue/);
    expect(() => createAvatar({ bgColor: 'ZZZZZZ' })).toThrow(/hexadécimal RRGGBB/);
    expect(() => createAvatar({ mode: 'voxel' })).toThrow(/valeurs autorisées/);
    expect(() => createAvatar({ size: 15 })).toThrow(/entier entre 16 et 1024/);
    expect(() => createAvatar({ size: 1025 })).toThrow(/entier entre 16 et 1024/);
    expect(() => createAvatar('texte')).toThrow(/Les options doivent être un objet/);
  });
});

describe('seeds versionnés exposés par la bibliothèque', () => {
  it('crée des seeds de version 1', () => {
    expect(getSeedVersion(createSeed())).toBe(1);
  });
});
