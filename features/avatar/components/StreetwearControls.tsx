'use client';

import { ACCENT_PALETTE, BG_PALETTE, HAIR_PALETTE, SKIN_PALETTE } from '../engine/palettes';
import type { AvatarConfig } from '../engine/types';
import type { ForcedParts } from '../hooks/avatarUrl';
import { EXP_OPTS, GENDER_OPTS, GLASSES_OPTS, GROUP_OPTS, OUTFIT_OPTS, STYLE_OPTS, type AvatarGroupId } from '../hooks/controlOptions';
import { ColorControl } from './ColorControl';
import { ControlSection } from './ControlSection';
import type { ControlBaseProps } from './controlProps';
import { VariantControl } from './VariantControl';

const GROUP_CHOICES = GROUP_OPTS.map((option) => ({ value: option.value, label: option.label.replace(/^\d+\s*·\s*/, '') }));

interface StreetwearControlsProps extends ControlBaseProps {
  readonly onSelectGroup: (group: AvatarGroupId) => void;
  readonly onToggleGroupForce: () => void;
}

/** Réglages streetwear historiques, conservés à l'identique. */
export function StreetwearControls({ config, forced, onToggleForce, onUpdateOverride, onSelectGroup, onToggleGroupForce }: StreetwearControlsProps) {
  const render = <K extends keyof ForcedParts>(key: K, v: AvatarConfig[K]) => onUpdateOverride(key, v);
  return (
    <div className="space-y-4">
      <ControlSection title="Rendu" hint="Mode et cadrage">
        <VariantControl id="group" label="Famille de portraits" layout="grid" part="rendu" options={GROUP_CHOICES} value={`${config.mode}-${config.framing}` as AvatarGroupId} forced={forced.mode || forced.framing} onToggleForce={onToggleGroupForce} onSelect={onSelectGroup} />
      </ControlSection>
      <ControlSection title="Visage">
        <div className="space-y-4">
          <VariantControl id="gender" label="Genre" part="gender" options={GENDER_OPTS} value={config.gender} forced={forced.gender} onToggleForce={() => onToggleForce('gender')} onSelect={(v) => render('gender', v)} />
          <VariantControl id="style" label="Coiffure et couvre-chef" part="style" options={STYLE_OPTS} value={config.style} forced={forced.style} onToggleForce={() => onToggleForce('style')} onSelect={(v) => render('style', v)} />
          <VariantControl id="expr" label="Expression" part="expression" options={EXP_OPTS} value={config.expression} forced={forced.expression} onToggleForce={() => onToggleForce('expression')} onSelect={(v) => render('expression', v)} />
          <VariantControl id="glasses" label="Lunettes" part="glasses" options={GLASSES_OPTS} value={config.glasses} forced={forced.glasses} onToggleForce={() => onToggleForce('glasses')} onSelect={(v) => render('glasses', v)} />
        </div>
      </ControlSection>
      <ControlSection title="Couleurs" hint="Palette du portrait">
        <div className="space-y-4">
          <ColorControl id="bg" label="Fond" part="bgColor" palette={BG_PALETTE} value={config.bgColor} forced={forced.bgColor} onToggleForce={() => onToggleForce('bgColor')} onSelect={(c) => render('bgColor', c)} />
          <ColorControl id="skin" label="Peau" part="skinColor" palette={SKIN_PALETTE} value={config.skinColor} forced={forced.skinColor} onToggleForce={() => onToggleForce('skinColor')} onSelect={(c) => render('skinColor', c)} />
          <ColorControl id="hair" label="Cheveux" part="hairColor" palette={HAIR_PALETTE} value={config.hairColor} forced={forced.hairColor} onToggleForce={() => onToggleForce('hairColor')} onSelect={(c) => render('hairColor', c)} />
          <ColorControl id="accent" label="Bonnet, iris et tenue" part="accentColor" palette={ACCENT_PALETTE} value={config.accentColor} forced={forced.accentColor} onToggleForce={() => onToggleForce('accentColor')} onSelect={(c) => render('accentColor', c)} />
        </div>
      </ControlSection>
      <ControlSection title="Tenue" hint="Passe en cadrage avec vêtement">
        <VariantControl id="outfit" label="Type de vêtement" part="outfit" options={OUTFIT_OPTS} value={config.outfit} forced={forced.outfit} onToggleForce={() => onToggleForce('outfit')} onSelect={(v) => render('outfit', v)} />
      </ControlSection>
    </div>
  );
}
