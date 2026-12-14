'use client';

import { RotateCcw } from 'lucide-react';
import { ACCENT_PALETTE, BG_PALETTE, HAIR_PALETTE, SKIN_PALETTE } from '../engine/palettes';
import type { AvatarConfig } from '../engine/types';
import type { ForcedParts } from '../hooks/avatarUrl';
import { EXP_OPTS, GENDER_OPTS, GLASSES_OPTS, GROUP_OPTS, OUTFIT_OPTS, STYLE_OPTS, type AvatarGroupId } from '../hooks/controlOptions';
import { ColorControl } from './ColorControl';
import { VariantControl } from './VariantControl';

interface StudioControlsProps {
  readonly config: AvatarConfig;
  readonly forced: ForcedParts;
  readonly activeOverrideCount: number;
  readonly onToggleForce: <K extends keyof ForcedParts>(key: K) => void;
  readonly onUpdateOverride: <K extends keyof ForcedParts>(key: K, value: AvatarConfig[K]) => void;
  readonly onSelectGroup: (group: AvatarGroupId) => void;
  readonly onToggleGroupForce: () => void;
  readonly onReset: () => void;
}

/** Panneau complet organisé selon les 4 groupes (2D Streetwear ou 2D Effet 3D, tête seule ou avec vêtement). */
export function StudioControls({ config, forced, activeOverrideCount, onToggleForce, onUpdateOverride, onSelectGroup, onToggleGroupForce, onReset }: StudioControlsProps) {
  const groupValue = `${config.mode}-${config.framing}` as AvatarGroupId;
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h2 className="font-display text-base font-semibold text-slate-900">Personnalisation</h2>
        {activeOverrideCount > 0 && <button type="button" onClick={onReset} className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4500] rounded px-2 py-1 cursor-pointer"><RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /><span>Réinitialiser ({activeOverrideCount})</span></button>}
      </div>
      <VariantControl id="group" label="4 Groupes 2D (Streetwear / Effet 3D · tête ou vêtement)" options={GROUP_OPTS} value={groupValue} forced={forced.mode || forced.framing} onToggleForce={onToggleGroupForce} onSelect={onSelectGroup} />
      <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50/50 p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Tête &amp; visage (groupes 1 &amp; 3 sans vêtement)</p>
        <VariantControl id="gender" label="Genre" options={GENDER_OPTS} value={config.gender} forced={forced.gender} onToggleForce={() => onToggleForce('gender')} onSelect={(v) => onUpdateOverride('gender', v)} />
        <ColorControl id="bg" label="Fond" palette={BG_PALETTE} value={config.bgColor} forced={forced.bgColor} onToggleForce={() => onToggleForce('bgColor')} onSelect={(c) => onUpdateOverride('bgColor', c)} />
        <ColorControl id="hair" label="Cheveux" palette={HAIR_PALETTE} value={config.hairColor} forced={forced.hairColor} onToggleForce={() => onToggleForce('hairColor')} onSelect={(c) => onUpdateOverride('hairColor', c)} />
        <ColorControl id="skin" label="Peau" palette={SKIN_PALETTE} value={config.skinColor} forced={forced.skinColor} onToggleForce={() => onToggleForce('skinColor')} onSelect={(c) => onUpdateOverride('skinColor', c)} />
        <ColorControl id="accent" label="Bonnet, iris &amp; tenue" palette={ACCENT_PALETTE} value={config.accentColor} forced={forced.accentColor} onToggleForce={() => onToggleForce('accentColor')} onSelect={(c) => onUpdateOverride('accentColor', c)} />
        <VariantControl id="style" label="Coiffure &amp; forme" options={STYLE_OPTS} value={config.style} forced={forced.style} onToggleForce={() => onToggleForce('style')} onSelect={(v) => onUpdateOverride('style', v)} />
        <VariantControl id="expr" label="Expression" options={EXP_OPTS} value={config.expression} forced={forced.expression} onToggleForce={() => onToggleForce('expression')} onSelect={(v) => onUpdateOverride('expression', v)} />
        <VariantControl id="glasses" label="Lunettes" options={GLASSES_OPTS} value={config.glasses} forced={forced.glasses} onToggleForce={() => onToggleForce('glasses')} onSelect={(v) => onUpdateOverride('glasses', v)} />
      </div>
      <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Vêtement (groupes 2 &amp; 4 avec vêtement)</p>
        <VariantControl id="outfit" label="Tenue" options={OUTFIT_OPTS} value={config.outfit} forced={forced.outfit} onToggleForce={() => onToggleForce('outfit')} onSelect={(v) => onUpdateOverride('outfit', v)} />
      </div>
    </div>
  );
}
