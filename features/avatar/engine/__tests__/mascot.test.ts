import { describe, expect, it } from 'vitest';
import { buildConfig } from '../config';
import { fnv1a32 } from '../hash';
import {
  BG_KINDS, COLOR_IDS, EFFECT_IDS, EYEWEAR_IDS, EXPRESSION_IDS,
  HEADWEAR_IDS, LAYER_ORDER, NECKWEAR_IDS, POSE_IDS, PROP_IDS,
  SKIN_IDS, SKIN_PALETTES, TILT_VALUES,
} from '../mascot/catalog';
import { ANCHORS } from '../mascot/anchors';
import { EXPRESSION_LABELS, POSE_LABELS, TILT_LABELS } from '../mascot/labels';
import { applyCoherenceRules, mascotSeedToConfig } from '../mascot/seedToConfig';
import { POETIC_SEEDS, mascotGallery, mascotVariantSeed } from '../mascotSeeds';
import { validateAvatarOptions } from '../options';
import { renderAvatarSvg } from '../render';
import type { AvatarConfig, MascotConfig } from '../types';
import { validateAvatarParams } from '../validate';

const FORBIDDEN = ['<image', 'filter', '<script', 'font', 'javascript:'];

function mascotSvg(overrides: Partial<MascotConfig> = {}, seed = 'brise-calme'): string {
  return renderAvatarSvg(buildConfig(seed, { category: 'mascotte', mascot: overrides }));
}

describe('galerie de graines poetiques', () => {
  it('contient les 24 graines exactes, uniques et dans l’ordre', () => {
    expect(POETIC_SEEDS).toEqual([
      'brise-calme', 'lune-pur', 'cerisier-radieux', 'nuage-fluide',
      'feuille-serein', 'onde-sage', 'pluie-lointain', 'etoile-ambre',
      'matin-frais', 'bambou-secret', 'riviere-neuf', 'neige-dore',
      'ombre-libre', 'fleur-profond', 'vent-clair', 'source-tendre',
      'colline-joyeux', 'eclat-tranquille', 'aube-vif', 'mousse-subtil',
      'galet-lent', 'pivoine-leger', 'lotus-paisible', 'horizon-doux',
    ]);
    expect(POETIC_SEEDS).toHaveLength(24);
    expect(new Set(POETIC_SEEDS).size).toBe(24);
  });

  it('produit des variantes et des galeries reproductibles', () => {
    expect(mascotGallery(0)).toEqual(POETIC_SEEDS);
    for (let g = 1; g <= 8; g += 1) {
      const gallery = mascotGallery(g);
      expect(gallery).toHaveLength(24);
      expect(new Set(gallery).size).toBe(24);
      expect(gallery).toEqual(mascotGallery(g));
      expect(gallery).toEqual(POETIC_SEEDS.map((s) => mascotVariantSeed(s, g)));
      expect(gallery.every((s) => s.length <= 64)).toBe(true);
    }
  });
});

describe('catalogue et configuration mascotte', () => {
  it('expose les catalogues append-only du depot mere', () => {
    expect(SKIN_IDS).toHaveLength(8);
    expect(Object.keys(SKIN_PALETTES)).toEqual(SKIN_IDS);
    expect(EXPRESSION_IDS).toEqual(['joyeux', 'content', 'cool', 'wow', 'confiant', 'fache']);
    expect(POSE_IDS).toEqual(['salut', 'hanches', 'pointer', 'bras-tendu', 'pouce', 'poings']);
    expect(TILT_VALUES).toEqual([-8, -4, 0, 4, 8]);
    expect(NECKWEAR_IDS).toEqual(['cravate', 'noeud', 'echarpe', 'aucun']);
    expect(HEADWEAR_IDS).toHaveLength(6);
    expect(EYEWEAR_IDS).toEqual(['aucun', 'rondes', 'soleil', 'monocle']);
    expect(PROP_IDS).toHaveLength(4);
    expect(EFFECT_IDS).toEqual(['auto', 'aucun', 'etincelles', 'vapeur', 'joie']);
    expect(BG_KINDS).toEqual(['solid', 'gradient', 'rays', 'dots']);
    expect(COLOR_IDS).toHaveLength(12);
    expect(LAYER_ORDER[0]).toBe('background');
    expect(LAYER_ORDER[LAYER_ORDER.length - 1]).toBe('effects');
    expect(ANCHORS.viewBoxFull).toBe('0 0 400 400');
    expect(ANCHORS.viewBoxBust).toBe('70 40 260 260');
    expect(ANCHORS.head.pivotX).toBe(200);
    expect(ANCHORS.head.pivotY).toBe(215);
  });

  it('expose les libelles francais du studio du depot mere', () => {
    expect(Object.values(EXPRESSION_LABELS)).toEqual(['Joyeux', 'Content', 'Cool', 'Émerveillé', 'Confiant', 'Fâché']);
    expect(Object.values(POSE_LABELS)).toEqual(['Salut', 'Hanches', 'Pointer', 'Bras tendu', 'Pouce levé', 'Poings']);
    expect(TILT_VALUES.map((t) => TILT_LABELS[t])).toEqual(['-8°', '-4°', '0°', '+4°', '+8°']);
  });

  it('derive une configuration deterministe avec exclusions de couleurs', () => {
    for (let i = 0; i < 100; i += 1) {
      const seed = `config-${i}`;
      const c = mascotSeedToConfig(seed);
      expect(c).toEqual(mascotSeedToConfig(seed));
      expect(c.bgColor).not.toBe(c.neckColor);
      expect(c.bgColor2).not.toBe(c.bgColor);
      expect(COLOR_IDS).toContain(c.neckColor);
      expect(TILT_VALUES).toContain(c.tilt);
      expect(c.framing).toBe('bust');
      expect(c.shape).toBe('circle');
      expect(c.transparent).toBe(false);
    }
  });

  it('applique les surcharges puis la coherence fache + monocle', () => {
    const base = mascotSeedToConfig('onde-sage');
    expect(mascotSeedToConfig('onde-sage', { expression: 'wow', pose: 'pouce' }).expression).toBe('wow');
    expect(mascotSeedToConfig('onde-sage', { pose: 'pouce' }).skin).toBe(base.skin);
    const angry = applyCoherenceRules({ ...base, expression: 'fache', eyewear: 'monocle' });
    expect(angry.eyewear).toBe('aucun');
    expect(applyCoherenceRules({ ...base, bgColor: base.neckColor }).bgColor).not.toBe(base.neckColor);
    expect(applyCoherenceRules({ ...base, bgColor2: base.bgColor }).bgColor2).not.toBe(base.bgColor);
  });
});

describe('rendu mascotte', () => {
  it('est determine, autonome et leger sur tout le catalogue', () => {
    const cases: Partial<MascotConfig>[] = [];
    for (const skin of SKIN_IDS) cases.push({ skin });
    for (const expression of EXPRESSION_IDS) cases.push({ expression });
    for (const pose of POSE_IDS) cases.push({ pose });
    for (const tilt of TILT_VALUES) cases.push({ tilt });
    for (const neckwear of NECKWEAR_IDS) cases.push({ neckwear });
    for (const headwear of HEADWEAR_IDS) cases.push({ headwear });
    for (const eyewear of EYEWEAR_IDS) cases.push({ eyewear });
    for (const prop of PROP_IDS) cases.push({ prop });
    for (const effects of EFFECT_IDS) cases.push({ effects });
    for (const bgKind of BG_KINDS) cases.push({ bgKind });
    for (const neckColor of COLOR_IDS) cases.push({ neckColor });

    for (const overrides of cases) {
      const svg = mascotSvg(overrides);
      expect(svg).toBe(mascotSvg(overrides));
      expect(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"')).toBe(true);
      expect(svg).toContain(`viewBox="${ANCHORS.viewBoxBust}"`);
      expect(Buffer.byteLength(svg, 'utf8')).toBeLessThan(12000);
      for (const word of FORBIDDEN) expect(svg.toLowerCase()).not.toContain(word);
    }
  });

  it('respecte le cadrage, la forme, la transparence et le tilt', () => {
    const config: AvatarConfig = buildConfig('lune-pur', { category: 'mascotte', mascot: { tilt: 8 } });
    const svg = renderAvatarSvg(config);
    expect(svg).toContain('aria-label="Avatar mascotte, expression ');
    expect(svg).toContain('rotate(8 200 215)');
    expect(mascotSvg({ tilt: 0 }, 'lune-pur')).not.toMatch(/transform="rotate\(-?\d+ 200 215\)"/);
    expect(mascotSvg({ framing: 'full' })).toContain(`viewBox="${ANCHORS.viewBoxFull}"`);
    expect(mascotSvg({ shape: 'square' })).not.toContain('shape_clip');
    expect(mascotSvg({ shape: 'circle' })).toContain('shape_clip');
    expect(mascotSvg({ transparent: true })).not.toContain('background');
  });

  it('permet de retirer la cravate et tout accessoire de cou', () => {
    const aucun = mascotSvg({ neckwear: 'aucun' });
    expect(aucun).not.toContain('M 195 244');
    expect(mascotSvg({ neckwear: 'cravate' })).toContain('M 195 244');
    expect(mascotSvg({ neckwear: 'noeud' })).not.toBe(aucun);
    expect(mascotSvg({ neckwear: 'echarpe' })).not.toBe(aucun);
    expect(mascotSvg({ neckwear: 'aucun', headwear: 'aucun', eyewear: 'aucun', prop: 'aucun' })).toBe(
      mascotSvg({ neckwear: 'aucun', headwear: 'aucun', eyewear: 'aucun', prop: 'aucun' })
    );
  });

  it('autorise les degradés SVG sans filtre ni image', () => {
    expect(mascotSvg({ bgKind: 'gradient' })).toContain('<linearGradient');
    expect(mascotSvg({ bgKind: 'dots' })).toContain('<pattern');
    expect(mascotSvg({ bgKind: 'rays' })).toContain('opacity="0.55"');
    expect(mascotSvg({ bgKind: 'solid' })).not.toContain('_bg_grad');
  });

  it('change visiblement de couleurs selon la peau et la cravate', () => {
    for (const skin of SKIN_IDS) {
      expect(mascotSvg({ skin })).toContain(SKIN_PALETTES[skin].base);
    }
    const colors = COLOR_IDS.slice(0, 6).map((c) => mascotSvg({ neckColor: c }));
    expect(new Set(colors).size).toBe(colors.length);
  });
});

describe('integration et non-regression streetwear', () => {
  it('garde streetwear comme categorie par defaut et gele son rendu sur 50 seeds', () => {
    expect(buildConfig('shibuya-01').category).toBe('streetwear');
    expect(buildConfig('shibuya-01').mascot).toBeUndefined();
    expect(buildConfig('brise-calme', { category: 'mascotte' }).mascot).toBeDefined();
    let acc = '';
    for (let i = 0; i < 50; i += 1) acc += renderAvatarSvg(buildConfig(`regression-${i}`));
    expect(fnv1a32(acc)).toBe(1022551529);
  });

  it('valide category et mascot en liste blanche stricte', () => {
    const valid = { category: 'mascotte', mascot: { neckwear: 'aucun', tilt: 4, transparent: true } };
    const result = validateAvatarOptions(valid);
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.options.mascot).toEqual(valid.mascot);
    expect(validateAvatarOptions({ category: 'invalide' }).ok).toBe(false);
    expect(validateAvatarOptions({ mascot: { inconnu: true } }).ok).toBe(false);
    expect(validateAvatarOptions({ mascot: { tilt: 42 } }).ok).toBe(false);
    expect(validateAvatarOptions({ mascot: 'texte' }).ok).toBe(false);
    expect(validateAvatarOptions({ tie: 'noeud' }).ok).toBe(false);
  });

  it('valide le parametre mascot de la requete HTTP', () => {
    const result = validateAvatarParams(new URLSearchParams('category=mascotte&mascot=' +
      encodeURIComponent(JSON.stringify({ neckwear: 'aucun', pose: 'salut' }))));
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.overrides.category).toBe('mascotte');
      expect(result.data.overrides.mascot).toEqual({ neckwear: 'aucun', pose: 'salut' });
    }
    expect(validateAvatarParams(new URLSearchParams('mascot=texte')).ok).toBe(false);
    expect(validateAvatarParams(new URLSearchParams('mascot={"tilt":99}')).ok).toBe(false);
    expect(validateAvatarParams(new URLSearchParams('tie=noeud')).ok).toBe(true);
  });
});
