'use client';

import { Dices } from 'lucide-react';

interface MascotSeedBarProps {
  readonly seed: string;
  readonly custom: boolean;
  readonly onChange: (value: string) => void;
  readonly onRandomize: () => void;
}

/** Champ « Graine (seed) » et tirage aléatoire respectant les verrous. */
export function MascotSeedBar({ seed, custom, onChange, onRandomize }: MascotSeedBarProps) {
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-subtle">
        <label htmlFor="mascot-seed" className="text-[12px] font-semibold text-ink">Graine (seed)</label>
        <span>{custom ? 'Mode personnalisé (code)' : 'Déterministe via seed'}</span>
      </div>
      <div className="flex gap-2">
        <input
          id="mascot-seed"
          type="text"
          value={seed}
          maxLength={64}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Ex. brise-calme"
          autoComplete="off"
          spellCheck={false}
          className="h-10 min-w-0 flex-1 rounded-md border border-line bg-inset px-3 font-mono text-[13px] text-ink placeholder:text-subtle focus-visible:border-accent"
        />
        <button type="button" onClick={onRandomize} className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-md border border-accent bg-accent px-3 text-[12px] font-semibold text-canvas transition-colors hover:bg-accent-hover cursor-pointer">
          <Dices className="h-3.5 w-3.5" aria-hidden="true" /> Aléatoire
        </button>
      </div>
    </div>
  );
}
