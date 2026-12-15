import type { MascotConfig } from '../engine/types';

/** Slot de configuration mascotte pouvant être verrouillé. */
export type MascotSlot = keyof MascotConfig;

/** Verrous par slot, portés du dépôt mère. */
export type MascotLocks = Partial<Record<MascotSlot, boolean>>;

/** Règle du dépôt mère : « fache » et « monocle » sont incompatibles. */
export function applyCoherenceRules(config: MascotConfig): MascotConfig {
  if (config.expression === 'fache' && config.eyewear === 'monocle') {
    return { ...config, eyewear: 'aucun' };
  }
  return config;
}

/** Portage de mergeWithLocks du mère : les slots verrouillés gardent leur valeur. */
export function mergeWithLocks(
  next: MascotConfig,
  prev: MascotConfig,
  locks: MascotLocks
): MascotConfig {
  return applyCoherenceRules({
    ...next,
    skin: locks.skin ? prev.skin : next.skin,
    expression: locks.expression ? prev.expression : next.expression,
    pose: locks.pose ? prev.pose : next.pose,
    tilt: locks.tilt ? prev.tilt : next.tilt,
    neckwear: locks.neckwear ? prev.neckwear : next.neckwear,
    neckColor: locks.neckColor ? prev.neckColor : next.neckColor,
    headwear: locks.headwear ? prev.headwear : next.headwear,
    eyewear: locks.eyewear ? prev.eyewear : next.eyewear,
    prop: locks.prop ? prev.prop : next.prop,
    effects: locks.effects ? prev.effects : next.effects,
    bgKind: locks.bgKind ? prev.bgKind : next.bgKind,
    bgColor: locks.bgColor ? prev.bgColor : next.bgColor,
    bgColor2: locks.bgColor2 ? prev.bgColor2 : next.bgColor2,
    framing: locks.framing ? prev.framing : next.framing,
    shape: locks.shape ? prev.shape : next.shape,
    transparent: locks.transparent ? prev.transparent : next.transparent,
  });
}
