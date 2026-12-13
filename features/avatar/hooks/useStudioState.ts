'use client';

import { useCallback, useMemo, useState } from 'react';
import { buildConfig } from '../engine/config';
import { renderAvatarSvg } from '../engine/render';
import type { AvatarConfig, AvatarOverrides, Framing } from '../engine/types';
import { buildAvatarApiPath, svgToDataUri, type ForcedParts } from './avatarUrl';

const INITIAL_FORCED: ForcedParts = {
  framing: false,
  bgColor: false,
  skinColor: false,
  hairColor: false,
  accentColor: false,
  style: false,
  expression: false,
  glasses: false,
  outfit: false,
  headTilt: false,
};

const SEED_WORDS = ['kuro', 'neon', 'pixel', 'shibuya', 'nova', 'zephyr', 'pop', 'yuzu'];

export interface NeighborPreview {
  readonly seed: string;
  readonly framing: Framing;
  readonly dataUri: string;
}

function createRandomSeed(): string {
  const bytes = new Uint32Array(2);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(bytes);
  } else {
    bytes[0] = Date.now() >>> 0;
    bytes[1] = 0x9e3779b9;
  }
  const word = SEED_WORDS[bytes[0] % SEED_WORDS.length];
  const suffix = (bytes[1] % 9000) + 1000;
  return `${word}-${suffix}`;
}

/**
 * Hook gérant l'état local complet du studio et la séparation tête seule / avec vêtement.
 */
export function useStudioState() {
  const [seed, setSeed] = useState<string>('shibuya-01');
  const [size, setSize] = useState<number>(256);
  const [overrides, setOverrides] = useState<AvatarOverrides>({});
  const [forced, setForced] = useState<ForcedParts>(INITIAL_FORCED);

  const effectiveSeed = seed.trim().slice(0, 64) || 'mascotte';

  const activeOverrides: AvatarOverrides = useMemo(
    () => ({
      framing: forced.framing ? overrides.framing : undefined,
      bgColor: forced.bgColor ? overrides.bgColor : undefined,
      skinColor: forced.skinColor ? overrides.skinColor : undefined,
      hairColor: forced.hairColor ? overrides.hairColor : undefined,
      accentColor: forced.accentColor ? overrides.accentColor : undefined,
      style: forced.style ? overrides.style : undefined,
      expression: forced.expression ? overrides.expression : undefined,
      glasses: forced.glasses ? overrides.glasses : undefined,
      outfit: forced.outfit ? overrides.outfit : undefined,
      headTilt: forced.headTilt ? overrides.headTilt : undefined,
      size: 256,
    }),
    [forced, overrides]
  );

  const config: AvatarConfig = useMemo(
    () => buildConfig(effectiveSeed, activeOverrides),
    [effectiveSeed, activeOverrides]
  );

  const svg = useMemo(() => renderAvatarSvg(config), [config]);
  const dataUri = useMemo(() => svgToDataUri(svg), [svg]);

  const headNeighbors: readonly NeighborPreview[] = useMemo(() => {
    return Array.from({ length: 6 }, (_, idx) => {
      const neighborSeed = `${effectiveSeed}-t${idx + 1}`.slice(0, 64);
      const neighborSvg = renderAvatarSvg(buildConfig(neighborSeed, { framing: 'tete', size: 96 }));
      return { seed: neighborSeed, framing: 'tete', dataUri: svgToDataUri(neighborSvg) };
    });
  }, [effectiveSeed]);

  const outfitNeighbors: readonly NeighborPreview[] = useMemo(() => {
    return Array.from({ length: 6 }, (_, idx) => {
      const neighborSeed = `${effectiveSeed}-v${idx + 1}`.slice(0, 64);
      const neighborSvg = renderAvatarSvg(buildConfig(neighborSeed, { framing: 'buste', size: 96 }));
      return { seed: neighborSeed, framing: 'buste', dataUri: svgToDataUri(neighborSvg) };
    });
  }, [effectiveSeed]);

  const apiPath = useMemo(
    () => buildAvatarApiPath(effectiveSeed, overrides, forced, size),
    [effectiveSeed, overrides, forced, size]
  );

  const pngApiPath = useMemo(
    () => buildAvatarApiPath(effectiveSeed, overrides, forced, size, 'png'),
    [effectiveSeed, overrides, forced, size]
  );

  const updateOverride = useCallback(
    <K extends keyof ForcedParts>(key: K, value: AvatarConfig[K]) => {
      if (key === 'outfit') {
        setOverrides((prev) => ({ ...prev, outfit: value as AvatarConfig['outfit'], framing: 'buste' }));
        setForced((prev) => ({ ...prev, outfit: true, framing: true }));
        return;
      }
      setOverrides((prev) => ({ ...prev, [key]: value }));
      setForced((prev) => ({ ...prev, [key]: true }));
    },
    []
  );

  const toggleForce = useCallback(
    <K extends keyof ForcedParts>(key: K) => {
      setForced((prev) => {
        const nextVal = !prev[key];
        if (nextVal) {
          setOverrides((o) => ({ ...o, [key]: o[key] ?? config[key] }));
        }
        return { ...prev, [key]: nextVal };
      });
    },
    [config]
  );

  const selectNeighbor = useCallback((nextSeed: string, framing: Framing) => {
    setSeed(nextSeed);
    setOverrides((prev) => ({ ...prev, framing }));
    setForced((prev) => ({ ...prev, framing: true }));
  }, []);

  const randomizeSeed = useCallback(() => {
    setSeed(createRandomSeed());
  }, []);

  const resetOverrides = useCallback(() => {
    setForced(INITIAL_FORCED);
    setOverrides({});
  }, []);

  const activeOverrideCount = Object.values(forced).filter(Boolean).length;

  return {
    seed,
    setSeed,
    size,
    setSize,
    config,
    svg,
    dataUri,
    forced,
    headNeighbors,
    outfitNeighbors,
    apiPath,
    pngApiPath,
    activeOverrideCount,
    updateOverride,
    toggleForce,
    selectNeighbor,
    randomizeSeed,
    resetOverrides,
  };
}
