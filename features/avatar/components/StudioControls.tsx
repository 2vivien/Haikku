'use client';

import { RotateCcw } from 'lucide-react';
import type { AvatarGroupId } from '../hooks/controlOptions';
import type { ControlBaseProps } from './controlProps';
import { PanelHeader } from './PanelHeader';
import { StreetwearControls } from './StreetwearControls';

interface StudioControlsProps extends ControlBaseProps {
  readonly activeOverrideCount: number;
  readonly onSelectGroup: (group: AvatarGroupId) => void;
  readonly onToggleGroupForce: () => void;
  readonly onReset: () => void;
}

/** Panneau de personnalisation streetwear, conservé à l'identique. */
export function StudioControls(props: StudioControlsProps) {
  const { activeOverrideCount, onReset } = props;
  return (
    <div className="space-y-4">
      <PanelHeader title="Personnalisation" meta={`${activeOverrideCount} réglage${activeOverrideCount > 1 ? 's' : ''} forcé${activeOverrideCount > 1 ? 's' : ''}`}>
        {activeOverrideCount > 0 && (
          <button type="button" onClick={onReset} className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-medium text-muted transition-colors hover:text-ink cursor-pointer">
            <RotateCcw className="h-3 w-3" aria-hidden="true" /> Réinitialiser
          </button>
        )}
      </PanelHeader>
      <StreetwearControls {...props} />
    </div>
  );
}
