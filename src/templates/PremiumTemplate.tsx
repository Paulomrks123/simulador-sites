import React, { useRef, useState } from 'react';
import { Menu, X, ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GalleryItem } from '../types/simulator';
import { VisualPlate } from '../components/VisualPlate';
import {
  CloudAtmosphere,\n  DemoInquiryModal,
  GalleryHoverHint,
  GalleryLightbox,
  InlineContactSection,
  InteractiveFaq,
} from './SiteShared';
import { SiteTemplateProps } from './ModernoTemplate';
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

export const PremiumTemplate: React.FC<SiteTemplateProps> = ({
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
    const el = document.getElementById(`sim-prem-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const heroBtnBg = palette.isDarkHero ? '#F8F6F0' : palette.accentBg;
  const heroBtnText = palette.isDarkHero ? '#0B111C' : '#FFFFFF';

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
      {/* Luxury Editorial Header */}
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-md"
        style={{
          backgroundColor: palette.isDarkHero
            ? 'rgba(10, 14, 22, 0.88)'
            : 'rgba(250, 249, 246, 0.90)',
          borderColor: palette.isDarkHero ? 'rgba(255,255,255,0.10)' : palette.borderSubtle,
          color: palette.isDarkHero ? palette.heroText : palette.textPrimary,
        }}
      >
        <div className="max-w-6xl mx-auto px-4 @3xl:px-10 h-16 flex items-center justify-between gap-4 @3xl:gap-6">
          <button
            type="button"
            onClick={() => scrollToSection('top')}
            className="text-xl @3xl:text-2xl font-semibold tracking-tight whitespace-nowrap shrink-0 truncate max-w-[175px] @3xl:max-w-[260px] min-h-[40px]"
            style={{ fontFamily: 'var(--font-serif-editorial)' }}
          >
            {companyName}
          </button>

          <nav className="hidden @5xl:flex items-center gap-8 text-[13px] tracking-wide">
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
                className="whitespace-nowrap shrink-0 opacity-80 hover:opacity-100 transition-opacity"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => openInquiry(model.hero.primaryCta)}
              className="hidden @3xl:inline-flex items-center gap-2 min-h-[38px] px-4 py-2 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 border transition-all hover:opacity-90 active:scale-[0.98]"
              style={{
                borderColor: palette.isDarkHero ? 'rgba(255,255,255,0.28)' : palette.accentBorder,
                backgroundColor: palette.isDarkHero ? 'rgba(255,255,255,0.08)' : palette.accentBg,
                color: '#FFFFFF',
              }}
            >
              <span>{model.hero.primaryCta}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="@5xl:hidden p-2 border rounded-md min-h-[42px] min-w-[42px] flex items-center justify-center"
              style={{
                borderColor: palette.isDarkHero ? 'rgba(255,255,255,0.22)' : palette.borderSubtle,
              }}
              aria-label="Abrir navegação"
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
              style={{
                backgroundColor: palette.heroBg,
                color: palette.heroText,
                borderColor: 'rgba(255,255,255,0.1)',
              }}
            >
              {[
                { id: 'top', label: 'Início' },
                { id: 'sobre', label: 'Apresentação' },
                { id: 'servicos', label: 'Serviços' },
                { id: 'diferenciais', label: 'Diferenciais' },
                { id: 'galeria', label: 'Galeria' },
                { id: 'faq', label: 'Perguntas frequentes' },
                { id: 'contato', label: 'Contato' },
              ].map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className="block w-full text-left px-3 py-2.5 text-sm font-medium opacity-90 min-h-[44px]"
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => openInquiry(model.hero.primaryCta)}
                className="w-full mt-2 min-h-[46px] px-4 py-3 text-sm font-semibold text-center"
                style={{ backgroundColor: heroBtnBg, color: heroBtnText }}
              >
                {model.hero.primaryCta}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Cinematic Atmospheric Hero with 5-Plane Parallax & Cursor Depth */}
      <HeroDepthStage
        id="sim-prem-top"
        stageRef={heroRef}
        className="relative pt-10 pb-14 @3xl:pt-20 @3xl:pb-24 px-4 @3xl:px-10 overflow-hidden"
        style={{ backgroundColor: palette.heroBg, color: palette.heroText }}
      >
        {/* Plane 1: Background Atmospheric Radial Glow Layer */}
        <HeroParallaxLayer
          heroRef={heroRef}
          depthSpeed={-95}
          cursorFactor={-10}
          className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[900px] h-[440px] opacity-30 blur-3xl"
          style={{
            background: `radial-gradient(ellipse 65% 55% at 50% 40%, ${palette.accentBg} 0%, transparent 72%)`,
          }}
        />

        {/* Plane 2: Subtle Architectural Horizon Lines */}
        <HeroParallaxLayer
          heroRef={heroRef}
          depthSpeed={-46}
          xDepth={-14}
          cursorFactor={-18}
          className="pointer-events-none absolute inset-x-0 top-12 h-px opacity-25"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(229,199,107,0.6), transparent)',
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Plane 3: Kinetic Editorial Typography */}
          <HeroParallaxLayer
            heroRef={heroRef}
            depthSpeed={-20}
            cursorFactor={8}
            className="max-w-3xl space-y-5 @3xl:space-y-6"
          >
            <HeroEntrance delay={0.04}>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 opacity-50" style={{ backgroundColor: palette.heroText }} />
                <p className="text-[11px] @3xl:text-xs tracking-[0.16em] uppercase opacity-75">
                  {model.hero.kicker}
                </p>
              </div>
            </HeroEntrance>

            <KineticHeadline
              text={model.hero.headline}
              as="h1"
              delay={0.08}
              className="font-semibold leading-[1.06] tracking-tight"
              style={{
                fontFamily: 'var(--font-serif-editorial)',
                fontSize: 'clamp(1.95rem, 4.6cqw, 3.65rem)',
              }}
            />

            <HeroEntrance delay={0.2}>
              <p
                className="text-sm @3xl:text-lg leading-relaxed max-w-2xl"
                style={{ color: palette.heroSubtext }}
              >
                {model.hero.subheadline}
              </p>
            </HeroEntrance>

            <HeroEntrance delay={0.26} withBlur={false}>
              <div className="flex flex-wrap items-center gap-3 @3xl:gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => openInquiry(model.hero.primaryCta)}
                  className="krya-metallic-cta min-h-[46px] max-w-full inline-flex items-center justify-center gap-2.5 px-5 @3xl:px-7 py-3 text-[13px] @3xl:text-sm font-semibold tracking-wide text-center whitespace-normal min-[360px]:whitespace-nowrap transition-transform hover:opacity-95 active:scale-[0.98]"
                  style={{ backgroundColor: heroBtnBg, color: heroBtnText }}
                >
                  <span>{model.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
                {model.hero.secondaryCta && (
                  <button
                    type="button"
                    onClick={() => scrollToSection('servicos')}
                    className="min-h-[46px] max-w-full inline-flex items-center justify-center gap-2 px-4 @3xl:px-5 py-3 text-[13px] @3xl:text-sm font-medium border text-center whitespace-normal min-[360px]:whitespace-nowrap transition-opacity hover:opacity-80"
                    style={{
                      borderColor: palette.isDarkHero !== false ? 'rgba(255,255,255,0.24)' : palette.borderSubtle,
                      color: palette.heroText,
                    }}
                  >
                    <span>{model.hero.secondaryCta}</span>
                  </button>
                )}
              </div>
            </HeroEntrance>
          </HeroParallaxLayer>

          {/* Planes 4 & 5: Panoramic Showcase Frame + Foreground Depth Plaque */}
          <div className="relative mt-10 @3xl:mt-14">
            <HeroParallaxLayer
              heroRef={heroRef}
              depthSpeed={28}
              scaleTo={1.035}
              cursorFactor={16}
            >
              <HeroEntrance delay={0.26}>
                <Interactive3DStage intensity={2.5} glowColor="rgba(255,255,255,0.10)">
                  <div
                    className="relative group border shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)]"
                    style={{ borderColor: 'rgba(255,255,255,0.14)' }}
                  >
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-px z-10"
                      style={{
                        background:
                          'linear-gradient(90deg, transparent, rgba(229, 199, 107, 0.55), transparent)',
                      }}
                      aria-hidden="true"
                    />
                    <VisualPlate
                      spec={model.hero.visual}
                      aspectClassName="aspect-[16/9]"
                      companyName={companyName}
                      priority
                    />
                  </div>
                </Interactive3DStage>
              </HeroEntrance>
            </HeroParallaxLayer>

            {/* Plane 5: Foreground Editorial Floating Plaque */}
            <HeroParallaxLayer
              heroRef={heroRef}
              depthSpeed={52}
              xDepth={16}
              cursorFactor={26}
              className="hidden @3xl:block pointer-events-none absolute -bottom-5 right-6 border px-5 py-3 backdrop-blur-md shadow-2xl"
              style={{
                backgroundColor: 'rgba(10, 14, 22, 0.9)',
                borderColor: 'rgba(229, 199, 107, 0.35)',
                color: '#F8F6F0',
              }}
            >
              <p className="text-[10px] tracking-[0.16em] uppercase text-[#E5C76B]">
                {categoryName}
              </p>
              <p
                className="text-base font-semibold mt-0.5 truncate max-w-[210px]"
                style={{ fontFamily: 'var(--font-serif-editorial)' }}
              >
                {companyName}
              </p>
            </HeroParallaxLayer>
          </div>
        </div>
      </HeroDepthStage>

      {/* Editorial Magazine Spread: Apresentação */}
      <section id="sim-prem-sobre" className="py-14 @3xl:py-24 px-4 @3xl:px-10">
        <div className="max-w-6xl mx-auto grid grid-cols-1 @5xl:grid-cols-12 gap-10 @5xl:gap-14 items-start">
          <CinematicReveal className="@5xl:col-span-5 space-y-4">
            <p className="text-xs tracking-[0.16em] uppercase" style={{ color: palette.accentText }}>
              {model.about.sectionTitle}
            </p>
            <h2
              className="font-semibold leading-[1.12]"
              style={{
                fontFamily: 'var(--font-serif-editorial)',
                fontSize: 'clamp(1.6rem, 3.2cqw, 2.35rem)',
              }}
            >
              {model.about.headline}
            </h2>
            <div className="pt-2 space-y-3 text-sm @3xl:text-base leading-relaxed" style={{ color: palette.textSecondary }}>
              {model.about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <p
              className="text-xs pt-4 border-t leading-relaxed"
              style={{ borderColor: palette.borderSubtle, color: palette.textMuted }}
            >
              {model.about.illustrativeNote}
            </p>
          </CinematicReveal>
          <ParallaxLayer range={[-22, 22]} className="@5xl:col-span-7">
            <CinematicReveal delay={0.08}>
              <div className="group border p-2 shadow-lg" style={{ borderColor: palette.borderSubtle, backgroundColor: palette.surfaceBg }}>
                <VisualPlate
                  spec={model.about.visual}
                  aspectClassName="aspect-[16/10]"
                  companyName={companyName}
                />
              </div>
            </CinematicReveal>
          </ParallaxLayer>
        </div>
      </section>

      {/* Serviços — Editorial Ledger Rows */}
      <section
        id="sim-prem-servicos"
        className="py-14 @3xl:py-24 px-4 @3xl:px-10 border-y"
        style={{ backgroundColor: palette.surfaceBg, borderColor: palette.borderSubtle }}
      >
        <div className="max-w-6xl mx-auto">
          <CinematicReveal
            className="flex flex-col @3xl:flex-row @3xl:items-end justify-between gap-4 pb-8 border-b"
            style={{ borderColor: palette.borderSubtle }}
          >
            <div>
              <p className="text-xs tracking-[0.16em] uppercase" style={{ color: palette.accentText }}>
                Atuação
              </p>
              <h2
                className="font-semibold mt-2"
                style={{
                  fontFamily: 'var(--font-serif-editorial)',
                  fontSize: 'clamp(1.6rem, 3.2cqw, 2.35rem)',
                }}
              >
                {model.servicesSection.title}
              </h2>
            </div>
            <p className="text-sm max-w-md" style={{ color: palette.textSecondary }}>
              {model.servicesSection.subtitle}
            </p>
          </CinematicReveal>

          <div className="divide-y" style={{ borderColor: palette.borderSubtle }}>
            {model.servicesSection.items.map((srv, idx) => (
              <CinematicReveal key={srv.id} delay={idx * 0.04} mode="slide-x">
                <div className="py-7 grid grid-cols-1 @5xl:grid-cols-12 gap-4 @5xl:gap-8 items-center transition-transform duration-200 hover:translate-x-1">
                  <div className="@5xl:col-span-1 text-lg font-semibold tabular-nums" style={{ fontFamily: 'var(--font-serif-editorial)', color: palette.accentText }}>
                    0{idx + 1}.
                  </div>
                  <div className="@5xl:col-span-4">
                    <h3 className="text-xl font-semibold tracking-tight">{srv.name}</h3>
                    {srv.highlight && (
                      <p className="text-xs mt-1" style={{ color: palette.textMuted }}>
                        {srv.highlight}
                      </p>
                    )}
                  </div>
                  <div className="@5xl:col-span-5 text-sm leading-relaxed" style={{ color: palette.textSecondary }}>
                    {srv.description}
                  </div>
                  <div className="@5xl:col-span-2 @5xl:text-right">
                    <button
                      type="button"
                      onClick={() => openInquiry(srv.ctaLabel, srv.name)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold border-b pb-0.5 transition-opacity hover:opacity-75 min-h-[38px]"
                      style={{ color: palette.accentText, borderColor: palette.accentBorder }}
                    >
                      <span>{srv.ctaLabel}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </CinematicReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Contrasting Band: Diferenciais */}
      <section
        id="sim-prem-diferenciais"
        className="py-14 @3xl:py-24 px-4 @3xl:px-10"
        style={{ backgroundColor: palette.surfaceAltBg, color: palette.heroText }}
      >
        <div className="max-w-6xl mx-auto">
          <CinematicReveal className="max-w-2xl mb-10 @3xl:mb-12">
            <h2
              className="font-semibold"
              style={{
                fontFamily: 'var(--font-serif-editorial)',
                fontSize: 'clamp(1.6rem, 3.2cqw, 2.35rem)',
              }}
            >
              {model.differentialsSection.title}
            </h2>
            <p className="text-sm @3xl:text-base mt-2 opacity-75">
              {model.differentialsSection.subtitle}
            </p>
          </CinematicReveal>

          <div className="grid grid-cols-1 @3xl:grid-cols-2 @5xl:grid-cols-4 gap-8">
            {model.differentialsSection.items.map((item, idx) => (
              <CinematicReveal key={item.id} delay={idx * 0.05}>
                <div
                  className="pt-5 border-t"
                  style={{ borderColor: 'rgba(255,255,255,0.16)' }}
                >
                  <span
                    className="text-2xl font-semibold tabular-nums opacity-70"
                    style={{ fontFamily: 'var(--font-serif-editorial)' }}
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="text-base font-semibold mt-3">{item.title}</h3>
                  <p className="text-sm mt-2 opacity-75 leading-relaxed">{item.description}</p>
                </div>
              </CinematicReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Curadoria / Galeria Assimétrica */}
      <section id="sim-prem-galeria" className="py-14 @3xl:py-24 px-4 @3xl:px-10">
        <div className="max-w-6xl mx-auto">
          <CinematicReveal className="flex flex-col @3xl:flex-row @3xl:items-end justify-between gap-4 mb-10 @3xl:mb-12">
            <div>
              <p className="text-xs tracking-[0.16em] uppercase" style={{ color: palette.accentText }}>
                Portfólio & Espaços
              </p>
              <h2
                className="font-semibold mt-2"
                style={{
                  fontFamily: 'var(--font-serif-editorial)',
                  fontSize: 'clamp(1.6rem, 3.2cqw, 2.35rem)',
                }}
              >
                {model.gallerySection.title}
              </h2>
            </div>
            <p className="text-sm max-w-sm" style={{ color: palette.textSecondary }}>
              {model.gallerySection.subtitle}
            </p>
          </CinematicReveal>

          <div className="grid grid-cols-1 @5xl:grid-cols-12 gap-6">
            {model.gallerySection.items.map((item, idx) => {
              const isWide = idx === 0 || idx === 3;
              const span = isWide ? '@5xl:col-span-7' : '@5xl:col-span-5';
              return (
                <ParallaxLayer
                  key={item.id}
                  range={isWide ? [-10, 10] : [10, -10]}
                  className={`${span} flex`}
                >
                  <CinematicReveal delay={idx * 0.06} className="w-full flex">
                    <button
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      className="group w-full text-left border p-3 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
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
                      <div className="pt-4 pb-1 px-1 flex items-baseline justify-between gap-4">
                        <div className="min-w-0">
                          <h3
                            className="text-xl font-semibold"
                            style={{ fontFamily: 'var(--font-serif-editorial)' }}
                          >
                            {item.title}
                          </h3>
                          <p className="text-xs mt-1" style={{ color: palette.textSecondary }}>
                            {item.subtitle}
                          </p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 shrink-0 opacity-60 group-hover:opacity-100" />
                      </div>
                    </button>
                  </CinematicReveal>
                </ParallaxLayer>
              );
            })}
          </div>
        </div>
      </section>

      {/* Como funciona + FAQ */}
      <section
        id="sim-prem-processo"
        className="py-14 @3xl:py-24 px-4 @3xl:px-10 border-t"
        style={{ backgroundColor: palette.surfaceBg, borderColor: palette.borderSubtle }}
      >
        <div className="max-w-6xl mx-auto space-y-16 @3xl:space-y-20">
          <CinematicReveal>
            <div className="max-w-xl mb-10">
              <h2
                className="font-semibold"
                style={{
                  fontFamily: 'var(--font-serif-editorial)',
                  fontSize: 'clamp(1.6rem, 3.2cqw, 2.35rem)',
                }}
              >
                {model.processSection.title}
              </h2>
              <p className="text-sm @3xl:text-base mt-2" style={{ color: palette.textSecondary }}>
                {model.processSection.subtitle}
              </p>
            </div>
            <div className="grid grid-cols-1 @3xl:grid-cols-2 gap-6">
              {model.processSection.steps.map((st) => (
                <div
                  key={st.stepNumber}
                  className="p-6 border flex items-start gap-5 transition-transform duration-200 hover:-translate-y-0.5"
                  style={{ borderColor: palette.borderSubtle, backgroundColor: palette.pageBg }}
                >
                  <span
                    className="text-3xl font-semibold tabular-nums shrink-0"
                    style={{ fontFamily: 'var(--font-serif-editorial)', color: palette.accentText }}
                  >
                    {st.stepNumber}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold">{st.title}</h3>
                    <p className="text-sm mt-1.5 leading-relaxed" style={{ color: palette.textSecondary }}>
                      {st.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CinematicReveal>

          <CinematicReveal id="sim-prem-faq" className="max-w-3xl mx-auto">
            <h2
              className="font-semibold text-center mb-8"
              style={{
                fontFamily: 'var(--font-serif-editorial)',
                fontSize: 'clamp(1.6rem, 3.2cqw, 2.35rem)',
              }}
            >
              {model.faqSection.title}
            </h2>
            <InteractiveFaq items={model.faqSection.items} palette={palette} variant="hairline" />
          </CinematicReveal>
        </div>
      </section>

      {/* Closing Full-Width Statement */}
      <section
        className="relative isolate overflow-hidden py-14 @3xl:py-24 px-4 @3xl:px-10 text-center"
        style={{ backgroundColor: palette.heroBg, color: palette.heroText }}
      >
        <CloudAtmosphere palette={palette} />
        <CinematicReveal className="relative z-10 max-w-2xl mx-auto space-y-5">
          <h2
            className="font-semibold leading-tight"
            style={{
              fontFamily: 'var(--font-serif-editorial)',
              fontSize: 'clamp(1.65rem, 3.4cqw, 2.5rem)',
            }}
          >
            {model.closingSection.headline}
          </h2>
          <p className="text-sm @3xl:text-base" style={{ color: palette.heroSubtext }}>
            {model.closingSection.description}
          </p>
          <div className="pt-2">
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
        id="sim-prem-contato"
        companyName={companyName}
        model={model}
        variant="premium"
      />

      {/* Footer */}
      <footer
        className="py-10 px-4 @3xl:px-10 border-t"
        style={{
          backgroundColor: palette.footerBg,
          color: palette.footerText,
          borderColor: 'rgba(255,255,255,0.08)',
        }}
      >
        <div className="max-w-6xl mx-auto flex flex-col @5xl:flex-row justify-between gap-8 text-xs">
          <div className="max-w-sm">
            <p className="text-xl font-semibold" style={{ fontFamily: 'var(--font-serif-editorial)' }}>
              {companyName}
            </p>
            <p className="mt-2 opacity-75 leading-relaxed">{model.footer.tagline}</p>
          </div>
          <div className="space-y-1 opacity-75">
            <p>{model.footer.illustrativeContact.locationLabel}</p>
            <p>{model.footer.illustrativeContact.scheduleLabel}</p>
            <p>{model.footer.illustrativeContact.channelLabel}</p>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-white/10 flex flex-col @3xl:flex-row justify-between gap-2 text-[11px] opacity-60">
          <span>© {new Date().getFullYear()} {companyName}. Todos os direitos reservados.</span>
          <span>Modelo Premium · Demonstração comercial</span>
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
