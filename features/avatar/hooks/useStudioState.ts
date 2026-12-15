'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { buildConfig } from '../engine/config';
import { renderAvatarSvg } from '../engine/render';
import type { AvatarConfig, AvatarOverrides, Framing, RenderMode } from '../engine/types';
import { buildAvatarApiPath, svgToDataUri, type ForcedParts } from './avatarUrl';
import type { AvatarGroupId } from './controlOptions';
import { findMixedSeed } from './mixPart';
import type { PartKey } from './partKeys';
import { useMascotState } from './useMascotState';
import { registerPartRandomizer } from './partRandomizer';
import { SEED_WORDS } from './seedWords';

const INITIAL_FORCED: ForcedParts = {
  mode: false,
  gender: false,
  framing: false,
  bgColor: false,
  skinColor: false,
  hairColor: false,
  accentColor: false,
  style: false,
  expression: false,
  glasses: false,
  outfit: false,
  category: true,
};

export interface NeighborPreview {
  readonly seed: string;
  readonly mode: RenderMode;
  readonly framing: Framing;
  readonly dataUri: string;
}

export interface NeighborGroupData {
  readonly id: AvatarGroupId;
  readonly title: string;
  readonly items: readonly NeighborPreview[];
}

export type { MascotGalleryData } from './mascotGallery';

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

/** Hook gérant l'état du studio avec séparation en 4 groupes (Streetwear / Effet 3D x tête seule / avec vêtement). */
export function useStudioState() {
  const [seed, setSeed] = useState<string>('brise-calme');
  const [size, setSize] = useState<number>(256);
  const [overrides, setOverrides] = useState<AvatarOverrides>({ category: 'mascotte' });
  const [forced, setForced] = useState<ForcedParts>(INITIAL_FORCED);

  const activateMascot = useCallback(() => {
    setOverrides((prev) => ({ ...prev, category: 'mascotte', mascot: undefined }));
    setForced((prev) => ({ ...prev, category: true }));
  }, []);
  const mascot = useMascotState({ setSeed, setSize, activate: activateMascot });

  const effectiveSeed = seed.trim().slice(0, 64) || 'mascotte';

  const activeOverrides: AvatarOverrides = useMemo(
    () => ({
      mode: forced.mode ? overrides.mode : undefined,
      gender: forced.gender ? overrides.gender : undefined,
      framing: forced.framing ? overrides.framing : undefined,
      bgColor: forced.bgColor ? overrides.bgColor : undefined,
      skinColor: forced.skinColor ? overrides.skinColor : undefined,
      hairColor: forced.hairColor ? overrides.hairColor : undefined,
      accentColor: forced.accentColor ? overrides.accentColor : undefined,
      style: forced.style ? overrides.style : undefined,
      expression: forced.expression ? overrides.expression : undefined,
      glasses: forced.glasses ? overrides.glasses : undefined,
      outfit: forced.outfit ? overrides.outfit : undefined,
      category: forced.category ? overrides.category : undefined,
      mascot: forced.category && overrides.category === 'mascotte'
        ? (overrides.mascot ?? mascot.mascotConfig)
        : undefined,
      size,
    }),
    [forced, overrides, size, mascot.mascotConfig]
  );

  const config: AvatarConfig = useMemo(
    () => buildConfig(effectiveSeed, activeOverrides),
    [effectiveSeed, activeOverrides]
  );

  const svg = useMemo(() => renderAvatarSvg(config), [config]);
  const dataUri = useMemo(() => svgToDataUri(svg), [svg]);

  const neighborGroups: readonly NeighborGroupData[] = useMemo(() => {
    const specs: readonly { id: AvatarGroupId; tag: string; title: string; mode: RenderMode; framing: Framing }[] = [
      { id: 'anime-tete', tag: 'st', title: 'Groupe 1 · 2D Streetwear - Tête seule (sans vêtement)', mode: 'anime', framing: 'tete' },
      { id: 'anime-buste', tag: 'sv', title: 'Groupe 2 · 2D Streetwear - Tête avec vêtement', mode: 'anime', framing: 'buste' },
      { id: '3d-tete', tag: 'dt', title: 'Groupe 3 · 2D Effet 3D - Tête seule (sans vêtement)', mode: '3d', framing: 'tete' },
      { id: '3d-buste', tag: 'dv', title: 'Groupe 4 · 2D Effet 3D - Tête avec vêtement', mode: '3d', framing: 'buste' },
    ];
    return specs.map((spec) => ({
      id: spec.id,
      title: spec.title,
      items: Array.from({ length: 6 }, (_, idx) => {
        const neighborSeed = `${effectiveSeed}-${spec.tag}${idx + 1}`.slice(0, 64);
        const neighborSvg = renderAvatarSvg(buildConfig(neighborSeed, { mode: spec.mode, framing: spec.framing, size: 96 }));
        return { seed: neighborSeed, mode: spec.mode, framing: spec.framing, dataUri: svgToDataUri(neighborSvg) };
      }),
    }));
  }, [effectiveSeed]);

  const apiPath = useMemo(() => buildAvatarApiPath(effectiveSeed, overrides, forced, size), [effectiveSeed, overrides, forced, size]);
  const pngApiPath = useMemo(() => buildAvatarApiPath(effectiveSeed, overrides, forced, size, 'png'), [effectiveSeed, overrides, forced, size]);

  const updateOverride = useCallback(<K extends keyof ForcedParts>(key: K, value: AvatarConfig[K]) => {
    if (key === 'outfit') {
      setOverrides((prev) => ({ ...prev, outfit: value as AvatarConfig['outfit'], framing: 'buste' }));
      setForced((prev) => ({ ...prev, outfit: true, framing: true }));
      return;
    }
    setOverrides((prev) => ({ ...prev, [key]: value }));
    setForced((prev) => ({ ...prev, [key]: true }));
  }, []);

  const toggleForce = useCallback(<K extends keyof ForcedParts>(key: K) => {
    const nextVal = !forced[key];
    if (nextVal) setOverrides((o) => ({ ...o, [key]: o[key] ?? config[key] }));
    setForced((prev) => ({ ...prev, [key]: nextVal }));
  }, [config, forced]);

  const selectGroup = useCallback((groupId: AvatarGroupId) => {
    const [mode, framing] = groupId.split('-') as [RenderMode, Framing];
    setOverrides((prev) => ({ ...prev, mode, framing }));
    setForced((prev) => ({ ...prev, mode: true, framing: true }));
  }, []);

  const toggleGroupForce = useCallback(() => {
    const nextVal = !(forced.mode || forced.framing);
    if (nextVal) setOverrides((o) => ({ ...o, mode: o.mode ?? config.mode, framing: o.framing ?? config.framing }));
    setForced((prev) => ({ ...prev, mode: nextVal, framing: nextVal }));
  }, [config.framing, config.mode, forced.framing, forced.mode]);

  const selectNeighbor = useCallback((nextSeed: string, mode: RenderMode, framing: Framing) => {
    setSeed(nextSeed);
    setOverrides((prev) => ({ ...prev, mode, framing }));
    setForced((prev) => ({ ...prev, mode: true, framing: true }));
  }, []);

  const randomizeSeed = useCallback(() => setSeed(createRandomSeed()), []);

  /** Verrouille ou déverrouille la catégorie et les slots mascotte figés. */
  const toggleCategoryLock = useCallback(() => {
    const nextVal = !forced.category;
    const current = config.mascot;
    if (nextVal && current) {
      const locked: AvatarOverrides = {
        category: config.category,
        mascot: { neckwear: current.neckwear, pose: current.pose, eyewear: current.eyewear },
      };
      setOverrides((prev) => ({ ...prev, ...locked }));
    }
    setForced((prev) => ({ ...prev, category: nextVal }));
  }, [config.category, config.mascot, forced.category]);

  /** Mélange une partie : dérive un seed jusqu'à ce qu'un champ libre de la partie change. */
  const randomizePart = useCallback((key: PartKey) => {
    const nextSeed = findMixedSeed(effectiveSeed, key, config, activeOverrides, forced);
    if (nextSeed !== null) setSeed(nextSeed);
  }, [activeOverrides, config, effectiveSeed, forced]);

  const randomizeRef = useRef(randomizePart);
  useEffect(() => { randomizeRef.current = randomizePart; }, [randomizePart]);
  useEffect(() => registerPartRandomizer((key) => randomizeRef.current(key)), []);

  const resetOverrides = useCallback(() => { setForced(INITIAL_FORCED); setOverrides({}); }, []);
  const activeOverrideCount = Object.values(forced).filter(Boolean).length;

  return {
    seed, setSeed, size, setSize, config, svg, dataUri, forced, neighborGroups, apiPath, pngApiPath,
    activeOverrideCount, updateOverride, toggleForce, selectGroup, toggleGroupForce, selectNeighbor, randomizeSeed, randomizePart, resetOverrides,
    categoryLocked: forced.category, toggleCategoryLock, ...mascot,
  };
}
