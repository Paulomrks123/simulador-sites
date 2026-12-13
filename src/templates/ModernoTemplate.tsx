import React, { useRef, useState } from 'react';
import { Menu, X, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GalleryItem, SiteModelData } from '../types/simulator';
import { VisualPlate } from '../components/VisualPlate';
import {
  CloudAtmosphere,\n  DemoInquiryModal,
  GalleryHoverHint,
  GalleryLightbox,
  InlineContactSection,
  InteractiveFaq,
} from './SiteShared';
import {
  CINEMATIC_EASE,
  CinematicReveal,
  HeroDepthStage,
  HeroEntrance,
  HeroParallaxLayer,
  Interactive3DStage,
  KineticHeadline,
  ParallaxLayer,
} from '../components/CinematicMotion';

export interface SiteTemplateProps {
  model: SiteModelData;
  companyName: string;
  categoryName: string;
  onRequestKryaSite: () => void;
}

export const ModernoTemplate: React.FC<SiteTemplateProps> = ({
  model,
  companyName,
  categoryName,
  onRequestKryaSite,
}) => {
  const { palette } = model;
  const heroRef = useRef<HTMLElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [inquiryState, setInquiryState] = useState<{
    open: boolean;
    label: string;
    service?: string | undefined;
  }>({ open: false, label: model.hero.primaryCta });

  const openInquiry = (label: string, service?: string) => {
    setMobileMenuOpen(false);
    setInquiryState({ open: true, label, service });
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(`sim-mod-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const btnTextOnAccent = palette.isDarkPage ? '#111215' : '#FFFFFF';

  return (
    <div
      className="site-demo-shell min-h-full w-full overflow-x-clip"
      data-site-signature={categoryName}
      style={{
        backgroundColor: palette.pageBg,
        color: palette.textPrimary,
        fontFamily: 'var(--font-body)',
        '--site-accent': model.hero.visual.accentHex,
      } as React.CSSProperties}
    >
      {/* Top Bar Contract: 3 zones */}
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-md"
        style={{
          backgroundColor: palette.isDarkPage
            ? 'rgba(17, 18, 21, 0.88)'
            : 'rgba(255, 255, 255, 0.90)',
          borderColor: palette.borderSubtle,
        }}
      >
        <div className="max-w-6xl mx-auto px-4 @3xl:px-8 h-16 flex items-center justify-between gap-4 @3xl:gap-6">
          <button
            type="button"
            onClick={() => scrollToSection('top')}
            className="text-base @3xl:text-lg font-bold tracking-tight whitespace-nowrap shrink-0 truncate max-w-[165px] @3xl:max-w-[240px] min-h-[40px]"
            style={{ fontFamily: 'var(--font-display)', color: palette.textPrimary }}
          >
            {companyName}
          </button>

          <nav className="hidden @5xl:flex items-center gap-7 text-sm font-medium">
            {[
              { id: 'top', label: 'Início' },
              { id: 'sobre', label: 'Apresentação' },
              { id: 'servicos', label: 'Serviços' },
              { id: 'galeria', label: 'Galeria' },
              { id: 'contato', label: 'Contato' },
            ].map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className="whitespace-nowrap shrink-0 hover:opacity-75 transition-opacity"
                style={{ color: palette.textSecondary }}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => openInquiry(model.hero.primaryCta)}
              className="hidden @3xl:inline-flex items-center gap-1.5 min-h-[38px] px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-all hover:opacity-90 active:scale-[0.98]"
              style={{ backgroundColor: palette.accentBg, color: btnTextOnAccent }}
            >
              <span>{model.hero.primaryCta}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="@5xl:hidden p-2 rounded-lg border min-h-[42px] min-w-[42px] flex items-center justify-center"
              style={{ borderColor: palette.borderSubtle, color: palette.textPrimary }}
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: CINEMATIC_EASE }}
              className="@5xl:hidden border-t px-4 py-4 space-y-1.5"
              style={{ backgroundColor: palette.surfaceBg, borderColor: palette.borderSubtle }}
            >
              {[
                { id: 'top', label: 'Início' },
                { id: 'sobre', label: 'Apresentação' },
                { id: 'servicos', label: 'Serviços' },
                { id: 'processo', label: 'Diferenciais' },
                { id: 'galeria', label: 'Galeria' },
                { id: 'faq', label: 'Perguntas frequentes' },
                { id: 'contato', label: 'Contato' },
              ].map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium min-h-[44px]"
                  style={{ color: palette.textPrimary }}
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => openInquiry(model.hero.primaryCta)}
                className="w-full mt-2 min-h-[46px] px-4 py-3 rounded-lg text-sm font-semibold text-center"
                style={{ backgroundColor: palette.accentBg, color: btnTextOnAccent }}
              >
                {model.hero.primaryCta}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Split Contemporary with 5-Plane Parallax & Cursor Depth */}
      <HeroDepthStage
        id="sim-mod-top"
        stageRef={heroRef}
        className="relative border-b overflow-hidden"
        style={{ backgroundColor: palette.heroBg, borderColor: palette.borderSubtle }}
      >
        {/* Plane 1: Volumetric Radial Atmospheric Glow */}
        <HeroParallaxLayer
          heroRef={heroRef}
          depthSpeed={-90}
          cursorFactor={-12}
          className="pointer-events-none absolute -top-24 right-[-10%] w-[440px] h-[440px] rounded-full opacity-22 blur-3xl"
          style={{
            background: `radial-gradient(circle, ${palette.accentBg} 0%, transparent 72%)`,
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 @3xl:px-8 py-10 @3xl:py-20">
          <div className="grid grid-cols-1 @5xl:grid-cols-12 gap-8 @5xl:gap-12 items-center">
            {/* Plane 3: Kinetic Typography & Actions */}
            <HeroParallaxLayer
              heroRef={heroRef}
              depthSpeed={-18}
              cursorFactor={8}
              className="@5xl:col-span-7 space-y-5 @3xl:space-y-6"
            >
              <HeroEntrance delay={0.04}>
                <p
                  className="text-xs @3xl:text-sm font-semibold tracking-wide"
                  style={{ color: palette.accentText }}
                >
                  {model.hero.kicker}
                </p>
              </HeroEntrance>
              <KineticHeadline
                text={model.hero.headline}
                as="h1"
                delay={0.08}
                className="font-bold leading-[1.1] tracking-tight"
                style={{
                  fontFamily: 'var(--font-display)',
                  color: palette.heroText,
                  fontSize: 'clamp(1.65rem, 3.8cqw, 2.95rem)',
                }}
              />
              <HeroEntrance delay={0.2}>
                <p
                  className="text-sm @3xl:text-lg leading-relaxed max-w-xl"
                  style={{ color: palette.heroSubtext }}
                >
                  {model.hero.subheadline}
                </p>
              </HeroEntrance>
              <HeroEntrance delay={0.26} withBlur={false}>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => openInquiry(model.hero.primaryCta)}
                    className="krya-metallic-cta min-h-[46px] max-w-full inline-flex items-center justify-center gap-2 px-4 @3xl:px-6 py-3 rounded-xl text-[13px] @3xl:text-sm font-semibold text-center whitespace-normal min-[360px]:whitespace-nowrap transition-transform duration-150 hover:opacity-95 active:scale-[0.98]"
                    style={{ backgroundColor: palette.accentBg, color: btnTextOnAccent }}
                  >
                    <span>{model.hero.primaryCta}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                  {model.hero.secondaryCta && (
                    <button
                      type="button"
                      onClick={() => scrollToSection('servicos')}
                      className="min-h-[46px] max-w-full inline-flex items-center justify-center gap-2 px-4 @3xl:px-5 py-3 rounded-xl text-[13px] @3xl:text-sm font-medium border text-center whitespace-normal min-[360px]:whitespace-nowrap transition-opacity hover:opacity-80"
                      style={{
                        borderColor: palette.borderSubtle,
                        color: palette.heroText,
                        backgroundColor: palette.surfaceBg,
                      }}
                    >
                      <span>{model.hero.secondaryCta}</span>
                    </button>
                  )}
                </div>
              </HeroEntrance>
            </HeroParallaxLayer>

            <div className="@5xl:col-span-5 relative">
              {/* Plane 2: Architectural Back Framing Plane */}
              <HeroParallaxLayer
                heroRef={heroRef}
                depthSpeed={-46}
                xDepth={-14}
                cursorFactor={-18}
                className="hidden @3xl:block pointer-events-none absolute -inset-3 rounded-2xl border opacity-55"
                style={{ borderColor: palette.borderSubtle }}
              />
              {/* Plane 4: Hero Visual Focal Stage */}
              <HeroParallaxLayer
                heroRef={heroRef}
                depthSpeed={24}
                scaleTo={1.035}
                cursorFactor={16}
              >
                <HeroEntrance delay={0.2}>
                  <Interactive3DStage intensity={3.5} glowColor={`${palette.accentBg}24`}>
                    <div
                      className="group rounded-2xl overflow-hidden border shadow-2xl"
                      style={{ borderColor: palette.borderSubtle, backgroundColor: palette.surfaceBg }}
                    >
                      <VisualPlate
                        spec={model.hero.visual}
                        aspectClassName="aspect-[4/3]"
                        companyName={companyName}
                        priority
                      />
                    </div>
                  </Interactive3DStage>
                </HeroEntrance>
              </HeroParallaxLayer>
              {/* Plane 5: Foreground Floating Depth Caption */}
              <HeroParallaxLayer
                heroRef={heroRef}
                depthSpeed={48}
                xDepth={14}
                cursorFactor={26}
                className="hidden @3xl:block pointer-events-none absolute -bottom-4 -left-4 rounded-xl border px-3.5 py-2 shadow-xl backdrop-blur-md"
                style={{
                  backgroundColor: palette.isDarkPage ? 'rgba(17,18,21,0.9)' : 'rgba(255,255,255,0.92)',
                  borderColor: palette.borderSubtle,
                }}
              >
                <p className="text-[10px] font-mono" style={{ color: palette.accentText }}>
                  {categoryName}
                </p>
                <p className="text-xs font-semibold truncate max-w-[180px]" style={{ color: palette.textPrimary }}>
                  {companyName}
                </p>
              </HeroParallaxLayer>
            </div>
          </div>

          {/* Structured 4-column summary strip below split */}
          <CinematicReveal
            delay={0.1}
            mode="slide-x"
            className="mt-10 pt-8 border-t grid grid-cols-1 @3xl:grid-cols-2 @5xl:grid-cols-4 gap-5"
            style={{ borderColor: palette.borderSubtle }}
          >
            {model.differentialsSection.items.slice(0, 4).map((item, idx) => (
              <div key={item.id} className="flex items-start gap-3">
                <span
                  className="text-xs font-mono font-semibold mt-0.5 tabular-nums"
                  style={{ color: palette.accentText }}
                >
                  0{idx + 1}
                </span>
                <div>
                  <h2 className="text-sm font-semibold" style={{ color: palette.heroText }}>
                    {item.title}
                  </h2>
                  <p className="text-xs mt-1 leading-relaxed" style={{ color: palette.heroSubtext }}>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </CinematicReveal>
        </div>
      </HeroDepthStage>

      {/* Apresentação */}
      <section id="sim-mod-sobre" className="py-12 @3xl:py-20">
        <div className="max-w-6xl mx-auto px-4 @3xl:px-8 grid grid-cols-1 @5xl:grid-cols-12 gap-8 @5xl:gap-12 items-center">
          <ParallaxLayer range={[-18, 18]} className="@5xl:col-span-5 order-2 @5xl:order-1">
            <CinematicReveal>
              <div
                className="group rounded-2xl overflow-hidden border shadow-lg"
                style={{ borderColor: palette.borderSubtle }}
              >
                <VisualPlate
                  spec={model.about.visual}
                  aspectClassName="aspect-[4/3]"
                  companyName={companyName}
                />
              </div>
            </CinematicReveal>
          </ParallaxLayer>
          <CinematicReveal className="@5xl:col-span-7 order-1 @5xl:order-2 space-y-4">
            <p className="text-xs font-semibold tracking-wide" style={{ color: palette.accentText }}>
              {model.about.sectionTitle}
            </p>
            <h2
              className="font-bold tracking-tight leading-snug"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.35rem, 2.6cqw, 2.05rem)',
              }}
            >
              {model.about.headline}
            </h2>
            <div className="space-y-3 text-sm @3xl:text-base leading-relaxed" style={{ color: palette.textSecondary }}>
              {model.about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <p
              className="text-xs pt-2 border-t leading-relaxed"
              style={{ borderColor: palette.borderSubtle, color: palette.textMuted }}
            >
              {model.about.illustrativeNote}
            </p>
          </CinematicReveal>
        </div>
      </section>

      {/* Serviços — Bento Grid Assimétrico */}
      <section
        id="sim-mod-servicos"
        className="py-12 @3xl:py-20 border-y"
        style={{ backgroundColor: palette.surfaceAltBg, borderColor: palette.borderSubtle }}
      >
        <div className="max-w-6xl mx-auto px-4 @3xl:px-8">
          <CinematicReveal mode="clip" className="max-w-2xl mb-8 @3xl:mb-10">
            <h2
              className="font-bold tracking-tight"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.35rem, 2.6cqw, 2.05rem)',
              }}
            >
              {model.servicesSection.title}
            </h2>
            <p className="text-sm @3xl:text-base mt-2" style={{ color: palette.textSecondary }}>
              {model.servicesSection.subtitle}
            </p>
          </CinematicReveal>

          <div className="grid grid-cols-1 @3xl:grid-cols-2 @5xl:grid-cols-3 gap-5">
            {model.servicesSection.items.map((srv, idx) => {
              const isWide = idx === 0 || idx === 3;
              return (
                <CinematicReveal
                  key={srv.id}
                  delay={idx * 0.05}
                  mode="scale-unfold"
                  className={isWide ? '@5xl:col-span-2 flex' : '@5xl:col-span-1 flex'}
                >
                  <Interactive3DStage intensity={2.5} glowColor={`${palette.accentBg}18`} className="w-full flex">
                    <div
                      className="w-full rounded-2xl p-5 @3xl:p-6 border flex flex-col justify-between transition-shadow duration-200 hover:shadow-xl"
                      style={{
                        backgroundColor: palette.surfaceBg,
                        borderColor: palette.borderSubtle,
                      }}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs mb-3">
                          <span className="font-mono tabular-nums" style={{ color: palette.textMuted }}>
                            0{idx + 1}
                          </span>
                          {srv.highlight && (
                            <span className="font-medium" style={{ color: palette.accentText }}>
                              {srv.highlight}
                            </span>
                          )}
                        </div>
                        <h3
                          className="text-lg @3xl:text-xl font-bold tracking-tight"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {srv.name}
                        </h3>
                        <p className="text-sm mt-2.5 leading-relaxed" style={{ color: palette.textSecondary }}>
                          {srv.description}
                        </p>
                      </div>
                      <div className="pt-5 mt-5 border-t" style={{ borderColor: palette.borderSubtle }}>
                        <button
                          type="button"
                          onClick={() => openInquiry(srv.ctaLabel, srv.name)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-75 min-h-[40px]"
                          style={{ color: palette.accentText }}
                        >
                          <span>{srv.ctaLabel}</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </Interactive3DStage>
                </CinematicReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Galeria / Portfólio */}
      <section id="sim-mod-galeria" className="py-12 @3xl:py-20">
        <div className="max-w-6xl mx-auto px-4 @3xl:px-8">
          <CinematicReveal className="flex flex-col @3xl:flex-row @3xl:items-end justify-between gap-4 mb-8 @3xl:mb-10">
            <div>
              <h2
                className="font-bold tracking-tight"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.35rem, 2.6cqw, 2.05rem)',
                }}
              >
                {model.gallerySection.title}
              </h2>
              <p className="text-sm @3xl:text-base mt-2" style={{ color: palette.textSecondary }}>
                {model.gallerySection.subtitle}
              </p>
            </div>
            <p className="text-xs" style={{ color: palette.textMuted }}>
              Clique em qualquer item para ampliar
            </p>
          </CinematicReveal>

          <div className="grid grid-cols-1 @3xl:grid-cols-2 gap-6">
            {model.gallerySection.items.map((item, idx) => (
              <CinematicReveal key={item.id} delay={idx * 0.05} className="flex">
                <Interactive3DStage intensity={2} glowColor={`${palette.accentBg}16`} className="w-full flex">
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="group w-full text-left rounded-2xl overflow-hidden border transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
                    style={{ backgroundColor: palette.surfaceBg, borderColor: palette.borderSubtle }}
                  >
                    <div className="relative">
                      <VisualPlate
                        spec={item.visual}
                        aspectClassName="aspect-[16/10]"
                        companyName={companyName}
                      />
                      <div className="absolute top-3 right-3">
                        <GalleryHoverHint />
                      </div>
                    </div>
                    <div className="p-4 @3xl:p-5">
                      <h3 className="text-base font-semibold">{item.title}</h3>
                      <p className="text-xs @3xl:text-sm mt-1" style={{ color: palette.textSecondary }}>
                        {item.subtitle}
                      </p>
                    </div>
                  </button>
                </Interactive3DStage>
              </CinematicReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Diferenciais + Como Funciona */}
      <section
        id="sim-mod-processo"
        className="py-12 @3xl:py-20 border-y"
        style={{ backgroundColor: palette.surfaceAltBg, borderColor: palette.borderSubtle }}
      >
        <div className="max-w-6xl mx-auto px-4 @3xl:px-8 space-y-14">
          <CinematicReveal>
            <h2
              className="font-bold tracking-tight"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.35rem, 2.6cqw, 2.05rem)',
              }}
            >
              {model.processSection.title}
            </h2>
            <p className="text-sm @3xl:text-base mt-2 mb-8" style={{ color: palette.textSecondary }}>
              {model.processSection.subtitle}
            </p>

            <div className="grid grid-cols-1 @3xl:grid-cols-2 @5xl:grid-cols-4 gap-5">
              {model.processSection.steps.map((st) => (
                <div
                  key={st.stepNumber}
                  className="p-5 rounded-xl border transition-transform duration-200 hover:-translate-y-0.5"
                  style={{ backgroundColor: palette.surfaceBg, borderColor: palette.borderSubtle }}
                >
                  <span
                    className="text-xs font-mono font-semibold tabular-nums"
                    style={{ color: palette.accentText }}
                  >
                    Etapa {st.stepNumber}
                  </span>
                  <h3 className="text-base font-bold mt-2">{st.title}</h3>
                  <p className="text-sm mt-1.5 leading-relaxed" style={{ color: palette.textSecondary }}>
                    {st.description}
                  </p>
                </div>
              ))}
            </div>
          </CinematicReveal>

          <CinematicReveal className="pt-10 border-t" style={{ borderColor: palette.borderSubtle }}>
            <div className="grid grid-cols-1 @5xl:grid-cols-12 gap-6 items-start">
              <div className="@5xl:col-span-4">
                <h3
                  className="text-xl font-bold tracking-tight"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {model.differentialsSection.title}
                </h3>
                <p className="text-sm mt-2" style={{ color: palette.textSecondary }}>
                  {model.differentialsSection.subtitle}
                </p>
              </div>
              <div className="@5xl:col-span-8 grid grid-cols-1 @3xl:grid-cols-2 gap-4">
                {model.differentialsSection.items.map((d) => (
                  <div key={d.id} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 shrink-0 mt-1" style={{ color: palette.accentText }} />
                    <div>
                      <p className="text-sm font-semibold">{d.title}</p>
                      <p className="text-xs mt-1 leading-relaxed" style={{ color: palette.textSecondary }}>
                        {d.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CinematicReveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="sim-mod-faq" className="py-12 @3xl:py-20">
        <CinematicReveal className="max-w-6xl mx-auto px-4 @3xl:px-8 grid grid-cols-1 @5xl:grid-cols-12 gap-8">
          <div className="@5xl:col-span-4">
            <h2
              className="font-bold tracking-tight"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.35rem, 2.6cqw, 2.05rem)',
              }}
            >
              {model.faqSection.title}
            </h2>
            <p className="text-sm mt-2 leading-relaxed" style={{ color: palette.textSecondary }}>
              Esclarecimentos principais sobre o funcionamento da {companyName}.
            </p>
          </div>
          <div className="@5xl:col-span-8">
            <InteractiveFaq items={model.faqSection.items} palette={palette} variant="boxed" />
          </div>
        </CinematicReveal>
      </section>

      {/* Closing CTA */}
      <section className="relative isolate overflow-hidden pb-12 @3xl:pb-20 px-4 @3xl:px-8">
        <CloudAtmosphere palette={palette} />
        <CinematicReveal className="relative z-10">
          <div
            className="max-w-6xl mx-auto rounded-2xl p-6 @3xl:p-12 border flex flex-col @5xl:flex-row @5xl:items-center justify-between gap-6"
            style={{ backgroundColor: palette.surfaceAltBg, borderColor: palette.borderSubtle }}
          >
            <div className="max-w-2xl">
              <h2
                className="font-bold tracking-tight"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.35rem, 2.6cqw, 2.05rem)',
                }}
              >
                {model.closingSection.headline}
              </h2>
              <p className="text-sm @3xl:text-base mt-2" style={{ color: palette.textSecondary }}>
                {model.closingSection.description}
              </p>
            </div>
            <button
              type="button"
              onClick={() => openInquiry('Quero criar meu site')}
              className="krya-metallic-cta min-h-[52px] max-w-full inline-flex items-center justify-center gap-2.5 px-7 @3xl:px-9 py-4 rounded-full text-sm @3xl:text-base font-bold tracking-wide text-center whitespace-normal min-[360px]:whitespace-nowrap shadow-lg shadow-[#D4AF37]/20 transition-all duration-300 hover:brightness-110 hover:-translate-y-0.5 active:scale-[0.98]"
              style={{ background: 'linear-gradient(110deg, #F1D98A 0%, #D4AF37 48%, #B88A24 100%)', color: '#101114' }}
            >
              <span>Quero criar meu site</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </CinematicReveal>
      </section>

      <InlineContactSection
        id="sim-mod-contato"
        companyName={companyName}
        model={model}
        variant="moderno"
      />

      {/* Footer */}
      <footer
        className="py-10 px-4 @3xl:px-8 border-t"
        style={{
          backgroundColor: palette.footerBg,
          color: palette.footerText,
          borderColor: palette.borderSubtle,
        }}
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 @3xl:grid-cols-3 gap-8 text-sm">
          <div>
            <p className="text-base font-bold" style={{ fontFamily: 'var(--font-display)' }}>
              {companyName}
            </p>
            <p className="text-xs mt-2 opacity-75 leading-relaxed">{model.footer.tagline}</p>
          </div>
          <div className="space-y-1.5 text-xs opacity-80">
            <p className="font-semibold opacity-100">Navegação</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5">
              <button type="button" onClick={() => scrollToSection('top')} className="hover:underline">
                Início
              </button>
              <button type="button" onClick={() => scrollToSection('sobre')} className="hover:underline">
                Apresentação
              </button>
              <button type="button" onClick={() => scrollToSection('servicos')} className="hover:underline">
                Serviços
              </button>
              <button type="button" onClick={() => scrollToSection('galeria')} className="hover:underline">
                Galeria
              </button>
              <button type="button" onClick={() => scrollToSection('faq')} className="hover:underline">
                Dúvidas
              </button>
              <button type="button" onClick={() => scrollToSection('contato')} className="hover:underline">
                Contato
              </button>
            </div>
          </div>
          <div className="space-y-1 text-xs opacity-75">
            <p className="font-semibold opacity-100">Informações ilustrativas</p>
            <p>{model.footer.illustrativeContact.locationLabel}</p>
            <p>{model.footer.illustrativeContact.scheduleLabel}</p>
            <p>{model.footer.illustrativeContact.channelLabel}</p>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-white/10 flex flex-col @3xl:flex-row justify-between gap-2 text-[11px] opacity-60">
          <span>© {new Date().getFullYear()} {companyName}. Todos os direitos reservados.</span>
          <span>Modelo Moderno · Demonstração comercial</span>
        </div>
      </footer>

      <DemoInquiryModal
        isOpen={inquiryState.open}
        onClose={() => setInquiryState((s) => ({ ...s, open: false }))}
        companyName={companyName}
        actionLabel={inquiryState.label}
        serviceName={inquiryState.service}
        palette={palette}
        onRequestKryaSite={onRequestKryaSite}
      />

      <GalleryLightbox
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
        companyName={companyName}
        palette={palette}
      />
    </div>
  );
};
