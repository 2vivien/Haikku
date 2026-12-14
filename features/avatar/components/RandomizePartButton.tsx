'use client';

import { Shuffle } from 'lucide-react';
import type { PartKey } from '../hooks/partKeys';
import { usePartRandomizer } from '../hooks/partRandomizer';

interface RandomizePartButtonProps {
  readonly part: PartKey;
  readonly label: string;
}

/** Mélange une partie du portrait sans toucher aux réglages verrouillés. */
export function RandomizePartButton({ part, label }: RandomizePartButtonProps) {
  const randomize = usePartRandomizer();
  if (!randomize) return null;
  return (
    <button
      type="button"
      onClick={() => randomize(part)}
      title={`Mélanger ${label.toLowerCase()}`}
      aria-label={`Mélanger ${label.toLowerCase()}`}
      className="inline-flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-md border border-line text-subtle transition-colors hover:border-line-strong hover:text-accent cursor-pointer"
    >
      <Shuffle className="h-3 w-3" aria-hidden="true" />
    </button>
  );
}
