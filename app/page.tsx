'use client';

import { ActionBar } from '@/features/avatar/components/ActionBar';
import { AvatarPreview } from '@/features/avatar/components/AvatarPreview';
import { IntegrationBox } from '@/features/avatar/components/IntegrationBox';
import { NeighborGallery } from '@/features/avatar/components/NeighborGallery';
import { SeedField } from '@/features/avatar/components/SeedField';
import { StudioControls } from '@/features/avatar/components/StudioControls';
import { StudioHeader } from '@/features/avatar/components/StudioHeader';
import { useStudioState } from '@/features/avatar/hooks/useStudioState';

/** Page d'accueil du studio interactif d'avatars mascotte. */
export default function HomePage() {
  const studio = useStudioState();

  return (
    <div className="min-h-screen flex flex-col">
      <StudioHeader onRandomize={studio.randomizeSeed} />
      <main id="atelier" className="mx-auto w-full max-w-[1200px] flex-1 space-y-6 px-6 py-8">
        <div className="space-y-2">
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl text-balance">
            Générateur d&apos;avatars streetwear déterministe
          </h1>
          <p className="max-w-2xl text-base text-slate-600">
            Une seed donne toujours le même portrait 2D (Streetwear Anime ou Effet 3D, tête seule ou avec vêtement) en SVG ou PNG.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          <section
            aria-label="Aperçu et export"
            className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 space-y-6"
          >
            <SeedField
              seed={studio.seed}
              onChange={studio.setSeed}
              onRandomize={studio.randomizeSeed}
            />
            <AvatarPreview
              dataUri={studio.dataUri}
              seed={studio.seed}
              config={studio.config}
            />
            <ActionBar
              seed={studio.seed}
              svg={studio.svg}
              apiPath={studio.apiPath}
              pngApiPath={studio.pngApiPath}
            />
          </section>

          <section
            aria-label="Réglages de la mascotte"
            className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-6"
          >
            <StudioControls
              config={studio.config}
              forced={studio.forced}
              activeOverrideCount={studio.activeOverrideCount}
              onToggleForce={studio.toggleForce}
              onUpdateOverride={studio.updateOverride}
              onSelectGroup={studio.selectGroup}
              onToggleGroupForce={studio.toggleGroupForce}
              onReset={studio.resetOverrides}
            />
          </section>
        </div>

        <NeighborGallery
          groups={studio.neighborGroups}
          onSelectSeed={studio.selectNeighbor}
        />
        <IntegrationBox
          apiPath={studio.apiPath}
          size={studio.size}
          onSizeChange={studio.setSize}
        />
      </main>
    </div>
  );
}
