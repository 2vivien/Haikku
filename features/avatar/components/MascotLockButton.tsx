'use client';

import { Lock, LockOpen } from 'lucide-react';

interface MascotLockButtonProps {
  readonly label: string;
  readonly locked: boolean;
  readonly onToggle: () => void;
}

/** Verrouille un slot pour le préserver lors des tirages aléatoires. */
export function MascotLockButton({ label, locked, onToggle }: MascotLockButtonProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={locked}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-1 text-[12px] font-medium transition-colors cursor-pointer ${locked ? 'border-accent bg-accent/10 text-accent' : 'border-line text-subtle hover:text-ink'}`}
    >
      {locked ? <Lock className="h-3.5 w-3.5" aria-hidden="true" /> : <LockOpen className="h-3.5 w-3.5" aria-hidden="true" />}
      {locked ? `${label} verrouillé` : 'Verrouiller'}
    </button>
  );
}
