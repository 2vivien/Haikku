import type { MascotConfig } from '../types';
import { COLOR_IDS, POSE_IDS } from './catalog';
import { createPrng, pickUniform, pickWeighted } from './prng';
import {
  BG_KIND_WEIGHTS, EFFECT_WEIGHTS, EXPRESSION_WEIGHTS, EYEWEAR_WEIGHTS,
  HEADWEAR_WEIGHTS, NECKWEAR_WEIGHTS, PROP_WEIGHTS, SKIN_WEIGHTS, TILT_WEIGHTS,
} from './weights';
import type { ColorId } from './types';

/** Couleur suivante du catalogue, utilisee pour resoudre un conflit determine par surcharge. */
function nextColor(excluded: ColorId): ColorId {
  return COLOR_IDS[(COLOR_IDS.indexOf(excluded) + 1) % COLOR_IDS.length] ?? 'orange-vif';
}

/**
 * Applique les regles de coherence deterministes sur une configuration plate.
 * `fache` + `monocle` retire l'accessoire ; le fond reste distinct de la cravate.
 */
export function applyCoherenceRules(config: MascotConfig): MascotConfig {
  let out = config;
  if (out.expression === 'fache' && out.eyewear === 'monocle') out = { ...out, eyewear: 'aucun' };
  if (out.bgColor === out.neckColor) out = { ...out, bgColor: nextColor(out.bgColor) };
  if (out.bgColor2 === out.bgColor) out = { ...out, bgColor2: nextColor(out.bgColor2) };
  return out;
}

/**
 * Transforme une seed en configuration mascotte complete et deterministe.
 * Ordre du flux PRNG (identique au depot mere, ne jamais modifier) :
 * skin, expression, pose, tilt, neckwear, neckColor, headwear, eyewear,
 * prop, effects, bgKind, bgColor (excluant neckColor), bgColor2 (excluant bgColor).
 * Les surcharges sont appliquees avant les regles de coherence.
 */
export function mascotSeedToConfig(seed: string, overrides: Partial<MascotConfig> = {}): MascotConfig {
  const normalizedSeed = seed.trim() || 'default';
  const rng = createPrng(normalizedSeed);

  const skin = pickWeighted(SKIN_WEIGHTS, rng);
  const expression = pickWeighted(EXPRESSION_WEIGHTS, rng);
  const pose = pickUniform(POSE_IDS, rng);
  const tilt = pickWeighted(TILT_WEIGHTS, rng);
  const neckwear = pickWeighted(NECKWEAR_WEIGHTS, rng);
  const neckColor = pickUniform(COLOR_IDS, rng);
  const headwear = pickWeighted(HEADWEAR_WEIGHTS, rng);
  const eyewear = pickWeighted(EYEWEAR_WEIGHTS, rng);
  const prop = pickWeighted(PROP_WEIGHTS, rng);
  const effects = pickWeighted(EFFECT_WEIGHTS, rng);
  const bgKind = pickWeighted(BG_KIND_WEIGHTS, rng);
  const bgColor = pickUniform(COLOR_IDS.filter((c) => c !== neckColor), rng);
  const bgColor2 = pickUniform(COLOR_IDS.filter((c) => c !== bgColor), rng);

  const generated: MascotConfig = {
    skin, expression, pose, tilt, neckwear, neckColor, headwear,
    eyewear, prop, effects, bgKind, bgColor, bgColor2,
    framing: 'bust', shape: 'circle', transparent: false,
  };
  return applyCoherenceRules({ ...generated, ...overrides });
}
