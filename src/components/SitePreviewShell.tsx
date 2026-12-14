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
    <div className="site-preview-shell min-h-screen bg-[#050811] flex flex-col overflow-x-clip">
      {/* Top navigation: all four controls share one row and one vertical alignment */}
      <div className="site-preview-toolbar sticky top-0 z-40 h-12 shrink-0 bg-[#070B15]/95 backdrop-blur-xl border-b border-white/12 px-1.5 sm:px-3 pt-0.5 flex flex-nowrap items-start gap-1">
        <button
          type="button"
          onClick={onBackToModels}
          className="inline-flex h-10 shrink-0 translate-y-[-3px] items-center justify-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2 text-[11px] min-[380px]:text-xs font-semibold text-slate-200 whitespace-nowrap transition-colors hover:bg-white/10"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Voltar</span>
        </button>

        <div
          className="flex h-10 min-w-0 flex-1 translate-y-[-3px] flex-nowrap items-center gap-0.5"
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
                className={`inline-flex h-10 min-w-0 flex-1 items-center justify-center rounded-lg px-0.5 text-[10px] min-[380px]:text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                  active
                    ? 'bg-gradient-to-r from-[#E5C76B] to-[#C8A130] text-[#050811] shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Preview Stage */}
      <div
        className="site-preview-stage w-full min-w-0 flex-1 flex justify-center items-start bg-[#04070E] px-2 py-3"
      >
        <div
          ref={previewScrollRef}
          className="@container site-preview-frame relative mx-auto w-full max-w-[375px] min-w-0 rounded-2xl overflow-x-hidden border border-white/15 shadow-2xl overflow-y-auto overscroll-contain krya-scrollbar"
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
