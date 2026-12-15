'use client';

import { MascotColorSwatches } from './MascotColorSwatches';
import { MascotOptionGrid } from './MascotOptionGrid';
import type { MascotSection, MascotSlot } from './mascotProps';

interface MascotTabContentProps {
  readonly sections: readonly MascotSection[];
  readonly locks: Readonly<Partial<Record<MascotSlot, boolean>>>;
  readonly onToggleLock: (slot: MascotSlot) => void;
}

/** Sections de l'onglet actif, avec un verrou par slot. */
export function MascotTabContent({ sections, locks, onToggleLock }: MascotTabContentProps) {
  return (
    <div className="space-y-6">
      {sections.map((section) => section.kind === 'grid' ? (
        <MascotOptionGrid key={`${section.slot}-grid`} section={section} locked={Boolean(locks[section.slot])} onToggleLock={() => onToggleLock(section.slot)} />
      ) : (
        <MascotColorSwatches key={`${section.slot}-colors`} section={section} locked={Boolean(locks[section.slot])} onToggleLock={() => onToggleLock(section.slot)} />
      ))}
    </div>
  );
}
