'use client';

import type { PartKey } from '../hooks/partKeys';
import { ForceToggle } from './ForceToggle';
import { RandomizePartButton } from './RandomizePartButton';

interface VariantOption<T extends string | number> {
  readonly value: T;
  readonly label: string;
}

interface VariantControlProps<T extends string | number> {
  readonly id: string;
  readonly label: string;
  readonly options: readonly VariantOption<T>[];
  readonly value: T;
  readonly forced: boolean;
  readonly onToggleForce: () => void;
  readonly onSelect: (value: T) => void;
  readonly layout?: 'chips' | 'grid';
  readonly part?: PartKey;
}

/** Sélecteur d'options discrètes avec forçage explicite et état actif contrasté. */
export function VariantControl<T extends string | number>({
  id, label, options, value, forced, onToggleForce, onSelect, layout = 'chips', part,
}: VariantControlProps<T>) {
  const grid = layout === 'grid';
  return (
    <div role="group" aria-labelledby={`${id}-label`} className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <span id={`${id}-label`} className="text-[12px] font-semibold text-ink">{label}</span>
        <div className="flex shrink-0 items-center gap-2">
          {part && <RandomizePartButton part={part} label={label} />}
          <ForceToggle id={`${id}-force`} forced={forced} onToggle={onToggleForce} />
        </div>
      </div>
      <div className={grid ? 'grid grid-cols-1 gap-2 sm:grid-cols-2' : 'flex flex-wrap gap-1.5'}>
        {options.map((option) => {
          const active = value === option.value;
          return (
            <button
              key={String(option.value)}
              type="button"
              onClick={() => onSelect(option.value)}
              aria-pressed={active}
              className={`min-h-[34px] rounded-md border px-2.5 py-1.5 text-left text-[12px] font-medium transition-colors cursor-pointer ${grid ? 'w-full truncate' : ''} ${active ? 'border-ink bg-ink text-canvas' : 'border-line bg-raised text-muted hover:border-line-strong hover:text-ink'}`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
