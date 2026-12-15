'use client';

import { useState } from 'react';
import { buildMascotSections } from './mascotChoices';
import { MascotOutput } from './MascotOutput';
import { MascotPreview } from './MascotPreview';
import { MascotSeedBar } from './MascotSeedBar';
import { MascotTabContent } from './MascotTabContent';
import { MascotTabs } from './MascotTabs';
import type { MascotStudioApi, MascotTab } from './mascotProps';

interface MascotStudioProps {
  readonly studio: MascotStudioApi;
}

/** Studio mascotte complet : aperçu, exports, graine et onglets de personnalisation. */
export function MascotStudio({ studio }: MascotStudioProps) {
  const [tab, setTab] = useState<MascotTab>('visage');
  const sections = buildMascotSections(tab, studio);
  const custom = Object.values(studio.mascotLocks).some(Boolean);
  const m = studio.mascotConfig;
  return (
    <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12">
      <div className="space-y-4 lg:sticky lg:top-[76px] lg:col-span-5">
        <MascotPreview
          dataUri={studio.dataUri} seed={studio.seed} framing={m.framing} shape={m.shape} transparent={m.transparent}
          onFraming={(v) => studio.setMascotOption('framing', v)} onShape={(v) => studio.setMascotOption('shape', v)} onTransparent={(v) => studio.setMascotOption('transparent', v)}
        />
        <MascotOutput seed={studio.seed} svg={studio.svg} size={studio.size} mascotConfig={m} custom={custom} />
      </div>
      <div className="space-y-5 rounded-lg border border-line bg-surface p-5 lg:col-span-7">
        <MascotSeedBar seed={studio.seed} custom={custom} onChange={studio.setMascotSeed} onRandomize={studio.randomize} />
        <MascotTabs active={tab} onSelect={setTab} />
        <MascotTabContent sections={sections} locks={studio.mascotLocks} onToggleLock={studio.toggleMascotLock} />
      </div>
    </div>
  );
}
