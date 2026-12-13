import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Monitor,
  Tablet,
  Smartphone,
  MessageCircle,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CategoryBundle, ModelStyleId } from '../types/simulator';
import { ModernoTemplate } from '../templates/ModernoTemplate';
import { PremiumTemplate } from '../templates/PremiumTemplate';
import { MinimalistaTemplate } from '../templates/MinimalistaTemplate';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  getActiveWhatsAppNumber,
} from '../config/krya';
import {
  CINEMATIC_EASE,
  ScrollContainerProvider,
  ScrollProgressHorizon,
} from './CinematicMotion';

type ViewportMode = 'desktop' | 'tablet' | 'mobile375' | 'mobile320';

interface SitePreviewShellProps {
  bundle: CategoryBundle;
  activeStyle: ModelStyleId;
  companyName: string;
  onSelectStyle: (style: ModelStyleId) => void;
  onBackToModels: () => void;
  onRequestWhatsApp: (modelLabel: string) => void;
}

const VIEWPORT_WIDTHS: Record<ViewportMode, string> = {
  desktop: 'w-full',
  tablet: 'w-full max-w-[768px]',
  mobile375: 'w-full max-w-[375px]',
  mobile320: 'w-full max-w-[320px]',
};

export const SitePreviewShell: React.FC<SitePreviewShellProps> = ({
  bundle,
  activeStyle,
  companyName,
  onSelectStyle,
  onBackToModels,
  onRequestWhatsApp,
}) => {
  const [viewportMode, setViewportMode] = useState<ViewportMode>('desktop');
  const previewScrollRef = useRef<HTMLDivElement>(null);
  const activeModel = bundle.models[activeStyle];
  const modelLabel = `Modelo ${Number(activeModel.modelNumber)}: ${activeModel.styleLabel}`;

  const activePhone = getActiveWhatsAppNumber();
  const directWhatsAppUrl = buildWhatsAppUrl(
    activePhone,
    buildWhatsAppMessage(companyName, bundle.name, modelLabel)
  );

  useEffect(() => {
    if (viewportMode === 'desktop') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (previewScrollRef.current) {
      previewScrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeStyle, viewportMode]);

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
      {/* Compact Simulator Bar (stays <= 15% mobile height) */}
      <div className="site-preview-toolbar sticky top-0 z-40 min-h-14 h-auto bg-[#070B15]/92 backdrop-blur-xl border-b border-white/12 px-2.5 sm:px-6 py-1.5 flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onBackToModels}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Voltar aos 3 modelos</span>
            <span className="sm:hidden">Modelos</span>
          </button>
          <span className="hidden xl:inline-block text-xs text-slate-400 truncate max-w-[180px]">
            {companyName}
          </span>
        </div>

        {/* Switch between the 3 ready models */}
        <div
          className="flex items-center gap-1 p-1 rounded-lg bg-[#04070E] border border-white/10 overflow-x-auto krya-scrollbar min-w-0 max-w-[144px] min-[360px]:max-w-[178px] sm:max-w-none"
          role="tablist"
          aria-label="Escolher modelo pronto"
        >
          {(['moderno', 'premium', 'minimalista'] as ModelStyleId[]).map((styleKey) => {
            const m = bundle.models[styleKey];
            const active = activeStyle === styleKey;
            return (
              <button
                key={styleKey}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectStyle(styleKey)}
                className={`px-2 sm:px-3 py-1 rounded-md text-[11px] sm:text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                  active
                    ? 'bg-gradient-to-r from-[#E5C76B] to-[#C8A130] text-[#050811] shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {m.styleLabel}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden lg:flex items-center gap-1 p-1 rounded-lg bg-[#04070E] border border-white/10">
            <button
              type="button"
              onClick={() => setViewportMode('desktop')}
              title="Visualização Desktop"
              className={`p-1.5 rounded-md transition-colors ${
                viewportMode === 'desktop' ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
              }`}
              aria-label="Desktop"
            >
              <Monitor className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewportMode('tablet')}
              title="Visualização Tablet (768px)"
              className={`p-1.5 rounded-md transition-colors ${
                viewportMode === 'tablet' ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
              }`}
              aria-label="Tablet 768px"
            >
              <Tablet className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewportMode('mobile375')}
              title="Visualização Celular (375px)"
              className={`inline-flex items-center gap-1 px-1.5 py-1 rounded-md text-[10px] font-mono transition-colors ${
                viewportMode === 'mobile375' ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
              }`}
              aria-label="Celular 375px"
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>375</span>
            </button>
            <button
              type="button"
              onClick={() => setViewportMode('mobile320')}
              title="Visualização Celular Compacto (320px)"
              className={`inline-flex items-center gap-1 px-1.5 py-1 rounded-md text-[10px] font-mono transition-colors ${
                viewportMode === 'mobile320' ? 'bg-white/15 text-white' : 'text-slate-400 hover:text-white'
              }`}
              aria-label="Celular 320px"
            >
              <span>320</span>
            </button>
          </div>

          {directWhatsAppUrl ? (
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="krya-metallic-cta inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 sm:px-5 py-2 rounded-full bg-gradient-to-r from-[#34EA80] to-[#1EC860] text-[#052313] text-[11px] sm:text-xs font-bold whitespace-nowrap shrink-0 shadow-[0_10px_28px_-8px_rgba(34,197,94,0.45)] hover:brightness-105 transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="hidden min-[380px]:inline">QUERO MEU SITE</span>
              <span className="min-[380px]:hidden">QUERO</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onRequestWhatsApp(modelLabel)}
              className="krya-metallic-cta inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 sm:px-5 py-2 rounded-full bg-gradient-to-r from-[#34EA80] to-[#1EC860] text-[#052313] text-[11px] sm:text-xs font-bold whitespace-nowrap shrink-0 shadow-[0_10px_28px_-8px_rgba(34,197,94,0.45)] hover:brightness-105 transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span className="hidden min-[380px]:inline">QUERO MEU SITE</span>
              <span className="min-[380px]:hidden">QUERO</span>
            </button>
          )}
        </div>
      </div>

      {/* Interactive Preview Stage */}
      <div
        className={`flex-1 flex justify-center ${
          viewportMode === 'desktop' ? '' : 'py-6 px-3 bg-[#04070E]'
        }`}
      >
        <div
          ref={previewScrollRef}
          className={`@container ${VIEWPORT_WIDTHS[viewportMode]} transition-[max-width] duration-300 ${
            viewportMode === 'desktop'
              ? 'min-h-full'
              : 'rounded-2xl overflow-x-clip border border-white/15 shadow-2xl max-h-[calc(100vh-104px)] overflow-y-auto krya-scrollbar'
          }`}
        >
          <ScrollContainerProvider
            containerRef={viewportMode === 'desktop' ? undefined : previewScrollRef}
          >
            {viewportMode === 'desktop' && (
              <ScrollProgressHorizon
                accentGradient={`linear-gradient(90deg, ${activeModel.palette.accentBg}, #E5C76B)`}
              />
            )}
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeStyle}-${viewportMode}`}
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
