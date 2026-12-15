import { COLOR_IDS } from '../engine/mascot/catalog';
import type { AvatarCategory, AvatarConfig, MascotConfig } from '../engine/types';
import type { MascotLocks, MascotSlot } from '../hooks/mascotState';
import type { MascotOptionKey, MascotOptionValues } from '../hooks/mascotOptions';

export type { MascotLocks, MascotOptionKey, MascotSlot };
export type MascotSlots = MascotConfig;
export type MascotSlotValue = MascotConfig[MascotSlot];
export type MascotColorId = (typeof COLOR_IDS)[number];
export type MascotCategory = AvatarCategory;

/** Onglets de personnalisation du studio mascotte. */
export type MascotTab = 'corps' | 'visage' | 'pose' | 'tenue' | 'tete' | 'accessoires' | 'fond';

/** Sous-ensemble de useStudioState consommé par le studio mascotte. */
export interface MascotStudioApi {
  readonly seed: string;
  readonly setMascotSeed: (seed: string) => void;
  readonly randomize: () => void;
  readonly mascotConfig: MascotSlots;
  readonly mascotLocks: MascotLocks;
  readonly setMascotSlot: <K extends MascotSlot>(slot: K, value: MascotSlots[K]) => void;
  readonly toggleMascotLock: (slot: MascotSlot) => void;
  readonly setMascotOption: <K extends MascotOptionKey>(key: K, value: MascotOptionValues[K]) => void;
  readonly config: AvatarConfig;
  readonly size: number;
  readonly svg: string;
  readonly dataUri: string;
}

export interface MascotChoice {
  readonly value: MascotSlotValue;
  readonly label: string;
  readonly preview: string;
}

interface SectionBase {
  readonly slot: MascotSlot;
  readonly title: string;
}

export interface MascotGridSection extends SectionBase {
  readonly kind: 'grid';
  readonly selected: MascotSlotValue;
  readonly choices: readonly MascotChoice[];
  readonly onSelect: (value: MascotSlotValue) => void;
}

export interface MascotColorSection extends SectionBase {
  readonly kind: 'colors';
  readonly selected: string;
  readonly onSelect: (color: MascotColorId) => void;
}

export type MascotSection = MascotGridSection | MascotColorSection;

export interface MascotToggleOption<T extends string = string> {
  readonly value: T;
  readonly label: string;
}
