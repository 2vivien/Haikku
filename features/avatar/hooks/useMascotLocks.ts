'use client';

import { useCallback, useState } from 'react';
import { MASCOT_TAB_SLOTS, type MascotTabId } from './mascotOptions';
import type { MascotLocks, MascotSlot } from './mascotState';

/** Verrous par slot et verrouillage groupé par onglet, portés du dépôt mère. */
export function useMascotLocks() {
  const [mascotLocks, setMascotLocks] = useState<MascotLocks>({});

  const toggleMascotLock = useCallback((slot: MascotSlot) => {
    const nextVal = !mascotLocks[slot];
    setMascotLocks((prev) => ({ ...prev, [slot]: nextVal }));
  }, [mascotLocks]);

  const toggleMascotGroup = useCallback((tab: MascotTabId) => {
    const slots = MASCOT_TAB_SLOTS[tab];
    const nextVal = !slots.every((slot) => mascotLocks[slot]);
    const patch: MascotLocks = {};
    for (const slot of slots) patch[slot] = nextVal;
    setMascotLocks((prev) => ({ ...prev, ...patch }));
  }, [mascotLocks]);

  return { mascotLocks, toggleMascotLock, toggleMascotGroup };
}
