import React, { useRef, useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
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

export const MinimalistaTemplate: React.FC<SiteTemplateProps> = ({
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
    const el = document.getElementById(`sim-min-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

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
      {/* Ultra-Clean Minimalist Header */}
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-md"
        style={{
          backgroundColor: `color-mix(in srgb, ${palette.pageBg} 90%, transparent)`,
          borderColor: palette.borderSubtle,
        }}
      >
        <div className="max-w-5xl mx-auto px-4 @3xl:px-8 h-16 flex items-center justify-between gap-4 @3xl:gap-6">
          <button
            type="button"
            onClick={() => scrollToSection('top')}
            className="text-base font-semibold tracking-tight whitespace-nowrap shrink-0 truncate max-w-[165px] @3xl:max-w-[220px] min-h-[40px]"
            style={{ color: palette.textPrimary }}
          >
            {companyName}
          </button>

          <nav className="hidden @5xl:flex items-center gap-7 text-xs font-medium">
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
                className="whitespace-nowrap shrink-0 hover:opacity-65 transition-opacity"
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
              className="hidden @3xl:inline-flex min-h-[36px] items-center px-4 py-1.5 rounded-full text-xs font-medium border whitespace-nowrap shrink-0 transition-colors"
              style={{
                borderColor: palette.accentBg,
                color: palette.accentText,
              }}
            >
              {model.hero.primaryCta}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="@5xl:hidden p-2 rounded-md min-h-[42px] min-w-[42px] flex items-center justify-center"
              style={{ color: palette.textPrimary }}
              aria-label="Menu"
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
              style={{ backgroundColor: palette.pageBg, borderColor: palette.borderSubtle }}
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
                  className="block w-full text-left py-2.5 px-2 text-sm min-h-[44px]"
                  style={{ color: palette.textPrimary }}
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => openInquiry(model.hero.primaryCta)}
                className="w-full mt-2 min-h-[44px] px-4 py-2.5 rounded-full text-sm font-medium text-white"
                style={{ backgroundColor: palette.accentBg }}
              >
                {model.hero.primaryCta}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Typographic-First Spacious Hero with 5-Plane Parallax & Cursor Depth */}
      <HeroDepthStage
        id="sim-min-top"
        stageRef={heroRef}
        className="relative pt-12 pb-14 @3xl:pt-24 @3xl:pb-24 px-4 @3xl:px-8 overflow-hidden"
      >
        {/* Plane 1: Atmospheric Accent Radial Glow */}
        <HeroParallaxLayer
          heroRef={heroRef}
          depthSpeed={-75}
          cursorFactor={-8}
          className="pointer-events-none absolute -top-20 right-[5%] w-[360px] h-[360px] rounded-full opacity-20 blur-3xl"
          style={{
            background: `radial-gradient(circle, ${palette.accentBg} 0%, transparent 72%)`,
          }}
        />

        {/* Plane 2: Minimal Architectural Vertical Framing Hairline */}
        <HeroParallaxLayer
          heroRef={heroRef}
          depthSpeed={-40}
          xDepth={-12}
          cursorFactor={-14}
          className="hidden @3xl:block pointer-events-none absolute top-12 right-10 w-px h-48 opacity-20"
          style={{ backgroundColor: palette.accentBg }}
        />

        <div className="relative z-10 max-w-5xl mx-auto">
          {/* Plane 3: Kinetic Word-Stagger Headline & Action */}
          <HeroParallaxLayer
            heroRef={heroRef}
            depthSpeed={-16}
            cursorFactor={6}
            className="max-w-2xl space-y-5"
          >
            <HeroEntrance delay={0.04}>
              <p className="text-xs font-medium" style={{ color: palette.accentText }}>
                {model.hero.kicker}
              </p>
            </HeroEntrance>
            <KineticHeadline
              text={model.hero.headline}
              as="h1"
              delay={0.08}
              className="font-semibold leading-[1.12] tracking-tight"
              style={{
                fontFamily: 'var(--font-display)',
                color: palette.heroText,
                fontSize: 'clamp(1.7rem, 4cqw, 3rem)',
              }}
            />
            <HeroEntrance delay={0.2}>
              <p className="text-sm @3xl:text-lg leading-relaxed" style={{ color: palette.heroSubtext }}>
                {model.hero.subheadline}
              </p>
            </HeroEntrance>
            <HeroEntrance delay={0.26} withBlur={false}>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => openInquiry(model.hero.primaryCta)}
                  className="krya-metallic-cta min-h-[46px] max-w-full inline-flex items-center justify-center gap-2 px-5 @3xl:px-6 py-3 rounded-full text-[13px] @3xl:text-sm font-medium text-white text-center whitespace-normal min-[360px]:whitespace-nowrap transition-transform hover:opacity-95 active:scale-[0.98]"
                  style={{ backgroundColor: palette.accentBg }}
                >
                  <span>{model.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </HeroEntrance>
          </HeroParallaxLayer>

          {/* Planes 4 & 5: Focal Plate + Foreground Architectural Note */}
          <div className="relative mt-10 @3xl:mt-16">
            <HeroParallaxLayer
              heroRef={heroRef}
              depthSpeed={22}
              scaleTo={1.03}
              cursorFactor={14}
            >
              <HeroEntrance delay={0.24}>
                <Interactive3DStage intensity={2} glowColor="rgba(148, 163, 184, 0.14)">
                  <div
                    className="group rounded-xl overflow-hidden border shadow-sm"
                    style={{ borderColor: palette.borderSubtle }}
                  >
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

            <HeroParallaxLayer
              heroRef={heroRef}
              depthSpeed={42}
              xDepth={12}
              cursorFactor={22}
              className="hidden @3xl:block pointer-events-none absolute -bottom-4 left-6 rounded-lg border px-4 py-2 backdrop-blur-md shadow-md"
              style={{
                backgroundColor: `color-mix(in srgb, ${palette.pageBg} 92%, transparent)`,
                borderColor: palette.borderSubtle,
              }}
            >
              <p className="text-[11px] font-medium" style={{ color: palette.accentText }}>
                {companyName} · {categoryName}
              </p>
            </HeroParallaxLayer>
          </div>
        </div>
      </HeroDepthStage>

      {/* Apresentação Enxuta */}
      <section
        id="sim-min-sobre"
        className="py-14 @3xl:py-24 px-4 @3xl:px-8 border-t"
        style={{ borderColor: palette.borderSubtle }}
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 @5xl:grid-cols-12 gap-10 items-center">
          <CinematicReveal className="@5xl:col-span-7 space-y-4">
            <p className="text-xs font-medium" style={{ color: palette.textMuted }}>
              {model.about.sectionTitle}
            </p>
            <h2
              className="font-semibold tracking-tight"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.35rem, 2.5cqw, 2rem)',
              }}
            >
              {model.about.headline}
            </h2>
            <div className="space-y-3 text-sm @3xl:text-base leading-relaxed" style={{ color: palette.textSecondary }}>
              {model.about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <p className="text-xs pt-2" style={{ color: palette.textMuted }}>
              {model.about.illustrativeNote}
            </p>
          </CinematicReveal>
          <ParallaxLayer range={[-16, 16]} className="@5xl:col-span-5">
            <CinematicReveal delay={0.08}>
              <div className="group rounded-xl overflow-hidden border" style={{ borderColor: palette.borderSubtle }}>
                <VisualPlate
                  spec={model.about.visual}
                  aspectClassName="aspect-[4/3]"
                  companyName={companyName}
                />
              </div>
            </CinematicReveal>
          </ParallaxLayer>
        </div>
      </section>

      {/* Serviços — Unboxed Hairline Directory */}
      <section
        id="sim-min-servicos"
        className="py-14 @3xl:py-24 px-4 @3xl:px-8 border-t"
        style={{ backgroundColor: palette.surfaceBg, borderColor: palette.borderSubtle }}
      >
        <div className="max-w-5xl mx-auto">
          <CinematicReveal className="mb-10">
            <h2
              className="font-semibold tracking-tight"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.35rem, 2.5cqw, 2rem)',
              }}
            >
              {model.servicesSection.title}
            </h2>
            <p className="text-sm mt-1.5" style={{ color: palette.textSecondary }}>
              {model.servicesSection.subtitle}
            </p>
          </CinematicReveal>

          <div className="divide-y border-y" style={{ borderColor: palette.borderSubtle }}>
            {model.servicesSection.items.map((srv, idx) => (
              <CinematicReveal key={srv.id} delay={idx * 0.04} mode="slide-x">
                <div className="py-5 flex flex-col @3xl:flex-row @3xl:items-center justify-between gap-4 transition-transform duration-200 hover:translate-x-1">
                  <div className="@3xl:w-1/3">
                    <h3 className="text-base font-semibold">{srv.name}</h3>
                  </div>
                  <p className="text-sm @3xl:w-1/2 leading-relaxed" style={{ color: palette.textSecondary }}>
                    {srv.description}
                  </p>
                  <div className="@3xl:w-auto shrink-0">
                    <button
                      type="button"
                      onClick={() => openInquiry(srv.ctaLabel, srv.name)}
                      className="text-xs font-semibold underline underline-offset-4 hover:opacity-70 min-h-[38px]"
                      style={{ color: palette.accentText }}
                    >
                      {srv.ctaLabel}
                    </button>
                  </div>
                </div>
              </CinematicReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Galeria Limpa em 2 Colunas */}
      <section
        id="sim-min-galeria"
        className="py-14 @3xl:py-24 px-4 @3xl:px-8 border-t"
        style={{ borderColor: palette.borderSubtle }}
      >
        <div className="max-w-5xl mx-auto">
          <CinematicReveal className="mb-10">
            <h2
              className="font-semibold tracking-tight"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.35rem, 2.5cqw, 2rem)',
              }}
            >
              {model.gallerySection.title}
            </h2>
            <p className="text-sm mt-1.5" style={{ color: palette.textSecondary }}>
              {model.gallerySection.subtitle}
            </p>
          </CinematicReveal>

          <div className="grid grid-cols-1 @3xl:grid-cols-2 gap-8">
            {model.gallerySection.items.map((item, idx) => (
              <CinematicReveal key={item.id} delay={idx * 0.05} className="flex">
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group w-full text-left space-y-3"
                >
                  <div
                    className="relative rounded-xl overflow-hidden border transition-shadow duration-200 group-hover:shadow-lg"
                    style={{ borderColor: palette.borderSubtle }}
                  >
                    <VisualPlate
                      spec={item.visual}
                      aspectClassName="aspect-[16/10]"
                      companyName={companyName}
                    />
                    <div className="absolute top-3 right-3">
                      <GalleryHoverHint />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">{item.title}</h3>
                    <p className="text-xs mt-0.5" style={{ color: palette.textMuted }}>
                      {item.subtitle}
                    </p>
                  </div>
                </button>
              </CinematicReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Diferenciais & Processo em Linhas Limpas */}
      <section
        className="py-14 @3xl:py-24 px-4 @3xl:px-8 border-t"
        style={{ backgroundColor: palette.surfaceAltBg, borderColor: palette.borderSubtle }}
      >
        <div className="max-w-5xl mx-auto space-y-16">
          <CinematicReveal>
            <h2
              className="text-2xl font-semibold tracking-tight mb-8"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {model.processSection.title}
            </h2>
            <div className="grid grid-cols-1 @3xl:grid-cols-3 gap-8">
              {model.processSection.steps.map((st) => (
                <div key={st.stepNumber} className="pt-4 border-t" style={{ borderColor: palette.borderSubtle }}>
                  <span className="text-xs font-mono tabular-nums" style={{ color: palette.accentText }}>
                    {st.stepNumber}
                  </span>
                  <h3 className="text-base font-semibold mt-2">{st.title}</h3>
                  <p className="text-sm mt-1.5 leading-relaxed" style={{ color: palette.textSecondary }}>
                    {st.description}
                  </p>
                </div>
              ))}
            </div>
          </CinematicReveal>

          <CinematicReveal
            id="sim-min-diferenciais"
            className="grid grid-cols-1 @3xl:grid-cols-2 @5xl:grid-cols-4 gap-6 pt-8 border-t"
            style={{ borderColor: palette.borderSubtle }}
          >
            {model.differentialsSection.items.map((d) => (
              <div key={d.id}>
                <h3 className="text-sm font-semibold">{d.title}</h3>
                <p className="text-xs mt-1.5 leading-relaxed" style={{ color: palette.textSecondary }}>
                  {d.description}
                </p>
              </div>
            ))}
          </CinematicReveal>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="sim-min-faq"
        className="py-14 @3xl:py-24 px-4 @3xl:px-8 border-t"
        style={{ borderColor: palette.borderSubtle }}
      >
        <CinematicReveal className="max-w-3xl mx-auto">
          <h2
            className="text-2xl font-semibold tracking-tight mb-6"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {model.faqSection.title}
          </h2>
          <InteractiveFaq items={model.faqSection.items} palette={palette} variant="hairline" />
        </CinematicReveal>
      </section>

      {/* Closing Quiet CTA */}
      <section
        className="relative isolate overflow-hidden py-14 @3xl:py-20 px-4 @3xl:px-8 border-t text-center"
        style={{ backgroundColor: palette.surfaceBg, borderColor: palette.borderSubtle }}
      >
        <CloudAtmosphere palette={palette} />
        <CinematicReveal className="relative z-10 max-w-xl mx-auto space-y-4">
          <h2
            className="font-semibold tracking-tight"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.35rem, 2.5cqw, 2rem)',
            }}
          >
            {model.closingSection.headline}
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: palette.textSecondary }}>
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
        id="sim-min-contato"
        companyName={companyName}
        model={model}
        variant="minimalista"
      />

      {/* Minimal Footer */}
      <footer
        className="py-8 px-4 @3xl:px-8 border-t text-xs"
        style={{
          backgroundColor: palette.footerBg,
          color: palette.footerText,
          borderColor: palette.borderSubtle,
        }}
      >
        <div className="max-w-5xl mx-auto flex flex-col @3xl:flex-row items-start @3xl:items-center justify-between gap-4">
          <div>
            <p className="font-semibold">{companyName}</p>
            <p className="opacity-70 mt-0.5">{model.footer.tagline}</p>
          </div>
          <div className="opacity-70 space-y-0.5 @3xl:text-right">
            <p>{model.footer.illustrativeContact.locationLabel}</p>
            <p>© {new Date().getFullYear()} {companyName} · Modelo Minimalista</p>
          </div>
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
