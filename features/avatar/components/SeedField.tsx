'use client';

import { Dices } from 'lucide-react';

interface SeedFieldProps {
  readonly seed: string;
  readonly onChange: (value: string) => void;
  readonly onRandomize: () => void;
}

/** Champ de saisie de la seed déterministe avec tirage aléatoire. */
export function SeedField({ seed, onChange, onRandomize }: SeedFieldProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label htmlFor="seed-input" className="text-[12px] font-semibold text-ink">Seed</label>
        <span className="font-mono text-[11px] text-subtle tabular-nums">{seed.length}/64</span>
      </div>
      <div className="flex gap-2">
        <input
          id="seed-input"
          type="text"
          value={seed}
          maxLength={64}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Ex. vivien, user_42..."
          autoComplete="off"
          spellCheck={false}
          aria-describedby="seed-help"
          className="h-10 min-w-0 flex-1 rounded-md border border-line bg-inset px-3 font-mono text-[13px] text-ink placeholder:text-subtle focus-visible:border-accent"
        />
        <button
          type="button"
          onClick={onRandomize}
          aria-label="Tirer une seed aléatoire"
          title="Tirer une seed aléatoire"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line bg-raised text-muted transition-colors hover:border-line-strong hover:text-ink cursor-pointer"
        >
          <Dices className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      <p id="seed-help" className="text-[11px] leading-relaxed text-subtle">Une même seed reproduit toujours le même portrait.</p>
    </div>
  );
}
