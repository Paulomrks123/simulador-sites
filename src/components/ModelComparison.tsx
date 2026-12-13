import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  MessageCircle,
  Eye,
} from 'lucide-react';
import { motion } from 'motion/react';
import { CategoryBundle, ModelStyleId } from '../types/simulator';
import { ModernoTemplate } from '../templates/ModernoTemplate';
import { PremiumTemplate } from '../templates/PremiumTemplate';
import { MinimalistaTemplate } from '../templates/MinimalistaTemplate';
import { SiteSalesCTA } from './SiteSalesCTA';
import {
  AtmosphericBackdrop,
  CINEMATIC_EASE,
  CinematicReveal,
  HeroDepthStage,
  HeroEntrance,
  HeroParallaxLayer,
  Interactive3DStage,
  KineticHeadline,
  ScrollContainerProvider,
  ScrollProgressHorizon,
} from '../components/CinematicMotion';

interface ModelComparisonProps {
  bundle: CategoryBundle;
  companyName: string;
  onChangeCategory: () => void;
  onOpenModel: (styleId: ModelStyleId) => void;
  onRequestWhatsApp: (modelLabel: string) => void;
}

const MODEL_ORDER: ModelStyleId[] = ['moderno', 'premium', 'minimalista'];

interface ScaledSiteThumbnailProps {
  bundle: CategoryBundle;
  styleId: ModelStyleId;
  companyName: string;
}

const ScaledSiteThumbnail: React.FC<ScaledSiteThumbnailProps> = ({
  bundle,
  styleId,
  companyName,
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.28);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      if (width > 0) {
        setScale(width / 1200);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const model = bundle.models[styleId];
  const commonProps = {
    model,
    companyName,
    categoryName: bundle.name,
    onRequestKryaSite: () => undefined,
  };

  return (
    <ScrollContainerProvider isStaticThumbnail>
      <div
        ref={hostRef}
        className="relative w-full aspect-[16/10] overflow-hidden bg-[#050811] select-none"
      >
        <div
          className="@container pointer-events-none origin-top-left"
          style={{
            width: '1200px',
            height: '750px',
            transform: `scale(${scale})`,
          }}
          aria-hidden="true"
        >
          {styleId === 'moderno' && <ModernoTemplate {...commonProps} />}
          {styleId === 'premium' && <PremiumTemplate {...commonProps} />}
          {styleId === 'minimalista' && <MinimalistaTemplate {...commonProps} />}
        </div>
      </div>
    </ScrollContainerProvider>
  );
};

export const ModelComparison: React.FC<ModelComparisonProps> = ({
  bundle,
  companyName,
  onChangeCategory,
  onOpenModel,
  onRequestWhatsApp,
}) => {
  const introRef = useRef<HTMLElement>(null);

  return (
    <div className="min-h-screen bg-[#050811] text-slate-100 flex flex-col relative overflow-x-clip">
      <ScrollProgressHorizon />
      <AtmosphericBackdrop
        primaryGlow="rgba(29, 78, 216, 0.20)"
        secondaryGlow="rgba(212, 175, 55, 0.16)"
      />

      {/* Top Bar */}
      <header className="relative z-30 border-b border-white/10 bg-[#050811]/85 backdrop-blur-xl sticky top-0">
        <div className="max-w-[1440px] mx-auto krya-safe-px h-16 flex items-center justify-between gap-2.5 sm:gap-6">
          <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
            <button
              type="button"
              onClick={onChangeCategory}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white whitespace-nowrap shrink-0 transition-colors min-h-[44px]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Trocar nicho</span>
            </button>
            <span className="h-4 w-px bg-white/15 hidden sm:inline-block" aria-hidden="true" />
            <span className="hidden sm:inline-block text-xs text-slate-400 truncate">
              {companyName} · {bundle.name}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.15, ease: CINEMATIC_EASE }}
              onClick={() => onRequestWhatsApp('Interesse geral nos modelos')}
              className="krya-metallic-cta inline-flex items-center gap-1.5 sm:gap-2 min-h-[40px] px-3 min-[375px]:px-4 py-2 rounded-lg bg-gradient-to-r from-[#E5C76B] via-[#D4AF37] to-[#B08A22] text-[#050811] text-[11px] min-[375px]:text-xs font-bold whitespace-nowrap shrink-0 shadow-lg shadow-[#D4AF37]/20 hover:brightness-105 transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>QUERO MEU SITE</span>
            </motion.button>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-1 max-w-[1440px] w-full mx-auto krya-safe-px py-8 sm:py-12 lg:py-16 space-y-10 sm:space-y-12 krya-safe-pb">
        {/* Personalized Parallax Header */}
        <HeroDepthStage stageRef={introRef} className="relative space-y-3 max-w-3xl">
          <HeroParallaxLayer heroRef={introRef} depthSpeed={-16} cursorFactor={8}>
            <HeroEntrance delay={0.04}>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#E5C76B]">
                <span className="font-semibold">{bundle.name}</span>
                <span aria-hidden="true">·</span>
                <span className="text-slate-400">{bundle.segmentTag}</span>
              </div>
            </HeroEntrance>
            <KineticHeadline
              text={`Três sites prontos para ${companyName}`}
              as="h1"
              delay={0.1}
              className="font-bold tracking-tight text-white leading-[1.1] mt-2"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.65rem, 3.6vw, 2.85rem)',
              }}
            />
            <HeroEntrance delay={0.2}>
              <p className="text-sm sm:text-base text-slate-300/95 leading-relaxed mt-2.5">
                Clique em qualquer modelo abaixo para abrir o site completo e navegar por todas as seções já personalizadas com o nome da sua empresa.
              </p>
            </HeroEntrance>
          </HeroParallaxLayer>
        </HeroDepthStage>

        {/* Three Live Built Site Previews with 3D Depth */}
        <section className="grid grid-cols-1 min-[600px]:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {MODEL_ORDER.map((styleId, idx) => {
            const m = bundle.models[styleId];
            const isFeatured = Boolean(m.isFeatured);
            const modelTitle = `Modelo ${Number(m.modelNumber)}: ${m.styleLabel}`;
            return (
              <CinematicReveal key={m.id} delay={0.08 + idx * 0.08} mode="scale-unfold" className="flex">
                <Interactive3DStage
                  intensity={3.5}
                  glowColor={isFeatured ? 'rgba(229, 199, 107, 0.18)' : 'rgba(147, 197, 253, 0.12)'}
                  className="w-full flex"
                >
                  <article
                    className={`w-full rounded-2xl border flex flex-col justify-between overflow-hidden transition-all duration-300 ${
                      isFeatured
                        ? 'bg-gradient-to-b from-[#131E36] to-[#0B1120] border-[#D4AF37]/65 shadow-[0_28px_70px_-20px_rgba(212,175,55,0.22)] xl:-translate-y-1.5'
                        : 'bg-[#0B1120]/95 border-white/10 hover:border-white/25 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.7)]'
                    }`}
                  >
                    <div>
                      <div className="px-5 sm:px-6 pt-6 pb-4 flex items-baseline justify-between gap-3">
                        <div>
                          <p className="text-[11px] font-mono tracking-wider text-slate-400">
                            MODELO {m.modelNumber}
                          </p>
                          <h2
                            className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-0.5"
                            style={{ fontFamily: 'var(--font-display)' }}
                          >
                            {m.styleLabel.toUpperCase()}
                          </h2>
                        </div>
                        {isFeatured && (
                          <span className="text-xs font-semibold text-[#E5C76B] whitespace-nowrap">
                            Destaque KRYA
                          </span>
                        )}
                      </div>

                      {/* Live Scaled Built Site Render */}
                      <div className="px-5 sm:px-6">
                        <div className="group relative w-full rounded-xl overflow-hidden border border-white/15 block text-left shadow-inner">
                          <ScaledSiteThumbnail
                            bundle={bundle}
                            styleId={m.id}
                            companyName={companyName}
                          />
                          <button
                            type="button"
                            onClick={() => onOpenModel(m.id)}
                            aria-label={`Abrir ${modelTitle}`}
                            className="absolute inset-0 z-10 w-full h-full bg-black/0 group-hover:bg-black/45 transition-colors duration-200 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
                          >
                            <span className="opacity-0 group-hover:opacity-100 transition-all duration-200 translate-y-1 group-hover:translate-y-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#050811]/95 text-white text-xs font-semibold border border-white/20 shadow-xl">
                              <Eye className="w-3.5 h-3.5 text-[#E5C76B]" />
                              <span>Abrir site completo</span>
                            </span>
                          </button>
                        </div>
                      </div>

                      {/* Description & Highlights */}
                      <div className="p-5 sm:p-6 space-y-4">
                        <p className="text-sm text-slate-300 leading-relaxed">{m.shortDescription}</p>
                        <ul className="space-y-2">
                          {m.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2 text-xs text-slate-300">
                              <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="px-5 sm:px-6 pb-6 pt-2 space-y-2.5">
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.985 }}
                        transition={{ duration: 0.14 }}
                        onClick={() => onOpenModel(m.id)}
                        className={`krya-metallic-cta w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all ${
                          isFeatured
                            ? 'bg-gradient-to-r from-[#E5C76B] via-[#D4AF37] to-[#B08A22] text-[#050811] shadow-lg shadow-[#D4AF37]/20 hover:brightness-105'
                            : 'bg-white text-[#050811] hover:bg-slate-100'
                        }`}
                      >
                        <span>Visualizar site</span>
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                      <button
                        type="button"
                        onClick={() => onRequestWhatsApp(modelTitle)}
                        className="w-full min-h-[40px] py-2 text-xs font-semibold text-slate-300 hover:text-[#E5C76B] transition-colors"
                      >
                        QUERO MEU SITE neste modelo
                      </button>
                    </div>
                  </article>
                </Interactive3DStage>
              </CinematicReveal>
            );
          })}
        </section>
      </main>

      <SiteSalesCTA onRequestWhatsApp={onRequestWhatsApp} />
    </div>
  );
};
