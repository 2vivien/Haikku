import { describe, expect, it } from 'vitest';
import { createAvatar, createAvatarBatch, createSeed, getSeedVersion } from '../src/index';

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

    expect(result.config).toMatchObject({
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
    expect(result.config.category).toBe('streetwear');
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

describe('createAvatarBatch', () => {
  it('produit un lot déterministe aux seeds et SVG tous distincts', () => {
    const input = { seed: 'v1-lot', count: 3 };
    const first = createAvatarBatch(input);
    const second = createAvatarBatch(input);

    expect(first).toHaveLength(3);
    expect(new Set(first.map((r) => r.seed)).size).toBe(3);
    expect(new Set(first.map((r) => r.svg)).size).toBe(3);
    expect(second).toEqual(first);
    expect(second.map((r) => r.svg)).toEqual(first.map((r) => r.svg));
    expect(second.map((r) => r.dataUri)).toEqual(first.map((r) => r.dataUri));
  });

  it('applique les surcharges à chaque élément du lot', () => {
    const batch = createAvatarBatch({
      seed: 'v1-lot', count: 4, mode: '3d', framing: 'tete', size: 96,
    });

    expect(batch).toHaveLength(4);
    for (const avatar of batch) {
      expect(avatar.config.mode).toBe('3d');
      expect(avatar.config.framing).toBe('tete');
      expect(avatar.config.size).toBe(96);
      expect(avatar.svg).toContain('width="96" height="96"');
    }
  });

  it('accepte les options mascotte dans un lot et les applique à chaque élément', () => {
    const batch = createAvatarBatch({
      seed: 'x', count: 2, category: 'mascotte',
      mascot: { neckwear: 'aucun', pose: 'salut' },
    });

    expect(batch).toHaveLength(2);
    expect(new Set(batch.map((r) => r.seed)).size).toBe(2);
    for (const avatar of batch) {
      expect(avatar.config.category).toBe('mascotte');
      expect(avatar.config.mascot?.neckwear).toBe('aucun');
      expect(avatar.config.mascot?.pose).toBe('salut');
      expect(avatar.svg).toContain('Avatar mascotte, expression');
      expect(avatar.svg).toContain('viewBox="70 40 260 260"');
      expect(avatar.svg).not.toContain('M 195 244');
    }
  });

  it('lève une TypeError sur un count invalide, une clé inconnue ou des options invalides', () => {
    for (const count of [0, 101, 1.5, '3']) {
      expect(() => createAvatarBatch({ seed: 'v1-lot', count })).toThrow(TypeError);
      expect(() => createAvatarBatch({ seed: 'v1-lot', count })).toThrow(/Haikku: .*entier entre 1 et 100/);
    }
    expect(() => createAvatarBatch({ seed: 'v1-lot', count: 3, inconnu: true })).toThrow(TypeError);
    expect(() => createAvatarBatch({ seed: 'v1-lot', count: 3, inconnu: true })).toThrow(/Haikku: .*inconnue/);
    expect(() => createAvatarBatch({ seed: 'v1-lot', count: 3, mode: 'voxel' })).toThrow(/Haikku: .*valeurs autorisées/);
    expect(() => createAvatarBatch(null)).toThrow(/Haikku: .*objet/);
    expect(() => createAvatarBatch([])).toThrow(TypeError);
    expect(() => createAvatarBatch('texte')).toThrow(TypeError);
  });
});

describe('seeds versionnés exposés par la bibliothèque', () => {
  it('crée des seeds de version 1', () => {
    expect(getSeedVersion(createSeed())).toBe(1);
  });
});
