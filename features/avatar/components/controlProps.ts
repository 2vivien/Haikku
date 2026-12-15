import type { AvatarConfig } from '../engine/types';
import type { ForcedParts } from '../hooks/avatarUrl';

/** Socle des props partagé par les panneaux de réglages. */
export interface ControlBaseProps {
  readonly config: AvatarConfig;
  readonly forced: ForcedParts;
  readonly onToggleForce: <K extends keyof ForcedParts>(key: K) => void;
  readonly onUpdateOverride: <K extends keyof ForcedParts>(key: K, value: AvatarConfig[K]) => void;
}
