import React, { useEffect, useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CategoryBundle, ModelStyleId } from '../types/simulator';
import { ModernoTemplate } from '../templates/ModernoTemplate';
import { PremiumTemplate } from '../templates/PremiumTemplate';
import { MinimalistaTemplate } from '../templates/MinimalistaTemplate';
import {
} from '../config/krya';
import {
  CINEMATIC_EASE,
  ScrollContainerProvider,
  ScrollProgressHorizon,
} from './CinematicMotion';

interface SitePreviewShellProps {
  bundle: CategoryBundle;
  activeStyle: ModelStyleId;
  companyName: string;
  onSelectStyle: (style: ModelStyleId) => void;
  onBackToModels: () => void;
  onRequestWhatsApp: (modelLabel: string) => void;
}

export const SitePreviewShell: React.FC<SitePreviewShellProps> = ({
  bundle,
  activeStyle,
  companyName,
  onSelectStyle,
  onBackToModels,
  onRequestWhatsApp,
}) => {
  const previewScrollRef = useRef<HTMLDivElement>(null);
  const activeModel = bundle.models[activeStyle];
  const modelLabel = `Modelo ${Number(activeModel.modelNumber)}: ${activeModel.styleLabel}`;

  useEffect(() => {
    previewScrollRef.current?.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [activeStyle]);

  const renderTemplate = () => {
    const props = {
      model: activeModel,
      companyName,
      categoryName: bundle.name,
      onRequestKryaSite: () => onRequestWhatsApp(modelLabel),
    };

    if (activeStyle === 'moderno') return <ModernoTemplate {...props} />;
    if (activeStyle === 'premium') return <PremiumTemplate {...props} />;
    return <MinimalistaTemplate {...props} />;
  };

  return (
    <div className="site-preview-shell relative min-h-screen h-[100dvh] bg-[#050811] flex flex-col overflow-x-clip">
      {/* Fixed navigation pinned to the very top of the mobile viewport */}
      <div className="site-preview-navigation">
        <button
          type="button"
          onClick={onBackToModels}
          aria-label="Voltar"
          className="site-preview-navigation-back"
        >
          <ArrowLeft aria-hidden="true" />
        </button>

        <div
          className="site-preview-navigation-tabs"
          role="tablist"
          aria-label="Escolher modelo de site"
        >
          {(['moderno', 'premium', 'minimalista'] as ModelStyleId[]).map((styleKey) => {
            const active = activeStyle === styleKey;
            const label = styleKey === 'moderno' ? 'Moderno' : styleKey === 'premium' ? 'Premium' : 'Minimalista';
            return (
              <button
                key={styleKey}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectStyle(styleKey)}
                className="site-preview-navigation-tab"
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Preview Stage */}
      <div
        className="site-preview-stage w-full min-w-0 flex-1 flex justify-center items-stretch bg-[#04070E] px-0 py-0"
        style={{ paddingTop: 'var(--preview-navigation-height)' }}
      >
        <div
          ref={previewScrollRef}
          className="@container site-preview-frame relative mx-auto h-full w-full max-w-[375px] min-w-0 rounded-none sm:rounded-2xl overflow-x-hidden border-x border-white/15 shadow-2xl overflow-y-auto overscroll-contain krya-scrollbar"
        >
          <ScrollContainerProvider
            containerRef={previewScrollRef}
          >
            <ScrollProgressHorizon
              accentGradient={`linear-gradient(90deg, ${activeModel.palette.accentBg}, #E5C76B)`}
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStyle}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: CINEMATIC_EASE }}
                className="min-h-full"
              >
                {renderTemplate()}
              </motion.div>
            </AnimatePresence>
          </ScrollContainerProvider>
        </div>
      </div>
    </div>
  );
};
