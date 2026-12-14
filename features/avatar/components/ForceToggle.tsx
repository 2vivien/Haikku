'use client';

interface ForceToggleProps {
  readonly id: string;
  readonly forced: boolean;
  readonly onToggle: () => void;
}

/** Bascule partagée signalant qu'un réglage remplace le tirage de la seed. */
export function ForceToggle({ id, forced, onToggle }: ForceToggleProps) {
  return (
    <label htmlFor={id} className="inline-flex shrink-0 cursor-pointer select-none items-center gap-1.5 text-[11px] font-medium">
      <input
        id={id}
        type="checkbox"
        checked={forced}
        onChange={onToggle}
        className="h-3.5 w-3.5 rounded-sm"
        aria-label="Forcer ce réglage"
      />
      <span className={forced ? 'text-accent' : 'text-subtle'}>{forced ? 'Forcé' : 'Forcer'}</span>
    </label>
  );
}
