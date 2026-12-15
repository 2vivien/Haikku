'use client';

export interface MascotItem {
  readonly seed: string;
  readonly dataUri: string;
}

interface MascotTileProps {
  readonly item: MascotItem;
  readonly active: boolean;
  readonly onSelect: (seed: string) => void;
}

/** Vignette cliquable d'une graine, avec nom complet au survol. */
export function MascotTile({ item, active, onSelect }: MascotTileProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(item.seed)}
      title={item.seed}
      aria-label={`Charger ${item.seed}`}
      aria-pressed={active}
      className={`flex min-w-0 flex-col items-center gap-1.5 rounded-md border p-2 transition-colors cursor-pointer ${active ? 'border-accent bg-accent/10' : 'border-line bg-inset hover:border-line-strong hover:bg-raised'}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={item.dataUri} alt="" width={56} height={56} referrerPolicy="no-referrer" className="h-12 w-12 rounded-full sm:h-14 sm:w-14" />
      <span className={`w-full truncate text-center font-mono text-[10px] ${active ? 'text-accent' : 'text-subtle'}`}>{item.seed}</span>
    </button>
  );
}
