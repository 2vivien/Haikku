'use client';

import { useCallback, useMemo, useState } from 'react';
import { mascotSeedToConfig } from '../engine/mascot/seedToConfig';
import { mascotVariantSeed } from '../engine/mascotSeeds';
import type { MascotConfig } from '../engine/types';
import { MASCOT_SEEDS, buildMascotGroup, type MascotGalleryData } from './mascotGallery';
import type { MascotOptionKey, MascotOptionValues } from './mascotOptions';
import { applyCoherenceRules, mergeWithLocks, type MascotSlot } from './mascotState';
import { useMascotLocks } from './useMascotLocks';

const INITIAL_SEED = 'brise-calme';

interface MascotDeps {
  readonly setSeed: (seed: string) => void;
  readonly setSize: (size: number) => void;
  readonly activate: () => void;
}

/** État du studio mascotte, porté du store du dépôt mère. */
export function useMascotState({ setSeed, setSize, activate }: MascotDeps) {
  const [mascotConfig, setMascotConfig] = useState<MascotConfig>(() => mascotSeedToConfig(INITIAL_SEED));
  const [mascotGeneration, setMascotGeneration] = useState<number>(0);
  const { mascotLocks, toggleMascotLock, toggleMascotGroup } = useMascotLocks();

  const mascotSeeds: readonly string[] = useMemo(
    () => MASCOT_SEEDS.map((base) => mascotVariantSeed(base, mascotGeneration)),
    [mascotGeneration]
  );
  const mascotGroup: MascotGalleryData = useMemo(
    () => buildMascotGroup(MASCOT_SEEDS, mascotGeneration),
    [mascotGeneration]
  );

  /** Charge une graine : mergeWithLocks puis applyCoherenceRules, hors updaters. */
  const setMascotSeed = useCallback((seed: string) => {
    const next = applyCoherenceRules(mergeWithLocks(mascotSeedToConfig(seed), mascotConfig, mascotLocks));
    setSeed(seed);
    setMascotConfig(next);
    activate();
  }, [activate, mascotConfig, mascotLocks, setSeed]);

  /** Tirage aléatoire d'une graine de la génération courante, verrous respectés. */
  const randomize = useCallback(() => {
    const seed = mascotSeeds[Math.floor(Math.random() * mascotSeeds.length)] ?? INITIAL_SEED;
    const next = applyCoherenceRules(mergeWithLocks(mascotSeedToConfig(seed), mascotConfig, mascotLocks));
    setSeed(seed);
    setMascotConfig(next);
    activate();
  }, [activate, mascotConfig, mascotLocks, mascotSeeds, setSeed]);

  const setMascotSlot = useCallback(<K extends MascotSlot>(slot: K, value: MascotConfig[K]) => {
    const next = applyCoherenceRules({ ...mascotConfig, [slot]: value });
    setMascotConfig(next);
  }, [mascotConfig]);

  const setMascotOption = useCallback(<K extends MascotOptionKey>(key: K, value: MascotOptionValues[K]) => {
    if (key === 'size') {
      setSize(value as number);
      return;
    }
    const next = applyCoherenceRules({ ...mascotConfig, [key]: value });
    setMascotConfig(next);
  }, [mascotConfig, setSize]);

  const regenerateMascots = useCallback(() => setMascotGeneration((generation) => generation + 1), []);

  return {
    mascotConfig, mascotLocks, mascotSeeds, mascotGroup, mascotGeneration,
    setMascotSeed, setMascotSlot, toggleMascotLock, toggleMascotGroup, setMascotOption,
    regenerateMascots, selectMascot: setMascotSeed, randomize,
  };
}
