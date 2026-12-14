'use client';

import { motion, useReducedMotion } from 'motion/react';
import { ActionBar } from '@/features/avatar/components/ActionBar';
import { AvatarPreview } from '@/features/avatar/components/AvatarPreview';
import { IntegrationBox } from '@/features/avatar/components/IntegrationBox';
import { NeighborGallery } from '@/features/avatar/components/NeighborGallery';
import { PanelHeader } from '@/features/avatar/components/PanelHeader';
import { SeedField } from '@/features/avatar/components/SeedField';
import { StudioControls } from '@/features/avatar/components/StudioControls';
import { StudioHeader } from '@/features/avatar/components/StudioHeader';
import { useStudioState } from '@/features/avatar/hooks/useStudioState';

/** Atelier de création d'avatars : aperçu, réglages, galerie et intégration. */
export default function HomePage() {
  const studio = useStudioState();
  const reduceMotion = useReducedMotion();

  return (
    <div className="flex min-h-screen flex-col">
      <StudioHeader onRandomize={studio.randomizeSeed} />
      <main id="atelier" className="mx-auto w-full max-w-[1280px] flex-1 px-5 pb-16 pt-7 sm:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-subtle">Studio / Atelier</p>
            <h1 className="mt-1 font-display text-[22px] font-semibold tracking-tight text-ink">Créer un avatar</h1>
          </div>
          <p className="max-w-md text-[13px] leading-relaxed text-muted">
            Choisissez une seed, ajustez le portrait, puis exportez-le en SVG ou en PNG.
          </p>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.24 }}
          className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12"
        >
          <section
            aria-label="Aperçu et export"
            className="space-y-4 rounded-lg border border-line bg-surface p-5 lg:sticky lg:top-[76px] lg:col-span-5"
          >
            <PanelHeader title="Aperçu" meta="Rendu local" />
            <SeedField seed={studio.seed} onChange={studio.setSeed} onRandomize={studio.randomizeSeed} />
            <AvatarPreview dataUri={studio.dataUri} seed={studio.seed} config={studio.config} />
            <ActionBar seed={studio.seed} svg={studio.svg} apiPath={studio.apiPath} pngApiPath={studio.pngApiPath} />
          </section>

          <section
            aria-label="Réglages du portrait"
            className="rounded-lg border border-line bg-surface p-5 lg:col-span-7"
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
        </motion.div>

        <div className="mt-10 space-y-8">
          <NeighborGallery
            groups={studio.neighborGroups}
            activeSeed={studio.seed}
            onSelectSeed={studio.selectNeighbor}
          />
          <IntegrationBox apiPath={studio.apiPath} size={studio.size} onSizeChange={studio.setSize} />
        </div>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-2 px-5 py-4 text-[11px] text-subtle sm:px-8">
          <span>Haikku · Studio d’avatars déterministes</span>
          <span className="font-mono">GET /api/avatar</span>
        </div>
      </footer>
    </div>
  );
}
